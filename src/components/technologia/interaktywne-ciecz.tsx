"use client";

import { useId, useState } from "react";
import Link from "next/link";
import PasekRysunku from "@/components/PasekRysunku";
import { Fig, T } from "@/components/fig";
import { temperaturaZeba } from "@/lib/cieplo";
import { dolewka, GLEB_ZEWN, OBJAWY, poDolaniu, poStratach, zOdczytu } from "@/lib/ciecz";
import { Odtworz, Przyciski, Przywroc, Suwak, useClock, zPrzykladem } from "@/components/sterowanie";
import { zOpisami } from "@/lib/opisy";

/* Chłodzenie i kontrola cieczy (raport 01–09, 07.L06A, 07.L06B). Rachunki: lib/ciecz.ts; model 3D toczenia: components/ciecz. */
const r1 = (x: number) => Math.round(x * 10) / 10;
const pl = (x: number, d = 1) => x.toFixed(d).replace(".", ",").replace("-", "−");

/* ================= frezowanie: cztery sposoby ================= */
const FR: Record<string, { n: string; cel: string; kiedy: string; uw: string }> = {
  sucho: { n: "na sucho", cel: "Mniejsze skoki temperatury ostrza.", kiedy: "Frezowanie zgrubne stali płytkami z węglika.", uw: "Wióry usuwa się powietrzem albo strategią obróbki. Ponowne skrawanie wiórów uszkadza ostrze." },
  zalew: { n: "zalewanie", cel: "Spłukiwanie wiórów i smarowanie.", kiedy: "Aluminium, wykańczanie stali nierdzewnej.", uw: "Strumień ma być obfity i ciągły. Przerywany nasila skoki temperatury." },
  wewn: { n: "przez narzędzie", cel: "Ciecz dociera do ostrzy i wypycha wióry z kieszeni.", kiedy: "Głębokie kieszenie i rowki, do których strumień z zewnątrz słabo dociera.", uw: "Nie jest najlepsze w każdej operacji. Wymaga kanałów w maszynie i frezie, filtracji i właściwego ciśnienia." },
  mql: { n: "mgła olejowa, MQL", cel: "Smarowanie małą ilością oleju.", kiedy: "Gdy liczy się tarcie i powierzchnia, a nie odbiór ciepła.", uw: "Prawie nie chłodzi i nie spłukuje wiórów. Mgła wymaga odciągu." },
};
/** Temperatura względna ostrza: na sucho i w MQL stygnie w powietrzu, w cieczy szybciej (przyjęte do schematu, nie pomiar). */
const tempF = (t: number, m: string) => { const To = 50, u = (((t % To) + To) % To) / To, s = temperaturaZeba(t + 1200, 1200, 90); return u < 0.25 ? 0.3 + 0.7 * s : m === "sucho" || m === "mql" ? 0.3 + 0.7 * s : (0.3 + 0.7 * s) * Math.max(0.18, Math.exp(-(u - 0.25) * 9)); };
export function MillCooling() {
  const [m, setM] = useState("sucho"), [ref, t, play, setPlay] = useClock(), k = FR[m], ms = (t * 1000) / 60, kat = (ms / 50) * 360, cx = 112, cy = 108, R = 46;
  const zeby = [0, 1, 2, 3].map((i) => ((kat + i * 90) % 360) * (Math.PI / 180)), X = (x: number) => r1(40 + x * 2), Y = (v: number) => r1(290 - v * 62), faza = ms % 150;
  const kr = (n: number, f: (i: number, u: number) => [number, number], r: number, cls: string) => Array.from({ length: n }, (_, i) => { const u = (t * 0.8 + i / n) % 1, [x, y] = f(i, u); return <circle key={i} cx={r1(x)} cy={r1(y)} r={r} className={cls} />; });
  return (
    <Fig id="cmf" title="Frezowanie: cztery sposoby" h={322}
      legend={[["arc", "ciecz"], ["acc", "temperatura jednego ostrza"], "stock"]}
      caption={<>Schemat według Sandvik Coromant: ostrze nagrzewa się w materiale i stygnie poza nim, a ciecz pogłębia te skoki. Wykres nie podaje stopni.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <Przyciski radio label="Sposób chłodzenia" v={m} set={setM} items={Object.entries(FR).map(([a, b]) => [a, b.n])} />
        <dl className="mht-dl" aria-live="polite"><div><dt>Po co</dt><dd>{k.cel}</dd></div><div><dt>Przykład użycia</dt><dd>{k.kiedy}</dd></div><div><dt>Ograniczenie</dt><dd>{k.uw}</dd></div></dl>
        <div className="ia-akcje"><Odtworz play={play} set={setPlay} /></div>
      </div>}>
      {(c) => (
        <g ref={ref}>
          <path d={`M14 ${cy}H${cx - R}A${R} ${R} 0 0 0 ${cx} ${cy + R}H346V196H14Z`} fill={c.hatch} className="p-con" />
          <circle cx={cx} cy={cy} r={R - 7} className="cutter" />
          {zeby.map((a, i) => { const p = (r: number, d: number) => `${r1(cx + r * Math.cos(a + d))} ${r1(cy + r * Math.sin(a + d))}`; return <path key={i} d={`M${p(R - 12, -0.3)}L${p(R, 0)}L${p(R - 9, 0.12)}Z`} className={i === 0 ? "p-fill-acc" : "ins"} />; })}
          {m === "wewn" && <><circle cx={cx} cy={cy} r={6} className="jet-f" />{zeby.map((a, i) => <g key={i}>{kr(5, (j, u) => [cx + (8 + 52 * u) * Math.cos(a - 0.3), cy + (8 + 52 * u) * Math.sin(a - 0.3)], 2, "cie-k")}</g>)}</>}
          {m === "zalew" && <>{[[258, 40], [24, 44]].map(([x, y], i) => <path key={i} d={i ? `M${x - 8} ${y - 12}l14 -6 12 22 -14 6z` : `M${x + 8} ${y - 12}l-14 -6 -12 22 14 6z`} className="ins-pin" />)}{kr(34, (j, u) => { const l = j % 2; return l ? [36 + u * 62 + (j % 5) * 2, 52 + u * 80 + (j % 3) * 3] : [248 - u * 120 - (j % 5) * 2, 52 + u * 92 + (j % 3) * 3]; }, 2.6, "cie-k")}</>}
          {m === "mql" && <><path d="M266 28l-14 -6 -12 22 14 6z" className="ins-pin" />{kr(26, (j, u) => [248 - u * 104 + ((j * 13) % 22) * u, 52 + u * 84 + ((j * 7) % 20) * u], 1.1, "cie-k")}</>}
          {m === "sucho" && kr(7, (j, u) => [cx + 10 + u * 70 + j * 4, cy + R - 6 - 60 * u + 70 * u * u], 2.2, "p-fill-acc")}
          <T x={250} y={186} cls="t-sm">przedmiot</T>
          <line x1={40} x2={350} y1={290} y2={290} className="ax" markerEnd={c.a("dim")} /><line x1={40} x2={40} y1={290} y2={212} className="ax" markerEnd={c.a("dim")} /><T x={48} y={216} cls="t-ax">temperatura ostrza</T><T x={350} y={308} anchor="end" cls="t-ax">czas, trzy obroty</T>
          {[0, 50, 100].map((x) => <rect key={x} x={X(x)} y={224} width={25} height={66} className="ctf-k" />)}
          <path d={Array.from({ length: 151 }, (_, i) => `${i ? "L" : "M"}${X(i)} ${Y(tempF(Math.min(i, 149.9), m))}`).join("")} className="p-acc thick" fill="none" />
          <line x1={X(faza)} x2={X(faza)} y1={222} y2={290} className="p-dim" /><circle cx={X(faza)} cy={Y(tempF(faza, m))} r={4.5} className="p-fill-acc" />
        </g>
      )}
    </Fig>
  );
}

/* ================= wiercenie ================= */
export const DrillCooling = zPrzykladem(function DrillCooling() {
  const id = useId(), [g, setG] = useState(2), [zr, setZr] = useState("wewn"), [ref, t, play, setPlay] = useClock();
  const D = 34, X0 = 130, gl = 10 + g * 22, cx = X0 + D / 2, dno = 74 + gl, wew = zr === "wewn", zle = !wew && g > GLEB_ZEWN, zas = wew ? gl : Math.min(gl, 10 + GLEB_ZEWN * 22 * 0.9), faz = (n: number, v: number) => Array.from({ length: n }, (_, i) => ((zle ? 0 : t * v) + i / n) % 1);
  return (
    <Fig id="cwi" title="Wiercenie: dopływ i odpływ" h={300}
      legend={[["arc", "ciecz płynie do ostrza"], ["acc", "wióry"], "stock"]}
      caption={<>Przekrój poglądowy. Granica {GLEB_ZEWN} × D pochodzi z zaleceń Sandvik Coromant, dokładną podaje katalog wiertła.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <Przyciski radio label="Doprowadzenie cieczy" v={zr} set={setZr} items={[["wewn", "przez wiertło"], ["zewn", "z zewnątrz"]]} />
        <div className="ws-rows"><Suwak id={`${id}-g`} n="Głębokość otworu" min={0.5} max={8} step={0.5} v={g} set={setG} txt={`${pl(g, g % 1 ? 1 : 0)} × D`} /></div>
        <p className="t83-dna" aria-live="polite">{wew ? "Ciecz wypływa przy ostrzach i wypycha wióry rowkami do góry. Dopływ i odpływ mają osobne drogi." : zle ? <><b>Wióry zalegają.</b> Ciecz z góry i wióry z dołu mijają się w tych samych rowkach, więc ciecz nie dociera do dna. Sandvik Coromant zaleca tu doprowadzenie przez wiertło.</> : "Otwór jest płytki. Ciecz z zewnątrz wystarcza, jeśli wióry są krótkie i dobrze wychodzą."}</p>
        <div className="ia-akcje"><Odtworz play={play} set={setPlay} /><Przywroc /></div>
      </div>}>
      {(c) => (
        <g ref={ref}>
          <path d={`M14 74H${X0}V${dno}L${cx} ${dno + 9}L${X0 + D} ${dno}V74H280V286H14Z`} fill={c.hatch} className="p-con" />
          <path d={`M${X0 + 1} 20H${X0 + D - 1}V${dno}L${cx} ${dno + 8}L${X0 + 1} ${dno}Z`} className="cutter" />
          {Array.from({ length: 12 }, (_, i) => dno - 4 - i * 22).filter((y) => y > 34).map((y) => <path key={y} d={`M${X0 + 1} ${y}C${X0 + 10} ${y - 2} ${X0 + D - 10} ${y - 18} ${X0 + D - 1} ${y - 20}`} className="cwi-r" />)}
          {wew && [-6, 6].map((d) => <g key={d}><line x1={cx + d} x2={cx + d} y1={20} y2={dno} className="jet" />{faz(6, 0.7).map((u, i) => <circle key={i} cx={cx + d} cy={r1(20 + u * (dno - 20))} r={2.2} className="cie-k" />)}</g>)}
          {!wew && [-1, 1].map((d) => <g key={d}><path d={d < 0 ? "M84 26l12 -8 14 22 -12 8z" : "M210 26l-12 -8 -14 22 12 8z"} className="ins-pin" />{faz(10, 0.6).map((u, i) => { const y = 46 + u * (zas + 24); return <circle key={i} cx={r1(y < 74 ? cx + d * (38 - ((y - 46) / 28) * 20) : cx + d * 15)} cy={r1(y)} r={2.3} className="cie-k" />; })}</g>)}
          {(zle ? Array.from({ length: 12 }, (_, i) => 0.02 + (i % 6) * 0.055) : faz(8, 0.45)).map((u, i) => { const y = dno - 6 - u * (gl + 26), d = i % 2 ? 1 : -1; return <path key={i} d={`M${r1(cx + d * (9 + (i % 3) * 2))} ${r1(y)}q${4 * d} -7 ${7 * d} 0`} className="cwi-w" />; })}
          <line x1={296} x2={296} y1={74} y2={dno} className="p-con" markerStart={c.a("dim")} markerEnd={c.a("dim")} /><T x={302} y={r1(78 + gl / 2)} cls="t-sm t-b">{pl(g, g % 1 ? 1 : 0)} × D</T>
          <line x1={22} x2={126} y1={74 + 10 + GLEB_ZEWN * 22} y2={74 + 10 + GLEB_ZEWN * 22} className="p-cons" /><T x={24} y={74 + 5 + GLEB_ZEWN * 22} cls="t-sm">3 × D</T>
          {zle && <T x={24} y={dno - 10} cls="t-sm t-b">wióry stoją</T>}
        </g>
      )}
    </Fig>
  );
});

/* ================= refraktometr ================= */
export const RefractometerRead = zPrzykladem(function RefractometerRead() {
  const id = useId(), [b, setB] = useState(4), [w, setW] = useState("1.5"), [roz, setRoz] = useState(false), [cw, setCw] = useState<{ b: number; pokaz: boolean } | null>(null), [nr, setNr] = useState(0);
  const v = cw ? cw.b : b, Y = (x: number) => r1(196 - x * 11.5), g = Y(v), cel = [6.5, 3, 8, 5.5, 2.5, 7];
  return (
    <Fig id="crf" title="Odczyt refraktometru" h={232}
      legend={[["acc", "granica jasne i ciemne"]]}
      caption={<>Współczynnik podaje karta produktu. Przykład z wartościami przyjętymi do rachunku.</>}
      notes={<div className="wzor-suwaki fig-ws">
        {!cw && <div className="ws-rows"><Suwak id={`${id}-b`} n="Odczyt refraktometru" min={0} max={12} step={0.5} v={b} set={setB} txt={`${pl(b)} °Bx`} /></div>}
        <Przyciski radio label="Współczynnik z karty produktu" v={w} set={setW} items={[["1", "współczynnik 1,0"], ["1.5", "współczynnik 1,5"], ["2.1", "współczynnik 2,1"]]} />
        <div className="ws-wynik" aria-live="polite">{cw && !cw.pokaz ? <span>Odczytaj granicę na skali i pomnóż przez współczynnik.</span> : roz ? <span>Granica jest rozmyta. Nie licz stężenia z takiego odczytu.</span> : <span>{pl(v)} °Bx × {w === "1" ? "1,0" : w.replace(".", ",")} = <b>{pl(zOdczytu(v, Number(w)), 2)}%</b></span>}</div>
        {roz && <p className="t83-dna">Możliwe przyczyny to olej obcy, niestabilna emulsja albo brudny pryzmat. Oczyść i wyzeruj przyrząd, pobierz próbkę bez oleju i osadu, a gdy to nie pomoże, pytaj dostawcę cieczy.</p>}
        <div className="ia-akcje">
          <button type="button" className="ia-play" aria-pressed={roz} onClick={() => { setRoz(!roz); setCw(null); }}>Rozmyta granica</button>
          {cw && !cw.pokaz ? <button type="button" className="ia-play" onClick={() => setCw({ ...cw, pokaz: true })}>Pokaż wynik</button> : <button type="button" className="ia-play" onClick={() => { setRoz(false); setCw({ b: cel[nr % cel.length], pokaz: false }); setNr(nr + 1); }}>{cw ? "Następny odczyt" : "Ćwicz odczyt"}</button>}
          {cw && <button type="button" className="ia-play" onClick={() => setCw(null)}>Zakończ ćwiczenie</button>}
          <Przywroc />
        </div>
      </div>}>
      {() => (
        <g>
          <defs><clipPath id={`${id}-k`}><circle cx={130} cy={126} r={88} /></clipPath><linearGradient id={`${id}-g`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" className="crf-a" /><stop offset="1" className="crf-b" /></linearGradient></defs>
          <g clipPath={`url(#${id}-k)`}><rect x={40} y={36} width={180} height={180} className="crf-jas" /><rect x={40} y={36} width={180} height={Math.max(0, g - 36)} className="crf-cie" />{roz && <rect x={40} y={g - 26} width={180} height={52} fill={`url(#${id}-g)`} />}</g>
          <circle cx={130} cy={126} r={88} className="p-con" fill="none" strokeWidth={3} />
          {!roz && <line x1={48} x2={212} y1={g} y2={g} className="p-acc" />}
          {Array.from({ length: 13 }, (_, i) => <g key={i}><line x1={130} x2={i % 2 ? 140 : 148} y1={Y(i)} y2={Y(i)} className="crf-l" />{i % 2 === 0 && <text x={154} y={Y(i) + 4} className="crf-t">{i}</text>}</g>)}
          <T x={236} y={g < 60 ? 60 : g + 4} cls="t-sm t-b">{cw && !cw.pokaz ? "? °Bx" : roz ? "nieczytelne" : `${pl(v)} °Bx`}</T>
        </g>
      )}
    </Fig>
  );
});

/* ================= dwa rodzaje strat ================= */
export const TankBalance = zPrzykladem(function TankBalance() {
  const id = useId(), [para, setPara] = useState(40), [wior, setWior] = useState(0), V = 200, c = 6, z = poStratach(V, c, para, wior), d = dolewka(z.V, z.c, V, c), typ = poDolaniu(z.V, z.c, V - z.V, 2.5), h = (x: number) => (x / V) * 120, stale = para + wior === 0;
  return (
    <Fig id="cdo" title="Ten sam ubytek, różna dolewka" h={244}
      legend={[["arc", "ciecz w zbiorniku"], ["acc", "koncentrat w cieczy"], ["cons", "poziom docelowy 200 l"]]}
      caption={<>Bilans objętościowy dla celu 200 l i 6%, przyjęty do rachunku. Zakłada pełne wymieszanie i sumowanie się objętości.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <div className="ws-rows">
          <Suwak id={`${id}-p`} n="Odparowało" min={0} max={60} step={5} v={para} set={setPara} txt={`${para} l`} />
          <Suwak id={`${id}-w`} n="Ubyło z wiórami" min={0} max={60} step={5} v={wior} set={setWior} txt={`${wior} l`} />
        </div>
        <div className="ws-wynik" aria-live="polite"><span>zostało <b>{z.V} l</b> o stężeniu <b>{pl(z.c, 2)}%</b></span><span>{stale ? "nic nie ubyło" : d.ok ? <>dolewka: <b>{d.V} l</b> o stężeniu <b>{pl(d.c, 2)}%</b></> : "dolewka nie wystarczy"}</span></div>
        <p className="t83-dna">{stale ? "Zmień jeden z suwaków." : d.ok && d.c < 0.05 ? "Odparowała sama woda, więc bilans wskazuje wodę. FUCHS mimo to odradza dolewanie samej wody: w praktyce część cieczy ubywa też z wiórami." : `Dolewka 2,5%, często stosowana „z przyzwyczajenia”, dałaby w zbiorniku ${pl(typ, 2)}% zamiast 6%.`}</p>
        <div className="ia-akcje"><button type="button" className="ia-play" onClick={() => { setPara(40); setWior(0); }}>Tylko parowanie</button><button type="button" className="ia-play" onClick={() => { setPara(0); setWior(40); }}>Tylko z wiórami</button><button type="button" className="ia-play" onClick={() => { setPara(20); setWior(20); }}>Po połowie</button><Przywroc /></div>
      </div>}>
      {() => (
        <g>
          {[{ x: 22, t: "po stratach", v: z.V, s: z.c }, { x: 196, t: "po dolewce", v: V, s: c }].map((b) => { const H = h(b.v), k = (b.v * b.s) / 100; return <g key={b.x}>
            <rect x={b.x} y={r1(196 - H)} width={110} height={r1(H)} className="cdo-c" /><rect x={b.x} y={r1(196 - Math.min(H, k * 2.4))} width={110} height={r1(Math.min(H, k * 2.4))} className="cdo-k" />
            <path d={`M${b.x} 62V196H${b.x + 110}V62`} className="p-con" fill="none" strokeWidth={2} /><line x1={b.x - 6} x2={b.x + 116} y1={76} y2={76} className="p-cons" />
            <T x={b.x + 55} y={54} anchor="middle" cls="t-sm t-b">{b.t}</T><T x={b.x + 55} y={r1(Math.max(96, 196 - H + 18))} anchor="middle" cls="t-sm">{pl(b.v, 0)} l, {pl(b.s, 2)}%</T><T x={b.x + 55} y={188} anchor="middle" cls="t-sm">koncentrat {pl(k)} l</T></g>; })}
          <path d="M142 130h34m-9 -6l9 6l-9 6" className="p-con" fill="none" />
          <T x={180} y={222} anchor="middle" cls="t-sm">warstwa koncentratu jest umowna, w cieczy jest rozproszony</T>
        </g>
      )}
    </Fig>
  );
});

/* ================= objawy ================= */
export const FluidSymptoms = zOpisami("ciecz-objawy", function FluidSymptoms() {
  const [k, setK] = useState("zapach"), o = OBJAWY.find((x) => x.k === k)!;
  return (
    <figure className="fig" aria-label="Objawy złego stanu cieczy">
      <PasekRysunku title="Co się dzieje z cieczą?" skala={false} />
      <div className="fig-notes"><div className="wzor-suwaki fig-ws">
        <Przyciski radio label="Objaw" v={k} set={setK} items={OBJAWY.map((x) => [x.k, x.n])} />
        <dl className="mht-dl" aria-live="polite">
          <div><dt>Możliwe przyczyny</dt><dd><ul className="cob-l">{o.przyczyny.map((x) => <li key={x}>{x}</li>)}</ul></dd></div>
          <div><dt>Sprawdź</dt><dd><ul className="cob-l">{o.sprawdz.map((x) => <li key={x}>{x}</li>)}</ul></dd></div>
          <div><dt>Czego nie wiesz</dt><dd>{o.brak}</dd></div>
          {o.pilne && <div><dt>Uwaga</dt><dd><b>{o.pilne}</b></dd></div>}
        </dl>
      </div></div>
      <figcaption className="fig-cap">Sam objaw nie wskazuje jednej przyczyny ani środka chemicznego. Policz stężenie w <Link href="/kalkulator/ciecz">kalkulatorze cieczy</Link>, a decyzję podejmij z kartą produktu i dostawcą.</figcaption>
    </figure>
  );
});
