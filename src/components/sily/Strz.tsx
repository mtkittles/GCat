/* Strzałka siły w SVG: kolor stały (c — Fc/Ft, f — Ff/Fr, p — Fp/Fa, r — wypadkowa) i podpis za grotem. */
const r1 = (x: number) => Math.round(x * 10) / 10;
export type KolorSvg = "c" | "f" | "p" | "r";
export default function Strz({ od, w, k, t, gr = 2.6, przer = false, od2 = 11 }: { od: [number, number]; w: [number, number]; k: KolorSvg; t?: string; gr?: number; przer?: boolean; od2?: number }) {
  const L = Math.hypot(w[0], w[1]); if (L < 3) return null;
  const u = [w[0] / L, w[1] / L], h = Math.min(10, L * 0.5), K = [od[0] + w[0], od[1] + w[1]], B = [K[0] - u[0] * h, K[1] - u[1] * h], s = h * 0.42;
  const tx = r1(K[0] + u[0] * od2), ty = r1(K[1] + u[1] * od2 + 4);
  return (
    <g className={`sf-${k}`}>
      <line x1={r1(od[0])} y1={r1(od[1])} x2={r1(B[0])} y2={r1(B[1])} strokeWidth={gr} strokeDasharray={przer ? "5 3" : undefined} className="sf-l" />
      <path d={`M${r1(K[0])} ${r1(K[1])}L${r1(B[0] - u[1] * s)} ${r1(B[1] + u[0] * s)}L${r1(B[0] + u[1] * s)} ${r1(B[1] - u[0] * s)}Z`} className="sf-g" />
      {t && <text x={tx} y={ty} textAnchor={Math.abs(u[0]) < 0.35 ? "middle" : u[0] > 0 ? "start" : "end"} className="sf-t t-b">{t}</text>}
    </g>
  );
}
