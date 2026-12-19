import { useMemo } from "react";
import { rzutWstegi, type KsztaltW } from "@/lib/wiory";

/** Rysunek wióra z tych samych punktów co model 3D (lib/wiory.ts). Dekoracyjny: opis stoi obok w tekście. */
export default function RysWiora({ k, w = 120, h = 72 }: { k: KsztaltW; w?: number; h?: number }) {
  const s = useMemo(() => rzutWstegi(k, h, w), [k, h, w]);
  return <svg viewBox={`0 0 ${w} ${h}`} className="wa-rys" aria-hidden>{s.map((q, i) => <path key={i} d={q.d} className={`wa-j${q.j * 4}`} />)}</svg>;
}
