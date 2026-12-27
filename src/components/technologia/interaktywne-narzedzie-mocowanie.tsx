"use client";

import { useId, useState, type ReactNode } from "react";
import { Dim, Fig, T } from "@/components/fig";
import { Tarcza } from "@/components/czujnik/Tarcza";
import { liczba } from "@/lib/ugiecie";
import { BICIE_TRZPIEN, liniaUgiecia, tir, promienieOstrzy, stosunekUgiec, zmianaSrednicy, ZBIEZNOSCI, ZBIEZNOSC_HSK, ZESPOL } from "@/lib/mocowanie";
import { Odtworz, Przyciski, Przywroc, Suwak, useClock, zPrzykladem } from "@/components/sterowanie";
import { Pytanie } from "./interaktywne-przedmiot";

/*
  Dział Mocowanie, mocowanie narzędzia (raport 01–09, paczka E4c1, karty 08.05 i 08.08).
  Wspólny zespół: wrzeciono 7:24 wielkości 40 → oprawka → frez ⌀10 z czterema ostrzami, trzpień kontrolny ⌀12.
  Przekroje złączy schematyczne: zbieżności w skali, pozostałe proporcje poglądowe (bez wymiarów z norm).
*/

type Pt = [number, number];
const P = (pts: Pt[], z = true) => pts.map(([x, y], i) => `${i ? "L" : "M"} ${x.toFixed(1)} ${y.toFixed(1)}`).join(" ") + (z ? " Z" : "");
const R = (x: number, y: number, w: number, h: number) => P([[x, y], [x + w, y], [x + w, y + h], [x, y + h]]);
const r1 = (x: number) => Math.round(x * 10) / 10;
const zn3 = (v: number) => (v >= 0 ? "+" : "−") + Math.abs(v).toFixed(3).replace(".", ",");
const pl = (x: number, d = 0) => x.toFixed(d).replace(".", ",");

/* ================= 08.05: złącza wrzeciona — centrowanie, zacisk, przenoszenie momentu ================= */
type Zl = "sk" | "bp" | "hsk" | "capto";
type Fn = "centr" | "zacisk" | "moment";
const ZLACZA: [Zl, string][] = [["sk", "7:24"], ["bp", "BIG-PLUS"], ["hsk", "HSK-A"], ["capto", "Capto"]];
const FUNKCJE_Z: [Fn, string][] = [["centr", "Centrowanie"], ["zacisk", "Zacisk"], ["moment", "Przenoszenie momentu"]];
const OPIS: Record<Zl, Record<Fn, string>> = {
  sk: {
    centr: "Oprawkę centruje sam stożek 7:24. Między czołem wrzeciona a kołnierzem zostaje szczelina.",
    zacisk: "Mechanizm zaciskowy wrzeciona chwyta trzpień zaciągowy i wciąga oprawkę do gniazda.",
    moment: "Moment przenoszą zabieraki wrzeciona wchodzące w rowki kołnierza.",
  },
  bp: {
    centr: "Para BIG-PLUS: stożek i czoło kołnierza przylegają jednocześnie. Standardowa oprawka we wrzecionie BIG-PLUS albo oprawka BIG-PLUS we wrzecionie standardowym pracują bez podwójnego styku.",
    zacisk: "Zacisk jak w stożku 7:24: trzpień zaciągowy wciągany przez mechanizm wrzeciona.",
    moment: "Moment przenoszą zabieraki, jak w standardowym stożku 7:24.",
  },
  hsk: {
    centr: "Krótki stożek wydrążony 1:9,98 i czoło kołnierza przylegają jednocześnie.",
    zacisk: "Segmenty mechanizmu zaciskają oprawkę od wewnątrz, na powierzchni w wydrążeniu chwytu. Szczegóły zależą od wykonania.",
    moment: "W formie A moment przenoszą zabieraki w rowkach na końcu chwytu i tarcie. Forma E (DIN 69893-5) nie ma rowków zabieraków.",
  },
  capto: {
    centr: "Stożek wielokątny 1:20 i czoło kołnierza przylegają jednocześnie.",
    zacisk: "Oprawkę zaciskają segmenty w wydrążeniu albo śruba centralna, zależnie od wykonania.",
    moment: "Moment przenosi kształt wielokąta o wypukłych bokach, bez zabieraków.",
  },
};

export function Zlacza() {
  const [z, setZ] = useState<Zl>("sk");
  const [f, setF] = useState<Fn>("centr");
  const on = (k: Fn, ...zs: Zl[]) => f === k && (zs.length === 0 || zs.includes(z));
  const hi = (a: boolean) => (a ? "mz-on" : "cutter");
  const s = 1.25, cx = 104, face = 132; // przekrój osiowy: 1 mm = 1,25 jedn.
  const sk = z === "sk" || z === "bp";
  // chwyt: 7:24 wielkości 40 (średnica na czole 44,45, długość 68,4 — zbieżność w skali); HSK/Capto: krótki chwyt 32 mm, zbieżność 1:9,98 / 1:20
  const L = sk ? 68.4 : 32, r0 = sk ? 22.2 : 24, dr = sk ? zmianaSrednicy(L, 7, 24) / 2 : z === "hsk" ? zmianaSrednicy(L, 1, ZBIEZNOSC_HSK) / 2 : zmianaSrednicy(L, 1, 20) / 2;
  const yTop = face - L * s, xr = (r: number) => r * s;
  const szczel = z === "sk" ? 3 : 0; // szczelina rysowana powiększona
  const fl = face + szczel * s;
  const gniazdo = (k: 1 | -1): Pt[] => [[cx + k * 62, 14], [cx + k * 62, face], [cx + k * xr(r0), face], [cx + k * xr(r0 - dr), yTop], [cx + k * 9, yTop], [cx + k * 9, 14]];
  const chwyt: Pt[] = [[cx - xr(r0), fl], [cx - xr(r0 - dr), yTop + szczel * s], [cx + xr(r0 - dr), yTop + szczel * s], [cx + xr(r0), fl]];
  const yT = yTop + szczel * s;
  return (
    <Fig id="tzl-wrzeciono" title="Złącze oprawki z wrzecionem: co centruje, co zaciska, co przenosi moment" h={232}
      legend={[["acc", "wybrana funkcja"], ["stock", "wrzeciono"]]}
      caption={<>Przekrój osiowy i przekrój chwytu. Zbieżności stożków narysowano w skali, pozostałe proporcje i szczelinę przy kołnierzu powiększono. Wymiary z norm i katalogów producenta.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <Przyciski label="Złącze" radio v={z} set={(v) => setZ(v as Zl)} items={ZLACZA} />
        <Przyciski label="Funkcja" radio v={f} set={(v) => setF(v as Fn)} items={FUNKCJE_Z} />
        <p className="t83-dna" aria-live="polite">{OPIS[z][f]}</p>
        {z === "bp" && <Pytanie q="Po czym poznasz podwójny styk?" odp={["Po oznaczeniu wielkości", "Po styku stożka i czoła w zgodnej parze"]} dobra={1}
          wyj={(i) => i === 1 ? <>Podwójny styk wymaga przylegania obu powierzchni naraz. Daje go para BIG-PLUS: oprawka i wrzeciono w tym wykonaniu. Zgodność sprawdzasz w dokumentacji, nie próbą w obrabiarce.</> : <>Oznaczenie wielkości (np. 40) nie mówi, czy para daje styk stożka i czoła. Liczy się wykonanie oprawki i wrzeciona.</>} />}
      </div>}>
      {(c) => (
        <g>
          {/* wrzeciono */}
          {([1, -1] as const).map((k) => <path key={k} d={P(gniazdo(k))} fill={c.hatch} className="p-con" />)}
          {/* chwyt oprawki */}
          <path d={P(chwyt)} className={on("centr") ? "mz-on" : "cutter"} />
          {z === "hsk" && <path d={P([[cx - xr(r0 - 6), fl], [cx - xr(r0 - dr - 6), yT], [cx + xr(r0 - dr - 6), yT], [cx + xr(r0 - 6), fl]])} className="p-fill-bad" opacity={0.25} />}
          {/* kołnierz i korpus oprawki */}
          <path d={R(cx - xr(32), fl, xr(64), 18)} className={on("centr", "bp", "hsk", "capto") ? "mz-on" : "cutter"} />
          <path d={R(cx - xr(18), fl + 18, xr(36), 48)} className="cutter" />
          {/* styk czoła: linia przy kołnierzu */}
          {!sk || z === "bp" ? <line x1={cx - xr(32)} x2={cx + xr(32)} y1={face} y2={face} className="p-acc thick" /> : <T x={cx + xr(32) + 6} y={face + 6} cls="t-sm t-b">szczelina</T>}
          {/* zacisk */}
          {sk && <path d={P([[cx - 5, yT], [cx - 5, yT - 10], [cx - 8, yT - 13], [cx - 8, yT - 22], [cx + 8, yT - 22], [cx + 8, yT - 13], [cx + 5, yT - 10], [cx + 5, yT]])} className={hi(on("zacisk"))} />}
          {sk && [-1, 1].map((k) => <path key={k} d={P([[cx + k * 9, yT - 30], [cx + k * 14, yT - 30], [cx + k * 14, yT - 6], [cx + k * 9, yT - 12]])} className={hi(on("zacisk"))} />)}
          {!sk && [-1, 1].map((k) => <path key={k} d={P([[cx + k * xr(r0 - dr - 7), yT + 8], [cx + k * xr(r0 - dr - 12), yT + 8], [cx + k * xr(r0 - dr - 12), yT + 22], [cx + k * xr(r0 - dr - 7), yT + 26]])} className={hi(on("zacisk"))} />)}
          {/* zabieraki */}
          {(sk || z === "hsk") && [-1, 1].map((k) => sk
            ? <path key={k} d={R(cx + k * xr(28) - 5, face - 6, 10, 14)} className={hi(on("moment"))} />
            : <path key={k} d={R(cx + k * xr(r0 - dr) - (k > 0 ? 7 : 0), yT - 2, 7, 10)} className={hi(on("moment"))} />)}
          <line x1={cx} x2={cx} y1={8} y2={face + 70} className="axis-c" />
          <T x={cx - 64} y={face - 4} anchor="end" cls="t-sm t-mut">czoło</T>
          <T x={cx} y={face + 84} anchor="middle" cls="t-sm t-mut">{sk ? "stożek 7:24" : z === "hsk" ? "stożek wydrążony 1:9,98" : "stożek wielokątny 1:20"}</T>
          {/* przekrój chwytu */}
          <line x1={222} y1={8} x2={222} y2={226} className="p-cons" />
          <T x={290} y={22} anchor="middle" cls="t-b">Przekrój chwytu</T>
          <Przekroj z={z} f={f} cx={290} cy={118} />
        </g>
      )}
    </Fig>
  );
}

function Przekroj({ z, f, cx, cy }: { z: Zl; f: Fn; cx: number; cy: number }) {
  const r = 42;
  const ksztalt = z === "capto"
    ? (() => { const pts: string[] = []; for (let i = 0; i <= 90; i++) { const a = (i / 90) * 2 * Math.PI, rr = r * (1 + 0.07 * Math.cos(3 * a)) / 1.07; pts.push(`${i ? "L" : "M"} ${r1(cx + rr * Math.sin(a))} ${r1(cy - rr * Math.cos(a))}`); } return pts.join(" ") + " Z"; })()
    : `M ${cx - r} ${cy} a ${r} ${r} 0 1 0 ${2 * r} 0 a ${r} ${r} 0 1 0 ${-2 * r} 0`;
  const obwod = (f === "centr") || (f === "moment" && z === "capto");
  return (
    <g>
      <path d={ksztalt} className={obwod ? "mz-on" : "cutter"} />
      {z === "hsk" && <circle cx={cx} cy={cy} r={r - 9} className="p-fill-bad" opacity={0.35} />}
      {z === "capto" && <circle cx={cx} cy={cy} r={12} className="p-con" fill="none" />}
      {(z === "sk" || z === "bp") && <circle cx={cx} cy={cy} r={7} className={f === "zacisk" ? "mz-on" : "p-con"} fill="none" />}
      {z === "hsk" && [-1, 1].map((k) => <path key={k} d={R(cx + k * (r - 4) - 5, cy - 6, 10, 12)} className={f === "moment" ? "mz-on" : "holder"} />)}
      {z === "hsk" && [0, 90, 180, 270].map((a) => <circle key={a} cx={r1(cx + (r - 15) * Math.cos((a * Math.PI) / 180))} cy={r1(cy + (r - 15) * Math.sin((a * Math.PI) / 180))} r={4} className={f === "zacisk" ? "mz-on" : "holder"} />)}
      <T x={cx} y={cy + r + 20} anchor="middle" cls="t-sm t-mut">{z === "hsk" ? "wydrążenie (puste)" : z === "capto" ? "wielokąt o wypukłych" : "przekrój kołowy"}</T>
      {z === "capto" && <T x={cx} y={cy + r + 34} anchor="middle" cls="t-sm t-mut">bokach</T>}
    </g>
  );
}

/* ================= 08.05: odczyt zbieżności 7:24 ================= */
export const Zbieznosc = zPrzykladem(function Zbieznosc() {
  const id = useId();
  const [L, setL] = useState(24);
  const s = 2.6, x0 = 40, y0 = 104, D0 = 44.45; // stożek 7:24 wielkości 40: średnica na czole 44,45 mm (przyjęte)
  const dd = zmianaSrednicy(L, 7, 24);
  const X = (l: number) => r1(x0 + l * s), Ry = (l: number) => r1(((D0 - zmianaSrednicy(l, 7, 24)) / 2) * s * 0.9);
  return (
    <Fig id="tzb" title="Co znaczy 7:24?" h={196}
      legend={[["acc", "zmiana średnicy na długości L"], "dim"]}
      caption={<>Stożek kołowy: C = (D − d)/L. Zbieżność 7:24 to zmiana średnicy o 7 mm na 24 mm długości. Średnica 44,45 mm na czole przyjęta do rysunku.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <div className="ws-rows"><Suwak id={`${id}-L`} n="Długość stożka" sym="L" min={4} max={60} step={1} v={L} set={setL} txt={`${L} mm`} /></div>
        <div className="ia-akcje"><Przywroc /></div>
        <dl className="mht-dl" aria-live="polite">
          {ZBIEZNOSCI.map(([n, a, b]) => <div key={n}><dt>{n}</dt><dd>{n === "7:24" ? <b>D − d = {pl(zmianaSrednicy(L, a, b), 2)} mm</b> : `D − d = ${pl(zmianaSrednicy(L, a, b), 2)} mm`}</dd></div>)}
        </dl>
        <Pytanie q="Co oznacza zapis 7:24?" odp={["Kąt 7°", "Promień zmienia się o 7 mm na 24 mm", "Średnica zmienia się o 7 mm na 24 mm"]} dobra={2}
          wyj={() => <>To stosunek zmiany średnicy do długości. Na 24 mm średnica maleje o 7 mm, a promień o 3,5 mm. To nie jest kąt 7°.</>} />
      </div>}>
      {(c) => (
        <g>
          <path d={P([[X(0), y0 - Ry(0)], [X(68.4), y0 - Ry(68.4)], [X(68.4), y0 + Ry(68.4)], [X(0), y0 + Ry(0)]])} className="p-con walek-kon" />
          <line x1={X(0) - 10} x2={X(68.4) + 14} y1={y0} y2={y0} className="axis-c" />
          <line x1={X(0)} x2={X(0)} y1={y0 - Ry(0) - 6} y2={y0 + Ry(0) + 6} className="p-acc thick" />
          <line x1={X(L)} x2={X(L)} y1={y0 - Ry(L) - 6} y2={y0 + Ry(L) + 6} className="p-acc thick" />
          <T x={X(0) - 4} y={y0 - Ry(0) - 10} anchor="middle" cls="t-sm">D</T>
          <T x={X(L)} y={y0 - Ry(L) - 10} anchor="middle" cls="t-sm">d</T>
          <line x1={X(0)} x2={X(0)} y1={y0 + Ry(0) + 8} y2={y0 + Ry(0) + 26} className="p-ext" /><line x1={X(L)} x2={X(L)} y1={y0 + Ry(L) + 8} y2={y0 + Ry(0) + 26} className="p-ext" />
          <Dim c={c} x1={X(0)} y1={y0 + Ry(0) + 22} x2={X(L)} y2={y0 + Ry(0) + 22} label={`L ${L}`} />
          <T x={X(68.4) + 4} y={y0 - Ry(68.4) - 8} cls="t-sm t-acc">D − d = {pl(dd, 2)}</T>
        </g>
      )}
    </Fig>
  );
});

/* ================= 08.08: trzpień kontrolny i frez czteroostrzowy w obrocie ================= */
type TrybB = "trzpien" | "frez";
export const BicieOstrzy = zPrzykladem(function BicieOstrzy() {
  const id = useId();
  const [tryb, setTryb] = useState<TrybB>("trzpien");
  const [zero, setZero] = useState(false);
  const [deg, setDeg] = useState(0);
  const [phi0, setPhi0] = useState(0);
  const [zrobione, setZrobione] = useState(0);
  const [t0, setT0] = useState(0);
  const [ref, t, play, setPlay] = useClock();
  const e = zero ? 0 : BICIE_TRZPIEN.e;
  const bieg = play ? (t - t0) * 90 : 0;
  const th = play ? bieg % 360 : deg;
  const obrot = Math.max(zrobione, play ? bieg : deg);
  const w = (a: number) => BICIE_TRZPIEN.w0 + e * Math.cos((a * Math.PI) / 180);
  const wsk: number[] = []; for (let a = 0; a <= Math.min(360, obrot) + 1e-9; a += 2) wsk.push(w(a));
  const pelny = obrot >= 360;
  const prom = promienieOstrzy(ZESPOL.frez.D / 2, e, ZESPOL.frez.z, phi0);
  const cx = 112, cy = 112, POW = 2400; // przesunięcie osi rysowane 2400 × większe
  const ePx = e * POW, Rpx = 58;
  const a = (th * Math.PI) / 180, ox = r1(cx + ePx * Math.cos(a)), oy = r1(cy - ePx * Math.sin(a));
  const ostrze = (k: number): Pt => { const b = ((phi0 + k * 90) * Math.PI) / 180 + a; return [r1(ox + Rpx * Math.cos(b)), r1(oy - Rpx * Math.sin(b))]; };
  const tor0 = Math.hypot(...([ostrze(0)[0] - cx, ostrze(0)[1] - cy] as [number, number]));
  const zatrzymaj = (v: boolean) => { if (v) setT0(t - deg / 90); else { setDeg(Math.round(th)); setZrobione(Math.max(zrobione, bieg)); } setPlay(v); };
  const um = (v: number) => `${v >= 0 ? "+" : "−"}${pl(Math.abs(v * 1000), 1)} µm`;
  return (
    <Fig id="tbo" title="Bicie: trzpień kontrolny i ostrza freza" h={232}
      legend={[["acc", "oś freza i tor wyróżnionego ostrza"], ["cons", "oś wrzeciona"], "stock"]}
      caption={<>Widok od czoła. Mimośród e to odległość między osiami w przekroju; na rysunku powiększony {POW} ×. Model: przekrój idealnie kołowy, osie równoległe, jedynym źródłem zmian jest mimośród.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <Przyciski label="Widok" radio v={tryb} set={(v) => setTryb(v as TrybB)} items={[["trzpien", `Trzpień kontrolny ⌀${ZESPOL.trzpien}`], ["frez", `Frez ⌀${ZESPOL.frez.D}, ${ZESPOL.frez.z} ostrza`]]} />
        <div className="ws-rows">
          <Suwak id={`${id}-th`} n="Kąt obrotu wrzeciona" sym="θ" min={0} max={360} step={5} v={Math.round(th)} set={(v) => { setPlay(false); setDeg(v); setZrobione(Math.max(zrobione, v)); }} txt={`${Math.round(th)}°`} />
          {tryb === "frez" && <Suwak id={`${id}-p`} n="Ustawienie ostrzy względem mimośrodu" sym="φ_0" min={0} max={45} step={5} v={phi0} set={setPhi0} txt={`${phi0}°`} />}
        </div>
        {tryb === "trzpien" ? (
          <dl className="mht-dl" aria-live={play ? "off" : "polite"}>
            <div><dt>Wskazanie</dt><dd>{zn3(w(th))} mm</dd></div>
            <div><dt>TIR</dt><dd>{pelny ? <b>{pl(tir(wsk), 3)} mm = {Math.round(tir(wsk) * 1000)} µm</b> : "obróć trzpień o pełny obrót"}</dd></div>
            <div><dt>e w modelu</dt><dd>{pl(e * 1000, 0)} µm{pelny && e > 0 ? " = TIR / 2" : ""}</dd></div>
          </dl>
        ) : (
          <dl className="mht-dl" aria-live="polite">
            {prom.map((v, k) => <div key={k}><dt>Ostrze {k + 1}</dt><dd>{k === 0 ? <b>{um(v)}</b> : um(v)}</dd></div>)}
          </dl>
        )}
        <p className="t83-dna">{tryb === "trzpien" ? "Zero czujnika jest umowne, więc sam największy odczyt nie wystarcza. Liczy się różnica wskazań w pełnym obrocie." : "Ostrza dalej od osi usuwają więcej materiału. O podziale obciążenia decydują też posuw na ostrze i warunki zazębienia. Przy innym położeniu ostrzy skrajne promienie nie osiągają ±e."}</p>
        <div className="ia-akcje"><Odtworz play={play} set={zatrzymaj} /><button type="button" className="ia-play" aria-pressed={zero} onClick={() => setZero(!zero)}>{zero ? "Przywróć e" : "Ustaw e = 0"}</button><Przywroc /></div>
      </div>}>
      {(c) => (
        <g ref={ref}>
          <line x1={cx - 76} x2={cx + 76} y1={cy} y2={cy} className="axis-c" /><line x1={cx} x2={cx} y1={cy - 76} y2={cy + 76} className="axis-c" />
          {tryb === "trzpien" ? <>
            <circle cx={ox} cy={oy} r={Rpx} fill={c.hatch} className="p-con" />
            <line x1={ox + Rpx} y1={cy} x2={ox + Rpx + 30} y2={cy - 18} className="p-con" />
            <circle cx={ox + Rpx} cy={cy} r={2.2} className="cz-os" />
            <Tarcza cx={302} cy={86} r={44} v={w(th)} />
          </> : <>
            <circle cx={cx} cy={cy} r={r1(tor0)} className="p-acc" fill="none" strokeDasharray="4 3" />
            <circle cx={ox} cy={oy} r={Rpx} className="p-cons" fill="none" />
            {[0, 1, 2, 3].map((k) => { const [x, y] = ostrze(k); return <g key={k}><line x1={ox} y1={oy} x2={x} y2={y} className="p-con" /><circle cx={x} cy={y} r={k === 0 ? 5 : 3.5} className={k === 0 ? "mz-on" : "pt"} /></g>; })}
            <T x={354} y={60} anchor="end" cls="t-sm">ślad ostrza 1:</T>
            <T x={354} y={76} anchor="end" cls="t-sm t-acc">okrąg wokół osi wrzeciona</T>
          </>}
          <circle cx={ox} cy={oy} r={3} className="p-fill-acc" />
          <circle cx={cx} cy={cy} r={2} className="cz-os" />
          {e > 0 && <T x={cx + 4} y={cy + 92} anchor="middle" cls="t-sm t-mut">e = {pl(e * 1000, 0)} µm</T>}
        </g>
      )}
    </Fig>
  );
});

/* ================= 08.08: linia ugięcia i porównanie dwóch wariantów ================= */
const PRZYKLADY: [string, [number, number, number, number]][] = [
  ["⌀10, L 30 → 40", [30, 10, 40, 10]], ["⌀10 L 30 → ⌀12 L 40", [30, 10, 40, 12]], ["⌀10 → ⌀12 przy L 40", [40, 10, 40, 12]],
];
export const UgiecieWarianty = zPrzykladem(function UgiecieWarianty() {
  const id = useId();
  const [v, setV] = useState<[number, number, number, number]>([30, 10, 40, 12]);
  const [L1, D1, L2, D2] = v;
  const k = stosunekUgiec(L1, D1, L2, D2);
  const proc = (k - 1) * 100;
  const set = (i: number) => (x: number) => setV((o) => o.map((y, j) => (j === i ? x : y)) as [number, number, number, number]);
  // rysunek: wariant 2, ugięcie końca rysowane 18 jedn. dla wariantu 1 (skala ograniczona)
  const hx = 34, hy = 70, s = 3, amp = Math.min(46, 18 * k);
  const linia = (L: number, D: number, a: number, cls: string, key: string): ReactNode => {
    const pts: Pt[] = []; for (let x = 0; x <= L + 1e-9; x += 1) pts.push([r1(hx + x * s), r1(hy + liniaUgiecia(x, L) * a)]);
    const r = (D / 2) * s * 0.9;
    const top = pts.map(([x, y]) => [x, y - r] as Pt), bot = [...pts].reverse().map(([x, y]) => [x, y + r] as Pt);
    return <path key={key} d={P([...top, ...bot])} className={cls} />;
  };
  const tipY = r1(hy + amp), tipX = r1(hx + L2 * s);
  return (
    <Fig id="tug" title="Ugięcie freza: dwa warianty zamocowania" h={196}
      legend={[["acc", "wariant 2 pod siłą F⊥"], ["cons", "wariant 1 (odniesienie)"], "dim"]}
      caption={<>Pręt utwierdzony w oprawce, siła poprzeczna F⊥ na końcu: y(x) = F⊥·x²(3L − x)/(6EI). Ta sama siła i ten sam materiał w obu wariantach; ugięcie powiększone i ograniczone na rysunku.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <Przyciski label="Przykład" v={PRZYKLADY.find(([, p]) => p.every((x, i) => x === v[i]))?.[0] ?? ""} set={(n) => setV(PRZYKLADY.find(([m]) => m === n)![1])} items={PRZYKLADY.map(([n]) => [n, n])} />
        <div className="ws-rows">
          <Suwak id={`${id}-l1`} n="Wysięg, wariant 1" sym="L_1" min={10} max={150} step={5} v={L1} set={set(0)} txt={`${L1} mm`} />
          <Suwak id={`${id}-d1`} n="Średnica, wariant 1" sym="D_1" min={2} max={32} step={1} v={D1} set={set(1)} txt={`${D1} mm`} />
          <Suwak id={`${id}-l2`} n="Wysięg, wariant 2" sym="L_2" min={10} max={150} step={5} v={L2} set={set(2)} txt={`${L2} mm`} />
          <Suwak id={`${id}-d2`} n="Średnica, wariant 2" sym="D_2" min={2} max={32} step={1} v={D2} set={set(3)} txt={`${D2} mm`} />
        </div>
        <div className="ia-akcje"><Przywroc /></div>
        <dl className="mht-dl" aria-live="polite">
          <div><dt>y₂ / y₁</dt><dd><b>{liczba(k)}×</b></dd></div>
          <div><dt>Zmiana</dt><dd>{Math.abs(proc) < 0.05 ? "0%" : `${proc > 0 ? "wzrost o " : "spadek o "}${liczba(Math.abs(proc))}%`} względem wariantu 1</dd></div>
        </dl>
        <p className="t83-dna">{k < 1e-3 || k > 1e3 ? "Skrajne proporcje: model prostego pręta przestaje opisywać rzeczywiste narzędzie i mocowanie." : "Model porównuje warianty. Nie przewiduje chropowatości, wymiaru ani stabilności dynamicznej."} Pełny rachunek z siłą i materiałem: <a href="/kalkulator/ugiecie">kalkulator ugięcia</a>.</p>
      </div>}>
      {(c) => (
        <g>
          <path d={R(4, hy - 34, hx - 4, 68)} className="holder" />
          <line x1={hx} x2={350} y1={hy} y2={hy} className="axis-c" />
          {linia(L1, D1, 18, "p-cons", "w1")}
          {linia(L2, D2, amp, "cutter", "w2")}
          <path d={(() => { const pts: Pt[] = []; for (let x = 0; x <= L2; x += 1) pts.push([r1(hx + x * s), r1(hy + liniaUgiecia(x, L2) * amp)]); return P(pts, false); })()} className="p-acc thick" fill="none" />
          <line x1={tipX - 4} y1={r1(tipY - (D2 / 2) * s * 0.9 - 30)} x2={tipX - 4} y2={r1(tipY - (D2 / 2) * s * 0.9 - 3)} className="p-acc" markerEnd={c.a("acc")} />
          <T x={Math.min(340, tipX + 2)} y={Math.max(12, r1(tipY - (D2 / 2) * s * 0.9 - 20))} cls="t-sm t-b">F⊥</T>
          <line x1={hx} x2={hx} y1={hy + 40} y2={hy + 104} className="p-ext" /><line x1={tipX} x2={tipX} y1={tipY + 20} y2={hy + 104} className="p-ext" />
          <Dim c={c} x1={hx} y1={hy + 98} x2={tipX} y2={hy + 98} label={`L₂ ${L2}`} />
        </g>
      )}
    </Fig>
  );
});
