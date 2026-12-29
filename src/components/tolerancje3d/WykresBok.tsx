/*
  Wskazania kilku przejazdów narysowane jeden na drugim, jak widok modelu z boku. Skala pionowa `k` [jednostki na µm],
  pas to pole tolerancji. Podczas pomiaru pogrubiony jest bieżący przejazd.
*/
import type { ZBoku } from "./logika";

export default function WykresBok({ w, t, k, label, opis, podpis, zero = false }: { w: ZBoku; t: number; k: number; label: string; opis: string; podpis?: string; zero?: boolean }) {
  const r = (v: number) => Math.round(v * 10) / 10, X = (u: number) => r(180 + 170 * u), Y = (d: number) => r(Math.min(88, Math.max(2, 45 - d * k)));
  const zle = w.linie.some((l) => l.some(([, d]) => Math.abs(d) > t / 2 + 0.5)), g = Y(t / 2), d0 = Y(-t / 2);
  return (
    <svg viewBox="0 0 360 106" className="t3d-wyk" role="img" aria-label={label}>
      <rect x="10" y={g} width="340" height={r(d0 - g)} className="t3d-pas" /><path d={`M10 ${g}H350M10 ${d0}H350`} className="t3d-gr" />{zero && <path d="M10 45H350" className="t3d-zero" />}
      {w.linie.map((l, i) => <path key={i} d={l.map(([u, d], j) => `${j ? "L" : "M"}${X(u)} ${Y(d)}`).join("")} className={`t3d-lin${zle ? " is-zle" : ""}${w.akt !== null && w.akt !== i ? " is-tlo" : ""}`} />)}
      {w.pkt && <circle cx={X(w.pkt[0])} cy={Y(w.pkt[1])} r="4" className="t3d-pkt" />}
      <text x="10" y="102">{opis}</text>{podpis && <text x="350" y="102" textAnchor="end">{podpis}</text>}
    </svg>
  );
}
