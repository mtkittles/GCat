"use client";
import { noz2d, type Pkt } from "@/lib/noze2d";
import { useId, type CSSProperties } from "react";
import { useTicker } from "./live";

/*
  Podglądy „żywych kart” (pulpit i Technologia). Rysunki schematyczne — bez wymiarów do odczytu; liczby, które
  pokazują (obroty, oznaczenie płytki, twardość), wynikają ze wzoru albo z danych artykułów. Kolory z klas pv-* (obszary.css):
  akcent, tekst, linie i kolory ruchu G00/G01/G02-G03. Ruch tylko pod [data-live] i przy `live` (useLive).
*/

/* ---------- pulpit: obszary ---------- */

/** Programowanie CNC: kontur z korekcją promienia rysowany po torze + bloki programu w kolorach ruchu. */
export function CncPreview() {
  return (
    <svg viewBox="50 8 480 156" preserveAspectRatio="xMidYMid meet" aria-hidden>
      <rect x="150" y="40" width="220" height="110" rx="14" className="pv-part" />
      <path d="M60 165V24H130" className="pv-g0 pv-dash" />
      <path className="pv-g1 pv-trace" pathLength={100}
        d="M130 24V60H150v76a14 14 0 0 0 14 14h192a14 14 0 0 0 14-14V54a14 14 0 0 0-14-14H164a14 14 0 0 0-14 14" />
      <g className="pv-code" style={{ fontSize: 18 }}>
        <text x="392" y="56" className="pv-t-mut">G41 D1</text>
        <text x="392" y="80" className="pv-t-g1">G01 Y136.</text>
        <text x="392" y="104" className="pv-t-g2">G03 X164.</text>
        <text x="392" y="128" className="pv-t-g2">Y150. R14.</text>
        <text x="392" y="152" className="pv-t-g1">G01 X356.</text>
      </g>
    </svg>
  );
}

/** Frez trzpieniowy z przesuwającymi się rowkami (obrót) — wspólny dla Technologii na pulpicie i karty Narzędzia. */
function MillBody({ x, y, w, h, cut }: { x: number; y: number; w: number; h: number; cut: string }) {
  const n = Math.ceil((w + h) / 24) + 2;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} className="pv-tool" />
      <clipPath id={cut}><rect x={x} y={y} width={w} height={h} /></clipPath>
      <g clipPath={`url(#${cut})`}>
        <g className="pv-flutes">
          {Array.from({ length: n }, (_, i) => <path key={i} d={`M${x - h - 24 + i * 24} ${y}l${h} ${h}`} className="pv-ink2" />)}
        </g>
      </g>
      <path d={`M${x + w} ${y}v${h}`} className="pv-edge" />
    </g>
  );
}

export function TechPreview() {
  const id = useId().replace(/:/g, "");
  return (
    <svg viewBox="50 34 430 122" preserveAspectRatio="xMidYMid meet" aria-hidden>
      <path d="M30 95h500" className="pv-axis" />
      <path d="M60 74h150v42H60z" className="pv-shank" />
      <path d="M210 80h32v30h-32z" className="pv-shank" />
      <MillBody x={242} y={66} w={220} h={58} cut={`m${id}`} />
    </svg>
  );
}

/** Pomiar i jakość: oś otworu krąży w polu ⌀ (ruch pq-os), ramka tolerancji i profil powierzchni pod igłą. */
const PROFIL_P = Array.from({ length: 58 }, (_, i) => `${i ? "L" : "M"}${214 + i * 5} ${(122 + 9 * Math.sin(i * 0.9) + 6 * Math.sin(i * 2.3 + 1)).toFixed(1)}`).join("");
export function PomiarPreview() {
  return (
    <svg viewBox="28 8 480 156" preserveAspectRatio="xMidYMid meet" aria-hidden>
      <path d="M36 86h144M108 14v144" className="pv-axis" />
      <circle cx="108" cy="86" r="58" className="pq-pole" />
      <g transform="translate(108 86) scale(.72)"><g className="pq-os"><circle r="10" className="pq-pkt" /></g></g>
      <g className="pv-ink2-s"><rect x="214" y="28" width="250" height="40" fill="none" /><path d="M258 28v40M352 28v40M389 28v40M427 28v40" /><circle cx="236" cy="48" r="8" /><path d="M222 48h28M236 34v28" /></g>
      <g className="pv-code pv-t-ink2" style={{ fontSize: 19 }}><text x="305" y="55" textAnchor="middle">⌀0,2</text><text x="371" y="55" textAnchor="middle">A</text><text x="408" y="55" textAnchor="middle">B</text><text x="446" y="55" textAnchor="middle">C</text></g>
      <path d="M208 122h298" className="pv-axis" /><path d={PROFIL_P} className="pv-a pv-trace" pathLength={100} />
    </svg>
  );
}

/* ---------- Technologia: karty działów ---------- */

const PARTS = ["chwyt", "szyjka", "część robocza", "ostrze czołowe"];

/** Narzędzia: frez z odnośnikami 1–4 podświetlanymi po kolei. */
export function MillParts({ live }: { live: boolean }) {
  const id = useId().replace(/:/g, "");
  const p = useTicker(live, 1400, PARTS.length);
  const call = (i: number, x: number, y1: number, y2: number, cy: number) => (
    <g key={i} className={p === i ? "pv-call is-on" : "pv-call"}>
      <line x1={x} y1={y1} x2={x} y2={y2} />
      <circle cx={x} cy={cy} r="12" />
      <text x={x} y={cy + 5} textAnchor="middle" style={{ fontSize: 14.5 }}>{i + 1}</text>
    </g>
  );
  return (
    <div className="pv-mill">
      <div className="well pv-mill-fig">
        <svg viewBox="0 0 420 200" preserveAspectRatio="xMidYMid meet" aria-hidden>
          <path d="M14 100h392" className="pv-axis" />
          <path d="M28 82h118v36H28z" className="pv-shank" />
          <path d="M146 87h28v26h-28z" className="pv-shank" />
          <MillBody x={174} y={72} w={196} h={56} cut={`p${id}`} />
          <g className="pv-code">
            {call(0, 86, 46, 82, 36)}
            {call(1, 160, 46, 87, 36)}
            {call(2, 250, 46, 72, 36)}
            {call(3, 370, 152, 128, 162)}
          </g>
          <path d="M174 184h196" className="pv-mut-s" />
          <text x="272" y="196" textAnchor="middle" className="pv-code pv-t-mut" style={{ fontSize: 14.5 }}>część robocza</text>
        </svg>
      </div>
      <ol className="pv-parts" aria-hidden>
        {PARTS.map((t, i) => <li key={t} className={p === i ? "is-on" : undefined}><b>{i + 1}</b>{t}</li>)}
      </ol>
    </div>
  );
}

/* Oznaczenie płytki według ISO 1832 — przykład CNMG 120408 (pozycje: kształt, kąt przyłożenia, tolerancja, otwór i łamacz, krawędź, grubość, promień naroża). */
const ISO: [string, string][] = [
  ["C", "kształt: romb 80°"], ["N", "kąt przyłożenia 0°"], ["M", "klasa tolerancji"], ["G", "otwór i łamacz wióra"],
  ["12", "długość krawędzi skrawającej"], ["04", "grubość płytki"], ["08", "promień naroża 0,8 mm"],
];
export function IsoDecoder({ live }: { live: boolean }) {
  const i = useTicker(live, 1500, ISO.length);
  return (
    <div className="pv-iso" aria-hidden>
      <div className="pv-iso-row">
        {ISO.map(([c], k) => <span key={k} className={`${k === i ? "is-on" : ""}${k === 4 ? " is-gap" : ""}`}>{c}</span>)}
      </div>
      <p className="pv-cap"><b>{ISO[i][0]}</b> — {ISO[i][1]}</p>
    </div>
  );
}

/** Obliczenia: wyświetlacz obrotów n = 1000·Vc/(π·D) dla Vc = 150 m/min i średnic 6…24 mm. */
const DS = [6, 8, 10, 12, 16, 20, 24, 20, 16, 12, 10, 8];
export const rpm = (vc: number, d: number) => Math.round((1000 * vc) / (Math.PI * d));
export function RpmDro({ live }: { live: boolean }) {
  const d = DS[useTicker(live, 1100, DS.length) % DS.length] ?? 10;
  return (
    <div className="pv-dro-wrap" aria-hidden>
      <div className="pv-dro"><b>n</b><span className="pv-dro-v">{rpm(150, d).toLocaleString("pl-PL")}</span><small>⌀{d} · Vc 150</small></div>
      <p className="pv-cap pv-mono">n = 1000 · Vc / (π · D)</p>
    </div>
  );
}

/** Podstawy: trzy sposoby usuwania materiału obok siebie — nóż, wiertło, ściernica (pas nad kartami działów). */
const ZIARNA_P = Array.from({ length: 16 }, (_, i) => { const a = (i / 16) * 2 * Math.PI; return `M${(27 * Math.cos(a)).toFixed(1)} ${(27 * Math.sin(a)).toFixed(1)}h.1`; }).join("");
export function BasicsPreview() {
  const id = useId().replace(/:/g, "");
  return (
    <div className="well pv-strip pv-pas" aria-hidden>
      <svg viewBox="0 0 620 100" preserveAspectRatio="xMidYMid meet">
        <path d="M8 56h196" className="pv-axis" />
        <path d="M10 22h22v68H10z" className="pv-shank" />
        <path d="M32 32h82v8h72v32h-72v8H32z" className="pv-part" />
        <clipPath id={`b${id}`}><path d="M32 32h82v8h72v32h-72v8H32z" /></clipPath>
        <g clipPath={`url(#b${id})`}><g className="pv-turn-rot">{Array.from({ length: 11 }, (_, i) => <path key={i} d={`M${32 + i * 18} 14l-9 84`} className="pv-ln-s" />)}</g></g>
        <path d="m114 40 7-26h22v10z" className="pv-tool" /><path d="m114 40 7-26" className="pv-edge" />
        <path d="M230 46h62v26l16 9 16-9V46h62v48H230z" className="pv-part" />
        <rect x="292" y="4" width="32" height="68" className="pv-tool" /><clipPath id={`c${id}`}><path d="M292 4h32v68h-32z" /></clipPath><g clipPath={`url(#c${id})`}><g transform="matrix(-1 0 0 1 616 0)"><g className="pv-flutes">{Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${220 + i * 24} 4l68 68`} className="pv-ink2" />)}</g></g></g><path d="m292 72 16 9 16-9" className="pv-edge" />
        <path d="M430 70h78l22-6h60v30H430z" className="pv-part" />
        <circle cx="508" cy="39" r="31" className="pv-tool" /><g transform="translate(508 39)"><path d={ZIARNA_P} className="pv-edge pv-kolo" /></g><circle cx="508" cy="39" r="6" className="pv-shank" />
      </svg>
    </div>
  );
}

/** Proces: nóż, materiał i zwijający się wiór. */
export function ChipPreview() {
  return (
    <div className="well pv-strip" aria-hidden>
      <svg viewBox="0 0 220 86" preserveAspectRatio="xMidYMid meet">
        <path d="M10 70h120" className="pv-mut-s" />
        <path d="M10 70V56h90" className="pv-ln-s" />
        <path d="m100 56 18 14" className="pv-ink2" />
        <path d="m118 70 8-38 26-4z" className="pv-shank" />
        <path className="pv-a pv-trace" pathLength={100} style={{ ["--dur" as string]: "3.5s" }} d="M114 52c-4-18 14-30 28-20s4 26-10 20-4-20 8-14" />
        <text x="164" y="76" className="pv-code pv-t-mut">wiór</text>
      </svg>
    </div>
  );
}

/** Mocowanie: czujnik zegarowy przy pomiarze bicia. */
export function RunoutPreview() {
  return (
    <div className="well pv-strip" aria-hidden>
      <svg viewBox="0 0 220 86" preserveAspectRatio="xMidYMid meet">
        <path d="M30 62a30 30 0 0 1 60 0" className="pv-dial" />
        <line x1="60" y1="62" x2="60" y2="32" className="pv-needle" />
        <circle cx="60" cy="62" r="4" className="pv-hub" />
        <text x="110" y="44" className="pv-code pv-t-ink2">bicie</text>
        <text x="110" y="62" className="pv-code pv-t-mut">czujnik zegarowy</text>
      </svg>
    </div>
  );
}

/** Materiały: zakresy twardości HV z artykułu „Materiały narzędziowe” (wykres tech-twardosc). */
export function HardnessBars({ rows, max }: { rows: [string, number, number][]; max: number }) {
  return (
    <div className="pv-hv" aria-hidden>
      {rows.map(([n, a, b], i) => (
        <div key={n} className="pv-hv-row">
          <span>{n}</span>
          <span className="pv-hv-track"><i style={{ left: `${(a / max) * 100}%`, width: `${((b - a) / max) * 100}%`, animationDelay: `${i * .1}s` }} /></span>
        </div>
      ))}
      <p className="pv-cap pv-mono">twardość · 0–{max / 1000} tys. HV</p>
    </div>
  );
}

/** Strategie: tor trochoidalny (cykloida wydłużona: x = a·t − b·sin t, y = −b·cos t, b > a daje pętle). */
const TROCHOID = (() => {
  const a = 8, b = 22, pts: string[] = [];
  for (let t = 0; t <= 16 * Math.PI + 1e-9; t += 0.15) pts.push(`${(24 + a * t - b * Math.sin(t)).toFixed(1)} ${(43 - b * Math.cos(t)).toFixed(1)}`);
  return `M${pts.join("L")}`;
})();
export function TrochoidPreview() {
  return (
    <div className="well pv-strip" aria-hidden>
      <svg viewBox="0 0 460 86" preserveAspectRatio="xMidYMid meet">
        <path d="M10 76h440" className="pv-mut-s" />
        <path className="pv-g1 pv-trace" pathLength={100} style={{ ["--dur" as string]: "7s" }} d={TROCHOID} />
      </svg>
    </div>
  );
}

/** Proces technologiczny: wiersze karty technologicznej (nr operacji, operacja); bieżąca operacja wyróżniona. */
export function RoutePreview() {
  const ops: [string, string][] = [["10", "cięcie pręta"], ["20", "toczenie — strona 1"], ["30", "toczenie — strona 2"], ["40", "frezowanie rowka"]];
  return (
    <div className="well pv-strip" aria-hidden>
      <svg viewBox="0 0 220 86" preserveAspectRatio="xMidYMid meet">
        {ops.map(([n, t], i) => (
          <g key={n}>
            <text x="14" y={18 + i * 19} className={`pv-code ${i === 2 ? "pv-t-acc" : "pv-t-mut"}`}>{n}</text>
            <text x="44" y={18 + i * 19} className={`pv-code ${i === 2 ? "pv-t-ink2" : "pv-t-mut"}`}>{t}</text>
          </g>
        ))}
        <path d="M12 61.5h196" className="pv-a" />
      </svg>
    </div>
  );
}

/* ───────── Nauka (2026-12-08): podglądy kart ścieżek i narzędzi nauki ───────── */

/** nóż z biblioteki rysunków: ostrze na ⌀ po toczeniu, 2,2 px/mm */
const NOZ = noz2d("zgrubny", 26), sciezkaNoza = (p: Pkt[]) => p.map(([z, x], i) => `${i ? "L" : "M"}${(362 + z * 2.2).toFixed(1)} ${(49 - x * 2.2).toFixed(1)}`).join("");
/** Toczenie: wałek w uchwycie (paski = obrót), nóż jedzie wzdłuż −Z i zostawia mniejszą średnicę. */
export function TurnPreview() {
  const id = useId().replace(/:/g, "");
  const n = 19;
  return (
    <svg viewBox="0 0 400 150" preserveAspectRatio="xMidYMid meet" aria-hidden>
      <path d="M8 75h384" className="pv-axis" />
      <path d="M10 20h40v110H10z" className="pv-shank" />
      <path d="M50 16h10v20H50zM50 114h10v20H50z" className="pv-shank" />
      <rect x="50" y="36" width="312" height="78" className="pv-part" />
      <clipPath id={`w${id}`}><rect x="50" y="36" width="312" height="78" /></clipPath>
      <g clipPath={`url(#w${id})`}>
        <g className="pv-turn-rot">
          {Array.from({ length: n }, (_, i) => <path key={i} d={`M${50 + i * 18} 14l-14 120`} className="pv-ln-s" />)}
        </g>
        <g className="pv-turn-cut">
          <rect x="62" y="36" width="300" height="13" className="pv-turn-gone" />
          <rect x="62" y="101" width="300" height="13" className="pv-turn-gone" />
          <path d="M62 49h300M62 101h300" className="pv-g1" />
        </g>
      </g>
      <g className="pv-turn-tool">
        <path d={sciezkaNoza(NOZ.oprawka)} className="pv-shank" />
        <path d={sciezkaNoza(NOZ.plytka) + "Z"} className="pv-tool" />
        <path d={sciezkaNoza(NOZ.krawedz)} className="pv-edge" />
      </g>
    </svg>
  );
}

/** Plan 7 dni: dni zapalają się po kolei, na końcu gotowy program. */
export function PlanPreview() {
  return (
    <div className="pv-plan" aria-hidden>
      {Array.from({ length: 7 }, (_, i) => (
        <span key={i} className="pv-day" style={{ "--i": i } as CSSProperties}><b>{i + 1}</b><i /></span>
      ))}
      <span className="pv-day is-goal" style={{ "--i": 7 } as CSSProperties}><b>O1001</b><i /></span>
    </div>
  );
}

/** Kody G i M: kafle kodów w kolorach ruchu, podświetlenie wędruje po kolei. */
export function KodyPreview() {
  const K: [string, string][] = [["G00", "g0"], ["G01", "g1"], ["G02", "g2"], ["G03", "g2"], ["G41", "m"], ["G43", "m"], ["G81", "m"], ["G84", "m"], ["M03", "m"], ["M06", "m"], ["M08", "m"], ["M30", "m"]];
  return (
    <div className="pv-kody" aria-hidden>
      {K.map(([k, c], i) => <span key={k} className={`pv-kod is-${c}`} style={{ "--i": i } as CSSProperties}>{k}</span>)}
    </div>
  );
}

/** Zadania: rysunek detalu, tor narzędzia rysuje się po obrysie, na końcu znak zgodności. */
export function ZadaniaPreview() {
  return (
    <svg viewBox="0 0 560 190" preserveAspectRatio="xMidYMid meet" aria-hidden>
      <rect x="120" y="36" width="250" height="118" rx="16" className="pv-part" />
      <path d="M110 26h270v138H110z" className="pv-mut-s pv-dash" />
      <path className="pv-g1 pv-trace" pathLength={100} style={{ "--dur": "4.5s" } as CSSProperties}
        d="M110 26h270v138H110z" />
      <circle cx="450" cy="95" r="34" className="pv-ok-ring" />
      <path d="M432 96l12 12 24-26" className="pv-ok" pathLength={100} />
    </svg>
  );
}

/** Fiszki: karta obraca się — kod na awersie, znaczenie na rewersie. */
export function FiszkiPreview() {
  return (
    <div className="pv-flip" aria-hidden>
      <div className="pv-flip-in">
        <div className="pv-flip-f"><b>G41</b><small>co oznacza?</small></div>
        <div className="pv-flip-b"><b>Korekcja promienia</b><small>narzędzie po lewej stronie konturu</small></div>
      </div>
    </div>
  );
}
