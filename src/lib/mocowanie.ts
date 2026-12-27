/*
  Dział Mocowanie (raport 01–09, paczka E4): wspólne dane i rachunki rysunków.
  Wspólna kostka 08.01–08.03: ten sam przedmiot w zagadce 20/19, w układzie 3-2-1 i w imadle (decyzja Łukasza 2026-12-22).
  Wszystkie liczby są przyjęte do rachunku, nie pochodzą z normy ani katalogu.
*/

/** Kostka do lekcji o mocowaniu przedmiotu [mm]: długość wzdłuż szczęk (X), szerokość (Y), wysokość (Z), oś otworu od lewego czoła i od szczęki stałej. */
export const KOSTKA = { dl: 100, szer: 60, wys: 40, otworX: 20, otworY: 30 } as const;

/**
  08.01: oś otworu stoi w tym samym miejscu względem stołu (to samo zero, ten sam program).
  Kostka przesunięta przed zaciśnięciem o `p` mm w prawo (+) albo w lewo (−) ma otwór w odległości otworX − p od lewego czoła.
*/
export const wymiarOtworu = (p: number) => KOSTKA.otworX - p;

/** Funkcje elementów zamocowania w 08.01 (jeden element może mieć kilka). */
export type Funkcja = "ustala" | "dociska" | "podpiera";
export const FUNKCJE: [Funkcja, string][] = [["ustala", "Ustala położenie"], ["dociska", "Dociska"], ["podpiera", "Podpiera"]];

export interface Element { k: string; nazwa: string; f: Funkcja[]; opis: string }
export const ELEMENTY: Record<"kostka" | "walek", Element[]> = {
  kostka: [
    { k: "stala", nazwa: "Szczęka stała", f: ["ustala"], opis: "Wyznacza położenie bocznej ściany kostki w osi Y. Szczęka ruchoma dociska do niej przedmiot." },
    { k: "ruchoma", nazwa: "Szczęka ruchoma", f: ["dociska"], opis: "Dociska kostkę do szczęki stałej. Sam docisk nie daje powtarzalnego położenia wzdłuż szczęk." },
    { k: "opor", nazwa: "Opór boczny", f: ["ustala"], opis: "Wyznacza położenie lewego czoła kostki wzdłuż szczęk, czyli w osi X." },
    { k: "podkladki", nazwa: "Podkładki równoległe", f: ["ustala", "podpiera"], opis: "Wyznaczają wysokość kostki (Z) i przenoszą obciążenie z góry na korpus imadła." },
  ],
  walek: [
    { k: "szczeki", nazwa: "Szczęki uchwytu", f: ["ustala", "dociska"], opis: "W uchwycie samocentrującym szczęki centrują wałek na powierzchni walcowej i jednocześnie go zaciskają." },
    { k: "opor", nazwa: "Opór osiowy", f: ["ustala"], opis: "Lewe czoło wałka przylega do oporu. Opór wyznacza, jak głęboko wałek wchodzi w uchwyt." },
    { k: "kiel", nazwa: "Kieł konika", f: ["podpiera"], opis: "Kieł wchodzi w nakiełek i podpiera wysunięty koniec wałka. Ogranicza jego ugięcie podczas obróbki." },
  ],
};

/** Ocena wyboru funkcji: zgodność zbiorów, bez względu na kolejność. */
export const zgodne = (wybrane: Funkcja[], el: Element) => wybrane.length === el.f.length && el.f.every((f) => wybrane.includes(f));

/** 08.01, wałek: długość wystająca z uchwytu przy danej głębokości wsunięcia [mm]. */
export const WALEK = { dl: 120, d: 40, wsuniecie: 40 } as const;
export const wystaje = (wsuniecie: number) => WALEK.dl - wsuniecie;

/** 08.02: przesunięcie w przekroju kontrolnym od zadzioru δ przy oporze B2 (obrót wokół B1), dla małych kątów [mm]. */
export const przesuniecieZadzior = (delta: number, x: number, L: number) => (x * delta) / L;
/** 08.02: kąt obrotu kostki od zadzioru [rad] */
export const katZadzior = (delta: number, L: number) => delta / L;

/* ───────── wspólny czujnik zegarowy (08.03, 08.04, 08.08) ───────── */

/** Przebieg wskazań czujnika: punkty (droga s [mm], wskazanie [mm]); między punktami gładkie przejście połówką cosinusa, więc ekstrema leżą w punktach. */
export interface Przebieg { k: string; nazwa: string; pkt: [number, number][]; opis: string }

export function odczyt(p: Przebieg, s: number): number {
  const q = p.pkt;
  if (s <= q[0][0]) return q[0][1];
  for (let i = 1; i < q.length; i++) {
    const [s0, v0] = q[i - 1], [s1, v1] = q[i];
    if (s <= s1) {
      if (s1 === s0) return v1;
      const u = (s - s0) / (s1 - s0);
      // A (liniowy) ma trzy punkty na prostej — wtedy przejście liniowe
      const lin = q.length > 2 && Math.abs((q[2][1] - q[0][1]) * (q[1][0] - q[0][0]) - (q[1][1] - q[0][1]) * (q[2][0] - q[0][0])) < 1e-12;
      const w = lin ? u : (1 - Math.cos(Math.PI * u)) / 2;
      return v0 + (v1 - v0) * w;
    }
  }
  return q[q.length - 1][1];
}

/** Rozstęp wskazań na całej drodze (największe − najmniejsze) [mm]. */
export function rozstep(p: Przebieg, dl = p.pkt[p.pkt.length - 1][0], krok = 0.5) {
  let lo = Infinity, hi = -Infinity;
  for (let s = 0; s <= dl + 1e-9; s += krok) { const v = odczyt(p, s); lo = Math.min(lo, v); hi = Math.max(hi, v); }
  return { min: lo, max: hi, r: hi - lo };
}

/** 08.03: trzy przebiegi przejazdu wzdłuż szczęki stałej (raport 08.03, warunek ćwiczenia: rozstęp najwyżej 0,020 mm na 100 mm). */
export const DROGA_IMADLO = 100;
export const WARUNEK_IMADLO = 0.02;
export const PRZEBIEGI_IMADLO: Przebieg[] = [
  { k: "A", nazwa: "A", pkt: [[0, 0], [50, 0.02], [100, 0.04]], opis: "Wskazania rosną równo wzdłuż całej szczęki. Sprawdź orientację imadła i powtórz pomiar." },
  { k: "B", nazwa: "B", pkt: [[0, 0], [50, 0.03], [100, 0]], opis: "Zera na końcach, wychylenie w środku. Sprawdź powierzchnię płyty, kontakt końcówki i powtarzalność odczytu." },
  { k: "C", nazwa: "C", pkt: [[0, -0.005], [50, 0.005], [100, 0]], opis: "Spełnia warunek ćwiczenia." },
];

/* ───────── 08.04: ponowne zamocowanie tulei i kontrola bicia (tuleja z E8, src/content/tulejaM36.ts) ───────── */

/**
  Model ćwiczenia: przekrój okrągły, oś przesunięta względem osi wrzeciona o e. Wskazanie czujnika w funkcji kąta obrotu θ:
  w(θ) = w0 + e·cos θ. Dane z raportu 08.04: skrajne wskazania −0,008 i +0,012 mm, czyli e = 0,010 mm i w0 = +0,002 mm.
*/
export const BICIE = { e: 0.01, w0: 0.002 } as const;
export const wskazanieBicia = (th: number, e: number = BICIE.e, w0: number = BICIE.w0) => w0 + e * Math.cos(th);

/* ───────── 08.04: wałek z 08.01 (⌀40 × 120, wysunięty 80 mm) bez podparcia, z kłem i z podtrzymką ───────── */
export type PodparcieWalka = "brak" | "kiel" | "podtrzymka";
/** Podatność pod siłą w punkcie a [mm od czoła szczęk] dla wysięgu Lw, względem wspornika na końcu (model belki, ugiecie.ts). */
export function ugiecieWzgledne(pod: PodparcieWalka, a: number, Lw: number): number {
  const wsp = (x: number) => x ** 3 / 3;                                  // uchwyt: F·a³/(3EI)
  const prz = (x: number) => (x ** 3 * (Lw - x) ** 2 * (3 * Lw + (Lw - x))) / (12 * Lw ** 3); // utwierdzenie + podpora przegubowa na końcu
  const v = pod === "brak" ? wsp(a) : prz(a);
  return v / wsp(Lw);
}

/* ───────── 08.07: wysięg i długość zamocowania wytaczaka na tulei z E8 ───────── */
/** Dane zadania [mm]: trzonek ⌀16 (A16R, jak w E8a), głębokość otworu H = 30, odstęp czoła tulei od czoła części 5 mm (przyjęte). */
export const ZAD_WYT = { D: 16, H: 30, odstep: 5, lzMin: 64, suma: 99 } as const;
/** Wymagany wysięg: głębokość + odstęp czoła tulei od czoła części. */
export const wysiegMin = () => ZAD_WYT.H + ZAD_WYT.odstep;
/** Wariant przy wysunięciu trzonka o `p` mm względem wariantu A: wysięg rośnie, długość zamocowania maleje (cały wsunięty odcinek pracuje w tulei). */
export function wariantWyt(p: number) {
  const L = wysiegMin() + p, Lz = ZAD_WYT.suma - L;
  return { L, Lz, ld: L / ZAD_WYT.D, zasieg: L >= wysiegMin(), zamocowanie: Lz >= ZAD_WYT.lzMin };
}

/* ───────── 08.07: wysokość ostrza przy planowaniu ───────── */
/** Najmniejsza odległość toru punktu ostrza od osi przy planowaniu do X = xk (średnica) i odchyłce wysokości dh [mm]. */
export const odlegloscOdOsi = (dh: number, xk = -1.6) => (xk <= 0 ? Math.abs(dh) : Math.hypot(xk / 2, dh));

/* ───────── 08.05–08.08: wspólny zespół wrzeciono → oprawka → frez (decyzja Łukasza 2026-12-22) ───────── */
/** Złącze 7:24 wielkości 40 (SK40 / BT40), frez z węglika ⌀10 z czterema ostrzami, trzpień kontrolny ⌀12. */
export const ZESPOL = { zlacze: "SK40", frez: { D: 10, z: 4 }, trzpien: 12 } as const;

/** Zbieżność stożka kołowego C = (D − d) / L; zmiana średnicy na długości L. */
export const zmianaSrednicy = (L: number, licznik: number, mianownik: number) => (L * licznik) / mianownik;
/** HSK: 1:9,98 (w zaokrągleniu 1:10), z rysunku wymiarowego Kemmler (ISO 12164-1, dawniej DIN 69893-1). */
export const ZBIEZNOSC_HSK = 9.98;
/** Kąt pochylenia tworzącej do osi [°] przy zbieżności 1:x; dla HSK 2°52′5″. */
export const pochylenieTworzacej = (x: number) => (Math.atan(1 / (2 * x)) * 180) / Math.PI;
export const ZBIEZNOSCI: [string, number, number][] = [["7:24", 7, 24], ["1:9,98 (HSK)", 1, ZBIEZNOSC_HSK], ["1:20 (Capto)", 1, 20]];

/* ───────── 08.08: bicie na trzpieniu kontrolnym i promienie ostrzy ───────── */
/** Pytanie otwierające 08.08: wskazania −0,004…+0,006 mm; model czystego mimośrodu: e = 5 µm, przesunięcie zera +0,001 mm. */
export const BICIE_TRZPIEN = { e: 0.005, w0: 0.001 } as const;
/** TIR = wskazanie największe − najmniejsze w pełnym obrocie. */
export const tir = (w: number[]) => Math.max(...w) - Math.min(...w);
/**
  Promienie ostrzy względem osi wrzeciona, gdy oś freza jest przesunięta o e [mm]: ostrze k pod kątem φ0 + k·360°/z
  od kierunku przesunięcia. Zwraca r_k − R [mm]. Dla dyskretnych ostrzy skrajne wartości nie muszą osiągać ±e.
*/
export function promienieOstrzy(R: number, e: number, z: number, phi0Deg = 0): number[] {
  return Array.from({ length: z }, (_, k) => {
    const a = ((phi0Deg + (k * 360) / z) * Math.PI) / 180;
    return Math.hypot(R + e * Math.cos(a), e * Math.sin(a)) - R;
  });
}

/* ───────── 08.08: ugięcie pręta utwierdzonego, siła poprzeczna na końcu ───────── */
/** Linia ugięcia y(x) = F⊥·x²(3L − x)/(6EI), znormalizowana do 1 na końcu (x = L). */
export const liniaUgiecia = (x: number, L: number) => (x * x * (3 * L - x)) / (2 * L ** 3);
/** Stosunek ugięć dwóch wariantów przy tej samej sile i materiale: (L2/L1)³ · (D1/D2)⁴. */
export const stosunekUgiec = (L1: number, D1: number, L2: number, D2: number) => (L2 / L1) ** 3 * (D1 / D2) ** 4;
