/*
  Rejestr modeli 3D narzędzi frezarki w artykułach (S2 frezy, S3a pozostałe): parametry do przełączania, budowa bryły
  (bryly.ts — ta sama co w symulatorze), nazwy numerów części (jak w liście oznaczeń artykułu) i wiersze pod modelem.
  Nowy model: wpis tutaj + id w MODELE (Narzedzie3D.tsx) i w remark ENUMS. Proporcje brył są poglądowe.
*/
import { fazowy, frez, glowica, gwint, nawiertak, rozwiertak, tarczowy, wiertlo, type Bryla } from "./bryly";
import { skok } from "./geometria-frez";

export type Wartosc = string | number;
export interface Parametr { k: string; label: string; opis: string; opcje: { v: Wartosc; label: string; aria?: string }[]; gdy?: (p: Record<string, Wartosc>) => boolean }
export interface ModelCfg {
  nazwa: string;
  parametry: Parametr[];
  start: Record<string, Wartosc>;
  buduj: (p: Record<string, Wartosc>) => Bryla;
  /** nazwy numerów 1…n (lista oznaczeń artykułu); brak — model bez numerów */
  czesci?: string[];
  info: (p: Record<string, Wartosc>) => [string, string][];
  pomoc?: string;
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
  czesci: czolo === "plaskie" ? ["Chwyt", "Szyjka", "Część robocza", "Ostrze obwodowe", "Ostrze czołowe", "Rowki wiórowe", "Kąt pochylenia linii śrubowej"] : undefined,
  info: (p) => [["D · z · β", `⌀${p.d} · ${p.z} · ${p.beta}°`], ["Skok linii śrubowej", `${fmt(skok(num(p, "d"), num(p, "beta")))} mm`],
    ...(p.czolo === "naroze" ? [["rε", `${fmt(Math.max(0.5, Math.round(num(p, "d") * 0.1 * 2) / 2))} mm`] as [string, string]] : [])],
  pomoc: "Skok linii śrubowej: π · D / tg β.",
});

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
    czesci: ["Chwyt", "Część robocza", "Rowek wiórowy", "Krawędź skrawająca", "Ścin", "Łysinka", "Rdzeń"],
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
    czesci: ["Część prowadząca", "Stożek 60°"],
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
    czesci: ["Chwyt", "Część prowadząca", "Nakrój"],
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
    info: (p) => [["α · z · D", `${p.kat}° · ${p.z} · ⌀${p.d}`], ["Faza 45° przy α", "90°"]],
  },
  "frez-tarczowy-i-teowy": {
    nazwa: "Frez tarczowy i teowy",
    parametry: [{ k: "rodzaj", label: "Rodzaj", opis: "Rodzaj freza", opcje: [{ v: "teowy", label: "teowy" }, { v: "tarczowy", label: "tarczowy" }] }],
    start: { rodzaj: "teowy" },
    buduj: (p) => (p.rodzaj === "teowy" ? tarczowy({ rodzaj: "teowy", d: 25, b: 6 }) : tarczowy({ rodzaj: "tarczowy", d: 80, b: 10 })),
    czesci: ["Tarcza", "Ostrza na obwodzie", "Ostrza boczne", "Trzpień frezarski", "Szyjka"],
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
    info: (p) => [["D · z · κr", `⌀${p.d} · ${p.z} · ${p.kr}°`], ["Płytka (poglądowo)", num(p, "kr") === 45 ? "kwadratowa" : "prostokątna"]],
  },
};
