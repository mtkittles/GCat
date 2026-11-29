/*
  Materiały obrabiane (dział Technologia → Materiały, paczka M1).
  Liczby Vc, kc1 i mc są w jednym miejscu — `MATERIALS` w `machining.ts` (kalkulator). Tu dochodzi do nich opis:
  stan i twardość z tabel ISCAR, źródło każdego zakresu Vc z nazwą narzędzia i profil skrawania grupy ISO 513.
  Każde zdanie ma identyfikatory źródeł z rejestru `src/content/nauka/sources.ts`; `tests/materialy.test.ts` pilnuje kompletności.
*/
import { MATERIALS, GROUPS, mid, type MaterialPreset } from "@/lib/machining";

export type Grupa = MaterialPreset["group"];
export type Obrobka = "frez" | "tocz" | "wierc";

export const GRUPY: Grupa[] = ["P", "M", "K", "N", "S", "H"];
export const OBROBKI: { k: Obrobka; label: string; pole: "vcMill" | "vcTurn" | "vcDrill" }[] = [
  { k: "frez", label: "Frezowanie", pole: "vcMill" },
  { k: "tocz", label: "Toczenie", pole: "vcTurn" },
  { k: "wierc", label: "Wiercenie", pole: "vcDrill" },
];

/** Źródło zakresu Vc: id w rejestrze i narzędzie, którego dotyczy tabela. `src: null` — zakres w kalkulatorze bez źródła. */
export interface VcZrodlo { src: string | null; narz: string }
export interface Zdanie { t: string; src: string[] }

export interface MaterialOpis {
  id: string;
  /** stan materiału według grupy ISCAR (VDI 3323) */
  stan: string;
  /** twardość z tabeli ISCAR dla tej grupy */
  twardosc: string;
  vc: Record<Obrobka, VcZrodlo>;
  /** uwaga do konkretnego materiału (przypisanie grupy, rozbieżność źródeł) */
  uwaga?: Zdanie;
}

export interface GrupaOpis {
  nazwa: string;
  /** krótki opis grupy (Sandvik Coromant, ISO 513) */
  zakres: Zdanie;
  wior?: Zdanie;
  zuzycie?: Zdanie;
  ostrze?: Zdanie;
  chlodzenie?: Zdanie;
}

const F4557: VcZrodlo = { src: "iscar-vc-frezowanie", narz: "ISCAR, karta 4557" };
const FVHM: VcZrodlo = { src: "iscar-vc-frezy-vhm", narz: "ISCAR, frezy pełnowęglikowe (katalog 2021, s. 86)" };
const W908: VcZrodlo = { src: "iscar-ic908-wiertla", narz: "wiertło pełnowęglikowe IC908, ⌀3–20 mm" };
const BRAK = (narz: string): VcZrodlo => ({ src: null, narz });
const T = (src: string, narz: string): VcZrodlo => ({ src, narz });
const IC8250 = T("iscar-ic8250", "płytka IC8250 (CVD), WNMG 080416-M3P");
const IC6025 = T("iscar-ic6025", "płytka IC6025 (CVD)");
const IC5010 = T("iscar-ic5010", "płytka IC5010 (CVD), TNMG 160408-GN");
const IC20 = T("iscar-ic20", "płytka IC20 (bez powłoki), TCMW 16T308");
const IC806 = T("iscar-ic806", "płytka IC806 (PVD), CNGG 120408-PP");

export const MATERIALY_OPIS: Record<string, MaterialOpis> = {
  s235: { id: "s235", stan: "stal niestopowa < 0,25% C, wyżarzona", twardosc: "125 HB", vc: { frez: F4557, tocz: IC8250, wierc: W908 } },
  c45: { id: "c45", stan: "stal niestopowa ≥ 0,25% C, wyżarzona", twardosc: "190 HB", vc: { frez: F4557, tocz: IC8250, wierc: W908 } },
  "42crmo4": { id: "42crmo4", stan: "stal niskostopowa, ulepszona", twardosc: "300 HB", vc: { frez: F4557, tocz: IC8250, wierc: W908 } },
  "16mncr5": {
    id: "16mncr5", stan: "stal niskostopowa, wyżarzona", twardosc: "200 HB", vc: { frez: F4557, tocz: IC8250, wierc: { ...W908, narz: `${W908.narz}; zakres grupy 7` } },
    uwaga: { t: "W tabeli wierteł IC908 wartość dla grupy 6 jest nieczytelna; przyjęto zakres sąsiedniej, twardszej grupy 7.", src: ["iscar-ic908-wiertla"] },
  },
  "304": { id: "304", stan: "stal nierdzewna austenityczna", twardosc: "180 HB", vc: { frez: F4557, tocz: IC6025, wierc: W908 } },
  "316": { id: "316", stan: "stal nierdzewna austenityczna", twardosc: "180 HB", vc: { frez: F4557, tocz: IC6025, wierc: W908 } },
  duplex: {
    id: "duplex", stan: "stal nierdzewna duplex", twardosc: "180 HB", vc: { frez: F4557, tocz: IC6025, wierc: W908 },
    uwaga: { t: "ISCAR nie rozdziela stali austenitycznej i duplex (grupa 14), więc zakresy są te same.", src: ["iscar-grupy-materialow"] },
  },
  gg25: { id: "gg25", stan: "żeliwo szare perlityczne", twardosc: "260 HB", vc: { frez: F4557, tocz: IC5010, wierc: W908 } },
  ggg50: {
    id: "ggg50", stan: "żeliwo sferoidalne perlityczne", twardosc: "250 HB", vc: { frez: F4557, tocz: IC5010, wierc: W908 },
    uwaga: { t: "Wartość wiercenia stoi w tabeli IC908 między wierszami grup 18 i 19; przyjęto ją dla grupy 18.", src: ["iscar-ic908-wiertla"] },
  },
  alsi: { id: "alsi", stan: "stop odlewniczy ≤ 12% Si, nieutwardzalny", twardosc: "75 HB", vc: { frez: FVHM, tocz: IC20, wierc: W908 } },
  al6061: { id: "al6061", stan: "stop do obróbki plastycznej, utwardzalny", twardosc: "100 HB", vc: { frez: FVHM, tocz: IC20, wierc: W908 } },
  brass: { id: "brass", stan: "stop miedzi > 1% Pb, automatowy", twardosc: "110 HB", vc: { frez: FVHM, tocz: IC20, wierc: BRAK("tabela IC908 nie podaje Vc dla stopów miedzi") } },
  copper: { id: "copper", stan: "miedź elektrolityczna", twardosc: "100 HB", vc: { frez: FVHM, tocz: IC20, wierc: BRAK("tabela IC908 nie podaje Vc dla stopów miedzi") } },
  ti64: { id: "ti64", stan: "stop tytanu α+β, utwardzony", twardosc: "310 HB", vc: { frez: F4557, tocz: IC806, wierc: W908 } },
  inconel: { id: "inconel", stan: "stop na bazie niklu, utwardzony", twardosc: "350 HB", vc: { frez: F4557, tocz: IC806, wierc: BRAK("tabela IC908 nie podaje Vc dla stopów żaroodpornych") } },
  hardened: {
    id: "hardened", stan: "stal hartowana", twardosc: "55 HRC", vc: { frez: F4557, tocz: IC806, wierc: W908 },
    uwaga: { t: "Tabela IC806 podaje Vc dla 55 HRC, a przewodnik ISCAR wskazuje węglik do 45 HRC; twardsze detale — ceramika albo CBN.", src: ["iscar-ic806", "iscar-twarde-materialy"] },
  },
};

export const GRUPY_OPIS: Record<Grupa, GrupaOpis> = {
  P: {
    nazwa: GROUPS.P,
    zakres: { t: "Stal od niestopowej do wysokostopowej, staliwo, stal nierdzewna ferrytyczna i martenzytyczna.", src: ["sandvik-materialy-obrabiane"] },
    wior: { t: "Ciągły; w stali poniżej 0,25% C źle się łamie.", src: ["mmc-grupy-materialow", "sandvik-toczenie-materialy"] },
    zuzycie: { t: "Narost w stali niskowęglowej, krater w średnio- i wysokowęglowej.", src: ["mmc-grupy-materialow"] },
    ostrze: { t: "Węglik powlekany CVD do ogólnej obróbki stali, np. IC8250.", src: ["iscar-ic8250"] },
  },
  M: {
    nazwa: GROUPS.M,
    zakres: { t: "Stal z co najmniej 12% chromu: austenityczna i duplex.", src: ["sandvik-materialy-obrabiane", "sandvik-toczenie-materialy"] },
    wior: { t: "Ciągły; materiał umacnia się pod ostrzem i słabo przewodzi ciepło.", src: ["mmc-grupy-materialow"] },
    zuzycie: { t: "Karb na krawędzi, który zostawia zadzior, i narost.", src: ["mmc-grupy-materialow", "sandvik-materialy-obrabiane"] },
    ostrze: { t: "Ostra krawędź i duży kąt natarcia; gatunki CVD do stali nierdzewnej, np. IC6015, IC6025.", src: ["mmc-grupy-materialow", "iscar-ic6025"] },
    chlodzenie: { t: "Wiertło do stali austenitycznej z chłodziwem przez narzędzie.", src: ["iscar-ic908-wiertla"] },
  },
  K: {
    nazwa: GROUPS.K,
    zakres: { t: "Żeliwo szare, sferoidalne, ciągliwe, wermikularne i ADI.", src: ["sandvik-materialy-obrabiane"] },
    wior: { t: "Łamliwy; grafit łamie wiór i tłumi drgania. Żeliwo sferoidalne daje wiór ciągły.", src: ["mmc-grupy-materialow"] },
    zuzycie: { t: "Ścieranie przez węglik krzemu.", src: ["sandvik-materialy-obrabiane"] },
    ostrze: { t: "Węglik powlekany CVD, np. IC5010; ceramika Si₃N₄ do szybszej obróbki.", src: ["iscar-ic5010", "iscar-world-zeliwo"] },
    chlodzenie: { t: "Chłodzenie na mokro daje szok termiczny i skraca trwałość ostrza.", src: ["iscar-world-zeliwo"] },
  },
  N: {
    nazwa: GROUPS.N,
    zakres: { t: "Aluminium, miedź i mosiądz.", src: ["sandvik-materialy-obrabiane"] },
    wior: { t: "Materiał miękki, skłonny do narostu na ostrzu.", src: ["mmc-grupy-materialow"] },
    zuzycie: { t: "Narost; krzem w odlewach (około 13%) silnie ściera ostrze.", src: ["mmc-grupy-materialow", "sandvik-materialy-obrabiane"] },
    ostrze: { t: "Ostra krawędź; węglik bez powłoki (IC20) albo PCD.", src: ["sandvik-materialy-obrabiane", "iscar-ic20", "iscar-pcd-toczenie"] },
    chlodzenie: { t: "Wióry magnezu mogą się zapalić — obfite chłodziwo wodne i wentylacja.", src: ["mmc-grupy-materialow"] },
  },
  S: {
    nazwa: GROUPS.S,
    zakres: { t: "Stopy żaroodporne na bazie żelaza, niklu i kobaltu oraz tytan.", src: ["sandvik-materialy-obrabiane"] },
    wior: { t: "Lepki; materiał umacnia się podczas skrawania.", src: ["sandvik-materialy-obrabiane"] },
    zuzycie: { t: "Ciepło zostaje w ostrzu; narost.", src: ["mmc-grupy-materialow", "sandvik-materialy-obrabiane"] },
    ostrze: { t: "Ostra geometria, gatunek odporny na temperaturę, np. IC806 (PVD).", src: ["mmc-grupy-materialow", "iscar-ic806"] },
    chlodzenie: { t: "Chłodziwo pod ciśnieniem 100–1000 bar; trwałość często dłuższa o 50%.", src: ["sandvik-precyzyjne-chlodziwo"] },
  },
  H: {
    nazwa: GROUPS.H,
    zakres: { t: "Stal 45–65 HRC i żeliwo zabielone 400–600 HB.", src: ["sandvik-materialy-obrabiane"] },
    zuzycie: { t: "Twardość decyduje o trwałości ostrza; liczy się sztywność narzędzia, uchwytu i maszyny.", src: ["mmc-grupy-materialow"] },
    ostrze: { t: "Węglik do 45 HRC, ceramika 45–60 HRC, PCBN 55–70 HRC.", src: ["iscar-twarde-materialy"] },
  },
};

export interface Material extends MaterialPreset, MaterialOpis {}

/** Materiały w kolejności kalkulatora (grupami P → H), z opisem. */
export const MATERIALY: Material[] = MATERIALS.map((m) => ({ ...m, ...MATERIALY_OPIS[m.id] }));

export const vcOf = (m: Material, o: Obrobka): [number, number] => m[OBROBKI.find((x) => x.k === o)!.pole];
export const vcStart = (m: Material, o: Obrobka) => Math.round(mid(vcOf(m, o)));
/** Źródła użyte w karcie materiału (kc1, Vc, opis grupy, uwaga) — bez powtórzeń. */
export function zrodlaMaterialu(m: Material): string[] {
  const g = GRUPY_OPIS[m.group];
  const ids = ["iscar-grupy-materialow", ...OBROBKI.map((o) => m.vc[o.k].src), ...[g.zakres, g.wior, g.zuzycie, g.ostrze, g.chlodzenie, m.uwaga].flatMap((z) => z?.src ?? [])];
  return [...new Set(ids.filter((x): x is string => !!x))];
}
