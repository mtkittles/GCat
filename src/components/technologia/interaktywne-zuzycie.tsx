"use client";

import { useId, useRef, useState } from "react";
import { Dim, Fig, T } from "@/components/fig";
import { cofniecie, czasDoProgu, GRANICE, maksimum, minSek, PASMA, type Pasmo, PROBA, PROG, przyrost, SERIA, srednia, srednica, STREFY, szerokosc, tempo } from "@/lib/zuzycie";
import { WearPanel } from "./figs-proces";
import { Odtworz, Przyciski, Suwak, useClock } from "./interaktywne-obliczenia";

/* Zużycie ostrza (raport 01–09, 07.L07): atlas ośmiu postaci, wskaźniki, mikroskop poglądowy, próba z pięcioma pomiarami, wymiar wałka i otworu, seria części. Rachunki: lib/zuzycie.ts. */
const r1 = (x: number) => Math.round(x * 10) / 10;
const pl = (x: number, d = 2) => x.toFixed(d).replace(".", ",").replace("-", "−");

/* ================= atlas ośmiu postaci ================= */
/* Osobno: cecha (co się stało), możliwe przyczyny, co sprawdzić. Wygląd nie rozstrzyga przyczyny (Łukasz, 19.12.2026). */
const FORMY: { k: string; n: string; kind: number; gdzie: string; cecha: string; przy: string; spr: string }[] = [
  { k: "prz", n: "zużycie przyłożenia", kind: 1, gdzie: "Pasmo na przyłożeniu, od krawędzi w dół.", cecha: "Ubyło ostrza. Pasmo ma drobny, gładki ślad.", przy: "Ścieranie przez twarde składniki materiału, nasilane przez prędkość.", spr: "Szerokość pasma i prędkość skrawania." },
  { k: "kra", n: "krater", kind: 2, gdzie: "Zagłębienie na natarciu, za krawędzią.", cecha: "Ubyło ostrza tam, gdzie spływa wiór.", przy: "Kilka mechanizmów naraz, w tym dyfuzja w wysokiej temperaturze.", spr: "Głębokość i odległość krateru od krawędzi, prędkość." },
  { k: "nar", n: "narost", kind: 3, gdzie: "Na natarciu przy krawędzi.", cecha: "Przybyło materiału części. Ubytek może się kryć pod spodem.", przy: "Przywieranie materiału w zakresie prędkości, który temu sprzyja.", spr: "Zakres prędkości, ostrość krawędzi, stan po oczyszczeniu." },
  { k: "krb", n: "karb", kind: 4, gdzie: "Wąski ubytek na linii głębokości skrawania.", cecha: "Ubyło ostrza w jednym miejscu, na końcu pracującej krawędzi.", przy: "Umocniona warstwa, naskórek odlewu albo przywieranie.", spr: "Stan powierzchni przed przejściem i głębokość skrawania." },
  { k: "odk", n: "odkształcenie plastyczne", kind: 5, gdzie: "Naroże i krawędź.", cecha: "Ostrze zmieniło kształt. Materiału nie musiało ubyć.", przy: "Za wysoka temperatura i obciążenie dla danego gatunku.", spr: "Zarys na tle nowej krawędzi, prędkość, posuw, gatunek." },
  { k: "ciep", n: "pęknięcia cieplne", kind: 6, gdzie: "Rząd pęknięć w poprzek krawędzi.", cecha: "Pęknięcia, często w podobnych odstępach.", przy: "Nagrzewanie i chłodzenie na przemian, zwykle przy frezowaniu.", spr: "Czy ciecz płynie bez przerw i czy operacji nie lepiej prowadzić na sucho." },
  { k: "wyk", n: "wykruszenie", kind: 7, gdzie: "Szczerby na krawędzi.", cecha: "Ubyło ostrza. Ślad jest poszarpany, przypomina ząbki piły.", przy: "Uderzenia, drgania, przeciążenie, osadzenie płytki.", spr: "Sztywność, bicie, wysięg i wejście w materiał." },
  { k: "lus", n: "łuszczenie", kind: 8, gdzie: "Płaskie odpryski na natarciu.", cecha: "Odpadły cienkie płatki powierzchni.", przy: "Naprężenia ściskające, np. przy materiałach hartowanych.", spr: "Obciążenie krawędzi i zalecenia do danego gatunku." },
];
const KOLEJNOSC = [3, 6, 0, 7, 2, 5, 1, 4];
export function WearAtlas() {
  const id = useId(), [tryb, setTryb] = useState("atlas"), [k, setK] = useState("prz"), [w, setW] = useState(72), [nr, setNr] = useState(0), [odp, setOdp] = useState("");
  const [ref, t, play, setPlay] = useClock(true), quiz = tryb === "quiz", z = quiz ? FORMY[KOLEJNOSC[nr]] : FORMY.find((x) => x.k === k)!;
  const g = play ? 50 - 46 * Math.cos((t * 2 * Math.PI) / 7) : w, gx = r1(20 + g * 3.2), dobrze = odp === z.k;
  return (
    <Fig id="zat" title="Osiem postaci zużycia" h={214}
      legend={[["acc", "ubytek, odkształcenie"], ["bad", "narost, pęknięcia"]]}
      caption={<>Schematy bez skali: góra to natarcie, boki to przyłożenie. Wygląd jest wskazówką, a przyczynę trzeba sprawdzić.</>}
      notes={<div className="wzor-suwaki fig-ws fig-obok">
        <Przyciski radio label="Tryb" v={tryb} set={(v) => { setTryb(v); setOdp(""); }} items={[["atlas", "atlas"], ["quiz", "rozpoznaj postać"]]} />
        <div className="ws-rows ws-slowa"><Suwak id={`${id}-w`} sym="odsłoń" min={4} max={96} step={1} v={Math.round(g)} set={(v) => { setPlay(false); setW(v); }} txt={`${Math.round(g)}%`} /></div>
        <div className="ia-akcje"><Odtworz play={play} set={(v) => { if (!v) setW(Math.round(g)); setPlay(v); }} />{quiz && <button type="button" className="ia-play" onClick={() => { setNr((nr + 1) % FORMY.length); setOdp(""); }}>Następna</button>}</div>
        <Przyciski radio={!quiz} label={quiz ? "Co to za postać?" : "Postać zużycia"} v={quiz ? odp : k} set={quiz ? setOdp : setK} items={FORMY.map((x) => [x.k, x.n])} />
        <div aria-live="polite">{quiz && !dobrze ? <p className="t83-dna">{odp ? `To nie ${FORMY.find((x) => x.k === odp)!.n}. Sprawdź, gdzie leży ślad i czy materiału przybyło, czy ubyło.` : "Co widać na ostrzu? Wybierz nazwę."}</p>
          : <dl className="mht-dl">{quiz && <div><dt>Dobrze</dt><dd><b>{z.n}</b></dd></div>}<div><dt>Gdzie</dt><dd>{z.gdzie}</dd></div><div><dt>Cecha</dt><dd><b>{z.cecha}</b></dd></div><div><dt>Możliwe przyczyny</dt><dd>{z.przy}</dd></div><div><dt>Sprawdź</dt><dd>{z.spr}</dd></div></dl>}</div>
      </div>}>
      {() => <g ref={ref}>
        <clipPath id={`${id}-n`}><rect x={0} y={0} width={gx} height={214} /></clipPath><clipPath id={`${id}-z`}><rect x={gx} y={0} width={360 - gx} height={214} /></clipPath>
        {[["n", z.kind], ["z", 0]].map(([c, kind]) => <g key={c} clipPath={`url(#${id}-${c})`}><g transform="translate(180 120) scale(2) translate(-87 -60)"><WearPanel px={0} py={0} label="" kind={kind as number} /></g></g>)}
        <line x1={gx} x2={gx} y1={34} y2={200} className="p-con" strokeDasharray="5 4" />
        {gx > 60 && <T x={gx - 6} y={210} anchor="end" cls="t-sm">zużyta</T>}{gx < 310 && <T x={gx + 6} y={210} cls="t-sm">nowa</T>}
      </g>}
    </Fig>
  );
}

/* ================= wskaźniki ================= */
const WSK: Record<string, { d: string; jak: string }> = {
  VBB: { d: "Średnia szerokość pasma w strefie B.", jak: "Używana, gdy pasmo jest równe." },
  VBBmax: { d: "Największa szerokość pasma w strefie B.", jak: "Używana, gdy pasmo jest nierówne." },
  VBC: { d: "Szerokość pasma w narożu, w strefie C.", jak: "Oceniana osobno. Nie wchodzi do średniej." },
  VBN: { d: "Szerokość karbu w strefie N, na końcu głębokości skrawania.", jak: "Oceniana osobno. Nie wchodzi do średniej." },
  KT: { d: "Największa głębokość krateru.", jak: "Mierzona od pierwotnej powierzchni natarcia." },
  KM: { d: "Odległość od krawędzi do najgłębszego miejsca krateru.", jak: "Pokazuje, gdzie zmierzono KT." },
  KB: { d: "Odległość od krawędzi do tylnej granicy krateru.", jak: "Nie jest szerokością samego krateru." },
  KF: { d: "Odległość od krawędzi do przedniej granicy krateru.", jak: "Im mniejsza, tym cieńszy pasek ostrza zostaje przy krawędzi." },
};
export function WearMeasure() {
  const [k, setK] = useState("VBB"), x0 = 40, KF = 76, KM = 122, KB = 168, on = (n: string) => n === k;
  return (
    <Fig id="zmb" title="Co i gdzie się mierzy" h={352}
      legend={[["acc", "zużycie i wybrany wymiar"], ["cons", "pierwotna krawędź i strefy"]]}
      caption={<>Wskaźniki według PN-ISO 3685, za Zaleskim i Matuszakiem. Wszystkie odległości mierzy się od pierwotnego położenia krawędzi.</>}
      notes={<div className="wzor-suwaki fig-ws fig-obok">
        <div className="cm-par"><span>na przyłożeniu</span><Przyciski label="Wskaźniki na przyłożeniu" v={k} set={setK} items={["VBB", "VBBmax", "VBC", "VBN"].map((x) => [x, x])} /></div>
        <div className="cm-par"><span>na natarciu</span><Przyciski label="Wskaźniki na natarciu" v={k} set={setK} items={["KT", "KM", "KB", "KF"].map((x) => [x, x])} /></div>
        <dl className="mht-dl" aria-live="polite"><div><dt>{k}</dt><dd><b>{WSK[k].d}</b></dd></div><div><dt>Użycie</dt><dd>{WSK[k].jak}</dd></div><div><dt>Jednostka</dt><dd>mm</dd></div></dl>
      </div>}>
      {(c) => <g>
        <T x={14} y={42} cls="t-sm t-b">przyłożenie</T>
        <rect x={14} y={60} width={270} height={66} className="holder" />
        <path d="M14 60H284V76C276 98 264 104 254 78L188 78C180 94 170 94 162 78L72 77C52 82 30 92 14 84Z" className="wear" />
        <line x1={14} y1={60} x2={300} y2={60} className="p-cons" />
        {[70, 238].map((x) => <line key={x} x1={x} y1={50} x2={x} y2={132} className="p-cons" />)}
        {([[42, "C"], [154, "B"], [262, "N"]] as const).map(([x, n]) => <T key={n} x={x} y={143} anchor="middle" cls={`t-mono ${(n === "B" && k.startsWith("VBB")) || (n === "C" && on("VBC")) || (n === "N" && on("VBN")) ? "t-acc t-b" : "t-mut"}`}>{n}</T>)}
        {on("VBB") && <><line x1={72} x2={306} y1={78} y2={78} className="p-acc" strokeDasharray="4 3" /><Dim c={c} x1={302} y1={60} x2={302} y2={78} label="VBB" cls="t-mono t-acc t-b" lside={-1} /></>}
        {on("VBBmax") && <><line x1={175} x2={306} y1={90} y2={90} className="p-ext" /><Dim c={c} x1={302} y1={60} x2={302} y2={90} label="VBBmax" cls="t-mono t-acc t-b" lside={-1} /></>}
        {on("VBC") && <><line x1={26} x2={306} y1={87} y2={87} className="p-ext" /><Dim c={c} x1={302} y1={60} x2={302} y2={87} label="VBC" cls="t-mono t-acc t-b" lside={-1} /></>}
        {on("VBN") && <><line x1={265} x2={306} y1={96} y2={96} className="p-ext" /><Dim c={c} x1={302} y1={60} x2={302} y2={96} label="VBN" cls="t-mono t-acc t-b" lside={-1} /></>}

        <T x={14} y={172} cls="t-sm t-b">natarcie z góry</T>
        <rect x={x0} y={180} width={270} height={54} className="holder" />
        <ellipse cx={(KF + KB) / 2} cy={207} rx={(KB - KF) / 2} ry={18} className="wear" />
        <T x={14} y={262} cls="t-sm t-b">natarcie w przekroju</T>
        <path d={`M${x0} 272H${KF}C${KF + 14} 290 ${KM - 12} 294 ${KM} 294C${KM + 20} 294 ${KB - 10} 284 ${KB} 272H310V330H${x0 + 7}Z`} className="holder" />
        <path d={`M${KF} 272C${KF + 14} 290 ${KM - 12} 294 ${KM} 294C${KM + 20} 294 ${KB - 10} 284 ${KB} 272Z`} className="wear" />
        <line x1={x0} x2={x0} y1={176} y2={240} className="p-cons" /><line x1={x0} x2={x0} y1={268} y2={336} className="p-cons" /><line x1={x0} x2={314} y1={272} y2={272} className="p-cons" />
        {([["KF", KF], ["KM", KM], ["KB", KB]] as const).map(([n, x]) => on(n) && <g key={n}><line x1={x} x2={x} y1={207} y2={318} className="p-ext" /><Dim c={c} x1={x0} y1={312} x2={x} y2={312} label={n} cls="t-mono t-acc t-b" lside={1} /></g>)}
        {on("KT") && <><line x1={KM} x2={208} y1={294} y2={294} className="p-ext" /><Dim c={c} x1={202} y1={272} x2={202} y2={294} label="KT" cls="t-mono t-acc t-b" lside={-1} /></>}
        <T x={x0} y={348} cls="t-sm">pierwotna krawędź</T>
      </g>}
    </Fig>
  );
}

/* ================= mikroskop poglądowy ================= */
const ZAD: Record<string, { n: string; w: string; cel: (k: Pasmo) => number; z: readonly [number, number] }> = {
  sr: { n: "średnia w B", w: "VBB", cel: (k) => srednia(k), z: STREFY.B },
  mx: { n: "maksimum w B", w: "VBBmax", cel: (k) => maksimum(k), z: STREFY.B },
  kb: { n: "największa w N", w: "VBN", cel: (k) => maksimum(k, STREFY.N), z: STREFY.N },
};
const YK = 76;
export function WearMicroscope() {
  const id = useId(), [k, setK] = useState<Pasmo>("rowne"), [zad, setZad] = useState("sr"), [m, setM] = useState(0.4), [zoom, setZoom] = useState("1"), [skala, setSkala] = useState(true), [spr, setSpr] = useState(false);
  const ref = useRef<SVGGElement>(null), ciagnie = useRef(false), s = 100 * Number(zoom), od = zoom === "1" ? -0.08 : zad === "kb" ? 1.56 : 0.76, X = (v: number) => r1(12 + (v - od) * s), Y = (v: number) => r1(YK + v * s), Z = ZAD[zad], cel = Z.cel(k), blad = m - cel, ok = Math.abs(blad) <= 0.0201;
  const ust = (v: number) => { setM(Math.round(Math.min(0.8, Math.max(0, v)) * 100) / 100); setSpr(false); };
  const rusz = (e: React.PointerEvent) => { const svg = ref.current?.ownerSVGElement, q = svg?.getScreenCTM(); if (!svg || !q) return; const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; ust((p.matrixTransform(q.inverse()).y - YK) / s); };
  const xs = Array.from({ length: 161 }, (_, i) => (i / 160) * 3.2), pas = `M${X(0)} ${YK}${xs.map((v) => `L${X(v)} ${Y(szerokosc(k, v))}`).join("")}L${X(3.2)} ${YK}Z`;
  const reg = PASMA[k].regularne, kr = zad === "kb" ? null : reg === (zad === "sr") ? (reg ? 0.3 : 0.6) : null;
  return (
    <Fig id="zmk" title="Zmierz pasmo pod mikroskopem" h={268}
      legend={[["acc", "linia pomiarowa"], ["cons", "granice stref"]]}
      caption={<>Rysunek poglądowy ze skalą, nie zdjęcie. Krawędź u góry, pasmo zużycia jest jasne.</>}
      notes={<div className="wzor-suwaki fig-ws fig-obok">
        <div className="cm-par"><span>pasmo</span><Przyciski radio label="Pasmo" v={k} set={(v) => { setK(v as Pasmo); setSpr(false); }} items={Object.entries(PASMA).map(([a, b]) => [a, b.n])} /></div>
        <div className="cm-par"><span>co mierzysz</span><Przyciski radio label="Co mierzysz" v={zad} set={(v) => { setZad(v); setSpr(false); }} items={Object.entries(ZAD).map(([a, b]) => [a, b.n])} /></div>
        <div className="ws-rows"><Suwak id={`${id}-m`} sym="linia" min={0} max={0.8} step={0.01} v={m} set={ust} txt={skala ? `${pl(m)} mm` : "bez skali"} /></div>
        <p className="cm-wyn" aria-live="polite">{skala ? <><b>{Math.round(m * s)} px ÷ {s} px/mm = {pl(m)} mm</b></> : <span>Bez skali nie podasz milimetrów. Z takiego obrazu rozpoznasz tylko postać zużycia.</span>}</p>
        <div className="ia-akcje">
          <button type="button" className="ia-play" disabled={!skala} onClick={() => setSpr(true)}>Sprawdź pomiar</button>
          <button type="button" className="ia-play" aria-pressed={zoom === "2"} onClick={() => setZoom(zoom === "1" ? "2" : "1")}>Powiększ 2×</button>
          <button type="button" className="ia-play" aria-pressed={!skala} onClick={() => { setSkala(!skala); setSpr(false); }}>Ukryj skalę</button>
        </div>
        <div aria-live="polite">{spr && skala && <p className="t83-dna"><b>{ok ? "Dobrze." : blad > 0 ? "Linia jest za nisko." : "Linia jest za wysoko."}</b> {ok ? `${Z.w} ≈ ${pl(cel)} mm. ` : zad === "sr" ? "Pola nad linią i pod linią mają się wyrównać w strefie B." : "Linia ma dotknąć najniższego miejsca pasma w tej strefie."}
          {ok && (kr ? `Kryterium tej próby to ${pl(kr)} mm, więc granica ${cel >= kr ? "jest przekroczona" : "nie jest osiągnięta"}.` : zad === "kb" ? "Karb ocenia się osobno, bez porównania z granicą dla strefy B." : reg ? "Pasmo jest równe, więc o kryterium decyduje średnia." : "Pasmo jest nierówne, więc średnia zaniża stan krawędzi. Zmierz maksimum.")}</p>}</div>
      </div>}>
      {() => <g ref={ref}>
        <clipPath id={`${id}-k`}><rect x={12} y={48} width={336} height={200} /></clipPath>
        <g clipPath={`url(#${id}-k)`}>
          <rect x={12} y={48} width={336} height={200} className="zmk-t" />
          <rect x={X(0)} y={YK} width={r1(3.2 * s)} height={200} className="zmk-p" />
          <path d={pas} className="zmk-w" />
          <clipPath id={`${id}-p`}><path d={pas} /></clipPath>
          <g clipPath={`url(#${id}-p)`}>{Array.from({ length: 106 }, (_, i) => { const v = 0.015 + i * 0.03 + 0.008 * Math.sin(i * 2.3); return <line key={i} x1={X(v)} x2={X(v + 0.004)} y1={YK} y2={Y(0.8)} className="zmk-r" opacity={0.25 + 0.5 * Math.abs(Math.sin(i * 1.7))} />; })}</g>
          {spr && ok && <rect x={X(Z.z[0])} y={YK} width={r1((Z.z[1] - Z.z[0]) * s)} height={r1(cel * s)} className="zmk-o" />}
          <line x1={12} x2={348} y1={YK} y2={YK} className="zmk-e" />
          {[0.8, 2.4].map((v) => <line key={v} x1={X(v)} x2={X(v)} y1={48} y2={248} className="zmk-e" />)}
          <line x1={12} x2={348} y1={Y(m)} y2={Y(m)} className="zmk-lo" /><line x1={12} x2={348} y1={Y(m)} y2={Y(m)} className="zmk-l" />
          <path d={`M334 ${Y(m)}l-7 -7v14z`} className="zmk-g" />
          {skala && <><rect x={20} y={222} width={s * 0.5 + 12} height={20} rx={3} className="zmk-b" /><path d={`M26 238V234H${26 + s * 0.5}V238`} className="zmk-s" /><T x={26 + s * 0.25} y={231} anchor="middle" cls="zmk-n">0,5 mm</T></>}
        </g>
        {([["C", 0.4], ["B", zoom === "1" ? 1.6 : zad === "kb" ? 2 : 1.6], ["N", 2.8]] as const).map(([n, v]) => X(v) > 14 && X(v) < 346 && <T key={n} x={X(v)} y={42} anchor="middle" cls={`t-mono ${n === (zad === "kb" ? "N" : "B") ? "t-acc t-b" : "t-mut"}`}>{n}</T>)}
        <rect x={12} y={48} width={336} height={200} className="p-con" fill="none" pointerEvents="none" />
        <rect x={12} y={Math.max(48, Y(m) - 22)} width={336} height={44} fill="transparent" className="chr-chwyt"
          onPointerDown={(e) => { ciagnie.current = true; e.currentTarget.setPointerCapture(e.pointerId); rusz(e); }} onPointerMove={(e) => { if (ciagnie.current) rusz(e); }} onPointerUp={() => { ciagnie.current = false; }} onPointerCancel={() => { ciagnie.current = false; }} />
        <T x={12} y={262} cls="t-sm">przeciągnij linię na dolny brzeg pasma</T>
      </g>}
    </Fig>
  );
}

/* ================= próba: pięć pomiarów ================= */
export function WearTest() {
  const id = useId(), [widac, setWidac] = useState([true, true, true, true, true]), [prog, setProg] = useState(PROG), [eks, setEks] = useState(false), [t0, setT0] = useState(0), [stoj, setStoj] = useState(24), [ref, t, play, setPlay] = useClock(true, false);
  const czas = play ? Math.min(24, ((t - t0) * 5) % 34) : stoj, p = PROBA.filter((x, i) => widac[i] && x.t <= czas), w = czasDoProgu(p, prog), X = (v: number) => r1(44 + v * 11), Y = (v: number) => r1(232 - v * 440);
  const pauza = () => { setStoj(czas); setPlay(false); };          // pauza zostaje w swojej minucie, bez przyszłych pomiarów
  const te = PROBA[0].t + (prog - PROBA[0].vb) / tempo(PROBA[0], PROBA[2]), tw = "t" in w ? w.t : null;
  return (
    <Fig id="zpr" title="Próba: kiedy pasmo osiągnęło granicę" h={284}
      legend={[["acc", "pomiary VBB"], ["cons", "przyjęta granica"], ...(eks ? [["bad", "ekstrapolacja"] as ["bad", string]] : [])]}
      caption={<>Dane przykładowe dla jednej krawędzi. Czas oznacza wyłącznie czas skrawania, a wynik nie jest czasem bezpiecznej pracy.</>}
      notes={<div className="wzor-suwaki fig-ws fig-obok">
        <div className="cm-par"><span>pomiary po minutach (kliknij, żeby ukryć)</span><div className="mht-chips" role="group" aria-label="Pomiary na wykresie">{PROBA.map((x, i) => <button key={x.t} type="button" aria-pressed={widac[i]} aria-label={`pomiar po ${x.t} min`} onClick={() => { pauza(); setWidac(widac.map((v, j) => (j === i ? !v : v))); }}>{x.t}</button>)}</div></div>
        <div className="ws-rows ws-slowa"><Suwak id={`${id}-p`} sym="granica" min={0.2} max={0.4} step={0.01} v={prog} set={setProg} txt={`${pl(prog)} mm`} /></div>
        <div className="ws-wynik" aria-live={play ? "off" : "polite"}>{w.typ === "miedzy" ? <span>między {w.a.t}. a {w.b.t}. minutą, ok. <b>{minSek(w.t)}</b></span> : w.typ === "dokladnie" ? <span>zmierzono po <b>{minSek(w.t)}</b></span> : w.typ === "wczesniej" ? <span>granica przekroczona już w pierwszym pomiarze</span> : <span>Nie zarejestrowano osiągnięcia progu.</span>}</div>
        <p className="t83-dna">{w.typ === "miedzy" ? `Przybliżenie liniowe między sąsiednimi pomiarami ${pl(w.a.vb)} i ${pl(w.b.vb)} mm.` : w.typ === "brak" ? "Nie przedłużaj krzywej poza ostatni pomiar. Potrzebny jest kolejny pomiar tej samej krawędzi." : w.typ === "dokladnie" ? "Pomiar trafił w granicę, więc nic nie trzeba przybliżać." : "Nie wiadomo, kiedy to się stało. Pierwszy pomiar był za późno."}</p>
        <div className="ia-akcje"><Odtworz play={play} set={(v) => { if (v) { setT0(czas < 24 ? t - czas / 5 : t); setPlay(true); } else pauza(); }} /><button type="button" className="ia-play" aria-pressed={eks} onClick={() => setEks(!eks)}>Pokaż prognozę z dwóch pomiarów</button><button type="button" className="ia-play" onClick={() => { setPlay(false); setStoj(24); setWidac([true, true, true, true, true]); setProg(PROG); setEks(false); }}>Od początku</button></div>
        {eks && <p className="t83-dna" aria-live="polite"><b>Ekstrapolacja, nie wynik.</b> Prosta przez pomiary po 2 i 12 min wskazuje {minSek(te)}. {tw !== null && w.typ !== "wczesniej" && te - tw > 0.1 ? `W tej próbie granica minęła ${minSek(te - tw)} wcześniej, bo zużycie przyspieszyło.` : "Bez dalszych pomiarów nie ma jej czym sprawdzić."}</p>}
      </div>}>
      {(c) => <g ref={ref}>
        <line x1={44} x2={346} y1={232} y2={232} className="ax" markerEnd={c.a("dim")} /><line x1={44} x2={44} y1={232} y2={42} className="ax" markerEnd={c.a("dim")} />
        {[0, 5, 10, 15, 20, 25].map((v) => <g key={v}><line x1={X(v)} x2={X(v)} y1={232} y2={236} className="ax" /><T x={X(v)} y={249} anchor="middle" cls="t-tick">{v}</T></g>)}{[0.1, 0.2, 0.3, 0.4].map((v) => <T key={v} x={38} y={Y(v) + 4} anchor="end" cls="t-tick">{pl(v, 1)}</T>)}
        <T x={346} y={268} anchor="end" cls="t-ax">czas skrawania, min</T><T x={52} y={46} cls="t-ax">VBB, mm</T>
        <line x1={44} x2={338} y1={Y(prog)} y2={Y(prog)} className="p-cons" /><T x={50} y={Y(prog) - 6} cls="t-sm">granica {pl(prog)}</T>
        {eks && <><path d={`M${X(2)} ${Y(0.08)}L${X(Math.min(26, te))} ${Y(PROBA[0].vb + 0.01 * (Math.min(26, te) - 2))}`} className="p-bad" strokeDasharray="6 5" fill="none" />{te <= 26 && <circle cx={X(te)} cy={Y(prog)} r={5} className="p-bad" fill="none" />}</>}
        <path d={p.map((x, i) => `${i ? "L" : "M"}${X(x.t)} ${Y(x.vb)}`).join("")} className="p-acc thick" fill="none" />
        {PROBA.map((x, i) => widac[i] && x.t <= czas ? <g key={x.t}><circle cx={X(x.t)} cy={Y(x.vb)} r={5} className="zpk" /><T x={X(x.t) + (i ? -5 : 6)} y={Y(x.vb) + (i ? -9 : 18)} anchor={i ? "end" : "start"} cls="t-mono t-sm">{pl(x.vb)}</T></g> : <circle key={x.t} cx={X(x.t)} cy={232} r={3} className="p-con" fill="none" />)}
        {tw !== null && w.typ !== "wczesniej" && <><line x1={X(tw)} x2={X(tw)} y1={Y(prog)} y2={232} className="p-ext" /><circle cx={X(tw)} cy={Y(prog)} r={4} className="cpo-v" /></>}
        {czas < 24 && <><line x1={X(czas)} x2={X(czas)} y1={232} y2={56} className="p-con" strokeDasharray="2 4" /><T x={X(czas) + 5} y={224} cls="t-sm">po {Math.floor(czas)} min</T></>}
      </g>}
    </Fig>
  );
}

/* ================= wałek i otwór w polu tolerancji ================= */
export function WearDimension() {
  const id = useId(), [vb, setVb] = useState(0.3), [al, setAl] = useState(6), [t0, setT0] = useState(0), [ref, t, play, setPlay] = useClock(true, false), v = play ? Math.round(((((t - t0) / 6) % 1.15) > 1 ? 1 : ((t - t0) / 6) % 1.15) * 40) / 100 : vb;
  const dr = cofniecie(v, al), dw = srednica(40, v, al, "walek"), dO = srednica(40, v, al, "otwor"), gr = 0.0125 / Math.tan((al * Math.PI) / 180), S = 300, ex = 150, ey = 66, lx = r1(ex - dr * S), Y = (d: number) => r1(150 - (d - 40) * 600), poza = dw > 40.025;
  return (
    <Fig id="zwy" title="Zużycie a średnica: wałek i otwór" h={272}
      legend={[["acc", "pasmo zużycia i wymiar"], ["cons", "nowe ostrze"], "stock"]}
      caption={<>Uproszczony model: krawędź cofa się promieniowo o VBB · tg α i nic innego się nie zmienia. Nie służy do wyznaczania korekcji.</>}
      notes={<div className="wzor-suwaki fig-ws fig-obok">
        <div className="ws-rows"><Suwak id={`${id}-v`} sym="VBB" min={0} max={0.4} step={0.01} v={v} set={(x) => { setPlay(false); setVb(x); }} txt={`${pl(v)} mm`} /><Suwak id={`${id}-a`} sym="α" min={5} max={11} step={1} v={al} set={setAl} txt={`${al}°`} /></div>
        <dl className="mht-dl" aria-live={play ? "off" : "polite"}><div><dt>Wałek</dt><dd><b>⌀{pl(dw, 3)} mm</b>, {poza ? `${pl(dw - 40.025, 3)} mm ponad górną granicę` : "w polu tolerancji"}</dd></div><div><dt>Otwór</dt><dd><b>⌀{pl(dO, 3)} mm</b>, {poza ? `${pl(39.975 - dO, 3)} mm poniżej dolnej granicy` : "w polu tolerancji"}</dd></div></dl>
        <p className="t83-dna">Przy α = {al}° oba wymiary wychodzą z pola już przy VBB ok. {pl(gr)} mm.</p>
        <div className="ia-akcje"><Odtworz play={play} set={(x) => { if (!x) setVb(v); setT0(t); setPlay(x); }} /></div>
      </div>}>
      {(c) => <g ref={ref}>
        <T x={14} y={44} cls="t-sm t-b">przekrój ostrza</T>
        <path d={`M${lx} 56H196V248H${lx}Z`} fill={c.hatch} className="p-con" />
        <path d={`M30 ${ey}H${lx}V${r1(ey + v * S)}L${r1(ex - Math.tan((al * Math.PI) / 180) * 170)} ${ey + 170}L30 ${ey + 170}Z`} className="holder" />
        {v > 0 && <line x1={lx} x2={lx} y1={ey} y2={r1(ey + v * S)} className="p-acc thick" />}
        <path d={`M${lx} ${ey}H${ex}L${r1(ex - Math.tan((al * Math.PI) / 180) * v * S)} ${r1(ey + v * S)}`} className="p-cons" fill="none" />
        {v >= 0.06 && <><line x1={60} x2={lx} y1={r1(ey + v * S)} y2={r1(ey + v * S)} className="p-ext" /><Dim c={c} x1={76} y1={ey} x2={76} y2={r1(ey + v * S)} label="VBB" cls="t-mono t-acc t-b" lside={1} /></>}
        <T x={188} y={240} anchor="end" cls="t-sm">część</T>
        {([["wałek", 236, dw], ["otwór", 308, dO]] as const).map(([n, x, d]) => <g key={n}>
          <T x={x} y={44} anchor="middle" cls="t-sm t-b">{n}</T><line x1={x} x2={x} y1={52} y2={248} className="ax" />
          <rect x={x - 15} y={Y(40.025)} width={30} height={30} className="cwr-p" /><path d={`M${x - 15} ${Y(40.025)}H${x + 15}M${x - 15} ${Y(39.975)}H${x + 15}`} className="p-con" />
          <path d={`M${x} ${Y(40)}V${Y(d)}`} className={poza ? "p-bad thick" : "p-acc thick"} /><circle cx={x} cy={Y(d)} r={5} className={poza ? "cwr-c" : "zpk"} />
          <T x={x} y={264} anchor="middle" cls="t-mono t-sm">{pl(d, 3)}</T></g>)}
        <T x={272} y={Y(40.025) + 4} anchor="middle" cls="t-tick">40,025</T><T x={272} y={Y(39.975) + 4} anchor="middle" cls="t-tick">39,975</T>
      </g>}
    </Fig>
  );
}

/* ================= seria części ================= */
export function WearSeries() {
  const [n0, setN0] = useState(5), [stop, setStop] = useState(false), [t0, setT0] = useState({ t: 0, n: 1 }), [ref, t, play, setPlay] = useClock(true, false), N = SERIA.length, n = play ? Math.min(N, t0.n + Math.floor((t - t0.t) / 0.8)) : n0;
  const s = SERIA.slice(0, n), ost = s[n - 1], pr = przyrost(s), nast = ost + pr, X = (i: number) => r1(44 + i * 23), Y = (d: number) => r1(150 - (d - 40) * 2600), poza = s.findIndex((d) => d > GRANICE.gorna), zostalo = GRANICE.gorna - ost;
  const ust = (v: number) => { setPlay(false); setStop(false); setN0(v); };
  return (
    <Fig id="zse" title="Seria wałków: kiedy zareagować" h={252}
      legend={[["acc", "zmierzone części"], ["cons", "granice tolerancji"], ["ext", "prognoza kolejnej"]]}
      caption={<>Przykładowe odczyty średnicy ⌀40,000 ±0,025 mm. Pełny punkt to pomiar, pusty to przedłużenie trendu z trzech ostatnich różnic.</>}
      notes={<div className="wzor-suwaki fig-ws fig-obok">
        <p className="cm-wyn" aria-live={play ? "off" : "polite"}><b>sztuka {n}: {pl(ost, 3)} mm</b><span>{zostalo >= 0 ? `do górnej granicy ${pl(zostalo, 3)} mm` : `${pl(-zostalo, 3)} mm ponad granicą`}</span><span>trend {pr >= 0 ? "+" : ""}{pl(pr * 1000, 1)} µm na sztukę</span></p>
        <div className="ia-akcje">
          <button type="button" className="ia-play" disabled={n >= N || stop} onClick={() => ust(Math.min(N, n + 1))}>Następna sztuka</button>
          <button type="button" className="ia-play" disabled={stop} onClick={() => { setPlay(false); setN0(n); setStop(true); }}>Zatrzymaj i sprawdź krawędź</button>
          <Odtworz play={play && n < N} set={(v) => { if (v) { setStop(false); setT0({ t, n: n >= N ? 1 : n }); setPlay(true); } else ust(n); }} />
          <button type="button" className="ia-play" onClick={() => ust(1)}>Od początku</button>
        </div>
        <div aria-live="polite">{stop ? <p className="t83-dna"><b>{poza >= 0 ? "Za późno." : n >= 8 ? "Dobry moment." : "Wcześnie."}</b> {poza >= 0 ? `Sztuka ${poza + 1} przekroczyła granicę. Oddziel części od ostatniej dobrej kontroli i zgłoś to zgodnie z procedurą.` : n >= 8 ? "Trend przyspieszył, a wszystkie części są jeszcze w tolerancji. Obejrzyj krawędź i powtórz pomiar, zanim wprowadzisz korekcję." : "Wymiar zmienia się powoli. Kontrola niczemu nie szkodzi, ale te odczyty jeszcze jej nie wymuszają."}</p> : <p className="t83-dna">{poza >= 0 ? "Część wyszła poza tolerancję." : "Wybierz chwilę, w której zatrzymasz serię."}</p>}</div>
      </div>}>
      {(c) => <g ref={ref}>
        <rect x={44} y={Y(40.025)} width={300} height={r1(Y(39.975) - Y(40.025))} className="cwr-p" />
        <line x1={44} x2={44} y1={228} y2={40} className="ax" markerEnd={c.a("dim")} /><line x1={44} x2={350} y1={228} y2={228} className="ax" markerEnd={c.a("dim")} />
        {[40.025, 40, 39.975].map((d) => <g key={d}><line x1={44} x2={344} y1={Y(d)} y2={Y(d)} className={d === 40 ? "p-ext" : "p-cons"} /><T x={41} y={Y(d) + 4} anchor="end" cls="t-tick">{pl(d, 3)}</T></g>)}
        {SERIA.map((_, i) => <T key={i} x={X(i + 1) - 6} y={242} anchor="middle" cls="t-tick">{i + 1}</T>)}<T x={52} y={44} cls="t-ax">średnica, mm</T>
        <path d={s.map((d, i) => `${i ? "L" : "M"}${X(i + 1) - 6} ${Y(d)}`).join("")} className="p-acc" fill="none" />
        {n < N && n > 3 && <><path d={`M${X(n) - 6} ${Y(ost)}L${X(n + 1) - 6} ${Y(nast)}`} className="p-ext" strokeDasharray="4 3" /><circle cx={X(n + 1) - 6} cy={Y(nast)} r={4.5} className="cpo-v" /></>}
        {s.map((d, i) => <circle key={i} cx={X(i + 1) - 6} cy={Y(d)} r={4.5} className={d > GRANICE.gorna ? "cwr-c" : "zpk"} />)}
      </g>}
    </Fig>
  );
}
