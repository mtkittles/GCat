/* Zapis opisów rysunków: porównywanie tekstów i liczby z rysunku. Osobno od reguł, bo trafia do każdej strony z rysunkiem, a spis rysunków nie. */
export interface Wpis { bylo: string; jest: string }

/** `{1}` (część nieedytowana), kod G albo M (słowo, nie wymiar) i liczba */
const ZNAK = /\{\d+\}|\b[GM]\d+(?:\.\d+)?\b|\d+(?:[.,]\d+)*/g;
const liczba = (m: string) => /^\d/.test(m);
export const zbior = (t: string, re: RegExp) => (t.match(ZNAK) ?? []).filter((m) => re.test(m));
/** odstępy (też twarde) jako jeden zwykły, bez brzegów */
export const rowny = (t: string) => t.replace(/\s+/g, " ").trim();
/** Tekst bez liczb: po nim opis z pliku trafia na swoje miejsce. */
export const klucz = (t: string) => rowny(t.replace(ZNAK, (m) => (liczba(m) ? "#" : m)));
/** Tekst z liczbami wziętymi po kolei z innego (z tego, co stoi na rysunku). */
export const zLiczbami = (t: string, skad: string) => { const l = zbior(skad, /^\d/); let i = 0; return t.replace(ZNAK, (m) => (liczba(m) ? (l[i++] ?? m) : m)); };
