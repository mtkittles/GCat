"use client";

import Link from "next/link";
import { useState } from "react";
import { Fig, T } from "@/components/fig";
import { Przyciski } from "./interaktywne-obliczenia";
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
