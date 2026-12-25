"use client";
/* Kalkulator cieczy obróbkowej (raport 01–09, 07.L06B): nowa mieszanina, refraktometr, dolewka. Koszt roczny: lib/ciecz-koszty.ts (E2d); karta kontroli ma własną stronę `karta/`. Rachunki: lib/ciecz.ts. */
import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import PageHead from "@/components/ui/PageHead";
import { Fig, T } from "@/components/fig";
import { Przyciski, Przywroc } from "@/components/sterowanie";
import { dolewka, mieszanina, poDolaniu, zOdczytu } from "@/lib/ciecz";
import { koszty, PRZYKLAD_KOSZTOW } from "@/lib/ciecz-koszty";
import { Field, Out, StaleNote, Wz } from "../pola";

type Tryb = "nowa" | "odczyt" | "dolewka" | "koszty";
const TRYB: [Tryb, string][] = [["nowa", "nowa mieszanina"], ["odczyt", "stężenie z odczytu"], ["dolewka", "dolewka"], ["koszty", "koszt roczny"]];
const START = { V: 200, c: 6, brix: 4, wsp: 1.5, V0: 160, b0: 5, w0: 1, V1: 200, c1: 6 }, KP = PRZYKLAD_KOSZTOW;
const zl = (v: number) => Math.round(v).toLocaleString("pl-PL");
const r2 = (v: number) => v.toFixed(Math.abs(v) < 10 ? 2 : 1).replace(".", ","), st = (v: number) => String(Math.round(v * 1000) / 1000).replace(".", ","), tx = (v: number) => st(v).replace(",", "{,}");
const POWOD = { poziom: "Poziom docelowy musi być wyższy od obecnego. Dolewką nie zmienisz stężenia pełnego zbiornika.", zaWysokie: "Stężenie jest za wysokie na ten cel. Nawet dolanie samej wody do tego poziomu nie wystarczy. Uzgodnij postępowanie z dostawcą cieczy.", ponad100: "Samą dolewką nie osiągniesz tego stężenia. Wynik przekracza 100%. Rozważ częściową wymianę cieczy." };

function Zbiornik({ czesci, cel }: { czesci: { l: number; n: string; cls: string }[]; cel?: number }) {
  const V = Math.max(cel ?? 0, czesci.reduce((a, x) => a + x.l, 0), 1e-9), wys = czesci.map((x) => (x.l / V) * 150), gora = wys.map((_, i) => 206 - wys.slice(0, i + 1).reduce((a, x) => a + x, 0));
  // podpisy co najmniej 16 jednostek od siebie, też przy cienkiej warstwie koncentratu
  const napis = gora.map((y, i) => y + wys[i] / 2 + 4).reduce<number[]>((a, y) => [...a, a.length ? Math.min(y, a[a.length - 1] - 16) : y], []);
  return <Fig bezOpisow id="kci" title="Zbiornik" h={240} caption={<>Podział objętości, proporcje zachowane. W rzeczywistości ciecz jest wymieszana.</>}>
    {() => <g>{czesci.map((x, i) => <g key={x.n}><rect x={50} y={gora[i]} width={120} height={wys[i]} className={x.cls} /><path d={`M170 ${gora[i] + wys[i] / 2}L186 ${napis[i] - 4}`} className="p-ext" /><T x={190} y={napis[i]} cls="t-sm t-b">{x.n}: {r2(x.l)} l</T></g>)}<path d="M50 44V206H170V44" className="p-con" fill="none" strokeWidth={2.4} /></g>}
  </Fig>;
}

/** Składniki kosztu kolejnego roku, wspólna skala; pierwsze napełnienie osobno, bo wchodzi tylko do pierwszego roku. */
function Slupki({ k, n }: { k: ReturnType<typeof koszty>; n: number }) {
  const w: [string, number, string][] = [["dolewki", k.dolewki, "cdo-c"], ["napełnienia po wymianie", n * k.napelnienie, "cdo-c"], ["utylizacja", n * k.utylizacja, "cdo-k"], ["praca przy wymianie", n * k.praca, "cdo-w"], ["kontrola i dolewanie", k.obsluga, "cdo-w"], ["pierwsze napełnienie", k.napelnienie, "cdo-c"]], m = Math.max(...w.map((x) => x[1]), 1);
  return <Fig bezOpisow id="kck" title="Z czego składa się koszt" h={284} caption={<>Pięć górnych słupków to kolejny rok. Pierwsze napełnienie wchodzi tylko do pierwszego roku.</>}>
    {() => <g>{w.map(([t, v, cls], i) => { const y = 44 + i * 38 + (i === 5 ? 14 : 0); return <g key={t}><T x={16} y={y} cls="t-sm t-b">{t}</T><T x={344} y={y} anchor="end" cls="t-sm t-mono">{`${zl(v)} zł`}</T><rect x={16} y={y + 6} width={Math.max(1, Math.round((v / m) * 3280) / 10)} height={12} className={cls} /></g>; })}<path d="M16 226H344" className="p-ext" /></g>}
  </Fig>;
}

export default function Ciecz({ children }: { children?: ReactNode }) {
  const [t, setT] = useState<Tryb>("nowa"), [p, setP] = useState(START), [bad, setBad] = useState<Record<string, boolean>>({}), [nr, setNr] = useState(0), [kd, setKd] = useState(KP); // nr: powrót do przykładu tworzy pola od nowa
  const ust = (k: keyof typeof START) => (v: number) => setP((s) => ({ ...s, [k]: v })), onValid = (i: string, ok: boolean) => setBad((b) => (b[i] === !ok ? b : { ...b, [i]: !ok })), stale = Object.entries(bad).some(([i, v]) => v && i.startsWith(`${t}-`));
  const pole = (k: keyof typeof START, label: string, unit: string, max: number, zero = false) => <Field key={`${nr}-${t}-${k}`} id={`${t}-${k}`} label={label} unit={unit} value={p[k]} onChange={ust(k)} rule={{ min: 0, max, minIncl: zero }} onValid={onValid} />;
  const pk = (k: keyof typeof KP, label: string, unit: string, max: number, zero = true) => <Field key={`${nr}-koszty-${k}`} id={`koszty-${k}`} label={label} unit={unit} value={kd[k]} onChange={(v) => setKd((s) => ({ ...s, [k]: v }))} rule={{ min: 0, max, minIncl: zero }} onValid={onValid} />;
  // odnośnik z karty kontroli: ?V0=&b0=&w0=&V1=&c1= otwiera dolewkę z danymi pomiaru, ?tryb=koszty otwiera zakładkę
  useEffect(() => {
    const q = new URLSearchParams(window.location.search), kl = ["V0", "b0", "w0", "V1", "c1"] as const, v = kl.map((k) => Number(q.get(k) || NaN)), gr = [100000, 100, 20, 100000, 100];
    if (v.every((x, i) => x >= 0 && x <= gr[i] && (i === 1 || x > 0))) { setP((s) => ({ ...s, ...Object.fromEntries(kl.map((k, i) => [k, v[i]])) })); setT("dolewka"); setNr((n) => n + 1); } // eslint-disable-line react-hooks/set-state-in-effect -- jednorazowo z adresu
    else if (TRYB.some(([k]) => k === q.get("tryb"))) setT(q.get("tryb") as Tryb);
  }, []);
  const kk = koszty(kd), m = mieszanina(p.V, p.c), so = zOdczytu(p.brix, p.wsp), c0 = zOdczytu(p.b0, p.w0), d = dolewka(p.V0, c0, p.V1, p.c1), sama = d.ok && d.c < 0.05;
  return (
    <div className="calc-page kal">
      <PageHead title="Kalkulator cieczy obróbkowej" lead="Przygotuj emulsję, przelicz odczyt refraktometru, policz dolewkę i roczny koszt cieczy." crumbs={[{ href: "/", label: "Pulpit" }, { href: "/kalkulator", label: "Kalkulatory" }, { label: "Ciecz obróbkowa" }]} />
      <Przyciski radio label="Co liczysz" v={t} set={(v) => setT(v as Tryb)} items={TRYB} />
      <div className="kal-uklad">
        <section className="calc-card kal-in"><h2 className="calc-h">Dane</h2>
          {t === "nowa" && <><p className="calc-range">Pusty, czysty zbiornik. Do uzupełniania używanej cieczy wybierz „dolewka”.</p><div className="calc-grid">{pole("V", "Objętość mieszaniny", "l", 100000)}{pole("c", "Stężenie docelowe", "%", 100)}</div></>}
          {t === "odczyt" && <><p className="calc-range">Przed pomiarem wyzeruj refraktometr czystą wodą.</p><div className="calc-grid">{pole("brix", "Odczyt", "°Bx", 100, true)}{pole("wsp", "Współczynnik cieczy", "", 20)}</div></>}
          {t === "dolewka" && <><p className="calc-range">Najpierw zmierz ciecz, która została w zbiorniku. Samo stężenie początkowe nie wystarczy.</p><div className="calc-grid">{pole("V0", "Jest w zbiorniku", "l", 100000)}{pole("b0", "Odczyt", "°Bx", 100, true)}{pole("w0", "Współczynnik cieczy", "", 20)}{pole("V1", "Poziom docelowy", "l", 100000)}{pole("c1", "Stężenie docelowe", "%", 100)}</div></>}
          {t === "koszty" && <>
            <h3 className="kck-h">Ciecz</h3><div className="calc-grid">{pk("V", "Pojemność zbiornika", "l", 100000, false)}{pk("c", "Stężenie robocze", "%", 100, false)}{pk("pk", "Cena koncentratu", "zł/l", 10000)}{pk("pw", "Cena wody", "zł/m³", 1000)}</div>
            <h3 className="kck-h">Dolewki i kontrola</h3><div className="calc-grid">{pk("d", "Dolewka na tydzień", "l", 100000)}{pk("cd", "Stężenie dolewki", "%", 100)}{pk("tyg", "Tygodnie pracy w roku", "", 53)}{pk("hk", "Obsługa na tydzień", "h", 168)}{pk("st", "Stawka", "zł/h", 10000)}</div>
            <h3 className="kck-h">Wymiany</h3><div className="calc-grid">{pk("n", "Wymiany w roku", "", 365)}{pk("ut", "Utylizacja", "zł/l", 1000)}{pk("hw", "Czas jednej wymiany", "h", 1000)}</div></>}
          <p className="calc-range">{t === "koszty" ? "Ceny i czasy w przykładzie są przyjęte do rachunku. Wpisz własne." : "Stężenie docelowe i współczynnik podaje karta produktu Twojej cieczy."}</p>
        </section>
        <div className="kal-fig">{stale || (t === "dolewka" && !d.ok) ? <p className="note note-tip">Rysunek pojawi się, gdy dane dadzą wynik.</p> : t === "koszty" ? <Slupki k={kk} n={kd.n} /> : t === "nowa" ? <Zbiornik czesci={[{ l: m.koncentrat, n: "koncentrat", cls: "cdo-k" }, { l: m.woda, n: "woda", cls: "cdo-c" }]} />
          : t === "odczyt" ? <Zbiornik czesci={[{ l: Math.min(100, so), n: "koncentrat na 100 l", cls: "cdo-k" }, { l: Math.max(0, 100 - so), n: "woda", cls: "cdo-c" }]} />
            : d.ok && <Zbiornik cel={p.V1} czesci={[{ l: p.V0, n: "było", cls: "cdo-c" }, { l: d.woda, n: "woda", cls: "cdo-w" }, { l: d.koncentrat, n: "koncentrat", cls: "cdo-k" }]} />}</div>
        <section className="calc-card calc-side kal-out"><h2 className="calc-h">Wynik</h2><StaleNote show={stale} />
          <div className="calc-outs">
            {t === "koszty" && <><Out big label="Kolejny rok" value={zl(kk.kolejny)} unit="zł" stale={stale} /><Out big label="Pierwszy rok" value={zl(kk.pierwszy)} unit="zł" stale={stale} /><Out label="Jedna wymiana" value={zl(kk.wymiana)} unit="zł" stale={stale} /><Out label="Dolewki w roku" value={zl(kk.litryDolewek)} unit="l" stale={stale} /></>}
            {t === "nowa" && <><Out big label="Koncentrat" value={r2(m.koncentrat)} unit="l" stale={stale} /><Out big label="Woda" value={r2(m.woda)} unit="l" stale={stale} /></>}
            {t === "odczyt" && <Out big label="Stężenie robocze" value={r2(so)} unit="%" stale={stale} />}
            {t === "dolewka" && <><Out label="Stężenie teraz" value={r2(c0)} unit="%" stale={stale} />{d.ok && <><Out label="Ilość dolewki" value={r2(d.V)} unit="l" stale={stale} /><Out big label="Stężenie dolewki" value={r2(d.c)} unit="%" stale={stale} /><Out big label="Koncentrat" value={r2(d.koncentrat)} unit="l" stale={stale} /><Out label="Woda" value={r2(d.woda)} unit="l" stale={stale} /></>}</>}
          </div>
          {t === "odczyt" && !stale && so > 100 && <p className="note note-warn">Stężenie powyżej 100% jest niemożliwe. Sprawdź odczyt i współczynnik.</p>}
          {t === "dolewka" && !stale && (!d.ok ? <p className="note note-warn">{POWOD[d.powod]}</p> : sama ? <p className="note note-warn">Bilans wskazuje samą wodę. FUCHS odradza dolewanie samej wody. Sprawdź kartę produktu i zmierz stężenie po wymieszaniu.</p> : <p className="calc-range">Gdybyś dolał te same {r2(d.V)} l o stężeniu 2,5%, w zbiorniku byłoby {r2(poDolaniu(p.V0, c0, d.V, 2.5))}%.</p>)}
          {t === "koszty" && !stale && kd.n >= 1 && <p className="calc-range">Jedna wymiana w roku mniej to {zl(kk.wymiana)} zł oszczędności, jeśli dolewki i obsługa się nie zmienią.</p>}
          {!stale && t !== "odczyt" && t !== "koszty" && (t === "nowa" || d.ok) && <p className="calc-range">Najpierw woda, potem koncentrat. Wymieszaj i zmierz stężenie jeszcze raz.</p>}
          <div className="fig-ws"><div className="ia-akcje"><Przywroc onClick={() => { setP(START); setKd(KP); setNr((n) => n + 1); }} /></div></div>
        </section>
        <section className="calc-card calc-formulas kal-sz"><h2 className="calc-h">Jak to policzono</h2>
          {t === "koszty" && <><Wz label="Jedno napełnienie" f={String.raw`K_n &= V \cdot \frac{c}{100} \cdot p_k \\ &\quad + V \cdot \left(1 - \frac{c}{100}\right) \cdot \frac{p_w}{1000}`} sub={String.raw`&= ${tx(kd.V)} \cdot \frac{${tx(kd.c)}}{100} \cdot ${tx(kd.pk)} \\ &\quad + ${tx(kd.V)} \cdot \left(1 - \frac{${tx(kd.c)}}{100}\right) \cdot \frac{${tx(kd.pw)}}{1000} \\ &= \mathbf{${tx(Math.round(kk.napelnienie * 100) / 100)}}\ \text{zł}`} />
            <Wz label="Jedna wymiana" f={String.raw`K_w &= K_n + V \cdot p_u + t_w \cdot s`} sub={String.raw`&= ${tx(Math.round(kk.napelnienie * 100) / 100)} + ${tx(kd.V)} \cdot ${tx(kd.ut)} + ${tx(kd.hw)} \cdot ${tx(kd.st)} \\ &= \mathbf{${tx(Math.round(kk.wymiana * 100) / 100)}}\ \text{zł}`} />
            <Wz label="Kolejny rok" f={String.raw`K &= K_d + n \cdot K_w + t_k \cdot T \cdot s`} sub={String.raw`&= ${tx(Math.round(kk.dolewki * 100) / 100)} + ${tx(kd.n)} \cdot ${tx(Math.round(kk.wymiana * 100) / 100)} + ${tx(kd.hk)} \cdot ${tx(kd.tyg)} \cdot ${tx(kd.st)} \\[0.4em] &= \mathbf{${tx(Math.round(kk.kolejny * 100) / 100)}}\ \text{zł}`} />
            <p className="calc-range">Koszt dolewek K<sub>d</sub> liczy się jak napełnienie: {zl(kk.litryDolewek)} l o stężeniu {st(kd.cd)}%.</p></>}
          {t === "nowa" && <Wz label="Koncentrat" f={String.raw`V_k &= V \cdot \frac{c}{100}`} sub={String.raw`&= ${tx(p.V)} \cdot \frac{${tx(p.c)}}{100} = \mathbf{${tx(m.koncentrat)}}\ \text{l}`} />}
          {t === "odczyt" && <Wz label="Stężenie robocze" f={String.raw`c &= R \cdot k_r`} sub={String.raw`&= ${tx(p.brix)} \cdot ${tx(p.wsp)} = \mathbf{${tx(so)}}\ \%`} />}
          {t === "dolewka" && d.ok && <Wz label="Stężenie dolewki" f={String.raw`c_d &= \frac{V_1 \cdot c_1 - V_0 \cdot c_0}{V_1 - V_0}`} sub={String.raw`&= \frac{${tx(p.V1)} \cdot ${tx(p.c1)} - ${tx(p.V0)} \cdot ${tx(c0)}}{${tx(p.V1)} - ${tx(p.V0)}} \\[0.4em] &= \mathbf{${tx(d.c)}}\ \%`} />}
          {t === "dolewka" && !d.ok && <p className="calc-range">Dla tych danych nie ma poprawnej dolewki.</p>}
        </section>
        <section className="calc-card kal-sz"><h2 className="calc-h">Granice modelu</h2>
          {t === "koszty" ? <ul className="kal-lista"><li>Rachunek nie obejmuje postoju maszyny, zużycia narzędzi, braków, energii ani dodatków do cieczy.</li><li>Przy wymianie do utylizacji idzie cały zbiornik. Ciecz wyniesiona z wiórami nie jest liczona jako odpad.</li><li>Czas pierwszego napełnienia nie jest doliczony. Kwoty są bez podziału na netto i brutto, więc trzymaj się jednego rodzaju cen.</li></ul> : <ul className="kal-lista"><li>To bilans objętości. Zakłada, że ciecz jest wymieszana, a objętości się sumują.</li><li>Olej obcy i stara ciecz zawyżają albo rozmywają odczyt refraktometru.</li><li>Bilans nie mówi nic o pH, bakteriach ani o tym, czy ciecz nadaje się do dalszej pracy.</li></ul>}
          <p className="calc-range">Pomiar, diagnostykę i bezpieczeństwo opisuje lekcja <Link href="/technologia/proces/kontrola-cieczy">Przygotowanie i kontrola cieczy</Link>. Wyniki pomiarów zapiszesz w <Link href="/kalkulator/ciecz/karta">karcie kontroli cieczy</Link>.</p>
        </section>
        {children}
      </div>
    </div>
  );
}
