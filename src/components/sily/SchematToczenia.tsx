/* Rysunek zastępczy bez WebGL: te same wektory co w scenie toczenia, rzut ukośny. */
import { wektoryToczenia } from "./wektory";
import Strz from "./Strz";

type P3 = [number, number, number];
const rz = ([x, y, z]: P3): [number, number] => [180 + x * 1.25 - z * 0.62, 118 - y * 1.1 + z * 0.5];

export default function SchematToczenia({ s, przedmiot, wyp }: { s: { fc: number; ff: number; fp: number }; przedmiot: boolean; wyp: boolean }) {
  const q = przedmiot ? "′" : "", w = wektoryToczenia({ ...s, przedmiot }), o = rz([6, 0, 24]), k = (v: P3) => { const a = rz([6 + v[0], v[1], 24 + v[2]]); return [a[0] - o[0], a[1] - o[1]] as [number, number]; };
  return (
    <svg viewBox="0 0 360 270" className="si-zast" role="img" aria-label="Schemat sił przy toczeniu">
      <path d="M60 80H186V88H300V152H186V160H60Z" className="si-wal" /><path d="M40 60h22v120H40z" className="si-uch" />
      <path d={`M${o[0]} ${o[1]}l26 4 -30 24 -28 -4z`} className="si-ply" />
      <Strz od={o} w={k(w.c)} k="c" t={`Fc${q}`} /><Strz od={o} w={k(w.f)} k="f" t={`Ff${q}`} /><Strz od={o} w={k(w.p)} k="p" t={`Fp${q}`} />{wyp && <Strz od={o} w={k(w.r)} k="r" t={`F${q}`} />}
    </svg>
  );
}
