"use client";
import { useEffect, useRef } from "react";
import { EditorState } from "@codemirror/state";
import { EditorView, keymap, lineNumbers, highlightActiveLine, drawSelection, Decoration, type DecorationSet, ViewPlugin, type ViewUpdate } from "@codemirror/view";
import { defaultKeymap, history, historyKeymap } from "@codemirror/commands";
import { StreamLanguage, syntaxHighlighting, HighlightStyle } from "@codemirror/language";
import { autocompletion, type CompletionContext, type Completion } from "@codemirror/autocomplete";
import { search, searchKeymap, highlightSelectionMatches } from "@codemirror/search";
import { tags as t } from "@lezer/highlight";
import { gcodes } from "@/lib/gcodes";
import { reference } from "@/lib/content";

// --- gramatyka strumieniowa G-kodu
const gcodeLang = StreamLanguage.define({
  token(stream) {
    if (stream.match(/\([^)]*\)?/) || stream.match(/;.*/)) return "comment";
    const g = stream.match(/[Gg]\s*(\d+)(\.\d+)?/) as RegExpMatchArray | null;
    if (g) {
      const n = Number(g[1]);
      if (n === 0) return "className";        // szybki przejazd
      if (n === 1) return "typeName";         // ruch roboczy
      if (n === 2 || n === 3) return "labelName"; // łuk
      return "keyword";                        // pozostałe funkcje G
    }
    if (stream.match(/[Mm]\s*\d+/)) return "atom";
    if (stream.match(/[NnOo]\s*\d+/)) return "meta";
    if (stream.match(/[XxYyZzAaBbCcUuVvWw]\s*[-+]?\d*\.?\d+/)) return "number";
    if (stream.match(/[IiJjKkRr]\s*[-+]?\d*\.?\d+/)) return "propertyName";
    if (stream.match(/[FfSs]\s*[-+]?\d*\.?\d+/)) return "string";
    if (stream.match(/[TtHhDdPpQqLl]\s*\d*\.?\d+/)) return "variableName";
    // słowa kluczowe Sinumerika (cykle, transformacje, ramki) — bez liczby po literze, ale poprawne
    if (stream.match(/(CYCLE\d+|TRAORI|TRAFOOF|TRACYL|TRANSMIT|ATRANS|TRANS|AROT|ROT|ASCALE|SCALE|AMIRROR|MIRROR|SUPA)(?![A-Za-z])/i)) return "keyword";
    if (stream.match(/[A-Za-z]+/) || stream.match(/[-+]?\d*\.?\d+/)) return "invalid";
    stream.next(); return null;
  },
});

const style = HighlightStyle.define([
  { tag: t.comment, color: "var(--cm-comment)", fontStyle: "italic" },
  // Kolory ruchów zgodne z torem na podglądzie: G00 bursztynowy,
  // G01 zielony, G02/G03 błękitny — kod czyta się tak samo jak rysunek.
  { tag: t.className, color: "var(--cm-g00)", fontWeight: "700" },
  { tag: t.typeName, color: "var(--cm-g01)", fontWeight: "700" },
  { tag: t.labelName, color: "var(--cm-g02)", fontWeight: "700" },
  { tag: t.keyword, color: "var(--cm-g)", fontWeight: "700" },
  { tag: t.atom, color: "var(--cm-m)", fontWeight: "700" },
  { tag: t.meta, color: "var(--cm-n)" },
  { tag: t.number, color: "var(--cm-axis)" },
  { tag: t.propertyName, color: "var(--cm-ijk)" },
  { tag: t.string, color: "var(--cm-fs)" },
  { tag: t.variableName, color: "var(--cm-t)" },
  { tag: t.invalid, color: "var(--red-ink)", textDecoration: "underline wavy" },
]);

// --- podpowiedzi
const gDesc = new Map<string, string>();
// kod z dwoma znaczeniami (G73, G90, G92, G94) ma w tabeli osobny wiersz dla tokarki, podpowiedź pokazuje oba
for (const [code, desc] of reference.g) for (const c of code.split(/\s*[\/–]\s*/)) { const k = c.toUpperCase(), jest = gDesc.get(k); gDesc.set(k, jest ? `${jest} / ${desc}` : desc); }
for (const [code, desc] of reference.m) for (const c of code.split(/\s*[\/–]\s*/)) gDesc.set(c.toUpperCase(), desc);
for (const g of gcodes) for (const c of g.code.split(" ")) if (!gDesc.has(c)) gDesc.set(c, g.short);
const letterDesc = new Map(reference.letters.flatMap(([k, d]) => k.split(" ").map((x) => [x, d] as [string, string])));

function complete(ctx: CompletionContext) {
  const w = ctx.matchBefore(/[A-Za-z]\d*/);
  if (!w || (w.from === w.to && !ctx.explicit)) return null;
  const letter = w.text[0].toUpperCase();
  const opts: Completion[] = [];
  if (letter === "G" || letter === "M") {
    for (const [code, d] of gDesc) if (code.startsWith(letter)) opts.push({ label: code, detail: d, type: letter === "G" ? "keyword" : "function" });
  } else {
    const d = letterDesc.get(letter); if (d) opts.push({ label: letter, detail: d, type: "variable" });
  }
  return { from: w.from, options: opts, validFor: /^[A-Za-z]\d*$/ };
}

// --- podświetlanie aktywnej linii symulacji i linii z błędami
const activeDeco = Decoration.line({ class: "cm-sim-active" });
const errorDeco = Decoration.line({ class: "cm-sim-error" });
const warnDeco = Decoration.line({ class: "cm-sim-warn" });

export interface EditorHandle {
  insert: (text: string) => void;
  /** Ustawia kursor na wskazanej linii (numeracja od 1) i przewija do niej. */
  goToLine: (line: number) => void;
}

interface Props { value: string; onChange: (v: string) => void; activeLine?: number | null; follow?: boolean; errorLines?: number[]; warnLines?: number[]; onReady?: (h: EditorHandle) => void; onCaret?: (p: { line: number; col: number }) => void;
  /** Kliknięcie (mysz / palec) w linię programu — numer linii od 0. */
  onLineClick?: (line: number) => void }

export default function GcodeEditor({ value, onChange, activeLine, follow = false, errorLines = [], warnLines = [], onReady, onCaret, onLineClick }: Props) {
  const host = useRef<HTMLDivElement>(null);
  const lineClick = useRef(onLineClick);
  useEffect(() => { lineClick.current = onLineClick; }, [onLineClick]);
  const viewRef = useRef<EditorView | null>(null);
  const marks = useRef({ activeLine, errorLines, warnLines });
  useEffect(() => { marks.current = { activeLine, errorLines, warnLines }; viewRef.current?.dispatch({}); }, [activeLine, errorLines, warnLines]);
  // Śledzenie wykonywanej linii: konsola przewija się za programem (bez przenoszenia kursora).
  useEffect(() => {
    const v = viewRef.current;
    if (!follow || !v || activeLine == null || v.hasFocus) return;
    const n = Math.min(v.state.doc.lines, Math.max(1, activeLine + 1));
    const l = v.state.doc.line(n);
    const blk = v.lineBlockAt(l.from);
    const top = v.scrollDOM.scrollTop, h = v.scrollDOM.clientHeight;
    if (blk.top < top + h * 0.15 || blk.bottom > top + h * 0.85) v.dispatch({ effects: EditorView.scrollIntoView(l.from, { y: "center" }) });
  }, [activeLine, follow]);

  useEffect(() => {
    if (!host.current) return;
    const plugin = ViewPlugin.fromClass(class {
      decorations: DecorationSet;
      constructor(v: EditorView) { this.decorations = this.build(v); }
      update(u: ViewUpdate) { this.decorations = this.build(u.view); }
      build(v: EditorView) {
        const { activeLine, errorLines, warnLines } = marks.current; const b: { from: number; deco: Decoration }[] = [];
        const n = v.state.doc.lines;
        const add = (ln: number, d: Decoration) => { if (ln >= 0 && ln < n) b.push({ from: v.state.doc.line(ln + 1).from, deco: d }); };
        for (const e of errorLines) add(e, errorDeco);
        for (const e of warnLines) add(e, warnDeco);
        if (activeLine != null) add(activeLine, activeDeco);
        b.sort((x, y) => x.from - y.from);
        return Decoration.set(b.map((x) => x.deco.range(x.from)), true);
      }
    }, { decorations: (p) => p.decorations });
    const view = new EditorView({
      parent: host.current,
      state: EditorState.create({
        doc: value,
        extensions: [
          lineNumbers(), highlightActiveLine(), history(), keymap.of([...defaultKeymap, ...historyKeymap]),
          drawSelection({ cursorBlinkRate: 1000 }),
          search({ top: true }), highlightSelectionMatches(), keymap.of(searchKeymap),
          gcodeLang, syntaxHighlighting(style), autocompletion({ override: [complete], activateOnTyping: true }),
          plugin,
          EditorView.updateListener.of((u) => {
            if (u.docChanged) onChange(u.state.doc.toString());
            if (u.docChanged || u.selectionSet) {
              const pos = u.state.selection.main.head;
              const line = u.state.doc.lineAt(pos);
              onCaret?.({ line: line.number, col: pos - line.from + 1 });
              if (!u.docChanged && u.transactions.some((t) => t.isUserEvent("select.pointer"))) lineClick.current?.(line.number - 1);
            }
          }),
          // etykieta pola dla czytników ekranu (axe: aria-input-field-name, znane od audytu kart cz. 2)
          // tabindex jawnie: axe (scrollable-region-focusable) nie liczy samego contenteditable jako elementu z fokusem
          EditorView.contentAttributes.of({ "aria-label": "Program G-kodu", tabindex: "0" }),
          EditorView.theme({ "&": { fontSize: "13px" }, ".cm-content": { fontFamily: "var(--font-mono)" }, ".cm-gutters": { background: "transparent", border: "none" } }),
        ],
      }),
    });
    viewRef.current = view;
    onReady?.({
      goToLine: (line: number) => {
        const v = viewRef.current; if (!v) return;
        const n = Math.max(1, Math.min(v.state.doc.lines, line));
        const l = v.state.doc.line(n);
        v.dispatch({ selection: { anchor: l.from }, effects: EditorView.scrollIntoView(l.from, { y: "center" }) });
        v.focus();
      },
      insert: (text: string) => {
        const v = viewRef.current; if (!v) return;
        const sel = v.state.selection.main;
        v.dispatch({ changes: { from: sel.from, to: sel.to, insert: text }, selection: { anchor: sel.from + text.length } });
        v.focus();
      },
    });
    return () => { view.destroy(); viewRef.current = null; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // zewnętrzna zmiana tekstu (np. wybór przykładu)
  useEffect(() => {
    const v = viewRef.current; if (!v) return;
    if (v.state.doc.toString() !== value) v.dispatch({ changes: { from: 0, to: v.state.doc.length, insert: value } });
  }, [value]);
  // odśwież dekoracje

  return <div ref={host} className="gcode-editor" />;
}
