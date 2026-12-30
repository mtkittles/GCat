"use client";

import { useId, useState } from "react";
import { Dim, Fig, T } from "@/components/fig";
import { Ostrza } from "@/components/fig-narzedzia";
import { Przyciski, Przywroc, Suwak, zPrzykladem } from "@/components/sterowanie";
import { doProgramu, MATERIALY, OGRANICZENIE, type MaterialPrzykladu } from "@/lib/obroty";

/* Lekcja F2.2: średnica freza i prędkość skrawania a obroty wrzeciona z ograniczeniem. Rachunek: lib/obroty.ts. */
const r1 = (x: number) => Math.round(x * 10) / 10;
/** odstęp tysięcy dopiero od pięciu cyfr: 2546, ale 25 465 */
const tys = (v: number) => { const t = String(Math.round(v)); return t.length < 5 ? t : t.replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0"); };
const AX = 164, SZER = 176, NMAX = 2 * OGRANICZENIE, nx = (n: number) => r1(AX + (Math.min(n, NMAX) / NMAX) * SZER);

function Obroty() {
  const id = useId(), [D, setD] = useState(10), [vc, setVc] = useState<number>(MATERIALY.nierdzewna);
  const w = doProgramu(vc, D), mat = (Object.keys(MATERIALY) as MaterialPrzykladu[]).find((k) => MATERIALY[k] === vc) ?? null;
  const cx = 72, cy = 108, R = (D * 4) / 2, xs = nx(w.s), xn = nx(w.n), poza = w.n > NMAX;
  return (
    <Fig id="f22lm" code="S" title="Średnica freza a prędkość obrotowa" h={206} legend={[["acc", "do programu"], ["bad", "ponad ograniczeniem"]]}
      znak="przykład" znakOpis="Ograniczenie 8000 obr/min przyjęto dla wrzeciona, oprawki i freza. Na maszynie sprawdź wszystkie trzy wartości."
      caption={<>Pasek pokazuje prędkość obrotową obliczoną ze wzoru. Część powyżej 8000 obr/min jest niedostępna, więc frez pracuje wtedy z mniejszą prędkością skrawania.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <Przyciski label="Materiał z przykładu" v={mat} set={(k) => setVc(MATERIALY[k as MaterialPrzykladu])} items={[["nierdzewna", "stal nierdzewna"], ["aluminium", "aluminium"]]} />
        <div className="ws-rows">
          <Suwak id={`${id}-d`} n="Średnica freza" sym="D" min={3} max={25} step={1} v={D} set={setD} txt={`${D} mm`} />
          <Suwak id={`${id}-v`} n="Prędkość skrawania" sym="v_c" min={20} max={900} step={10} v={vc} set={setVc} txt={`${vc} m/min`} />
        </div>
        <dl className="mht-dl">
          <div><dt>Obliczona n</dt><dd>{tys(w.n)} obr/min</dd></div>
          <div><dt>Do programu</dt><dd><b>S{w.s} M03</b></dd></div>
          <div><dt>Rzeczywista vc</dt><dd>{w.vc < 100 ? String(r1(w.vc)).replace(".", ",") : Math.round(w.vc)} m/min</dd></div>
        </dl>
        <p className="t83-dna" aria-live="polite">{w.ograniczone ? `Obliczona prędkość obrotowa przekracza ${tys(OGRANICZENIE)} obr/min, więc programujesz S${OGRANICZENIE}. Prędkość skrawania wynosi wtedy ${Math.round((w.vc / vc) * 100)}% przyjętej.`
          : "Obliczona prędkość obrotowa mieści się w ograniczeniu. Do programu zaokrąglasz ją w dół do pełnych setek."}</p>
        <div className="ia-akcje"><Przywroc /></div>
      </div>}>
      {(c) => <g>
        <T x={cx} y={20} anchor="middle" cls="t-sm t-b">frez z góry</T>
        <Ostrza x={cx} y={cy} d={D * 4} obrot={20} />
        <path d={`M${cx - 22} ${cy - R - 9}A${r1(R + 24)} ${r1(R + 24)} 0 0 1 ${cx + 22} ${cy - R - 9}`} className="rot" markerEnd={c.a("dim")} />
        <Dim c={c} x1={cx - R} y1={cy} x2={cx + R} y2={cy} off={R + 16} label={`⌀${D}`} lside={1} cls="t-mono t-b" />
        {/* pasek prędkości obrotowej */}
        <T x={AX} y={62} cls="t-sm t-b">prędkość obrotowa</T>
        <rect x={AX} y={74} width={SZER} height={30} rx={4} className="panel-bg" />
        <rect x={AX} y={74} width={r1(Math.max(2, xs - AX))} height={30} rx={3} className="p-fill-acc" />
        {w.ograniczone && <rect x={xs} y={74} width={r1(xn - xs)} height={30} className="p-fill-bad" />}
        {poza && [0, 5].map((k) => <path key={k} d={`M${AX + SZER - 14 + k} 108l5 -38`} style={{ stroke: "var(--paper)", strokeWidth: 2.4 }} />)}
        <line x1={nx(OGRANICZENIE)} x2={nx(OGRANICZENIE)} y1={68} y2={118} className="p-bad" />
        <T x={nx(OGRANICZENIE)} y={132} anchor="middle" cls="t-sm t-bad t-b">{tys(OGRANICZENIE)}</T>
        <T x={AX} y={132} cls="t-tick">0</T><T x={AX + SZER} y={132} anchor="end" cls="t-tick">{tys(NMAX)}</T>
        <T x={AX} y={160} cls="t-mono t-acc t-b">S{w.s}</T>
        <T x={AX} y={178} cls="t-sm">obliczona n = {tys(w.n)}</T>
      </g>}
    </Fig>
  );
}
export default zPrzykladem(Obroty);
