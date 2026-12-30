"use client";
/* Kalkulator „Wiertło pod gwint” (SEO-09): gwintownik skrawający i wygniatak, granice 6H, głębokości Z. Rachunki: lib/otwor-gwint.ts. */
import { useState, type ReactNode } from "react";
import Link from "next/link";
import PageHead from "@/components/ui/PageHead";
import { Przyciski, Przywroc } from "@/components/sterowanie";
import { glebokosci, GWINTY, gwintPo, type Narzedzie, ocen, oznaczenie, odchylka, polozenie, wysokoscZwoju, zakres, type Zakres } from "@/lib/otwor-gwint";
import { CodeOut } from "../KodG";
import { Field, Out, pl, StaleNote, Wz } from "../pola";
import { doTex } from "../wz";
import { GlebokoscFig, ZwojFig } from "./Rysunki";

const st = (v: number, d = 3) => pl(Math.round(v * 10 ** d) / 10 ** d), minus = (v: number) => st(v, 2).replace("-", "−"), tx = (v: number) => doTex(v);
/** Zwoje nakroju: górna wartość zakresu formy B, C i E (Walter, s. C 20). */
const NAKROJ: Record<string, number> = { B: 5, C: 3, E: 2 };
const START = { id: "M8", n: "skrawa" as Narzedzie, w: 6.8, przelot: true, h: 15, phi: 118, nak: "B", luz: 1.5, obr: 500 };
/** Gwinty, o które pyta się najczęściej (Search Console, 2026-12-30): odpowiedź na początku strony. */
const CZESTE = ["M3", "M4", "M5", "M6", "M8", "M10", "M12", "M16"];
type Stan = typeof START;
const poWyborze = (s: Stan): Stan => { const z = zakres(gwintPo(s.id), s.n); return { ...s, w: z?.w ?? gwintPo(s.id).w }; };

function Werdykt({ s, z, P }: { s: Stan; z: Zakres; P: number }) {
  const o = ocen(s.w, z, P), t = odchylka(P), d = pl(s.w), wyg = s.n === "wygniata";
  if (o === "male") return <p className="note note-warn"><b>⌀{d} jest za małe</b> o {st(z.od - s.w)} mm. {wyg ? "Im mniejszy otwór, tym większy moment i krótsza trwałość wygniataka." : "Gwintownik skrawa wtedy także na średnicy wewnętrznej, a ryzyko złamania rośnie."}</p>;
  if (o === "duze") return <p className="note note-warn"><b>⌀{d} jest za duże</b> o {st(s.w - z.do_)} mm. {wyg ? "Średnica wewnętrzna gwintu urośnie co najmniej o dwa razy tyle. Sprawdź ją sprawdzianem." : "Zwoje wyjdą niższe, niż dopuszcza 6H."}</p>;
  if (o === "blisko") return <p className="note note-warn"><b>⌀{d} mieści się</b>, ale do górnej granicy zostaje {st(z.do_ - s.w)} mm. Otwór większy od wiertła o {pl(t)} mm wyjdzie poza 6H. Zmierz pierwszy otwór.</p>;
  return <p className="note ogw-ok"><b>⌀{d} pasuje.</b> {wyg ? "Mieści się w zakresie otworu pod wygniatak." : `Leży na ${st(100 * polozenie(s.w, z), 0)}% tolerancji 6H.`} O wyniku decyduje zmierzony otwór, nie średnica wiertła.</p>;
}

function Tabela({ zwykle, wybrany, wybierz }: { zwykle: boolean; wybrany: string; wybierz: (id: string) => void }) {
  return (
    <div className="kal-tab ogw-tab"><table>
      <caption className="sr-only">{zwykle ? "Gwinty metryczne zwykłe" : "Gwinty metryczne drobnozwojne"}: wiertło pod gwintownik i wygniatak [mm]</caption>
      <thead><tr><th scope="col">Gwint</th><th scope="col">Wiertło</th><th scope="col">D₁ min</th><th scope="col">D₁ max</th><th scope="col">Wygniatak</th></tr></thead>
      <tbody>{GWINTY.filter((g) => g.zwykly === zwykle).map((g) => { const z = zakres(g, "skrawa")!, y = zakres(g, "wygniata"); return (
        <tr key={g.id} className={g.id === wybrany ? "is-on" : undefined}>
          <th scope="row"><button type="button" aria-pressed={g.id === wybrany} onClick={() => wybierz(g.id)}>{oznaczenie(g)}</button></th>
          <td><b>{pl(g.w)}</b></td><td>{z.od.toFixed(3).replace(".", ",")}</td><td>{z.do_.toFixed(3).replace(".", ",")}</td><td>{y ? <>{pl(y.w)}{y.skad === "regula" && "*"}</> : "–"}</td>
        </tr>
      ); })}</tbody>
    </table></div>
  );
}

export default function OtworGwint({ children }: { children?: ReactNode }) {
  const [s, setS] = useState(START), [bad, setBad] = useState<Record<string, boolean>>({}), [nr, setNr] = useState(0); // nr: powrót do przykładu tworzy pola od nowa
  const onValid = (i: string, ok: boolean) => setBad((b) => (b[i] === !ok ? b : { ...b, [i]: !ok })), stale = Object.values(bad).some(Boolean);
  const g = gwintPo(s.id), z = zakres(g, s.n), wyg = s.n === "wygniata", nz = NAKROJ[s.nak], P = g.P;
  const q = glebokosci({ h: s.h, przelot: s.przelot, P, w: s.w, phi: s.phi, nz, luz: s.luz }), F = s.obr * P, z6 = zakres(g, "skrawa")!;
  /** zmiana średnicy spoza pola: pole z błędnym wpisem powstaje od nowa, inaczej zostałby w nim stary tekst */
  const noweWiertlo = (f: (x: Stan) => Stan) => { if (bad["ogw-w"]) setNr((x) => x + 1); setS(f); };
  const wybierz = (id: string) => noweWiertlo((x) => poWyborze({ ...x, id }));
  const pole = (k: "w" | "h" | "luz" | "obr", label: string, unit: string, max: number, o: { int?: boolean; minIncl?: boolean } = {}) => <Field key={`${nr}-${k}`} id={`ogw-${k}`} label={label} unit={unit} value={s[k]} onChange={(v) => setS((x) => ({ ...x, [k]: v }))} rule={{ min: 0, max, ...o }} onValid={onValid} />;
  const zn = (v: number) => v.toFixed(2).replace(/0+$/, "").replace(/\.$/, ".");
  const kod = [`(WIERTLO FI${s.w})`, `G99 G81 X_ Y_ Z${zn(q.zW)} R2. F_`, "G80", `(${wyg ? "WYGNIATAK" : "GWINTOWNIK"} M${g.D}X${P})`, `S${s.obr} M03`, `G99 G84 X_ Y_ Z${zn(q.zG)} R5. F${zn(F).replace(/\.$/, "")}`, "G80"].join("\n");

  return (
    <div className="calc-page kal ogw">
      <PageHead title="Wiertło pod gwint" lead="Średnica otworu pod gwintownik i wygniatak dla gwintów M3–M39, granice 6H i głębokość wiercenia." crumbs={[{ href: "/", label: "Pulpit" }, { href: "/kalkulator", label: "Kalkulatory" }, { label: "Wiertło pod gwint" }]} />
      <section className="ogw-szybko" aria-labelledby="ogw-szybko">
        <h2 id="ogw-szybko" className="calc-h">Jakie wiertło pod gwint?</h2>
        <ul>{CZESTE.map((id) => { const x = gwintPo(id); return <li key={id}><button type="button" aria-pressed={id === s.id} onClick={() => wybierz(id)}><b>{id}</b> <span>⌀{pl(zakres(x, s.n)?.w ?? x.w)} mm</span></button></li>; })}</ul>
        <p className="calc-range">Wiertło pod {wyg ? "wygniatak" : "gwintownik skrawający"}, gwint metryczny zwykły. Dotknij gwintu, a kalkulator pokaże granice i głębokość. Pełna tabela jest niżej.</p>
      </section>
      <div className="kal-uklad">
        <section className="calc-card kal-in"><h2 className="calc-h">Dane</h2>
          <Przyciski radio label="Narzędzie" v={s.n} set={(v) => noweWiertlo((x) => poWyborze({ ...x, n: v as Narzedzie, nak: v === "wygniata" ? "C" : x.przelot ? "B" : "C" }))} items={[["skrawa", "gwintownik skrawający"], ["wygniata", "wygniatak"]]} />
          <div className="calc-grid">
            <label className="calc-field"><span>Gwint</span><select value={s.id} onChange={(e) => wybierz(e.target.value)}>
              <optgroup label="Zwykłe">{GWINTY.filter((x) => x.zwykly).map((x) => <option key={x.id} value={x.id}>{oznaczenie(x)}</option>)}</optgroup>
              <optgroup label="Drobnozwojne">{GWINTY.filter((x) => !x.zwykly).map((x) => <option key={x.id} value={x.id}>{x.id}</option>)}</optgroup></select></label>
            {pole("w", "Wiertło, które masz", "mm", 100)}
          </div>
          <h2 className="calc-h">Głębokość</h2>
          <Przyciski radio label="Otwór" v={s.przelot ? "p" : "n"} set={(v) => setS((x) => ({ ...x, przelot: v === "p", nak: x.n === "wygniata" ? x.nak : v === "p" ? "B" : "C" }))} items={[["p", "przelotowy"], ["n", "nieprzelotowy"]]} />
          <div className="calc-grid">
            {pole("h", s.przelot ? "Grubość ścianki" : "Długość pełnego gwintu", "mm", 500)}
            {pole("luz", s.przelot ? "Wyjście wiertła pod ściankę" : "Luz na wióry pod gwintownikiem", "mm", 100, { minIncl: true })}
            {pole("obr", "Obroty gwintowania", "obr/min", 20000, { int: true })}
          </div>
          <Przyciski radio label="Kąt wierzchołkowy wiertła" v={String(s.phi)} set={(v) => setS((x) => ({ ...x, phi: Number(v) }))} items={[["118", "118°"], ["130", "130°"], ["140", "140°"]]} />
          <Przyciski radio label="Nakrój, do ilu zwojów" v={s.nak} set={(v) => setS((x) => ({ ...x, nak: v }))} items={[["B", "B: 5"], ["C", "C: 3"], ["E", "E: 2"]]} />
        </section>

        <div className="kal-fig">
          {z ? <ZwojFig key={`${g.id}-${s.n}`} g={g} n={s.n} z={z} w={s.w} setW={(w) => noweWiertlo((x) => ({ ...x, w }))} /> : <p className="note note-warn">Dla {g.id} nie ma tu otworu pod wygniatak. Przy skoku powyżej 3 mm wygniatanie ma ograniczenia, a katalogi, z których korzystamy, nie podają tego rozmiaru. Zapytaj producenta narzędzia.</p>}
          <GlebokoscFig g={g} w={s.w} phi={s.phi} nz={nz} h={s.h} luz={s.luz} przelot={s.przelot} wyg={wyg} />
        </div>

        <section className="calc-card calc-side kal-out"><h2 className="calc-h">Wynik: {oznaczenie(g)}, {wyg ? "wygniatak" : "gwintownik skrawający"}</h2><StaleNote show={stale} />
          <div className="calc-outs">
            <Out big label={wyg ? "Wiertło pod wygniatak" : "Wiertło"} value={z ? `⌀${pl(z.w)}` : "brak danych"} unit={z ? "mm" : ""} />
            <Out big label="Posuw G84 przy G94" value={st(F, 1)} unit="mm/min" stale={bad["ogw-obr"]} />
            {z && <><Out label={wyg ? "Otwór od" : "D₁ min, 6H"} value={z.od.toFixed(wyg ? 2 : 3).replace(".", ",")} unit="mm" /><Out label={wyg ? "Otwór do" : "D₁ max, 6H"} value={z.do_.toFixed(wyg ? 2 : 3).replace(".", ",")} unit="mm" /></>}
            <Out label="Koniec wiertła" value={`Z${minus(q.zW)}`} unit="" stale={stale} /><Out label="Koniec gwintownika" value={`Z${minus(q.zG)}`} unit="" stale={stale} />
          </div>
          {z && !stale && <Werdykt s={s} z={z} P={P} />}
          {wyg && z && <p className="calc-range">{z.skad === "regula" ? <>Katalogi, z których korzystamy, nie podają tego rozmiaru. Wartość z reguły D − 0,45 · P, zakres ±{pl(odchylka(P))} mm. Sprawdź ją w katalogu swojego narzędzia.</> : <>Według katalogów: Walter ⌀{pl(g.walter!)}{g.cer && <>, Ceratizit ⌀{pl(g.cer[2])}</>}. {g.cer ? "Zakres otworu podaje Ceratizit." : `Zakres to wiertło Waltera ±${pl(odchylka(P))} mm.`}</>}</p>}
          {!wyg && !stale && s.w >= z6.od && <p className="calc-range">Wysokość zwoju przy tym otworze: <b>{st(100 * wysokoscZwoju(g.D, P, s.w), 0)}%</b> wysokości przy D₁ min.</p>}
          <CodeOut stale={stale} text={kod} />
          <p className="calc-range">W miejsce X, Y i posuwu wiertła wpisz swoje wartości. Głęboki otwór wierć cyklem <Link href="/kody/g81-g83">G83</Link>. Gwintowanie sztywne włącza funkcja podana przez producenta maszyny, na przykład M29.</p>
          <div className="fig-ws"><div className="ia-akcje"><Przywroc onClick={() => { setS(START); setBad({}); setNr((x) => x + 1); }} /></div></div>
        </section>

        <div className="kal-kol">
          <section className="calc-card kal-sz"><h2 className="calc-h">Tabela: gwinty metryczne zwykłe</h2>
            <Tabela zwykle wybrany={s.id} wybierz={wybierz} />
            <p className="calc-range">Wymiary w mm. D₁ to średnica wewnętrzna gwintu w klasie 6H. Dotknij gwintu, żeby wstawić go do kalkulatora. Gwiazdka: wartość z reguły D − 0,45 · P, bez potwierdzenia w katalogu.</p>
          </section>
          <section className="calc-card calc-formulas kal-sz"><h2 className="calc-h">Jak to policzono</h2>
            {wyg ? <Wz label="Otwór pod wygniatak, klasa 6H" f={String.raw`D_o &\approx D - 0{,}45 \cdot P`} sub={String.raw`&= ${tx(g.D)} - 0{,}45 \cdot ${tx(P)} = \mathbf{${tx(g.D - 0.45 * P)}}\ \text{mm}`} />
              : <><Wz label="Wiertło pod gwintownik skrawający" f={String.raw`D_w &\approx D - P`} sub={String.raw`&= ${tx(g.D)} - ${tx(P)} = \mathbf{${tx(g.D - P)}}\ \text{mm}`} />
                <Wz label="Najmniejsza średnica wewnętrzna" f={String.raw`D_{1\,min} &= D - 1{,}082532 \cdot P`} sub={String.raw`&= ${tx(g.D)} - 1{,}082532 \cdot ${tx(P)} \\ &= \mathbf{${tx(z6.od)}}\ \text{mm}`} />
                <Wz label={`Największa średnica wewnętrzna (tolerancja 6H dla skoku ${pl(P)})`} f={String.raw`D_{1\,max} &= D_{1\,min} + T_{D1}`} sub={String.raw`&= ${tx(z6.od)} + ${tx(Number((z6.do_ - z6.od).toFixed(3)))} = \mathbf{${tx(z6.do_)}}\ \text{mm}`} /></>}
            <Wz label="Stożek wiertła" f={String.raw`L_s &= \frac{D_w}{2 \cdot \tan(\varphi / 2)}`} sub={String.raw`&= \frac{${tx(s.w)}}{2 \cdot \tan ${s.phi / 2}^{\circ}} = \mathbf{${doTex(q.stozek, 3)}}\ \text{mm}`} />
            <Wz label="Koniec gwintownika (k: zwoje nakroju)" f={String.raw`Z_g &= -(${s.przelot ? "g" : "l"} + k \cdot P)`} sub={String.raw`&= -(${tx(s.h)} + ${nz} \cdot ${tx(P)}) = \mathbf{${tx(Number(q.zG.toFixed(3)))}}\ \text{mm}`} />
            {s.przelot ? <Wz label="Koniec wiertła" f={String.raw`Z_w &= -(g + \text{luz} + L_s)`} sub={String.raw`&= -(${tx(s.h)} + ${tx(s.luz)} + ${doTex(q.stozek, 3)}) \\ &= \mathbf{${doTex(q.zW, 4)}}\ \text{mm}`} />
              : <Wz label="Koniec wiertła" f={String.raw`Z_w &= -(l + k \cdot P + \text{luz} + L_s)`} sub={String.raw`&= -(${tx(s.h)} + ${nz} \cdot ${tx(P)} + ${tx(s.luz)} + ${doTex(q.stozek, 3)}) \\ &= \mathbf{${doTex(q.zW, 4)}}\ \text{mm}`} />}
            <Wz label="Posuw gwintowania przy G94" f={String.raw`F &= n \cdot P`} sub={String.raw`&= ${tx(s.obr)} \cdot ${tx(P)} = \mathbf{${tx(F)}}\ \text{mm/min}`} />
          </section>
        </div>
        <div className="kal-kol">
          <section className="calc-card kal-sz"><h2 className="calc-h">Na co uważać</h2>
            <ul className="kal-lista">
              <li>Reguła D − P i granice 6H dotyczą gwintów metrycznych ISO. Inną klasę tolerancji, gwint calowy albo rurowy odczytaj z normy.</li>
              <li>W miękkim materiale średnica wewnętrzna po gwintowaniu bywa mniejsza od wiertła. Pierwszy otwór i gwint sprawdź pomiarem.</li>
              <li>Wygniatak nie skrawa. Potrzebuje materiału o wydłużeniu co najmniej około 7%, więc nie nadaje się do żeliwa szarego.</li>
              <li>Przy wygniataniu otwór większy o 0,04 mm zwiększa średnicę wewnętrzną gwintu co najmniej o 0,08 mm. Dlatego zakres otworu jest węższy.</li>
              <li>Górną granicę średnicy wewnętrznej gwintu wygniatanego przyjmuje się według 7H, a dolną według 6H.</li>
              <li>Koniec gwintownika liczony jest od czoła narzędzia bez występu przed nakrojem. Długość nakroju sprawdź na swoim gwintowniku.</li>
            </ul>
            <p className="calc-range">Budowę gwintowników i wygniataka opisuje karta <Link href="/technologia/narzedzia/gwintownik">Gwintownik</Link>, cykl karta <Link href="/kody/g84">G84</Link>. Skąd bierze się 6,8 mm pod M8, pokazuje wpis <Link href="/labs/wiertlo-pod-gwint">Wiertło pod gwint</Link> w GCat Labs.</p>
          </section>
          <section className="calc-card kal-sz"><h2 className="calc-h">Tabela: gwinty metryczne drobnozwojne</h2>
            <Tabela zwykle={false} wybrany={s.id} wybierz={wybierz} />
          </section>
        </div>
        {children}
      </div>
    </div>
  );
}
