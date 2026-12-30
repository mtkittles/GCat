/*
  Rejestr modeli 3D narzędzi w artykułach (S2 frezy, S3a frezarka, B płytki, C1 noże tokarskie): parametry do przełączania, budowa bryły
  (bryly.ts — ta sama co w symulatorze), nazwy numerów części (jak w liście oznaczeń artykułu) i wiersze pod modelem.
  Nowy model: wpis tutaj + id w MODELE (Narzedzie3D.tsx) i w remark ENUMS. Proporcje brył są poglądowe.
*/
import { glowica, GLOWICA_PLYTKI, katPromieniowy } from "./glowica";
import { fazowy, frez, gwint, nawiertak, rozwiertak, tarczowy, wiertlo, type Bryla } from "./bryly";
import { skok } from "./geometria-frez";
import { nazwaGlowicy, wymiaryGlowicy, type Kr } from "@/lib/glowice";
import { dlugoscBoku, katyNaroza, kodModelu, okragWpisany, plytka, type KsztaltP, type PlytkaP } from "./plytka";
import { PRZYLOZENIA } from "@/lib/iso1832";
import { dlugoscKrawedzi } from "@/lib/narzedzie3d/noz";
import { doModelu, icWytaczaka, katWzniosu, KR_WYT, kodWytaczaka, nozGwint, przecinak, wysokoscZarysu, wytaczak, type KsztaltWyt } from "./noze";
import type { WidokModelu } from "./scena-model";
import { wiertloPlytkowe, wytaczadlo, zakresyWiertla } from "./plytkowe";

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
  /** parametry narzędzia z programu w artykule — przycisk „Przywróć przykład” */
  program?: { p: Record<string, Wartosc>; opis: string };
}

const fmt = (v: number) => String(Math.round(v * 10) / 10).replace(".", ",");
const D = (opcje: number[]) => opcje.map((v) => ({ v, label: String(v).replace(".", ","), aria: `Średnica ${String(v).replace(".", ",")} mm` }));
const num = (p: Record<string, Wartosc>, k: string) => Number(p[k]);
/** kąt wzniosu gwintu ⌀36 (tuleja z kart noży tokarskich) o skoku P (d2 = d − 0,6495 · P dla 60°, d − 0,6403 · P dla 55°); płytka V — podkładka 1° */
const phiGw = (p: Record<string, Wartosc>) => {
  if (p.pl !== "pelny") return 1;
  const P = Number(p.P), d2 = 36 - (Number(p.kat) === 55 ? 0.6403 : 0.6495) * P;
  return Math.round(katWzniosu(P, d2) * 100) / 100;
};
const GWINTY = [{ v: "M6", label: "M6×1", d: 6, P: 1 }, { v: "M10", label: "M10×1,5", d: 10, P: 1.5 }, { v: "M16", label: "M16×2", d: 16, P: 2 }];
const gw = (v: Wartosc) => GWINTY.find((g) => g.v === v) ?? GWINTY[1];

/** głowica: kąt przystawienia i liczba płytek z podziałki (lib/glowice.ts) */
const krGl = (p: Record<string, Wartosc>): Kr => (Number(p.kr) === 45 ? 45 : 90);
const liczbaPlytek = (p: Record<string, Wartosc>) => { const z = wymiaryGlowicy(Number(p.d), krGl(p)).z; return z[Math.min(z.length - 1, Math.max(0, ["rzadka", "normalna", "gęsta"].indexOf(String(p.podz))))]; };

const fmt3 = (v: number) => String(v).replace(".", ",");
/** promień naroża z proporcji rε/D, zaokrąglony do 0,1 mm, nie mniej niż 0,5 mm */
const reFrezu = (p: Record<string, Wartosc>) => Math.max(0.5, Math.round(num(p, "d") * Number(p.rd ?? 0.1) * 10) / 10);
const frezCfg = (czolo: "plaskie" | "kuliste"): ModelCfg => ({
  nazwa: "Frez trzpieniowy",
  parametry: [
    { k: "d", label: "D", opis: "Średnica frezu", opcje: D([6, 10, 12, 16, 20]) },
    { k: "z", label: "z", opis: "Liczba ostrzy", opcje: [2, 3, 4].map((v) => ({ v, label: String(v), aria: `${v} ostrza` })) },
    { k: "beta", label: "β", opis: "Kąt linii śrubowej", opcje: [30, 45].map((v) => ({ v, label: `${v}°`, aria: `Kąt linii śrubowej ${v}°` })) },
    { k: "czolo", label: "Czoło", opis: "Rodzaj czoła", opcje: [{ v: "plaskie", label: "płaskie" }, { v: "kuliste", label: "kuliste" }, { v: "naroze", label: "z narożem" }] },
    { k: "rd", label: "rε", opis: "Promień naroża względem średnicy", opcje: [0.1, 0.125].map((v) => ({ v, label: `${fmt3(v)} · D`, aria: `Promień naroża ${fmt3(v)} średnicy` })), gdy: (p) => p.czolo === "naroze" },
  ],
  start: { d: 10, z: 3, beta: 30, czolo, rd: 0.1 },
  buduj: (p) => frez({ d: num(p, "d"), z: num(p, "z"), beta: num(p, "beta"), czolo: p.czolo as "plaskie", re: reFrezu(p) }),
  lista: czolo === "plaskie" ? "frez-trzpieniowy-walcowy" : undefined,
  info: (p) => [["D · z · β", `⌀${p.d} · ${p.z} · ${p.beta}°`], ["Skok linii śrubowej", `${fmt(skok(num(p, "d"), num(p, "beta")))} mm`],
    ...(p.czolo === "naroze" ? [["rε", `${fmt(reFrezu(p))} mm`] as [string, string]] : [])],
  pomoc: "Skok linii śrubowej: π · D / tg β.",
  ...(czolo === "kuliste" ? { program: { p: { d: 12, czolo: "naroze", rd: 0.125 }, opis: "Frez ⌀12 z rε = 1,5 mm, jak w przykładzie średnicy skrawania" } } : {}),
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
      { k: "d", label: "D", opis: "Średnica wiertła", opcje: D([6, 8.5, 10, 16]) },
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
      { k: "z", label: "z", opis: "Liczba ostrzy", opcje: [4, 6, 8].map((v) => ({ v, label: String(v), aria: `${v} ${v === 4 ? "ostrza" : "ostrzy"}` })) },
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
      { k: "z", label: "z", opis: "Liczba ostrzy", opcje: [3, 4].map((v) => ({ v, label: String(v), aria: `${v} ostrza` })) },
      { k: "P", label: "P", opis: "Skok gwintu", opcje: [1, 1.5, 2].map((v) => ({ v, label: fmt(v), aria: `Skok ${fmt(v)} mm` })) },
    ],
    start: { d: 12, P: 2, z: 4 },
    buduj: (p) => gwint({ rodzaj: "frez", d: num(p, "d"), skok: num(p, "P"), z: num(p, "z") }),
    lista: "frez-do-gwintow",
    info: (p) => [["D · P · z", `⌀${p.d} · ${fmt(num(p, "P"))} mm · ${p.z}`], ["Zwoje", "pierścieniowe — skok daje G02/G03"]],
  },
  "frez-fazowy": {
    nazwa: "Frez do fazowania",
    parametry: [
      { k: "kat", label: "α", opis: "Kąt freza", opcje: [60, 90, 120].map((v) => ({ v, label: `${v}°`, aria: `Kąt ${v}°` })) },
      { k: "z", label: "z", opis: "Liczba ostrzy", opcje: [2, 4].map((v) => ({ v, label: String(v), aria: `${v} ostrza` })) },
      { k: "d", label: "D", opis: "Średnica", opcje: D([6, 10, 16]) },
      { k: "czolo", label: "Czoło", opis: "Kształt czoła", opcje: [{ v: "sciete", label: "ścięte" }, { v: "ostry", label: "ostre" }] },
    ],
    start: { kat: 90, z: 2, d: 10, czolo: "sciete" },
    buduj: (p) => fazowy({ d: num(p, "d"), kat: num(p, "kat"), z: num(p, "z"), ostry: p.czolo === "ostry" }),
    lista: "frez-fazowy",
    info: (p) => [["α · z · D", `${p.kat}° · ${p.z} · ⌀${p.d}`], ["Tworząca do osi", `${num(p, "kat") / 2}°`]],
    program: { p: { kat: 90, z: 2, d: 10, czolo: "ostry" }, opis: "T1 z programu: ⌀10, stożek 90°, ostry wierzchołek" },
  },
  "frez-tarczowy-i-teowy": {
    nazwa: "Frez tarczowy i do rowków teowych",
    parametry: [
      { k: "rodzaj", label: "Rodzaj", opis: "Rodzaj frezu", opcje: [{ v: "teowy", label: "do rowków teowych" }, { v: "tarczowy", label: "tarczowy" }] },
      { k: "dt", label: "D", opis: "Średnica części roboczej frezu do rowków teowych", opcje: D([20, 25]), gdy: (p) => p.rodzaj === "teowy" },
    ],
    start: { rodzaj: "teowy", dt: 25 },
    buduj: (p) => (p.rodzaj === "teowy" ? tarczowy({ rodzaj: "teowy", d: num(p, "dt"), b: 6 }) : tarczowy({ rodzaj: "tarczowy", d: 80, b: 10 })),
    lista: "frez-tarczowy-i-teowy",
    info: (p) => (p.rodzaj === "teowy" ? [["D × wysokość", `⌀${p.dt} × 6 mm`], ["Mocowanie", "chwyt walcowy"]] : [["D × szerokość tarczy", "⌀80 × 10 mm"], ["Mocowanie", "trzpień frezarski"]]),
    program: { p: { rodzaj: "teowy", dt: 20 }, opis: "T2 z programu: ⌀20 × 6 mm" },
  },
  "glowica-frezowa": {
    nazwa: "Głowica frezowa",
    parametry: [
      { k: "d", label: "D", opis: "Średnica głowicy", opcje: D([50, 63, 80]) },
      { k: "kr", label: "κr", opis: "Kąt przystawienia", opcje: [45, 90].map((v) => ({ v, label: `${v}°`, aria: `Kąt przystawienia ${v}°` })) },
      // liczba płytek wynika z podziałki i średnicy, jak w katalogu; APX3000 ma w tabeli jedno wykonanie na średnicę
      { k: "podz", label: "Podziałka", opis: "Podziałka płytek", opcje: ["rzadka", "normalna", "gęsta"].map((v) => ({ v, label: v })), gdy: (p) => num(p, "kr") === 45 },
    ],
    start: { d: 63, kr: 45, podz: "normalna" },
    buduj: (p) => glowica({ d: num(p, "d"), z: liczbaPlytek(p), kr: krGl(p) }),
    lista: "glowica-frezowa",
    info: (p) => {
      const kr = krGl(p), z = liczbaPlytek(p), pl = GLOWICA_PLYTKI[kr], zn = (v: number) => (v > 0 ? `+${v}°` : `−${-v}°`);
      return [["D · z · κr", `⌀${p.d} · ${z} · ${p.kr}°`], ...(kr === 45 ? [["DCX", `⌀${fmt(wymiaryGlowicy(num(p, "d"), kr).dcx)} mm`] as [string, string]] : []), ["Głowica", nazwaGlowicy(num(p, "d"), z, kr) ?? "—"], ["Płytka", pl.nazwa], ["A.R. · R.R.", `${zn(pl.ar)} · ${zn(katPromieniowy(num(p, "d"), kr))}`]];
    },
  },
  "wiertlo-z-plytkami": {
    nazwa: "Wiertło z płytkami",
    parametry: [
      { k: "d", label: "D", opis: "Średnica wiertła", opcje: D([16, 20, 25]) },
      { k: "ld", label: "L/D", opis: "Długość robocza jako wielokrotność średnicy", opcje: [2, 3, 4].map((v) => ({ v, label: `${v} × D`, aria: `Długość robocza ${v} średnice` })) },
    ],
    start: { d: 20, ld: 3 },
    buduj: (p) => wiertloPlytkowe({ d: num(p, "d"), ld: num(p, "ld") }),
    lista: "wiertlo-z-plytkami",
    info: (p) => { const z = zakresyWiertla(num(p, "d")); return [["D · długość robocza", `⌀${p.d} · ${num(p, "d") * num(p, "ld")} mm (${p.ld} × D)`], ["Zakres płytki środkowej", `od osi do r ≈ ${fmt(z.srodkowa)} mm`], ["Zakres płytki obwodowej", `od r ≈ ${fmt(z.obwodowa)} mm do D/2`]]; },
    pomoc: "Proporcje korpusu, płytek i zakładki zakresów są poglądowe.",
  },
  wytaczadlo: {
    nazwa: "Wytaczadło",
    parametry: [
      { k: "rodzaj", label: "Głowica", opis: "Rodzaj głowicy", opcje: [{ v: "zgrubna", label: "zgrubna" }, { v: "dokladna", label: "dokładna" }] },
      { k: "d", label: "D", opis: "Średnica wytaczania", opcje: D([30, 40, 63]) },
    ],
    start: { rodzaj: "zgrubna", d: 30 },
    buduj: (p) => wytaczadlo({ rodzaj: p.rodzaj as "zgrubna", d: num(p, "d") }),
    lista: "wytaczadlo",
    info: (p) => [["Głowica", p.rodzaj === "zgrubna" ? "zgrubna · 2 płytki na tej samej średnicy" : "dokładna · 1 płytka, nastawa średnicy"], ["D", `⌀${p.d}`], ["Płytka", "romb 80° (C)"]],
    pomoc: "Proporcje korpusu i suportów są poglądowe; ustawienie stopniowe i jednoostrzowe opisuje tekst.",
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
  "noz-tokarski-wewnetrzny": {
    nazwa: "Nóż tokarski wewnętrzny",
    parametry: [
      { k: "k", label: "Płytka", opis: "Kształt płytki", opcje: (["C", "D"] as const).map((v) => ({ v, label: v, aria: `Płytka ${v}, kąt przystawienia ${KR_WYT[v]}°` })) },
      { k: "re", label: "rε", opis: "Promień naroża", opcje: [0.4, 0.8].map((v) => ({ v, label: fmt(v), aria: `Promień naroża ${fmt(v)} mm` })) },
      { k: "d", label: "D", opis: "Średnica trzonka", opcje: D([10, 16, 25]) },
      { k: "ld", label: "L/D", opis: "Wysięg jako wielokrotność średnicy", opcje: [2.5, 4].map((v) => ({ v, label: fmt(v), aria: `Wysięg ${fmt(v)} średnicy` })) },
    ],
    start: { k: "C", re: 0.4, d: 16, ld: 2.5 },
    buduj: (p) => { const k = p.k as KsztaltWyt, d = num(p, "d"); return doModelu(wytaczak({ ksztalt: k, re: num(p, "re"), D: d, L: num(p, "ld") * d, l: dlugoscKrawedzi(k, icWytaczaka(d, k)) })); },
    lista: "noz-tokarski-wewnetrzny",
    widoki: ["izo", "gora", "bok", "czolo"],
    info: (p) => [["Płytka", kodWytaczaka(p.k as KsztaltWyt, num(p, "d"), num(p, "re"))], ["D · L", `⌀${p.d} · ${fmt(num(p, "ld") * num(p, "d"))} mm (L/D ${fmt(num(p, "ld"))})`], ["κr", `${KR_WYT[p.k as KsztaltWyt]}°`]],
    pomoc: "Wysięg L liczy się od tulei do ostrza; dla trzonka stalowego przy toczeniu L/D ≤ 4 (tabela wyżej).",
    program: { p: { k: "D", re: 0.4, d: 16, ld: 35 / 16 }, opis: "DCMT 070204, trzonek ⌀16, L = 35 mm" },
  },
  przecinak: {
    nazwa: "Przecinak",
    parametry: [
      { k: "w", label: "w", opis: "Szerokość płytki", opcje: [2, 3, 4].map((v) => ({ v, label: String(v), aria: `Szerokość ${v} mm` })) },
      { k: "kr", label: "Krawędź", opis: "Krawędź płytki", opcje: [{ v: "plaska", label: "płaska" }, { v: "promien", label: "pełny promień" }] },
    ],
    start: { w: 3, kr: "plaska" },
    buduj: (p) => doModelu(przecinak({ w: num(p, "w"), krawedz: p.kr as "plaska" })),
    lista: "przecinak",
    widoki: ["izo", "gora", "bok", "czolo"],
    info: (p) => [["Szerokość płytki w", `${p.w} mm`], ["Krawędź", p.kr === "plaska" ? "płaska — przecinanie i rowki" : `pełny promień ${fmt(num(p, "w") / 2)} mm`]],
    pomoc: "Czop przy osi zostaje na przedmiocie albo na pręcie — opisuje go sekcja „Co zostaje na detalu?”.",
  },
  "noz-do-gwintow": {
    nazwa: "Nóż do gwintów",
    parametry: [
      { k: "wyk", label: "Gwint", opis: "Wykonanie noża", opcje: [{ v: "zewn", label: "zewnętrzny" }, { v: "wewn", label: "wewnętrzny" }] },
      { k: "kat", label: "Zarys", opis: "Kąt zarysu", opcje: [60, 55].map((v) => ({ v, label: `${v}°`, aria: `Kąt zarysu ${v}°` })) },
      { k: "pl", label: "Płytka", opis: "Rodzaj płytki", opcje: [{ v: "pelny", label: "pełny zarys" }, { v: "V", label: "V" }] },
      { k: "P", label: "P", opis: "Skok płytki z pełnym zarysem", opcje: [1, 1.5, 2].map((v) => ({ v, label: fmt(v), aria: `Skok ${fmt(v)} mm` })), gdy: (p) => p.pl === "pelny" },
    ],
    start: { wyk: "zewn", kat: 60, pl: "pelny", P: 1.5 },
    buduj: (p) => doModelu(nozGwint({ wewn: p.wyk === "wewn", kat: num(p, "kat"), pelny: p.pl === "pelny", P: num(p, "P"), phi: phiGw(p) })),
    lista: "noz-do-gwintow",
    widoki: ["izo", "gora", "bok", "czolo"],
    info: (p) => [
      ["Zarys · płytka", `${p.kat}° · ${p.pl === "pelny" ? `pełny zarys P ${fmt(num(p, "P"))} mm` : "V"}`],
      ...(p.pl === "pelny" ? [["Wysokość zarysu h", `${fmt(wysokoscZarysu(num(p, "kat"), num(p, "P")))} mm`] as [string, string]] : []),
      ["Pochylenie φ", p.pl === "pelny" ? `${fmt(phiGw(p))}° (gwint ⌀36 × ${fmt(num(p, "P"))})` : "1° (podkładka standardowa)"],
    ],
    pomoc: "Podkładka pochyla płytkę o kąt wzniosu φ; ząb płytki V w modelu ma wysokość poglądową.",
  },
};
