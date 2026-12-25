"use client";
import { Fig, T } from "@/components/fig";
import { ocena, stezenie, type Stan, type Wpis, type Zbiornik } from "@/lib/karta-cieczy";

/* Przebieg stężenia i pH w czasie z pasmem zakresu z karty produktu. Wynik poza zakresem ma inny kształt punktu, nie tylko kolor. */
const X0 = 44, X1 = 344, r1 = (v: number) => Math.round(v * 10) / 10, pl = (v: number) => String(Math.round(v * 100) / 100).replace(".", ",");
export const dzienMies = (d: string) => `${d.slice(8)}.${d.slice(5, 7)}`;

function Panel({ y0, y1, napis, jedn, min, max, pkt, xs, wyb }: { y0: number; y1: number; napis: string; jedn: string; min: number | null; max: number | null; pkt: { v: number | null; s: Stan }[]; xs: number[]; wyb: number }) {
  const w = [...pkt.map((p) => p.v), min, max].filter((v): v is number => v !== null); if (!w.length) return <g><T x={X0} y={y0 - 8} cls="t-sm t-b">{napis}</T><T x={(X0 + X1) / 2} y={(y0 + y1) / 2} anchor="middle" cls="t-sm t-mut">brak wyników</T></g>;
  const a = Math.min(...w), b = Math.max(...w), m = Math.max((b - a) * 0.15, 0.2), Y = (v: number) => r1(y1 - ((v - (a - m)) / (b - a + 2 * m)) * (y1 - y0));
  const linia = pkt.flatMap((p, i) => (p.v === null ? [] : [`${xs[i]} ${Y(p.v)}`]));
  return <g>
    <T x={X0} y={y0 - 8} cls="t-sm t-b">{napis}</T><path d={`M${X0} ${y0}V${y1}H${X1}`} className="p-ext" fill="none" />
    {(min !== null || max !== null) && <rect x={X0} y={max === null ? y0 : Y(max)} width={X1 - X0} height={r1((min === null ? y1 : Y(min)) - (max === null ? y0 : Y(max)))} className="kal-strefa" />}
    {[min, max].map((v, i) => v !== null && <T key={i} x={X0 - 5} y={Y(v) + 4} anchor="end" cls="t-sm t-mono">{pl(v)}</T>)}
    {linia.length > 1 && <path d={`M${linia.join("L")}`} className="p-con" fill="none" />}
    {pkt.map((p, i) => p.v !== null && (p.s === "nisko" || p.s === "wysoko"
      ? <path key={i} d={p.s === "nisko" ? `M${r1(xs[i] - 5)} ${Y(p.v) - 4}h10l-5 9Z` : `M${r1(xs[i] - 5)} ${Y(p.v) + 4}h10l-5 -9Z`} className="kkc-zle" />
      : <circle key={i} cx={xs[i]} cy={Y(p.v)} r={3.4} className="kkc-ok" />))}
    {pkt[wyb]?.v != null && <><circle cx={xs[wyb]} cy={Y(pkt[wyb].v!)} r={8} className="p-acc" fill="none" /><T x={xs[wyb] > 280 ? xs[wyb] - 12 : xs[wyb] + 12} y={Y(pkt[wyb].v!) + 4} anchor={xs[wyb] > 280 ? "end" : "start"} cls="t-b t-mono">{`${pl(pkt[wyb].v!)}${jedn}`}</T></>}
  </g>;
}

export function Trend({ id, z, wpisy, wyb, notes }: { id: string; z: Zbiornik; wpisy: Wpis[]; wyb: number; notes?: React.ReactNode }) {
  const t = wpisy.map((w) => Date.parse(w.data)), a = t[0], b = t[t.length - 1], xs = t.map((v) => (b === a ? (X0 + X1) / 2 : r1(X0 + 10 + ((v - a) / (b - a)) * (X1 - X0 - 20)))), o = wpisy.map((w) => ocena(w, z));
  const poza = o.some((x) => [x.c, x.ph].some((s) => s === "nisko" || s === "wysoko")), zakres = [z.cMin, z.cMax, z.phMin, z.phMax].some((v) => v !== null);
  return <Fig bezOpisow id={id} title="Stężenie i pH w czasie" h={262}
    caption={zakres ? <>Pas to zakres z karty produktu.{poza && " Trójkąt oznacza wynik poza zakresem."}</> : <>Wpisz zakresy z karty produktu, żeby zobaczyć, które wyniki się w nich mieszczą.</>} notes={notes}>
    {() => <g>
      {wyb >= 0 && <path d={`M${xs[wyb]} 30V232`} className="p-cons" />}
      <Panel y0={34} y1={124} napis="stężenie [%]" jedn="%" min={z.cMin} max={z.cMax} pkt={wpisy.map((w, i) => ({ v: stezenie(w), s: o[i].c }))} xs={xs} wyb={wyb} />
      <Panel y0={158} y1={228} napis="pH" jedn="" min={z.phMin} max={z.phMax} pkt={wpisy.map((w, i) => ({ v: w.ph, s: o[i].ph }))} xs={xs} wyb={wyb} />
      <T x={xs[0]} y={250} anchor={b === a ? "middle" : "start"} cls="t-sm t-mono">{dzienMies(wpisy[0].data)}</T>{b !== a && <T x={X1} y={250} anchor="end" cls="t-sm t-mono">{dzienMies(wpisy[wpisy.length - 1].data)}</T>}
    </g>}
  </Fig>;
}
