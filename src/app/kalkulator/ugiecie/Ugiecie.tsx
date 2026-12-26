"use client";
/* Kalkulator ugięcia (raport 01–09, 07.L03, E1d): sześć przypadków z własnymi warunkami brzegowymi. Rachunki: lib/ugiecie.ts. */
import { Noz } from "@/components/fig-narzedzia";
import { useId, useState, type ReactNode } from "react";
import Link from "next/link";
import PageHead from "@/components/ui/PageHead";
import { Fig, T } from "@/components/fig";
import Strz from "@/components/sily/Strz";
import { Odtworz, Przyciski, Przywroc, Suwak, useClock } from "@/components/sterowanie";
import { belka, iKolo, iProst, liczba, ostrzezenia, podSila, powiekszenie, zmianaOtworu, type Podparcie, type Przypadek } from "@/lib/ugiecie";
import { Field, Out, StaleNote, Wz } from "../pola";
import { doTex } from "../wz";

const r1 = (x: number) => Math.round(x * 10) / 10;
const CASE: { k: Przypadek; n: string; lead: string }[] = [
  { k: "uchwyt", n: "wałek w uchwycie", lead: "Wałek zamocowany z jednej strony, drugi koniec wolny." },
  { k: "kiel", n: "wałek z kłem", lead: "Wałek w uchwycie, podparty kłem na drugim końcu." },
  { k: "kly", n: "wałek w kłach", lead: "Wałek podparty na obu końcach, bez utwierdzenia." },
  { k: "scianka", n: "cienka ścianka", lead: "Ścianka zamocowana tylko u dołu, siła przy górnej krawędzi." },
  { k: "wytaczak", n: "wytaczak", lead: "Trzonek zamocowany w oprawce. Siły działają na ostrze." },
  { k: "frez", n: "frez", lead: "Frez trzpieniowy w oprawce, siła na końcu." },
];
type Dane = Record<"d" | "L" | "F" | "Fc" | "D" | "b" | "E", number>;
const START: Record<Przypadek, Dane> = {
  uchwyt: { d: 20, L: 100, F: 100, Fc: 0, D: 0, b: 0, E: 210000 }, kiel: { d: 20, L: 200, F: 100, Fc: 0, D: 0, b: 0, E: 210000 }, kly: { d: 20, L: 200, F: 100, Fc: 0, D: 0, b: 0, E: 210000 },
  scianka: { d: 3, L: 30, F: 50, Fc: 0, D: 0, b: 50, E: 70000 }, wytaczak: { d: 16, L: 64, F: 80, Fc: 200, D: 30, b: 0, E: 206843 }, frez: { d: 8, L: 40, F: 100, Fc: 0, D: 0, b: 0, E: 551581 },
};
const MOD_CZ: [number, string][] = [[210000, "stal, 210 000 (przyjęte)"], [70000, "aluminium 6082, 70 000"]];
const MOD_NARZ: [number, string][] = [[206843, "stal, 206 843"], [330948, "metal ciężki, 330 948"], [551581, "węglik, 551 581"]];
const um = (mm: number) => liczba(mm * 1000);
const tx = (v: number) => doTex(v);
/** podstawa potęgi: zapis z potęgą dziesięciu albo z odstępem w nawiasie */
const pot = (v: number, cyfr = 6) => { const t = doTex(v, cyfr); return t.includes("\\") ? `(${t})` : t; };
/** wiersz wyniku: w mm i w µm; mikrometry tak samo zaokrąglone jak w panelu „Wynik” */
const wynikTex = (mm: number) => { const v = mm * 1000, a = Math.abs(v); return a > 0 && (a < 0.001 || a >= 1e6) ? doTex(v, 3) : liczba(v).replace(",", "{,}").replace("−", "-"); };
const wynik = (mm: number) => String.raw`&= ${doTex(mm, 4)}\ \text{mm} = \mathbf{${wynikTex(mm)}}\ \mu\text{m}`;

export default function Ugiecie({ children }: { children?: ReactNode }) {
  const id = useId(), [k, setK] = useState<Przypadek>("uchwyt"), [dane, setDane] = useState(START), [u, setU] = useState(1), [odp, setOdp] = useState("od"), [bad, setBad] = useState<Record<string, boolean>>({}), [wz, setWz] = useState<{ opis: string; d: number } | null>(null), [t0, setT0] = useState({ t: 0, u: 1 });
  const [ref, czas, play, setPlay] = useClock(), [nr, setNr] = useState(0); // nr: powrót do przykładu tworzy pola od nowa
  const p = dane[k], ust = (x: keyof Dane) => (v: number) => setDane((s) => ({ ...s, [k]: { ...s[k], [x]: v } })), onValid = (i: string, ok: boolean) => setBad((b) => (b[i] === !ok ? b : { ...b, [i]: !ok }));
  const walek = k === "uchwyt" || k === "kiel" || k === "kly", narz = k === "wytaczak" || k === "frez", stale = Object.entries(bad).some(([i, v]) => v && i.startsWith(`${k}-`));
  const uMax = k === "kiel" || k === "kly" ? 0.98 : 1, fala = (x: number) => { const m = ((x % 2) + 2) % 2; return m > 1 ? 2 - m : m; };
  const un = walek ? Math.min(uMax, Math.max(0.02, play ? fala(t0.u + (czas - t0.t) / 6) : u)) : 1, a = un * p.L, pod: Podparcie = walek ? (k as Podparcie) : "uchwyt";
  const I = k === "scianka" ? iProst(p.b, p.d) : iKolo(p.d), EI = p.E * I, del = podSila(pod, a, p.L, p.F, EI), delC = k === "wytaczak" ? podSila("uchwyt", p.L, p.L, p.Fc, EI) : 0;
  const blad = (d: number) => (walek ? 2 * d : d), dOtw = k === "wytaczak" ? zmianaOtworu(p.D, del, delC) : 0, max = k === "kiel" || k === "kly" ? Array.from({ length: 401 }, (_, i) => i / 400).reduce((m, x) => { const d = podSila(pod, x * p.L, p.L, p.F, EI); return d > m.d ? { d, x } : m; }, { d: 0, x: 0 }) : null;
  const uwagi = [...ostrzezenia(p.L, p.d, Math.max(del, delC), k === "kiel" || k === "kly"), ...(k === "wytaczak" && p.d >= p.D ? ["Trzonek nie mieści się w otworze. Sprawdź średnice."] : []), ...(k === "scianka" && p.b < p.L ? ["Pasek jest węższy niż wysokość ścianki. Sąsiedni materiał usztywnia taki pasek, więc prawdziwe ugięcie może być mniejsze."] : [])];
  const wybor = (v: string) => { setPlay(false); setK(v as Przypadek); setU(v === "uchwyt" ? 1 : 0.6); }, mod = narz ? MOD_NARZ : MOD_CZ, naz = CASE.find((c) => c.k === k)!;
  const pole = (x: keyof Dane, label: string, unit: string, maxV: number) => <Field key={`${nr}-${k}-${x}`} id={`${k}-${x}`} label={label} unit={unit} value={p[x]} onChange={ust(x)} rule={{ min: 0, max: maxV }} onValid={onValid} />;
  const wpl = k === "wytaczak" ? (dOtw < 0 ? "Otwór mniejszy o" : "Otwór większy o") : walek ? "Średnica większa o" : k === "scianka" ? "Ścianka grubsza o" : odp === "od" ? "Naddatek na ściance" : "Podcięcie ścianki", wplV = Math.abs(k === "wytaczak" ? dOtw : blad(del));

  /* ── rysunek ── */
  const pion = k === "scianka", dl = pion ? 104 : 240, sk = dl / p.L, g = Math.min(pion ? 14 : 24, Math.max(5, (p.d * sk) / 2)), m = powiekszenie(del, sk, narz ? 18 : 26), zwrot = k === "frez" && odp === "do" ? -1 : 1, wys = k === "wytaczak" ? 24 : 0, X0 = pion ? 170 : 58, Y0 = pion ? 150 : 88;
  const P = (s: number, v: number): [number, number] => (pion ? [r1(X0 - v), r1(Y0 - s * dl)] : [r1(X0 + s * dl), r1(Y0 - v)]), ug = (s: number) => zwrot * belka(pod, s * p.L, a, p.L, p.F, EI) * sk * m;
  const lin = (f: (s: number) => number, od = 0, do_ = 1) => Array.from({ length: 41 }, (_, i) => { const s = od + ((do_ - od) * i) / 40; return P(s, f(s)).join(" "); });
  const obrys = (f: (s: number) => number) => `M${[...lin((s) => f(s) + g), ...lin((s) => f(s) - g, 1, 0)].join("L")}Z`, w = P(un, ug(un) - g - wys), n0 = P(un, -g - wys), xk = X0 + dl;
  /* ── wykres: błąd wzdłuż wałka albo wpływ wysięgu ── */
  const yk = (s: number) => (walek ? blad(podSila(pod, s * p.L, p.L, p.F, EI)) : Math.abs(k === "wytaczak" ? zmianaOtworu(p.D, podSila("uchwyt", s * 1.5 * p.L, s * 1.5 * p.L, p.F, EI), podSila("uchwyt", s * 1.5 * p.L, s * 1.5 * p.L, p.Fc, EI)) : podSila("uchwyt", s * 1.5 * p.L, s * 1.5 * p.L, p.F, EI)));
  const top = Math.max(max ? blad(max.d) : yk(1), 1e-12), WX = (s: number) => r1(58 + s * 240), WY = (v: number) => r1(270 - (v / top) * 62), sM = walek ? un : 1 / 1.5;

  return (
    <div className="calc-page kal">
      <PageHead title="Kalkulator ugięcia" lead="Ile ugnie się wałek, ścianka albo narzędzie i jak zmieni to wymiar." crumbs={[{ href: "/", label: "Pulpit" }, { href: "/kalkulator", label: "Kalkulatory" }, { label: "Ugięcie" }]} />
      <Przyciski radio label="Przypadek" v={k} set={wybor} items={CASE.map((c) => [c.k, c.n])} />
      <div className="kal-uklad">
        <section className="calc-card kal-in"><h2 className="calc-h">Dane</h2>
          <p className="calc-range">{naz.lead}</p>
          <div className="calc-grid">
            {k === "scianka" ? <>{pole("d", "Grubość t", "mm", 100)}{pole("L", "Wysokość H", "mm", 500)}{pole("b", "Szerokość paska b", "mm", 2000)}{pole("F", "Siła na pasek Fn", "N", 50000)}</>
              : <>{pole("d", k === "frez" ? "Średnica do modelu d" : k === "wytaczak" ? "Średnica trzonka d" : "Średnica wałka d", "mm", 500)}{pole("L", walek ? "Długość L" : "Wysięg L", "mm", 3000)}{pole("F", k === "frez" ? "Siła prostopadła do ścianki" : "Siła promieniowa Fp", "N", 50000)}</>}
            {k === "wytaczak" && <>{pole("Fc", "Siła główna Fc", "N", 50000)}{pole("D", "Średnica otworu D", "mm", 2000)}</>}
            {pole("E", "Moduł Younga E", "N/mm²", 1000000)}
          </div>
          <Przyciski radio label="Materiał, moduł E w N/mm²" v={String(p.E)} set={(v) => ust("E")(Number(v))} items={mod.map(([e, n]) => [String(e), n])} />
          {k === "frez" && <><Przyciski radio label="Zwrot siły" v={odp} set={setOdp} items={[["od", "siła odpycha frez od ścianki"], ["do", "siła wciąga frez w ściankę"]]} /><p className="calc-range">Rowki osłabiają frez. Orientacyjnie do modelu bierze się 80% średnicy części skrawającej.</p></>}
          {k === "scianka" && <p className="calc-range">Siła ma działać na całej szerokości b. Siła punktowa na długiej ściance wymaga innego modelu.</p>}
        </section>

        <div className="kal-fig">
          <Fig bezOpisow id="kug" title={naz.n[0].toUpperCase() + naz.n.slice(1)} h={304}
            legend={[["cons", "kształt bez obciążenia"], ["acc", walek ? "błąd średnicy" : "wpływ na wymiar"]]}
            caption={<>Ugięcie na rysunku powiększone {liczba(m).replace(/,0+$/, "")} razy względem długości. Grubość jest umowna.</>}
            notes={walek ? <div className="wzor-suwaki fig-ws">
              <div className="ws-rows"><Suwak id={`${id}-a`} n="Położenie noża" sym="a" min={2} max={Math.round(uMax * 100)} step={1} v={Math.round(un * 100)} set={(v) => { setPlay(false); setU(v / 100); }} txt={`${liczba(a)} mm`} /></div>
              <div className="ia-akcje"><Odtworz play={play} set={(v) => { if (v) setT0({ t: czas, u: un }); else setU(un); setPlay(v); }} />{k === "kiel" || k === "kly" ? <button type="button" className="ia-play" onClick={() => { setPlay(false); setU(max!.x); }}>Największy błąd</button> : null}</div>
            </div> : undefined}>
            {(c) => (
              <g ref={ref}>
                {pion ? <rect x={90} y={150} width={180} height={26} fill={c.hatch} className="p-con" /> : k === "kly" ? <path d={`M58 88l-20 -14h-18v28h18z`} className="cutter" /> : <path d="M14 52H58V124H14Z" fill={c.hatch} className="p-con" />}
                {(k === "kiel" || k === "kly") && <path d="M298 88l20 -14h22v28h-22z" className="cutter" />}
                {narz && <path d={k === "frez" ? `M${lin((s) => ug(s) - g, 0.62, 1).join("L")}V${w[1] - 10}H352V168H${P(0.62, 0)[0]}Z` : `M${xk - 92} ${w[1]}H${xk}V${w[1] - 9}H352V168H${xk - 92}Z`} fill={c.hatch} className="p-con" />}
                {narz && <line x1={k === "frez" ? P(0.62, 0)[0] : xk - 92} x2={352} y1={n0[1]} y2={n0[1]} className="p-cons" />}
                <path d={obrys(() => 0)} className="p-cons" fill="none" /><path d={obrys(ug)} className={narz ? "cutter" : "kal-cz"} />
                {walek && <Noz typ="zgrubny" przod tip={[w[0], w[1]]} s={1.5} dl={32} kraw={0} />}
                {k === "wytaczak" && <path d={`M${xk} ${w[1]}l-4 ${-wys - 4}h-16v${wys - 4}z`} className="cutter" />}
                {pion && <path d={`M${r1(w[0])} ${r1(w[1] - 2)}h26v48h-26z`} className="cutter" opacity={0.9} />}
                {pion ? <Strz od={[w[0] + 70, w[1] + 8]} w={[-40, 0]} k="p" t={undefined} gr={3} /> : <Strz od={walek ? [w[0] - 18, w[1] + 40] : [xk + 30, w[1] - (zwrot > 0 ? 16 : 52)]} w={[0, walek ? -34 : -36 * zwrot]} k="p" t={undefined} gr={3} />}
                <T x={pion ? w[0] + 76 : walek ? w[0] - 24 : xk + 38} y={pion ? w[1] + 12 : walek ? w[1] + 30 : w[1] - 30} anchor={pion || !walek ? "start" : "end"} cls="t-b">{pion ? "Fn" : walek ? "Fp′" : k === "frez" ? "F" : "Fp"}</T>
                <path d={pion ? `M${n0[0]} ${n0[1] - 12}H${w[0]}` : `M${n0[0]} ${n0[1]}V${w[1]}`} className="p-acc thick" />
                <T x={pion ? 14 : 180} y={pion ? 60 : 24} anchor={pion ? "start" : "middle"} cls="t-sm">{pion ? "pomiar: grubość ścianki ↔" : walek ? "pomiar: średnica, w kierunku siły ↕" : k === "wytaczak" ? "pomiar: średnica otworu ↕" : "pomiar: położenie ścianki ↕"}</T>
                <line x1={58} x2={310} y1={270} y2={270} className="ax" markerEnd={c.a("dim")} /><line x1={58} x2={58} y1={270} y2={196} className="ax" markerEnd={c.a("dim")} />
                <path d={Array.from({ length: 81 }, (_, i) => `${i ? "L" : "M"}${WX(i / 80)} ${WY(yk(i / 80))}`).join("")} className="p-acc thick" fill="none" />
                <line x1={WX(sM)} x2={WX(sM)} y1={270} y2={WY(yk(sM))} className="p-cons" /><circle cx={WX(sM)} cy={WY(yk(sM))} r={4.5} className="p-fill-acc" />
                <T x={54} y={212} anchor="end" cls="t-tick">{um(top)}</T><T x={54} y={274} anchor="end" cls="t-tick">0</T><T x={66} y={194} cls="t-ax">{walek ? "błąd średnicy, µm" : "wpływ na wymiar, µm"}</T>
                <T x={58} y={284} anchor="middle" cls="t-tick">0</T><T x={298} y={284} anchor="middle" cls="t-tick">{liczba(walek ? p.L : 1.5 * p.L)}</T><T x={310} y={299} anchor="end" cls="t-ax">{walek ? (k === "kly" ? "położenie noża, mm" : "odległość noża od uchwytu, mm") : pion ? "wysokość ścianki, mm" : "wysięg, mm"}</T>
              </g>
            )}
          </Fig>
        </div>

        <section className="calc-card calc-side kal-out"><h2 className="calc-h">Wynik</h2><StaleNote show={stale} />
          <div className="calc-outs">
            <Out big label={k === "wytaczak" ? "Odsunięcie ostrza od Fp" : "Ugięcie pod siłą"} value={um(del)} unit="µm" stale={stale} />
            <Out big label={wpl} value={um(wplV)} unit="µm" stale={stale} />
            {k === "wytaczak" && <Out label="Ugięcie od Fc" value={um(delC)} unit="µm" stale={stale} />}
            {max && <Out label="Największy błąd średnicy" value={um(blad(max.d))} unit="µm" stale={stale} />}
            {max && <Out label={k === "kly" ? "w odległości od lewego kła" : "w odległości od uchwytu"} value={liczba(max.x * p.L)} unit="mm" stale={stale} />}
            <Out label="Moment bezwładności I" value={liczba(I)} unit="mm⁴" stale={stale} />
            <Out label={pion ? "Wysokość do grubości" : narz ? "Wysięg do średnicy" : "Długość do średnicy"} value={liczba(p.L / p.d)} unit=": 1" stale={stale} />
          </div>
          {!stale && uwagi.map((x) => <p key={x} className="note note-warn">{x}</p>)}
          <div className="fig-ws"><div className="ia-akcje"><button type="button" className="ia-play" disabled={stale} onClick={() => setWz({ opis: `${naz.n}, ${pion ? "t" : "d"} ${liczba(p.d)}, L ${liczba(p.L)} mm`, d: del })}>Zapamiętaj jako wariant 1</button><Przywroc onClick={() => { setPlay(false); setDane((s) => ({ ...s, [k]: START[k] })); setU(k === "uchwyt" ? 1 : 0.6); setNr((n) => n + 1); }} /></div></div>
          {wz && !stale && <p className="calc-range" aria-live="polite">Ugięcie względem wariantu 1 ({wz.opis}): <b>{liczba(del / wz.d)}×</b>, zmiana o <b>{liczba((del / wz.d - 1) * 100)}%</b>.</p>}
        </section>

        <section className="calc-card calc-formulas kal-sz"><h2 className="calc-h">Jak to policzono</h2>
          {pion ? <Wz label="Moment bezwładności" f={String.raw`I &= \frac{b \cdot t^3}{12}`} sub={String.raw`&= \frac{${tx(p.b)} \cdot ${pot(p.d)}^3}{12} = \mathbf{${doTex(I, 4)}}\ \text{mm}^4`} />
            : <Wz label="Moment bezwładności" f={String.raw`I &= \frac{\pi \cdot d^4}{64}`} sub={String.raw`&= \frac{\pi \cdot ${pot(p.d)}^4}{64} = \mathbf{${doTex(I, 4)}}\ \text{mm}^4`} />}
          {k === "kiel" ? <Wz label="Ugięcie pod nożem, uchwyt i kieł (b = L − a)" f={String.raw`\delta &= \frac{F \cdot a^3 \cdot b^2 \cdot (3L + b)}{12 \cdot E \cdot I \cdot L^3}`} sub={String.raw`&= \frac{${tx(p.F)} \cdot ${pot(a)}^3 \cdot ${pot(p.L - a)}^2 \cdot (3 \cdot ${tx(p.L)} + ${tx(p.L - a)})}{12 \cdot ${tx(p.E)} \cdot ${doTex(I, 4)} \cdot ${pot(p.L)}^3} \\ ${wynik(del)}`} />
            : k === "kly" ? <Wz label="Ugięcie pod nożem, dwie podpory (b = L − a)" f={String.raw`\delta &= \frac{F \cdot a^2 \cdot b^2}{3 \cdot E \cdot I \cdot L}`} sub={String.raw`&= \frac{${tx(p.F)} \cdot ${pot(a)}^2 \cdot ${pot(p.L - a)}^2}{3 \cdot ${tx(p.E)} \cdot ${doTex(I, 4)} \cdot ${tx(p.L)}} \\ ${wynik(del)}`} />
              : <Wz label={pion ? "Ugięcie górnej krawędzi" : walek ? "Ugięcie pod nożem" : k === "wytaczak" ? "Odsunięcie ostrza od siły Fp" : "Ugięcie ostrza"} f={String.raw`\delta${k === "wytaczak" ? "_p" : ""} &= \frac{F${k === "wytaczak" ? "_p" : ""} \cdot ${pion ? "H" : walek ? "a" : "L"}^3}{3 \cdot E \cdot I}`} sub={String.raw`&= \frac{${tx(p.F)} \cdot ${pot(walek ? a : p.L)}^3}{3 \cdot ${tx(p.E)} \cdot ${doTex(I, 4)}} \\ ${wynik(del)}`} />}
          {walek && <Wz label="Błąd średnicy" f={String.raw`\Delta D &= 2 \cdot \delta`} sub={String.raw`&= 2 \cdot ${doTex(del, 4)}\ \text{mm} = \mathbf{${wynikTex(2 * del)}}\ \mu\text{m}`} />}
          {k === "wytaczak" && <><Wz label="Ugięcie od siły głównej Fc" f={String.raw`\delta_c &= \frac{F_c \cdot L^3}{3 \cdot E \cdot I}`} sub={String.raw`&= \frac{${tx(p.Fc)} \cdot ${pot(p.L)}^3}{3 \cdot ${tx(p.E)} \cdot ${doTex(I, 4)}} \\ ${wynik(delC)}`} />
            <Wz label="Zmiana średnicy otworu (R = D / 2)" f={String.raw`\Delta D &= 2 \cdot \left(\sqrt{(R - \delta_p)^2 + \delta_c^2} - R\right)`} sub={String.raw`&= 2 \cdot \left(\sqrt{${pot(p.D / 2 - del)}^2 + ${pot(delC, 3)}^2} - ${tx(p.D / 2)}\right) \\ ${wynik(dOtw)}`} /></>}
        </section>

        <section className="calc-card kal-sz"><h2 className="calc-h">Co oznacza wynik</h2>
          <ul className="kal-lista">
            {walek && <><li>Nóż odpycha wałek o δ. Wałek się obraca, więc naddatek δ zostaje na całym obwodzie, a średnica rośnie o 2δ.</li><li>{k === "uchwyt" ? "Błąd rośnie w stronę wolnego końca. Powstaje stożek." : "Błąd jest największy między podporami. Powstaje baryłka."}</li></>}
            {k === "scianka" && <li>Frez odpycha ściankę o δ, a potem ścianka wraca. U góry zostaje naddatek δ, u dołu prawie żaden.</li>}
            {k === "wytaczak" && <><li>O średnicy decyduje głównie odsunięcie od siły promieniowej Fp. Zmniejsza otwór prawie o 2δ.</li><li>Ugięcie od Fc jest styczne do otworu. Bywa większe, ale średnicę zmienia tylko trochę.</li></>}
            {k === "frez" && <li>Na położenie ścianki wpływa siła do niej prostopadła. Siła wzdłuż ścianki ugina frez, ale jej nie przesuwa.</li>}
            <li>Wynik obejmuje tylko sam {pion ? "element" : narz ? "trzonek" : "wałek"}. {narz ? "Oprawka, wrzeciono i mocowanie" : pion ? "Mocowanie i narzędzie" : "Uchwyt, kieł, nóż i maszyna"} też się poddają, więc prawdziwe ugięcie bywa większe.</li>
            <li>Model jest statyczny i zakłada stałą siłę. Nie przewiduje drgań ani chropowatości.</li>
          </ul>
          <p className="calc-range">Skąd biorą się siły i które działają w danym kierunku, wyjaśnia lekcja <Link href="/technologia/proces/sily-skrawania">Siły skrawania</Link>. Wpływ wysięgu pokazuje artykuł <Link href="/technologia/mocowanie/bicie-i-wysieg">Bicie i wysięg</Link>.</p>
        </section>
        {children}
      </div>
    </div>
  );
}
