"use client";

import { useId, useMemo, useState } from "react";
import { Fig, T } from "@/components/fig";
import { czasObrotu, temperaturaToczenia, temperaturaZeba, wymiar20, wymiarW } from "@/lib/cieplo";
import { dyfuzyjnosc, MAT_CIEPLNE, type MatCieplny } from "@/lib/materialy-cieplne";
import { Chip, chipGeo, dp, Noz, nozGeo, type Pt } from "./fig-skrawanie";
import { Odtworz, Przyciski, Suwak, useClock } from "./interaktywne-obliczenia";

/* Ciepło i temperatura (raport 01–09, 07.L04): grafiki poza mapą nagrzania (components/cieplo/Mapa). Rachunki: lib/cieplo.ts, dane: lib/materialy-cieplne.ts. */
const r1 = (x: number) => Math.round(x * 10) / 10;
const pl = (x: number, d = 0) => x.toFixed(d).replace(".", ",").replace("-", "−");

/* ================= toczenie ciągłe a frezowanie ================= */
const ZWOLN = 60, KONIEC = 130, ZAKRES = 160;
export function TurnVsMill() {
  const id = useId(), [n, setN] = useState(1200), [z, setZ] = useState("1"), [kat, setKat] = useState(90), [ms, setMs] = useState(30), [t0, setT0] = useState(0);
  const [ref, czas, play, setPlay] = useClock(true);
  const To = czasObrotu(n), t = play ? (ms + ((czas - t0) * 1000) / ZWOLN) % ZAKRES : ms, tk = (To * kat) / 360, wKon = t % To < tk, Z = Number(z);
  const X = (x: number) => r1(40 + (x / ZAKRES) * 304), YT = (v: number) => r1(96 - v * 62), YF = (v: number) => r1(212 - v * 62);
  const linie = useMemo(() => { const N = 320, a: string[] = [], b: string[] = []; for (let i = 0; i <= N; i++) { const s = (i / N) * ZAKRES, x = r1(40 + (s / ZAKRES) * 304), k = i ? "L" : "M"; a.push(`${k}${x} ${r1(96 - temperaturaToczenia(s, KONIEC) * 62)}`); b.push(`${k}${x} ${r1(212 - temperaturaZeba(s, n, kat) * 62)}`); } return [a.join(""), b.join("")]; }, [n, kat]);
  const wejscia = Array.from({ length: Math.ceil(ZAKRES / To) }, (_, i) => i * To), inne = Z > 1 ? Array.from({ length: Math.ceil((ZAKRES * Z) / To) }, (_, i) => (i * To) / Z).filter((x) => Math.abs((x / To) % 1) > 1e-6 && x < ZAKRES) : [];
  const tT = temperaturaToczenia(t, KONIEC), tF = temperaturaZeba(t, n, kat), faza = t < 60 ? "nagrzewa się" : t < KONIEC ? "blisko stanu ustalonego" : "po wyjściu z materiału stygnie";
  return (
    <Fig id="ctf" title="To samo miejsce ostrza: toczenie i frezowanie" h={244}
      legend={[["bad", "temperatura względna"], ["acc", "kontakt z materiałem"], ["cons", "wejścia pozostałych zębów"]]}
      caption={<>Model poglądowy: ten sam strumień ciepła i to samo miejsce na ostrzu, 100% to stan ustalony w toczeniu. Nagrzewanie środka pola styku o promieniu 0,5 mm, węglik, bez cieczy. Animacja jest {ZWOLN} razy wolniejsza od procesu.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <div className="ws-rows">
          <Suwak id={`${id}-t`} sym="czas" min={0} max={ZAKRES - 1} step={1} v={Math.round(t)} set={(v) => { setPlay(false); setMs(v); }} txt={`${Math.round(t)} ms`} />
          <Suwak id={`${id}-n`} sym="n" min={600} max={3000} step={100} v={n} set={setN} txt={`${n} obr/min`} />
          <Suwak id={`${id}-k`} sym="kontakt" min={30} max={180} step={10} v={kat} set={setKat} txt={`${kat}°`} />
        </div>
        <Przyciski radio label="Liczba zębów freza" v={z} set={setZ} items={[["1", "1 ząb"], ["2", "2 zęby"], ["4", "4 zęby"]]} />
        <div className="ws-wynik" aria-live={play ? "off" : "polite"}><span>toczenie: <b>{pl(100 * tT)}%</b>, {faza}</span><span>wybrany ząb: <b>{pl(100 * tF)}%</b>, {wKon ? "w materiale" : "poza materiałem"}</span></div>
        <p className="t83-dna">Obrót trwa <b>{pl(To, 1)} ms</b>, kontakt tego zęba {pl(tk, 1)} ms. {Z > 1 ? `Kolejne zęby wchodzą co ${pl(To / Z, 1)} ms, ale wybrany ząb wraca dopiero po całym obrocie.` : "Ten czas nie zależy od liczby zębów."}</p>
        <div className="ia-akcje"><Odtworz play={play} set={(v) => { if (v) setT0(czas); else setMs(Math.round(t)); setPlay(v); }} /><button type="button" className="ia-play" disabled={n === 1200 && kat === 90 && z === "1"} onClick={() => { setN(1200); setKat(90); setZ("1"); }}>Wróć do przykładu</button></div>
      </div>}>
      {(c) => (
        <g ref={ref}>
          <rect x={X(0)} y={28} width={r1(X(KONIEC) - X(0))} height={68} className="ctf-k" />{wejscia.map((w) => <rect key={w} x={X(w)} y={144} width={r1(Math.min(344, X(w + tk)) - X(w))} height={68} className="ctf-k" />)}
          {inne.map((w) => <line key={w} x1={X(w)} x2={X(w)} y1={144} y2={212} className="p-cons" />)}
          <line x1={40} x2={344} y1={34} y2={34} className="p-cons" /><line x1={40} x2={344} y1={150} y2={150} className="p-cons" />
          <path d={linie[0]} className="p-bad thick" fill="none" /><path d={linie[1]} className="p-bad thick" fill="none" />
          {[96, 212].map((y) => <g key={y}><line x1={40} x2={350} y1={y} y2={y} className="ax" markerEnd={c.a("dim")} /><line x1={40} x2={40} y1={y} y2={y - 72} className="ax" /><T x={36} y={y - 58} anchor="end" cls="t-tick">100%</T><T x={36} y={y + 4} anchor="end" cls="t-tick">0</T></g>)}
          <T x={46} y={22} cls="t-sm t-b">toczenie ciągłe</T><T x={46} y={138} cls="t-sm t-b">frezowanie, jeden ząb</T>
          {[0, 50, 100, 150].map((v) => <T key={v} x={X(v)} y={227} anchor="middle" cls="t-tick">{v}</T>)}<T x={344} y={240} anchor="end" cls="t-ax">czas procesu, ms</T>
          <line x1={X(t)} x2={X(t)} y1={26} y2={214} className="p-dim" /><circle cx={X(t)} cy={YT(tT)} r={4.5} className="p-fill-acc" /><circle cx={X(t)} cy={YF(tF)} r={4.5} className="p-fill-acc" />
        </g>
      )}
    </Fig>
  );
}

/* ================= rozszerzalność ================= */
const GG = 100.015, GD = 99.985;
export function ShaftCooling() {
  const id = useId(), [d, setD] = useState(100), [T1, setT1] = useState(45), [mat, setMat] = useState("stal");
  const al = mat === "stal" ? 11.5 : MAT_CIEPLNE.find((m) => m.id === mat)!.alfa, d20 = wymiar20(d, T1, al), dm = (d - d20) * 1000, X = (v: number) => r1(Math.min(350, Math.max(10, 180 + (v - 100) * 2400)));
  const ok = (v: number) => v <= GG && v >= GD, sl = (v: number) => (ok(v) ? "w polu tolerancji" : v > GG ? "powyżej górnej granicy" : "poniżej dolnej granicy"), w = wymiarW(d20, T1, al);
  return (
    <Fig id="cwr" title="Wałek ⌀100 ±0,015 stygnie do 20 °C" h={190}
      legend={[["cut", "pole tolerancji"], ["bad", "odczyt na ciepło"], ["arc", "wymiar w 20 °C"]]}
      caption={<>Tolerancja przyjęta do przykładu. Model zakłada jednakową temperaturę całego wałka i swobodne kurczenie. Nie uwzględnia temperatury przyrządu ani niepewności pomiaru.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <div className="ws-rows">
          <Suwak id={`${id}-d`} sym="odczyt" min={99.98} max={100.06} step={0.005} v={d} set={setD} txt={`${pl(d, 3)} mm`} />
          <Suwak id={`${id}-t`} sym="T wałka" min={20} max={60} step={1} v={T1} set={setT1} txt={`${T1} °C`} />
        </div>
        <Przyciski radio label="Materiał" v={mat} set={setMat} items={[["stal", "stal, α 11,5"], ["1.4301", "1.4301, α 16"], ["6082", "6082 T6, α 23,1"]]} />
        <div className="ws-wynik" aria-live="polite"><span>w {T1} °C: <b>{pl(w, 4)} mm</b>, {sl(d)}</span><span>w 20 °C: <b>{pl(d20, 4)} mm</b>, {sl(d20)}</span><span>różnica: <b>{pl(dm, 2)} µm</b></span></div>
        <div className="ia-akcje"><button type="button" className="ia-play" onClick={() => setT1(20)}>Ostudź do 20 °C</button><button type="button" className="ia-play" disabled={d === 100 && T1 === 45 && mat === "stal"} onClick={() => { setD(100); setT1(45); setMat("stal"); }}>Wróć do przykładu</button></div>
      </div>}>
      {(c) => (
        <g>
          <rect x={X(GD)} y={46} width={r1(X(GG) - X(GD))} height={92} className="cwr-p" />
          <line x1={10} x2={350} y1={138} y2={138} className="ax" markerEnd={c.a("dim")} />
          {[99.94, 99.97, 100, 100.03, 100.06].map((v) => <g key={v}><line x1={X(v)} x2={X(v)} y1={134} y2={142} className="ax" /><T x={X(v)} y={156} anchor={v > 100.05 ? "end" : "middle"} cls="t-tick">{pl(v, 2)}</T></g>)}
          <T x={350} y={174} anchor="end" cls="t-ax">średnica, mm</T><T x={180} y={38} anchor="middle" cls="t-sm">99,985 … 100,015</T>
          <path d={`M${X(d)} 78L${X(d20)} 112`} className="p-cons" />
          <circle cx={X(d)} cy={78} r={7} className="cwr-c" /><T x={X(d) + (X(d) > 250 ? -12 : 12)} y={82} anchor={X(d) > 250 ? "end" : "start"} cls="t-sm t-b">{T1} °C</T>
          <rect x={r1(X(d20) - 6)} y={106} width={12} height={12} className="cwr-z" /><T x={X(d20) + (X(d20) < 70 ? 12 : -12)} y={116} anchor={X(d20) < 70 ? "start" : "end"} cls="t-sm t-b">20 °C</T>
        </g>
      )}
    </Fig>
  );
}

/* ================= właściwości sześciu materiałów ================= */
const WL: { k: string; n: string; j: string; w: (m: MatCieplny) => number; d: number; opis: string }[] = [
  { k: "lam", n: "przewodność λ", j: "W/(m·K)", w: (m) => m.lam, d: 1, opis: "Ile ciepła przepływa przez materiał przy danej różnicy temperatur." },
  { k: "a", n: "dyfuzyjność a", j: "mm²/s", w: dyfuzyjnosc, d: 1, opis: "Jak szybko rozchodzi się zmiana temperatury. Zależy od przewodności i od tego, ile ciepła materiał magazynuje." },
  { k: "cp", n: "ciepło właściwe cp", j: "J/(kg·K)", w: (m) => m.cp, d: 0, opis: "Ile energii ogrzewa kilogram materiału o jeden kelwin." },
  { k: "ro", n: "gęstość ρ", j: "kg/m³", w: (m) => m.ro, d: 0, opis: "Masa metra sześciennego. Razem z cp mówi, ile ciepła mieści dana objętość." },
  { k: "al", n: "rozszerzalność α", j: "µm/(m·K)", w: (m) => m.alfa, d: 1, opis: "O ile mikrometrów wydłuża się metr materiału po ogrzaniu o jeden kelwin." },
];
export function ThermalProps() {
  const [k, setK] = useState("lam"), [id, setId] = useState("c45"), w = WL.find((x) => x.k === k)!, max = Math.max(...MAT_CIEPLNE.map(w.w)), m = MAT_CIEPLNE.find((x) => x.id === id)!;
  return (
    <Fig id="cmt" title="Sześć materiałów: właściwości cieplne" h={212} legend={[["acc", `${w.n}, ${w.j}`]]}
      caption={<>Wartości z kart materiałowych. Dotyczą podanego gatunku, stanu i temperatury, a nie całej grupy ISO.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <Przyciski radio label="Właściwość" v={k} set={setK} items={WL.map((x) => [x.k, x.n])} />
        <p className="t83-dna" aria-live="polite">{w.opis}</p>
        <Przyciski radio label="Materiał" v={id} set={setId} items={MAT_CIEPLNE.map((x) => [x.id, x.nazwa])} />
        <dl className="mht-dl" aria-live="polite"><div><dt>Stan</dt><dd>{m.stan}</dd></div><div><dt>Dane</dt><dd>{m.warunki}{m.alfaZakres ? `; w źródłach ${m.alfaZakres}` : ""}</dd></div>{m.uwaga && <div><dt>Uwaga</dt><dd>{m.uwaga}</dd></div>}</dl>
      </div>}>
      {() => <g>{MAT_CIEPLNE.map((x, i) => { const y = 40 + i * 28, L = r1((w.w(x) / max) * 178); return <g key={x.id} onClick={() => setId(x.id)} className="sz-nr"><T x={104} y={y + 13} anchor="end" cls={x.id === id ? "t-sm t-b" : "t-sm"}>{x.nazwa}</T><rect x={110} y={y} width={L} height={18} className={x.id === id ? "cmt-b is-on" : "cmt-b"} /><T x={116 + L} y={y + 13} cls="t-sm t-mono">{pl(w.w(x), w.d)}</T></g>; })}</g>}
    </Fig>
  );
}

/* ================= pomiar temperatury ================= */
const MET: [string, string, string, string][] = [
  ["n", "termopara naturalna", "Ostrze i przedmiot tworzą razem termoparę. Wynik to średnia z całego styku, a nie najgorętszy punkt.", "Wymaga wzorcowania dla danej pary materiałów. Nie działa z ceramiką ani z powłoką, która nie przewodzi prądu."],
  ["s", "termopara sztuczna", "Cienka termopara siedzi w otworze w ostrzu, blisko styku.", "Mierzy w swoim miejscu. Przy stromym spadku temperatury przesunięcie o 0,1 mm może zmienić odczyt o około 200 °C."],
  ["i", "termowizja, pirometr", "Kamera odbiera promieniowanie powierzchni, którą widzi.", "Nie widzi styku pod wiórem. Wynik zależy od emisyjności, a ciecz, mgła i wióry zasłaniają obraz."],
];
export function TempMeasure() {
  const [m, setM] = useState("n"), w = MET.find(([k]) => k === m)!;
  const geo = nozGeo(206, 168, 0.95, 4, 12), ch = chipGeo({ tip: geo.tip, d: geo.d, n: geo.n, h: 15, phi: 26, lc: 42, r0: 42, sweep: 190 }), S = ch.S, E: Pt = [geo.tip[0] + geo.d[0] * 40, geo.tip[1] + geo.d[1] * 40];
  return (
    <Fig id="cpo" title="Co mierzy czujnik" h={236} legend={[["acc", "miejsce pomiaru"], "stock"]} caption={<>Schemat trzech metod. Każda mierzy w innym miejscu, więc wyników nie porównuje się wprost.</>}
      notes={<div className="wzor-suwaki fig-ws"><Przyciski radio label="Metoda" v={m} set={setM} items={MET.map(([k, n]) => [k, n])} /><div aria-live="polite"><p className="t83-dna">{w[2]}</p><p className="t83-dna"><b>Ograniczenie:</b> {w[3]}</p></div></div>}>
      {(c) => (
        <g>
          <path d={dp([[8, S[1]], S, geo.tip, [352, geo.tip[1]], [352, 226], [8, 226]])} fill={c.hatch} className="p-con" /><Chip g={ch} /><Noz g={geo} an={12} groove={false} />
          {m === "n" && <><line x1={r1(geo.tip[0])} y1={r1(geo.tip[1])} x2={r1(E[0])} y2={r1(E[1])} className="p-acc thick" strokeWidth={8} /><path d={`M300 70H334V206H300`} className="p-acc" fill="none" /><circle cx={334} cy={138} r={12} className="cpo-v" /><T x={334} y={142} anchor="middle" cls="t-b">V</T></>}
          {m === "s" && <><path d={`M${r1(geo.tip[0] + 14)} ${r1(geo.tip[1] - 22)}L262 60H330`} className="p-acc thick" fill="none" /><circle cx={r1(geo.tip[0] + 14)} cy={r1(geo.tip[1] - 22)} r={5} className="p-fill-acc" /><T x={326} y={52} anchor="end" cls="t-sm">do miernika</T></>}
          {m === "i" && <><path d="M22 62h34v24H22zM56 68l12 -6v24l-12 -6" className="cutter" /><path d={`M70 74L${r1(S[0] + 4)} ${r1(S[1] - 20)}`} className="p-acc" strokeDasharray="5 4" /><circle cx={r1(S[0] + 2)} cy={r1(S[1] - 20)} r={9} className="p-acc" fill="none" /><T x={22} y={56} cls="t-sm">kamera</T><T x={r1(geo.tip[0] + 14)} y={204} cls="t-sm">styk zasłonięty wiórem</T></>}
        </g>
      )}
    </Fig>
  );
}
