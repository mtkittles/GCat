"use client";

import { useId, useRef, useState, type PointerEvent as RPointerEvent } from "react";
import { Fig, T } from "@/components/fig";
import { Przyciski, Przywroc, Suwak, zPrzykladem } from "@/components/sterowanie";
import { chwytPionowy, chwytPoziomy } from "@/lib/ui/chwyt";

/*
  Grafiki działu Płytki ISO, część „materiał i gatunek” (raport 01–09, paczka D2): mapa obszarów łamaczy, numer grupy
  zastosowania ISO 513, kierunek doboru gatunku i warstwy powłoki. Skale poglądowe — liczby podaje karta płytki.
*/
type Pt = [number, number];
const r1 = (x: number) => Math.round(x * 10) / 10;
const clamp = (x: number, a: number, b: number) => Math.max(a, Math.min(b, x));

/** Przeciąganie w układzie rysunku: współrzędne wskaźnika przeliczone na viewBox. */
function usePrzeciagnij(ruch: (p: Pt) => void) {
  const ref = useRef<SVGGElement>(null);
  const [drag, setDrag] = useState(false);
  const w = (e: RPointerEvent<SVGRectElement>) => {
    const svg = ref.current?.ownerSVGElement, m = svg?.getScreenCTM(); if (!svg || !m) return;
    const pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY;
    const q = pt.matrixTransform(m.inverse()); ruch([q.x, q.y]);
  };
  return { ref, drag, zdarzenia: {
    onPointerDown: (e: RPointerEvent<SVGRectElement>) => { (e.target as Element).setPointerCapture(e.pointerId); setDrag(true); w(e); },
    onPointerMove: (e: RPointerEvent<SVGRectElement>) => { if (drag) w(e); },
    onPointerUp: () => setDrag(false), onPointerCancel: () => setDrag(false),
  } };
}

/* ================= obszary pracy łamaczy: wybierz geometrię, przeciągnij punkt ================= */
const OBSZARY: Record<string, { n: string; x: [number, number]; y: [number, number] }> = {
  wyk: { n: "wykańczający", x: [4, 38], y: [3, 33] },
  sr: { n: "średni", x: [20, 68], y: [16, 66] },
  zgr: { n: "zgrubny", x: [46, 96], y: [42, 97] },
};
export type PolozenieW = "w" | "f-" | "f+" | "a-" | "a+";
/** Położenie punktu (posuw, głębokość w % osi) względem obszaru geometrii. Za duży posuw ma pierwszeństwo — obciąża krawędź najbardziej. */
export function polozenieWObszarze(g: string, f: number, a: number): PolozenieW {
  const o = OBSZARY[g];
  return f > o.x[1] ? "f+" : a > o.y[1] ? "a+" : f < o.x[0] ? "f-" : a < o.y[0] ? "a-" : "w";
}
const OPIS_W: Record<PolozenieW, string> = {
  w: "Punkt leży w obszarze tej geometrii. Wartości potwierdź w karcie płytki.",
  "f-": "Posuw za mały dla tego rowka: wiór może być długi i się nie łamać.",
  "a-": "Głębokość za mała dla tego rowka: wiór może być długi i się nie łamać.",
  "f+": "Posuw za duży dla tego rowka: wiór rozpada się na bardzo krótkie odcinki, a krawędź jest mocno obciążona.",
  "a+": "Głębokość większa, niż przewiduje ta geometria. Szukaj geometrii do większych głębokości.",
};
const slownie = (v: number) => (v < 34 ? "mały" : v < 67 ? "średni" : "duży");
const slownieA = (v: number) => (v < 34 ? "mała" : v < 67 ? "średnia" : "duża");
export const BreakerMap = zPrzykladem(function BreakerMap() {
  const id = useId();
  const [g, setG] = useState("sr");
  const [[f, a], setP] = useState<Pt>([30, 25]);
  const x0 = 34, y0 = 186, w = 306, h = 140, X = (v: number) => x0 + (v / 100) * w, Y = (v: number) => y0 - (v / 100) * h;
  const { ref, drag, zdarzenia } = usePrzeciagnij(([x, y]) => setP([Math.round(clamp(((x - x0) / w) * 100, 2, 98)), Math.round(clamp(((y0 - y) / h) * 100, 2, 98))]));
  const stan = polozenieWObszarze(g, f, a);
  const inne = Object.keys(OBSZARY).filter((k) => k !== g && polozenieWObszarze(k, f, a) === "w").map((k) => OBSZARY[k].n);
  return (
    <Fig id="tlo" code="f–ap" title="Obszar pracy łamacza: przeciągnij punkt" h={220}
      legend={[["acc", "obszar wybranej geometrii"], ["s2", "punkt pracy"]]}
      caption={<>Schemat bez skali, zakresy mogą się pokrywać. Parametry odczytaj z karty płytki dla danego materiału.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <Przyciski radio label="Geometria łamacza" v={g} set={setG} items={Object.entries(OBSZARY).map(([k, o]) => [k, o.n])} />
        <div className="ws-rows">
          <Suwak id={`${id}-f`} n="Posuw" sym="f" min={2} max={98} step={1} v={f} set={(v) => setP([v, a])} txt={slownie(f)} />
          <Suwak id={`${id}-a`} n="Głębokość skrawania" sym="a_p" min={2} max={98} step={1} v={a} set={(v) => setP([f, v])} txt={slownieA(a)} />
        </div>
        <div className="ia-akcje"><Przywroc /></div>
        <dl className="mht-dl" aria-live="polite">
          <div><dt>{OBSZARY[g].n}</dt><dd>{OPIS_W[stan]}</dd></div>
          <div><dt>Inne</dt><dd>{inne.length ? `W tym punkcie pracuje też łamacz ${inne.join(" i ")}.` : "W tym punkcie nie pracuje żaden inny łamacz z rysunku."}</dd></div>
        </dl>
      </div>}>
      {(c) => (
        <g ref={ref}>
          <line x1={x0} y1={y0} x2={x0 + w + 6} y2={y0} className="p-con" markerEnd={c.a("dim")} />
          <line x1={x0} y1={y0} x2={x0} y2={y0 - h - 6} className="p-con" markerEnd={c.a("dim")} />
          <T x={x0 + w} y={y0 + 20} anchor="end" cls="t-sm t-mut">posuw f [mm/obr]</T>
          <T x={x0 - 6} y={y0 - h - 14} cls="t-sm t-mut">głębokość ap [mm]</T>
          {Object.entries(OBSZARY).map(([k, o]) => (
            <g key={k}>
              <rect x={r1(X(o.x[0]))} y={r1(Y(o.y[1]))} width={r1(((o.x[1] - o.x[0]) / 100) * w)} height={r1(((o.y[1] - o.y[0]) / 100) * h)} rx={10}
                className={k === g ? "p-acc thick" : "p-con"} fill={k === g ? "var(--accent-soft)" : "none"} opacity={k === g ? 1 : 0.55} />
              <T x={r1(X(o.x[0]) + 8)} y={r1(k === "wyk" ? Y(o.y[0]) - 8 : Y(o.y[1]) + 16)} cls={k === g ? "t-sm t-b t-acc" : "t-sm t-mut"}>{o.n}</T>
            </g>
          ))}
          <line x1={r1(X(f))} y1={r1(Y(a))} x2={r1(X(f))} y2={y0} className="p-ext" />
          <line x1={x0} y1={r1(Y(a))} x2={r1(X(f))} y2={r1(Y(a))} className="p-ext" />
          <circle cx={r1(X(f))} cy={r1(Y(a))} r={drag ? 9 : 8} fill="var(--s2)" stroke="var(--ink)" strokeWidth={1.5} />
          <rect x={x0} y={y0 - h} width={w} height={h} fill="transparent" ref={chwytPoziomy} style={{ cursor: "move" }} {...zdarzenia} />
        </g>
      )}
    </Fig>
  );
});

/* ================= dobór gatunku: obróbka i warunki → kierunek na skali, bez numeru ================= */
const OBR = ["wykańczająca", "średnia", "zgrubna"], WAR = ["dobre", "średnie", "trudne"];
/** Dziewięć pól: kierunek wyboru opisany słowami (raport 05.05 — numer z dwóch pól udawałby dokładność). */
export const KIERUNEK: string[][] = [
  ["Szukaj gatunku odpornego na ścieranie i ciepło. Sprawdź w katalogu zakres prędkości.",
    "Zacznij od gatunku odpornego na ścieranie. Gdy krawędź się wykrusza, porównaj gatunek z wyższym numerem.",
    "Porównaj gatunki ze środka skali i geometrię do małych posuwów. Sprawdź, czy katalog dopuszcza skrawanie przerywane."],
  ["Porównaj gatunki między odpornością na ścieranie a środkiem skali.",
    "Zacznij od środka skali. Potem skoryguj wybór po obejrzeniu krawędzi.",
    "Przesuń wybór w stronę odporności na wykruszenia. Sprawdź zakres dla skrawania przerywanego."],
  ["Porównaj gatunki ze środka skali i mocną geometrię. Sprawdź, jaki posuw i głębokość dopuszcza karta płytki.",
    "Przesuń wybór w stronę odporności na wykruszenia. Sprawdź dopuszczalny posuw i głębokość.",
    "Szukaj gatunku odpornego na wykruszenia. Sprawdź w katalogu zakres dla skrawania przerywanego, geometrię ostrza i dopuszczalny posuw."],
];
const STREFA = ["bliżej odporności na ścieranie", "między ścieraniem a środkiem", "środek skali", "między środkiem a wykruszeniami", "bliżej odporności na wykruszenia"];
/** Strefa 0…4 na skali — zawsze wewnątrz osi P01–P50. */
export const strefaGatunku = (o: number, w: number) => o + w;
export function GradeChooser() {
  const [o, setO] = useState(1);
  const [w, setW] = useState(0);
  const z = strefaGatunku(o, w), x0 = 30, x1 = 330, y = 122, sw = (x1 - x0) / 5, X = (n: number) => x0 + ((n - 1) / 49) * (x1 - x0);
  return (
    <Fig id="tgp" title="Dobór gatunku: obróbka i warunki" h={196}
      legend={[["acc", "część skali, od której zacząć"]]}
      caption={<>Przykład dla stali P. Kierunki według ISO 513, położenie poglądowe: zakres gatunku podaje katalog.</>}
      notes={<div className="mht-panel fig-ws">
        <Przyciski radio label="Rodzaj obróbki" v={String(o)} set={(x) => setO(Number(x))} items={OBR.map((n, i) => [String(i), n])} />
        <Przyciski radio label="Warunki skrawania" v={String(w)} set={(x) => setW(Number(x))} items={WAR.map((n, i) => [String(i), `warunki ${n}`])} />
        <dl className="mht-dl" aria-live="polite">
          <div><dt>Skala P</dt><dd>{STREFA[z]}</dd></div>
          <div><dt>Kierunek</dt><dd>{KIERUNEK[o][w]}</dd></div>
        </dl>
      </div>}>
      {(c) => (
        <g>
          <line x1={166} y1={74} x2={x0} y2={74} className="p-acc" markerEnd={c.a("acc")} />
          <T x={x0} y={48} cls="t-sm t-b">odporność na ścieranie</T>
          <T x={x0} y={64} cls="t-sm t-mut">większa prędkość</T>
          <line x1={194} y1={74} x2={x1} y2={74} className="p-s2" markerEnd={c.a("s2")} />
          <T x={x1} y={48} anchor="end" cls="t-sm t-b">odporność na wykruszenia</T>
          <T x={x1} y={64} anchor="end" cls="t-sm t-mut">większy posuw</T>
          <rect x={x0} y={y - 11} width={x1 - x0} height={22} rx={11} className="matryca" />
          <g className="tgp-mark" style={{ transform: `translateX(${r1(z * sw)}px)` }}>
            <rect x={x0} y={y - 11} width={sw} height={22} rx={11} fill="var(--accent)" />
            <path d={`M ${x0 + sw / 2} ${y - 14} l -8 -13 h 16 z`} fill="var(--accent)" />
          </g>
          {[1, 10, 20, 30, 40, 50].map((n) => <g key={n}>
            <line x1={r1(X(n))} y1={y + 13} x2={r1(X(n))} y2={y + 19} className="p-con" />
            <T x={r1(X(n))} y={y + 33} anchor="middle" cls="t-tick">P{String(n).padStart(2, "0")}</T>
          </g>)}
          <T x={180} y={y + 56} anchor="middle" cls="t-sm t-b">{STREFA[z]}</T>
        </g>
      )}
    </Fig>
  );
}

/* ================= grupy ISO 513: kolor i numer grupy zastosowania ================= */
const GR: { k: string; n: string; max: number; col: string; mat: string }[] = [
  { k: "P", n: "stale", max: 50, col: "#2563eb", mat: "stal i staliwo, bez nierdzewnych austenitycznych i duplex" },
  { k: "M", n: "stale nierdzewne", max: 40, col: "#eab308", mat: "stal i staliwo nierdzewne austenityczne i duplex" },
  { k: "K", n: "żeliwa", max: 40, col: "#dc2626", mat: "żeliwo szare, sferoidalne i ciągliwe" },
  { k: "N", n: "nieżelazne", max: 30, col: "#16a34a", mat: "aluminium i inne metale nieżelazne, materiały niemetalowe" },
  { k: "S", n: "nadstopy i tytan", max: 30, col: "#92400e", mat: "stopy żaroodporne na bazie żelaza, niklu i kobaltu, tytan" },
  { k: "H", n: "hartowane", max: 30, col: "#6b7280", mat: "stal hartowana, żeliwo hartowane i zabielone" },
];
export function GroupNumbers() {
  const [gi, setGi] = useState(0);
  const [num, setNum] = useState(25);
  const g = GR[gi], n = Math.min(num, g.max);
  const x0 = 40, x1 = 320, X = (v: number) => x0 + ((v - 1) / 49) * (x1 - x0), y = 150;
  const { ref, drag, zdarzenia } = usePrzeciagnij(([x]) => setNum(clamp(Math.round((1 + ((x - x0) / (x1 - x0)) * 49) / 5) * 5 || 1, 1, g.max)));
  const lab = `${g.k}${String(n).padStart(2, "0")}`;
  return (
    <Fig id="tgn" title="Grupa ISO 513: przeciągnij numer" h={216}
      legend={[["acc", "numer grupy zastosowania"]]}
      caption={<>Grupy, kolory i zakresy numerów według ISO 513 (tab. 5). Skala P kończy się na 50, M i K na 40, a N, S i H na 30.</>}
      notes={<div className="mht-panel fig-ws">
        <Przyciski radio label="Grupa materiału" v={String(gi)} set={(x) => setGi(Number(x))} items={GR.map((q, i) => [String(i), `${q.k}: ${q.n}`])} />
        <div className="ia-akcje">
          <button type="button" className="ia-play" disabled={n === 1} onClick={() => setNum(n <= 5 ? 1 : n - 5)}>Poprzedni numer</button>
          <button type="button" className="ia-play" disabled={n === g.max} onClick={() => setNum(n === 1 ? 5 : n + 5)}>Następny numer</button>
        </div>
        <dl className="mht-dl" aria-live="polite">
          <div><dt>Grupa {g.k}</dt><dd>{g.mat}</dd></div>
          <div><dt>{lab}</dt><dd>{n <= g.max * 0.35 ? "niski numer: większa prędkość, większa odporność na ścieranie" : n >= g.max * 0.7 ? "wysoki numer: większy posuw, większa odporność na wykruszenia" : "środek skali tej grupy"}</dd></div>
        </dl>
      </div>}>
      {(c) => (
        <g ref={ref}>
          <rect x={20} y={40} width={56} height={38} rx={6} fill={g.col} />
          <T x={48} y={66} anchor="middle" cls={`t-b tgn-lit${g.k === "M" ? " is-ciemna" : ""}`}>{g.k}</T>
          <T x={88} y={56} cls="t-sm t-b">grupa {g.k}: {g.n}</T>
          <T x={88} y={72} cls="t-sm t-mut">zakres {g.k}01–{g.k}{g.max}</T>
          <rect x={x0} y={y - 9} width={X(g.max) - x0} height={18} rx={9} fill={g.col} opacity={0.35} />
          {g.max < 50 && <rect x={X(g.max)} y={y - 9} width={x1 - X(g.max)} height={18} rx={9} className="matryca" opacity={0.5} />}
          {[1, 10, 20, 30, 40, 50].map((v) => <g key={v} opacity={v > g.max ? 0.35 : 1}>
            <line x1={X(v)} y1={y + 11} x2={X(v)} y2={y + 17} className="p-con" />
            <T x={X(v)} y={y + 31} anchor="middle" cls="t-tick">{String(v).padStart(2, "0")}</T>
          </g>)}
          <line x1={166} y1={118} x2={x0 - 10} y2={118} className="p-acc" markerEnd={c.a("acc")} />
          <T x={x0 - 10} y={108} cls="t-sm">odporność na ścieranie</T>
          <line x1={194} y1={118} x2={x1 + 10} y2={118} className="p-s2" markerEnd={c.a("s2")} />
          <T x={x1 + 10} y={108} anchor="end" cls="t-sm">odporność na wykruszenia</T>
          <circle cx={r1(X(n))} cy={y} r={drag ? 12 : 11} fill={g.col} stroke="var(--ink)" strokeWidth={1.5} />
          <T x={r1(X(n))} y={y + 52} anchor="middle" cls="t-mono t-b">{lab}</T>
          <rect x={x0 - 10} y={y - 20} width={x1 - x0 + 20} height={40} fill="transparent" ref={chwytPoziomy} style={{ cursor: "ew-resize" }} {...zdarzenia} />
        </g>
      )}
    </Fig>
  );
}

/* ================= warstwy powłoki: przeciągnij głębokość starcia ================= */
interface Warstwa { n: string; gr: number; col: string; rola: string }
/** Od powierzchni w głąb; grubości w pikselach rysunku, bez skali. */
const POWLOKI: Record<"CVD" | "PVD", { w: Warstwa[]; opis: string }> = {
  CVD: { opis: "przykładowy układ trzech warstw", w: [
    { n: "TiN", gr: 18, col: "#c9a227", rola: "Warstwa zewnętrzna. Złoty kolor ułatwia zobaczyć, gdzie powłoka się starła." },
    { n: "Al₂O₃", gr: 34, col: "#475569", rola: "Ogranicza przepływ ciepła do podłoża i zużycie kraterowe." },
    { n: "MT-TiCN", gr: 40, col: "#9f5f6b", rola: "Twarda warstwa, ogranicza ścieranie." },
  ] },
  PVD: { opis: "jedna cienka warstwa, w innych gatunkach może być ich więcej", w: [
    { n: "(Al,Ti)N", gr: 22, col: "#6d5fa8", rola: "Cienka twarda warstwa. Krawędź może pozostać ostra." },
  ] },
};
/** Warstwa na dnie śladu zużycia; null = powłoka przetarta, pracuje podłoże. */
export function warstwaNaDnie(p: "CVD" | "PVD", gl: number): Warstwa | null {
  let s = 0;
  for (const x of POWLOKI[p].w) { s += x.gr; if (gl < s) return x; }
  return null;
}
export const CoatingLayers = zPrzykladem(function CoatingLayers() {
  const id = useId();
  const [p, setP] = useState<"CVD" | "PVD">("CVD");
  const [gl, setGl] = useState(28);
  const x0 = 24, x1 = 250, y0 = 58, max = 112, { w, opis } = POWLOKI[p];
  const { ref, zdarzenia } = usePrzeciagnij(([, y]) => setGl(Math.round(clamp(y - y0, 0, max))));
  const dno = warstwaNaDnie(p, gl), xc = (x0 + x1) / 2, pol = 74;
  const tops = w.map((_, i) => y0 + w.slice(0, i).reduce((s, q) => s + q.gr, 0));
  const ySub = y0 + w.reduce((s, q) => s + q.gr, 0);
  return (
    <Fig id="tpwl" title="Warstwy powłoki: przeciągnij głębokość zużycia" h={236}
      legend={[["s2", "ślad zużycia"]]}
      caption={<>Przykładowe powłoki, schemat bez skali. Układ i liczba warstw zależą od gatunku.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <Przyciski radio label="Powłoka" v={p} set={(x) => setP(x as "CVD" | "PVD")} items={[["CVD", "CVD"], ["PVD", "PVD"]]} />
        <div className="ws-rows"><Suwak id={`${id}-g`} n="Głębokość zużycia" min={0} max={max} step={1} v={gl} set={setGl} txt={gl === 0 ? "brak" : dno ? dno.n : "podłoże"} /></div>
        <div className="ia-akcje"><Przywroc /></div>
        <dl className="mht-dl" aria-live="polite">
          <div><dt>Na dnie</dt><dd>{dno ? <><b>{dno.n}</b>. {dno.rola}</> : <><b>Podłoże z węglika.</b> Powłoka jest w tym miejscu przetarta i już go nie osłania.</>}</dd></div>
          <div><dt>{p}</dt><dd>{opis}</dd></div>
        </dl>
      </div>}>
      {(c) => (
        <g ref={ref}>
          <T x={x0} y={46} cls="t-sm t-b">przekrój {p}</T>
          <rect x={x0} y={ySub} width={x1 - x0} height={r1(212 - ySub)} className="holder" />
          <T x={x1 + 10} y={206} cls="t-sm">podłoże</T>
          {w.map((q, i) => <g key={q.n}>
            <rect x={x0} y={tops[i]} width={x1 - x0} height={q.gr} fill={q.col} />
            <T x={x1 + 10} y={tops[i] + q.gr / 2 + 4} cls={dno?.n === q.n ? "t-sm t-b t-acc" : "t-sm"}>{q.n}</T>
          </g>)}
          {gl > 0 && <path d={`M ${xc - pol} ${y0 - 1} Q ${xc} ${y0 + 2 * gl} ${xc + pol} ${y0 - 1} Z`} fill="var(--paper)" />}
          {gl > 0 && <path d={`M ${xc - pol} ${y0} Q ${xc} ${y0 + 2 * gl} ${xc + pol} ${y0}`} className="p-s2" fill="none" />}
          <line x1={xc} y1={y0 - 14} x2={xc} y2={r1(y0 + gl)} className="p-dim" markerEnd={c.a("dim")} />
          <circle cx={xc} cy={r1(y0 + gl)} r={6} fill="var(--s2)" stroke="var(--ink)" strokeWidth={1.5} />
          <line x1={x1 + 82} y1={ySub} x2={x1 + 82} y2={y0} className="p-acc" markerEnd={c.a("acc")} />
          <T x={x1 + 92} y={46} anchor="end" cls="t-sm t-acc">kolejność</T>
          <rect x={x0} y={y0 - 16} width={x1 - x0} height={max + 34} fill="transparent" ref={chwytPionowy} style={{ cursor: "ns-resize" }} {...zdarzenia} />
        </g>
      )}
    </Fig>
  );
});
