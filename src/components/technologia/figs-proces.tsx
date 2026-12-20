import type { ReactNode } from "react";
import { Fig, Step, T } from "@/components/fig";
import { add, Chip, chipGeo, corner, dp, mul, Naroze, Noz, nozGeo, type Pt, rotV, smooth, sub, unit } from "./fig-skrawanie";

/*
  Rysunki V3.4a (dział Proces skrawania: wiór, zużycie ostrza, trwałość) — styl jak figs-plytki.tsx:
  szerokość 360, materiał kreskowany, narzędzie w szarościach, zużycie i mierzona wielkość kolorem parametru.
  Proporcje poglądowe.
*/


/* ================= tworzenie wióra: płytka w oprawce, strefy odkształceń ================= */
export function ChipFormation() {
  const g = nozGeo(196, 146, 1.02, -6, 0);
  const h = 12, phi = 22;
  const ch = chipGeo({ tip: g.tip, d: g.d, n: g.n, h, phi, lc: 40, r0: 44, sweep: 230 });
  const { S } = ch;
  const sp = unit(sub(S, g.tip)), pp = rotV(sp, 90);
  const zone1: Pt[] = [add(g.tip, mul(pp, 2)), add(S, mul(pp, 7)), add(S, mul(pp, -7)), add(g.tip, mul(pp, -2))];
  const zone2: Pt[] = [g.tip, add(g.tip, mul(g.d, 34)), add(add(g.tip, mul(g.d, 30)), mul(g.n, 5)), add(g.tip, mul(g.n, 6))];
  const zone3: Pt[] = [g.tip, add(g.tip, mul(g.fl, 18)), add(g.tip, [14, 4]), add(g.tip, [0, 4])];
  const m1 = add(add(g.tip, mul(sp, 18)), mul(pp, -18));
  return (
    <Fig id="twr" title="Tworzenie wióra" h={232}
      legend={[["acc", "wiór"], ["bad", "strefy odkształceń"], "stock"]}
      marks={[<><b>Strefa pierwotna:</b> materiał ścina się i oddziela jako wiór. Linia zastępuje obszar o pewnej grubości.</>, <><b>Strefa wtórna:</b> wiór ociera się o powierzchnię natarcia.</>, <><b>Strefa trzecia:</b> powierzchnia przyłożenia styka się z powierzchnią obrobioną.</>, <>Rowek łamacza wióra na powierzchni natarcia.</>, <>Płytka na podkładce, ustalona trzpieniem w gnieździe oprawki.</>]}
      caption={<>Przekrój prostopadły do krawędzi skrawającej: płytka negatywowa pochylona w oprawce, wiór spływa po natarciu i zwija się; strefy według Zaleskiego i Łozaka, proporcje poglądowe.</>}>
      {(c) => (
        <g>
          <path d={dp([[8, S[1]], S, g.tip, [352, g.tip[1]], [352, 222], [8, 222]])} fill={c.hatch} className="p-con" />
          <path d={dp(zone1)} className="zone" />
          <path d={dp(zone3)} className="zone" />
          <Chip g={ch} />
          <path d={dp(zone2)} className="zone" />
          <Noz g={g} />
          <line x1={g.tip[0]} y1={g.tip[1]} x2={S[0]} y2={S[1]} className="p-cons" />
          <Step x={m1[0]} y={m1[1]} n={1} />
          <Step x={g.tip[0] - 22} y={g.tip[1] - 46} n={2} />
          <line x1={g.tip[0] - 15} y1={g.tip[1] - 41} x2={g.tip[0] - 4} y2={g.tip[1] - 26} className="p-ext" />
          <Step x={g.tip[0] + 22} y={g.tip[1] + 24} n={3} />
          <line x1={g.tip[0] + 16} y1={g.tip[1] + 18} x2={g.tip[0] + 6} y2={g.tip[1] + 4} className="p-ext" />
          <Step x={g.tip[0] + 50} y={g.tip[1] - 12} n={4} />
          <line x1={g.tip[0] + 43} y1={g.tip[1] - 13} x2={g.tip[0] + 6} y2={g.tip[1] - 14} className="p-ext" />
          <Step x={g.tip[0] + 70} y={g.tip[1] - 80} n={5} />
          <line x1={336} y1={206} x2={276} y2={206} className="p-con" markerEnd={c.a("dim")} />
          <T x={336} y={220} anchor="end" cls="t-sm t-mut">ruch narzędzia</T>
        </g>
      )}
    </Fig>
  );
}

/* ================= formy zużycia ostrza: naroże płytki w aksonometrii ================= */
export function WearPanel({ px, py, label, kind }: { px: number; py: number; label: string; kind: number }) {
  const c = corner(px + 87, py + 60, 1.55, 80, 5, 34, 11);
  const band = (u0: number, u1: number, w: (u: number) => number, side: "A" | "B" = "A") => {
    const f = side === "A" ? c.onFlA : c.onFlB;
    const us = Array.from({ length: 13 }, (_, i) => u0 + ((u1 - u0) * i) / 12);
    return dp([...us.map((u) => f(u, 0)), ...us.slice().reverse().map((u) => f(u, w(u)))]);
  };
  const noseBand = (w: (i: number) => number) => dp([...Array.from({ length: 11 }, (_, i) => c.onNose(i, 0)), ...Array.from({ length: 11 }, (_, i) => c.onNose(10 - i, w(10 - i)))]);
  const lens = (u0: number, ru: number, v0: number, rv: number, z = 0) => dp(Array.from({ length: 24 }, (_, i) => { const t = (i / 24) * 2 * Math.PI; return c.onTopA(u0 + ru * Math.cos(t), v0 + rv * Math.sin(t), z); }));
  let marks: ReactNode = null;
  if (kind === 1) marks = <>
    <path d={band(0, 32, (u) => 3.4 + 0.5 * Math.sin(u * 0.7))} className="wear" />
    <path d={noseBand(() => 3.6)} className="wear" />
    <path d={band(0, 8, (u) => 3 * (1 - u / 9))} className="wear" />
  </>;
  if (kind === 2) marks = <>
    <path d={lens(15, 12, 7.5, 3.6)} className="wear-soft" />
    <path d={lens(15, 7, 7.8, 1.9)} className="wear" />
  </>;
  if (kind === 3) marks = <>
    <path d={smooth([[2, 0.5, 0], [6, -2, -1], [11, -1, -3], [16, -2.5, -2], [22, -1, -2], [26, 1, 0], [25, 5, 3], [20, 6, 6], [15, 8, 5], [10, 6, 7], [5, 5, 4]].map(([u, v, z]) => c.onTopA(u, v, z)), true)} className="bue" />
    <path d={smooth([[6, 2, 2], [11, 2.5, 4], [16, 3, 3], [21, 2.5, 4]].map(([u, v, z]) => c.onTopA(u, v, z)))} className="bue" style={{ fill: "none" }} />
  </>;
  if (kind === 4) marks = <>
    <path d={band(0, 26, () => 2)} className="wear" />
    <path d={dp([c.onFlA(26.5, 0), c.onFlA(30, 10), c.onFlA(33.5, 0)])} className="wear" />
    <line x1={c.onTopA(30, 0)[0]} y1={c.onTopA(30, 0)[1]} x2={c.onTopA(30, 12)[0]} y2={c.onTopA(30, 12)[1]} className="p-cons" />
  </>;
  if (kind === 5) marks = <>
    <path d={lens(2, 6, 5, 4.5)} className="wear-soft" />
    <path d={dp([...Array.from({ length: 11 }, (_, i) => c.onNose(i, 0)), ...Array.from({ length: 11 }, (_, i) => c.onNose(10 - i, 4.5 * Math.sin((Math.PI * (10 - i)) / 10)))])} className="wear" />
    <path d={band(0, 9, (u) => 4 * Math.max(0, 1 - u / 9))} className="wear" />
  </>;
  if (kind === 6) marks = <>{[3, 10, 17, 24, 31].map((u) => <g key={u}>
    <line x1={c.onTopA(u, 0)[0]} y1={c.onTopA(u, 0)[1]} x2={c.onTopA(u + 1, 5)[0]} y2={c.onTopA(u + 1, 5)[1]} className="crack" />
    <line x1={c.onFlA(u, 0)[0]} y1={c.onFlA(u, 0)[1]} x2={c.onFlA(u - 0.5, 8)[0]} y2={c.onFlA(u - 0.5, 8)[1]} className="crack" />
  </g>)}</>;
  if (kind === 7) marks = <>{[7, 17, 26].map((u, i) => <path key={u} d={dp([c.onTopA(u - 3 - i * 0.5, 0), c.onTopA(u, 2.6 + i * 0.4), c.onTopA(u + 3, 0), c.onFlA(u + 2.5, 3.2), c.onFlA(u - 2, 2.6)])} className="wear" />)}</>;
  if (kind === 8) marks = <>
    <path d={dp([[4, 1.5], [9, 0.8], [13, 2.5], [12, 6.5], [7, 7.5], [4.5, 5]].map(([u, v]) => c.onTopA(u, v)))} className="wear-soft" />
    <path d={dp([[17, 2], [23, 1.4], [26, 4.2], [22, 7], [18, 5.5]].map(([u, v]) => c.onTopA(u, v)))} className="wear-soft" />
  </>;
  // warstwa przywartego materiału (BUL): cienka, rozlana po natarciu, odsunięta od krawędzi
  if (kind === 9) marks = <path d={dp([[2, 3.5], [8, 3], [15, 3.6], [22, 3], [28, 4], [29, 9], [24, 13], [17, 14.5], [9, 13.5], [3, 14], [1, 9]].map(([u, v]) => c.onTopA(u, v)))} className="bue" style={{ fillOpacity: 0.75 }} />;
  const brk = dp([...Array.from({ length: 13 }, (_, i) => c.onTopA(30 - i * 2.5, 6)), ...Array.from({ length: 13 }, (_, i) => c.onTopB(i * 2.5, 6))], false);
  return (
    <g>
      <Naroze c={c}><path d={brk} className="ins-edge" />{marks}</Naroze>
      {label && <T x={px + 87} y={py + 99} anchor="middle" cls="t-sm t-b">{label}</T>}
    </g>
  );
}

export function WearForms() {
  const items = ["zużycie przyłożenia", "krater", "narost", "karb", "odkształcenie plastyczne", "pęknięcia termiczne", "wykruszenie", "łuszczenie"];
  return (
    <Fig id="tfz" title="Formy zużycia ostrza" h={460}
      legend={[["acc", "zużycie"], ["bad", "narost, pęknięcia"], ["cons", "linia głębokości skrawania"]]}
      caption={<>Naroże płytki od strony natarcia (góra) i przyłożenia (ściany boczne); krawędź skrawająca biegnie od naroża w lewo, formy według Sandvik Coromant i Mitsubishi Materials.</>}>
      {() => (
        <g>
          {items.map((l, i) => <WearPanel key={l} px={i % 2 === 0 ? 6 : 182} py={40 + Math.floor(i / 2) * 105} label={l} kind={i + 1} />)}
        </g>
      )}
    </Fig>
  );
}

/* ================= krzywa zużycia przyłożenia w czasie i trwałość T ================= */
export function WearCurve() {
  const x0 = 44, y0 = 176, x1 = 340, yTop = 30;
  const crit = 82, k = 262;
  const curve = `M ${x0} ${y0} C ${x0 + 10} ${y0 - 40}, ${x0 + 24} ${y0 - 52}, ${x0 + 46} ${y0 - 56} L ${k - 30} ${crit + 16} C ${k - 4} ${crit + 8}, ${k + 20} ${crit - 20}, ${k + 40} ${yTop + 10}`;
  // T leży tam, gdzie ta sama krzywa przecina kryterium (ostatni łuk Béziera)
  const bez = (a: number, b: number, c2: number, d: number, u: number) => (1 - u) ** 3 * a + 3 * (1 - u) ** 2 * u * b + 3 * (1 - u) * u * u * c2 + u ** 3 * d;
  let lo = 0, hi = 1; for (let i = 0; i < 40; i++) { const u = (lo + hi) / 2; if (bez(crit + 16, crit + 8, crit - 20, yTop + 10, u) > crit) lo = u; else hi = u; }
  const tT = Math.round(bez(k - 30, k - 4, k + 20, k + 40, lo) * 10) / 10;
  return (
    <Fig id="tkz" title="Zużycie przyłożenia w czasie" h={214}
      legend={[["acc", "zużycie VBB"], ["cons", "kryterium trwałości"], "dim"]}
      caption={<>Trwałość T to czas skrawania, po którym zużycie osiąga przyjęte kryterium; kształt krzywej poglądowy.</>}>
      {(c) => (
        <g>
          <line x1={x0} y1={y0} x2={x1} y2={y0} className="ax" markerEnd={c.a("dim")} />
          <line x1={x0} y1={y0} x2={x0} y2={yTop - 6} className="ax" markerEnd={c.a("dim")} />
          <T x={x1} y={y0 + 34} anchor="end" cls="t-ax">czas skrawania</T>
          <T x={x0 + 8} y={yTop} cls="t-ax">VBB</T>
          <line x1={x0} y1={crit} x2={x1 - 10} y2={crit} className="p-cons" />
          <T x={x0 + 6} y={crit - 6} cls="t-sm t-mut">kryterium</T>
          <path d={curve} className="p-acc thick" />
          <line x1={tT} y1={crit} x2={tT} y2={y0} className="p-ext" />
          <T x={tT} y={y0 + 18} anchor="middle" cls="t-mono t-b">T</T>
          <T x={x0 + 22} y={y0 - 64} anchor="middle" cls="t-mono t-mut">I</T>
          <T x={(x0 + tT) / 2 + 10} y={crit + 52} anchor="middle" cls="t-mono t-mut">II</T>
          <T x={tT + 46} y={yTop + 62} anchor="middle" cls="t-mono t-mut">III</T>
        </g>
      )}
    </Fig>
  );
}

export const procesFigs: Record<string, () => ReactNode> = {
  "tech-tworzenie-wiora": () => <ChipFormation />,
  "tech-formy-zuzycia": () => <WearForms />,
  "tech-krzywa-zuzycia": () => <WearCurve />,
};
