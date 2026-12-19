import type { ReactNode } from "react";
import { Dim, Fig, Step, T } from "@/components/fig";
import { add, arcD, bueGeo, Chip, chipGeo, dp, mul, Noz, nozGeo, rotV, sub, unit } from "./fig-skrawanie";
import { StabilitySliders } from "./interaktywne-proces";
import { DrillForces, FeedVsDepth, ForceSignal, ForceSources, KrSplit, MerchantCircle, Overhang, ShaftBarrel } from "./interaktywne-sily";
import Toczenie3D from "@/components/sily/Toczenie3D";
import Frezowanie3D from "@/components/sily/Frezowanie3D";
import { ChipGrid } from "./interaktywne-wior";
import Atlas from "@/components/wiory/Atlas";
import Quiz from "@/components/wiory/Quiz";
import Mapa from "@/components/cieplo/Mapa";
import { ShaftCooling, TempMeasure, ThermalProps, TurnVsMill } from "./interaktywne-cieplo";
import ChlodzenieToczenie from "@/components/ciecz/Toczenie3D";
import { CoolantJets } from "./figs-drgania";
import { DrillCooling, FluidSymptoms, MillCooling, RefractometerRead, TankBalance } from "./interaktywne-ciecz";
import { AdhesionAtlas, BueCycle, BueSpeed, ZorevModel } from "./interaktywne-narost";

/*
  Rysunki działu Proces skrawania, standard kompendium (T-1): wiór, zużycie, trwałość, drgania, chłodzenie.
  Szerokość 360, tytuły paneli na y ≥ 40 (prawy górny róg zasłaniają przyciski rysunku). Proporcje poglądowe.
*/

type Pt = [number, number];
const P = (pts: Pt[], close = true) => pts.map(([x, y], i) => `${i ? "L" : "M"} ${x.toFixed(1)} ${y.toFixed(1)}`).join(" ") + (close ? " Z" : "");

/** Osie wykresu ze strzałkami. */
function Axes({ c, x0, y0, x1, y1, xl, yl }: { c: { a: (k: "dim") => string }; x0: number; y0: number; x1: number; y1: number; xl: string; yl: string }) {
  return (
    <g>
      <line x1={x0} y1={y0} x2={x1} y2={y0} className="ax" markerEnd={c.a("dim")} />
      <line x1={x0} y1={y0} x2={x0} y2={y1} className="ax" markerEnd={c.a("dim")} />
      <T x={x1} y={y0 + 18} anchor="end" cls="t-ax">{xl}</T>
      <T x={x0 + 8} y={y1 + 4} cls="t-ax">{yl}</T>
    </g>
  );
}

/* ================= grubość warstwy i grubość wióra ================= */
export function ChipRatio() {
  const g = nozGeo(212, 156, 1, 10, 16);
  const h = 13, phi = 23;
  const ch = chipGeo({ tip: g.tip, d: g.d, n: g.n, h, phi, lc: 58, r0: 46, sweep: 210 });
  const { S } = ch;
  const m = ch.mid(34);
  const ci = add(m.c, mul(m.nn, -ch.hch / 2)), co = add(m.c, mul(m.nn, ch.hch / 2));
  const up: Pt = [0, -1], right: Pt = [1, 0], back: Pt = [-1, 0];
  const lab = (c: Pt, v0: Pt, v1: Pt, r: number): Pt => add(c, mul(unit(add(unit(v0), unit(v1))), r));
  const lg = lab(g.tip, up, g.d, 54), la = lab(g.tip, right, g.fl, 50), lf = lab(g.tip, back, sub(S, g.tip), 44);
  return (
    <Fig id="wsp" title="Grubość warstwy skrawanej i grubość wióra" h={236}
      legend={[["acc", "wiór"], ["cons", "płaszczyzna ścinania"], "stock", "dim"]}
      caption={<>h to grubość warstwy przed ostrzem, hch grubość wióra mierzona prostopadle do jego spływu. Kąt ścinania φ, kąt natarcia γ i kąt przyłożenia α leżą w przekroju prostopadłym do krawędzi.</>}>
      {(c) => (
        <g>
          <path d={dp([[8, S[1]], S, g.tip, [352, g.tip[1]], [352, 226], [8, 226]])} fill={c.hatch} className="p-con" />
          <Chip g={ch} />
          <Noz g={g} an={16} groove={false} />
          <line x1={g.tip[0]} y1={g.tip[1]} x2={S[0]} y2={S[1]} className="p-cons thick" />
          <line x1={g.tip[0]} y1={g.tip[1]} x2={g.tip[0]} y2={g.tip[1] - 70} className="p-ext" />
          <line x1={g.tip[0]} y1={g.tip[1]} x2={g.tip[0] + 74} y2={g.tip[1]} className="p-ext" />
          <path d={arcD(g.tip, 46, up, g.d)} className="p-acc" />
          <path d={arcD(g.tip, 40, right, g.fl)} className="p-acc" />
          <path d={arcD(g.tip, 32, back, sub(S, g.tip))} className="p-acc" />
          <T x={lg[0]} y={lg[1] + 4} anchor="middle" cls="t-sm t-mono t-b t-acc">γ</T>
          <T x={la[0] + 8} y={la[1] + 4} anchor="middle" cls="t-sm t-mono t-b t-acc">α</T>
          <T x={lf[0]} y={lf[1] + 4} anchor="middle" cls="t-sm t-mono t-b t-acc">φ</T>
          <Dim c={c} x1={24} y1={S[1]} x2={24} y2={g.tip[1]} label="h" cls="t-mono t-b" lside={1} />
          <line x1={8} y1={g.tip[1]} x2={S[0] - 6} y2={g.tip[1]} className="p-ext" />
          <Dim c={c} x1={ci[0]} y1={ci[1]} x2={co[0]} y2={co[1]} label="hch" cls="t-mono t-b" lside={-1} />
          <line x1={336} y1={208} x2={276} y2={208} className="p-con" markerEnd={c.a("dim")} />
          <T x={336} y={222} anchor="end" cls="t-sm t-mut">ruch narzędzia</T>
          <T x={60} y={S[1] - 8} cls="t-sm t-mut">warstwa skrawana</T>
        </g>
      )}
    </Fig>
  );
}

/* ================= rodzaje wióra ================= */
type ChipKind = "ciagly" | "narost" | "schodkowy" | "odpryskowy";
function ChipPanel({ id, ox, oy, kind, title, hatch }: { id: string; ox: number; oy: number; kind: ChipKind; title: string; hatch: string }) {
  const g = nozGeo(ox + 92, oy + 74, 0.5, -6, 0);
  const h = 7;
  const bue = kind === "narost" ? bueGeo(g.tip, g.d, g.n, h * 1.9) : null;
  const opts = kind === "ciagly" ? { lc: 20, r0: 24, sweep: 280 }
    : kind === "narost" ? { lc: 24, r0: 22, sweep: 240 }
    : kind === "schodkowy" ? { lc: 18, r0: 70, sweep: 40, teeth: 0.35, tooth: 7 }
    : { lc: 6, r0: 200, sweep: 0 };
  const ch = chipGeo({ tip: g.tip, d: g.d, n: g.n, h, phi: kind === "schodkowy" ? 30 : 24, root: bue ? bue.edge : undefined, ...opts });
  const surf = bue ? bue.edge[1] : g.tip[1];
  const frags: Pt[] = kind === "odpryskowy" ? [[-16, -30], [-28, -18], [-8, -46], [-30, -40], [-42, -26]] : [];
  return (
    <g>
      <defs><clipPath id={id}><rect x={ox} y={oy - 4} width={170} height={98} /></clipPath></defs>
      <g clipPath={`url(#${id})`}>
        <path d={dp([[ox, ch.S[1]], ch.S, bue ? bue.edge : g.tip, [ox + 170, surf], [ox + 170, oy + 98], [ox, oy + 98]])} fill={hatch} className="p-con" />
        <Chip g={ch} lam={kind !== "odpryskowy"} />
        {kind === "schodkowy" && ch.outer.filter((_, i) => i % 6 === 3).map((p, i) => {
          const q = add(p, mul(sub(ch.inner[Math.min(ch.inner.length - 1, i * 6 + 3)], p), 0.9));
          return <line key={i} x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} className="chip-l" />;
        })}
        {frags.map(([dx, dy], i) => {
          const c0: Pt = add(g.tip, [dx, dy]);
          const pts: Pt[] = [[-4, -3], [3, -4], [5, 2], [-2, 4]].map(([a, b]) => add(c0, rotV([a * 1.2, b * 1.2], i * 47)));
          return <path key={i} d={dp(pts)} className="chip" />;
        })}
        <Noz g={g} pin={false} ln={200} />
        {bue && <path d={dp(bue.poly)} className="bue" />}
        {kind !== "ciagly" && kind !== "schodkowy" && <line x1={g.tip[0]} y1={g.tip[1]} x2={ch.S[0]} y2={ch.S[1]} className="p-cons" />}
      </g>
      <T x={ox + 4} y={oy + 8} cls="t-sm t-b">{title}</T>
    </g>
  );
}

export function ChipTypes() {
  return (
    <Fig id="wrd" title="Rodzaje wióra" h={262}
      legend={[["acc", "wiór"], ["bad", "narost"], "stock"]}
      caption={<>Podział według Zaleskiego i Matuszaka oraz Michigan State University; płytka negatywowa w oprawce, kształty wiórów poglądowe.</>}>
      {(c) => (
        <g>
          <ChipPanel id="wrd-c1" ox={6} oy={44} kind="ciagly" title="ciągły" hatch={c.hatch} />
          <ChipPanel id="wrd-c2" ox={184} oy={44} kind="narost" title="z narostem" hatch={c.hatch} />
          <ChipPanel id="wrd-c3" ox={6} oy={156} kind="schodkowy" title="schodkowy" hatch={c.hatch} />
          <ChipPanel id="wrd-c4" ox={184} oy={156} kind="odpryskowy" title="odpryskowy" hatch={c.hatch} />
        </g>
      )}
    </Fig>
  );
}

/* ================= narost na krawędzi ================= */
export function BuiltUpEdge() {
  const g = nozGeo(196, 138, 1, -6, 0);
  const h = 12;
  const bue = bueGeo(g.tip, g.d, g.n, 26);
  const ch = chipGeo({ tip: g.tip, d: g.d, n: g.n, h: h + (bue.edge[1] - g.tip[1]), phi: 22, root: bue.edge, lc: 40, r0: 44, sweep: 220 });
  const y1 = bue.edge[1];
  const deb: Pt[] = [[236, y1 + 1], [262, y1 + 1], [300, y1 + 1]];
  return (
    <Fig id="wnr" title="Narost na krawędzi skrawającej" h={236}
      legend={[["bad", "narost"], ["acc", "wiór"], ["cons", "powierzchnia bez narostu"], "stock"]}
      marks={[<>Narost przyklejony do natarcia przejmuje rolę krawędzi.</>, <>Nowa krawędź leży niżej, więc wymiar części może się zmienić.</>, <>Oderwane cząstki mogą zostać na powierzchni i pogorszyć chropowatość.</>]}
      caption={<>Narost zmienia geometrię ostrza i głębokość skrawania. Oderwanie może uszkodzić krawędź (Sandvik Coromant, Zaleski i Matuszak).</>}>
      {(c) => (
        <g>
          <path d={dp([[8, ch.S[1]], ch.S, bue.edge, [352, y1], [352, 226], [8, 226]])} fill={c.hatch} className="p-con" />
          <Chip g={ch} />
          <Noz g={g} groove={false} />
          <path d={dp(bue.poly)} className="bue" />
          {deb.map(([x, y], i) => <path key={i} d={dp([[x - 4, y], [x - 2, y - 4], [x + 3, y - 3], [x + 5, y]])} className="bue" />)}
          <line x1={g.tip[0]} y1={g.tip[1]} x2={352} y2={g.tip[1]} className="p-cons" />
          <Step x={bue.edge[0] + 44} y={y1 + 30} n={1} />
          <line x1={bue.edge[0] + 38} y1={y1 + 24} x2={bue.edge[0] + 10} y2={y1 - 10} className="p-ext" />
          <Step x={bue.edge[0] - 30} y={y1 + 30} n={2} />
          <line x1={bue.edge[0] - 24} y1={y1 + 24} x2={bue.edge[0] - 2} y2={y1 + 2} className="p-ext" />
          <Step x={262} y={y1 + 22} n={3} />
          <line x1={262} y1={y1 + 14} x2={262} y2={y1 + 2} className="p-ext" />
          <line x1={20} y1={208} x2={80} y2={208} className="p-con" markerStart={c.a("dim")} />
          <T x={20} y={222} cls="t-sm t-mut">ruch narzędzia</T>
        </g>
      )}
    </Fig>
  );
}

/* ================= miejsca pomiaru zużycia ================= */
export function WearMeasure() {
  return (
    <Fig id="zmb" title="Gdzie mierzy się zużycie ostrza" h={262}
      legend={[["acc", "pasmo zużycia, krater"], ["cons", "granice stref"], "dim"]}
      caption={<>Wskaźniki według PN-ISO 3685 (za Zaleskim i Matuszakiem): VBB w strefie B przyłożenia, VBmax tam, gdzie pasmo jest najszersze, KT na natarciu.</>}>
      {(c) => (
        <g>
          <T x={14} y={46} cls="t-sm t-b">przyłożenie</T>
          <rect x={14} y={60} width={250} height={70} className="holder" />
          <path d="M 14 60 L 264 60 L 264 78 L 196 78 C 186 92 176 92 170 78 L 60 78 C 40 80 24 82 14 74 Z" className="p-fill-acc" />
          <line x1={14} y1={60} x2={264} y2={60} className="p-con thick" />
          {[44, 210].map((x) => <line key={x} x1={x} y1={52} x2={x} y2={136} className="p-cons" />)}
          <T x={29} y={148} anchor="middle" cls="t-sm t-mono">C</T>
          <T x={127} y={148} anchor="middle" cls="t-sm t-mono">B</T>
          <T x={237} y={148} anchor="middle" cls="t-sm t-mono">N</T>
          <Dim c={c} x1={290} y1={60} x2={290} y2={78} label="VBB" cls="t-mono t-acc t-b" lside={-1} />
          <line x1={264} y1={78} x2={286} y2={78} className="p-ext" />
          <T x={176} y={108} anchor="middle" cls="t-sm">VBmax</T>
          <line x1={178} y1={98} x2={178} y2={90} className="p-ext" />
          <T x={14} y={178} cls="t-sm t-b">natarcie, przekrój (krawędź po lewej)</T>
          <path d={P([[14, 190], [70, 190], [90, 205], [140, 208], [160, 190], [300, 190], [300, 250], [14, 250]])} className="holder" />
          <path d={P([[70, 190], [90, 205], [140, 208], [160, 190]])} className="p-fill-acc" />
          <line x1={14} y1={190} x2={300} y2={190} className="p-ext" strokeDasharray="4 3" />
          <Dim c={c} x1={186} y1={190} x2={186} y2={208} label="KT" cls="t-mono t-acc t-b" lside={-1} />
          <line x1={140} y1={208} x2={182} y2={208} className="p-ext" />
                  </g>
      )}
    </Fig>
  );
}

/* ================= mechanizmy zużycia a prędkość ================= */
export function WearMechanisms() {
  const x0 = 40, y0 = 210, x1 = 340, yT = 50;
  return (
    <Fig id="zmc" title="Mechanizmy zużycia a prędkość skrawania" h={250}
      legend={[["cut", "ścieranie"], ["bad", "adhezja, narost"], ["acc", "dyfuzja, reakcje chemiczne"]]}
      caption={<>Schemat jakościowy według Sandvik Coromant i Zaleskiego: narost przy małej prędkości, ścieranie zawsze, reakcje chemiczne i krater rosną z prędkością i temperaturą.</>}>
      {(c) => (
        <g>
          <Axes c={c} x0={x0} y0={y0} x1={x1} y1={yT} xl="prędkość, temperatura" yl="udział" />
          <path d={`M ${x0} ${y0 - 40} C 140 ${y0 - 60} 240 ${y0 - 74} ${x1 - 10} ${y0 - 90}`} className="p-cut thick" fill="none" />
          <path d={`M ${x0} ${y0 - 30} C 80 ${y0 - 120} 120 ${y0 - 120} 160 ${y0 - 30} C 180 ${y0 - 8} 220 ${y0 - 4} ${x1 - 10} ${y0 - 4}`} className="p-bad thick" fill="none" />
          <path d={`M ${x0} ${y0 - 4} C 160 ${y0 - 6} 240 ${y0 - 30} ${x1 - 10} ${yT + 20}`} className="p-acc thick" fill="none" />
          <T x={100} y={y0 - 124} anchor="middle" cls="t-sm">narost</T>
          <T x={330} y={yT + 14} anchor="end" cls="t-sm">krater</T>
          <T x={330} y={y0 - 100} anchor="end" cls="t-sm">ścieranie</T>
        </g>
      )}
    </Fig>
  );
}

/* ================= co zmienić przy danej formie zużycia ================= */
export function WearActions() {
  const rows: [string, string, string, string][] = [
    ["przyłożenie", "↓", "↑*", "odporniejszy"],
    ["krater", "↓", "↓", "powlekany"],
    ["narost", "↑", "", "ostra krawędź"],
    ["odkształcenie", "↓", "↓", "twardszy"],
    ["pęknięcia term.", "", "", "na szok cieplny"],
    ["wykruszenie", "", "↓", "ciągliwszy"],
  ];
  return (
    <Fig id="zdg" title="Forma zużycia: co zmienić" h={270}
      legend={[["acc", "kierunek zmiany"]]}
      caption={<>Kierunki zmian według Sandvik Coromant i Mitsubishi Materials; * większy posuw, gdy był zbyt mały. Pełna lista przyczyn jest w tabeli artykułu.</>}>
      {() => (
        <g>
          {[["forma", 14], ["Vc", 150], ["f", 196], ["gatunek", 236]].map(([t, x]) => <T key={t as string} x={x as number} y={50} cls="t-sm t-b">{t as string}</T>)}
          <line x1={10} y1={58} x2={350} y2={58} className="p-con" />
          {rows.map(([n, v, f, g], i) => {
            const y = 82 + i * 30;
            return (
              <g key={n}>
                {i % 2 === 0 && <rect x={10} y={y - 18} width={340} height={30} className="panel-bg" />}
                <T x={14} y={y} cls="t-sm">{n}</T>
                <T x={158} y={y} anchor="middle" cls="t-b t-acc">{v || "—"}</T>
                <T x={200} y={y} anchor="middle" cls="t-b t-acc">{f || "—"}</T>
                <T x={236} y={y} cls="t-sm">{g}</T>
              </g>
            );
          })}
        </g>
      )}
    </Fig>
  );
}

/* ================= trwałość przy trzech prędkościach ================= */
export function WearAtSpeeds() {
  const x0 = 44, y0 = 200, x1 = 340, yT = 46, crit = 110;
  const ks = [1.25, 1.9, 3];
  const curve = (k: number) => `M ${x0} ${y0} C ${x0 + 8} ${y0 - 30} ${x0 + 16} ${y0 - 40} ${x0 + 30} ${y0 - 42} L ${x0 + 30 + 190 / k} ${crit + 12} C ${x0 + 40 + 190 / k} ${crit + 4} ${x0 + 46 + 190 / k} ${crit - 20} ${x0 + 52 + 190 / k} ${yT + 20}`;
  const Ts = ks.map((k) => x0 + 36 + 190 / k);
  return (
    <Fig id="tvb" title="Zużycie przy trzech prędkościach" h={246}
      legend={[["acc", "VB w czasie"], ["cons", "kryterium VBB"], "dim"]}
      caption={<>Im większa prędkość, tym szybciej zużycie dochodzi do kryterium; trzy pary prędkość–trwałość dają punkty do równania Taylora.</>}>
      {(c) => (
        <g>
          <Axes c={c} x0={x0} y0={y0} x1={x1} y1={yT} xl="czas skrawania" yl="VB" />
          <line x1={x0} y1={crit} x2={x1 - 10} y2={crit} className="p-cons" />
          <T x={x0 + 8} y={crit - 6} cls="t-sm t-mut">VBB = 0,3 mm</T>
          {ks.map((k, i) => <path key={k} d={curve(k)} className="p-acc thick" opacity={1 - i * 0.25} fill="none" />)}
          {Ts.map((x, i) => (
            <g key={i}>
              <line x1={x} y1={crit} x2={x} y2={y0} className="p-ext" />
              <T x={x} y={y0 + 16} anchor="middle" cls="t-sm t-mono">T{i + 1}</T>
            </g>
          ))}
          <T x={Ts[2] - 6} y={crit - 40} anchor="end" cls="t-sm">v₃</T>
          <T x={Ts[1] - 6} y={crit - 40} anchor="end" cls="t-sm">v₂</T>
          <T x={Ts[0] - 6} y={crit - 40} anchor="end" cls="t-sm">v₁</T>
          <T x={x0} y={y0 + 36} cls="t-sm t-mut">v₁ &lt; v₂ &lt; v₃, więc T₁ &gt; T₂ &gt; T₃</T>
        </g>
      )}
    </Fig>
  );
}

/* ================= prosta Taylora w skali logarytmicznej ================= */
export function TaylorLog() {
  const X = (T: number) => 56 + Math.log10(T) * 110; // 1 → 56, 100 → 276
  const Y = (v: number) => 206 - (Math.log10(v) - 2) * 220; // 100 → 206, 500 → 52
  const C = 410, m = 0.24, vAt = (T: number) => C / T ** m;
  return (
    <Fig id="tty" title="Równanie Taylora w skali logarytmicznej" h={250}
      legend={[["acc", "prosta Taylora"], ["cut", "punkty z prób"], "dim"]}
      caption={<>W skali logarytmicznej zależność Vc od T jest prostą o nachyleniu m; dane przykładu z artykułu, przyjęte do rachunku.</>}>
      {(c) => (
        <g>
          <Axes c={c} x0={56} y0={206} x1={346} y1={44} xl="T [min]" yl="Vc [m/min]" />
          {[1, 10, 100].map((t) => (
            <g key={t}>
              <line x1={X(t)} y1={206} x2={X(t)} y2={212} className="p-con" />
              <T x={X(t)} y={226} anchor="middle" cls="t-sm t-mono">{t}</T>
            </g>
          ))}
          {[100, 200, 300, 500].map((v) => (
            <g key={v}>
              <line x1={50} y1={Y(v)} x2={56} y2={Y(v)} className="p-con" />
              <T x={46} y={Y(v) + 4} anchor="end" cls="t-sm t-mono">{v}</T>
            </g>
          ))}
          <line x1={X(1)} y1={Y(vAt(1))} x2={X(100)} y2={Y(vAt(100))} className="p-acc thick" />
          {[[8, 250], [20, 200]].map(([t, v]) => <circle key={t} cx={X(t)} cy={Y(v)} r={5} className="p-fill-cut" />)}
          <T x={X(8) + 8} y={Y(250) - 8} cls="t-sm t-mono">8 min · 250</T>
          <T x={X(20) + 8} y={Y(200) - 8} cls="t-sm t-mono">20 min · 200</T>
          <T x={X(10)} y={190} cls="t-sm t-mono">C ≈ 410 m/min przy T = 1</T>
          <T x={X(3)} y={Y(vAt(3)) + 34} anchor="middle" cls="t-sm t-mono t-b">m ≈ 0,24</T>
        </g>
      )}
    </Fig>
  );
}

/* ================= trwałość ekonomiczna ================= */
export function EconomicLife() {
  const x0 = 44, y0 = 206, x1 = 340, yT = 44;
  const xs = Array.from({ length: 50 }, (_, i) => 0.25 + i * 0.03); // względna prędkość
  const X = (v: number) => x0 + (v - 0.2) * 175;
  const mach = (v: number) => 0.6 / v, tool = (v: number) => 0.12 * v ** 3;
  const Y = (k: number) => y0 - k * 70;
  const path = (f: (v: number) => number) => xs.filter((v) => Y(f(v)) > yT + 6).map((v, i) => `${i ? "L" : "M"} ${X(v).toFixed(1)} ${Y(f(v)).toFixed(1)}`).join(" ");
  const sum = (v: number) => mach(v) + tool(v);
  const ve = xs.reduce((b, v) => (sum(v) < sum(b) ? v : b), xs[0]);
  return (
    <Fig id="tte" title="Trwałość ekonomiczna a prędkość" h={250}
      legend={[["cut", "koszt maszyny na sztukę"], ["bad", "koszt narzędzia na sztukę"], ["acc", "koszt razem"]]}
      caption={<>Schemat: większa prędkość skraca czas maszyny, ale zużywa więcej ostrzy; minimum kosztu wyznacza prędkość i trwałość ekonomiczną.</>}>
      {(c) => (
        <g>
          <Axes c={c} x0={x0} y0={y0} x1={x1} y1={yT} xl="prędkość skrawania" yl="koszt" />
          <path d={path(mach)} className="p-cut thick" fill="none" />
          <path d={path(tool)} className="p-bad thick" fill="none" />
          <path d={path(sum)} className="p-acc thick" fill="none" />
          <line x1={X(ve)} y1={Y(sum(ve))} x2={X(ve)} y2={y0} className="p-ext" />
          <T x={X(ve) + 6} y={y0 - 8} cls="t-sm t-mono t-b">Ve</T>
          <T x={X(ve)} y={Y(sum(ve)) - 10} anchor="middle" cls="t-sm">minimum</T>
        </g>
      )}
    </Fig>
  );
}

/* ================= rodzaje drgań ================= */
export function VibrationTypes() {
  const box = (x: number, y: number, w: number, t: string, cls = "panel-bg") => (
    <g key={t + x + y}>
      <rect x={x} y={y} width={w} height={28} rx={4} className={cls} />
      <rect x={x} y={y} width={w} height={28} rx={4} className="p-con" fill="none" />
      <T x={x + w / 2} y={y + 18} anchor="middle" cls="t-sm">{t}</T>
    </g>
  );
  return (
    <Fig id="dwy" title="Rodzaje drgań przy skrawaniu" h={250}
      legend={[["acc", "drgania samowzbudne"], ["cut", "drgania wymuszone"]]}
      caption={<>Podział według Shamoto: drgania wymuszone mają źródło poza procesem albo w nim samym, samowzbudne podtrzymuje sam proces.</>}>
      {() => (
        <g>
          {box(14, 50, 160, "wymuszone", "p-fill-cut")}
          {box(186, 50, 160, "samowzbudne", "p-fill-acc")}
          {[["skrawanie przerywane", 90], ["wiór segmentowy", 126], ["łożyska, koła zębate", 162], ["niewyważenie, podłoże", 198]].map(([t, y]) => (
            <g key={t as string}>
              <path d={`M 26 78 L 26 ${(y as number) + 14} L 34 ${(y as number) + 14}`} className="p-cons" fill="none" />
              {box(34, y as number, 140, t as string)}
            </g>
          ))}
          {[["regeneracyjne", 90], ["sprzężenie postaci", 126]].map(([t, y]) => (
            <g key={t as string}>
              <path d={`M 198 78 L 198 ${(y as number) + 14} L 206 ${(y as number) + 14}`} className="p-cons" fill="none" />
              {box(206, y as number, 140, t as string)}
            </g>
          ))}
          <T x={206} y={186} cls="t-sm t-mut">proces sam</T>
          <T x={206} y={202} cls="t-sm t-mut">podtrzymuje drgania</T>
        </g>
      )}
    </Fig>
  );
}

/* ================= test młotkowy ================= */
export function TapTest() {
  const fx = (f: number) => 196 + f * 140, amp = (f: number) => 1 / Math.sqrt((1 - (f / 0.55) ** 2) ** 2 + (2 * 0.06 * f / 0.55) ** 2);
  const fr = Array.from({ length: 70 }, (_, i) => i / 70).map((f, i) => `${i ? "L" : "M"} ${fx(f).toFixed(1)} ${(196 - Math.min(amp(f), 9) * 15).toFixed(1)}`).join(" ");
  return (
    <Fig id="dtm" title="Test młotkowy narzędzia" h={240}
      legend={[["acc", "odpowiedź układu"], ["cons", "uderzenie młotkiem"]]}
      caption={<>Młotek z czujnikiem siły pobudza narzędzie, akcelerometr mierzy drgania; z ich stosunku powstaje charakterystyka z częstotliwością własną fr.</>}>
      {(c) => (
        <g>
          <rect x={50} y={46} width={40} height={50} className="holder" />
          <rect x={62} y={96} width={16} height={90} className="cutter" />
          <rect x={80} y={160} width={14} height={12} className="p-fill-acc" />
          <T x={98} y={170} cls="t-sm">akcelerometr</T>
          <line x1={20} y1={170} x2={58} y2={170} className="p-cons thick" markerEnd={c.a("cons")} />
          <rect x={10} y={150} width={14} height={40} rx={3} className="clamp" />
          <T x={14} y={204} cls="t-sm">młotek</T>
          <line x1={196} y1={196} x2={344} y2={196} className="ax" markerEnd={c.a("dim")} />
          <line x1={196} y1={196} x2={196} y2={50} className="ax" markerEnd={c.a("dim")} />
          <path d={fr} className="p-acc thick" fill="none" />
          <line x1={fx(0.55)} y1={60} x2={fx(0.55)} y2={196} className="p-ext" />
          <T x={fx(0.55)} y={212} anchor="middle" cls="t-sm t-mono t-b">fr</T>
          <T x={344} y={228} anchor="end" cls="t-ax">częstotliwość</T>
          <T x={204} y={54} cls="t-ax">podatność</T>
        </g>
      )}
    </Fig>
  );
}

/* ================= rodzaje cieczy ================= */
export function FluidTypes() {
  const rows: [string, number, number, string][] = [
    ["olej nierozcieńczany", 100, 100, "bez wody"],
    ["emulsja", 40, 100, "olej ≥ 40%"],
    ["mikroemulsja", 20, 50, "20–50%"],
    ["półsyntetyczna", 0, 20, "0–20%"],
    ["syntetyczna", 0, 0, "bez oleju mineralnego"],
  ];
  const X = (p: number) => 150 + p * 1.9;
  return (
    <Fig id="crc" title="Ciecze obróbkowe: udział oleju" h={236}
      legend={[["acc", "udział oleju w koncentracie"]]}
      caption={<>Podział według Zaleskiego i Matuszaka oraz Master Fluid Solutions; udział oleju dotyczy koncentratu, który miesza się z wodą.</>}>
      {() => (
        <g>
          {rows.map(([n, a, b, t], i) => {
            const y = 56 + i * 32;
            return (
              <g key={n}>
                <T x={142} y={y + 4} anchor="end" cls="t-sm">{n}</T>
                <rect x={150} y={y - 8} width={190} height={16} className="panel-bg" />
                {b > 0 && <rect x={X(a === 100 ? 0 : a)} y={y - 8} width={Math.max(X(b) - X(a === 100 ? 0 : a), 3)} height={16} className="p-fill-acc" />}
                <T x={X(50)} y={y + 4} anchor="middle" cls="t-sm t-mono">{t}</T>
              </g>
            );
          })}
          {[0, 50, 100].map((p) => <T key={p} x={X(p)} y={220} anchor="middle" cls="t-sm t-mono">{p}%</T>)}
        </g>
      )}
    </Fig>
  );
}

/* ================= pomiar stężenia refraktometrem ================= */
export function Refractometer() {
  return (
    <Fig id="cre" title="Stężenie z odczytu refraktometru" h={226}
      legend={[["acc", "granica jasne–ciemne"]]}
      caption={<>Odczyt w stopniach Brix mnoży się przez współczynnik cieczy z karty produktu; liczby z przykładu Hoffmann dla emulsji szlifierskiej.</>}>
      {() => (
        <g>
          <circle cx={100} cy={128} r={74} className="panel-bg" />
          <path d="M 26.75 117.5 A 74 74 0 0 1 173.25 117.5 Z" className="holder" />
          <circle cx={100} cy={128} r={74} className="p-con" fill="none" />
          <line x1={26.75} y1={117.5} x2={173.25} y2={117.5} className="p-acc thick" />
          {[0, 2, 4, 6, 8, 10].map((v) => {
            const y = 170 - v * 10.5;
            return (
              <g key={v}>
                <line x1={110} y1={y} x2={124} y2={y} className="p-con" />
                <T x={130} y={y + 4} cls="t-sm t-mono">{v}</T>
              </g>
            );
          })}
          <T x={208} y={80} cls="t-sm">odczyt: 5 Brix</T>
          <T x={208} y={110} cls="t-sm">współczynnik: 2,1</T>
          <line x1={208} y1={122} x2={344} y2={122} className="p-con" />
          <T x={208} y={144} cls="t-mono t-b">5 × 2,1 = 10,5%</T>
          <T x={208} y={176} cls="t-sm t-mut">bez współczynnika</T>
          <T x={208} y={192} cls="t-sm t-mut">stężenie wyszłoby</T>
          <T x={208} y={208} cls="t-sm t-mut">o połowę za małe</T>
        </g>
      )}
    </Fig>
  );
}

/* ================= cykl cieplny ostrza przy frezowaniu ================= */
export function ThermalCycle() {
  const x0 = 44, y0 = 200, x1 = 340, yT = 44;
  const saw = (lo: number) => {
    const pts: string[] = [];
    for (let i = 0; i < 4; i++) {
      const a = x0 + 6 + i * 72;
      pts.push(`${i ? "L" : "M"} ${a} ${lo}`, `C ${a + 10} ${yT + 30} ${a + 20} ${yT + 18} ${a + 30} ${yT + 16}`, `C ${a + 40} ${yT + 60} ${a + 54} ${lo - 4} ${a + 72} ${lo}`);
    }
    return pts.join(" ");
  };
  return (
    <Fig id="cft" title="Temperatura ostrza przy frezowaniu" h={246}
      legend={[["acc", "na sucho"], ["bad", "z cieczą, większa zmiana"]]}
      caption={<>Schemat według Sandvik Coromant: w materiale ostrze nagrzewa się do ok. 1000 °C, poza nim stygnie; ciecz pogłębia te skoki i sprzyja pęknięciom termicznym.</>}>
      {(c) => (
        <g>
          <Axes c={c} x0={x0} y0={y0} x1={x1} y1={yT - 6} xl="czas" yl="temperatura ostrza" />
          <path d={saw(150)} className="p-acc thick" fill="none" />
          <path d={saw(188)} className="p-bad thick" fill="none" strokeDasharray="6 4" />
          <line x1={x0} y1={yT + 16} x2={x1 - 10} y2={yT + 16} className="p-ext" />
          <T x={x1 - 10} y={yT + 12} anchor="end" cls="t-sm t-mono">ok. 1000 °C</T>
          {[0, 1, 2, 3].map((i) => <T key={i} x={x0 + 26 + i * 72} y={y0 + 16} anchor="middle" cls="t-sm t-mut">w mat.</T>)}
        </g>
      )}
    </Fig>
  );
}

/* ================= minimalne smarowanie ================= */
export function MqlScheme() {
  return (
    <Fig id="cmq" title="Minimalne smarowanie (MQL)" h={226}
      legend={[["acc", "mgła olejowa"], "stock"]}
      caption={<>Mgła oleju w sprężonym powietrzu trafia w strefę skrawania; według normy DIN 69090 (za Unist) do 50 ml oleju na godzinę.</>}>
      {(c) => (
        <g>
          <path d={P([[14, 150], [346, 150], [346, 210], [14, 210]])} fill={c.hatch} className="p-con" />
          <rect x={150} y={40} width={44} height={70} className="holder" />
          <rect x={162} y={110} width={20} height={40} className="cutter" />
          <path d="M 300 60 L 250 90 L 254 98 L 304 68 Z" className="clamp" />
          {Array.from({ length: 18 }, (_, i) => <circle key={i} cx={246 - i * 3.6 + (i % 3) * 3} cy={100 + i * 2.6 + (i % 2) * 4} r={1.8} className="p-fill-acc" />)}
          <T x={344} y={116} anchor="end" cls="t-sm">dysza: olej + powietrze</T>
          <T x={14} y={52} cls="t-sm t-b">≤ 50 ml/h</T>
          <T x={14} y={70} cls="t-sm t-mut">wyjątkowo do 150 ml/h</T>
          <T x={14} y={88} cls="t-sm t-mut">wióry prawie suche</T>
        </g>
      )}
    </Fig>
  );
}

export const procesSkrawaniaFigs: Record<string, () => ReactNode> = {
  "tech-speczenie-wiora": () => <ChipRatio />,
  "tech-rodzaje-wiora": () => <ChipTypes />,
  "tech-narost": () => <BuiltUpEdge />,
  "tech-pomiar-zuzycia": () => <WearMeasure />,
  "tech-mechanizmy-zuzycia": () => <WearMechanisms />,
  "tech-zuzycie-co-zmienic": () => <WearActions />,
  "tech-zuzycie-trzy-predkosci": () => <WearAtSpeeds />,
  "tech-taylor-log": () => <TaylorLog />,
  "tech-trwalosc-ekonomiczna": () => <EconomicLife />,
  "tech-rodzaje-drgan": () => <VibrationTypes />,
  "tech-wykres-stabilnosci": () => <StabilitySliders />,
  "tech-sily-zrodla": () => <ForceSources />,
  "tech-sily-toczenie": () => <Toczenie3D />,
  "tech-sily-frezowanie": () => <Frezowanie3D />,
  "tech-sily-wiercenie": () => <DrillForces />,
  "tech-sily-posuw": () => <FeedVsDepth />,
  "tech-sily-kat": () => <KrSplit />,
  "tech-sily-walek": () => <ShaftBarrel />,
  "tech-sily-wspornik": () => <Overhang />,
  "tech-sily-pomiar": () => <ForceSignal />,
  "tech-sily-merchant": () => <MerchantCircle />,
  "tech-wior-siatka": () => <ChipGrid />,
  "tech-wior-atlas": () => <Atlas />,
  "tech-wior-quiz": () => <Quiz />,
  "tech-cieplo-mapa": () => <Mapa />,
  "tech-cieplo-cykl": () => <TurnVsMill />,
  "tech-cieplo-walek": () => <ShaftCooling />,
  "tech-cieplo-materialy": () => <ThermalProps />,
  "tech-cieplo-pomiar": () => <TempMeasure />,
  "tech-narost-cykl": () => <BueCycle />,
  "tech-narost-atlas": () => <AdhesionAtlas />,
  "tech-narost-predkosc": () => <BueSpeed />,
  "tech-tarcie-zorev": () => <ZorevModel />,
  "tech-ciecz-toczenie": () => <ChlodzenieToczenie zastepczy={<CoolantJets />} />,
  "tech-ciecz-frezowanie": () => <MillCooling />,
  "tech-ciecz-wiercenie": () => <DrillCooling />,
  "tech-ciecz-odczyt": () => <RefractometerRead />,
  "tech-ciecz-dolewka": () => <TankBalance />,
  "tech-ciecz-objawy": () => <FluidSymptoms />,
  "tech-test-mlotkowy": () => <TapTest />,
  "tech-rodzaje-cieczy": () => <FluidTypes />,
  "tech-refraktometr": () => <Refractometer />,
  "tech-cykl-cieplny-frezowanie": () => <ThermalCycle />,
  "tech-mql": () => <MqlScheme />,
};
