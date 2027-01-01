"use client";

import { useId, useState } from "react";
import { Fig, T } from "@/components/fig";
import { Ostrza } from "@/components/fig-narzedzia";
import { Odtworz, Przywroc, Suwak, useClock, zPrzykladem } from "@/components/sterowanie";
import { FREZ_F2, grubosc, katWejscia, najwieksza, PRZYKLAD_F2 } from "@/lib/grubosc-wiora";

/* Lekcja F2.3: szerokość skrawania ae a największa grubość wióra. Rachunek: lib/grubosc-wiora.ts. */
const r1 = (x: number) => Math.round(x * 10) / 10, pl = (x: number, n = 2) => x.toFixed(n).replace(".", ",");
/** środek freza, skala rysunku i pogrubienie wióra */
const CX = 84, CY = 92, S = 11, RF = (FREZ_F2.D / 2) * S, GRUBO = 15, KW = S * GRUBO;
/** wykres: kąt od wejścia (z lewej) do wyjścia ostrza (z prawej), h do 0,08 mm */
const AX = 206, SZ = 140, AY = 152, WY = 112, HM = 0.08, gx = (th: number) => r1(AX + SZ - (th / Math.PI) * SZ), gy = (h: number) => r1(AY - (h / HM) * WY);
const naOkregu = (th: number, r: number): [number, number] => [r1(CX + r * Math.sin(th)), r1(CY + r * Math.cos(th))];
const OBR = 0.22; // obrotu freza na sekundę, tempo zwolnione

function Wior() {
  const id = useId(), [ae, setAe] = useState<number>(PRZYKLAD_F2.ae), [fz, setFz] = useState<number>(PRZYKLAD_F2.fz);
  const [ref, t, play, setPlay] = useClock(), [t0, setT0] = useState(0);
  const we = katWejscia(ae), w = najwieksza(ae, fz), malo = w.wsp < 1, th0 = Math.min(we, Math.PI / 2);
  // ostrze obraca się od kierunku posuwu do boku freza (frezowanie współbieżne), więc kąt th maleje
  const cw = Math.PI / 2, obrot = play ? (t - t0) * OBR * 2 * Math.PI : 0, faza = (((th0 - obrot) % cw) + cw) % cw;
  const zeby = [0, 1, 2, 3].map((i) => faza + i * cw), wPracy = play ? zeby.filter((th) => th > 0.02 && th < we) : [th0];
  const N = 36, katy = Array.from({ length: N + 1 }, (_, i) => (i / N) * we);
  const wior = `M${katy.map((th) => naOkregu(th, RF).join(" ")).join("L")}L${[...katy].reverse().map((th) => naOkregu(th, RF + grubosc(th, fz) * KW).join(" ")).join("L")}Z`;
  const [ex, ey] = naOkregu(we, RF), duzy = we > Math.PI / 2 ? 1 : 0, yG = CY + RF, PR = 184;
  return (
    <Fig id="f23wi" code="ae h" title="Szerokość skrawania a grubość wióra" h={200}
      legend={[["allow", "naddatek"], ["acc", "wiór"], ["s2", "grubość wióra h"], "plyta"]}
      znak="uproszczony" znakOpis={`Frez ⌀10 mm z kątem przystawienia 90°, frezowanie współbieżne, widok z góry. Tor ostrza uproszczono do okręgu, a wiór pogrubiono ${GRUBO} razy.`}
      caption={<>Po lewej frez z góry, po prawej grubość wióra od wejścia ostrza w materiał do wyjścia. Przerywana linia pokazuje posuw na ostrze.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <div className="ws-rows">
          <Suwak id={`${id}-a`} n="Szerokość skrawania" sym="a_e" min={0.5} max={10} step={0.5} v={ae} set={setAe} txt={`${pl(ae, 1)} mm`} />
          <Suwak id={`${id}-f`} n="Posuw na ostrze" sym="f_z" min={0.02} max={0.07} step={0.01} v={fz} set={setFz} txt={`${pl(fz)} mm`} />
        </div>
        <dl className="mht-dl">
          <div><dt>Największa grubość wióra</dt><dd><b>{pl(w.h, 3)} mm</b></dd></div>
          <div><dt>Stosunek h do fz</dt><dd>{Math.round(w.wsp * 100)}%</dd></div>
          <div><dt>fz dla h = {pl(fz)} mm</dt><dd>{pl(w.fzPotrzebne, 3)} mm</dd></div>
        </dl>
        <p className="t83-dna" aria-live="polite">{malo ? "Szerokość jest mniejsza niż połowa średnicy freza. Ostrze nie przechodzi przez miejsce, w którym h jest równe fz, więc wiór jest cieńszy. Większy posuw stosuj tylko w zakresie z katalogu."
          : "Szerokość wynosi co najmniej połowę średnicy freza. Ostrze przechodzi przez kierunek posuwu, gdzie h jest równe fz."}</p>
        <div className="ia-akcje"><Odtworz play={play} set={(v) => { if (v) setT0(t); setPlay(v); }} /><Przywroc /></div>
      </div>}>
      {(c) => <g ref={ref}>
        {/* widok z góry: gotowa powierzchnia pod frezem, naddatek przed nim */}
        <rect x={8} y={yG} width={PR - 8} height={22} className="p-con plyta" />
        <path d={`M${CX} ${yG}A${RF} ${RF} 0 ${duzy} 0 ${ex} ${ey}L${PR} ${ey}L${PR} ${yG}Z`} className="allow" />
        <path d={wior} className="p-fill-acc" /><path d={wior} className="p-acc" fill="none" />
        <Ostrza x={CX} y={CY} d={FREZ_F2.D * S} z={FREZ_F2.z} obrot={(faza * 180) / Math.PI - 90} />
        {wPracy.map((th, i) => { const [x, y] = naOkregu(th, RF); return <circle key={i} cx={x} cy={y} r={3.4} className="pt-acc" />; })}
        <line x1={CX - 24} y1={18} x2={CX + 34} y2={18} className="p-cut thick" markerEnd={c.a("cut")} />
        <T x={CX - 30} y={22} anchor="end" cls="t-cut t-sm t-b">posuw</T>
        {/* wykres grubości */}
        <T x={AX} y={18} cls="t-sm t-b">grubość wióra h</T>
        <path d={`M${gx(we)} ${AY}L${katy.map((th) => `${gx(th)} ${gy(grubosc(th, fz))}`).reverse().join("L")}L${gx(0)} ${AY}Z`} className="p-fill-acc" opacity={0.7} />
        <polyline points={[...katy].reverse().map((th) => `${gx(th)},${gy(grubosc(th, fz))}`).join(" ")} className="p-s2" />
        <line x1={AX} x2={AX + SZ} y1={gy(fz)} y2={gy(fz)} className="p-cons" />
        <T x={AX} y={gy(fz) - 5} cls="t-mono t-sm">fz {pl(fz)}</T>
        <line x1={AX} x2={AX + SZ} y1={AY} y2={AY} className="p-ext" />
        <line x1={gx(we)} x2={gx(we)} y1={AY} y2={AY + 5} className="p-ext" /><line x1={gx(0)} x2={gx(0)} y1={AY} y2={AY + 5} className="p-ext" />
        <T x={gx(we) < AX + 44 ? AX : Math.min(gx(we) + 14, gx(0) - 52)} y={AY + 18} anchor={gx(we) < AX + 44 ? "start" : "end"} cls="t-sm">wejście</T>
        <T x={gx(0)} y={AY + 18} anchor="end" cls="t-sm">wyjście</T>
        {wPracy.map((th, i) => <circle key={i} cx={gx(th)} cy={gy(grubosc(th, fz))} r={3.4} className="pt-acc" />)}
        <T x={AX} y={AY + 38} cls="t-mono t-sm t-b">h max {pl(w.h, 3)}</T>
      </g>}
    </Fig>
  );
}
export default zPrzykladem(Wior);
