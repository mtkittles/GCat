"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { Dim, Fig, T } from "@/components/fig";
import { FrezPion, FrezTarczowyBok, FrezTeowyPion, GlowicaBok } from "@/components/fig-narzedzia";
import { Odtworz, Przyciski, Przywroc, Suwak, useClock, zPrzykladem } from "@/components/sterowanie";
import { Pytanie } from "./interaktywne-przedmiot";

/*
  Dział Narzędzia, raport 01–09 (E6). 04.02 „Co chcesz wykonać?”: wybór cechy części, przekrój poglądowy,
  jedno zdanie o wejściu i odnośnik do karty (prototyp GCat-Dobor-frezu.html).
*/

type Opcja = { k: string; cecha: string; nazwa: string; karta: string; wejscie: string; profil: string };
const KARTA = "/technologia/narzedzia/";
export const OPCJE: Opcja[] = [
  { k: "dno", cecha: "Płaskie dno", nazwa: "Frez palcowy z płaskim czołem", karta: "frez-trzpieniowy-walcowy#dobór", wejscie: "Przy zamkniętej kieszeni sprawdź, czy frez pozwala wejść po rampie lub po linii śrubowej.", profil: "M98 140V196H262V140" },
  { k: "3d", cecha: "Powierzchnia 3D", nazwa: "Frez kulisty", karta: "frez-kulisty-i-z-narozem#dobór", wejscie: "Poniżej widzisz ślad jednego przejścia. Przy wykańczaniu zwróć uwagę na odstęp między torami.", profil: "M120 140A60 60 0 0 0 240 140" },
  { k: "promien", cecha: "Promień przy dnie", nazwa: "Frez z promieniem naroża", karta: "frez-kulisty-i-z-narozem#rodzaje", wejscie: "Płaski fragment czoła kształtuje dno, a promień na obwodzie tworzy przejście w ściankę.", profil: "M98 140V176Q98 196 118 196H242Q262 196 262 176V140" },
  { k: "plan", cecha: "Planowanie", nazwa: "Głowica do frezowania czołowego", karta: "glowica-frezowa#dobór", wejscie: "Rozpocznij z boku. Jeśli jest miejsce, zastosuj wejście po łuku zgodnie z zaleceniami producenta.", profil: "M25 140H335" },
  { k: "faza", cecha: "Faza", nazwa: "Frez do fazowania", karta: "frez-fazowy#dobór", wejscie: "Kąt pełny stożka wynosi tu 90°, a faza ma 45°. Przy nawiercaniu sprawdź przeznaczenie konkretnej odmiany.", profil: "M180 140L215 175" },
  { k: "rowek", cecha: "Rowek otwarty", nazwa: "Frez tarczowy", karta: "frez-tarczowy-i-teowy#dobór", wejscie: "Zapewnij miejsce na trzpień i korpus. Na przekroju wzdłuż osi narzędzia widać grubość tarczy.", profil: "M155 140V198H205V140" },
  { k: "teowy", cecha: "Rowek teowy", nazwa: "Frez do rowków teowych", karta: "frez-tarczowy-i-teowy#dobór", wejscie: "Tarcza wjeżdża od otwartego końca rowka. Szyjka musi mieć luz w górnej części rowka.", profil: "M150 140V176H120V212H240V176H210V140" },
];

/** obrys przedmiotu z wycięciem: profil od lewej krawędzi przekroju do prawej */
function przedmiot(profil: string, faza: boolean) {
  const reszta = profil.replace(/^M(\d+) 140/, "H$1");
  return `M25 140${reszta}${faza ? "V226H25V140Z" : "H335V226H25V140Z"}`;
}

/** Narzędzie nad przekrojem z biblioteki rysunków (ten sam obrys co w kartach). */
function NarzedzieNad({ k, pierwszy }: { k: string; pierwszy: boolean }) {
  const x = 180, w = { x, yTip: 115 };
  if (pierwszy) return <FrezPion {...w} d={60} lc={72} ch={34} />;
  if (k === "dno") return <FrezPion {...w} d={82} lc={68} ch={38} />;
  if (k === "3d") return <FrezPion {...w} d={82} lc={76} ch={30} k="kulisty" />;
  if (k === "promien") return <FrezPion {...w} d={82} lc={68} ch={38} k="naroze" re={15} />;
  if (k === "plan") return <GlowicaBok {...w} d={136} hs={18} kraw={false} />;
  if (k === "faza") return <FrezPion x={x} yTip={113} d={120} lc={78} ch={28} dCh={84} k="fazowy" />;
  if (k === "rowek") return <><rect x={80} y={42} width={200} height={40} className="nt-chwyt" /><FrezTarczowyBok x={x} y={62} d={106} b={50} /></>;
  return <FrezTeowyPion {...w} d={120} b={36} dn={36} hn={74} ds={48} hs={32} />;
}

export function DoborFrezu() {
  const [i, setI] = useState(0);
  const [etap, setEtap] = useState<"1" | "2">("2");
  let o = OPCJE[i];
  const pierwszy = o.k === "teowy" && etap === "1";
  if (pierwszy) o = { ...o, nazwa: "Frez palcowy ⌀10", profil: "M150 140V212H210V140", wejscie: "Najpierw frezem palcowym wykonaj prosty rowek na pełną głębokość." };
  return (
    <Fig id="tdf-frez" title="Co chcesz wykonać?" h={245}
      legend={[["acc", "fragment profilu pokazany na przekroju"], "stock"]}
      caption={<>Przekrój poglądowy; narzędzie pokazano nad przekrojem. Schemat nie odwzorowuje ruchu ani wymiarów oprawki; dopuszczalne wejście sprawdź w dokumentacji narzędzia.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <Przyciski label="Cecha części" radio v={OPCJE[i].k} set={(v) => setI(OPCJE.findIndex((x) => x.k === v))} items={OPCJE.map((x) => [x.k, x.cecha])} />
        {OPCJE[i].k === "teowy" && <Przyciski label="Etap" radio v={etap} set={(v) => setEtap(v as "1" | "2")} items={[["1", "1 · Rowek prosty"], ["2", "2 · Po podcięciu"]]} />}
        <p className="t83-dna" aria-live="polite"><b>{o.nazwa}.</b> {o.wejscie}{OPCJE[i].k === "teowy" && !pierwszy ? " T2: ⌀20 × 6 mm, podcięcie po 5 mm z każdej strony." : ""}</p>
        <p className="t83-dna"><Link href={KARTA + OPCJE[i].karta}>Otwórz kartę narzędzia →</Link></p>
      </div>}>
      {(c) => (
        <g>
          <path d={przedmiot(o.profil, o.k === "faza")} fill={c.hatch} className="p-con" />
          <path d={o.profil} className="p-acc thick" fill="none" />
          <NarzedzieNad k={o.k} pierwszy={pierwszy} />
          <path d={o.k === "rowek" ? "M64 62H298" : "M180 6V128"} className="p-cons" />
          <T x={340} y={236} anchor="end" cls="t-sm t-mut">{o.cecha.toLowerCase()}</T>
        </g>
      )}
    </Fig>
  );
}

/** 04.02: pytanie kontrolne o R2 na rysunku kieszeni */
export function PytanieR2() {
  return (
    <div className="wzor-suwaki fig-ws od-sprawdz">
      <Pytanie q="Czy frez ⌀10 z promieniem naroża 2 mm wykona wewnętrzny promień R2 między pionowymi ściankami kieszeni w rzucie z góry?" dobra={1}
        odp={["Tak, bo ma promień 2 mm", "Nie, przy pionowej osi w tym rzucie liczy się promień freza 5 mm"]}
        wyj={() => <>R2 na frezie opisuje przejście między czołem a obwodem. W rzucie z góry obwód narzędzia ma promień 5 mm, więc przy typowym frezowaniu obwodem nie zmieści się w narożu R2.</>} />
    </div>
  );
}

/* ================= 04.03 frez palcowy: wysięg i czoło ================= */

/** ugięcie wspornika przy tej samej sile i przekroju, względem wysięgu odniesienia */
export const ugiecieWzgl = (L: number, L0 = 30) => (L / L0) ** 3;
const pl = (x: number, d = 1) => x.toLocaleString("pl-PL", { maximumFractionDigits: d });

export const WysiegFreza = zPrzykladem(function WysiegFreza() {
  const id = useId();
  const [L, setL] = useState(45);
  const [ref, t, play, setPlay] = useClock();
  const k = ugiecieWzgl(L);
  const s = 3, x0 = 70, ax = 100, r = 15;
  const pul = 0.75 + 0.25 * Math.abs(Math.sin(t * 6)); // siła zmienna, gdy ostrza wchodzą kolejno w materiał
  const yTip = 3.5 * k * pul;                          // przesadzone dla czytelności
  const ugn = (x: number) => { const u = x / (L * s); return yTip * (u * u * (3 - u)) / 2; };
  const N = 24, pts = Array.from({ length: N + 1 }, (_, i) => (i / N) * L * s);
  const gora = pts.map((x) => `${x0 + x} ${ax - r + ugn(x)}`), dol = pts.map((x) => `${x0 + x} ${ax + r + ugn(x)}`).reverse();
  const xe = x0 + L * s;
  return (
    <Fig id="twf" title="Wysięg frezu i ugięcie" h={220}
      legend={[["acc", "frez ugięty pod siłą (przesadzone)"], "cons", "dim"]}
      caption={<>Model wspornika: ta sama siła na końcu i ten sam przekrój, więc ugięcie rośnie z trzecią potęgą wysięgu. Wynik jest względny, bez milimetrów.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <div className="ws-rows"><Suwak id={`${id}-l`} n="Wysięg" sym="L" min={25} max={60} step={1} v={L} set={setL} txt={`${L} mm`} /></div>
        <Przyciski label="Wysięg" v={String(L)} set={(v) => setL(Number(v))} items={[["30", "30 mm"], ["45", "45 mm"]]} />
        <div className="ia-akcje"><Odtworz play={play} set={setPlay} /><Przywroc /></div>
        <div className="ws-wynik" aria-live="polite"><span>ugięcie względem 30 mm: <b>× {pl(k, 3)}</b></span></div>
        <p className="t83-dna">({L} / 30)³ = {pl(k, 3)}. Dobierz możliwie krótki wysięg, zachowując dostęp do powierzchni i odstęp oprawki od przedmiotu.</p>
      </div>}>
      {(c) => (
        <g ref={ref}>
          <rect x={14} y={ax - 34} width={x0 - 14} height={68} className="holder" />
          <T x={40} y={ax + 50} anchor="middle" cls="t-sm t-mut">oprawka</T>
          <line x1={x0 - 4} y1={ax} x2={xe + 20} y2={ax} className="p-cons" />
          <path d={`M ${gora.join(" L ")} L ${dol.join(" L ")} Z`} className="cutter" />
          <path d={`M ${gora.join(" L ")}`} className="p-acc thick" fill="none" />
          <line x1={xe + 12} y1={ax - 40 + yTip} x2={xe + 12} y2={ax - 18 + yTip} className="p-acc" markerEnd={c.a("acc")} />
          <T x={xe + 16} y={ax - 44} cls="t-sm">F</T>
          <line x1={x0} y1={ax + 22} x2={x0} y2={ax + 66} className="p-ext" />
          <line x1={xe} y1={ax + 22 + yTip} x2={xe} y2={ax + 66} className="p-ext" />
          <Dim c={c} x1={x0} y1={ax + 62} x2={xe} y2={ax + 62} label={`wysięg L = ${L} mm`} lside={1} />
        </g>
      )}
    </Fig>
  );
});

export function CzoloFreza() {
  const [os, setOs] = useState<"tak" | "nie">("tak");
  const [ref, t, play, setPlay] = useClock();
  const cx = 86, cy = 112, R = 58, ri = 0.28 * R;
  const do0 = os === "tak";
  const krawedzie = [0, 90, 180, 270].map((a, i) => {
    const r0 = do0 && i === 0 ? 0 : ri, rad = (a * Math.PI) / 180;
    return { i, d: `M ${cx + R * Math.cos(rad)} ${cy + R * Math.sin(rad)} L ${cx + r0 * Math.cos(rad)} ${cy + r0 * Math.sin(rad)}` };
  });
  // przekrój zagłębiania: frez schodzi i wraca, cykl 4 s
  const f = !play && t === 0 ? 0.7 : (t % 4) / 4, z = 16 + 40 * Math.min(1, f < 0.7 ? f / 0.7 : 1 - (f - 0.7) / 0.3);
  const bx = 220, bw = 96, top = 70, sw = 22, rdz = do0 ? 0 : 8;
  return (
    <Fig id="tcf" title="Czoło frezu: ostrze do osi" h={210}
      legend={[["acc", "ostrza czołowe"], ["bad", "materiał w osi, którego czoło nie skrawa"], "stock"]}
      caption={<>Po lewej widok od czoła, po prawej przekrój zagłębiania osiowego. Bez ostrza dochodzącego do osi w środku może zostać rdzeń materiału; możliwość wejścia sprawdź w katalogu.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <Przyciski label="Ostrze czołowe" radio v={os} set={(v) => setOs(v as "tak" | "nie")} items={[["tak", "Dochodzi do osi"], ["nie", "Nie dochodzi do osi"]]} />
        <div className="ia-akcje"><Odtworz play={play} set={setPlay} /></div>
        <p className="t83-dna" aria-live="polite">{do0 ? "Jedno ostrze sięga osi, więc czoło obejmuje cały otwór." : "W środku zostaje rdzeń. Przy dalszym zagłębianiu grozi to przeciążeniem narzędzia."}</p>
      </div>}>
      {(c) => (
        <g ref={ref}>
          <circle cx={cx} cy={cy} r={R} className="cutter" />
          <circle cx={cx} cy={cy} r={2} className="p-cons" />
          {krawedzie.map((k) => <path key={k.i} d={k.d} className="p-acc thick" />)}
          <T x={cx} y={cy + R + 22} anchor="middle" cls="t-sm t-mut">widok od czoła</T>
          <path d={`M ${bx - bw / 2} ${top} H ${bx - sw} V ${top + z} H ${bx + sw} V ${top} H ${bx + bw / 2} V ${top + 110} H ${bx - bw / 2} Z`}
            fill={c.hatch} className="p-con" />
          <FrezPion x={bx} yTip={top + z} d={2 * sw} lc={52} ch={18} />
          <path d={`M ${bx - sw} ${top + z} H ${bx - rdz - 1}${rdz ? ` M ${bx + rdz + 1} ${top + z}` : ""} H ${bx + sw}`} className="p-acc thick" />
          {rdz > 0 && <g><rect x={bx - rdz} y={top} width={2 * rdz} height={z} fill={c.hatch} /><rect x={bx - rdz} y={top} width={2 * rdz} height={z} className="p-bad" /></g>}
          {rdz > 0 && <T x={bx + sw + 6} y={top + 12} cls="t-sm">rdzeń</T>}
          <T x={bx} y={top + 128} anchor="middle" cls="t-sm t-mut">przekrój zagłębiania</T>
        </g>
      )}
    </Fig>
  );
}

/* ================= 04.04 grzbiety: przekrój poprzeczny zsynchronizowany z torem ================= */

/** wysokość grzbietu między dwoma przejściami odległymi o s; r = D/2 dla kuli; 0, gdy płaskie fragmenty czoła się nakładają; null, gdy s > D */
export function grzbiet(s: number, D: number, r: number): number | null {
  const w = D - 2 * r;
  if (s <= w) return 0;
  const g = (s - w) / 2;
  return g > r ? null : r - Math.sqrt(r * r - g * g);
}
/** największa średnica w kontakcie przy osi prostopadłej do płaszczyzny; null przy ap = 0 */
export function srednicaRobocza(D: number, r: number, ap: number): number | null {
  if (ap <= 0) return null;
  if (ap >= r) return D;
  return D - 2 * r + 2 * Math.sqrt(ap * (2 * r - ap));
}
/** wysokość profilu czoła nad wierzchołkiem w odległości u od osi */
function profil(u: number, D: number, r: number) {
  const a = Math.abs(u) - (D / 2 - r);
  if (a <= 0) return 0;
  return a > r ? Infinity : r - Math.sqrt(r * r - a * a);
}

const PRZEJSCIA = 5, D_G = 10, AP_G = 1;
export const GrzbietyPrzekroj = zPrzykladem(function GrzbietyPrzekroj() {
  const id = useId();
  const [czolo, setCzolo] = useState<"kula" | "naroze">("kula");
  const [s, setS] = useState(3);
  const [ref, t, play, setPlay] = useClock();
  const r = czolo === "kula" ? D_G / 2 : 1.5;
  const h = grzbiet(s, D_G, r), De = srednicaRobocza(D_G, r, AP_G)!;
  const pas = h === null || h > AP_G;
  // bieżące przejście, potem pauza; bez ruchu (wyłączona animacja) od razu stan po wszystkich przejściach
  const k = !play && t === 0 ? PRZEJSCIA - 1 : Math.min(PRZEJSCIA - 1, Math.floor((t % 8.4) / 1.4));
  const ys = Array.from({ length: k + 1 }, (_, i) => i * s);
  const szer = (PRZEJSCIA - 1) * s + D_G + 4, sx = 312 / szer, sy = sx * 5, x0 = 24 - (-D_G / 2 - 2) * sx, z0 = 92;
  const X = (y: number) => x0 + y * sx, Z = (z: number) => z0 - z * sy;
  const N = 260, pts: string[] = [];
  for (let i = 0; i <= N; i++) {
    const y = -D_G / 2 - 2 + (i / N) * szer;
    const z = Math.min(0, ...ys.map((yi) => -AP_G + profil(y - yi, D_G, r)));
    pts.push(`${X(y).toFixed(1)} ${Z(Math.max(z, -AP_G * 1.6)).toFixed(1)}`);
  }
  const yb = X(-D_G / 2 - 2), ye = X(-D_G / 2 - 2 + szer), dol = Z(-AP_G) + 28;
  const yk = k * s, obrys: string[] = [];
  for (let i = 0; i <= 120; i++) { const u = -D_G / 2 + (i / 120) * D_G, pz = profil(u, D_G, r); if (pz < Infinity && Z(-AP_G + pz) >= 26) obrys.push(`${X(yk + u).toFixed(1)} ${Z(-AP_G + pz).toFixed(1)}`); }
  return (
    <Fig id="tgp-grzbiety" title="Grzbiety w przekroju poprzecznym" h={214}
      legend={[["acc", "bieżące przejście"], "stock"]}
      caption={<>Frez ⌀10, aₚ = 1 mm, przejścia Y0, Y{pl(s)}, … jak w programie, oś prostopadła do płaszczyzny. Wysokość przesadzona 5 razy, szerokość w skali.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <Przyciski label="Czoło" radio v={czolo} set={(v) => setCzolo(v as "kula" | "naroze")} items={[["kula", "Kuliste R5"], ["naroze", "Z narożem rε 1,5"]]} />
        <div className="ws-rows"><Suwak id={`${id}-s`} n="Odstęp przejść" sym="s" min={0.5} max={9} step={0.1} v={s} set={setS} txt={`${pl(s)} mm`} /></div>
        <div className="ia-akcje"><Odtworz play={play} set={setPlay} /><Przywroc /></div>
        <div className="ws-wynik" aria-live="polite">
          <span>h = <b>{h === null ? "—" : pl(h, 4)}</b> mm</span><span>Dₑ = <b>{pl(De, 3)}</b> mm</span>
        </div>
        <p className="t83-dna">{pas ? `Odstęp ${pl(s)} mm jest większy niż Dₑ = ${pl(De, 2)} mm: między śladami zostaje pas nieobrobionego materiału.`
          : h === 0 ? "Płaskie fragmenty czoła zachodzą na siebie, więc grzbietów nie ma."
          : `${PRZEJSCIA} przejść zostawia ${PRZEJSCIA - 1} grzbiety.${czolo === "kula" ? ` Przybliżenie s²/(8R) daje ${pl((s * s) / (8 * r), 4)} mm.` : ""}`}</p>
      </div>}>
      {(c) => (
        <g ref={ref}>
          <path d={`M ${pts.join(" L ")} L ${ye} ${dol} L ${yb} ${dol} Z`} fill={c.hatch} className="p-con" />
          <line x1={yb} y1={Z(0)} x2={ye} y2={Z(0)} className="p-cons" />
          <path d={`M ${obrys.join(" L ")}`} className="p-acc thick" fill="none" />
          <line x1={X(yk)} y1={Z(-AP_G) - 2} x2={X(yk)} y2={18} className="axis-c" />
          <T x={X(yk)} y={14} anchor="middle" cls="t-sm t-mono">Y{pl(yk)}</T>
          <T x={ye} y={Math.min(208, dol + 16)} anchor="end" cls="t-sm t-mut">przekrój w poprzek przejść</T>
        </g>
      )}
    </Fig>
  );
});

/* ================= 04.06 rowek teowy: przekrój YZ przełączany i przejazd w XZ ================= */

/** stan rowka z programu karty: etapy T1 (Z−7, Z−14) i T2 (tarcza Z−14…−8) */
export const ROWEK_T = { gora: 10, dol: 20, z1: -7, z2: -14, t2Dol: -14, t2Gora: -8, dlugosc: 100, xStart: [-10, -20], xKoniec: [110, 120] } as const;
export const podciecie = () => (ROWEK_T.dol - ROWEK_T.gora) / 2;

type Etap = "1" | "2" | "3";
/** początek i koniec przejazdu w X dla etapu, jak w programie karty */
export const przejazdRowka = (e: Etap): [number, number] => (e === "1" ? [-10, 110] : e === "2" ? [110, -10] : [-20, 120]);
const ETAPY: [Etap, string][] = [["1", "T1 · Z−7"], ["2", "T1 · Z−14"], ["3", "T2 · podcięcie"]];
export function RowekTeowy() {
  const [e, setE] = useState<Etap>("3");
  const [ref, t, play, setPlay] = useClock();
  // przejazdy jak w programie: T1 Z−7 X−10 → X110, T1 Z−14 z powrotem X110 → X−10, T2 X−20 → X120
  const R = e === "3" ? 10 : 5, [xs, xk] = przejazdRowka(e);
  const f = !play && t === 0 ? 1 : Math.min(1, (t % 6) / 5), xt = xs + (xk - xs) * f;   // przejazd, potem chwila postoju; bez ruchu stan po przejeździe
  const przeszedl = xk > xs ? xt >= 50 + R : xt <= 50 - R;       // narzędzie minęło przekrój X50 w kierunku ruchu
  // przekrój YZ (górna część): 5 px/mm
  const s = 5, cy = 180, top = 40, Y = (y: number) => cy + y * s, Zp = (z: number) => top - z * s;
  const zT1 = e === "1" ? ROWEK_T.z1 : ROWEK_T.z2;
  const zT1przed = e === "2" ? ROWEK_T.z1 : e === "1" ? 0 : ROWEK_T.z2;
  const zGl = przeszedl ? zT1 : zT1przed;                         // głębokość rowka 10 w przekroju
  const pod = e === "3" && przeszedl;
  const rowek = `M ${Y(-20)} ${Zp(0)} H ${Y(-5)} V ${Zp(pod ? ROWEK_T.t2Gora : zGl)}${pod ? ` H ${Y(-10)} V ${Zp(ROWEK_T.t2Dol)} H ${Y(10)} V ${Zp(ROWEK_T.t2Gora)} H ${Y(5)}` : ` H ${Y(5)}`} V ${Zp(0)} H ${Y(20)} V ${Zp(-20)} H ${Y(-20)} Z`;
  // narzędzie w przekroju (gdy przecina X50)
  const wPrzekroju = Math.abs(xt - 50) < R;
  // widok z boku XZ (dolna część): 2,1 px/mm
  const k = 2.1, x0 = 50, zb = 226, X = (x: number) => x0 + (x + 10) * k, Zb = (z: number) => zb - 34 - z * k;
  return (
    <Fig id="trt" title="Rowek teowy: przekrój i przejazd" h={262}
      legend={[["acc", "narzędzie w przekroju X50"], "dim", "stock"]}
      caption={<>U góry przekrój YZ w połowie płyty (X50), na dole widok z boku z przejazdem narzędzia. Szyjka i oprawka są poglądowe, bo program nie podaje ich wymiarów.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <Przyciski label="Etap" radio v={e} set={(v) => setE(v as Etap)} items={ETAPY} />
        <div className="ia-akcje"><Odtworz play={play} set={setPlay} /></div>
        <p className="t83-dna" aria-live="polite">{e === "3"
          ? `T2 ⌀20 schodzi poza płytą na Z−14 i jedzie do X120. Dolna część rowka ma 20 mm szerokości i 6 mm wysokości, podcięcie po ${podciecie()} mm z każdej strony.`
          : e === "1" ? "T1 ⌀10 frezuje rowek prosty na połowę głębokości, do Z−7." : "T1 schodzi na pełną głębokość Z−14 i wraca do X−10."}</p>
        <p className="t83-dna">Przy X−20 i X120 tarcza o promieniu 10 mm ma po 10 mm odstępu od płyty.</p>
      </div>}>
      {(c) => (
        <g ref={ref}>
          <path d={rowek} fill={c.hatch} className="p-con" />
          {wPrzekroju && (e === "3"
            ? <g><FrezTeowyPion x={Y(0)} yTip={Zp(ROWEK_T.t2Dol)} d={20 * s} b={6 * s} dn={6 * s} hn={28 * s} ds={10 * s} />
                <rect x={Y(-10)} y={Zp(ROWEK_T.t2Gora)} width={20 * s} height={6 * s} className="p-acc" fill="none" /></g>
            : <g><FrezPion x={Y(0)} yTip={Zp(zT1)} d={10 * s} lc={(14 - zT1) * s} />
                <line x1={Y(-5)} y1={Zp(zT1)} x2={Y(5)} y2={Zp(zT1)} className="p-acc thick" /></g>)}
          <line x1={Y(0)} y1={Zp(16)} x2={Y(0)} y2={Zp(-21)} className="axis-c" />
          <T x={Y(0) + 4} y={Math.max(12, Zp(16) + 4)} cls="t-sm t-mono">Y0</T>
          <Dim c={c} x1={Y(-5)} y1={Zp(0) - 8} x2={Y(5)} y2={Zp(0) - 8} label="10" lside={-1} />
          {pod && <Dim c={c} x1={Y(-10)} y1={Zp(-20) + 10} x2={Y(10)} y2={Zp(-20) + 10} label="20" lside={1} />}
          <line x1={Y(20)} y1={Zp(0)} x2={Y(26)} y2={Zp(0)} className="p-ext" />
          <line x1={Y(5)} y1={Zp(zGl)} x2={Y(26)} y2={Zp(zGl)} className="p-ext" />
          <Dim c={c} x1={Y(25)} y1={Zp(0)} x2={Y(25)} y2={Zp(zGl === 0 ? -0.01 : zGl)} label={zGl === 0 ? "" : `Z${pl(zGl)}`} lside={1} />
          {pod && <g><line x1={Y(-10)} y1={Zp(ROWEK_T.t2Gora)} x2={Y(-26)} y2={Zp(ROWEK_T.t2Gora)} className="p-ext" />
            <line x1={Y(-10)} y1={Zp(ROWEK_T.t2Dol)} x2={Y(-26)} y2={Zp(ROWEK_T.t2Dol)} className="p-ext" />
            <Dim c={c} x1={Y(-25)} y1={Zp(ROWEK_T.t2Gora)} x2={Y(-25)} y2={Zp(ROWEK_T.t2Dol)} label="6" lside={-1} /></g>}
          {/* widok z boku */}
          <rect x={X(0)} y={Zb(0)} width={100 * k} height={20 * k} className="p-con plyta" />
          {(xk > xs ? xt > 0 : xt < 100) && <line x1={X(xk > xs ? 0 : 100)} y1={Zb(e === "3" ? ROWEK_T.t2Dol : zT1)} x2={X(Math.min(100, Math.max(0, xt)))} y2={Zb(e === "3" ? ROWEK_T.t2Dol : zT1)} className="p-cons" />}
          {e === "3"
            ? <g><FrezTeowyPion x={X(xt)} yTip={Zb(ROWEK_T.t2Dol)} d={2 * R * k} b={6 * k} dn={6 * k} hn={26 * k} ds={10 * k} /></g>
            : <FrezPion x={X(xt)} yTip={Zb(zT1)} d={2 * R * k} lc={(12 - zT1) * k} />}
          <line x1={X(50)} y1={Zb(2)} x2={X(50)} y2={Zb(-22)} className="p-cons" />
          <T x={X(50)} y={Zb(-22) + 12} anchor="middle" cls="t-sm t-mut">X50</T>
          <T x={X(0)} y={Zb(-22) + 12} cls="t-sm">oś frezu X{String(Math.round(xt)).replace("-", "−")}</T>
        </g>
      )}
    </Fig>
  );
}

/* ================= 04.07 frez do fazowania: przekrój z oboma kątami ================= */

/** stożek 90°, faza c × 45°, wierzchołek (czoło) h pod górną powierzchnią: odsunięcie osi od ściany i średnice w kontakcie */
export function fazowanie(c: number, h: number, dt: number) {
  return { a: h + dt / 2 - c, dol: dt + 2 * (h - c), srodek: dt + 2 * h - c, gora: dt + 2 * h };
}

const D_F = 10;
export const FazaPrzekroj = zPrzykladem(function FazaPrzekroj() {
  const id = useId();
  const [czolo, setCzolo] = useState<"ostry" | "sciety">("ostry");
  const [c, setC] = useState(1);
  const [h, setH] = useState(2.5);
  const [ref, t, play, setPlay] = useClock();
  const dt = czolo === "ostry" ? 0 : 2;
  const f = fazowanie(c, h, dt);
  const zaPlytko = h <= c, zaMaly = f.gora > D_F;
  const s = 22, top = 92, wall = 150;
  const X = (x: number) => wall + x * s, Y = (z: number) => top - z * s;        // x od ściany na zewnątrz, z w górę od powierzchni
  const ax = f.a, zt = -h, zKor = zt + (D_F - dt) / 2;                           // oś, czoło, górna krawędź stożka
  const obrot = (t * 1.6) % 1;                                                    // ostrza przesuwają się po obrysie
  const tworz = (k: number) => [X(ax - k * (dt / 2 + (zKor - zt) * obrot)), Y(zt + (zKor - zt) * obrot)];
  const [px, py] = tworz(1);
  const zA = zt - dt / 2;                                                         // wierzchołek pozorny stożka
  return (
    <Fig id="tfp-faza" title="Faza 1 × 45° i stożek 90°" h={240} w={380}
      legend={[["acc", "część ostrza w kontakcie z fazą"], "dim", "stock"]}
      caption={<>Przekrój prostopadły do krawędzi, oś frezu na zewnątrz części. Kąt fazy mierzy się od powierzchni, kąt stożka 90° to pełny kąt między tworzącymi, a każda tworząca leży 45° od osi.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <Przyciski label="Czoło" radio v={czolo} set={(v) => setCzolo(v as "ostry" | "sciety")} items={[["ostry", "Ostry, dₜ = 0"], ["sciety", "Ścięty, dₜ = 2 mm"]]} />
        <div className="ws-rows">
          <Suwak id={`${id}-c`} n="Wymiar fazy" sym="c" min={0.5} max={2} step={0.1} v={c} set={setC} txt={`${pl(c)} mm`} />
          <Suwak id={`${id}-h`} n="Zagłębienie czoła" sym="h" min={1} max={4} step={0.1} v={h} set={setH} txt={`${pl(h)} mm`} />
        </div>
        <div className="ia-akcje"><Odtworz play={play} set={setPlay} /><Przywroc /></div>
        <div className="ws-wynik" aria-live="polite">
          <span>a = <b>{pl(f.a, 2)}</b> mm</span><span>D dół / środek / góra: <b>{pl(f.dol, 2)} / {pl(f.srodek, 2)} / {pl(f.gora, 2)}</b> mm</span>
        </div>
        <p className="t83-dna">{zaPlytko ? "h nie jest większe od c: czoło dotyka ściany na dolnej krawędzi fazy." : zaMaly ? `Średnica na górnej krawędzi przekracza ⌀${D_F}: stożek nie obejmie fazy.` : `Przy dₜ = ${pl(dt)} mm oś jedzie ${pl(f.a, 2)} mm od ściany. Toru ostrego frezu nie przenoś na ścięte czoło bez przeliczenia.`}</p>
      </div>}>
      {(g) => (
        <g ref={ref}>
          <path d={`M 12 ${Y(0)} H ${X(-c)} L ${X(0)} ${Y(-c)} V ${Y(-6)} H 12 Z`} fill={g.hatch} className="p-con" />
          {/* frez: stożek, korpus nad nim */}
          <FrezPion x={X(ax)} yTip={Y(zt)} d={D_F * s} lc={Y(zt) - Y(zKor + 1.2)} k="fazowy" dt={dt * s} kat={90} />
          <line x1={X(ax)} y1={Y(zKor + 1.6)} x2={X(ax)} y2={Y(zA - 0.8)} className="axis-c" />
          {/* część w kontakcie */}
          <line x1={X(0)} y1={Y(-c)} x2={X(-c)} y2={Y(0)} className={zaPlytko || zaMaly ? "p-bad" : "p-acc thick"} />
          <circle cx={px} cy={py} r={2.6} className="p-acc" />
          {/* kąt stożka przy wierzchołku pozornym i kąt tworzącej z osią */}
          {dt > 0 && <path d={`M ${X(ax - dt / 2)} ${Y(zt)} L ${X(ax)} ${Y(zA)} L ${X(ax + dt / 2)} ${Y(zt)}`} className="p-cons" />}
          <path d={`M ${X(ax) - 18 * Math.SQRT1_2} ${Y(zA) - 18 * Math.SQRT1_2} A 18 18 0 0 1 ${X(ax) + 18 * Math.SQRT1_2} ${Y(zA) - 18 * Math.SQRT1_2}`} className="p-dim" />
          <T x={X(ax) + 20} y={Y(zA) - 4} cls="t-sm t-mono">90°</T>
          <path d={`M ${X(ax)} ${Y(zA) - 30} A 30 30 0 0 0 ${X(ax) - 30 * Math.SQRT1_2} ${Y(zA) - 30 * Math.SQRT1_2}`} className="p-dim" />
          <T x={X(ax) + 4} y={Y(zA) - 32} cls="t-sm t-mono">45°</T>
          {/* kąt fazy od powierzchni */}
          <line x1={X(-c)} y1={Y(0)} x2={X(0) + 30} y2={Y(0)} className="p-cons" />
          <path d={`M ${X(-c) + 24} ${Y(0)} A 24 24 0 0 1 ${X(-c) + 24 * Math.SQRT1_2} ${Y(0) + 24 * Math.SQRT1_2}`} className="p-dim" />
          <T x={X(-c) - 6} y={Y(0) - 8} anchor="end" cls="t-sm t-mono">faza {pl(c)} × 45°</T>
          {/* wymiary */}
          <line x1={X(0)} y1={Y(-c)} x2={X(0)} y2={Y(-6) + 4} className="p-ext" />
          <line x1={X(ax)} y1={Y(zA - 0.8)} x2={X(ax)} y2={Y(-6) + 4} className="p-ext" />
          <Dim c={g} x1={X(0)} y1={Y(-6) + 2} x2={X(ax)} y2={Y(-6) + 2} label={`a = ${pl(f.a, 2)}`} lside={-1} />
          <line x1={X(ax - dt / 2)} y1={Y(zt)} x2={wall - 70} y2={Y(zt)} className="p-ext" />
          <Dim c={g} x1={wall - 64} y1={Y(0)} x2={wall - 64} y2={Y(zt)} label={`h = ${pl(h)}`} lside={1} />
        </g>
      )}
    </Fig>
  );
});
