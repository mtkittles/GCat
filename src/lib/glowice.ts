/*
  Głowice frezowe: wymiary z kart katalogowych, osobno dla każdej średnicy (przebudowa modelu 2026-12-30). Bez three.js:
  korzysta z nich bryła 3D (narzedzie3d/glowica.ts), symulator (promień ubytku) i testy.
  κr 45°: Mitsubishi ASX445 (`mmc-asx445-wymiary`), ⌀40 CoroMill 345-040Q22-13L (`sandvik-345-040`).
  κr 90°: Mitsubishi APX3000 (`mmc-apx3000-wymiary`).
  Trzpienie frezarskie SK40: HAIMER 40.350 (`haimer-trzpien-40350`).
*/
export type Kr = 45 | 90;

/** Nazwy pól jak w ISO 13399 [mm]. */
export interface WymiaryGlowicy {
  /** średnica skrawania: przy 45° mierzona przy najniższym punkcie krawędzi */ dc: number;
  /** największa średnica (przy 90° równa dc) */ dcx: number;
  /** wysokość od ostrzy do czoła piasty */ lf: number;
  /** otwór trzpienia i jego głębokość */ dcon: number; cbdp: number;
  /** otwór śruby */ dah: number;
  /** wybranie na łeb śruby od spodu: średnica i głębokość */ dccb: number; lccb: number;
  /** średnica czoła piasty */ dcsfms: number;
  /** rowek zabieraka: szerokość i głębokość */ kww: number; l8: number;
  /** liczba płytek: podziałka rzadka, normalna, gęsta */ z: readonly number[];
}

/** `pogl`: pola bez wartości w karcie, przyjęte tak, żeby model był kompletny. */
export const GLOWICE: Record<Kr, readonly (WymiaryGlowicy & { nazwa: string; pogl?: readonly (keyof WymiaryGlowicy)[] })[]> = {
  45: [
    { nazwa: "345-040Q22-13L", dc: 40, dcx: 54.08, lf: 45, dcon: 22, cbdp: 20, dah: 11, dccb: 17, lccb: 14, dcsfms: 42, kww: 10.4, l8: 6.3, z: [3], pogl: ["cbdp", "dah", "dccb", "lccb", "dcsfms", "kww", "l8"] },
    { nazwa: "ASX445-050A", dc: 50, dcx: 63, lf: 40, dcon: 22, cbdp: 20, dah: 11, dccb: 17, lccb: 11.67, dcsfms: 45, kww: 10.4, l8: 6.3, z: [3, 4, 5], pogl: ["lccb"] },
    { nazwa: "ASX445-063A", dc: 63, dcx: 75.9, lf: 40, dcon: 22, cbdp: 20, dah: 11, dccb: 17, lccb: 11.67, dcsfms: 50, kww: 10.4, l8: 6.3, z: [4, 5, 6], pogl: ["dccb"] },
    { nazwa: "ASX445-080A", dc: 80, dcx: 93.2, lf: 50, dcon: 27, cbdp: 23, dah: 13, dccb: 37.84, lccb: 16.7, dcsfms: 56, kww: 12.4, l8: 7, z: [4, 6, 8] },
    { nazwa: "ASX445-100A", dc: 100, dcx: 113.2, lf: 50, dcon: 32, cbdp: 26, dah: 17, dccb: 56.92, lccb: 16.7, dcsfms: 70, kww: 14.4, l8: 8, z: [5, 7, 10] },
    { nazwa: "ASX445-125B", dc: 125, dcx: 138, lf: 63, dcon: 40, cbdp: 32, dah: 21, dccb: 56, lccb: 22, dcsfms: 80, kww: 16.4, l8: 9, z: [6, 8, 12], pogl: ["dah", "lccb"] },
    { nazwa: "ASX445-160C", dc: 160, dcx: 173, lf: 63, dcon: 40, cbdp: 29, dah: 21, dccb: 56, lccb: 22, dcsfms: 100, kww: 16.4, l8: 9, z: [7, 10, 16], pogl: ["dah", "lccb"] },
  ],
  90: [
    { nazwa: "APX3000-032A05RA", dc: 32, dcx: 32, lf: 40, dcon: 16, cbdp: 18, dah: 9, dccb: 14, lccb: 10.22, dcsfms: 30, kww: 8.4, l8: 5.6, z: [5] },
    { nazwa: "APX3000-040A06RA", dc: 40, dcx: 40, lf: 40, dcon: 16, cbdp: 18, dah: 9, dccb: 14, lccb: 10.35, dcsfms: 34, kww: 8.4, l8: 5.6, z: [6] },
    { nazwa: "APX3000-050A07RA", dc: 50, dcx: 50, lf: 40, dcon: 22, cbdp: 20, dah: 11, dccb: 17, lccb: 12.35, dcsfms: 45, kww: 10.4, l8: 6.3, z: [7] },
    { nazwa: "APX3000-063A08RA", dc: 63, dcx: 63, lf: 40, dcon: 22, cbdp: 20, dah: 11, dccb: 17, lccb: 12.35, dcsfms: 55, kww: 10.4, l8: 6.3, z: [8] },
    { nazwa: "APX3000-080A09RA", dc: 80, dcx: 80, lf: 50, dcon: 27, cbdp: 23, dah: 13, dccb: 20, lccb: 16.35, dcsfms: 70, kww: 12.4, l8: 7, z: [9] },
    { nazwa: "APX3000-100A11RA", dc: 100, dcx: 100, lf: 63, dcon: 32, cbdp: 26, dah: 17, dccb: 26, lccb: 26.35, dcsfms: 80, kww: 14.4, l8: 8, z: [11] },
  ],
};

/** Oznaczenie z katalogu dla rozmiaru z tabeli, np. ASX445-063A05R. */
export const nazwaGlowicy = (d: number, z: number, kr: Kr) => { const w = GLOWICE[kr].find((x) => x.dc === d); return !w ? null : /\d[ABC]$/.test(w.nazwa) ? `${w.nazwa}${String(z).padStart(2, "0")}R` : w.nazwa; };

/** Najmniejsza podziałka po obwodzie [mm] w wykonaniu gęstym: ASX445 ok. 31 mm, APX3000 ok. 20 mm. */
const PODZIALKA: Record<Kr, number> = { 45: 31, 90: 20 };
/** Ile płytek o wymiarze katalogowym mieści się na średnicy. */
export const maksPlytek = (d: number, kr: Kr) => Math.max(2, Math.floor((Math.PI * d) / PODZIALKA[kr]));

/**
  Wymiary głowicy o dowolnej średnicy. Rozmiar z tabeli bez zmian; między rozmiarami mocowanie i wysokość najbliższego
  (producent też nie robi otworów pośrednich), a piasta i dcx liniowo. Poza tabelą najmniejszy albo największy rozmiar w skali.
*/
export function wymiaryGlowicy(d: number, kr: Kr): WymiaryGlowicy {
  const t = GLOWICE[kr], a = t[0], b = t[t.length - 1];
  if (d < a.dc || d > b.dc) {
    const w = d < a.dc ? a : b, s = d / w.dc, k = (v: number) => v * s;
    return { ...w, dc: d, dcx: k(w.dcx), lf: k(w.lf), dcon: k(w.dcon), cbdp: k(w.cbdp), dah: k(w.dah), dccb: k(w.dccb), lccb: k(w.lccb), dcsfms: k(w.dcsfms), kww: k(w.kww), l8: k(w.l8), z: d < a.dc ? [Math.min(w.z[0], maksPlytek(d, kr))] : w.z };
  }
  const i = Math.max(1, t.findIndex((w) => w.dc >= d)), p = t[i - 1], n = t[i], u = (d - p.dc) / (n.dc - p.dc), w = u < 0.5 ? p : n, lin = (x: number, y: number) => x + (y - x) * u;
  return { ...w, dc: d, dcx: d + lin(p.dcx - p.dc, n.dcx - n.dc), dcsfms: lin(p.dcsfms, n.dcsfms), dccb: Math.min(w.dccb, lin(p.dccb, n.dccb)) };
}

/** Typowa liczba płytek: podziałka normalna, ale co najmniej pięć, jeśli producent robi takie wykonanie (⌀50 z pięcioma). */
export function typowaLiczbaPlytek(d: number, kr: Kr) { const z = wymiaryGlowicy(d, kr).z; return Math.max(z[Math.floor(z.length / 2)], Math.min(5, z[z.length - 1])); }

/** Wielkość płytki względem katalogowej: pełna, dopóki się mieszczą; gęstsza podziałka i mniejsza średnica to mniejsze płytki. */
export const skalaPlytki = (d: number, z: number, kr: Kr) => Math.min(1, d / GLOWICE[kr][0].dc, (Math.PI * d) / z / (PODZIALKA[kr] * 0.98));

/** Największa średnica ostrzy (DCX): przy 45° krawędź pełnej płytki sięga 6,5 mm dalej niż DC z każdej strony. */
export const najwiekszaSrednica = (d: number, z: number, kr: Kr) => (kr === 90 ? d : d + 13 * skalaPlytki(d, z, kr));

/** Trzpień frezarski SK40, wykonanie krótkie: średnica kołnierza oporowego i odległość od czoła do kołnierza stożka [mm]. */
const TRZPIENIE: readonly { dcon: number; d2: number; a: number }[] = [
  { dcon: 16, d2: 36, a: 35 }, { dcon: 22, d2: 48, a: 35 }, { dcon: 27, d2: 48, a: 35 }, { dcon: 32, d2: 78, a: 50 }, { dcon: 40, d2: 87, a: 50 },
];
/** Śruba z łbem walcowym i gniazdem sześciokątnym (ISO 4762) pod otwór trzpienia: łeb ⌀ × wysokość, klucz [mm]. */
const SRUBY: Record<number, { leb: number; k: number; klucz: number }> = { 16: { leb: 13, k: 8, klucz: 6 }, 22: { leb: 16, k: 10, klucz: 8 }, 27: { leb: 18, k: 12, klucz: 10 }, 32: { leb: 24, k: 16, klucz: 14 }, 40: { leb: 30, k: 20, klucz: 17 } };
export function trzpienGlowicy(dcon: number) {
  const w = TRZPIENIE.find((x) => x.dcon === dcon);
  if (w) return { ...w, sruba: SRUBY[dcon] };
  const n = TRZPIENIE.reduce((p, x) => (Math.abs(x.dcon - dcon) < Math.abs(p.dcon - dcon) ? x : p)), s = dcon / n.dcon, q = SRUBY[n.dcon];
  return { dcon, d2: n.d2 * s, a: n.a, sruba: { leb: q.leb * s, k: q.k * s, klucz: q.klucz * s } };
}
