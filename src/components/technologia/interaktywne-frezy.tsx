"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { Dim, Fig, T } from "@/components/fig";
import { Odtworz, Przyciski, Suwak, useClock } from "./interaktywne-obliczenia";
import { Pytanie } from "./interaktywne-przedmiot";

/*
  Dział Narzędzia, raport 01–09 (E6). 04.02 „Co chcesz wykonać?”: wybór cechy części, przekrój poglądowy,
  jedno zdanie o wejściu i odnośnik do karty (prototyp GCat-Dobor-frezu.html).
*/

type Opcja = { k: string; cecha: string; nazwa: string; karta: string; wejscie: string; profil: string; narz: string; oprawka?: string };
const KARTA = "/technologia/narzedzia/";
export const OPCJE: Opcja[] = [
  { k: "dno", cecha: "Płaskie dno", nazwa: "Frez palcowy z płaskim czołem", karta: "frez-trzpieniowy-walcowy#dobór", wejscie: "Przy zamkniętej kieszeni sprawdź, czy frez pozwala wejść po rampie lub po linii śrubowej.", profil: "M98 140V196H262V140", narz: "M139 55V115H221V55" },
  { k: "3d", cecha: "Powierzchnia 3D", nazwa: "Frez kulisty", karta: "frez-kulisty-i-z-narozem#dobór", wejscie: "Poniżej widzisz ślad jednego przejścia. Przy wykańczaniu zwróć uwagę na odstęp między torami.", profil: "M120 140A60 60 0 0 0 240 140", narz: "M139 50V74A41 41 0 0 0 221 74V50" },
  { k: "promien", cecha: "Promień przy dnie", nazwa: "Frez z promieniem naroża", karta: "frez-kulisty-i-z-narozem#rodzaje", wejscie: "Płaski fragment czoła kształtuje dno, a promień na obwodzie tworzy przejście w ściankę.", profil: "M98 140V176Q98 196 118 196H242Q262 196 262 176V140", narz: "M139 55V100Q139 115 154 115H206Q221 115 221 100V55" },
  { k: "plan", cecha: "Planowanie", nazwa: "Głowica do frezowania czołowego", karta: "glowica-frezowa#dobór", wejscie: "Rozpocznij z boku. Jeśli jest miejsce, zastosuj wejście po łuku zgodnie z zaleceniami producenta.", profil: "M25 140H335", narz: "M52 56H308V94L287 115H73L52 94Z" },
  { k: "faza", cecha: "Faza", nazwa: "Frez do fazowania", karta: "frez-fazowy#dobór", wejscie: "Kąt pełny stożka wynosi tu 90°, a faza ma 45°. Przy nawiercaniu sprawdź przeznaczenie konkretnej odmiany.", profil: "M180 140L215 175", narz: "M120 53L180 113L240 53Z" },
  { k: "rowek", cecha: "Rowek otwarty", nazwa: "Frez tarczowy", karta: "frez-tarczowy-i-teowy#dobór", wejscie: "Zapewnij miejsce na trzpień i korpus. Na przekroju wzdłuż osi narzędzia widać grubość tarczy.", profil: "M155 140V198H205V140", narz: "M155 18H205V115H155Z", oprawka: "M80 48H280V75H80Z" },
  { k: "teowy", cecha: "Rowek teowy", nazwa: "Frez do rowków teowych", karta: "frez-tarczowy-i-teowy#dobór", wejscie: "Tarcza wjeżdża od otwartego końca rowka. Szyjka musi mieć luz w górnej części rowka.", profil: "M150 140V176H120V212H240V176H210V140", narz: "M162 54V79H120V115H240V79H198V54" },
];

/** obrys przedmiotu z wycięciem: profil od lewej krawędzi przekroju do prawej */
function przedmiot(profil: string, faza: boolean) {
  const reszta = profil.replace(/^M(\d+) 140/, "H$1");
  return `M25 140${reszta}${faza ? "V226H25V140Z" : "H335V226H25V140Z"}`;
}

export function DoborFrezu() {
  const [i, setI] = useState(0);
  const [etap, setEtap] = useState<"1" | "2">("2");
  let o = OPCJE[i];
  const pierwszy = o.k === "teowy" && etap === "1";
  if (pierwszy) o = { ...o, nazwa: "Frez palcowy ⌀10", profil: "M150 140V212H210V140", narz: "M150 55V115H210V55", wejscie: "Najpierw frezem palcowym wykonaj prosty rowek na pełną głębokość." };
  return (
    <Fig id="tdf" title="Co chcesz wykonać?" h={245}
      legend={[["acc", "fragment profilu pokazany na przekroju"], "stock"]}
      caption={<>Przekrój poglądowy; narzędzie pokazano nad przekrojem. Schemat nie odwzorowuje ruchu ani wymiarów oprawki; dopuszczalne wejście sprawdź w dokumentacji narzędzia.</>}
      notes={<div className="wzor-suwaki fig-ws fig-obok">
        <Przyciski label="Cecha części" radio v={OPCJE[i].k} set={(v) => setI(OPCJE.findIndex((x) => x.k === v))} items={OPCJE.map((x) => [x.k, x.cecha])} />
        {OPCJE[i].k === "teowy" && <Przyciski label="Etap" radio v={etap} set={(v) => setEtap(v as "1" | "2")} items={[["1", "1 · Rowek prosty"], ["2", "2 · Po podcięciu"]]} />}
        <p className="t83-dna" aria-live="polite"><b>{o.nazwa}.</b> {o.wejscie}{OPCJE[i].k === "teowy" && !pierwszy ? " T2: ⌀20 × 6 mm, podcięcie po 5 mm z każdej strony." : ""}</p>
        <p className="t83-dna"><Link href={KARTA + OPCJE[i].karta}>Otwórz kartę narzędzia →</Link></p>
      </div>}>
      {(c) => (
        <g>
          <path d={przedmiot(o.profil, o.k === "faza")} fill={c.hatch} className="p-con" />
          <path d={o.profil} className="p-acc thick" fill="none" />
          <path d={o.oprawka ?? "M162 14H198V65H162Z"} className="holder" />
          <path d={`${o.narz}Z`} className="cutter" />
          <path d={o.oprawka ? "M64 61H298" : "M180 6V128"} className="p-cons" />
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

export function WysiegFreza() {
  const id = useId();
  const [L, setL] = useState(45);
  const [ref, t, play, setPlay] = useClock(true);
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
      notes={<div className="wzor-suwaki fig-ws fig-obok">
        <div className="ws-rows"><Suwak id={`${id}-l`} sym="L" min={25} max={60} step={1} v={L} set={setL} txt={`${L} mm`} /></div>
        <Przyciski label="Wysięg" v={String(L)} set={(v) => setL(Number(v))} items={[["30", "30 mm"], ["45", "45 mm"]]} />
        <div className="ia-akcje"><Odtworz play={play} set={setPlay} /></div>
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
}

export function CzoloFreza() {
  const [os, setOs] = useState<"tak" | "nie">("tak");
  const [ref, t, play, setPlay] = useClock(true);
  const cx = 86, cy = 112, R = 58, ri = 0.28 * R;
  const do0 = os === "tak";
  const krawedzie = [0, 90, 180, 270].map((a, i) => {
    const r0 = do0 && i === 0 ? 0 : ri, rad = (a * Math.PI) / 180;
    return { i, d: `M ${cx + R * Math.cos(rad)} ${cy + R * Math.sin(rad)} L ${cx + r0 * Math.cos(rad)} ${cy + r0 * Math.sin(rad)}` };
  });
  // przekrój zagłębiania: frez schodzi i wraca, cykl 4 s
  const f = (t % 4) / 4, z = 16 + 40 * Math.min(1, f < 0.7 ? f / 0.7 : 1 - (f - 0.7) / 0.3);
  const bx = 220, bw = 96, top = 70, sw = 22, rdz = do0 ? 0 : 8;
  return (
    <Fig id="tcf" title="Czoło frezu: ostrze do osi" h={210}
      legend={[["acc", "ostrza czołowe"], ["bad", "materiał w osi, którego czoło nie skrawa"], "stock"]}
      caption={<>Po lewej widok od czoła, po prawej przekrój zagłębiania osiowego. Bez ostrza dochodzącego do osi w środku może zostać rdzeń materiału; możliwość wejścia sprawdź w katalogu.</>}
      notes={<div className="wzor-suwaki fig-ws fig-obok">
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
          <rect x={bx - sw} y={top + z - 70} width={2 * sw} height={70} className="cutter" />
          <path d={`M ${bx - sw} ${top + z} H ${bx - rdz - 1}${rdz ? ` M ${bx + rdz + 1} ${top + z}` : ""} H ${bx + sw}`} className="p-acc thick" />
          {rdz > 0 && <g><rect x={bx - rdz} y={top} width={2 * rdz} height={z} fill={c.hatch} /><rect x={bx - rdz} y={top} width={2 * rdz} height={z} className="p-bad" /></g>}
          {rdz > 0 && <T x={bx + sw + 6} y={top + 12} cls="t-sm">rdzeń</T>}
          <T x={bx} y={top + 128} anchor="middle" cls="t-sm t-mut">przekrój zagłębiania</T>
        </g>
      )}
    </Fig>
  );
}
