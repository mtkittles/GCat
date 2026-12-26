"use client";

import { useId, useState } from "react";
import { Fig, T } from "@/components/fig";
import { FrezPion } from "@/components/fig-narzedzia";
import { apGraniczne, grubosc, modul, najblizsza, obrotowa, obrotyK, ostrzy, PRZYKLAD, wahanie } from "@/lib/drgania";
import { Odtworz, Przyciski, Przywroc, Suwak, useClock, zPrzykladem } from "@/components/sterowanie";

/* Drgania (raport 01–09, 07.L09): regeneracja z fazą, harmoniczne freza, mapa stabilności, test młotkowy, dwa zapisy widma. Rachunki: lib/drgania.ts. */
const r1 = (x: number) => Math.round(x * 10) / 10;
const pl = (x: number, d = 0) => x.toFixed(d).replace(".", ",").replace("-", "−");
const path = (p: [number, number][]) => p.map(([x, y], i) => `${i ? "L" : "M"}${r1(x)} ${r1(y)}`).join("");
const { fr: FR, z: Z, nMax: NMAX } = PRZYKLAD;

/* ================= regeneracja: dwie fale i grubość warstwy ================= */
const H0 = 0.1, A = 0.025, FAZA = 1.6, SK = 320, LEN = 96;
export function RegenerativeLab() {
  const [f, setF] = useState("1"), [ob, setOb] = useState("t"), [t0, setT0] = useState(0), [stoj, setStoj] = useState(0.86), [ref, t, play, setPlay] = useClock();
  const faza = f === "1" ? FAZA : 0, u = play ? ((t - t0) / 7) % 1 : stoj, x0 = 18, x1 = 324, xe = x0 + 8 + u * (x1 - x0 - 8);
  const kat = (x: number) => ((x - x0) / LEN) * 2 * Math.PI, yp = (x: number) => 84 - A * SK * Math.sin(kat(x)), yc = (x: number) => 84 + H0 * SK - A * SK * Math.sin(kat(x) + faza), h = (x: number) => grubosc(H0, A, faza, kat(x));
  const xs = (a: number, b: number) => { const m = Math.max(1, Math.ceil((b - a) / 3)); return Array.from({ length: m + 1 }, (_, i) => a + ((b - a) * i) / m); };
  const fala = (g: (x: number) => number, a: number, b: number): [number, number][] => xs(a, b).map((x) => [x, g(x)]);
  const W = wahanie(A, faza), xk = (k: number) => x0 + (((k + 4 * Math.PI) % (2 * Math.PI)) / (2 * Math.PI)) * LEN;
  // skrajne grubości: h = h₀ − 2a·sin(φ/2)·cos(θ + φ/2)
  const xMin = xk(-faza / 2) + LEN, xMax = xk(Math.PI - faza / 2) + LEN, YH = (v: number) => 206 - (v - 0.04) * 420, pop = ob === "t" ? "poprzedni obrót" : "poprzednie ostrze", bie = ob === "t" ? "bieżący obrót" : "bieżące ostrze";
  return (
    <Fig id="drg" title="Dwie fale i grubość warstwy skrawanej" h={236}
      legend={[["cons", pop], ["acc", bie], ["allow", "warstwa do zebrania"]]}
      caption={<>Obie fale mają tu stałą amplitudę. Rysunek pokazuje zmianę grubości h, a nie narastanie drgań.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <Przyciski label="Przesunięcie fal" radio v={f} set={setF} items={[["1", "Przesunięte o 1,6 rad"], ["0", "Zgodne w fazie"]]} />
        <Przyciski label="Obróbka" radio v={ob} set={setOb} items={[["t", "Toczenie"], ["f", "Frezowanie"]]} />
        <dl className="mht-dl" aria-live="polite"><div><dt>Najmniejsza</dt><dd><b>{pl(H0 - W, 3)} mm</b></dd></div><div><dt>Największa</dt><dd><b>{pl(H0 + W, 3)} mm</b></dd></div></dl>
        <p className="t83-dna">{faza ? "Grubość się zmienia, więc zmienia się też siła." : "Powierzchnia jest falista, ale grubość jest stała. Składowa zmienna siły od regeneracji znika."} Fale mają amplitudę 0,025 mm, a h₀ wynosi 0,100 mm (wartości przyjęte do rachunku).</p>
        <div className="ia-akcje"><Odtworz play={play} set={(v) => { if (v) setT0(t - stoj * 7); else setStoj(u); setPlay(v); }} /></div>
      </div>}>
      {(c) => <g ref={ref}>
        <path d={`${path(fala(yc, x0, xe))}${path(fala(yp, xe, x1)).replace("M", "L")}L${x1} 142L${x0} 142Z`} fill={c.hatch} />
        <path d={`${path(fala(yp, x0, x1))}${path(fala(yc, x0, x1).reverse()).replace("M", "L")}Z`} className="allow" opacity={0.5} />
        <path d={path(fala(yp, x0, x1))} className="p-cons" strokeWidth={1.8} /><path d={path(fala(yc, x0, x1))} className="p-acc" opacity={0.45} /><path d={path(fala(yc, x0, xe))} className="p-acc thick" />
        {[xMin, xMax].map((x, i) => <g key={i}><line x1={r1(x)} x2={r1(x)} y1={r1(yp(x))} y2={r1(yc(x))} className="p-con" strokeWidth={1.4} markerStart={c.a("dim")} markerEnd={c.a("dim")} /><T x={r1(x)} y={66} anchor="middle" cls="t-sm t-mono t-b">{pl(h(x), 3)}</T></g>)}
        <path d={`M${r1(xe)} ${r1(yc(xe))}l5 -50h22v46z`} className="cutter" />
        <T x={x0} y={46} cls="t-sm t-mut">{pop}</T><T x={x0} y={136} cls="t-sm t-acc">{bie}</T>
        <line x1={x0} x2={340} y1={206} y2={206} className="ax" markerEnd={c.a("dim")} /><line x1={x0} x2={x0} y1={206} y2={156} className="ax" /><line x1={x0} x2={x1} y1={r1(YH(H0))} y2={r1(YH(H0))} className="p-ext" strokeDasharray="3 3" /><T x={340} y={r1(YH(H0)) + 4} anchor="end" cls="t-sm t-mono">h₀</T>
        <path d={path(fala((x) => YH(h(x)), x0, xe))} className="p-s2 thick" fill="none" /><circle cx={r1(xe)} cy={r1(YH(h(xe)))} r={4} className="p-fill-s2" />
        <T x={x0 + 6} y={158} cls="t-ax">h, mm</T><T x={340} y={222} anchor="end" cls="t-ax">czas</T>
      </g>}
    </Fig>
  );
}

/* ================= częstotliwości freza i rezonans ================= */
const FX = (f: number) => r1(24 + f * 0.2), FMAX = 1580;
const krzywa = (fr: number, y0: number, sk: number) => path(Array.from({ length: 159 }, (_, i) => [24 + i * 2, y0 - Math.min(12.5, modul((i * 10) / fr, PRZYKLAD.zeta)) * sk] as [number, number]));
export const HarmonicsLab = zPrzykladem(function HarmonicsLab() {
  const id = useId(), [n0, setN] = useState(5000), [z, setZ] = useState(Z), [fr, setFr] = useState(FR), [t0, setT0] = useState(0), [ref, t, play, setPlay] = useClock();
  const n = play ? Math.round((5000 + 1000 * Math.sin((t - t0) * 0.7)) / 10) * 10 : n0, w = najblizsza(n, z, fr), fz = ostrzy(n, z), blisko = Math.abs(w.odstep) <= 0.03 * fr, poza = n > NMAX;
  const harm = Array.from({ length: 20 }, (_, i) => (i + 1) * fz).filter((f) => f <= FMAX);
  return (
    <Fig id="dhr" title="Czy harmoniczna trafia w rezonans" h={218}
      legend={[["s2", "przejścia ostrzy i harmoniczne"], ["cons", "częstotliwość obrotowa"], ["acc", "odpowiedź układu"]]}
      caption={<>Linie pokazują tylko położenie. Rzeczywistych amplitud harmonicznych tu nie znamy.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <div className="mht-chips" role="group" aria-label="Przykłady">{[5000, 4800].map((x) => <button key={x} type="button" aria-pressed={n === x && z === Z && fr === FR} onClick={() => { setPlay(false); setN(x); setZ(Z); setFr(FR); }}>{x} obr/min</button>)}</div>
        <div className="ws-rows">
          <Suwak id={`${id}-n`} n="Obroty" sym="n" min={2000} max={16000} step={50} v={n} set={(x) => { setPlay(false); setN(x); }} txt={`${n}`} />
          <Suwak id={`${id}-z`} n="Liczba ostrzy" sym="z" min={2} max={6} step={1} v={z} set={setZ} txt={`${z}`} />
          <Suwak id={`${id}-f`} n="Częstotliwość własna" sym="f_r" min={600} max={1500} step={10} v={fr} set={setFr} txt={`${fr} Hz`} />
        </div>
        <dl className="mht-dl" aria-live={play ? "off" : "polite"}><div><dt>Obroty</dt><dd>{pl(obrotowa(n), 1)} Hz</dd></div><div><dt>Ostrza</dt><dd>{pl(fz, 1)} Hz</dd></div><div><dt>Najbliżej fr</dt><dd><b>{w.k}. harmoniczna, {pl(w.f, 0)} Hz</b></dd></div></dl>
        <p className="t83-dna"><b>Prędkość obrotowa do weryfikacji.</b> {poza ? `Poza zakresem wrzeciona (${NMAX} obr/min).` : blisko ? "Harmoniczna leży przy fr, więc możliwy jest rezonans wymuszony." : `Harmoniczna leży ${pl(Math.abs(w.odstep))} Hz od fr. To nie znaczy, że prędkość jest lepsza.`}</p>
        <dl className="mht-dl">{[1, 2, 3, 4].map((k) => { const x = obrotyK(fr, z, k); return <div key={k}><dt>k = {k}</dt><dd>{Math.round(x).toLocaleString("pl-PL")} obr/min{x > NMAX ? ", poza zakresem" : ""}</dd></div>; })}</dl>
        <div className="ia-akcje"><Odtworz play={play} set={(v) => { if (v) setT0(t); else setN(Math.round(n / 50) * 50); setPlay(v); }} /><Przywroc /></div>
      </div>}>
      {(c) => <g ref={ref}>
        <path d={krzywa(fr, 180, 9)} className="p-acc thick" fill="none" /><T x={Math.min(FX(fr) + 12, 296)} y={62} cls="t-sm t-acc">fr = {fr} Hz</T>
        <line x1={FX(obrotowa(n))} x2={FX(obrotowa(n))} y1={180} y2={132} className="p-cons" strokeWidth={2} />
        {harm.map((f, i) => { const on = i + 1 === w.k; return <g key={i}><line x1={FX(f)} x2={FX(f)} y1={180} y2={on ? 92 : 112} className="p-s2" strokeWidth={on ? 3.4 : 1.6} />{(on || (i < 3 && fz > 190)) && <T x={FX(f) - (on ? 15 : 5)} y={on ? 104 : 124} anchor="end" cls={`t-sm t-mono${on ? " t-b" : ""}`}>{i + 1}.</T>}</g>; })}
        <line x1={24} x2={346} y1={180} y2={180} className="ax" markerEnd={c.a("dim")} />{[0, 500, 1000, 1500].map((f) => <g key={f}><line x1={FX(f)} x2={FX(f)} y1={180} y2={184} className="ax" /><T x={FX(f)} y={196} anchor="middle" cls="t-tick">{f}</T></g>)}<T x={346} y={212} anchor="end" cls="t-ax">częstotliwość, Hz</T>
      </g>}
    </Fig>
  );
});

/* ================= mapa stabilności z modelu ================= */
const MX = (n: number) => r1(44 + ((n - 3000) / 5000) * 296), MY = (ap: number) => r1(196 - Math.min(ap, 6) * 24);
const GRAN = Array.from({ length: 251 }, (_, i) => 3000 + i * 20).map((n) => [MX(n), MY(apGraniczne(n).ap)] as [number, number]);
export const StabilityMap = zPrzykladem(function StabilityMap() {
  const id = useId(), [n0, setN] = useState(5000), [ap, setAp] = useState(2.5), [t0, setT0] = useState(0), [ref, t, play, setPlay] = useClock();
  const n = play ? Math.round((5250 + 1500 * Math.sin((t - t0) * 0.5)) / 10) * 10 : n0, g = apGraniczne(n), ok = ap < g.ap, w = najblizsza(n, Z, FR), rez = Math.abs(w.odstep) <= 30;
  return (
    <Fig id="dmp" title="Mapa stabilności: ta sama głębokość, inne obroty" h={236}
      legend={[["s2", "stabilnie w modelu"], ["acc", "granica"], ["bad", "drgania regeneracyjne"]]}
      caption={<>Schemat poglądowy z uproszczonego modelu: fr = 1000 Hz, 4 ostrza, jeden kierunek drgań, najmniejsza granica przyjęta jako 1,5 mm. Nie służy do doboru parametrów.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <div className="mht-chips" role="group" aria-label="Punkty na mapie">{([["A", 5000], ["B", 5500]] as const).map(([k, x]) => <button key={k} type="button" aria-pressed={n === x && ap === 2.5} onClick={() => { setPlay(false); setN(x); setAp(2.5); }}>Punkt {k}</button>)}</div>
        <div className="ws-rows">
          <Suwak id={`${id}-n`} n="Obroty" sym="n" min={3000} max={8000} step={50} v={n} set={(x) => { setPlay(false); setN(x); }} txt={`${n}`} />
          <Suwak id={`${id}-a`} n="Głębokość skrawania" sym="a_p" min={0.5} max={6} step={0.1} v={ap} set={setAp} txt={`${pl(ap, 1)} mm`} />
        </div>
        <div className="ws-wynik" aria-live={play ? "off" : "polite"}><b>{ok ? "poniżej granicy" : "powyżej granicy"}</b></div>
        <p className="t83-dna">{ok ? `Stabilnie względem drgań regeneracyjnych, ale tylko w tym modelu. ${rez ? `Drgania wymuszone są możliwe: ${w.k}. harmoniczna ostrzy leży przy fr.` : "Drgania wymuszone nadal mogą wystąpić."}` : "Model przewiduje drgania regeneracyjne. Pomaga mniejsza głębokość albo inne obroty."}</p>
        <div className="ia-akcje"><Odtworz play={play} set={(v) => { if (v) setT0(t); else setN(Math.round(n / 50) * 50); setPlay(v); }} /><Przywroc /></div>
      </div>}>
      {(c) => <g ref={ref}>
        <path d={`${path(GRAN)}L340 196L44 196Z`} className="p-fill-s2" opacity={0.6} /><path d={path(GRAN)} className="p-acc thick" fill="none" />
        <T x={70} y={186} cls="t-sm">stabilnie w modelu</T><T x={52} y={66} cls="t-sm">drgania regeneracyjne</T>
        {([["A", 5000], ["B", 5500]] as const).map(([k, x]) => <g key={k}><circle cx={MX(x)} cy={MY(2.5)} r={5} className="p-con" fill="none" /><T x={MX(x) + 9} y={MY(2.5) + (k === "A" ? 17 : -8)} cls="t-sm t-b">{k}</T></g>)}
        <line x1={MX(n)} x2={MX(n)} y1={196} y2={MY(ap)} className="p-cons" /><line x1={44} x2={MX(n)} y1={MY(ap)} y2={MY(ap)} className="p-cons" />
        {ok ? <circle cx={MX(n)} cy={MY(ap)} r={6} className="p-fill-s2" /> : <path d={`M${MX(n) - 5} ${MY(ap) - 5}l10 10m0 -10l-10 10`} className="crack" strokeWidth={2.4} />}
        <line x1={44} x2={350} y1={196} y2={196} className="ax" markerEnd={c.a("dim")} /><line x1={44} x2={44} y1={196} y2={40} className="ax" markerEnd={c.a("dim")} />
        {[3000, 4000, 5000, 6000, 7000, 8000].map((x) => <g key={x}><line x1={MX(x)} x2={MX(x)} y1={196} y2={200} className="ax" /><T x={MX(x)} y={212} anchor="middle" cls="t-tick">{x}</T></g>)}{[1, 2, 3, 4, 5].map((x) => <T key={x} x={38} y={MY(x) + 4} anchor="end" cls="t-tick">{x}</T>)}
        <T x={350} y={228} anchor="end" cls="t-ax">n, obr/min</T><T x={52} y={46} cls="t-ax">ap, mm</T>
      </g>}
    </Fig>
  );
});

/* ================= test młotkowy ================= */
export function TapTest() {
  const [t0, setT0] = useState(0), [bylo, setBylo] = useState(false), [ref, t, play, setPlay] = useClock();
  const s = play ? Math.min(1, (t - t0) / 3) : bylo ? 1 : 0, sx = (x: number) => r1(176 + x * 168), odp = (x: number) => (x < 0.08 ? 0 : 17 * Math.exp(-4.5 * (x - 0.08)) * Math.sin((x - 0.08) * 70));
  const wych = play && s < 1 ? odp(s) * 0.35 : 0, bije = play && s < 0.08, xs = Array.from({ length: 141 }, (_, i) => i / 140).filter((x) => x <= s);
  const box = (x: number, y: number, w: number, a: string, b?: string) => <g key={a}><rect x={x} y={y} width={w} height={36} rx={5} className="panel-bg" /><rect x={x} y={y} width={w} height={36} rx={5} className="p-con" fill="none" /><T x={x + w / 2} y={y + (b ? 15 : 22)} anchor="middle" cls="t-sm t-b">{a}</T>{b && <T x={x + w / 2} y={y + 29} anchor="middle" cls="t-sm t-mut">{b}</T>}</g>;
  return (
    <Fig id="dmt" title="Od uderzenia do mapy stabilności" h={356}
      legend={[["cons", "siła F z młotka"], ["acc", "przyspieszenie a"]]}
      caption={<>Kierunek uderzenia i kierunek pomiaru są tu takie same. Wykresy mają poglądowy kształt.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <div className="ia-akcje"><button type="button" className="ia-play" onClick={() => { setT0(t); setBylo(true); setPlay(true); }}>Uderz młotkiem</button></div>
        <p className="t83-dna">{!bylo ? "Młotek mierzy siłę, a akcelerometr przyspieszenie. Uderz i zobacz oba sygnały." : "Z ilorazu odpowiedzi i siły dla każdej częstotliwości powstaje FRF. Sama FRF nie jest jeszcze mapą."}</p>
      </div>}>
      {(c) => <g ref={ref}>
        <path d="M56 42h44v44h-44z" className="opr" /><g transform={`matrix(1 0 ${(wych / 92).toFixed(4)} 1 ${((-86 * wych) / 92).toFixed(3)} 0)`}><FrezPion x={78} yTip={178} d={20} lc={44} ch={48} /></g>
        <rect x={r1(88 + wych)} y={156} width={13} height={14} className="p-fill-acc" /><rect x={r1((bije ? 52 : 36) + wych)} y={154} width={13} height={18} rx={2} className="clamp" /><path d={`M${bije ? 58 : 42} 172v26`} className="p-con" strokeWidth={3} />
        <path d="M8 163h17" className="p-con" strokeWidth={2} markerEnd={c.a("dim")} /><T x={14} y={152} cls="t-sm t-mono t-b">F</T><path d="M106 163h20" className="p-acc thick" markerEnd={c.a("acc")} /><T x={130} y={167} cls="t-sm t-mono t-acc">a</T>
        <T x={10} y={212} cls="t-sm">młotek</T><T x={84} y={190} cls="t-sm">akcelerometr</T>
        <T x={176} y={52} cls="t-sm">siła F(t)</T><line x1={176} x2={348} y1={96} y2={96} className="ax" /><T x={176} y={120} cls="t-sm">przyspieszenie a(t)</T><line x1={176} x2={348} y1={150} y2={150} className="ax" /><T x={348} y={186} anchor="end" cls="t-ax">czas</T>
        <path d={path(xs.map((x) => [sx(x), 96 - (x < 0.1 ? 34 * Math.sin((x / 0.1) * Math.PI) ** 2 : 0)]))} className="p-cons" strokeWidth={2} fill="none" strokeDasharray="none" /><path d={path(xs.map((x) => [sx(x), 150 - odp(x)]))} className="p-acc" strokeWidth={1.8} fill="none" />
        {box(10, 228, 92, "FRF", "podatność")}{box(128, 228, 104, "parametry", "fr, k, ζ")}{["M102 246h20", "M232 246h14v26"].map((d) => <path key={d} d={d} className="p-con" markerEnd={c.a("dim")} fill="none" />)}
        {box(10, 300, 70, "model sił")}{box(88, 300, 78, "frez, z, ae")}<path d="M166 318h8" className="p-con" markerEnd={c.a("dim")} />{box(182, 278, 166, "mapa stabilności", "dla tego zestawu")}
        <T x={10} y={292} cls="t-sm t-mut">do obliczenia także:</T>
      </g>}
    </Fig>
  );
}

/* ================= ćwiczenie: dwa zapisy widma ================= */
const ZAPIS = [
  { n: 5000, piki: [[83.3, 14], [333.3, 46], [666.7, 24], [1000, 72], [1333.3, 12]] },
  { n: 5500, piki: [[91.7, 14], [366.7, 46], [733.3, 22], [1030, 76], [1100, 16], [1466.7, 8]] },
] as const;
export function SpectrumQuiz() {
  const [w, setW] = useState("");
  return (
    <Fig id="dqz" title="Ćwiczenie: znajdź pik, który nie pasuje" h={302}
      legend={[["acc", "zapis z czujnika"], ...(w ? [["s2", "harmoniczne ostrzy"] as [string, string]] : [])]}
      caption={<>Dane przykładowe: frez z 4 ostrzami, ta sama głębokość, częstotliwość własna układu 1000 Hz.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <p className="mz-q">W której próbie jest duży pik poza harmonicznymi przejścia ostrzy? Częstotliwość przejścia ostrzy to n · z / 60.</p>
        <Przyciski label="Odpowiedź" radio v={w} set={setW} items={[["a", "5000 obr/min"], ["b", "5500 obr/min"], ["o", "W obu"]]} />
        <p className="t83-dna" aria-live="polite">{w === "" ? "Policz częstotliwość przejścia ostrzy dla obu prób i porównaj ją z pikami." : <><b>{w === "b" ? "Tak." : "Nie, to próba 5500 obr/min."}</b> Harmoniczne leżą tam przy 367, 733 i 1100 Hz, a największy pik przy 1030 Hz. To poszlaka drgań samowzbudnych. Przy 5000 obr/min pik 1000 Hz to trzecia harmoniczna, więc wskazuje raczej na rezonans wymuszony.</>}</p>
        {w && <p className="t83-dna">Przed decyzją sprawdź rzeczywiste obroty wrzeciona i powtórz zapis. Pojedynczy pik nie rozstrzyga.</p>}
      </div>}>
      {(c) => <g>{ZAPIS.map((q, i) => { const y = 144 + i * 120, f = ostrzy(q.n, Z); return <g key={q.n}>
        <T x={24} y={y - 92} cls="t-sm t-b">{q.n} obr/min</T>
        {w && [1, 2, 3, 4].map((k) => k * f <= FMAX && <g key={k}><line x1={FX(k * f)} x2={FX(k * f)} y1={y} y2={y - 84} className="p-s2" strokeWidth={1} strokeDasharray="4 3" /><T x={FX(k * f) + (i && k === 3 ? 5 : -4)} y={y - 76} anchor={i && k === 3 ? "start" : "end"} cls="t-sm t-mono">{k}.</T></g>)}
        {q.piki.map(([p, h]) => <path key={p} d={`M${FX(p) - 4} ${y}L${FX(p)} ${y - h}L${FX(p) + 4} ${y}Z`} className={w && p === 1030 ? "dr-pik is-zly" : "dr-pik"} />)}
        <T x={FX(i ? 1030 : 1000) - 8} y={y - 60} anchor="end" cls="t-sm t-mono">{i ? 1030 : 1000}</T>
        <line x1={24} x2={346} y1={y} y2={y} className="ax" markerEnd={c.a("dim")} />{[0, 500, 1000, 1500].map((x) => <T key={x} x={FX(x)} y={y + 14} anchor="middle" cls="t-tick">{x}</T>)}
      </g>; })}<T x={346} y={296} anchor="end" cls="t-ax">częstotliwość, Hz</T></g>}
    </Fig>
  );
}
