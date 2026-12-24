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

/**
  Źródło zakresu Vc: id w rejestrze i narzędzie, którego dotyczy tabela (rodzina, gatunek materiału ostrza, seria).
  Status (raport 01–09, 09.01): „ok” — zakres potwierdzony w tabeli; „niepewny” — odczyt wymaga sprawdzenia z oryginałem,
  bez automatycznego podstawienia; „brak” — tabela nie podaje Vc (`src: null`).
  `start` — wartość początkowa wskazana przez producenta dla tych warunków (tylko wtedy panel pokazuje znacznik startu).
*/
export type VcStatus = "ok" | "niepewny" | "brak";
export interface VcZrodlo { src: string | null; narz: string; status?: VcStatus; wyjasnij?: string; start?: "srodek"; warunki?: string }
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

export interface Wiersz { k: string; v: string; src: string[] }
export interface Problem { objaw: string; rada: string; src: string[] }

export interface GrupaOpis {
  nazwa: string;
  /** krótki opis grupy (Sandvik Coromant, ISO 513) */
  zakres: Zdanie;
  wior?: Zdanie;
  zuzycie?: Zdanie;
  ostrze?: Zdanie;
  chlodzenie?: Zdanie;
  /** skróty do macierzy grup (te same źródła co pełne zdania) */
  krotko: { wior: string; zuzycie: string; ostrze: string; chlodzenie: string };
  /** dobór narzędzia według producentów, osobno dla trzech obróbek */
  narzedzie: Record<Obrobka, Wiersz[]>;
  problemy: Problem[];
  /** rysunek grupy z `figs-materialy.tsx` */
  fig: string;
}

const F4557: VcZrodlo = { src: "iscar-vc-frezowanie", narz: "ISCAR, karta 4557" };
const FVHM: VcZrodlo = { src: "iscar-vc-frezy-vhm", narz: "ISCAR, frezy pełnowęglikowe (katalog 2021, s. 86)" };
const W908: VcZrodlo = { src: "iscar-ic908-wiertla", narz: "wiertła pełnowęglikowe ISCAR, gatunek IC908, ⌀3–20 mm", start: "srodek", warunki: "chłodziwo przez narzędzie; przy zewnętrznym ISCAR zaleca Vc mniejsze o 10%" };
const BRAK = (narz: string): VcZrodlo => ({ src: null, narz, status: "brak" });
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
    id: "16mncr5", stan: "stal niskostopowa, wyżarzona", twardosc: "200 HB", vc: { frez: F4557, tocz: IC8250, wierc: { ...W908, status: "niepewny", wyjasnij: "W tabeli wierteł IC908 wartość dla grupy 6 jest nieczytelna; zakres pochodzi z sąsiedniej, twardszej grupy 7. Odczyt niepotwierdzony z oryginałem tabeli." } },
  },
  "304": { id: "304", stan: "stal nierdzewna austenityczna", twardosc: "180 HB", vc: { frez: F4557, tocz: IC6025, wierc: W908 } },
  "316": { id: "316", stan: "stal nierdzewna austenityczna", twardosc: "180 HB", vc: { frez: F4557, tocz: IC6025, wierc: W908 } },
  duplex: {
    id: "duplex", stan: "stal nierdzewna duplex", twardosc: "180 HB", vc: { frez: F4557, tocz: IC6025, wierc: W908 },
    uwaga: { t: "ISCAR nie rozdziela stali austenitycznej i duplex (grupa 14), więc zakresy są te same.", src: ["iscar-grupy-materialow"] },
  },
  gg25: { id: "gg25", stan: "żeliwo szare perlityczne", twardosc: "260 HB", vc: { frez: F4557, tocz: IC5010, wierc: W908 } },
  ggg50: {
    id: "ggg50", stan: "żeliwo sferoidalne perlityczne", twardosc: "250 HB", vc: { frez: F4557, tocz: IC5010, wierc: { ...W908, status: "niepewny", wyjasnij: "Wartość wiercenia stoi w tabeli IC908 między wierszami grup 18 i 19. Przypisanie do grupy 18 niepotwierdzone z oryginałem tabeli." } },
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

const ISCAR_FREZ: Wiersz = { k: "ISCAR", v: "zakres Vc z karty 4557 (zalecane parametry początkowe, grupy VDI 3323)", src: ["iscar-vc-frezowanie"] };

export const GRUPY_OPIS: Record<Grupa, GrupaOpis> = {
  P: {
    nazwa: GROUPS.P, fig: "tech-vc-stale",
    zakres: { t: "Stal od niestopowej do wysokostopowej, staliwo, stal nierdzewna ferrytyczna i martenzytyczna.", src: ["sandvik-materialy-obrabiane"] },
    wior: { t: "Ciągły; w stali poniżej 0,25% C źle się łamie.", src: ["mmc-grupy-materialow", "sandvik-toczenie-materialy"] },
    zuzycie: { t: "Narost w stali niskowęglowej, krater w średnio- i wysokowęglowej.", src: ["mmc-grupy-materialow"] },
    ostrze: { t: "Węglik powlekany CVD do ogólnej obróbki stali, np. IC8250.", src: ["iscar-ic8250"] },
    krotko: { wior: "ciągły", zuzycie: "krater, narost", ostrze: "węglik CVD", chlodzenie: "—" },
    narzedzie: {
      tocz: [
        { k: "Sandvik — gatunek", v: "GC4415 w dobrych warunkach, GC4425 w średnich, GC4335 w trudnych", src: ["sandvik-tmax-p"] },
        { k: "Sandvik — geometria", v: "-PF wykańczanie, -PM obróbka średnia, -PR zgrubna", src: ["sandvik-tmax-p"] },
        { k: "ISCAR — gatunek", v: "IC8250 (CVD, P10–P35) do ogólnej obróbki stali", src: ["iscar-ic8250"] },
        { k: "Krawędź", v: "stal niestopowa: ostre krawędzie, lekka geometria i duża Vc przeciw narostowi", src: ["sandvik-toczenie-materialy"] },
      ],
      frez: [
        { k: "Sandvik — gatunek", v: "GC4330 do zgrubnego frezowania czołowego, GC4340 do zgrubnego frezowania bokiem i rowków, GC1130 od wykańczania do lekkiej obróbki zgrubnej", src: ["sandvik-frez-gatunki-stal"] },
        ISCAR_FREZ,
      ],
      wierc: [
        { k: "Sandvik", v: "CoroDrill 870: gatunek GC4334, geometria -PM; CoroDrill 860: geometria -PM do stali", src: ["sandvik-corodrill-870-dane", "sandvik-corodrill-860"] },
        { k: "ISCAR", v: "wiertło pełnowęglikowe IC908, zakresy Vc dla grup 1–11", src: ["iscar-ic908-wiertla"] },
      ],
    },
    problemy: [
      { objaw: "Narost na ostrzu, rozmazana powierzchnia (stal niestopowa)", rada: "Zwiększ Vc, użyj ostrej krawędzi i lekkiej geometrii.", src: ["sandvik-toczenie-materialy"] },
      { objaw: "Wiór się nie łamie", rada: "Dobierz geometrię do operacji: -PF, -PM albo -PR.", src: ["sandvik-tmax-p", "sandvik-toczenie-materialy"] },
      { objaw: "Szybkie zużycie ostrza przy twardym materiale", rada: "Sprawdź, czy tabela gatunku obejmuje twardość materiału w chwili skrawania i rodzaj obróbki.", src: ["sandvik-tmax-p"] },
    ],
  },
  M: {
    nazwa: GROUPS.M, fig: "tech-vc-nierdzewne",
    zakres: { t: "Stal z co najmniej 12% chromu: austenityczna i duplex.", src: ["sandvik-materialy-obrabiane", "sandvik-toczenie-materialy"] },
    wior: { t: "Ciągły; materiał umacnia się pod ostrzem i słabo przewodzi ciepło.", src: ["mmc-grupy-materialow"] },
    zuzycie: { t: "Karb na krawędzi, który zostawia zadzior, i narost.", src: ["mmc-grupy-materialow", "sandvik-materialy-obrabiane"] },
    ostrze: { t: "Ostra krawędź i duży kąt natarcia; gatunki CVD do stali nierdzewnej, np. IC6015, IC6025.", src: ["mmc-grupy-materialow", "iscar-ic6025"] },
    chlodzenie: { t: "Chłodziwo zawsze przy toczeniu; wiertło do stali austenitycznej z chłodziwem przez narzędzie.", src: ["sandvik-toczenie-materialy", "iscar-ic908-wiertla"] },
    krotko: { wior: "ciągły, umocnienie", zuzycie: "karb, narost", ostrze: "węglik CVD, ostra krawędź", chlodzenie: "zawsze" },
    narzedzie: {
      tocz: [
        { k: "Sandvik — gatunek", v: "GC2220 w dobrych warunkach, GC2025 w średnich, GC2035 w trudnych; GC2220 do stali austenitycznej i duplex", src: ["sandvik-tmax-p", "sandvik-toczenie-nierdzewne-gatunki"] },
        { k: "Sandvik — geometria", v: "-MF wykańczanie, -MM obróbka średnia, -MR zgrubna", src: ["sandvik-tmax-p"] },
        { k: "ISCAR — gatunek", v: "IC6015 do szybkiej obróbki ciągłej, IC6025 do skrawania przerywanego", src: ["iscar-ic6025"] },
        { k: "Krawędź", v: "ostra, żeby ciąć pod warstwą umocnioną; stała głębokość skrawania", src: ["sandvik-nierdzewne-amtil"] },
        { k: "Duplex", v: "mały kąt przystawienia przeciw karbowi i zadziorowi", src: ["sandvik-toczenie-materialy"] },
      ],
      frez: [
        { k: "Sandvik — gatunek", v: "GC1040 (PVD) od zgrubnego do wykańczania; GC2030 do dużej Vc na sucho w dobrych warunkach; cermetal CT530 do wykańczania na sucho", src: ["sandvik-frez-gatunki-nierdzewne"] },
        ISCAR_FREZ,
      ],
      wierc: [
        { k: "Sandvik", v: "CoroDrill 870: gatunek GC2334, geometria -MM", src: ["sandvik-corodrill-870-dane"] },
        { k: "ISCAR", v: "wiertło pełnowęglikowe IC908; do stali austenitycznej chłodziwo przez narzędzie", src: ["iscar-ic908-wiertla"] },
      ],
    },
    problemy: [
      { objaw: "Karb na krawędzi i zadzior na detalu", rada: "Zmniejsz kąt przystawienia (duplex), użyj ostrej krawędzi.", src: ["sandvik-toczenie-materialy", "mmc-grupy-materialow"] },
      { objaw: "Krater i odkształcenie plastyczne ostrza", rada: "Zawsze używaj chłodziwa.", src: ["sandvik-toczenie-materialy"] },
      { objaw: "Twarda warstwa po poprzednim przejściu", rada: "Ostra krawędź i stała głębokość skrawania pod warstwą umocnioną.", src: ["sandvik-nierdzewne-amtil"] },
    ],
  },
  K: {
    nazwa: GROUPS.K, fig: "tech-zeliwo-skrawalnosc",
    zakres: { t: "Żeliwo szare, sferoidalne, ciągliwe, wermikularne i ADI.", src: ["sandvik-materialy-obrabiane"] },
    wior: { t: "Łamliwy; grafit łamie wiór i tłumi drgania. Żeliwo sferoidalne daje wiór ciągły.", src: ["mmc-grupy-materialow"] },
    zuzycie: { t: "Ścieranie przez węglik krzemu.", src: ["sandvik-materialy-obrabiane"] },
    ostrze: { t: "Węglik powlekany CVD, np. IC5010; ceramika Si₃N₄ do szybszej obróbki.", src: ["iscar-ic5010", "iscar-world-zeliwo"] },
    chlodzenie: { t: "Chłodzenie na mokro daje szok termiczny i skraca trwałość ostrza.", src: ["iscar-world-zeliwo"] },
    krotko: { wior: "łamliwy", zuzycie: "ścieranie", ostrze: "węglik CVD, ceramika", chlodzenie: "na sucho" },
    narzedzie: {
      tocz: [
        { k: "Sandvik — gatunek", v: "GC3210 w dobrych i średnich warunkach, GC3225 w trudnych", src: ["sandvik-tmax-p"] },
        { k: "Sandvik — geometria", v: "-KF wykańczanie, -KM obróbka średnia, -KR zgrubna", src: ["sandvik-tmax-p"] },
        { k: "ISCAR — gatunek", v: "IC5010 (CVD, K10–K25)", src: ["iscar-ic5010"] },
        { k: "Ceramika", v: "płytki Si₃N₄ do szybszego toczenia; przy ceramice fazka wstępna na detalu przeciw zadziorowi", src: ["iscar-world-zeliwo", "sandvik-toczenie-materialy"] },
      ],
      frez: [
        { k: "Sandvik — gatunek", v: "GC3330 — pierwszy wybór do żeliwa szarego i mieszanej produkcji grupy K", src: ["sandvik-frez-gatunki-zeliwo"] },
        { k: "Ceramika", v: "płytki Si₃N₄ pozwalają frezować do 3 razy szybciej", src: ["iscar-world-zeliwo"] },
        ISCAR_FREZ,
      ],
      wierc: [
        { k: "Sandvik", v: "CoroDrill 870: gatunek GC3334, geometria -KM", src: ["sandvik-corodrill-870-dane"] },
        { k: "ISCAR", v: "wiertło pełnowęglikowe IC908, zakresy Vc dla grup 15–18", src: ["iscar-ic908-wiertla"] },
      ],
    },
    problemy: [
      { objaw: "Zadzior na wejściu i wyjściu ostrza ceramicznego", rada: "Zrób fazkę wstępną na krawędzi detalu.", src: ["sandvik-toczenie-materialy"] },
      { objaw: "Pęknięcia termiczne, krótka trwałość przy chłodziwie", rada: "Obrabiaj na sucho.", src: ["iscar-world-zeliwo"] },
      { objaw: "Ścieranie krawędzi", rada: "Użyj gatunku przeznaczonego do żeliwa, np. GC3210 albo IC5010.", src: ["sandvik-materialy-obrabiane", "sandvik-tmax-p", "iscar-ic5010"] },
    ],
  },
  N: {
    nazwa: GROUPS.N, fig: "tech-vc-niezelazne",
    zakres: { t: "Aluminium, miedź i mosiądz.", src: ["sandvik-materialy-obrabiane"] },
    wior: { t: "Materiał miękki, skłonny do narostu na ostrzu.", src: ["mmc-grupy-materialow"] },
    zuzycie: { t: "Narost; krzem w odlewach (około 13%) silnie ściera ostrze.", src: ["mmc-grupy-materialow", "sandvik-materialy-obrabiane"] },
    ostrze: { t: "Ostra krawędź; węglik bez powłoki (IC20) albo PCD.", src: ["sandvik-materialy-obrabiane", "iscar-ic20", "iscar-pcd-toczenie"] },
    chlodzenie: { t: "Chłodziwo przy aluminium służy głównie do odprowadzania wióra; wióry magnezu mogą się zapalić.", src: ["sandvik-toczenie-materialy", "mmc-grupy-materialow"] },
    krotko: { wior: "miękki materiał, narost", zuzycie: "narost, ścieranie (Si)", ostrze: "węglik bez powłoki, PCD", chlodzenie: "do wióra" },
    narzedzie: {
      tocz: [
        { k: "Sandvik — gatunek", v: "H10 (węglik bez powłoki) — pierwszy wybór do aluminium; CD10 (PCD) w stabilnych warunkach; CD05 (PCD) do aluminium z dużą zawartością krzemu", src: ["sandvik-toczenie-niezelazne-gatunki"] },
        { k: "Geometria", v: "płytka pozytywowa z ostrymi krawędziami", src: ["sandvik-toczenie-materialy"] },
        { k: "ISCAR — gatunek", v: "IC20 (bez powłoki, N05–N25); PCD ID5", src: ["iscar-ic20", "iscar-pcd-toczenie"] },
        { k: "Powyżej 13% Si", v: "PCD — trwałość węglika drastycznie spada", src: ["sandvik-toczenie-materialy"] },
      ],
      frez: [
        { k: "Sandvik — gatunek", v: "CD10 (PCD) od lekkiej obróbki zgrubnej do wykańczania w stabilnych warunkach; twardy gatunek bez powłoki z ostrymi krawędziami", src: ["sandvik-frez-gatunki-niezelazne"] },
        { k: "ISCAR", v: "zakres Vc z tabeli frezów pełnowęglikowych", src: ["iscar-vc-frezy-vhm"] },
      ],
      wierc: [
        { k: "Sandvik", v: "CoroDrill 860: geometria -NM do aluminium, magnezu i stopów miedzi", src: ["sandvik-corodrill-860"] },
        { k: "ISCAR", v: "wiertło pełnowęglikowe IC908, zakresy Vc dla aluminium; dla stopów miedzi brak wartości", src: ["iscar-ic908-wiertla"] },
      ],
    },
    problemy: [
      { objaw: "Narost, rozmazana powierzchnia", rada: "Ostre krawędzie i dodatnia geometria.", src: ["sandvik-toczenie-materialy"] },
      { objaw: "Szybkie zużycie w odlewach z krzemem", rada: "Powyżej 13% Si użyj PCD.", src: ["sandvik-toczenie-materialy"] },
      { objaw: "Wióry magnezu", rada: "Obfite chłodziwo wodne i wentylacja — wióry mogą się zapalić.", src: ["mmc-grupy-materialow"] },
    ],
  },
  S: {
    nazwa: GROUPS.S, fig: "tech-vc-zaroodporne",
    zakres: { t: "Stopy żaroodporne na bazie żelaza, niklu i kobaltu oraz tytan.", src: ["sandvik-materialy-obrabiane"] },
    wior: { t: "Lepki; materiał umacnia się podczas skrawania.", src: ["sandvik-materialy-obrabiane"] },
    zuzycie: { t: "Ciepło zostaje w ostrzu; narost; karb na maksymalnej głębokości skrawania.", src: ["mmc-grupy-materialow", "sandvik-materialy-obrabiane", "sandvik-hrsa-msc"] },
    ostrze: { t: "Ostra geometria, gatunek odporny na temperaturę, np. IC806 (PVD).", src: ["mmc-grupy-materialow", "iscar-ic806"] },
    chlodzenie: { t: "Sprawdź, czy strumień dociera do strefy skrawania. Ciśnienie i przepływ według dokumentacji narzędzia i obrabiarki.", src: ["sandvik-precyzyjne-chlodziwo"] },
    krotko: { wior: "lepki, umocnienie", zuzycie: "ciepło, karb", ostrze: "węglik PVD, ceramika", chlodzenie: "strumień w strefę skrawania" },
    narzedzie: {
      tocz: [
        { k: "Sandvik — gatunek", v: "GC1105 w dobrych warunkach, GC1115 w średnich, GC1125 w trudnych; S205 (CVD) do półwykańczania i wykańczania przy większej Vc", src: ["sandvik-tmax-p", "sandvik-toczenie-hrsa-gatunki"] },
        { k: "Sandvik — geometria", v: "-SF wykańczanie, -SM obróbka średnia, -SMR zgrubna", src: ["sandvik-tmax-p"] },
        { k: "ISCAR — gatunek", v: "IC806 (PVD, S15–S25)", src: ["iscar-ic806"] },
        { k: "Płytka", v: "płytki okrągłe i geometria pozytywowa; ceramika zależnie od zastosowania", src: ["sandvik-hrsa-msc"] },
      ],
      frez: [
        { k: "Sandvik — gatunek", v: "S30T (PVD) do tytanu, od wykańczania do lekkiej obróbki zgrubnej", src: ["sandvik-frez-gatunki-hrsa"] },
        ISCAR_FREZ,
      ],
      wierc: [
        { k: "Sandvik", v: "CoroDrill 860: geometria -SM do tytanu; CoroDrill 870: GC4334 i GC2334", src: ["sandvik-corodrill-860", "sandvik-corodrill-870-dane"] },
        { k: "ISCAR", v: "wiertło IC908 — Vc tylko dla stopu tytanu α+β; dla stopów żaroodpornych brak wartości", src: ["iscar-ic908-wiertla"] },
      ],
    },
    problemy: [
      { objaw: "Karb na maksymalnej głębokości skrawania", rada: "Płytki okrągłe i geometria pozytywowa.", src: ["sandvik-hrsa-msc"] },
      { objaw: "Przegrzanie ostrza, krótka trwałość", rada: "Sprawdź Vc, bo wpływa na temperaturę najmocniej, oraz to, czy chłodziwo dociera do krawędzi.", src: ["sandvik-precyzyjne-chlodziwo"] },
      { objaw: "Duże, zmienne siły skrawania", rada: "Geometria pozytywowa.", src: ["sandvik-hrsa-msc"] },
    ],
  },
  H: {
    nazwa: GROUPS.H, fig: "tech-twardosc-ostrza",
    zakres: { t: "Stal 45–65 HRC i żeliwo zabielone 400–600 HB.", src: ["sandvik-materialy-obrabiane"] },
    zuzycie: { t: "Twardość decyduje o trwałości ostrza; liczy się sztywność narzędzia, uchwytu i maszyny.", src: ["mmc-grupy-materialow"] },
    ostrze: { t: "Węglik do 45 HRC, ceramika 45–60 HRC, PCBN 55–70 HRC.", src: ["iscar-twarde-materialy"] },
    krotko: { wior: "—", zuzycie: "twardość, sztywność", ostrze: "CBN, ceramika", chlodzenie: "—" },
    narzedzie: {
      tocz: [
        { k: "Sandvik — gatunek", v: "CBN: CB7115 w dobrych warunkach, CB7125 w średnich, CB7135 w trudnych; CB7015 do cięcia ciągłego i lekko przerywanego", src: ["sandvik-tmax-p", "sandvik-cbn-hartowane"] },
        { k: "Sandvik — krawędź", v: "przygotowanie S01525 do wykańczania i obróbki średniej, S02035 do zgrubnej", src: ["sandvik-tmax-p"] },
        { k: "ISCAR — gatunek", v: "CBN IB05H: 100–300 m/min przy cięciu ciągłym; IB90: 30–120 m/min przy mocno przerywanym", src: ["iscar-cbn-hartowane"] },
        { k: "Materiał ostrza", v: "węglik do 45 HRC, ceramika 45–60 HRC, PCBN 55–70 HRC", src: ["iscar-twarde-materialy"] },
      ],
      frez: [
        { k: "Sandvik — gatunek", v: "GC1010 (PVD) — pierwszy wybór do stali hartowanej od 36 HRC, na mokro i na sucho", src: ["sandvik-frez-gatunki-hartowane"] },
        ISCAR_FREZ,
      ],
      wierc: [
        { k: "Sandvik", v: "CoroDrill 860: geometria -GM do grup P, K, M i H", src: ["sandvik-corodrill-860"] },
        { k: "ISCAR", v: "wiertło pełnowęglikowe IC908: 40–70 m/min dla stali 55 HRC", src: ["iscar-ic908-wiertla"] },
      ],
    },
    problemy: [
      { objaw: "Cięcie przerywane (rowek, otwór na obwodzie)", rada: "Gatunek CBN do cięcia przerywanego: IB90, CB7135.", src: ["iscar-cbn-hartowane", "sandvik-tmax-p"] },
      { objaw: "Wykruszenia i drgania", rada: "Sztywny układ: narzędzie, uchwyt, maszyna.", src: ["mmc-grupy-materialow"] },
      { objaw: "Materiał za twardy dla węglika", rada: "Powyżej 45 HRC ceramika, powyżej 55 HRC PCBN.", src: ["iscar-twarde-materialy"] },
    ],
  },
};

export interface Material extends MaterialPreset, MaterialOpis {}
export const zakresGrupy = (g: Grupa, f: (m: Material) => number[]): [number, number] => {
  const v = MATERIALY.filter((m) => m.group === g).flatMap(f);
  return [Math.min(...v), Math.max(...v)];
};

/** Materiały w kolejności kalkulatora (grupami P → H), z opisem. */
export const MATERIALY: Material[] = MATERIALS.map((m) => ({ ...m, ...MATERIALY_OPIS[m.id] }));

/** Zakres Vc z tabeli; null — tabela nie podaje wartości. */
export const vcOf = (m: Material, o: Obrobka): [number, number] | null => m[OBROBKI.find((x) => x.k === o)!.pole];
export const vcStatus = (m: Pick<Material, "vc">, o: Obrobka): VcStatus => m.vc[o].status ?? (m.vc[o].src ? "ok" : "brak");
/** Wartość początkowa wskazana przez producenta (ISCAR dla IC908: środek zakresu); null — producent jej nie podaje albo odczyt niepewny. */
export const vcStart = (m: Material, o: Obrobka): number | null => {
  const r = vcOf(m, o);
  return r && vcStatus(m, o) === "ok" && m.vc[o].start === "srodek" ? Math.round(mid(r)) : null;
};
export const STATUS_OPIS: Record<VcStatus, string> = {
  ok: "Potwierdzono w tabeli",
  niepewny: "Odczyt niepewny",
  brak: "Brak danych w tej tabeli",
};
/**
  Wartość, którą kalkulator wstawia do pola Vc (przed korektą materiału narzędzia) i jej opis.
  „ok” ze startem producenta — ta wartość; „ok” bez startu — środek zakresu jako wybór do rachunku, podpisany wprost;
  „niepewny” i „brak” — nic (pole puste, wynik obrotów wyczyszczony).
*/
export function vcDoKalkulatora(m: Material, o: Obrobka): { v: number | null; opis: string } {
  const r = vcOf(m, o), st = vcStatus(m, o), z = m.vc[o];
  if (!r || st === "brak") return { v: null, opis: `${z.narz.charAt(0).toUpperCase()}${z.narz.slice(1)}. Wpisz Vc z karty wybranego narzędzia.` };
  if (st === "niepewny") return { v: null, opis: `Odczyt niepewny: ${z.wyjasnij ?? ""} Zakres ${r[0]}–${r[1]} m/min nie jest wstawiany automatycznie. Wpisz Vc z karty narzędzia.` };
  const s = vcStart(m, o);
  if (s !== null) return { v: s, opis: `Środek zakresu ${r[0]}–${r[1]} m/min — wartość na start według producenta (${z.narz}).` };
  return { v: Math.round(mid(r)), opis: `Zakres ${r[0]}–${r[1]} m/min (${z.narz}). Producent nie podaje wartości na start; w polu środek zakresu przyjęty do rachunku. Zmień go według warunków.` };
}
/** Źródła panelu grupy: opis, dobór narzędzia, problemy (bez powtórzeń, w kolejności pojawiania się). */
export function zrodlaGrupy(g: Grupa): string[] {
  const o = GRUPY_OPIS[g];
  const ids = [o.zakres, o.wior, o.zuzycie, o.ostrze, o.chlodzenie].flatMap((z) => z?.src ?? [])
    .concat(OBROBKI.flatMap((x) => o.narzedzie[x.k].flatMap((w) => w.src)), o.problemy.flatMap((p) => p.src), ["iscar-grupy-materialow"]);
  for (const m of MATERIALY.filter((x) => x.group === g)) ids.push(...OBROBKI.map((x) => m.vc[x.k].src).filter((x): x is string => !!x));
  return [...new Set(ids)];
}

/** Źródła użyte w karcie materiału (kc1, Vc, opis grupy, uwaga) — bez powtórzeń. */
export function zrodlaMaterialu(m: Material): string[] {
  const g = GRUPY_OPIS[m.group];
  const ids = ["iscar-grupy-materialow", ...OBROBKI.map((o) => m.vc[o.k].src), ...[g.zakres, g.wior, g.zuzycie, g.ostrze, g.chlodzenie, m.uwaga].flatMap((z) => z?.src ?? [])];
  return [...new Set(ids.filter((x): x is string => !!x))];
}

/* ── Podział ról (porządki 2026-11-29, decyzje Łukasza) ──
   Przewodnik odpowiada na „mam materiał — co wybrać”; artykuły objaśniają pojęcia i nie powtarzają tabel doboru.
   Gatunki, geometrie i materiał ostrza grup są tylko tutaj; inne artykuły wstawiają fragment
   <Widget id="materialy" grupa="m" zakladka="narzedzie" /> albo linkują do przewodnika (`przewodnikHref`). */

export type Zakladka = "opis" | "narzedzie" | "parametry" | "problemy";
export const ZAKLADKI: { k: Zakladka; label: string }[] = [
  { k: "opis", label: "Opis" }, { k: "narzedzie", label: "Narzędzie" }, { k: "parametry", label: "Parametry" }, { k: "problemy", label: "Problemy" },
];
export const PRZEWODNIK = "/technologia/materialy/materialy-obrabiane";
/** Adres przewodnika z wybraną grupą i zakładką (stan czyta WyborMaterialu z ?g=&t=). */
export const przewodnikHref = (g: Grupa, t: Zakladka = "opis") => `${PRZEWODNIK}?g=${g.toLowerCase()}&t=${t}`;

/** Artykuły, które objaśniają pojęcia danej zakładki — „Więcej w Technologii” pod panelem (adresy sprawdza test). */
export const WIECEJ: Record<Zakladka, { href: string; label: string }[]> = {
  opis: [
    { href: "/technologia/proces/wior", label: "Rodzaje wiórów" },
    { href: "/technologia/proces/zuzycie-ostrza", label: "Zużycie ostrza" },
    { href: "/technologia/proces/chlodzenie", label: "Chłodzenie" },
    { href: "/technologia/plytki-iso/grupy-materialowe-iso-513", label: "Grupy ISO 513" },
  ],
  narzedzie: [
    { href: "/technologia/materialy/materialy-narzedziowe", label: "Materiały narzędziowe" },
    { href: "/technologia/plytki-iso/gatunki-i-powloki", label: "Gatunki i powłoki" },
    { href: "/technologia/plytki-iso/lamacze-wiora", label: "Łamacze wióra" },
  ],
  parametry: [
    { href: "/technologia/obliczenia/predkosc-skrawania", label: "Prędkość skrawania" },
    { href: "/technologia/proces/trwalosc-ostrza", label: "Trwałość ostrza" },
  ],
  problemy: [
    { href: "/technologia/proces/zuzycie-ostrza", label: "Zużycie ostrza" },
    { href: "/technologia/proces/drgania", label: "Drgania" },
    { href: "/technologia/proces/chlodzenie", label: "Chłodzenie" },
  ],
};

/** Nazwy gatunków producentów w doborze narzędzia (GC4325, IC8250, CB7115…). Prefiksy bez dwuznaczności —
    S15 albo H10 to też numery grup zastosowań ISO 513, więc nie wchodzą do kontroli. */
const GATUNEK_RE = /\b(?:GC|CT|CB|CD|IC|IB|ID)\d{1,4}[A-Z]?\b|\bS30T\b|\bS205\b/g;
const tekstDoboru = () => GRUPY.flatMap((g) => {
  const o = GRUPY_OPIS[g];
  return [...OBROBKI.flatMap((x) => o.narzedzie[x.k].map((w) => w.v)), ...o.problemy.map((p) => p.rada), o.ostrze?.t ?? ""];
}).join(" ");
export const GATUNKI: string[] = [...new Set(tekstDoboru().match(GATUNEK_RE) ?? [])].sort();
/** Nazwy gatunków z przewodnika, które pojawiają się w tekście (kontrola: tabele doboru tylko w przewodniku). */
export const gatunkiW = (tekst: string) => [...new Set((tekst.match(GATUNEK_RE) ?? []).filter((x) => GATUNKI.includes(x)))];
