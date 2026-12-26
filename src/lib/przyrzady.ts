/*
  Przyrządy pomiarowe (audyt, paczka 5a, 2026-12-26): skale suwmiarki i mikrometru oraz wymiary do rysunków w mm.
  Odczyt liczymy w całkowitych krokach działki, żeby 0,1 + 0,2 nie psuło porównań. Rysuje: components/fig-przyrzady.tsx.
*/

/* ── suwmiarka ── */
export type DzialkaS = 0.05 | 0.02;
/** Noniusz: n działek na długości dl mm. 0,05: 20 działek na 39 mm (noniusz długi), 0,02: 50 działek na 49 mm. `cyfra`: co ile kresek stoi cyfra 0…10. */
export const NONIUSZ: Record<DzialkaS, { n: number; dl: number; cyfra: number }> = {
  0.05: { n: 20, dl: 39, cyfra: 2 },
  0.02: { n: 50, dl: 49, cyfra: 5 },
};
/** Rozstaw kresek noniusza [mm]. */
export const rozstawNoniusza = (d: DzialkaS) => NONIUSZ[d].dl / NONIUSZ[d].n;

/** Suwmiarka 0–150 z noniuszem: wymiary z karty serii 530 (L, a, b, c, d) i wymiary przyjęte do rysunku (kształt głowicy i suwaka). */
export const SUWMIARKA = {
  zrodla: ["mitutoyo-530"],
  L: 229, zakres: 150, szczeka: 40, gora: 21, wewn: 17, prowadnica: 16,
  glowica: 13, zero: 10, suwak: 66, dol: 10, rygiel: 4,   // przyjęte: szerokość głowicy, odstęp zera podziałki od szczęk, długość suwaka, wysokość płytki noniusza, listwa u góry suwaka
} as const;

/** Błąd graniczny E (pomiar zewnętrzny) i S (szczęki wewnętrzne, głębokość) w mm, zakres 0–150, seria 530. */
export const BLAD_SUW: Record<DzialkaS, { E: number; S: number }> = { 0.05: { E: 0.05, S: 0.07 }, 0.02: { E: 0.03, S: 0.05 } };

/** Najbliższa wartość, którą da się odczytać z działką d. */
export const doDzialki = (v: number, d: number) => Number((Math.round(v / d) * d).toFixed(3));

/** Odczyt suwmiarki: pełne milimetry, numer zgodnej kreski noniusza i suma. */
export function odczytSuw(v: number, d: DzialkaS) {
  const k = Math.round(v / d), naMm = Math.round(1 / d), mm = Math.floor(k / naMm), kreska = k - mm * naMm;
  return { mm, kreska, ulamek: Number((kreska * d).toFixed(3)), suma: Number((k * d).toFixed(3)) };
}
/** Położenie kreski i noniusza na podziałce prowadnicy [mm]. */
export const kreskaNoniusza = (v: number, d: DzialkaS, i: number) => v + i * rozstawNoniusza(d);

/** Błąd od przechyłu suwaka: przechył p [mm] na długości prowadzenia b [mm], przedmiot w odległości s od prowadnicy (f = S · sin α). */
export const bladAbbego = (s: number, p: number, b: number) => s * Math.sin(Math.atan(p / b));

/** Średnica pokazana w małym otworze: szczęki o łącznej grubości h stykają się z otworem na cięciwie. */
export const srednicaSzczekami = (D: number, h: number) => Math.sqrt(D * D - h * h);

/* ── mikrometr ── */
export type DzialkaM = 0.01 | 0.001;
export const SKOK = 0.5, DZIALEK = 50;
/** Mikrometr 0–25: wymiary z karty serii 102 (otwarcie, głębokość kabłąka, ⌀ wrzeciona i bębna, długości) i przyjęte do rysunku. */
export const MIKROMETR = {
  zrodla: ["mitutoyo-102", "mitutoyo-102-701"],
  zakres: 25, wrzeciono: 6.35, beben: 18, glebokosc: 26, kowadelko: 2.8, otwarcie: 30.3, ucho: 14.5, luz: 3, dlBebna: 47, dlSprzegla: 17,
  tuleja: 15, sprzeglo: 11, faza: 5, kablak: 11,   // przyjęte: średnica tulei i sprzęgła, długość fazy bębna, szerokość kabłąka
} as const;
export const BLAD_MIK = { E: 0.002, nacisk: [5, 10] as const };

/** Odczyt mikrometru: pełne milimetry, odsłonięta połówka, działki bębna i tysięczne z noniusza. */
export function odczytMik(v: number, d: DzialkaM) {
  const t = Math.round(v / d) * (d === 0.01 ? 10 : 1);            // w tysięcznych
  const mm = Math.floor(t / 1000), reszta = t - mm * 1000, pol = reszta >= 500, beb = reszta - (pol ? 500 : 0);
  return { mm, pol, beben: Math.floor(beb / 10), tys: beb % 10, suma: t / 1000 };
}
/** Położenie bębna w działkach (0…50) przy odczycie v; część ułamkowa to tysięczne. */
export const obrotBebna = (v: number) => { const t = Math.round(v * 1000); return (t % 500) / 10; };
/** Kreska m bębna widziana z przodu: kąt od linii wskaźnikowej w działkach, dodatni w górę (−25…25). */
export const katKreski = (m: number, v: number) => { const r = m - obrotBebna(v); return r > 25 ? r - 50 : r < -25 ? r + 50 : r; };
/** Kreska k noniusza na tulei: 10 działek noniusza na 9 działkach bębna. */
export const kreskaTulei = (k: number) => k * 0.9;

/** Zbliżenie stalowej kulki między płaskimi powierzchniami [µm]: P w N, D w mm (E = 205 GPa). */
export const ugniecenieKulki = (P: number, D: number) => 0.82 * Math.cbrt((P * P) / D);

/* ── dobór: błąd graniczny przyrządu a tolerancja ── */
/** Najmniejsza tolerancja, przy której błąd graniczny przyrządu mieści się w T/k. */
export const najmniejszaTolerancja = (E: number, k: 10 | 5) => Number((E * k).toFixed(3));

/* ── ćwiczenie odczytu ── */
export type Pomylka = "ok" | "sasiad" | "polowka" | "milimetr" | "inne" | "puste";
/** Ocena wpisanego odczytu: zgodny, o działkę obok, zgubiona połówka, zły milimetr. */
export function ocenOdczyt(txt: string, v: number, d: number): Pomylka {
  const t = txt.trim().replace(/\s|mm/g, "").replace(",", ".");
  if (!/^\d+(\.\d+)?$/.test(t)) return "puste";
  const r = Math.round((Number(t) - v) * 1000) / 1000, a = Math.abs(r);
  if (a < 0.0005) return "ok";
  if (Math.abs(a - d) < 0.0005) return "sasiad";
  if (Math.abs(a - 0.5) < 0.0005) return "polowka";
  if (Math.abs(a - Math.round(a)) < 0.0005) return "milimetr";
  return "inne";
}
/** Losowy odczyt w przedziale, różny od poprzedniego. `los` w testach zastępuje Math.random. */
export function losujOdczyt(od: number, do_: number, d: number, poprz: number, los: () => number = Math.random): number {
  for (let i = 0; i < 20; i++) { const v = doDzialki(od + los() * (do_ - od), d); if (v !== poprz && odlegleOdMm(v)) return v; }
  return doDzialki(od + d * 7, d);
}
const odlegleOdMm = (v: number) => Math.abs(v - Math.round(v)) > 0.0005;
