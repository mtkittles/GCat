/*
  Budowanie konturu dla cykli G71 i G70 (karta G71 G70, lekcja T5.1): punkty z rysunku, bloki N100–N200 i cały program.
  Blok powstaje z punktu, więc rysunek, lista bloków i program nie mogą się rozejść. tests/kontur-g71.test.ts porównuje
  tor każdego programu w parserze z punktami i z warstwami z `warstwy()`. X w punktach to średnica, jak w programie.
*/
export interface Punkt { x: number; z: number; /** łuk do tego punktu */ luk?: { kod: "G02" | "G03"; r: number }; /** skąd biorą się liczby */ opis: string }
export interface Cykl { U: number; R: number; naddX: number; naddZ: number; F: number; Fwyk: number }
export type KluczKonturu = "stopnie" | "faza" | "promienie" | "otwor";
export interface Kontur {
  nazwa: string; /** obróbka otworu: średnice maleją, naddatek U ze znakiem minus */ otwor?: boolean;
  /** średnica pręta, a w otworze średnica wiertła */ pret: number; start: { x: number; z: number }; cykl: Cykl; punkty: Punkt[];
  /** stożki, fazy i łuki wymagają korekcji promienia przed G70 */ korekcja?: boolean;
  /** kontur dla G72: od uchwytu w stronę czoła */ poprzeczny?: boolean;
}
export const P = 100, Q = 200, PRET = 60;
const C: Cykl = { U: 2, R: 1, naddX: 0.5, naddZ: 0.1, F: 0.3, Fwyk: 0.15 };
const START = { x: 62, z: 2 };
const WYJSCIE = "Ostatni blok konturu ma numer N200. Nóż odsuwa się ponad pręt, na średnicę punktu początkowego.";

export const KONTURY: Record<KluczKonturu, Kontur> = {
  stopnie: {
    nazwa: "Stopnie", pret: PRET, start: START, cykl: C, punkty: [
      { x: 30, z: 2, opis: "Pierwszy blok konturu ma numer N100. Nóż przesuwa się na pierwszą średnicę z rysunku. Zapisujesz tylko X, bo nóż jest już na Z2, przed czołem." },
      { x: 30, z: -20, opis: "Walec ⌀30 ma długość 20 mm. Średnica się nie zmienia, więc zapisujesz tylko Z. F0.15 to posuw dla cyklu G70." },
      { x: 48, z: -20, opis: "Czoło stopnia. Długość się nie zmienia, więc zapisujesz tylko nową średnicę." },
      { x: 48, z: -40, opis: "Walec ⌀48 kończy się 40 mm od czoła. Z to odległość od punktu zerowego, a nie długość samego stopnia." },
      { x: 62, z: -40, opis: WYJSCIE },
    ],
  },
  faza: {
    nazwa: "Faza i stożek", pret: PRET, start: START, cykl: C, korekcja: true, punkty: [
      { x: 22, z: 2, opis: "Faza 2 × 45° zaczyna się na czole, na ⌀26. Nóż jest na Z2, więc początek leży na jej przedłużeniu: 26 − 2 · 2 = 22." },
      { x: 30, z: -2, opis: "Faza. Zmieniają się obie osie, więc blok ma X i Z. Kończy się na pełnej średnicy, 2 mm od czoła." },
      { x: 30, z: -20, opis: "Walec ⌀30 sięga do czoła stopnia, 20 mm od początku wałka." },
      { x: 36, z: -20, opis: "Czoło stopnia kończy się na ⌀36, bo tam zaczyna się stożek." },
      { x: 48, z: -32, opis: "Stożek z ⌀36 na ⌀48 na długości 12 mm. Jeden blok podaje średnicę i długość na końcu stożka." },
      { x: 48, z: -40, opis: "Walec ⌀48 do Z−40." },
      { x: 62, z: -40, opis: WYJSCIE },
    ],
  },
  promienie: {
    nazwa: "Promienie", pret: PRET, start: START, cykl: C, korekcja: true, punkty: [
      { x: 30, z: 2, opis: "Nóż przesuwa się na pierwszą średnicę z rysunku, ⌀30. Jest jeszcze przed czołem, na Z2." },
      { x: 30, z: -17, opis: "Walec kończy się 3 mm przed czołem stopnia, bo tam zaczyna się promień R3: 20 − 3 = 17." },
      { x: 36, z: -20, luk: { kod: "G02", r: 3 }, opis: "Promień R3 w narożu wewnętrznym. Zapisujesz punkt końcowy łuku: średnica rośnie o 2 · 3 = 6 mm, a Z zmienia się o 3 mm." },
      { x: 42, z: -20, opis: "Po łuku wraca G01. Czoło kończy się na ⌀42, bo promień R3 na krawędzi zajmuje 6 mm średnicy: 48 − 6 = 42." },
      { x: 48, z: -23, luk: { kod: "G03", r: 3 }, opis: "Promień R3 na krawędzi zewnętrznej. Łuk kończy się na pełnej średnicy, 3 mm za czołem stopnia." },
      { x: 48, z: -40, opis: "Walec ⌀48. Po łuku znowu potrzebny jest kod G01." },
      { x: 62, z: -40, opis: WYJSCIE },
    ],
  },
  otwor: {
    nazwa: "Otwór", otwor: true, pret: 24, start: { x: 22, z: 2 }, cykl: { U: 1.5, R: 0.5, naddX: -0.4, naddZ: 0.1, F: 0.2, Fwyk: 0.1 }, punkty: [
      { x: 40, z: 2, opis: "W otworze kontur zaczyna się od największej średnicy. Nóż przesuwa się na nią z X22, czyli z wnętrza otworu po wiertle ⌀24." },
      { x: 40, z: -15, opis: "Stopień ⌀40 ma głębokość 15 mm, licząc od czoła." },
      { x: 30, z: -15, opis: "Dno stopnia. Średnica maleje z 40 na 30 mm, czyli odwrotnie niż na wałku." },
      { x: 30, z: -35, opis: "Otwór ⌀30 kończy się 35 mm od czoła. Dalej zostaje średnica po wiertle." },
      { x: 22, z: -35, opis: "Ostatni blok ma numer N200. Nóż odsuwa się w stronę osi, na średnicę punktu początkowego." },
    ],
  },
};

/** liczba jako adres w programie Fanuc: „20.”, „0.5”, „-5.” */
export const adres = (v: number) => (Number.isInteger(v) ? `${v}.` : String(v));
export type Zmiana = "X" | "Z" | "X i Z" | "łuk";
export function zmiana(k: Kontur, i: number): Zmiana {
  const a = i ? k.punkty[i - 1] : k.start, b = k.punkty[i];
  return b.luk ? "łuk" : a.x === b.x ? "Z" : a.z === b.z ? "X" : "X i Z";
}
/** Bloki konturu od N100 do N200: tylko zmieniona współrzędna, kod ruchu tylko wtedy, gdy się zmienia. */
export function bloki(k: Kontur): string[] {
  let g = "", f = false;
  return k.punkty.map((p, i) => {
    const kod = i === 0 ? "G00" : p.luk?.kod ?? "G01", z = zmiana(k, i), s: string[] = [];
    if (i === 0) s.push(`N${P}`);
    if (i === k.punkty.length - 1) s.push(`N${Q}`);
    if (kod !== g) s.push(kod);
    g = kod;
    if (z !== "Z") s.push(`X${adres(p.x)}`);
    if (z !== "X") s.push(`Z${adres(p.z)}`);
    if (p.luk) s.push(`R${adres(p.luk.r)}`);
    if (i && !f) { s.push(`F${k.cykl.Fwyk}`); f = true; }
    return s.join(" ");
  });
}
export const blokiG71 = ({ cykl: c }: Kontur): [string, string] => [`G71 U${adres(c.U)} R${adres(c.R)}`, `G71 P${P} Q${Q} U${adres(c.naddX)} W${adres(c.naddZ)} F${c.F}`];
export const G70 = `G70 P${P} Q${Q}`;

/** Cały program do symulatora. Wałek i otwór mają osobne narzędzia, a w otworze najpierw wierci wiertło. */
export function program(k: Kontur): string {
  const { x, z } = k.start, dojazd = `G00 X${adres(x)} Z${adres(z)}`, srodek = [dojazd, ...blokiG71(k), ...bloki(k)];
  const glowa = [`(SUROWKA: PRET FI${PRET})`, "G18 G21 G40 G80 G99", "G54"];
  if (k.otwor) return [...glowa, `T0202 (WIERTLO FI${k.pret})`, "G97 S350 M03", "G00 X0. Z5.", "G01 Z-45. F0.15", "G00 Z5.", "G00 X100. Z50.",
    "T0303 (WYTACZAK R0.4)", "G50 S2500", "G96 S180 M03", ...srodek, G70, "G00 Z50.", "M05", "M30"].join("\n");
  const wyk = k.korekcja ? ["G00 X64. Z4.", `G42 ${dojazd}`, G70, "G40 G00 X100. Z50."] : [G70, "G00 X100. Z50."];
  return [...glowa, "T0101 (NOZ R0.8)", "G50 S2500", "G96 S200 M03", ...srodek, ...wyk, "M05", "M30"].join("\n");
}

/* ── przebieg cyklu na wałku ze stopniami (grafika „Co znaczą adresy”) ── */
export interface Warstwa { /** średnica przejścia */ x: number; /** koniec przejścia w Z */ z: number }
/** Przejścia zgrubne wałka bez łuków: cykl odlicza U od punktu początkowego i kończy każde na konturze z naddatkiem. */
export function warstwy(k: Kontur): Warstwa[] {
  const n = k.punkty.map((p) => ({ x: p.x + k.cykl.naddX, z: p.z + k.cykl.naddZ })), w: Warstwa[] = [];
  for (let x = k.start.x - 2 * k.cykl.U; x > n[0].x + 1e-9; x -= 2 * k.cykl.U) {
    const i = n.findIndex((p, j) => j > 0 && p.x > x + 1e-9 && n[j - 1].x <= x + 1e-9);
    if (i < 0) continue;
    const a = n[i - 1], b = n[i];
    w.push({ x, z: a.z + ((b.z - a.z) * (x - a.x)) / (b.x - a.x) });
  }
  return w;
}

/* ── geometria konturu na rysunku ── */
type XZ = { x: number; z: number };
/** Punkt na odcinku albo ćwiartce łuku, `k` od 0 do 1. Środek: G02 w (Z początku, promień końca), G03 w (Z końca, promień początku). */
export function naOdcinku(a: XZ, b: Punkt, k: number): XZ {
  if (!b.luk) return { x: a.x + (b.x - a.x) * k, z: a.z + (b.z - a.z) * k };
  const s = b.luk.kod === "G02" ? { z: a.z, q: b.x / 2 } : { z: b.z, q: a.x / 2 }, a0 = Math.atan2(a.x / 2 - s.q, a.z - s.z), w = a0 + (b.luk.kod === "G02" ? -1 : 1) * (Math.PI / 2) * k;
  return { z: s.z + b.luk.r * Math.cos(w), x: 2 * (s.q + b.luk.r * Math.sin(w)) };
}
/** Zarys gotowej części od czoła (Z0) w stronę uchwytu, [z, promień]; łuki zastąpione odcinkami. */
export function zarys(k: Kontur): [number, number][] {
  const p = k.poprzeczny ? k.punkty.slice(1) : k.punkty.slice(0, -1), w: XZ[] = [p[0]], o: [number, number][] = [];
  for (let i = 1; i < p.length; i++) for (let j = 1, n = p[i].luk ? 8 : 1; j <= n; j++) w.push(naOdcinku(p[i - 1], p[i], j / n));
  if (k.poprzeczny) w.reverse();
  w.forEach((q, i) => {
    if (q.z > 0) return;
    if (!o.length && q.z < 0 && i) { const a = w[i - 1], t = a.z / (a.z - q.z); o.push([0, (a.x + (q.x - a.x) * t) / 2]); }
    o.push([q.z, q.x / 2]);
  });
  return o;
}
