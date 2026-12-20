"use client";
/* Kalkulator trwałości, kosztu i wydajności (raport 01–09, 07.L08). Rachunki: lib/trwalosc.ts, wykres wspólny z lekcją (Panele). */
import { useState, type ReactNode } from "react";
import Link from "next/link";
import PageHead from "@/components/ui/PageHead";
import { Fig } from "@/components/fig";
import { Przyciski } from "@/components/technologia/interaktywne-obliczenia";
import { LEG_KOSZT, Panele } from "@/components/technologia/interaktywne-trwalosc";
import { type Blad, naCzesc, optimum, pelne, type Proba, staleZProb, wZakresie } from "@/lib/trwalosc";
import { Field, Out, StaleNote, Wz } from "../pola";

const START = { v1: 200, T1: 20, v2: 250, T2: 8, m: 0.25, C: 400, v0: 200, ts0: 1.5, tz: 2, cena: 36, kr: 4, kw: 3, st: 180, v: 225 };
type Pole = keyof typeof START;
const f = (v: number, d = 2) => v.toFixed(d).replace(".", ","), st = (v: number, d = 3) => String(Math.round(v * 10 ** d) / 10 ** d).replace(".", ","), tx = (v: number, d = 3) => st(v, d).replace(",", "{,}");
const POWOD: Record<Blad, string> = { niedodatnie: "Prędkości i trwałości muszą być większe od zera.", czasy: "Obie próby mają tę samą trwałość. Z takich danych nie da się wyznaczyć wykładnika.", predkosci: "Obie próby mają tę samą prędkość. Potrzebne są dwie różne prędkości.", wykladnik: "Wykładnik wychodzi poza zakres od 0 do 1. Sprawdź, czy krótsza trwałość należy do większej prędkości." };

export default function Trwalosc({ children }: { children?: ReactNode }) {
  const [t, setT] = useState("proby"), [p, setP] = useState(START), [bad, setBad] = useState<Record<string, boolean>>({}), [nr, setNr] = useState(0); // nr: powrót do przykładu tworzy pola od nowa
  const ust = (k: Pole) => (v: number) => setP((s) => ({ ...s, [k]: v })), onValid = (i: string, ok: boolean) => setBad((b) => (b[i] === !ok ? b : { ...b, [i]: !ok })), stale = Object.values(bad).some(Boolean);
  const pole = (k: Pole, label: string, unit: string, max: number, int = false) => <Field key={`${nr}-${t}-${k}`} id={`tr-${k}`} label={label} unit={unit} value={p[k]} onChange={ust(k)} rule={{ min: 0, max, int }} onValid={onValid} />;
  const a: Proba = { v: p.v1, T: p.T1 }, b: Proba = { v: p.v2, T: p.T2 }, s = t === "proby" ? staleZProb(a, b) : p.m > 0 && p.m < 1 ? { ok: true as const, m: p.m, C: p.C } : { ok: false as const, powod: "wykladnik" as const };
  const Kn = p.cena / p.kw, zaDuzo = p.kw > p.kr, k = { ts0: p.ts0, v0: p.v0, tz: p.tz, Kn, stawka: p.st }, o = s.ok ? optimum(s, k) : null, w = s.ok ? naCzesc(s, k, p.v) : null, e = s.ok && o ? naCzesc(s, k, o.ve) : null, q = s.ok && o ? naCzesc(s, k, o.vw) : null;
  const poza = t === "proby" && o ? ([["najniższego kosztu", o.ve], ["największej wydajności", o.vw], ["wybrana", p.v]] as [string, number][]).filter(([, v]) => !wZakresie(v, a, b)) : [], ok = !stale && !zaDuzo && s.ok && !!o && !!w && !!e && !!q;
  return (
    <div className="calc-page kal">
      <PageHead title="Kalkulator trwałości ostrza" lead="Wyznacz stałe Taylora z dwóch prób i porównaj koszt oraz czas jednej części przy różnych prędkościach." crumbs={[{ href: "/", label: "Pulpit" }, { href: "/kalkulator", label: "Kalkulatory" }, { label: "Trwałość ostrza" }]} />
      <Przyciski radio label="Skąd masz stałe" v={t} set={setT} items={[["proby", "mam dwie próby"], ["stale", "znam m i C"]]} />
      <div className="kal-uklad">
        <section className="calc-card kal-in"><h2 className="calc-h">Dane</h2>
          {t === "proby" ? <><p className="calc-range">Ta sama płytka, materiał, posuw, głębokość i kryterium. Zmienia się tylko prędkość.</p><div className="calc-grid">{pole("v1", "Próba 1: prędkość", "m/min", 5000)}{pole("T1", "Próba 1: trwałość", "min", 10000)}{pole("v2", "Próba 2: prędkość", "m/min", 5000)}{pole("T2", "Próba 2: trwałość", "min", 10000)}</div></>
            : <><p className="calc-range">Stałe obowiązują tylko w zakresie prób, z których pochodzą. Kalkulator go tu nie zna.</p><div className="calc-grid">{pole("m", "Wykładnik m", "", 0.99)}{pole("C", "Stała C", "m/min", 100000)}</div></>}
          <h2 className="calc-h">Część i koszty</h2>
          <div className="calc-grid">{pole("ts0", "Czas skrawania części", "min", 10000)}{pole("v0", "przy prędkości", "m/min", 5000)}{pole("tz", "Wymiana krawędzi", "min", 1000)}{pole("st", "Stawka maszyny", "zł/h", 100000)}{pole("cena", "Cena płytki", "zł", 100000)}{pole("kr", "Krawędzie w płytce", "", 100, true)}{pole("kw", "Krawędzie wykorzystane", "", 100)}{pole("v", "Prędkość do porównania", "m/min", 5000)}</div>
          <p className="calc-range">Krawędzie wykorzystane to średnia z Twoich danych, może być ułamkowa. Koszt krawędzi nie obejmuje oprawki, wymiany ani pozostałych kosztów produkcji.</p>
        </section>
        <div className="kal-fig">{ok ? <Fig id="ktr" title="Koszt i czas jednej części" h={378} legend={LEG_KOSZT} caption={t === "proby" ? <>Pas to zakres Twoich prób. Linia przerywana to ekstrapolacja.</> : <>Nie podano zakresu prób, więc kalkulator nie pokaże, gdzie zaczyna się ekstrapolacja.</>}>{(c) => <Panele c={c} s={s} k={k} v={p.v} proby={t === "proby" ? [a, b] : null} />}</Fig> : <p className="note note-tip">Wykres pojawi się, gdy dane dadzą wynik.</p>}</div>
        <section className="calc-card calc-side kal-out"><h2 className="calc-h">Wynik</h2><StaleNote show={stale} />
          {!stale && !s.ok && <p className="note note-warn">{POWOD[s.powod]}</p>}
          {!stale && zaDuzo && <p className="note note-warn">Wykorzystanych krawędzi nie może być więcej niż w płytce.</p>}
          {s.ok && !zaDuzo && o && w && e && q && <>
            <div className="calc-outs">
              {t === "proby" && <><Out label="Wykładnik m" value={f(s.m, 4)} unit="" stale={stale} /><Out label="Stała C" value={f(s.C, 1)} unit="m/min" stale={stale} /></>}
              <Out big label="Najniższy koszt przy" value={f(o.ve, 0)} unit="m/min" stale={stale} /><Out big label="Największa wydajność przy" value={f(o.vw, 0)} unit="m/min" stale={stale} />
              <Out label="Trwałość ekonomiczna" value={f(o.Te)} unit="min" stale={stale} /><Out label="Trwałość wydajnościowa" value={f(o.Tw)} unit="min" stale={stale} /><Out label="Koszt krawędzi" value={f(Kn)} unit="zł" stale={stale} /><Out label="Przy nominalnej liczbie" value={f(p.cena / p.kr)} unit="zł" stale={stale} />
            </div>
            {ok && <div className="kal-tab"><table><thead><tr><th scope="col">wariant</th><th scope="col">zł na część</th><th scope="col">min na część</th><th scope="col">części na krawędź</th></tr></thead><tbody>
              {([["najtaniej", e], ["najszybciej", q], [`${st(p.v)} m/min`, w]] as [string, typeof w][]).map(([n, x]) => <tr key={n}><th scope="row">{n}</th><td>{f(x.koszt)}</td><td>{f(x.czas)}</td><td>{pelne(x.T, x.ts)}</td></tr>)}</tbody></table></div>}
            {ok && poza.length > 0 && <p className="note note-warn"><b>Ekstrapolacja.</b> Poza zakresem prób {st(Math.min(p.v1, p.v2))}–{st(Math.max(p.v1, p.v2))} m/min: {poza.map(([n, v]) => `${n} (${f(v, 0)})`).join(", ")}. Sprawdź to osobną próbą.</p>}
            {ok && <p className="calc-range">Wynik nie określa dopuszczalnej nastawy. Sprawdź zakres płytki, moc i obroty maszyny oraz jakość części.</p>}
          </>}
          <div className="fig-ws"><div className="ia-akcje"><button type="button" className="ia-play" onClick={() => { setP(START); setNr((n) => n + 1); }}>Wróć do przykładu</button></div></div>
        </section>
        <section className="calc-card calc-formulas kal-sz"><h2 className="calc-h">Jak to policzono</h2>
          {s.ok && o && !zaDuzo ? <>
            <Wz label="Koszt wykorzystanej krawędzi" f={String.raw`K_n &= \frac{\text{cena płytki}}{\text{krawędzie wykorzystane}}`} sub={String.raw`&= \frac{${tx(p.cena)}}{${tx(p.kw)}} = \mathbf{${tx(Kn, 2)}}\ \text{zł}`} />
            {t === "proby" && <Wz label="Wykładnik" f={String.raw`m &= \frac{\ln(v_1 / v_2)}{\ln(T_2 / T_1)}`} sub={String.raw`&= \frac{\ln(${tx(p.v1)} / ${tx(p.v2)})}{\ln(${tx(p.T2)} / ${tx(p.T1)})} = \mathbf{${tx(s.m, 4)}}`} />}
            <Wz label="Trwałość dla najniższego kosztu" f={String.raw`T_e &= \left(\tfrac{1}{m} - 1\right)\left(t_z + \tfrac{K_n}{K_o}\right)`} sub={String.raw`&= ${tx(o.wsp)} \cdot \left(${tx(p.tz)} + \tfrac{${tx(Kn)}}{${tx(p.st / 60)}}\right) \\[0.4em] &= \mathbf{${tx(o.Te, 2)}}\ \text{min}`} />
            <Wz label="Prędkość dla najniższego kosztu" f={String.raw`v_e &= \frac{C}{T_e^{\,m}}`} sub={String.raw`&= \mathbf{${tx(o.ve, 1)}}\ \text{m/min}`} />
            <Wz label="Trwałość dla największej wydajności" f={String.raw`T_w &= \left(\tfrac{1}{m} - 1\right) t_z`} sub={String.raw`&= ${tx(o.wsp)} \cdot ${tx(p.tz)} = \mathbf{${tx(o.Tw, 2)}}\ \text{min}`} />
          </> : <p className="calc-range">Dla tych danych model nie ma rozwiązania.</p>}
        </section>
        <section className="calc-card kal-sz"><h2 className="calc-h">Granice modelu</h2>
          <ul className="kal-lista"><li>Stały posuw, głębokość i kryterium. Zmienia się tylko prędkość.</li><li>Dwie próby wyznaczają prostą, ale nie potwierdzają, że model pasuje. Do tego potrzeba kolejnych prób.</li><li>Czas na część obejmuje skrawanie i średni udział wymiany. Bez zamocowania, dojazdów i pomiaru.</li><li>Liczba części to wynik obliczeń. Limit wymiany ustala się z prób i kontroli, bo krawędzie mają rozrzut.</li></ul>
          <p className="calc-range">Model wyjaśnia lekcja <Link href="/technologia/proces/trwalosc-ostrza">Trwałość ostrza</Link>.</p>
        </section>
        {children}
      </div>
    </div>
  );
}
