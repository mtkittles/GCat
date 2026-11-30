/*
  Rejestr modeli 3D narzędzi frezarki w artykułach (S2 frezy, S3a pozostałe): parametry do przełączania, budowa bryły
  (bryly.ts — ta sama co w symulatorze), nazwy numerów części (jak w liście oznaczeń artykułu) i wiersze pod modelem.
  Nowy model: wpis tutaj + id w MODELE (Narzedzie3D.tsx) i w remark ENUMS. Proporcje brył są poglądowe.
*/
import { fazowy, frez, glowica, gwint, nawiertak, rozwiertak, tarczowy, wiertlo, type Bryla } from "./bryly";
import { skok } from "./geometria-frez";
import { dlugoscBoku, katyNaroza, kodModelu, okragWpisany, plytka, type KsztaltP, type PlytkaP } from "./plytka";
import { PRZYLOZENIA } from "@/lib/iso1832";
import type { WidokModelu } from "./scena-model";

export type Wartosc = string | number;
export interface Parametr { k: string; label: string; opis: string; opcje: { v: Wartosc; label: string; aria?: string }[]; gdy?: (p: Record<string, Wartosc>) => boolean }
export interface ModelCfg {
  nazwa: string;
  parametry: Parametr[];
  start: Record<string, Wartosc>;
  buduj: (p: Record<string, Wartosc>) => Bryla;
  /** artykuł z listą oznaczeń (nazwy i opisy numerów: opisy.ts); brak — model bez numerów */
  lista?: string;
  info: (p: Record<string, Wartosc>) => [string, string][];
  pomoc?: string;
  /** przyciski widoku (domyślnie izometria, z boku, od czoła) */
  widoki?: WidokModelu[];
}

const fmt = (v: number) => String(Math.round(v * 10) / 10).replace(".", ",");
const D = (opcje: number[]) => opcje.map((v) => ({ v, label: String(v), aria: `Średnica ${v} mm` }));
const num = (p: Record<string, Wartosc>, k: string) => Number(p[k]);
const GWINTY = [{ v: "M6", label: "M6×1", d: 6, P: 1 }, { v: "M10", label: "M10×1,5", d: 10, P: 1.5 }, { v: "M16", label: "M16×2", d: 16, P: 2 }];
const gw = (v: Wartosc) => GWINTY.find((g) => g.v === v) ?? GWINTY[1];

const frezCfg = (czolo: "plaskie" | "kuliste"): ModelCfg => ({
  nazwa: "Frez trzpieniowy",
  parametry: [
    { k: "d", label: "D", opis: "Średnica freza", opcje: D([6, 10, 16, 20]) },
    { k: "z", label: "z", opis: "Liczba ostrzy", opcje: [2, 3, 4].map((v) => ({ v, label: String(v), aria: `${v} ostrza` })) },
    { k: "beta", label: "β", opis: "Kąt linii śrubowej", opcje: [30, 45].map((v) => ({ v, label: `${v}°`, aria: `Kąt linii śrubowej ${v}°` })) },
    { k: "czolo", label: "Czoło", opis: "Rodzaj czoła", opcje: [{ v: "plaskie", label: "płaskie" }, { v: "kuliste", label: "kuliste" }, { v: "naroze", label: "z narożem" }] },
  ],
  start: { d: 10, z: 3, beta: 30, czolo },
  buduj: (p) => frez({ d: num(p, "d"), z: num(p, "z"), beta: num(p, "beta"), czolo: p.czolo as "plaskie" }),
  lista: czolo === "plaskie" ? "frez-trzpieniowy-walcowy" : undefined,
  info: (p) => [["D · z · β", `⌀${p.d} · ${p.z} · ${p.beta}°`], ["Skok linii śrubowej", `${fmt(skok(num(p, "d"), num(p, "beta")))} mm`],
    ...(p.czolo === "naroze" ? [["rε", `${fmt(Math.max(0.5, Math.round(num(p, "d") * 0.1 * 2) / 2))} mm`] as [string, string]] : [])],
  pomoc: "Skok linii śrubowej: π · D / tg β.",
});

const KSZTALTY_PL: { v: KsztaltP; label: string; aria: string }[] = [
  { v: "C", label: "C", aria: "Romb 80°" }, { v: "D", label: "D", aria: "Romb 55°" }, { v: "T", label: "T", aria: "Trójkąt" }, { v: "S", label: "S", aria: "Kwadrat" },
  { v: "V", label: "V", aria: "Romb 35°" }, { v: "W", label: "W", aria: "Trygon 80°" }, { v: "R", label: "R", aria: "Płytka okrągła" },
];
const NAROZA_PL = [0.4, 0.8, 1.2].map((v) => ({ v, label: fmt(v), aria: `Promień naroża ${fmt(v)} mm` }));
const plytkaZ = (p: Record<string, Wartosc>): PlytkaP => ({
  k: p.k as KsztaltP, re: num(p, "re"), alfa: (p.alfa ?? "N") as PlytkaP["alfa"],
  typ: ((p.alfa ?? "N") === "N" ? p.typN : p.typP) as PlytkaP["typ"],
});
const katNaroza = (k: KsztaltP) => (k === "R" ? "—" : `${katyNaroza(k)[0]}°`);

export const MODELE_CFG: Record<string, ModelCfg> = {
  "frez-trzpieniowy-walcowy": frezCfg("plaskie"),
  "frez-kulisty": frezCfg("kuliste"),
  "wiertlo-krete": {
    nazwa: "Wiertło kręte",
    parametry: [
      { k: "d", label: "D", opis: "Średnica wiertła", opcje: D([6, 10, 16]) },
      { k: "kat", label: "φ", opis: "Kąt wierzchołkowy", opcje: [118, 140].map((v) => ({ v, label: `${v}°`, aria: `Kąt wierzchołkowy ${v}°` })) },
    ],
    start: { d: 10, kat: 118 },
    buduj: (p) => wiertlo({ d: num(p, "d"), kat: num(p, "kat") }),
    lista: "wiertlo-krete",
    info: (p) => [["D · φ", `⌀${p.d} · ${p.kat}°`], ["Wysokość stożka ostrza", `${fmt(num(p, "d") / 2 / Math.tan((num(p, "kat") * Math.PI) / 360))} mm`]],
    pomoc: "Wysokość stożka ostrza: (D / 2) / tg(φ / 2).",
  },
  nawiertak: {
    nazwa: "Nawiertak",
    parametry: [
      { k: "rodzaj", label: "Rodzaj", opis: "Rodzaj nawiertaka", opcje: [{ v: "nc", label: "NC" }, { v: "nakielek", label: "do nakiełków" }] },
      { k: "kat", label: "φn", opis: "Kąt wierzchołkowy nawiertaka NC", opcje: [90, 120, 142].map((v) => ({ v, label: `${v}°`, aria: `Kąt wierzchołkowy ${v}°` })), gdy: (p) => p.rodzaj === "nc" },
      { k: "d", label: "D", opis: "Średnica", opcje: D([6, 10]) },
    ],
    start: { rodzaj: "nakielek", kat: 90, d: 10 },
    buduj: (p) => nawiertak({ rodzaj: p.rodzaj as "nc", d: num(p, "d"), kat: num(p, "kat") }),
    lista: "nawiertak",
    info: (p) => [["Rodzaj", p.rodzaj === "nc" ? `NC · φn ${p.kat}°` : "do nakiełków · stożek 60°"], ["D", `⌀${p.d}`]],
  },
  rozwiertak: {
    nazwa: "Rozwiertak maszynowy",
    parametry: [
      { k: "d", label: "D", opis: "Średnica rozwiertaka", opcje: D([6, 10, 16]) },
      { k: "z", label: "z", opis: "Liczba ostrzy", opcje: [4, 6, 8].map((v) => ({ v, label: String(v), aria: `${v} ostrzy` })) },
    ],
    start: { d: 10, z: 6 },
    buduj: (p) => rozwiertak({ d: num(p, "d"), z: num(p, "z") }),
    lista: "rozwiertak",
    info: (p) => [["D · z", `⌀${p.d} · ${p.z}`], ["Nakrój", "45°"]],
  },
  gwintownik: {
    nazwa: "Gwintownik maszynowy",
    parametry: [
      { k: "g", label: "Gwint", opis: "Gwint", opcje: GWINTY.map((g) => ({ v: g.v, label: g.label })) },
      { k: "rowki", label: "Rowki", opis: "Rodzaj rowków", opcje: [{ v: "proste", label: "proste" }, { v: "srubowe", label: "śrubowe" }] },
    ],
    start: { g: "M10", rowki: "srubowe" },
    buduj: (p) => gwint({ rodzaj: "gwintownik", d: gw(p.g).d, skok: gw(p.g).P, rowki: p.rowki as "proste" }),
    lista: "gwintownik",
    info: (p) => [["Gwint", gw(p.g).label], ["Wiertło pod gwint ≈ D − P", `⌀${fmt(gw(p.g).d - gw(p.g).P)} mm`]],
  },
  "frez-do-gwintow": {
    nazwa: "Frez do gwintów",
    parametry: [
      { k: "d", label: "D", opis: "Średnica freza", opcje: D([6, 8, 12]) },
      { k: "P", label: "P", opis: "Skok gwintu", opcje: [1, 1.5, 2].map((v) => ({ v, label: fmt(v), aria: `Skok ${fmt(v)} mm` })) },
    ],
    start: { d: 8, P: 1.5 },
    buduj: (p) => gwint({ rodzaj: "frez", d: num(p, "d"), skok: num(p, "P") }),
    lista: "frez-do-gwintow",
    info: (p) => [["D · P", `⌀${p.d} · ${fmt(num(p, "P"))} mm`], ["Zwoje", "pierścieniowe — skok daje G02/G03"]],
  },
  "frez-fazowy": {
    nazwa: "Frez fazowy",
    parametry: [
      { k: "kat", label: "α", opis: "Kąt freza", opcje: [60, 90, 120].map((v) => ({ v, label: `${v}°`, aria: `Kąt ${v}°` })) },
      { k: "z", label: "z", opis: "Liczba ostrzy", opcje: [2, 4].map((v) => ({ v, label: String(v), aria: `${v} ostrza` })) },
      { k: "d", label: "D", opis: "Średnica", opcje: D([6, 10, 16]) },
    ],
    start: { kat: 90, z: 2, d: 10 },
    buduj: (p) => fazowy({ d: num(p, "d"), kat: num(p, "kat"), z: num(p, "z") }),
    lista: "frez-fazowy",
    info: (p) => [["α · z · D", `${p.kat}° · ${p.z} · ⌀${p.d}`], ["Faza 45° przy α", "90°"]],
  },
  "frez-tarczowy-i-teowy": {
    nazwa: "Frez tarczowy i teowy",
    parametry: [{ k: "rodzaj", label: "Rodzaj", opis: "Rodzaj freza", opcje: [{ v: "teowy", label: "teowy" }, { v: "tarczowy", label: "tarczowy" }] }],
    start: { rodzaj: "teowy" },
    buduj: (p) => (p.rodzaj === "teowy" ? tarczowy({ rodzaj: "teowy", d: 25, b: 6 }) : tarczowy({ rodzaj: "tarczowy", d: 80, b: 10 })),
    lista: "frez-tarczowy-i-teowy",
    info: (p) => (p.rodzaj === "teowy" ? [["D · b", "⌀25 · 6 mm"], ["Mocowanie", "chwyt walcowy"]] : [["D · b", "⌀80 · 10 mm"], ["Mocowanie", "trzpień frezarski"]]),
  },
  "glowica-frezowa": {
    nazwa: "Głowica frezowa",
    parametry: [
      { k: "d", label: "D", opis: "Średnica głowicy", opcje: D([50, 63, 80]) },
      { k: "z", label: "z", opis: "Liczba płytek", opcje: [4, 5, 6].map((v) => ({ v, label: String(v), aria: `${v} płytek` })) },
      { k: "kr", label: "κr", opis: "Kąt przystawienia", opcje: [45, 90].map((v) => ({ v, label: `${v}°`, aria: `Kąt przystawienia ${v}°` })) },
    ],
    start: { d: 63, z: 5, kr: 45 },
    buduj: (p) => glowica({ d: num(p, "d"), z: num(p, "z"), kr: num(p, "kr") as 45 }),
    lista: "glowica-frezowa",
    info: (p) => [["D · z · κr", `⌀${p.d} · ${p.z} · ${p.kr}°`], ["Płytka (poglądowo)", num(p, "kr") === 45 ? "kwadratowa" : "prostokątna"]],
  },
  "plytka-iso": {
    nazwa: "Płytka wymienna",
    parametry: [
      { k: "k", label: "Kształt", opis: "Kształt płytki", opcje: KSZTALTY_PL },
      { k: "alfa", label: "α", opis: "Kąt przyłożenia", opcje: (["N", "B", "C", "P"] as const).map((v) => ({ v, label: `${v} ${PRZYLOZENIA[v]}°`, aria: `${v}, kąt przyłożenia ${PRZYLOZENIA[v]}°` })) },
      { k: "typN", label: "Otwór, łamacz", opis: "Mocowanie i łamacz wióra", opcje: [{ v: "N", label: "N", aria: "N, bez otworu i łamacza" }, { v: "A", label: "A", aria: "A, otwór bez łamacza" }, { v: "M", label: "M", aria: "M, otwór, łamacz z jednej strony" }, { v: "G", label: "G", aria: "G, otwór, łamacz z obu stron" }], gdy: (p) => p.alfa === "N" },
      // płytka pozytywowa ma przyłożenie tylko pod jedną stroną — w modelu bez łamacza dwustronnego (G)
      { k: "typP", label: "Otwór, łamacz", opis: "Mocowanie i łamacz wióra", opcje: [{ v: "N", label: "N", aria: "N, bez otworu i łamacza" }, { v: "A", label: "A", aria: "A, otwór bez łamacza" }, { v: "M", label: "M", aria: "M, otwór, łamacz z jednej strony" }], gdy: (p) => p.alfa !== "N" },
      { k: "re", label: "rε", opis: "Promień naroża", opcje: NAROZA_PL, gdy: (p) => p.k !== "R" },
    ],
    start: { k: "C", alfa: "N", typN: "G", typP: "M", re: 0.8 },
    buduj: (p) => plytka(plytkaZ(p)),
    lista: "plytki-iso/oznaczenie-plytek-tokarskich",
    widoki: ["izo", "gora", "bok"],
    info: (p) => {
      const k = p.k as KsztaltP;
      return [["Oznaczenie", kodModelu(plytkaZ(p))], ["d · l · s", `${fmt(okragWpisany(k))} · ${fmt(dlugoscBoku(k))} · 4,76 mm`], ["ε · α", `${katNaroza(k)} · ${PRZYLOZENIA[String(p.alfa)]}°`]];
    },
    pomoc: "Łamacz wióra w modelu jest poglądowy — kształt rowka zależy od producenta.",
  },
  "plytka-ksztalt": {
    nazwa: "Płytka wymienna — kształt i naroże",
    parametry: [
      { k: "k", label: "Kształt", opis: "Kształt płytki", opcje: KSZTALTY_PL },
      { k: "re", label: "rε", opis: "Promień naroża", opcje: NAROZA_PL, gdy: (p) => p.k !== "R" },
    ],
    start: { k: "C", re: 0.8, alfa: "N", typN: "G", typP: "M" },
    buduj: (p) => plytka(plytkaZ(p)),
    widoki: ["izo", "gora", "bok"],
    info: (p) => { const k = p.k as KsztaltP; return [["Oznaczenie", kodModelu(plytkaZ(p))], ["Kąt naroża ε", katNaroza(k)], ["d · l", `${fmt(okragWpisany(k))} · ${fmt(dlugoscBoku(k))} mm`]]; },
  },
};
