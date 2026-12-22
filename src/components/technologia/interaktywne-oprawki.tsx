"use client";

import Link from "next/link";
import { useId, useState, type ReactNode } from "react";
import { Dim, Fig, T, type Ctx } from "@/components/fig";
import { dobierz, NAZWA, odleglosc, PRZYPADKI, PUNKTY, TULEJKA, TYPY, wZakresie, type Chwyt, type Operacja, type Typ, type Wejscie } from "@/lib/oprawki";
import { Odtworz, Przyciski, Suwak, useClock } from "./interaktywne-obliczenia";
import { Pytanie } from "./interaktywne-przedmiot";

/*
  Dział Mocowanie, karta 08.06 (raport 01–09, paczka E4c2): oprawki do narzędzi z chwytem walcowym.
  Przekroje osiowe schematyczne: luzy, kąty stożków i ugięcie ścianki powiększone, proporcje poglądowe.
  Wspólny zespół działu: frez ⌀10 z czterema ostrzami, trzpień kontrolny ⌀12.
*/

type Pt = [number, number];
const P = (pts: Pt[], z = true) => pts.map(([x, y], i) => `${i ? "L" : "M"} ${x.toFixed(1)} ${y.toFixed(1)}`).join(" ") + (z ? " Z" : "");
const AX = 104, X1 = 352;
/** górna i dolna połowa przekroju: punkty [x, r] względem osi */
const pol = (pts: Pt[], s: 1 | -1) => P(pts.map(([x, r]) => [x, AX - s * r] as Pt));
const obie = (pts: Pt[], cls: string) => <>{([1, -1] as const).map((s) => <path key={s} d={pol(pts, s)} className={cls} />)}</>;
const linia = (x1: number, r1: number, x2: number, r2: number, cls: string) => <>{([1, -1] as const).map((s) => <line key={s} x1={x1} y1={AX - s * r1} x2={x2} y2={AX - s * r2} className={cls} />)}</>;
const chwyt = (x0: number, r: number, dy = 0, cls = "cutter") => <path d={P([[x0, AX - r + dy], [X1, AX - r + dy], [X1, AX + r + dy], [x0, AX + r + dy]])} className={cls} />;
const RS = 12; // promień chwytu na rysunku

interface Rys { legend: [string, string][]; caption: ReactNode; stan: (k: number) => string; svg: (k: number, c: Ctx) => ReactNode }

/* ---------- ER: tulejka w gnieździe stożkowym, nakrętka z pierścieniem mimośrodowym ---------- */
const seat = (x: number) => 19 + (x - 66) * 0.28;
const ER: Rys = {
  legend: [["acc", "tulejka i jej powierzchnie styku"], ["stock", "korpus i nakrętka"]],
  caption: <>Przekrój osiowy i widok tulejki od czoła. Tulejka i nakrętka przesuwają się razem; po zaciśnięciu stożek tulejki leży na stożku gniazda. Kąt stożka i luz powiększone.</>,
  stan: (k) => (k > 0.98 ? "Zaciśnięta: tulejka oparta na stożku gniazda, chwyt ściśnięty" : k < 0.02 ? "Luźno: nakrętka odkręcona, tulejka nie dotyka gniazda" : "Dokręcanie: nakrętka wciska tulejkę w gniazdo"),
  svg: (k) => {
    const s = 10 * (1 - k), rb = RS + 3 * (1 - k), sx = (x: number) => x + s;
    const tul: Pt[] = [[sx(66), rb], [sx(66), seat(66)], [sx(146), seat(146)], [sx(160), 30], [sx(160), rb]];
    const nak: Pt[] = [[sx(118), 50], [sx(118), 62], [sx(174), 62], [sx(174), 27], [sx(162), 27], [sx(160), 30], [sx(146), seat(146)], [sx(146), 50]];
    const kor: Pt[] = [[8, 56], [120, 56], [120, 50], [146, 50], [146, seat(146)], [66, seat(66)], [42, seat(66)], [42, 0], [8, 0]];
    return (
      <g>
        {obie(kor, "holder")}
        {chwyt(52, RS)}
        {obie(tul, "p-fill-acc")}{obie(tul, "p-acc")}
        {obie(nak, "holder")}
        {linia(sx(146), seat(146), sx(160), 30, "p-acc thick")}
        {k > 0.98 && linia(66, seat(66), 146, seat(146), "p-acc thick")}
        {k > 0.98 && linia(66, RS, 160, RS, "p-acc thick")}
        <T x={40} y={AX - 62} cls="t-sm t-mut">korpus</T>
        <T x={sx(150)} y={AX - 68} anchor="middle" cls="t-sm t-mut">nakrętka</T>
        <T x={92} y={AX + 76} anchor="middle" cls="t-sm t-acc">tulejka</T>
        <line x1={92} y1={AX + 66} x2={100} y2={AX + seat(100) - 6} className="p-ext" />
        <T x={300} y={AX + 34} anchor="middle" cls="t-sm t-mut">chwyt</T>
        {/* widok od czoła: nacięcia na przemian z obu stron */}
        <g transform="translate(300 40)">
          <circle r={24} className="p-fill-acc" /><circle r={24} className="p-acc" fill="none" /><circle r={9} className="p-con" fill="none" />
          {Array.from({ length: 8 }, (_, i) => { const a = (i * Math.PI) / 4, z = i % 2 === 0; return <line key={i} x1={(z ? 9 : 16) * Math.cos(a)} y1={(z ? 9 : 16) * Math.sin(a)} x2={(z ? 18 : 24) * Math.cos(a)} y2={(z ? 18 : 24) * Math.sin(a)} className="p-con" />; })}
          <T x={0} y={36} anchor="middle" cls="t-sm t-mut">nacięcia</T>
        </g>
      </g>
    );
  },
};

/* ---------- Weldon: śruba na spłaszczeniu, reakcja na przeciwległej ściance ---------- */
const WELDON: Rys = {
  legend: [["acc", "śruba, spłaszczenie i reakcja ścianki"], ["stock", "korpus"]],
  caption: <>Przekrój osiowy przez śrubę i widok od czoła. Śruba dociska spłaszczenie i przesuwa chwyt do przeciwległej ścianki gniazda. Luz powiększony.</>,
  stan: (k) => (k > 0.98 ? "Dokręcona: chwyt oparty o przeciwległą ściankę" : "Śruba nie dociska jeszcze spłaszczenia"),
  svg: (k, c) => {
    const rb = RS + 3, dy = 3 * Math.max(0, (k - 0.8) / 0.2), tip = AX - 8 + dy - 14 * (1 - k);
    const kor: Pt[] = [[8, 52], [196, 52], [196, rb], [48, rb], [48, 0], [8, 0]];
    const ch: Pt[] = [[52, AX - RS + dy], [96, AX - RS + dy], [100, AX - 8 + dy], [128, AX - 8 + dy], [132, AX - RS + dy], [X1, AX - RS + dy], [X1, AX + RS + dy], [52, AX + RS + dy]];
    const kont = k > 0.98;
    return (
      <g>
        {obie(kor, "holder")}
        <path d={P(ch)} className="cutter" />
        <path d={P([[106, AX - 64], [122, AX - 64], [122, tip], [106, tip]])} className={kont ? "mz-on" : "cutter"} />
        {kont && <line x1={100} y1={AX - 8 + dy} x2={128} y2={AX - 8 + dy} className="p-acc thick" />}
        {kont && <line x1={52} y1={AX + rb} x2={196} y2={AX + rb} className="p-acc thick" />}
        <T x={114} y={AX - 70} anchor="middle" cls="t-sm t-mut">śruba</T>
        <T x={40} y={AX - 60} cls="t-sm t-mut">korpus</T>
        <T x={150} y={AX + 30} anchor="middle" cls="t-sm t-mut">spłaszczenie u góry</T>
        {/* widok od czoła */}
        <g transform="translate(292 48)">
          <circle r={26} className="holder" />
          <circle r={18} className="p-con" fill="var(--surface)" />
          <path d={`M -13 ${-10 + dy} A 15 15 0 1 0 13 ${-10 + dy} Z`} className="cutter" />
          <path d={P([[-5, -32], [5, -32], [5, -10 + dy - 8 * (1 - k)], [-5, -10 + dy - 8 * (1 - k)]])} className={kont ? "mz-on" : "cutter"} />
          {kont && <path d="M -9 17.4 A 18 18 0 0 0 9 17.4" className="p-acc thick" fill="none" />}
          {kont && <line x1={0} y1={34} x2={0} y2={20} className="p-acc" markerEnd={c.a("acc")} />}
          <T x={36} y={34} cls="t-sm t-acc">{kont ? "reakcja" : ""}</T>
        </g>
      </g>
    );
  },
};

/* ---------- hydrauliczna: olej, cienka ścianka ugina się na chwyt ---------- */
const HYDRO: Rys = {
  legend: [["acc", "strefa hydrauliczna (olej) i ścianka dociskająca"], ["stock", "korpus"]],
  caption: <>Przekrój osiowy. Dwa pola przy chwycie to strefa hydrauliczna w przekroju. Śruba podnosi ciśnienie, cienka ścianka ugina się i dociska chwyt. Ugięcie i luz powiększone.</>,
  stan: (k) => (k > 0.98 ? "Śruba dokręcona do oporu: ścianka dociska chwyt" : k < 0.02 ? "Śruba odkręcona: ścianka nie dotyka chwytu" : "Ciśnienie rośnie, ścianka ugina się"),
  svg: (k) => {
    const rb = RS + 3, b = (x: number) => rb - 3 * k * Math.sin((Math.PI * (x - 78)) / 94);
    const xs = Array.from({ length: 21 }, (_, i) => 78 + (i * 94) / 20);
    const wall: Pt[] = [...xs.map((x) => [x, b(x)] as Pt), [172, 20], [78, 20]];
    const kor: Pt[] = [[8, 54], [188, 54], [188, rb], [172, rb], [172, 28], [78, 28], [78, rb], [48, rb], [48, 0], [8, 0]];
    const sr = 14 * (1 - k);
    return (
      <g>
        {obie(kor, "holder")}
        {chwyt(52, RS)}
        {obie([[78, 20], [172, 20], [172, 28], [78, 28]], "p-fill-acc")}
        {obie(wall, k > 0.02 ? "mz-on" : "holder")}
        {([1, -1] as const).map((s) => <path key={s} d={P([[34, AX - s * 66], [46, AX - s * 66], [46, AX - s * (36 + sr)], [34, AX - s * (36 + sr)]])} className="cutter" />)}
        {linia(40, 36, 78, 24, "p-acc")}
        {k > 0.98 && linia(112, RS, 138, RS, "p-acc thick")}
        {k > 0.05 && [100, 125, 150].map((x) => <g key={x}>{linia(x, 25, x, 25 - 4 * k, "p-acc")}</g>)}
        <T x={40} y={AX - 72} anchor="middle" cls="t-sm t-mut">śruba</T>
        <T x={125} y={AX - 34} anchor="middle" cls="t-sm t-acc">olej</T>
        <T x={210} y={AX - 40} cls="t-sm t-mut">cienka ścianka</T>
        <line x1={208} y1={AX - 42} x2={160} y2={AX - 18} className="p-ext" />
        <T x={300} y={AX + 34} anchor="middle" cls="t-sm t-mut">chwyt</T>
      </g>
    );
  },
};

/* ---------- termokurczliwa: otwór większy po nagrzaniu, wcisk po ostygnięciu ---------- */
const TERMO: Rys = {
  legend: [["acc", "połączenie wciskowe"], ["stock", "oprawka"]],
  caption: <>Przekrój osiowy. Po nagrzaniu otwór jest większy od chwytu, po ostygnięciu kurczy się i powstaje połączenie wciskowe. Luz powiększony.</>,
  stan: (k) => (k > 0.98 ? "Po ostygnięciu: wcisk na całej długości otworu" : k < 0.02 ? "Po nagrzaniu: otwór większy od chwytu, chwyt wsuwa się" : "Oprawka stygnie, otwór się zmniejsza"),
  svg: (k) => {
    const rb = RS + 4 * (1 - k);
    const kor: Pt[] = [[8, 52], [66, 52], [156, 20], [156, rb], [50, rb], [50, 0], [8, 0]];
    return (
      <g>
        {obie(kor, "holder")}
        {chwyt(54, RS)}
        {k > 0.98 && linia(60, RS, 156, RS, "p-acc thick")}
        {k < 0.6 && <>
          <line x1={176} y1={AX - rb} x2={236} y2={AX - rb} className="p-ext" />
          <T x={240} y={AX - rb - 12} cls="t-sm">luz po nagrzaniu</T>
        </>}
        <T x={40} y={AX - 58} cls="t-sm t-mut">oprawka</T>
        <T x={300} y={AX + 34} anchor="middle" cls="t-sm t-mut">chwyt</T>
        <T x={108} y={AX + 60} anchor="middle" cls={k > 0.98 ? "t-sm t-acc" : "t-sm t-b"}>{k > 0.98 ? "Po ostygnięciu" : k < 0.02 ? "Po nagrzaniu" : "Stygnie"}</T>
      </g>
    );
  },
};

/* ---------- Power Milling Chuck: nakrętka z elementami igiełkowymi na stożku zewnętrznym korpusu ---------- */
const tR = (x: number) => 40 - (x - 96) * 0.1;
const PMC: Rys = {
  legend: [["acc", "elementy igiełkowe i ścianka korpusu dociskająca chwyt"], ["stock", "korpus i nakrętka"]],
  caption: <>Przekrój osiowy. Nakrętka toczy się na elementach igiełkowych po zewnętrznym stożku korpusu i ściska go na chwycie. Dokręca się ją do oparcia o korpus. Stożek i luz powiększone.</>,
  stan: (k) => (k > 0.98 ? "Nakrętka oparta o korpus: korpus ściska chwyt" : "Nakrętka nasuwa się na stożek korpusu"),
  svg: (k) => {
    const s = 10 * (1 - k), rb = RS + 2.5 * (1 - k);
    const kor: Pt[] = [[8, 56], [96, 56], [96, tR(96)], [204, tR(204)], [204, rb], [50, rb], [50, 0], [8, 0]];
    const nak: Pt[] = [[96 + s, tR(96 + s) + 6], [96 + s, 62], [206 + s, 62], [206 + s, tR(206 + s) + 6]];
    const igly = [108, 124, 140, 156, 172, 188].map((x) => x + s);
    return (
      <g>
        {obie(kor, "holder")}
        {chwyt(54, RS)}
        {obie(nak, "holder")}
        {igly.map((x) => ([1, -1] as const).map((sg) => <circle key={`${x}${sg}`} cx={x} cy={AX - sg * (tR(x) + 3)} r={2.6} className="mz-on" />))}
        {k > 0.98 && linia(96, 44, 96, 56, "p-acc thick")}
        {k > 0.98 && linia(104, RS, 204, RS, "p-acc thick")}
        <T x={40} y={AX - 62} cls="t-sm t-mut">korpus</T>
        <T x={150 + s} y={AX - 68} anchor="middle" cls="t-sm t-mut">nakrętka</T>
        <T x={234} y={AX + 52} cls="t-sm t-acc">elementy igiełkowe</T>
        <line x1={232} y1={AX + 48} x2={190 + s} y2={AX + tR(190) + 4} className="p-ext" />
        <T x={300} y={AX + 34} anchor="middle" cls="t-sm t-mut">chwyt</T>
      </g>
    );
  },
};

const RYS: Record<Typ, Rys> = { er: ER, weldon: WELDON, hydro: HYDRO, termo: TERMO, pmc: PMC };
const POD: Record<Typ, string> = { er: "Zaciśnięcie", weldon: "Dokręcenie śruby", hydro: "Dokręcenie śruby", termo: "Stygnięcie", pmc: "Dokręcenie nakrętki" };

function Schemat({ typ, k, slot, gref, notes }: { typ: Typ; k: number; slot: string; gref?: React.RefObject<SVGGElement | null>; notes?: ReactNode }) {
  const r = RYS[typ];
  return (
    <Fig id={`top${slot}-${typ}`} title={NAZWA[typ]} h={208} legend={r.legend} caption={r.caption}
      notes={<><p className="t83-dna" aria-live="polite">{r.stan(k)}</p>{notes}</>}>
      {(c) => <g ref={gref}><line x1={4} y1={AX} x2={X1 + 4} y2={AX} className="axis-c" />{r.svg(k, c)}</g>}
    </Fig>
  );
}

/** 08.06: pięć przekrojów z wyborem; na komputerze porównanie dwóch. */
export function PrzekrojeOprawek() {
  const id = useId();
  const [a, setA] = useState<Typ>("er");
  const [b, setB] = useState<Typ>("termo");
  const [kr, setK] = useState(1);
  const [d, setD] = useState("12.2");
  const [t0, setT0] = useState(0);
  const [ref, t, play, setPlay] = useClock(true, false);
  const k = play ? Math.min(1, (t - t0) / 2.4) : kr;
  const graj = (v: boolean) => { if (v) setT0(t); else setK(Math.round(k * 20) / 20); setPlay(v); };
  const dn = Number(d), ok = wZakresie(dn);
  const er = <div className="opr-er">
    <p className="t83-dna">Oznaczenie tulejki: <b>{TULEJKA.oznaczenie}</b> (przyjęte do rysunku). Zakres odczytujesz z tulejki, nie z nazwy rodziny ER.</p>
    <Przyciski label="Średnica chwytu" radio v={d} set={setD} items={[["10.5", "⌀10,5"], ["11", "⌀11"], ["12", "⌀12"], ["12.2", "⌀12,2"]]} />
    <p className="t83-dna" aria-live="polite">{ok ? <>Chwyt ⌀{d.replace(".", ",")} mieści się w zakresie 12–11 mm.</> : <b>Chwyt ⌀{d.replace(".", ",")} jest poza zakresem 12–11 mm. Potrzebna tulejka o innym zakresie.</b>}</p>
  </div>;
  return (
    <div className="opr">
      <div className="wzor-suwaki fig-ws opr-ster">
        <Przyciski label="Oprawka" radio v={a} set={(v) => setA(v as Typ)} items={TYPY} />
        <div className="opr-b"><p className="opr-lab">Porównaj z</p><Przyciski label="Porównaj z" radio v={b} set={(v) => setB(v as Typ)} items={TYPY} /></div>
        <div className="ws-rows"><Suwak id={`${id}-k`} sym={POD[a]} min={0} max={1} step={0.05} v={Math.round(k * 20) / 20} set={(v) => { setPlay(false); setK(v); }} txt={`${Math.round(k * 100)}%`} /></div>
        <Odtworz play={play && k < 1} set={(v) => graj(v)} />
      </div>
      <div className="opr-grid">
        <Schemat typ={a} k={k} slot="a" gref={ref} notes={a === "er" ? er : undefined} />
        <div className="opr-b"><Schemat typ={b} k={k} slot="b" notes={b === "er" ? er : undefined} /></div>
      </div>
    </div>
  );
}

/* ================= otwarcie: dwa frezy ⌀10 z różnymi chwytami ================= */
export function DwaChwyty() {
  const frez = (y: number, rc: number, weldon: boolean, c: Ctx) => {
    const r = 9, x0 = 36, xc = 120, x1 = 316;
    return (
      <g>
        <path d={P([[x0, y - r], [xc, y - r], [xc, y + r], [x0, y + r]])} className="cutter" />
        {Array.from({ length: 5 }, (_, i) => <line key={i} x1={x0 + 6 + i * 16} y1={y - r} x2={x0 + 16 + i * 16} y2={y + r} className="p-con" />)}
        <path d={P(weldon ? [[xc, y - rc], [196, y - rc], [200, y - rc + 3], [240, y - rc + 3], [244, y - rc], [x1, y - rc], [x1, y + rc], [xc, y + rc]] : [[xc, y - rc], [x1, y - rc], [x1, y + rc], [xc, y + rc]])} className="holder" />
        {weldon && <line x1={200} y1={y - rc + 3} x2={240} y2={y - rc + 3} className="p-acc thick" />}
        <Dim c={c} x1={x0 - 14} y1={y - r} x2={x0 - 14} y2={y + r} label="⌀10" lside={-1} />
        <Dim c={c} x1={x1 + 14} y1={y - rc} x2={x1 + 14} y2={y + rc} label={weldon ? "⌀12" : "⌀10"} lside={1} />
        <T x={78} y={y + r + 16} anchor="middle" cls="t-sm t-mut">część skrawająca</T>
        <T x={weldon ? 220 : 218} y={y + rc + 16} anchor="middle" cls={weldon ? "t-sm t-acc" : "t-sm t-mut"}>{weldon ? "chwyt ze spłaszczeniem Weldon" : "chwyt gładki"}</T>
      </g>
    );
  };
  return (
    <Fig id="tdc" title="Dwa frezy ⌀10: którą średnicę sprawdzasz?" h={170}
      legend={[["acc", "spłaszczenie Weldon"], ["stock", "chwyt"]]}
      caption={<>Widok z boku, proporcje poglądowe. Oprawkę i tulejkę dobierasz do chwytu, nie do części skrawającej.</>}
      notes={<div className="wzor-suwaki fig-ws fig-obok">
        <Pytanie q="Którą średnicę sprawdzisz przed doborem tulejki?" odp={["Średnicę części skrawającej", "Średnicę i wykonanie chwytu"]} dobra={1}
          wyj={(i) => i === 1 ? <>Tulejka i gniazdo obejmują chwyt. Pierwszy frez ma chwyt ⌀10, drugi ⌀12. Przy drugim sprawdzasz jeszcze, czy wybrana oprawka dopuszcza chwyt ze spłaszczeniem. Sam wymiar nie przesądza o zgodności.</> : <>Obie części skrawające mają ⌀10, a chwyty się różnią: ⌀10 gładki i ⌀12 ze spłaszczeniem. Oprawka trzyma chwyt.</>} />
      </div>}>
      {(c) => <g>{frez(44, 9, false, c)}{frez(118, 11, true, c)}</g>}
    </Fig>
  );
}

/* ================= interaktywny dobór do trzech operacji ================= */
const OPER: [Operacja, string][] = [["wiercenie", "Wiercenie"], ["zgrubne", "Frezowanie zgrubne"], ["wykanczanie", "Wykańczanie"]];
const CHW: [Chwyt, string][] = [["gladki-h6", "Gładki h6"], ["weldon", "Ze spłaszczeniem Weldon"], ["gladki-bez", "Gładki, tolerancja nieznana"]];
const SRED: [string, string][] = [["", "Nie znam"], ["6", "⌀6"], ["8", "⌀8"], ["10", "⌀10"], ["12", "⌀12"], ["20", "⌀20"]];

/** Obrys oprawki od strony narzędzia (poglądowy): [x od czoła w głąb, promień]. */
const OBRYS: Record<Typ, Pt[]> = {
  termo: [[0, 7], [42, 11], [42, 28]],
  hydro: [[0, 10], [36, 12], [36, 28]],
  er: [[0, 16], [20, 16], [20, 28]],
  weldon: [[0, 22], [44, 22], [44, 28]],
  pmc: [[0, 24], [40, 28]],
};

export function DoborOprawki() {
  const [w, setW] = useState<Wejscie>({ bicie: "zwykle", dostep: "swobodny", nagrzewnica: true });
  const [przyp, setPrzyp] = useState("");
  const zmien = (p: Partial<Wejscie>) => { setPrzyp(""); setW((x) => ({ ...x, ...p })); };
  const wyn = dobierz(w);
  const kie = w.dostep === "ograniczony";
  return (
    <Fig id="tdo" title="Dobór oprawki do operacji" h={180}
      legend={[["acc", "obrys pierwszego wariantu"], ["stock", "przedmiot i narzędzie"]]}
      caption={<>Obrysy oprawek poglądowe. Rzeczywisty obrys, obroty i moment dokręcania odczytujesz z karty wybranej oprawki.</>}
      notes={<div className="wzor-suwaki fig-ws opr-dob">
        <Przyciski label="Przypadek" v={przyp} set={(k) => { const p = PRZYPADKI.find(([n]) => n === k); if (p) { setPrzyp(k); setW({ ...p[2] }); } }} items={PRZYPADKI.map(([n, l]) => [n, l])} />
        <div className="opr-pola">
          <div><p className="opr-lab">Operacja</p><Przyciski label="Operacja" radio v={w.op ?? ""} set={(v) => zmien({ op: v as Operacja })} items={OPER} /></div>
          <div><p className="opr-lab">Średnica chwytu</p><Przyciski label="Średnica chwytu" radio v={w.d === undefined ? "" : String(w.d)} set={(v) => zmien({ d: v === "" ? undefined : Number(v) })} items={SRED} /></div>
          <div><p className="opr-lab">Wykonanie chwytu</p><Przyciski label="Wykonanie chwytu" radio v={w.chwyt ?? ""} set={(v) => zmien({ chwyt: v as Chwyt })} items={CHW} /></div>
          <div><p className="opr-lab">Wymagane bicie</p><Przyciski label="Wymagane bicie" radio v={w.bicie} set={(v) => zmien({ bicie: v as Wejscie["bicie"] })} items={[["zwykle", "Bez szczególnych wymagań"], ["male", "Małe, z karty narzędzia"]]} /></div>
          <div><p className="opr-lab">Dostęp do powierzchni</p><Przyciski label="Dostęp do powierzchni" radio v={w.dostep} set={(v) => zmien({ dostep: v as Wejscie["dostep"] })} items={[["swobodny", "Swobodny"], ["ograniczony", "Ograniczony, głęboka kieszeń"]]} /></div>
          <div><p className="opr-lab">Nagrzewnica</p><Przyciski label="Nagrzewnica" radio v={w.nagrzewnica ? "t" : "n"} set={(v) => zmien({ nagrzewnica: v === "t" })} items={[["t", "Jest"], ["n", "Nie ma"]]} /></div>
        </div>
        <div className="opr-wyn" aria-live="polite">
          {wyn.pytania.length > 0 && <ul className="opr-pyt">{wyn.pytania.map((p) => <li key={p}>{p}</li>)}</ul>}
          {wyn.warianty.map((v, i) => (
            <div key={v.typ} className="opr-war">
              <p><b>{i + 1}. {NAZWA[v.typ]}.</b> {v.dlaczego}</p>
              <ul>{v.sprawdz.map((s) => <li key={s}>{s}</li>)}</ul>
            </div>
          ))}
          {wyn.odrzucone.map(([t, why]) => <p key={t} className="t83-dna">{NAZWA[t]}: {why}</p>)}
          {wyn.warianty.length > 0 && <p className="t83-dna">Wynik nie zatwierdza obrotów, momentu dokręcania ani zgodności zespołu. Rozstrzyga karta oprawki i narzędzia.</p>}
        </div>
      </div>}>
      {(c) => {
        const v = wyn.warianty.map((x) => x.typ);
        const panel = (cx: number, typ: Typ | undefined, i: number) => {
          const yb = 72, dol = 168;
          const o = typ ? OBRYS[typ] : [];
          const pts: Pt[] = [...o.map(([dx, r]) => [cx + r, yb - dx] as Pt), [cx + 28, 22], [cx - 28, 22], ...o.slice().reverse().map(([dx, r]) => [cx - r, yb - dx] as Pt)];
          return (
            <g key={cx}>
              {kie ? <>
                <path d={P([[cx - 86, 76], [cx - 30, 76], [cx - 30, dol], [cx - 86, dol]])} fill={c.hatch} className="p-con" />
                <path d={P([[cx + 30, 76], [cx + 86, 76], [cx + 86, dol], [cx + 30, dol]])} fill={c.hatch} className="p-con" />
                <path d={P([[cx - 30, 160], [cx + 30, 160], [cx + 30, dol], [cx - 30, dol]])} fill={c.hatch} className="p-con" />
              </> : <path d={P([[cx - 86, 160], [cx + 86, 160], [cx + 86, dol], [cx - 86, dol]])} fill={c.hatch} className="p-con" />}
              <path d={P([[cx - 5, yb], [cx + 5, yb], [cx + 5, 156], [cx - 5, 156]])} className="cutter" />
              {typ && <path d={P(pts)} className={i === 0 ? "p-fill-acc" : "holder"} />}
              {typ && <path d={P(pts)} className={i === 0 ? "p-acc" : "p-con"} fill="none" />}
              <T x={cx} y={12} anchor="middle" cls={i === 0 ? "t-sm t-acc" : "t-sm t-mut"}>{typ ? `${i + 1}. ${NAZWA[typ]}` : i === 0 ? "Uzupełnij dane" : ""}</T>
            </g>
          );
        };
        return <g>{panel(90, v[0], 0)}{panel(270, v[1], 1)}<line x1={180} y1={4} x2={180} y2={176} className="p-cons" /></g>;
      }}
    </Fig>
  );
}

/* ================= ćwiczenie: punkty pomiaru bicia 2,5 × D i 3 × D ================= */
export function PunktyBicia() {
  const id = useId();
  const [xr, setX] = useState(30);
  const [t0, setT0] = useState(0);
  const [ref, t, play, setPlay] = useClock(true, false);
  const xa = odleglosc(PUNKTY.a), xb = odleglosc(PUNKTY.b);
  const x = play ? xa + (xb - xa) * (0.5 - 0.5 * Math.cos((t - t0) * 1.6)) : xr;
  const s = 5.2, cz = 64, X = (mm: number) => cz + mm * s, ax = 112, r = 6 * 2.6; // ⌀12 → promień 15,6
  const graj = (v: boolean) => { if (v) setT0(t); else setX(Math.round(x * 2) / 2); setPlay(v); };
  return (
    <Fig id="tpb" title="Bicie z dwóch kart: gdzie mierzono?" h={196}
      legend={[["acc", "położenie czujnika"], ["dim", "przekroje z kart"], ["stock", "oprawka"]]}
      caption={<>Trzpień kontrolny ⌀12 w oprawce. Obie karty definiują D jako średnicę tego trzpienia: 2,5 × D to 30 mm od czoła, a 3 × D to 36 mm. Wartości z kart przyjęte do ćwiczenia.</>}
      notes={<div className="wzor-suwaki fig-ws fig-obok">
        <div className="ws-rows"><Suwak id={`${id}-x`} sym="x" min={xa} max={xb} step={0.5} v={Math.round(x * 2) / 2} set={(v) => { setPlay(false); setX(v); }} txt={`${String(Math.round(x * 2) / 2).replace(".", ",")} mm od czoła`} /></div>
        <Odtworz play={play} set={graj} />
        <dl className="mht-dl">
          <div><dt>Karta A</dt><dd>bicie 4 µm przy 2,5 × D</dd></div>
          <div><dt>Karta B</dt><dd>bicie 5 µm przy 3 × D</dd></div>
        </dl>
        <Pytanie q="Czy same liczby wystarczą do porównania oprawek?" odp={["Tak, mniejsza liczba wygrywa", "Nie, trzeba sprawdzić metodę, przekrój i badany zespół"]} dobra={1}
          wyj={() => <>Karty mierzą w różnych przekrojach: 30 i 36 mm od czoła. Trzeba też wiedzieć, czy mierzono na trzpieniu kontrolnym, w jakiej długości oprawki i jakim zespole z tulejką lub bez. Bez wspólnej metody liczby nie są porównywalne. Pomiar bicia omawia lekcja <Link href="/technologia/mocowanie/bicie-i-wysieg">Bicie i wysięg</Link>.</>} />
      </div>}>
      {(c) => (
        <g ref={ref}>
          <line x1={4} y1={ax} x2={356} y2={ax} className="axis-c" />
          {/* oprawka i trzpień */}
          <path d={P([[8, ax - 46], [cz - 22, ax - 46], [cz, ax - 26], [cz, ax + 26], [cz - 22, ax + 46], [8, ax + 46]])} className="holder" />
          <path d={P([[cz - 30, ax - r], [X(54), ax - r], [X(54), ax + r], [cz - 30, ax + r]])} className="cutter" />
          {/* przekroje z kart */}
          {[[xa, "A: 2,5 × D"], [xb, "B: 3 × D"]].map(([m, l]) => (
            <g key={l as string}>
              <line x1={X(m as number)} y1={ax - r - 30} x2={X(m as number)} y2={ax + r + 26} className="p-dim" strokeDasharray="4 3" />
              <T x={X(m as number)} y={ax + r + 40} anchor="middle" cls="t-sm">{l}</T>
            </g>
          ))}
          <line x1={cz} y1={ax + 36} x2={cz} y2={ax + r + 50} className="p-ext" />
          <Dim c={c} x1={cz} y1={ax + r + 56} x2={X(xa)} y2={ax + r + 56} label="30" />
          <Dim c={c} x1={cz} y1={ax - r - 40} x2={X(xb)} y2={ax - r - 40} label="36" />
          {/* czujnik: końcówka na trzpieniu, bez wskazania w µm */}
          <g transform={`translate(${X(x).toFixed(1)} 0)`}>
            <line x1={0} y1={ax - r} x2={0} y2={ax - r - 22} className="p-acc thick" />
            <circle cx={0} cy={ax - r - 1.5} r={2.5} className="mz-on" />
            <path d={P([[-9, ax - r - 22], [9, ax - r - 22], [9, ax - r - 30], [-9, ax - r - 30]])} className="mz-on" />
          </g>
          <T x={X(50)} y={ax + 4} anchor="middle" cls="t-sm t-mut">⌀12</T>
          <T x={cz - 4} y={ax - 52} anchor="end" cls="t-sm t-mut">czoło</T>
        </g>
      )}
    </Fig>
  );
}

/** Miniatura katalogu: oprawka z chwytem, styk na długości zacisku. */
export function MiniOprawki() {
  return (
    <Fig id="mu8" title="Oprawki do narzędzi z chwytem walcowym" w={320} h={180}>
      {() => (
        <g>
          <line x1={10} y1={90} x2={310} y2={90} className="axis-c" />
          <path d={P([[20, 40], [120, 40], [190, 70], [190, 110], [120, 140], [20, 140]])} className="holder" />
          <path d={P([[90, 78], [300, 78], [300, 102], [90, 102]])} className="cutter" />
          <line x1={120} y1={78} x2={190} y2={78} className="p-acc thick" /><line x1={120} y1={102} x2={190} y2={102} className="p-acc thick" />
          <T x={155} y={164} anchor="middle" cls="t-sm t-acc">zacisk chwytu</T>
        </g>
      )}
    </Fig>
  );
}
