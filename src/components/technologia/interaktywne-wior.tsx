"use client";

import { useId, useState } from "react";
import { Fig, T } from "@/components/fig";
import { katScinania, siatka, speczenie, type Pt } from "@/lib/wior-model";
import { Odtworz, Przyciski, Suwak, useClock } from "./interaktywne-obliczenia";

/*
  „Jak powstaje wiór” (raport 01–09, 07.L01; prototyp GCat-Powstawanie-wiora.html): siatka na materiale przechodzi przez
  umowną płaszczyznę ścinania. Widok względem ostrza, materiał płynie w prawo. Rachunki: lib/wior-model.ts.
*/
const pl = (x: number, d = 2) => x.toFixed(d).replace(".", ",");
const r1 = (x: number) => Math.round(x * 10) / 10;
const D = (p: Pt[], z = false) => p.map(([x, y], i) => `${i ? "L" : "M"}${r1(x)} ${r1(y)}`).join("") + (z ? "Z" : "");
const STREFY: [string, string, string][] = [
  ["1", "I: ścinanie", "Przed krawędzią materiał odkształca się plastycznie. Siatka skręca i zgęszcza się na umownej linii. W rzeczywistości to warstwa o pewnej grubości."],
  ["2", "II: natarcie", "Wiór płynie po powierzchni natarcia. Przy styku z narzędziem odkształca się jeszcze raz."],
  ["3", "III: przyłożenie", "Za krawędzią powierzchnia przyłożenia może dotykać nowej powierzchni i odkształcać jej wierzchnią warstwę."],
];
export function ChipGrid() {
  const id = useId();
  const [h, setH] = useState(0.2), [t, setT] = useState(0.5), [g, setG] = useState(10), [s, setS] = useState("1"), [blisko, setBlisko] = useState(false), [krok, setKrok] = useState(0);
  const [ref, czas, play, setPlay] = useClock(true);
  const SK = 124, A: Pt = [206, 170], H = h * SK, Tp = t * SK, W = 13;
  const m = siatka(A, H, Tp, g), { wzdluz, naPl, punkt, B, S, C, K } = m, faza = (czas * 22 + krok * 5) % W;
  const phi = katScinania(h, t, g), lam = speczenie(h, t), dom = h === 0.2 && t === 0.5 && g === 10;
  const dalej = 190, U = wzdluz(A, dalej), V = wzdluz(B, dalej), NR = 5;
  const rzedy = Array.from({ length: NR + 1 }, (_, i) => (H * i) / NR);
  // pionowe linie siatki: przed ostrzem proste, po przejściu płaszczyzny pochylone
  const kol: Pt[][] = [];
  for (let q = faza - 17 * W; q < 62 * W; q += W) {
    const u0 = q < 0 && -q / K < H && -q / K > 0 ? [-q / K] : [];
    const p = [0, ...u0, H].map((u) => punkt(u, q));
    if (p.every(([, y]) => y < -20) || p.every(([x]) => x < -10)) continue;
    kol.push(p);
  }
  const dol: number[] = []; for (let x = A[0] + faza - 17 * W; x < 370; x += W) dol.push(x);
  const prz: Pt = [A[0] + 150, A[1] - 150 * Math.tan((8 * Math.PI) / 180)];
  const m1 = wzdluz(A, 104), m2: Pt = [m1[0] - Tp * C, m1[1] - Tp * S];
  const str = (n: string) => (s === n ? "p-acc" : "p-con");
  return (
    <Fig id="wgr" title="Siatka na materiale: uruchom ruch" h={252}
      legend={[["acc", "wybrana strefa"], "dim"]}
      caption={<>Widok od strony ostrza, stała szerokość, wiór ciągły. Model nie pokazuje zwijania i pękania, a szerokości stref są umowne.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <Przyciski radio label="Strefa odkształcenia" v={s} set={setS} items={STREFY.map(([k, n]) => [k, n])} />
        <p className="t83-dna" aria-live="polite">{STREFY[Number(s) - 1][2]}</p>
        <div className="ia-akcje">
          <Odtworz play={play} set={setPlay} />
          <button type="button" className="ia-play" disabled={play} onClick={() => setKrok((x) => x + 1)}>Krok</button>
          <button type="button" className="ia-play" aria-pressed={blisko} onClick={() => setBlisko(!blisko)}>{blisko ? "Cały widok" : "Powiększ"}</button>
          <button type="button" className="ia-play" disabled={dom} onClick={() => { setH(0.2); setT(0.5); setG(10); }}>Wróć do przykładu</button>
        </div>
        <div className="ws-rows">
          <Suwak id={`${id}-h`} sym={<>h <span className="sr-only">grubość warstwy</span></>} min={0.12} max={0.3} step={0.01} v={h} set={setH} txt={`${pl(h)} mm`} />
          <Suwak id={`${id}-t`} sym={<>hch <span className="sr-only">grubość wióra</span></>} min={0.32} max={0.65} step={0.01} v={t} set={setT} txt={`${pl(t)} mm`} />
          <Suwak id={`${id}-g`} sym={<>γ <span className="sr-only">kąt natarcia</span></>} min={-8} max={18} step={1} v={g} set={setG} txt={`${String(g).replace("-", "−")}°`} />
        </div>
        <div className="ws-wynik" aria-live="polite">
          <span>Λh = hch / h = <b>{pl(lam)}</b></span><span>kąt ścinania φ ≈ <b>{pl(phi, 0)}°</b></span>
        </div>
      </div>}>
      {(c) => (
        <g ref={ref}>
          <defs><clipPath id={`${id}-k`}><rect x={0} y={40} width={360} height={212} /></clipPath></defs>
          <g clipPath={`url(#${id}-k)`} transform={blisko ? "translate(-268 -190) scale(2)" : undefined}>
            <path d={D([[-4, A[1] - H], B, V, U, A, [366, A[1]], [366, 256], [-4, 256]], true)} className="wgr-mat" />
            {rzedy.map((u, i) => <path key={i} d={D([[-4, A[1] - u], naPl(u), wzdluz(naPl(u), dalej)])} className="wgr-l" />)}
            {kol.map((p, i) => <path key={i} d={D(p)} className="wgr-l" />)}
            {[13, 26, 39].map((y) => <line key={y} x1={-4} x2={366} y1={A[1] + y} y2={A[1] + y} className="wgr-l is-d" />)}
            {dol.map((x, i) => <line key={i} x1={r1(x)} x2={r1(x)} y1={A[1]} y2={A[1] + 39} className="wgr-l is-d" />)}
            <path d={D([A, wzdluz(A, 150), [prz[0], wzdluz(A, 150)[1]], prz], true)} className="cutter" />
            <path d={D([A, B])} className={`${str("1")} thick`} strokeWidth={s === "1" ? 7 : 2} opacity={s === "1" ? 0.8 : 0.7} />
            <path d={D([A, wzdluz(A, 1.15 * Tp)])} className={`${str("2")} thick`} strokeWidth={s === "2" ? 7 : 2} opacity={s === "2" ? 0.8 : 0.7} />
            <path d={D([A, [A[0] + 24, A[1]]])} className={`${str("3")} thick`} strokeWidth={s === "3" ? 7 : 2} opacity={s === "3" ? 0.8 : 0.7} />
            {!blisko && <>
              <line x1={22} y1={r1(A[1] - H)} x2={22} y2={A[1]} className="p-dim" markerStart={c.a("dim")} markerEnd={c.a("dim")} />
              <T x={30} y={r1(A[1] - H / 2 + 4)} cls="t-mono t-b">h</T>
              <line x1={r1(m1[0])} y1={r1(m1[1])} x2={r1(m2[0])} y2={r1(m2[1])} className="p-dim" markerStart={c.a("dim")} markerEnd={c.a("dim")} />
              <T x={r1((m1[0] + m2[0]) / 2)} y={r1((m1[1] + m2[1]) / 2 - 8)} anchor="middle" cls="t-mono t-b">hch</T>
              <T x={290} y={104} anchor="middle" cls="t-sm t-b">ostrze</T>
              <line x1={20} y1={232} x2={84} y2={232} className="p-con" markerEnd={c.a("dim")} />
              <T x={92} y={236} cls="t-sm">ruch materiału</T>
              <T x={344} y={236} anchor="end" cls="t-sm">powierzchnia obrobiona</T>
            </>}
          </g>
        </g>
      )}
    </Fig>
  );
}
