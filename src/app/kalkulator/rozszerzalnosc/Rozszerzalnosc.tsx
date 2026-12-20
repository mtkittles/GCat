"use client";
/* Kalkulator rozszerzalności (raport 01–09, 07.L04, E1d): przeliczenie w obu kierunkach, granice w 20 °C, porównanie materiałów. Rachunki: lib/cieplo.ts. */
import { useId, useState, type ReactNode } from "react";
import Link from "next/link";
import PageHead from "@/components/ui/PageHead";
import { Fig, T } from "@/components/fig";
import { Odtworz, Przyciski, Suwak, useClock } from "@/components/technologia/interaktywne-obliczenia";
import { ocenaISO, polozenie, wymiar20, wymiarW } from "@/lib/cieplo";
import { MAT_CIEPLNE } from "@/lib/materialy-cieplne";
import { liczba } from "@/lib/ugiecie";
import { Field, Out, StaleNote, Wz } from "../pola";

const r1 = (x: number) => Math.round(x * 10) / 10;
const mm = (v: number) => v.toFixed(4).replace(".", ",");
const tx = (v: number, d = 4) => v.toFixed(d).replace(/0+$/, "").replace(/\.$/, "").replace(".", "{,}");
const st = (v: number) => String(v).replace(".", ",");
const zn = (v: number) => (v > 0 ? "+" : "") + liczba(v);
const CO = { walek: ["wałek", "Średnica"], otwor: ["otwór", "Średnica otworu"], dlugosc: ["długość", "Długość"] } as const;
const START = { d: 100.01, T: 45, al: 11.5, gd: 99.985, gg: 100.015, U: 0 };
export default function Rozszerzalnosc({ children }: { children?: ReactNode }) {
  const id = useId(), [co, setCo] = useState<keyof typeof CO>("walek"), [kier, setKier] = useState("do20"), [juz, setJuz] = useState("nie"), [p, setP] = useState(START), [mat, setMat] = useState("stal"), [bad, setBad] = useState<Record<string, boolean>>({}), [Tz, setTz] = useState<number | null>(null), [t0, setT0] = useState({ t: 0, T: 45 });
  const [ref, czas, play, setPlay] = useClock(true, false), [nr, setNr] = useState(0); // nr: powrót do przykładu tworzy pola od nowa
  const ust = (x: keyof typeof START) => (v: number) => { setP((s) => ({ ...s, [x]: v })); if (x === "T") { setPlay(false); setTz(null); } }, onValid = (i: string, ok: boolean) => setBad((b) => (b[i] === !ok ? b : { ...b, [i]: !ok }));
  const odczyt = kier === "do20", bez = odczyt && juz === "tak", d20 = !odczyt || bez ? p.d : wymiar20(p.d, p.T, p.al), dT = wymiarW(d20, p.T, p.al), dm = (dT - d20) * 1000, stopien = d20 * p.al * 1e-3;
  const bladGr = p.gd >= p.gg, stale = Object.values(bad).some(Boolean), pz = polozenie(d20, p.gd, p.gg), pT = polozenie(dT, p.gd, p.gg), oc = p.U > 0 && !bladGr ? ocenaISO(d20, p.gd, p.gg, p.U / 1000) : null;
  const Tp = play ? Math.max(20, t0.T - ((czas - t0.t) / 5) * (t0.T - 20)) : Tz ?? p.T, Tmin = Math.min(20, p.T), Tmax = Math.max(20, p.T), dP = wymiarW(d20, Tp, p.al);
  const lo = Math.min(p.gd, d20 - p.U / 1000, dT), hi = Math.max(p.gg, d20 + p.U / 1000, dT), roz = Math.max(hi - lo, 1e-4), X = (v: number) => r1(30 + ((v - lo) / roz) * 300), podp = (x: number): "start" | "middle" | "end" => (x < 60 ? "start" : x > 300 ? "end" : "middle");
  const slowo = { "wewnątrz": "wewnątrz granic", "powyżej": "powyżej górnej granicy", "poniżej": "poniżej dolnej granicy" };
  const por = MAT_CIEPLNE.map((m) => ({ m, v: d20 * m.alfa * 1e-3 * (p.T - 20) })), pm = Math.max(...por.map((x) => Math.abs(x.v)), 1e-9);
  const pole = (x: keyof typeof START, label: string, unit: string, max: number, zero = false) => <Field key={`${nr}-${x}`} id={x} label={label} unit={unit} value={p[x]} onChange={(v) => { ust(x)(v); if (x === "al") setMat("wlasny"); }} rule={{ min: 0, max, minIncl: zero }} onValid={onValid} />;
  return (
    <div className="calc-page kal">
      <PageHead title="Kalkulator rozszerzalności cieplnej" lead="Przelicz wymiar między temperaturą części a 20 °C i porównaj go z granicami tolerancji." crumbs={[{ href: "/", label: "Pulpit" }, { href: "/kalkulator", label: "Kalkulatory" }, { label: "Rozszerzalność" }]} />
      <div className="kal-uklad">
        <section className="calc-card kal-in"><h2 className="calc-h">Dane</h2>
          <Przyciski radio label="Wymiar" v={co} set={(v) => setCo(v as keyof typeof CO)} items={Object.entries(CO).map(([a, b]) => [a, b[0]])} />
          <Przyciski radio label="Kierunek obliczeń" v={kier} set={setKier} items={[["do20", "mam odczyt ciepłej części"], ["z20", "mam wymiar w 20 °C"]]} />
          <div className="calc-grid">
            {pole("d", `${CO[co][1]} ${odczyt ? (bez ? "(wynik z przyrządu)" : "(odczyt)") : "w 20 °C"}`, "mm", 10000)}{pole("T", "Temperatura części", "°C", 300, true)}{pole("al", "Współczynnik α", "µm/(m·K)", 50)}
          </div>
          <label className="calc-field"><span>Materiał</span><select value={mat} onChange={(e) => { const v = e.target.value; setMat(v); const a = v === "stal" ? 11.5 : MAT_CIEPLNE.find((m) => m.id === v)?.alfa; if (a) setP((s) => ({ ...s, al: a })); }}>
            <option value="stal">stal, α przyjęte do przykładu 11,5</option>{MAT_CIEPLNE.map((m) => <option key={m.id} value={m.id}>{m.nazwa}, α {liczba(m.alfa)}</option>)}<option value="wlasny">własna wartość α</option></select></label>
          {odczyt && <><Przyciski radio label="Czy przyrząd przeliczył już wynik na 20 °C?" v={juz} set={setJuz} items={[["nie", "wynik nieprzeliczony"], ["tak", "przyrząd już przeliczył na 20 °C"]]} />{bez && <p className="note note-tip">Wynik jest już odniesiony do 20 °C, więc kalkulator go nie poprawia. Druga poprawka dałaby błąd {zn(-dm)} µm.</p>}</>}
          <h2 className="calc-h">Granice w 20 °C</h2>
          <div className="calc-grid">{pole("gd", "Dolna granica", "mm", 10000)}{pole("gg", "Górna granica", "mm", 10000)}{pole("U", "Niepewność U (k = 2)", "µm", 10000, true)}</div>
        </section>

        <div className="kal-fig">
          <Fig id="kro" title={`${CO[co][0][0].toUpperCase()}${CO[co][0].slice(1)} na tle tolerancji`} h={206} legend={[["cut", "pole tolerancji"], ...(oc ? [["con", "strefa zgodności"], ["acc", "wynik ± U"]] as [string, string][] : [])]}
            caption={<>Koło: wymiar w wybranej temperaturze. Kwadrat: wymiar w 20 °C. Granice z rysunku dotyczą 20 °C.</>}
            notes={<div className="wzor-suwaki fig-ws">
              {Tmax - Tmin >= 1 && <div className="ws-rows"><Suwak id={`${id}-t`} sym="temp." min={Math.round(Tmin)} max={Math.round(Tmax)} step={1} v={Math.round(Tp)} set={(v) => { setPlay(false); setTz(v); }} txt={`${Math.round(Tp)} °C`} /></div>}
              <div className="ws-wynik" aria-live={play ? "off" : "polite"}><span>w {Math.round(Tp)} °C: <b>{stale ? "—" : mm(dP)} mm</b></span></div>
              <div className="ia-akcje"><Odtworz play={play} set={(v) => { if (v) setT0({ t: czas, T: p.T }); else setTz(Math.round(Tp)); setPlay(v); }} /><button type="button" className="ia-play" onClick={() => { setPlay(false); setTz(null); }}>Temperatura z danych</button></div>
            </div>}>
            {(c) => <g ref={ref}>
              {!bladGr && <rect x={X(p.gd)} y={46} width={r1(Math.max(1, X(p.gg) - X(p.gd)))} height={100} className="cwr-p" />}
              {oc?.strefa && <rect x={X(oc.strefa[0])} y={52} width={r1(Math.max(1, X(oc.strefa[1]) - X(oc.strefa[0])))} height={94} className="kal-strefa" />}
              <line x1={14} x2={350} y1={146} y2={146} className="ax" markerEnd={c.a("dim")} />
              {!bladGr && [p.gd, p.gg].map((v, i) => <g key={i}><line x1={X(v)} x2={X(v)} y1={40} y2={150} className="p-cut" /><T x={X(v)} y={164} anchor={podp(X(v))} cls="t-tick">{mm(v)}</T></g>)}
              <path d={`M${X(dP)} 78L${X(d20)} 118`} className="p-cons" />
              <circle cx={X(dP)} cy={78} r={7} className="cwr-c" /><T x={X(dP)} y={64} anchor={podp(X(dP))} cls="t-sm t-b">{Math.round(Tp)} °C</T>
              {p.U > 0 && <path d={`M${X(d20 - p.U / 1000)} 118H${X(d20 + p.U / 1000)}M${X(d20 - p.U / 1000)} 112v12M${X(d20 + p.U / 1000)} 112v12`} className="p-acc thick" />}
              <rect x={r1(X(d20) - 6)} y={112} width={12} height={12} className="cwr-z" /><T x={X(d20)} y={138} anchor={podp(X(d20))} cls="t-sm t-b">20 °C</T><T x={350} y={186} anchor="end" cls="t-ax">wymiar, mm</T>
            </g>}
          </Fig>
        </div>

        <section className="calc-card calc-side kal-out"><h2 className="calc-h">Wynik</h2><StaleNote show={stale} />
          <div className="calc-outs">
            <Out big label="Wymiar w 20 °C" value={mm(d20)} unit="mm" stale={stale} /><Out big label={`Wymiar w ${st(p.T)} °C`} value={mm(dT)} unit="mm" stale={stale} />
            <Out label="Zmiana od 20 °C" value={zn(dm)} unit="µm" stale={stale} /><Out label="Błąd przy 1 °C pomyłki" value={liczba(stopien)} unit="µm" stale={stale} />
          </div>
          {!stale && (bladGr ? <p className="note note-warn">Dolna granica musi być mniejsza od górnej.</p> : <div className="kal-gr" aria-live="polite">
            <p>Wymiar w 20 °C: <b>{slowo[pz]}</b>.</p>
            {pT !== pz && <p>Sam wymiar w {st(p.T)} °C leży {slowo[pT]}, więc porównanie na ciepło dałoby inną odpowiedź.</p>}
            {oc ? <>
              <p>{oc.wynik === "zgodność" ? <>Przy tej niepewności <b>zgodność jest wykazana</b>.</> : oc.wynik === "niezgodność" ? <>Przy tej niepewności <b>niezgodność jest wykazana</b>.</> : <>Wynik leży w <b>strefie niepewności</b>. Pomiar nie wykazuje ani zgodności, ani niezgodności.</>}</p>
              <p className="calc-range">Prawdopodobieństwo, że wymiar leży w granicach: <b>{oc.pc > 0.9995 ? "ponad 99,9" : oc.pc < 0.0005 ? "poniżej 0,1" : (oc.pc * 100).toFixed(1).replace(".", ",")}%</b>. Domyślna reguła ISO 14253-1:2017 wymaga co najmniej 95% i zakłada rozkład normalny.</p>
              <p className="calc-range">{oc.strefa ? `Zgodność wykazuje wynik od ${mm(oc.strefa[0])} do ${mm(oc.strefa[1])} mm.` : "Niepewność jest za duża dla tej tolerancji. Zgodności nie wykaże żaden wynik."} Umowa z klientem może określać inną regułę i wtedy ona obowiązuje.</p>
            </> : <p className="calc-range">To tylko położenie liczby względem granic, a nie decyzja o zgodności. Podaj niepewność pomiaru, żeby zastosować regułę ISO 14253-1.</p>}
          </div>)}
          <div className="fig-ws"><div className="ia-akcje"><button type="button" className="ia-play" onClick={() => { setP(START); setMat("stal"); setKier("do20"); setJuz("nie"); setCo("walek"); setNr((n) => n + 1); setTz(null); setPlay(false); }}>Wróć do przykładu</button></div></div>
        </section>

        <section className="calc-card kal-sz"><h2 className="calc-h">Ten sam wymiar, inne materiały</h2>
          <p className="calc-range">Zmiana wymiaru {mm(d20)} mm między 20 °C a {st(p.T)} °C.</p>
          <ul className="kal-por">{por.map(({ m, v }) => <li key={m.id}><span>{m.nazwa}</span><i style={{ width: `${r1((Math.abs(v) / pm) * 100)}%` }} aria-hidden /><b>{zn(v)} µm</b></li>)}</ul>
          <p className="calc-range">Wartości α z kart materiałowych, opisane w lekcji <Link href="/technologia/proces/cieplo-i-temperatura#material">Ciepło i temperatura</Link>. Karta 100Cr6 nie podaje stanu cieplnego, więc nie stosuj jej bez sprawdzenia do stali zahartowanej.</p>
        </section>

        <section className="calc-card calc-formulas kal-sz"><h2 className="calc-h">Jak to policzono</h2>
          {odczyt && !bez ? <Wz label="Wymiar odniesiony do 20 °C" f={String.raw`D_{20} &= \frac{D_T}{1 + \alpha \cdot 10^{-6} \cdot (T - 20)}`} sub={String.raw`&= \frac{${tx(p.d)}}{1 + ${tx(p.al)} \cdot 10^{-6} \cdot (${tx(p.T)} - 20)} \\[0.4em] &= \mathbf{${tx(d20)}}\ \text{mm}`} />
            : <Wz label="Wymiar w temperaturze T" f={String.raw`D_T &= D_{20} \cdot [1 + \alpha \cdot 10^{-6} \cdot (T - 20)]`} sub={String.raw`&= ${tx(d20)} \cdot [1 + ${tx(p.al)} \cdot 10^{-6} \cdot (${tx(p.T)} - 20)] \\[0.4em] &= \mathbf{${tx(dT)}}\ \text{mm}`} />}
          <ul className="kal-lista">
            <li>Model zakłada jedną temperaturę całej części, swobodne rozszerzanie i stałe α.</li>
            {co === "otwor" && <li>Otwór w ogrzanej części rośnie tak samo jak wałek z tego materiału. Nie zmniejsza się.</li>}
            <li>Przyrząd i wzorzec mają własną temperaturę i własne α. Kalkulator ich nie uwzględnia.</li>
            <li>Niepewność U podaj jako rozszerzoną dla k = 2. Powinna obejmować także błąd pomiaru temperatury i nieznane α.</li>
          </ul>
        </section>
        {children}
      </div>
    </div>
  );
}
