"use client";

import { useState, type ReactNode } from "react";
import { Dim, Fig, T, type Ctx } from "@/components/fig";
import { apToczenia, dGranica, dMaxZalecenie, fmt, KIESZEN, naroze, promienToru, WALEK, zaangazowanie } from "@/lib/od-rysunku";
import { Odtworz, Przyciski, useClock } from "./interaktywne-obliczenia";
import { Pytanie } from "./interaktywne-przedmiot";

/*
  Lekcja 09.04 „Od rysunku do doboru ostrza” (raport 01–09, E5). Dwie zakładki: wałek i kieszeń.
  Najpierw rysunek i pytanie, wyjaśnienie po wyborze. Każdy krok ma odpowiedź „Brakuje danych”; odpowiedź można zmienić.
  Bez punktów i bez zgadywania prędkości. Animacja toru nie potwierdza braku kolizji.
*/

type Pt = [number, number];
const P = (pts: Pt[], z = true) => pts.map(([x, y], i) => `${i ? "L" : "M"} ${x.toFixed(1)} ${y.toFixed(1)}`).join(" ") + (z ? " Z" : "");
const r1 = (x: number) => Math.round(x * 10) / 10;

type Ocena = "ok" | "zle" | "warunek";
interface Odp { t: string; ocena: Ocena; wyj: ReactNode }
const ETYKIETA: Record<Ocena, string> = { ok: "Poprawnie. ", zle: "Wróć do danych. ", warunek: "Zależy od danych. " };

function Krok({ n, q, odp, v, set }: { n: number; q: ReactNode; odp: Odp[]; v: number | null; set: (i: number) => void }) {
  const o = v === null ? null : odp[v];
  return (
    <div className="mz-pyt od-krok">
      <p className="mz-q"><span className="od-n">{n}</span> {q}</p>
      <div className="wq-odp" role="group" aria-label={`Krok ${n}: odpowiedzi`}>
        {odp.map((x, i) => (
          <button key={x.t} type="button" aria-pressed={v === i} className={v === i ? (x.ocena === "zle" ? "is-zle" : "is-ok") : undefined} onClick={() => set(i)}>{x.t}</button>
        ))}
      </div>
      <p className="mz-wyj" aria-live="polite">{o ? <><b>{ETYKIETA[o.ocena]}</b>{o.wyj}</> : ""}</p>
    </div>
  );
}

/* ---------- wałek: widok z boku i przekrój poprzeczny ---------- */
function RysWalek({ rowek, c }: { rowek: boolean; c: Ctx }) {
  const ax = 96, R0 = 52, R1 = 44; // promienie poglądowe: warstwa 1 mm powiększona
  const xa = 12, xb = 120, xc = 214; // uchwyt … początek obrabianego odcinka … czoło
  return (
    <g>
      <line x1={6} y1={ax} x2={xc + 12} y2={ax} className="axis-c" />
      <path d={P([[xa, ax - R0], [xc, ax - R0], [xc, ax + R0], [xa, ax + R0]])} fill={c.hatch} className="p-con" />
      {/* warstwa po jednej stronie */}
      <path d={P([[xb, ax - R0], [xc, ax - R0], [xc, ax - R1], [xb, ax - R1]])} className="p-fill-acc" />
      <line x1={xb} y1={ax - R1} x2={xc} y2={ax - R1} className="p-acc" strokeDasharray="5 3" />
      <line x1={xb} y1={ax + R1} x2={xc} y2={ax + R1} className="p-con" strokeDasharray="5 3" />
      <Dim c={c} x1={xb} y1={ax - R0 - 14} x2={xc} y2={ax - R0 - 14} label="45" />
      <line x1={xc} y1={ax - R1} x2={xc + 22} y2={ax - R1} className="p-ext" />
      <line x1={xc} y1={ax + R1} x2={xc + 22} y2={ax + R1} className="p-ext" />
      <line x1={xc} y1={ax - R0} x2={xc + 62} y2={ax - R0} className="p-ext" />
      <line x1={xc} y1={ax + R0} x2={xc + 62} y2={ax + R0} className="p-ext" />
      <Dim c={c} x1={xc + 18} y1={ax - R1} x2={xc + 18} y2={ax + R1} label="⌀40" lside={1} />
      <Dim c={c} x1={xc + 58} y1={ax - R0} x2={xc + 58} y2={ax + R0} label="⌀42" lside={1} />
      <T x={(xb + xc) / 2} y={ax - R1 + 14} anchor="middle" cls="t-sm t-acc">aₚ = 1</T>
      <T x={xa + 4} y={ax + R0 + 18} cls="t-sm t-mut">stan bieżący: linia ciągła</T>
      <T x={xa + 4} y={ax + R0 + 32} cls="t-sm t-mut">stan końcowy: linia kreskowa</T>
      {/* przekrój poprzeczny */}
      <g transform={`translate(310 ${ax + 96})`}>
        <circle r={34} fill={c.hatch} className="p-con" />
        <circle r={29} className="p-con" fill="none" strokeDasharray="4 3" />
        {rowek && <path d={P([[-6, -35], [-6, -23], [6, -23], [6, -35]])} style={{ fill: "var(--surface)" }} className="p-con" />}
        <T x={-44} y={4} anchor="end" cls="t-sm t-mut">{rowek ? "przekrój z rowkiem" : "przekrój"}</T>
      </g>
    </g>
  );
}

/* ---------- kieszeń: rzut XY z torem środka i przekrój głębokości ---------- */
/** punkt na obwodzie prostokąta o zaokrąglonych narożach (u w [0, 1)) */
function naObwodzie(x: number, y: number, w: number, h: number, r: number, u: number): Pt {
  const prosto = [w - 2 * r, h - 2 * r, w - 2 * r, h - 2 * r], luk = (Math.PI / 2) * r;
  const L = prosto.reduce((a, b) => a + b, 0) + 4 * luk;
  let s = (((u % 1) + 1) % 1) * L;
  const rogi: [number, number, number][] = [[x + w - r, y + r, -Math.PI / 2], [x + w - r, y + h - r, 0], [x + r, y + h - r, Math.PI / 2], [x + r, y + r, Math.PI]];
  const starty: Pt[] = [[x + r, y], [x + w, y + r], [x + w - r, y + h], [x, y + h - r]];
  const kier: Pt[] = [[1, 0], [0, 1], [-1, 0], [0, -1]];
  for (let i = 0; i < 4; i++) {
    if (s <= prosto[i]) return [r1(starty[i][0] + kier[i][0] * s), r1(starty[i][1] + kier[i][1] * s)];
    s -= prosto[i];
    if (s <= luk) { const [cx, cy, a0] = rogi[i], a = a0 + (r ? s / r : 0); return [r1(cx + r * Math.cos(a)), r1(cy + r * Math.sin(a))]; }
    s -= luk;
  }
  return [x + r, y];
}

function RysKieszen({ D, R, u, c }: { D: number; R: number; u: number; c: Ctx }) {
  const s = 4.4, x0 = 40, y0 = 24, w = KIESZEN.a * s, h = KIESZEN.b * s;
  const rT = promienToru(R, D), stan = naroze(R, D), rr = Math.max(0, rT);
  const tx = x0 + (D / 2) * s, ty = y0 + (D / 2) * s, tw = w - D * s, th = h - D * s;
  const [cx, cy] = naObwodzie(tx, ty, tw, th, rr * s, u);
  const reszta = (sx: number, sy: number, kx: number, ky: number) => {
    // pozostały materiał w narożu, gdy frez jest za duży (R < D/2): między łukiem R części a obwodem freza
    const a = R * s, b = (D / 2) * s;
    const p = (dx: number, dy: number) => `${r1(sx + kx * dx)} ${r1(sy + ky * dy)}`;
    const sw1 = kx * ky > 0 ? 1 : 0;
    return `M ${p(0, b)} L ${p(0, a)} A ${a} ${a} 0 0 ${sw1} ${p(a, 0)} L ${p(b, 0)} A ${b} ${b} 0 0 ${1 - sw1} ${p(0, b)} Z`;
  };
  const yS = 200, hS = KIESZEN.h * 3.2;
  return (
    <g>
      {/* obrys kieszeni (krawędź gotowa) */}
      <rect x={x0} y={y0} width={w} height={h} rx={R * s} className="p-con" fill="none" />
      <Dim c={c} x1={x0} y1={y0 - 10} x2={x0 + w} y2={y0 - 10} label="50" />
      <Dim c={c} x1={x0 + w + 12} y1={y0} x2={x0 + w + 12} y2={y0 + h} label="30" lside={1} />
      <T x={x0 + R * s + 4} y={y0 + h - 8} cls="t-sm">R{R} części</T>
      {/* tor środka */}
      {tw > 0 && th > 0 && <rect x={tx} y={ty} width={tw} height={th} rx={rr * s} className="p-acc" fill="none" strokeDasharray="5 3" />}
      {stan === "punkt" && [[tx, ty], [tx + tw, ty], [tx, ty + th], [tx + tw, ty + th]].map(([a, b]) => <circle key={`${a}${b}`} cx={a} cy={b} r={2.5} className="mz-on" />)}
      {stan === "brak" && ([[x0, y0, 1, 1], [x0 + w, y0, -1, 1], [x0, y0 + h, 1, -1], [x0 + w, y0 + h, -1, -1]] as const).map(([a, b, kx, ky]) => <g key={`${a}${b}`}><path d={reszta(a, b, kx, ky)} className="p-fill-bad" /><path d={reszta(a, b, kx, ky)} className="p-bad" fill="none" /></g>)}
      {/* frez w ruchu po torze */}
      <circle cx={cx} cy={cy} r={(D / 2) * s} className="cutter" opacity={0.85} />
      <circle cx={cx} cy={cy} r={2} className="p-con" />
      <T x={tx + tw / 2} y={ty + th / 2 + 4} anchor="middle" cls="t-sm t-acc">{stan === "luk" ? `tor środka: łuk R${fmt(rT)}` : stan === "punkt" ? "tor środka: punkt w narożu" : "frez za duży do R" + R}</T>
      {/* przekrój: głębokość */}
      <T x={x0 + 250} y={yS - 8} anchor="end" cls="t-sm t-mut">przekrój: głębokość</T>
      <path d={P([[x0, yS], [x0 + 60, yS], [x0 + 60, yS + hS], [x0 + 190, yS + hS], [x0 + 190, yS], [x0 + 250, yS], [x0 + 250, yS + hS + 14], [x0, yS + hS + 14]])} fill={c.hatch} className="p-con" />
      <path d={P([[x0 + 60 + 0.3 * 6, yS - 18], [x0 + 60 + 0.3 * 6 + D * 3.2, yS - 18], [x0 + 60 + 0.3 * 6 + D * 3.2, yS + hS - 1], [x0 + 60 + 0.3 * 6, yS + hS - 1]])} className="cutter" opacity={0.85} />
      <Dim c={c} x1={x0 + 196} y1={yS} x2={x0 + 196} y2={yS + hS} label="12" lside={1} />
      <T x={x0 + 66 + D * 3.2} y={yS + hS / 2} cls="t-sm">⌀{D}</T>
    </g>
  );
}

const ODP_TWARDOSC: Odp[] = [
  { t: "50 HRC", ocena: "zle", wyj: <>Wróć do kolejności operacji. Ta wartość dotyczy późniejszego stanu części, po końcowej obróbce cieplnej.</> },
  { t: "220 HBW", ocena: "ok", wyj: <>Jeżeli stan materiału od dostawy się nie zmienił. Sprawdź jeszcze zgodność gatunku i stanu z opisem wiersza w tabeli.</> },
  { t: "Brakuje danych", ocena: "warunek", wyj: <>To właściwa odpowiedź, jeśli po dostawie materiał poddano obróbce cieplnej i nie znasz jej wyniku.</> },
];
const ODP_AP: Odp[] = [
  { t: "2 mm", ocena: "zle", wyj: <>2 mm to zmiana średnicy. Przy toczeniu wzdłużnym zdejmujesz warstwę po promieniu.</> },
  { t: "1 mm", ocena: "ok", wyj: <>aₚ = (42 − 40) / 2 = 1 mm. W programie ze średnicowym X docelowa współrzędna to X40 przy osi wałka w X0.</> },
  { t: "Brakuje danych", ocena: "warunek", wyj: <>Właściwa, gdy nie znasz liczby przejść albo naddatku na dalsze operacje. Tu przyjęto jedno przejście i brak dalszego naddatku.</> },
];

export function OdRysunku() {
  const [tab, setTab] = useState<"walek" | "kieszen">("walek");
  const [rowek, setRowek] = useState(false);
  const [tw, setTw] = useState<number | null>(null);
  const [ap, setAp] = useState<number | null>(null);
  const [D, setD] = useState(8);
  const [R, setR] = useState(6);
  const [fr, setFr] = useState<number | null>(null);
  const [kol, setKol] = useState<number | null>(null);
  const [ref, t, play, setPlay] = useClock(true, false);
  const reset = () => { setRowek(false); setTw(null); setAp(null); setD(8); setR(6); setFr(null); setKol(null); setPlay(false); };
  const z = zaangazowanie(D);
  const stan = naroze(R, D);
  const FREZY: Odp[] = KIESZEN.frezy.map((d) => {
    const st = naroze(R, d), rt = promienToru(R, d);
    return {
      t: `⌀${d}`,
      ocena: st === "luk" && d <= dMaxZalecenie(R) + 1e-9 ? "ok" : st === "luk" ? "warunek" : "zle",
      wyj: st === "brak" ? <>Promień freza {fmt(d / 2)} mm jest większy od R{R}. Brak możliwego toru środka w narożu, zostaje materiał. Ten frez może pracować w szerszej części kieszeni.</>
        : st === "punkt" ? <>Promień toru środka R{R} − {fmt(d / 2)} = 0 mm. Geometrycznie mieści się na granicy, ale środek zatrzymuje się w punkcie, a przy zmianie kierunku rośnie zaangażowanie ostrzy.</>
        : <>Promień toru środka R{R} − {fmt(d / 2)} = {fmt(rt)} mm, więc środek przejdzie po łuku. {d <= dMaxZalecenie(R) + 1e-9 ? <>Spełnia też zalecenie średnicy do 1,5 × R = {fmt(dMaxZalecenie(R))} mm.</> : <>Zalecenie średnicy do 1,5 × R = {fmt(dMaxZalecenie(R))} mm nie jest spełnione; sprawdź warunki producenta.</>}</>,
    };
  });
  const odpFrez: Odp[] = [...FREZY, { t: "Brakuje danych", ocena: "warunek", wyj: <>Właściwa, gdy nie znasz promienia naroża albo naddatku po obróbce zgrubnej. Tu oba są podane.</> }];
  const odpKol: Odp[] = [
    { t: "aₚ = 1,5D i aₑ = 0,1D: pasuje w całości", ocena: "zle", wyj: <>Dla ⌀{D} kolumna aₑ = 0,1D oznacza {fmt(z.ae01D)} mm, a naddatek wynosi 0,3 mm. Zgadza się tylko jeden warunek.</> },
    { t: "Zgadza się tylko aₚ; sprawdź zalecenia dla małego aₑ", ocena: Math.abs(z.apD - 1.5) < 1e-9 ? "ok" : "warunek", wyj: <>aₚ/D = 12/{D} = {fmt(z.apD)}, aₑ/D = 0,3/{D} = {fmt(z.aeD, 4)}, czyli {fmt(z.aeD * 100)}%. {Math.abs(z.apD - 1.5) < 1e-9 ? "Kolumna aₚ = 1,5D pasuje, ale aₑ jest dużo mniejsze niż 0,1D." : "Przy tym frezie aₚ też nie trafia w kolumnę 1,5D."} Sprawdź zalecenia producenta dla właściwego zakresu i sposobu prowadzenia narzędzia. W narożu uwzględnij rzeczywisty naddatek po obróbce zgrubnej.</> },
    { t: "Brakuje danych", ocena: "warunek", wyj: <>Właściwa, jeśli nie wiesz, czy cała wysokość ścianki przechodzi w jednym przejściu. Wtedy przelicz aₚ dla pojedynczego przejścia.</> },
  ];

  const opisWalek = `Wałek 42CrMo4 toczony z ⌀${WALEK.d0} na ⌀${WALEK.d1} na długości ${WALEK.l} mm, warstwa ${fmt(apToczenia(WALEK.d0, WALEK.d1))} mm po promieniu; ${rowek ? "przez odcinek biegnie rowek wpustowy" : "powierzchnia bez rowka"}.`;
  const torTxt = stan === "brak" ? "brak toru środka, frez za duży" : `promień toru środka ${fmt(promienToru(R, D))} mm (${stan === "luk" ? "łuk" : "punkt"})`;
  const opisKieszen = `Kieszeń 50 × 30 mm, głębokość 12 mm, naroża R${R}, frez ⌀${D}: ${torTxt}.`;

  return (
    <div className="od">
      <div className="od-tabs">
        <Przyciski label="Przykład" radio v={tab} set={(v) => setTab(v as "walek" | "kieszen")} items={[["walek", "Wałek"], ["kieszen", "Kieszeń"]]} />
        <button type="button" className="ia-play od-reset" onClick={reset}>Zacznij od nowa</button>
      </div>
      {tab === "walek" ? (
        <Fig id="odw" title="Toczenie wałka 42CrMo4: ⌀42 → ⌀40" h={252}
          legend={[["acc", "warstwa do zdjęcia (powiększona)"], ["stock", "materiał"]]}
          caption={<>{opisWalek} Proporcje poglądowe.</>}
          notes={<div className="wzor-suwaki fig-ws fig-obok od-kroki">
            <Krok n={1} q="Której twardości szukasz w tabeli? Rysunek: 50 HRC po końcowej obróbce cieplnej. Świadectwo partii: 220 HBW. Toczysz wcześniej." odp={ODP_TWARDOSC} v={tw} set={setTw} />
            <Krok n={2} q="Jaką głębokość skrawania wpiszesz do karty doboru?" odp={ODP_AP} v={ap} set={setAp} />
            <div className="mz-pyt od-krok">
              <p className="mz-q"><span className="od-n">3</span> Wariant powierzchni</p>
              <Przyciski label="Wariant powierzchni" radio v={rowek ? "b" : "a"} set={(v) => setRowek(v === "b")} items={[["a", "A: pełny obwód"], ["b", "B: przez odcinek biegnie rowek wpustowy"]]} />
              <p className="mz-wyj" aria-live="polite">{rowek
                ? <>Dno rowka leży poniżej powierzchni ⌀40, więc przy każdym obrocie ostrze wyjdzie z materiału i ponownie się w niego zagłębi. W katalogu sprawdź dopuszczalny stopień przerwania skrawania, przygotowanie krawędzi i zalecenia dla stabilności układu. Uzasadnioną odpowiedzią może być ten sam gatunek, jeżeli producent dopuszcza oba przypadki.</>
                : <>Zacznij od rodziny płytek z węglika powlekanego do toczenia stali. W katalogu Sandvik Coromant przykładem gatunku do dalszego sprawdzenia jest GC4425. Odszukaj płytkę zgodną z oprawką, sprawdź kierunek pracy, dostęp, promień naroża i pole pracy łamacza przy aₚ = 1 mm i wybranym posuwie. Sam symbol GC4425 nie określa kształtu płytki ani łamacza.</>}</p>
            </div>
            <div className="od-wynik">
              <p className="mz-q">Wynik do zapisania</p>
              <p>Toczenie zewnętrzne, 42CrMo4 w stanie z bieżącej operacji, {tw === 1 ? "220 HBW" : tw === 2 ? "twardość nieznana — brakuje danych" : "twardość: wybierz w kroku 1"}, aₚ = {ap === 1 ? "1 mm" : "wybierz w kroku 2"}, wariant {rowek ? "B" : "A"}, rodzina węglików powlekanych.</p>
              <p className="t83-dna">Do pełnego oznaczenia brakuje m.in. kodu oprawki, wymagań powierzchni i posuwu do sprawdzenia łamacza. Jeśli ich nie znasz, zapisz, czego brakuje.</p>
            </div>
          </div>}>
          {(c) => <RysWalek rowek={rowek} c={c} />}
        </Fig>
      ) : (
        <Fig id="odk" title="Wykończenie ścian kieszeni 50 × 30 × 12" h={262}
          legend={[["acc", "tor środka freza"], ["bad", "materiał, którego frez nie zdejmie"], ["stock", "przedmiot i frez"]]}
          caption={<>{opisKieszen} Proporcje w skali. Animacja pokazuje tor, nie potwierdza braku kolizji.</>}
          notes={<div className="wzor-suwaki fig-ws fig-obok od-kroki">
            <div className="od-ster">
              <Przyciski label="Frez" radio v={String(D)} set={(v) => setD(Number(v))} items={KIESZEN.frezy.map((d) => [String(d), `⌀${d}`])} />
              <Przyciski label="Promień naroża" radio v={String(R)} set={(v) => { setR(Number(v)); setFr(null); }} items={KIESZEN.promienie.map((r) => [String(r), `R${r}`])} />
              <Odtworz play={play} set={setPlay} />
            </div>
            <p className="t83-dna" aria-live="polite">{stan === "brak" ? <>R{R} − ⌀{D}/2 &lt; 0: brak toru środka w narożu.</> : <>Promień toru środka: R{R} − ⌀{D}/2 = {fmt(promienToru(R, D))} mm.</>} Granica geometryczna ⌀{dGranica(R)}, zalecenie do 1,5 × R = ⌀{fmt(dMaxZalecenie(R))}. Przy programowaniu konturu z korekcją promienia nie odejmuj promienia freza po raz drugi.</p>
            <Krok n={1} q={`Którym narzędziem zaczniesz sprawdzanie katalogu? Naroża R${R}, na ścianach 0,3 mm naddatku, dno gotowe.`} odp={odpFrez} v={fr} set={(i) => { setFr(i); if (i < KIESZEN.frezy.length) setD(KIESZEN.frezy[i]); }} />
            <Krok n={2} q={`Której kolumny tabeli potrzebujesz dla ⌀${D}? W tabeli CoroMill Dura kolumna aₚ = 1,5D dotyczy aₑ = 0,1D.`} odp={odpKol} v={kol} set={setKol} />
            <div className="od-wynik">
              <p className="mz-q">Wynik do zapisania</p>
              <p>{fr !== null && fr < KIESZEN.frezy.length ? <>Kandydat: frez monolityczny węglikowy ⌀{KIESZEN.frezy[fr]} do stali.</> : <>Kandydat: wybierz frez w kroku 1.</>} Potwierdź użyteczną długość części skrawającej, maksymalną głębokość, prześwit oprawki, wysięg, geometrię naroża przy dnie i liczbę czynnych ostrzy.</p>
              <p className="t83-dna">Sprawdź, czy obróbka całej wysokości jest dopuszczalna. Jeżeli wymaga podziału, przelicz aₚ dla pojedynczego przejścia.</p>
            </div>
          </div>}>
          {(c) => <g ref={ref}><RysKieszen D={D} R={R} u={play ? t / 8 : 0.12} c={c} /></g>}
        </Fig>
      )}
    </div>
  );
}

/** Sprawdź się: trzy pytania z lekcji 09.04 (bez punktów, odpowiedź można zmienić). */
export function OdRysunkuSprawdz() {
  return (
    <div className="od-sprawdz wzor-suwaki fig-ws" role="group" aria-label="Sprawdź się: trzy pytania">
      <Pytanie q="Po obróbce cieplnej wałek wraca na tokarkę. Co zmieniasz w karcie?" dobra={1}
        odp={["Nic, materiał jest ten sam", "Ponownie określam stan i twardość, zakres operacji, naddatek i warunki kontaktu"]}
        wyj={() => <>Poprzedni wybór wymaga ponownego potwierdzenia, bo zmienił się stan materiału.</>} />
      <Pytanie q="Konstruktor zmienia R6 na R4. Czy ⌀8 nadal daje płynny łuk środka w narożu?" dobra={1}
        odp={["Tak", "Nie, promień toru spada do zera"]}
        wyj={() => <>R4 − 4 = 0 mm. Dla zalecenia 1,5 × R rozważ ⌀6 lub mniejszy i sprawdź jego zasięg.</>} />
      <Pytanie q="Czy można obliczyć obroty na podstawie samego gatunku stali i średnicy?" dobra={1}
        odp={["Tak, wystarczy wzór na obroty", "Nie, brakuje prędkości skrawania dla danego narzędzia i warunków"]}
        wyj={() => <>Wzór potrzebuje prędkości skrawania, a ta pochodzi z danych producenta dla konkretnego narzędzia, materiału w danym stanie i warunków.</>} />
    </div>
  );
}
