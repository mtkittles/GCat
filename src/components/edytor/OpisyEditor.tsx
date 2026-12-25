"use client";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { bladOpisu } from "@/lib/opisy-reguly";
import { klucz, rowny, zLiczbami, type Wpis } from "@/lib/opisy-zapis";
import { ustawRobocze } from "@/lib/opisy";
import type { Miejsce } from "@/lib/edytor/gdzie";
import { czytajOpisy, opisyPath, opisyYaml } from "@/lib/edytor/opisyPlik";
import type { Problem } from "@/lib/edytor/walidacja";
import { grafiki } from "./grafiki";
import { ei } from "./icons";
import { Group } from "./Panel";
import { EditorShell, StatusCheck, useDokument, type View } from "./Shell";

/*
  Edytor opisów rysunku (content/opisy/<id>.yaml): po lewej żywa grafika, po prawej lista jej tekstów.
  Listę robi sama grafika: src/lib/opisy.ts dopisuje blokom `data-opis…`, a ten komponent czyta je po każdej zmianie,
  więc widać też teksty, które pojawiają się dopiero po przesunięciu suwaka. Kształtów i liczb tu się nie zmienia.
*/

interface Pole { k: string; bylo: string; czesci: string[]; g: string }
const GRUPY = ["Tytuł", "Napisy na rysunku", "Legenda", "Numery", "Podpis", "Suwaki i przyciski", "Wyniki i objaśnienia", "Symbole i jednostki"];
const JEDNOSTKI = /^(?:mm|min|obr|kW|MPa|GPa|Nm|cm|dm|kg|µm|µin|rpm|obr\/min|m\/min|mm\/min|mm\/obr|mm\/ostrze|cm³\/min|N\/mm²)$/;
/** same symbole, jednostki i oznaczenia: bez słowa z co najmniej trzech liter */
const symbol = (t: string) => !t.replace(/\{\d+\}/g, " ").split(/[\s,;:()=·×/]+/).some((x) => /\p{Ll}{3,}/u.test(x) && !JEDNOSTKI.test(x));

function grupa(e: Element, bylo: string): string {
  if (e.closest(".fig-head")) return "Tytuł";
  if (symbol(bylo)) return "Symbole i jednostki";
  if ((e as SVGElement).ownerSVGElement) return "Napisy na rysunku";
  if (e.closest("button, label, .ster, .ster-gr, .ws-row, .ia-akcje, select")) return "Suwaki i przyciski";
  if (e.closest(".fig-legend, .t3d-leg, .si-leg, [class*='legend']")) return "Legenda";
  if (e.closest(".fig-marks, .oznaczenia")) return "Numery";
  if (e.closest("figcaption, .n3d-cap, .n3d-help")) return "Podpis";
  return "Wyniki i objaśnienia";
}
const bloki = (box: Element | null, id: string) => [...(box?.querySelectorAll(`[data-opisy="${id}"] [data-opis]`) ?? [])].filter((e) => e.closest("[data-opisy]")?.getAttribute("data-opisy") === id && !e.closest(".n3d-msg"));

function czytajPola(box: Element | null, id: string): Pole[] {
  const m = new Map<string, Pole>();
  for (const e of bloki(box, id)) {
    const k = e.getAttribute("data-opis")!; if (m.has(k)) continue;
    const bylo = e.getAttribute("data-opis-bylo") ?? "";
    m.set(k, { k, bylo, czesci: JSON.parse(e.getAttribute("data-opis-czesci") ?? "[]"), g: grupa(e, bylo) });
  }
  return [...m.values()];
}

/** Zmienione napisy, które wyszły poza rysunek albo zaszły na inny napis. */
function uklad(box: Element | null, id: string, zmienione: Set<string>): Record<string, string> {
  const out: Record<string, string> = {}, T = bloki(box, id).filter((e): e is SVGTextElement => e.tagName === "text" && e.getClientRects().length > 0);
  for (const e of T) {
    const k = e.getAttribute("data-opis")!; if (!zmienione.has(k)) continue;
    const a = e.getBoundingClientRect(), s = e.ownerSVGElement!.getBoundingClientRect();
    if (a.left < s.left - 1 || a.right > s.right + 1) { out[k] = "Napis nie mieści się na rysunku. Skróć go."; continue; }
    const b = T.find((x) => { if (x === e || x.ownerSVGElement !== e.ownerSVGElement) return false; const r = x.getBoundingClientRect(); return Math.min(a.right, r.right) - Math.max(a.left, r.left) > 2 && Math.min(a.bottom, r.bottom) - Math.max(a.top, r.top) > a.height * 0.45; });
    if (b) out[k] = `Napis zachodzi na „${b.textContent}”. Skróć go.`;
  }
  return out;
}

const wiersze = (t: string) => Math.min(8, Math.max(1, Math.ceil(t.length / 38)));

export default function OpisyEditor({ id, k, tytul, initial, fresh, miejsca }: { id: string; k: string; tytul: string; initial: string; fresh: boolean; miejsca: Miejsce[] }) {
  const path = opisyPath(id);
  const [teksty, setTeksty] = useState<Wpis[]>(() => czytajOpisy(initial)?.teksty ?? []);
  const [pola, setPola] = useState<Pole[]>([]);
  const [zle, setZle] = useState<Record<string, string>>({});
  const [wybrane, setWybrane] = useState<string | null>(null);
  const [szukaj, setSzukaj] = useState("");
  const [tab, setTab] = useState<"opisy" | "kontrola">("opisy");
  const [view, setView] = useState<View>("edit");
  const box = useRef<HTMLDivElement>(null), panelRef = useRef<HTMLElement>(null);

  const [maPlik, setMaPlik] = useState(!fresh);
  const loadText = useCallback((text: string) => { setTeksty(czytajOpisy(text)?.teksty ?? []); if (text) setMaPlik(true); }, []);
  const current = useMemo(() => (teksty.length || maPlik ? opisyYaml({ id, tytul, teksty }) : ""), [id, tytul, teksty, maPlik]);
  const zmiany = useMemo(() => new Map(teksty.map((t) => [klucz(t.bylo), t])), [teksty]);

  // grafika czyta zmieniane teksty z pamięci modułu (src/lib/opisy.ts)
  const klient = useSyncExternalStore(bezZmian, () => true, () => false); // na serwerze nie ma wersji roboczej, więc grafika powstaje dopiero w przeglądarce
  const grafika = () => { if (!klient) return null; ustawRobocze(id, teksty); return grafiki[k]?.(); };
  useEffect(() => { ustawRobocze(id, teksty); return () => ustawRobocze(null); }, [id, teksty]);

  const odczytaj = useCallback(() => {
    const nowe = czytajPola(box.current, id);
    if (nowe.length) setPola((p) => (JSON.stringify(p) === JSON.stringify(nowe) ? p : nowe));
    const u = uklad(box.current, id, new Set(zmiany.keys()));
    if (nowe.length) setZle((z) => (JSON.stringify(z) === JSON.stringify(u) ? z : u));
  }, [id, zmiany]);
  useEffect(() => {
    if (view !== "edit" || !box.current) return;
    let t = window.setTimeout(odczytaj, 60);
    const mo = new MutationObserver(() => { window.clearTimeout(t); t = window.setTimeout(odczytaj, 200); });
    mo.observe(box.current, { childList: true, subtree: true, attributes: true, attributeFilter: ["data-opis"] });
    return () => { window.clearTimeout(t); mo.disconnect(); };
  }, [odczytaj, view, klient]);

  // wyróżnienie tekstu wybranego na liście
  useEffect(() => {
    const L = bloki(box.current, id).filter((e) => e.getAttribute("data-opis") === wybrane);
    L.forEach((e) => e.setAttribute("data-opis-wybrany", ""));
    return () => L.forEach((e) => e.removeAttribute("data-opis-wybrany"));
  }, [wybrane, id, pola, teksty]);

  const validate = useCallback(async (text: string): Promise<Problem[]> => {
    if (!text) return [];
    const { sprawdzOpisy } = await import("@/lib/edytor/walidacja");
    return [...sprawdzOpisy(path, text), ...Object.entries(zle).map(([kl, m]) => ({ where: `„${zmiany.get(kl)?.jest ?? kl}”`, message: m }))];
  }, [path, zle, zmiany]);
  const d = useDokument({ path, initial, current, extra: NIC, extraLabels: BEZ, loadText, validate, onPublished: () => setMaPlik(true), fresh });

  const zmien = (p: Pole, v: string) => setTeksty((T) => {
    const i = T.findIndex((t) => klucz(t.bylo) === p.k);
    if (rowny(v) === rowny(p.bylo)) return T.filter((_, j) => j !== i);
    const w = { bylo: i >= 0 ? T[i].bylo : p.bylo, jest: v };
    return i >= 0 ? T.map((t, j) => (j === i ? w : t)) : [...T, w];
  });
  const doPola = (kl: string) => {
    setTab("opisy"); setWybrane(kl); setSzukaj("");
    window.setTimeout(() => { const el = panelRef.current?.querySelector<HTMLElement>(`[data-pole="${CSS.escape(kl)}"]`); el?.closest("details")?.setAttribute("open", ""); el?.scrollIntoView({ block: "center", behavior: "smooth" }); el?.focus({ preventScroll: true }); }, 40);
  };

  const q = szukaj.trim().toLocaleLowerCase("pl");
  const widac = pola.filter((p) => !q || p.bylo.toLocaleLowerCase("pl").includes(q) || zmiany.get(p.k)?.jest.toLocaleLowerCase("pl").includes(q));
  const poza = teksty.filter((t) => pola.length > 0 && !pola.some((p) => p.k === klucz(t.bylo)));

  const pole = (p: Pole) => {
    const w = zmiany.get(p.k), v = w ? (rowny(w.jest) ? zLiczbami(w.jest, w.bylo) : w.jest) : p.bylo, blad = (w && bladOpisu(w)) || zle[p.k];
    return (
      <div key={p.k} className={`op-pole${w ? " is-zm" : ""}${blad ? " is-zle" : ""}`}>
        <textarea data-pole={p.k} rows={wiersze(v)} value={v} aria-label={`Opis: ${p.bylo}`} aria-invalid={!!blad} spellCheck lang="pl"
          onFocus={() => setWybrane(p.k)} onBlur={() => setWybrane((x) => (x === p.k ? null : x))} onChange={(e) => zmien(p, e.target.value)} />
        {p.czesci.length > 0 && <small>{p.czesci.map((c, i) => `{${i + 1}} = ${c}`).join(", ")}</small>}
        {blad && <small className="ed-err" role="alert">{blad}</small>}
        {w && <small className="op-bylo">Było: {p.bylo} <button type="button" onClick={() => zmien(p, p.bylo)}>Cofnij</button></small>}
      </div>
    );
  };

  const panel = (
    <aside className="rys-panel ed-panel" aria-label="Opisy rysunku" ref={panelRef}>
      <div className="rys-seg ed-tabs" role="tablist">
        <button type="button" role="tab" aria-selected={tab === "opisy"} onClick={() => setTab("opisy")}>Opisy{teksty.length ? ` (${teksty.length} zmienione)` : ""}</button>
        <button type="button" role="tab" aria-selected={tab === "kontrola"} onClick={() => setTab("kontrola")}>Kontrola{d.problems.length ? ` (${d.problems.length})` : ""}</button>
      </div>
      {tab === "kontrola" ? (d.problems.length
        ? <ul className="ed-problems">{d.problems.map((p, i) => <li key={i}><b>{p.where}</b>{p.message}</li>)}</ul>
        : <p className="ed-ok">{ei.check} Bez błędów. Opisy można opublikować.</p>) : (
        <>
          <input className="ed-search" type="search" value={szukaj} placeholder="Szukaj w opisach…" aria-label="Szukaj w opisach" onChange={(e) => setSzukaj(e.target.value)} />
          {pola.length === 0 && <p className="rys-tip">Wczytuję grafikę…</p>}
          {GRUPY.map((g) => {
            const L = widac.filter((p) => p.g === g); if (!L.length) return null;
            return g === "Symbole i jednostki"
              ? <details key={g} className="op-sym" open={!!q}><summary>{g} ({L.length})</summary>{L.map(pole)}</details>
              : <Group key={g} title={g}>{L.map(pole)}</Group>;
          })}
          {poza.length > 0 && <Group title="Zmienione w innym stanie grafiki">
            {poza.map((t) => <div key={t.bylo} className="op-pole is-zm"><p>{t.jest}</p><small className="op-bylo">Było: {t.bylo} <button type="button" onClick={() => setTeksty((T) => T.filter((x) => x !== t))}>Cofnij</button></small></div>)}
          </Group>}
          <p className="rys-tip">Teksty, które grafika pokazuje dopiero po zmianie suwaka albo przycisku, pojawią się tu, gdy ją tak ustawisz.</p>
          {miejsca.length > 0 && <Group title="Gdzie jest ten rysunek"><ul className="op-gdzie">{miejsca.map((m) => <li key={m.href}><Link href={m.href} target="_blank">{m.t}</Link></li>)}</ul></Group>}
        </>
      )}
    </aside>
  );

  return (
    <EditorShell telefon d={d} path={path} current={current || opisyYaml({ id, tytul, teksty: [] })} loadText={loadText} view={view} setView={setView}
      crumbs={<><Link href="/edytor/rysunki">Rysunki</Link> › <b>{tytul}</b></>} liveHref={miejsca[0]?.href ?? "/"} defaultMessage={`Opisy rysunku: ${tytul}`}
      toolbar={<div className="rys-bar ed-bar"><span className="rys-tip">Kliknij tekst na rysunku albo wybierz go z listy. Liczby i kształty zostają w kodzie strony.</span></div>}
      page={<div className="op-graf" ref={box} onClick={(e) => { const b = (e.target as Element).closest("[data-opis]"); if (b && !b.closest("button, label, a, select, summary")) doPola(b.getAttribute("data-opis")!); }}><article className="code-card grid gap-6">{grafika()}</article></div>}
      panel={panel}
      status={<><StatusCheck problems={d.problems} /><span className="rys-hint">Szkic zapisuje się sam.</span></>} />
  );
}
const bezZmian = () => () => {};
const NIC: never[] = [], BEZ: string[] = [];
