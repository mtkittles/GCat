import type { ReactNode } from "react";
import { Dim, Fig, T } from "@/components/fig";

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
  return (
    <Fig id="wsp" title="Grubość warstwy skrawanej i grubość wióra" h={232}
      legend={[["acc", "wiór"], ["cons", "płaszczyzna ścinania"], "stock", "dim"]}
      caption={<>Wiór wychodzi grubszy niż warstwa, którą ostrze zdjęło; stosunek obu grubości to współczynnik spęczenia wióra.</>}>
      {(c) => (
        <g>
          <path d={P([[14, 130], [140, 130], [200, 160], [346, 160], [346, 210], [14, 210]])} fill={c.hatch} className="p-con" />
          <path d={P([[140, 130], [200, 160], [217, 61], [158, 51]])} className="p-fill-acc" />
          <path d={P([[140, 130], [200, 160], [217, 61], [158, 51]])} className="p-con" fill="none" />
          <path d={P([[200, 160], [217, 61], [330, 61], [330, 150]])} className="cutter" />
          <line x1={140} y1={130} x2={200} y2={160} className="p-cons thick" />
          <line x1={200} y1={160} x2={200} y2={66} className="p-ext" strokeDasharray="4 3" />
          <T x={203} y={92} cls="t-sm t-mono">γ</T>
          <T x={150} y={156} cls="t-sm t-mono">φ</T>
          <Dim c={c} x1={40} y1={130} x2={40} y2={160} label="h" cls="t-mono t-b" lside={1} />
          <Dim c={c} x1={217} y1={61} x2={158} y2={51} off={-12} label="hch" cls="t-mono t-b" />
          <line x1={14} y1={160} x2={140} y2={160} className="p-ext" />
          <line x1={300} y1={188} x2={240} y2={188} className="p-con" markerEnd={c.a("dim")} />
          <T x={300} y={204} anchor="end" cls="t-sm t-mut">kierunek skrawania</T>
          <T x={250} y={110} cls="t-sm">narzędzie</T>
          <T x={24} y={124} cls="t-sm t-mut">warstwa skrawana</T>
        </g>
      )}
    </Fig>
  );
}

/* ================= rodzaje wióra ================= */
export function ChipTypes() {
  const panel = (ox: number, oy: number, title: string, chip: ReactNode, c: { hatch: string }) => (
    <g key={title}>
      <T x={ox + 4} y={oy} cls="t-sm t-b">{title}</T>
      <path d={P([[ox, oy + 50], [ox + 70, oy + 50], [ox + 96, oy + 62], [ox + 160, oy + 62], [ox + 160, oy + 86], [ox, oy + 86]])} fill={c.hatch} className="p-con" />
      <path d={P([[ox + 96, oy + 62], [ox + 104, oy + 16], [ox + 150, oy + 16], [ox + 150, oy + 58]])} className="cutter" />
      {chip}
    </g>
  );
  return (
    <Fig id="wrd" title="Rodzaje wióra" h={250}
      legend={[["acc", "wiór"], ["bad", "narost"], "stock"]}
      caption={<>Podział według Zaleskiego i Matuszaka oraz Michigan State University: wiór ciągły, z narostem, schodkowy i odpryskowy; kształty poglądowe.</>}>
      {(c) => (
        <g>
          {panel(10, 46, "ciągły", <path d="M 166 106 C 126 100 110 72 116 54 C 122 36 142 36 144 48 C 146 58 132 60 128 52" className="p-acc thick" fill="none" />, c)}
          {panel(186, 46, "z narostem", <>
            <path d="M 342 106 C 304 100 288 72 294 54 C 300 38 318 38 320 48" className="p-acc thick" fill="none" />
            <path d={P([[282, 108], [276, 98], [284, 92], [292, 100]])} className="p-fill-bad" />
          </>, c)}
          {panel(10, 150, "schodkowy", <path d="M 106 212 L 100 202 L 110 198 L 104 188 L 114 184 L 108 174 L 118 170 L 112 160" className="p-acc thick" fill="none" />, c)}
          {panel(186, 150, "odpryskowy", <>
            {[[282, 204], [276, 190], [290, 178], [272, 172], [286, 160]].map(([x, y], i) => <rect key={i} x={x} y={y} width={8} height={6} className="p-fill-acc" transform={`rotate(${i * 25} ${x + 4} ${y + 3})`} />)}
          </>, c)}
        </g>
      )}
    </Fig>
  );
}

/* ================= narost na krawędzi ================= */
export function BuiltUpEdge() {
  return (
    <Fig id="wnr" title="Narost na krawędzi skrawającej" h={226}
      legend={[["bad", "narost"], ["cons", "powierzchnia bez narostu"], "stock", "dim"]}
      caption={<>Przyklejony materiał staje się nową krawędzią: zmienia kąt natarcia i głębokość skrawania, a po oderwaniu zabiera cząstki ostrza.</>}>
      {(c) => (
        <g>
          <path d={P([[14, 90], [158, 90], [172, 128], [346, 128], [346, 206], [14, 206]])} fill={c.hatch} className="p-con" />
          <path d={P([[180, 120], [196, 40], [330, 40], [330, 112]])} className="cutter" />
          <path d={P([[172, 128], [160, 112], [158, 94], [174, 84], [185, 88], [180, 120]])} className="p-fill-bad" />
          <path d={P([[172, 128], [160, 112], [158, 94], [174, 84], [185, 88], [180, 120]])} className="p-con" fill="none" />
          <line x1={180} y1={120} x2={346} y2={120} className="p-cons" />
          <Dim c={c} x1={60} y1={90} x2={60} y2={120} label="ap" cls="t-mono" lside={1} />
          <line x1={14} y1={120} x2={66} y2={120} className="p-ext" />
          <T x={140} y={66} anchor="end" cls="t-sm t-b">narost</T>
          <line x1={142} y1={70} x2={162} y2={88} className="p-ext" />
          <T x={260} y={84} cls="t-sm">ostrze</T>
          <T x={200} y={148} cls="t-sm t-mut">detal wychodzi głębiej</T>
          <T x={14} y={222} cls="t-sm t-mut">kierunek skrawania: w lewo</T>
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

/* ================= wykres stabilności ================= */
export function StabilityLobes() {
  const x0 = 44, y0 = 206, x1 = 340, yT = 44;
  const lobes: string[] = [];
  const pts: Pt[] = [];
  const cs = [58, 90, 130, 184, 250, 330, 420]; // środki płatków, szersze przy większych obrotach
  for (let x = x0 + 4; x <= x1 - 10; x += 2) {
    let ap = 999;
    cs.forEach((cx, j) => {
      const w = (cs[Math.min(j + 1, cs.length - 1)] - cs[Math.max(j - 1, 0)]) / 4;
      ap = Math.min(ap, 40 + (40 + j * 8) * ((x - cx) / w) ** 2);
    });
    const pd = x < 72 ? (72 - x) * 3.2 : 0;
    pts.push([x, Math.max(yT + 8, y0 - 6 - (ap + pd))]);
  }
  lobes.push(P(pts, false));
  const area = `${P(pts, false)} L ${x1 - 10} ${y0} L ${x0 + 4} ${y0} Z`;
  return (
    <Fig id="dpl" title="Wykres stabilności przy frezowaniu" h={250}
      legend={[["cut", "skrawanie stabilne"], ["acc", "granica stabilności"]]}
      caption={<>Schemat według Altintasa i współautorów oraz MMS: nad granicą powstają drgania; między płatkami są obroty, przy których można skrawać głębiej.</>}>
      {(c) => (
        <g>
          <Axes c={c} x0={x0} y0={y0} x1={x1} y1={yT} xl="obroty wrzeciona n" yl="ap graniczne" />
          <path d={area} className="p-fill-cut" opacity={0.6} />
          <path d={lobes[0]} className="p-acc thick" fill="none" />
          <circle cx={130} cy={128} r={5} className="p-fill-bad" />
          <T x={138} y={124} cls="t-sm t-b">drgania</T>
          <circle cx={221} cy={110} r={5} className="p-fill-cut" />
          <T x={232} y={130} cls="t-sm t-b">stabilnie głębiej</T>
          <T x={54} y={yT + 24} cls="t-sm t-mut">tłumienie</T>
          <T x={54} y={yT + 38} cls="t-sm t-mut">procesowe</T>
          <T x={150} y={190} anchor="middle" cls="t-sm">obszar stabilny</T>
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
  "tech-wykres-stabilnosci": () => <StabilityLobes />,
  "tech-test-mlotkowy": () => <TapTest />,
  "tech-rodzaje-cieczy": () => <FluidTypes />,
  "tech-refraktometr": () => <Refractometer />,
  "tech-cykl-cieplny-frezowanie": () => <ThermalCycle />,
  "tech-mql": () => <MqlScheme />,
};
