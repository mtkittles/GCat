/* Widok z góry: frez, ostrza i siły (rysunek zastępczy bez WebGL oraz rysunek obok modelu). Y rysunku w górę = normalna do posuwu. */
import { FREZ, katyPracy, silyFrezu, type UstFrez } from "@/lib/sily";
import Strz from "./Strz";

const r1 = (x: number) => Math.round(x * 10) / 10, RAD = Math.PI / 180, C: [number, number] = [160, 110], R = 52, NPS = 0.46;
export default function WidokFrezu({ u, kat, suma, przedmiot }: { u: UstFrez; kat: number; suma: boolean; przedmiot: boolean }) {
  const { zeby, suma: F } = silyFrezu(u, kat), [a, b] = katyPracy(u), q = przedmiot ? -1 : 1, pr = przedmiot ? "′" : "", s = u.wsp ? -1 : 1;
  const P = (f: number, r = R): [number, number] => [r1(C[0] + r * Math.sin(f * RAD)), r1(C[1] - r * Math.cos(f * RAD))];
  const y0 = r1(C[1] - s * (R - (u.ae / FREZ.d) * 2 * R)), yr = C[1] - s * R, kon = u.wsp ? 226 : -6, wyj = u.wsp ? P(a) : P(b);
  const luk = `M-4 ${yr}H${C[0]}A${R} ${R} 0 0 ${u.wsp ? 0 : 1} ${wyj[0]} ${wyj[1]}H326V${kon}H-4Z`;
  const w = (x: number, y: number): [number, number] => [x * NPS * q, -y * NPS * q];
  return (
    <svg viewBox="0 0 320 220" className="si-frez" role="img" aria-label={`Widok z góry, obrót ${Math.round(kat)}°, frezowanie ${u.wsp ? "współbieżne" : "przeciwbieżne"}`}>
      <path d={luk} className="si-mat" /><line x1={wyj[0]} x2={320} y1={y0} y2={y0} className="si-kr" />
      <circle cx={C[0]} cy={C[1]} r={R} className="si-okr" /><circle cx={C[0]} cy={C[1]} r={R * 0.62} className="si-rdz" />
      {zeby.map((z) => { const k = P(z.kat), t = P(z.kat - 34, R * 0.62), g = P(z.kat - 4, R * 0.6); return <path key={z.nr} d={`M${k[0]} ${k[1]}L${g[0]} ${g[1]}L${t[0]} ${t[1]}Z`} className={z.ft > 0 ? "si-zab is-w" : "si-zab"} />; })}
      <path d={`M${P(-38, 34).join(" ")}A34 34 0 0 1 ${P(38, 34).join(" ")}`} className="si-obr" /><path d={`M${P(38, 34).join(" ")}l-9 -1 6 -7z`} className="si-obr-g" />
      <path d="M14 110H58" className="si-obr" /><path d="M66 110l-10 -4.5v9z" className="si-obr-g" /><text x={14} y={100} className="si-op">posuw frezu</text>
      {suma ? <Strz od={C} w={w(F[0], F[1])} k="r" t={`F${pr}`} gr={3.4} /> : zeby.filter((z) => z.ft > 0).map((z) => {
        const c = Math.cos(z.kt * RAD), d = Math.sin(z.kt * RAD), o = P(z.kt);
        return <g key={z.nr}><Strz od={o} w={w(-z.ft * c, z.ft * d)} k="c" t={`Ft${pr}`} /><Strz od={o} w={w(-z.fr * d, -z.fr * c)} k="f" t={`Fr${pr}`} /></g>;
      })}
    </svg>
  );
}
