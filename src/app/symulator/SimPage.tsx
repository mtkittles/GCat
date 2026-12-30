"use client";
import { useEffect, useRef, useState } from "react";
import { loadActiveId, loadPrograms, newId, saveActiveId, savePrograms, type StoredProgram } from "./programs";
import Link from "next/link";
import Simulator, { type Dialect, type SimMode } from "@/components/simulator/Simulator";
import { PROGRAM_REDIRECTS } from "@/content/programy/redirects";
import { simTools, type LibProgram } from "@/lib/programLibrary";
import type { Tool } from "@/components/simulator/setup";
import { readSimLink, simHref, SIM_LINK_MAX, simParam } from "@/lib/simLink";
import { toast } from "sonner";
import { Copy, Link2 } from "lucide-react";
import TactileSegmentedControl from "@/components/tactile/TactileSegmentedControl";

async function copyText(text: string, ok: string) {
  try { await navigator.clipboard.writeText(text); toast.success(ok); }
  catch { toast.error("Przeglądarka nie pozwoliła skopiować — zaznacz tekst ręcznie."); }
}

/** znacznik czasu zapisu zakładki — poza komponentem, wywoływany tylko w obsłudze kliknięcia */
function stamp() { return Date.now(); }

const bySlugIn = (list: LibProgram[], slug: string) => list.find((p) => p.slug === (PROGRAM_REDIRECTS[slug] ?? slug));

/*
  Lista programów przychodzi z serwera (page.tsx) — SEO-08 cz. 2: import `@/content/programy` w kliencie ciągnął
  plan kursu z treścią wszystkich lekcji (odnośniki „W lekcji”), ok. 400 KB JS.
*/
export default function SimPage({ programs: PROGRAMS }: { programs: LibProgram[] }) {
  const programBySlug = (slug: string) => bySlugIn(PROGRAMS, slug);
  const first = PROGRAMS[0];
  const [name, setName] = useState(first.title);
  const [lib, setLib] = useState<string | null>(first.slug);
  const [src, setSrc] = useState(first.src);
  const [mode, setMode] = useState<SimMode>(first.mode);
  const [stock, setStock] = useState<LibProgram["stock"]>(first.stock);
  const [tools, setTools] = useState<Record<number, Tool> | undefined>(() => simTools(first));

  const openLib = (p: LibProgram) => {
    setLib(p.slug); setName(p.title); setSrc(p.src); setMode(p.mode); setStock(p.stock); setTools(simTools(p)); setActive(null); setDialect(p.dialect ?? "fanuc");
  };
  const [dialect, setDialect] = useState<Dialect>(first.dialect ?? "fanuc");

  // --- zakładki programów zapisywane w przeglądarce ---
  const [tabs, setTabs] = useState<StoredProgram[]>([]);
  const [active, setActive] = useState<string | null>(null);

  // Odtworzenie zapisanych programów przy pierwszym renderze po stronie klienta.
  // Odtworzenie zapisanych programów i obsługa linku z galerii (#program=slug, dawniej ?program=) — po hydratacji,
  // żeby pierwszy render klienta zgadzał się z HTML-em z serwera.
  useEffect(() => {
    const zAdresu = () => {
      const want = simParam(window.location, "program");
      const fromLink = want ? bySlugIn(PROGRAMS, want) : undefined;
      // program z karty kodu (#kod=…, paczka Z b) — jak program z galerii: bez zapisu jako zakładka
      const fromCard = fromLink ? null : readSimLink(window.location);
      if (fromCard) {
        setLib(null); setActive(null); setName(fromCard.name ?? "Program z karty"); setSrc(fromCard.src); setMode(fromCard.mode);
        setStock(fromCard.stock); setTools(undefined); setDialect(fromCard.dialect ?? "fanuc");
      } else if (fromLink) {
        setLib(fromLink.slug); setName(fromLink.title); setSrc(fromLink.src); setMode(fromLink.mode); setStock(fromLink.stock); setTools(simTools(fromLink)); setActive(null); setDialect(fromLink.dialect ?? "fanuc");
      }
      return !!(fromCard || fromLink);
    };
    const t = setTimeout(() => {
      const list = loadPrograms();
      if (list.length) setTabs(list);
      if (!zAdresu() && list.length) {
        const id = loadActiveId() ?? list[0].id;
        const cur = list.find((x) => x.id === id) ?? list[0];
        setActive(cur.id); setSrc(cur.src); setMode(cur.mode); setStock(undefined); setTools(undefined); setLib(null); setName(cur.name);
      }
    }, 0);
    // zmiana samego „#…” (link wklejony w otwartej karcie) nie wczytuje strony od nowa
    window.addEventListener("hashchange", zAdresu);
    return () => { clearTimeout(t); window.removeEventListener("hashchange", zAdresu); };
  }, [PROGRAMS]);

  // zapis bieżącego programu z opóźnieniem, żeby nie pisać przy każdym znaku
  useEffect(() => {
    if (!active) return;
    const t = setTimeout(() => {
      setTabs((prev) => {
        const next = prev.map((p) => (p.id === active ? { ...p, src, mode, updated: Date.now() } : p));
        savePrograms(next);
        return next;
      });
    }, 700);
    return () => clearTimeout(t);
  }, [src, mode, active]);

  const openTab = (t: StoredProgram) => {
    setActive(t.id); saveActiveId(t.id);
    setSrc(t.src); setMode(t.mode); setStock(undefined); setTools(undefined); setLib(null); setName(t.name);
  };

  const addTab = (from?: { name: string; src: string; mode: SimMode }) => {
    setLib(null); setTools(undefined);
    const t: StoredProgram = {
      id: newId(),
      name: from?.name ?? `Program ${tabs.length + 1}`,
      src: from?.src ?? "G21 G90 G17 G54\nS1500 M03\nG00 X0 Y0 Z5\n\nM30",
      mode: from?.mode ?? mode,
      updated: stamp(),
    };
    const next = [...tabs, t];
    setTabs(next); savePrograms(next); openTab(t);
  };

  const closeTab = (id: string) => {
    const at = tabs.findIndex((t) => t.id === id);
    const gone = tabs[at];
    const wasActive = active === id;
    const next = tabs.filter((t) => t.id !== id);
    setTabs(next); savePrograms(next);
    if (wasActive) {
      if (next.length) openTab(next[next.length - 1]);
      else openLib(first);
    }
    // Zamknięcie zakładki usuwa zapisany program — w powiadomieniu można go przywrócić na to samo miejsce.
    if (gone) toast(`Zamknięto „${gone.name}”`, {
      duration: 8000,
      action: { label: "Cofnij", onClick: () => {
        const cur = loadPrograms().filter((t) => t.id !== gone.id);
        const back = [...cur.slice(0, at), gone, ...cur.slice(at)];
        setTabs(back); savePrograms(back);
        if (wasActive) openTab(gone);
      } },
    });
  };

  // zmiana nazwy w miejscu: dwuklik otwiera pole, Enter/utrata fokusu zapisuje, Escape cofa
  const [renaming, setRenaming] = useState<{ id: string; value: string } | null>(null);
  const commitRename = () => {
    if (!renaming) return;
    const nm = renaming.value.trim();
    setRenaming(null);
    if (!nm) return;
    const next = tabs.map((x) => (x.id === renaming.id ? { ...x, name: nm } : x));
    setTabs(next); savePrograms(next);
    if (active === renaming.id) setName(nm);
  };
  const programTabs = (
    <div className="tabs">
      {tabs.map((t) => (
        <span key={t.id} className={`tab ${active === t.id ? "is-active" : ""}`}>
          {renaming?.id === t.id ? (
            <input className="tab-rename" autoFocus value={renaming.value} aria-label="Nazwa programu" size={Math.max(6, renaming.value.length)}
              onChange={(e) => setRenaming({ id: t.id, value: e.target.value })}
              onBlur={commitRename}
              onKeyDown={(e) => { if (e.key === "Enter") commitRename(); if (e.key === "Escape") setRenaming(null); }} />
          ) : (
            <button onClick={() => openTab(t)} onDoubleClick={() => setRenaming({ id: t.id, value: t.name })} title="Kliknij dwukrotnie, aby zmienić nazwę">{t.name}</button>
          )}
          <button className="tab-x" onClick={() => closeTab(t.id)} aria-label={`Zamknij ${t.name}`}>×</button>
        </span>
      ))}
      <button className="tab-add" onClick={() => addTab()} title="Nowy pusty program">+ Nowy</button>
      <button className="tab-add" onClick={() => addTab({ name, src, mode })} title="Zapisz bieżący program jako zakładkę">Zapisz bieżący</button>
    </div>
  );
  const groups = (["mill", "lathe"] as const).map((m) => ({
    m, label: m === "mill" ? "Frezowanie" : "Toczenie", items: PROGRAMS.filter((p) => p.mode === m),
  }));
  const cur = lib ? programBySlug(lib) : undefined;
  // wybór gotowego programu — widoczny nad symulatorem w każdej zakładce
  const progSelect = (
    <select value={lib ?? ""} aria-label="Program" onChange={(e) => { const p = programBySlug(e.target.value); if (p) openLib(p); }}>
      {!lib && <option value="">{name} (własny)</option>}
      {groups.map((g) => (
        <optgroup key={g.m} label={g.label}>
          {g.items.map((p) => <option key={p.slug} value={p.slug}>{p.title}</option>)}
        </optgroup>
      ))}
    </select>
  );
  const picker = (
    <div className="sim-pick">
      <label className="sim-pick-sel">
        <span>Program</span>
        {progSelect}
      </label>
      {cur && <span className="sim-pick-meta">{cur.level} · {Object.keys(cur.tools).length} narz.{cur.lesson ? <> · <Link href={cur.lesson.href}>{cur.lesson.label}</Link></> : null}</span>}
      <Link href="/programy" className="sim-pick-lib" aria-label="Galeria programów"><span className="lbl-long">Galeria programów →</span><span className="lbl-short">Galeria</span></Link>
    </div>
  );
  const modeButtons = (
    <>
      <button aria-pressed={mode === "mill"} onClick={() => setMode("mill")}>Frezowanie (XY)</button>
      <button aria-pressed={mode === "lathe"} onClick={() => setMode("lathe")}>Toczenie (ZX)</button>
    </>
  );
  const dialectButtons = (
    <>
      <span className="text-muted text-sm">Walidator:</span>
      <button aria-pressed={dialect === "fanuc"} onClick={() => setDialect("fanuc")}>Fanuc</button>
      <button aria-pressed={dialect === "sinumerik"} onClick={() => setDialect("sinumerik")}>Sinumerik</button>
    </>
  );
  // menu w pasku (details) zamykają się po kliknięciu obok i klawiszem Escape
  const barRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;
    const close = (except?: EventTarget | null) => bar.querySelectorAll("details[open]").forEach((d) => {
      if (!(except instanceof Node && d.contains(except))) d.removeAttribute("open");
    });
    const onDown = (e: PointerEvent) => close(e.target);
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || !bar.querySelector("details[open]")) return;
      const open = bar.querySelector<HTMLDetailsElement>("details[open]");
      close(); open?.querySelector("summary")?.focus();
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("pointerdown", onDown); document.removeEventListener("keydown", onKey); };
  }, []);

  // link z programem w adresie — ten sam zapis co „Otwórz w symulatorze” z kart (src/lib/simLink.ts)
  const share = () => {
    if (src.length > SIM_LINK_MAX) { toast.error("Program jest za długi na link — skopiuj kod."); return; }
    const full = stock && (["x", "y", "z", "ox", "oy", "oz"] as const).every((k) => typeof stock[k] === "number")
      ? (stock as { x: number; y: number; z: number; ox: number; oy: number; oz: number }) : undefined;
    copyText(window.location.origin + simHref({ src, mode, stock: full, dialect, name }), "Skopiowano link do programu");
  };

  return (
    <div className="grid gap-4 sim-page">
      {/* Komputer: jeden pasek nad stanowiskiem (V5). Program, maszyna i sterownik — tutaj; widok, warstwy, nauka,
          układ i „Plik” wstawia Symulator w #sim-bar-view (createPortal), żeby obsługiwały jego stan. */}
      <div className="sim-bar" ref={barRef}>
        <label className="sim-bar-prog" title={name}>{progSelect}</label>
        <TactileSegmentedControl<SimMode> label="Maszyna" size="sm" value={mode} onChange={setMode}
          options={[{ value: "mill", label: "Frezowanie", title: "Frezarka — płaszczyzna XY, oś Z" }, { value: "lathe", label: "Toczenie", title: "Tokarka — płaszczyzna ZX, X w średnicy" }]} />
        <TactileSegmentedControl<Dialect> label="Sterownik walidatora" size="sm" value={dialect} onChange={setDialect}
          options={[{ value: "fanuc", label: "Fanuc" }, { value: "sinumerik", label: "Sinumerik" }]} />
        <div id="sim-bar-view" className="sim-bar-view" />
        <Link href="/programy" className="sim-bar-lib"><span className="lbl-long">Galeria programów →</span><span className="lbl-short">Galeria →</span></Link>
      </div>
      {picker}
      <Simulator appLayout source={src} onSourceChange={setSrc} mode={mode} dialect={dialect} stock={stock} tools={tools} karta={cur?.ops}
        codeTop={<>{programTabs}</>}
        fileItems={<>
          <button type="button" onClick={() => copyText(src, "Skopiowano kod programu")}><Copy aria-hidden /> Kopiuj kod</button>
          <button type="button" onClick={share} title="Link z programem w adresie"><Link2 aria-hidden /> Udostępnij link</button>
        </>}
        settingsExtra={<>
          <div className="m-set-row"><span>Obróbka</span><div className="filters">{modeButtons}</div></div>
          <div className="m-set-row"><span>Sterownik</span><div className="filters">{dialectButtons}</div></div>
          <div className="m-set-row"><span>Program</span><div className="sim-acts">
            <button type="button" className="cd-copy" onClick={() => copyText(src, "Skopiowano kod programu")}><Copy aria-hidden /> Kopiuj kod</button>
            <button type="button" className="cd-copy" onClick={share}><Link2 aria-hidden /> Udostępnij link</button>
          </div></div>
        </>} />
      <div className="legend sim-legend"><span><i style={{ background: "var(--amber)" }} />G00</span><span><i style={{ background: "var(--green)" }} />G01</span><span><i style={{ background: "var(--blue)" }} />G02/G03</span></div>
    </div>
  );
}
