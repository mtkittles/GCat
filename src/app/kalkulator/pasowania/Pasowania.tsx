"use client";
/* Kalkulator pasowań ISO 286 (audyt, paczka 6b): średnica i dwa symbole, odchyłki, wymiary graniczne, luz i wcisk. Rachunki: lib/pasowania.ts. */
import { useState, type ReactNode } from "react";
import Link from "next/link";
import PageHead from "@/components/ui/PageHead";
import { Fig, T } from "@/components/fig";
import { Przyciski, Przywroc } from "@/components/sterowanie";
import { brakSymbolu, granice, KLASY, paraZ, pasowanie, podprzedzial, przedzial, TYPOWE, uklad, zapis, type Odchylki, type Rodzaj, type Symbol286 } from "@/lib/pasowania";
import { Field, Out, StaleNote, Wz } from "../pola";

const r1 = (v: number) => Math.round(v * 10) / 10;
/** Odchyłka w µm; połówki przy js zostają. */
const um = (v: number) => String(Math.round(v * 10) / 10).replace(".", ",").replace("-", "−");
const zn = (v: number) => (v > 0 ? "+" : "") + um(v);
/** Wymiar w mm: trzy miejsca, cztery tylko przy połówce mikrometra. */
const mm = (v: number) => v.toFixed(Math.abs(v * 1000 - Math.round(v * 1000)) > 1e-3 ? 4 : 3).replace(".", ",");
const mmS = (v: number) => mm(Math.abs(v) / 1000);
const tx = (v: number) => String(Math.round(v * 1e4) / 1e4).replace(".", "{,}");
const nw = (v: number) => (v < 0 ? `(${tx(v)})` : tx(v));
const [O0, W0] = paraZ("H7/g6")!, START = { D: 40, o: O0, w: W0, zo: null as number | null, zw: null as number | null };
const LITERY = { otwor: Object.keys(KLASY.otwor), walek: Object.keys(KLASY.walek) };

/** Przedziały otworu i wałka na jednej osi, skala dobrana do pasowania. */
function PrzedzialyFig({ D, o, w, so, sw, zo, zw }: { D: number; o: Odchylki; w: Odchylki; so: Symbol286; sw: Symbol286; zo: number; zw: number }) {
  const a = Math.min(0, o.d, w.d), b = Math.max(0, o.g, w.g), k = 168 / Math.max(1, b - a), Y = (v: number) => r1(24 + (b - v) * k);
  // etykieta górnej granicy nad kreską, dolnej pod nią: przy wąskim przedziale nie nachodzą na siebie
  const slup = (x: number, q: Odchylki, s: Symbol286, cls: string, kr: string, zm: number, lewo: boolean) => {
    const y1 = Y(q.g), y2 = Y(q.d), wys = Math.max(1.5, y2 - y1), z = Math.min(b, Math.max(a, (zm - D) * 1000)), lx = lewo ? x - 6 : x + 62, kot = lewo ? "end" as const : "start" as const;
    return <g><rect x={x} y={y1} width={56} height={r1(wys)} className={cls} />
      <T x={lx} y={wys < 14 ? y1 - 1 : y1 + 4} anchor={kot} cls="t-sm t-mono">{zn(q.g)}</T><T x={lx} y={wys < 14 ? r1(y2 + 10) : y2 + 4} anchor={kot} cls="t-sm t-mono">{zn(q.d)}</T>
      <circle cx={x + 28} cy={Y(z)} r={4.5} className={`${kr} zn-kol`} /><T x={x + 28} y={222} anchor="middle" cls="t-b">{zapis(s)}</T></g>;
  };
  return (
    <Fig bezOpisow id="kpas" title={`Przedziały tolerancji ⌀${um(D)} ${zapis(so)}/${zapis(sw)}`} h={232} legend={[["s2", "otwór"], ["s3", "wałek"], ["con", "wymiar nominalny"]]}
      caption={<>Odchyłki w µm od wymiaru nominalnego, skala dobrana do pasowania. Kółka to wymiary Twojej pary.</>}>
      {() => <g>
        <line x1={104} x2={256} y1={Y(0)} y2={Y(0)} className="p-con" />
        {slup(104, o, so, "p-fill-s2", "p-s2", zo, true)}{slup(200, w, sw, "p-fill-s3", "p-s3", zw, false)}
        <T x={98} y={Y(0) + 4} anchor="end" cls="t-sm t-b">{Math.abs(o.d) * k > 14 && Math.abs(o.g) * k > 14 ? "0" : ""}</T>
      </g>}
    </Fig>
  );
}

function WyborSymbolu({ co, s, set }: { co: Rodzaj; s: Symbol286; set: (s: Symbol286) => void }) {
  const naz = co === "otwor" ? "Otwór" : "Wałek", kl = KLASY[co];
  return <>
    <label className="calc-field"><span>{naz}: litera</span><select value={s.lit} onChange={(e) => { const lit = e.target.value; set({ co, lit, kl: kl[lit].includes(s.kl) ? s.kl : kl[lit].reduce((a, b) => (Math.abs(b - s.kl) < Math.abs(a - s.kl) ? b : a)) }); }}>
      {LITERY[co].map((l) => <option key={l} value={l}>{l}</option>)}</select></label>
    <label className="calc-field"><span>{naz}: klasa IT</span><select value={s.kl} onChange={(e) => set({ ...s, kl: Number(e.target.value) })}>{kl[s.lit].map((n) => <option key={n} value={n}>{n}</option>)}</select></label>
  </>;
}

const slowo = (p: { Lmax: number; Lmin: number; rodzaj: string }) => (p.rodzaj === "luźne" ? `luz ${um(p.Lmin)}–${um(p.Lmax)}` : p.rodzaj === "ciasne" ? `wcisk ${um(-p.Lmax)}–${um(-p.Lmin)}` : `luz do ${um(p.Lmax)}, wcisk do ${um(-p.Lmin)}`);

export default function Pasowania({ children }: { children?: ReactNode }) {
  const [s, setS] = useState(START), [bad, setBad] = useState<Record<string, boolean>>({}), [nr, setNr] = useState(0); // nr: powrót do przykładu tworzy pola od nowa
  const onValid = (i: string, ok: boolean) => setBad((b) => (b[i] === !ok ? b : { ...b, [i]: !ok })), stale = !!bad["pas-D"];
  const { D, o: so, w: sw } = s, brak = brakSymbolu(D, so) ?? brakSymbolu(D, sw), p = pasowanie(D, so, sw), go = granice(D, p.otw), gw = granice(D, p.wal);
  const sro = (go.max + go.min) / 2, srw = (gw.max + gw.min) / 2, zo = s.zo ?? Math.round(sro * 1000) / 1000, zw = s.zw ?? Math.round(srw * 1000) / 1000, L = Math.round((zo - zw) * 1e6) / 1000;
  const zmien = (x: Partial<typeof START>) => { if (bad["pas-zo"] || bad["pas-zw"]) setNr((n) => n + 1); setS((q) => ({ ...q, zo: null, zw: null, ...x })); };
  const wG = (v: number, g: { min: number; max: number }) => (v > g.max + 1e-9 ? "za duży" : v < g.min - 1e-9 ? "za mały" : "w granicach"), zStale = stale || !!bad["pas-zo"] || !!bad["pas-zw"];
  const [pa, pb] = przedzial(D), [qa, qb] = podprzedzial(D), ukl = uklad(so, sw), pary = TYPOWE.map((t) => { const [a, b] = paraZ(t)!; return { t, a, b, p: pasowanie(D, a, b) }; });
  const druga = (q: Odchylki, x: Symbol286) => {
    const [G, d] = x.co === "otwor" ? ["ES", "EI"] : ["es", "ei"], naz = x.co === "otwor" ? "otworu" : "wałka", IT = `IT${x.kl}`;
    if (q.podst === "js") return <Wz key={x.co} label={`Odchyłki ${naz} ${zapis(x)}, µm`} f={String.raw`${G}, ${d} &= \pm \frac{${IT}}{2}`} sub={String.raw`&= \pm \frac{${q.T}}{2} = \mathbf{\pm ${tx(q.g)}}`} />;
    return q.podst === "g" ? <Wz key={x.co} label={`Dolna odchyłka ${naz} ${zapis(x)}, µm (górna ${zn(q.g)} z tablicy${q.delta ? `, razem z poprawką Δ = ${um(q.delta)}` : ""})`} f={String.raw`${d} &= ${G} - ${IT}`} sub={String.raw`&= ${tx(q.g)} - ${q.T} = \mathbf{${tx(q.d)}}`} />
      : <Wz key={x.co} label={`Górna odchyłka ${naz} ${zapis(x)}, µm (dolna ${zn(q.d)} z tablicy)`} f={String.raw`${G} &= ${d} + ${IT}`} sub={String.raw`&= ${tx(q.d)} + ${q.T} = \mathbf{${tx(q.g)}}`} />;
  };
  const jest = !brak && !stale;
  return (
    <div className="calc-page kal kpas">
      <PageHead title="Kalkulator pasowań ISO 286" lead="Podaj średnicę i dwa symbole. Dostaniesz odchyłki, wymiary graniczne oraz luz albo wcisk." crumbs={[{ href: "/", label: "Pulpit" }, { href: "/kalkulator", label: "Kalkulatory" }, { label: "Pasowania" }]} />
      <div className="kal-uklad">
        <section className="calc-card kal-in"><h2 className="calc-h">Dane</h2>
          <div className="calc-grid"><Field key={`${nr}-D`} id="pas-D" label="Średnica nominalna" unit="mm" value={D} onChange={(v) => { if (v !== D) zmien({ D: v }); }} rule={{ min: 1, max: 500, minIncl: true }} onValid={onValid} /></div>
          <Przyciski radio label="Typowe pasowania z otworem H" v={(TYPOWE as readonly string[]).includes(`${zapis(so)}/${zapis(sw)}`) ? `${zapis(so)}/${zapis(sw)}` : null} set={(t) => { const [a, b] = paraZ(t)!; zmien({ o: a, w: b }); }} items={TYPOWE.map((t) => [t, t] as const)} />
          <div className="calc-grid kpas-sym"><WyborSymbolu co="otwor" s={so} set={(x) => zmien({ o: x })} /><WyborSymbolu co="walek" s={sw} set={(x) => zmien({ w: x })} /></div>
          {jest && <><h2 className="calc-h">Zmierzona para</h2>
            <p className="calc-range">Wpisz wyniki pomiaru. Na początku stoją tu środki przedziałów.</p>
            <div className="calc-grid kpas-sym">
              <Field key={`${nr}-zo`} id="pas-zo" label="Zmierzony otwór" unit="mm" value={zo} onChange={(v) => { if (v !== zo) setS((q) => ({ ...q, zo: v })); }} rule={{ min: 0, max: 510 }} onValid={onValid} />
              <Field key={`${nr}-zw`} id="pas-zw" label="Zmierzony wałek" unit="mm" value={zw} onChange={(v) => { if (v !== zw) setS((q) => ({ ...q, zw: v })); }} rule={{ min: 0, max: 510 }} onValid={onValid} />
            </div>
            <p className="kpas-para" aria-live="polite">{zStale ? "Popraw zaznaczone pole." : <><b>{L === 0 ? "Wymiary równe, bez luzu i wcisku" : `${L > 0 ? "Luz" : "Wcisk"} ${mmS(L)} mm`}</b>. Otwór {wG(zo, go)}, wałek {wG(zw, gw)}.</>}</p></>}
        </section>

        <div className="kal-fig">{jest ? <PrzedzialyFig D={D} o={p.otw} w={p.wal} so={so} sw={sw} zo={zo} zw={zw} /> : <p className="note note-warn">{brak ?? "Popraw średnicę, żeby zobaczyć przedziały."}</p>}
        <section className="calc-card"><h2 className="calc-h">Ta sama średnica, inne pasowania</h2>
          {jest || (brak && !stale && D >= 1 && D <= 500) ? <table className="pas-tab kpas-lista"><caption>⌀{um(D)}, wartości w µm</caption><thead><tr><th scope="col">Pasowanie</th><th scope="col">Rodzaj</th><th scope="col">Luz albo wcisk</th></tr></thead>
            <tbody>{pary.map(({ t, a, b, p: q }) => <tr key={t} className={t === `${zapis(so)}/${zapis(sw)}` ? "is-on" : undefined}><th scope="row"><button type="button" className="kpas-wyb" onClick={() => zmien({ o: a, w: b })}>{t}</button></th><td>{q.rodzaj}</td><td>{slowo(q)}</td></tr>)}</tbody></table> : <p className="calc-range">Popraw średnicę.</p>}
          <p className="calc-range">Do czego służą, opisuje artykuł <Link href="/technologia/proces-technologiczny/tolerancje-iso-286#dobor">Tolerancje i pasowania</Link>.</p>
        </section>
        </div>

        <section className="calc-card calc-side kal-out"><h2 className="calc-h">Wynik: ⌀{um(D)} {zapis(so)}/{zapis(sw)}</h2><StaleNote show={stale} />
          {brak && !stale ? <p className="note note-warn">{brak}</p> : <>
            <div className="calc-outs">
              {p.rodzaj === "ciasne" ? <><Out big label="Wcisk największy" value={mmS(p.Lmin)} unit="mm" stale={stale} /><Out big label="Wcisk najmniejszy" value={mmS(p.Lmax)} unit="mm" stale={stale} /></>
                : <><Out big label="Luz największy" value={mmS(p.Lmax)} unit="mm" stale={stale} /><Out big label={p.rodzaj === "luźne" ? "Luz najmniejszy" : "Wcisk największy"} value={mmS(p.Lmin)} unit="mm" stale={stale} /></>}
            </div>
            {jest && <>
              <p className="kpas-para">Pasowanie <b>{p.rodzaj}</b>, {ukl === "poza układami" ? "poza układem stałego otworu i stałego wałka" : `układ: ${ukl}`}. Tolerancja pasowania {um(p.Tp)} µm.</p>
              <table className="pas-tab kpas-tab"><caption>Wymiary w mm, odchyłki w µm</caption>
                <thead><tr><th scope="col"><span className="sr-only">Element</span></th><th scope="col">górna</th><th scope="col">dolna</th><th scope="col">max</th><th scope="col">min</th><th scope="col">środek</th></tr></thead>
                <tbody>{([["otwór", so, p.otw, go, sro], ["wałek", sw, p.wal, gw, srw]] as const).map(([n, x, q, g, sr]) => <tr key={n}><th scope="row">{n} {zapis(x)}</th><td>{zn(q.g)}</td><td>{zn(q.d)}</td><td>{mm(g.max)}</td><td>{mm(g.min)}</td><td>{mm(sr)}</td></tr>)}</tbody></table>
              <p className="calc-range">Środek przedziału to zwykle dobra wartość do programu: zostaje po równo miejsca na zużycie i pomiar.</p>
            </>}
          </>}
          <div className="fig-ws"><div className="ia-akcje"><Przywroc onClick={() => { setS(START); setBad({}); setNr((n) => n + 1); }} /></div></div>
        </section>

          {jest && <section className="calc-card calc-formulas kal-sz"><h2 className="calc-h">Jak to policzono</h2>
            <p className="calc-range">⌀{um(D)} należy do przedziału {um(pa)}–{um(pb)} mm{qa !== pa || qb !== pb ? `. Część liter ma w tablicy osobny wiersz ${um(qa)}–${um(qb)} mm` : ""}. IT{so.kl} = {um(p.otw.T)} µm{so.kl !== sw.kl ? `, IT${sw.kl} = ${um(p.wal.T)} µm` : ""}.</p>
            {druga(p.otw, so)}{druga(p.wal, sw)}
            <Wz label="Największy otwór z najmniejszym wałkiem, µm" f={String.raw`L_{max} &= ES - ei`} sub={String.raw`&= ${tx(p.otw.g)} - ${nw(p.wal.d)} = \mathbf{${tx(p.Lmax)}}`} />
            <Wz label="Najmniejszy otwór z największym wałkiem, µm" f={String.raw`L_{min} &= EI - es`} sub={String.raw`&= ${tx(p.otw.d)} - ${nw(p.wal.g)} = \mathbf{${tx(p.Lmin)}}`} />
            <p className="calc-range">Wynik ujemny to wcisk.</p>
          </section>}
          <section className="calc-card kal-sz"><h2 className="calc-h">Na co uważać</h2>
            <ul className="kal-lista">
              <li>Wymiary graniczne obowiązują w 20 °C. Ciepłą część przelicz w <Link href="/kalkulator/rozszerzalnosc">kalkulatorze rozszerzalności</Link>.</li>
              <li>Luz i wcisk dotyczą idealnie prostych i okrągłych części. Wygięcie i owal zmniejszają luz. Wymiar z tolerancją ich nie ogranicza, dopóki na rysunku nie ma znaku Ⓔ albo tolerancji kształtu.</li>
              <li>Kalkulator nie sprawdza, czy połączenie wciskowe przeniesie moment i czy piasta wytrzyma naprężenia.</li>
              <li>Przy JS i js odchyłki to połowa tolerancji. Część tablic zaokrągla połówkę mikrometra w dół.</li>
              <li>Pasowania łożysk tocznych dobiera się z katalogu łożyska, bo jego pierścienie mają własne tolerancje.</li>
            </ul>
          </section>
        {children}
      </div>
    </div>
  );
}
