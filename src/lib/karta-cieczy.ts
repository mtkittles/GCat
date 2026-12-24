/*
  Karta kontroli cieczy (raport 01–09, 07.L06B, moduł 5): zbiorniki, wpisy, ocena względem zakresów użytkownika, CSV w obie strony.
  Zakres stężenia i pH wpisuje użytkownik z karty produktu. Progi testu na bakterie i 2% oleju obcego: HSE, arkusz MW5.
  Zapis tylko w przeglądarce (klucz `gcat:karta-cieczy`), plik CSV służy też jako kopia.
*/
import { zOdczytu } from "./ciecz";

export type Cfu = "a" | "b" | "c";
export const CFU: Record<Cfu, { n: string; ocena: string; rada: string }> = {
  a: { n: "poniżej 10 000", ocena: "dobra kontrola", rada: "" },
  b: { n: "10 000 do 1 000 000", ocena: "do poprawy", rada: "Sprawdź stężenie, pH, olej obcy, temperaturę i obieg. O środkach chemicznych decyduje dostawca cieczy." },
  c: { n: "1 000 000 i więcej", ocena: "brak kontroli", rada: "Działaj od razu według procedury zakładu. HSE zaleca zwykle spuścić ciecz i wyczyścić układ." },
};
export interface Zbiornik { id: string; maszyna: string; produkt: string; V: number | null; wsp: number; cMin: number | null; cMax: number | null; phMin: number | null; phMax: number | null }
export interface Wpis {
  id: string; zb: string;
  /** RRRR-MM-DD */
  data: string;
  poziom: number | null; brix: number | null;
  /** współczynnik z dnia pomiaru: późniejsza zmiana w zbiorniku nie przelicza starych wyników */
  wsp: number; ph: number | null; temp: number | null; olej: number | null; cfu: Cfu | null;
  uwagi: string; dzialania: string;
}
export interface Karta { zbiorniki: Zbiornik[]; wpisy: Wpis[] }
export const PUSTA: Karta = { zbiorniki: [], wpisy: [] };
export const OLEJ_MAX = 2, CO_ILE_DNI = 7;

export const stezenie = (w: Pick<Wpis, "brix" | "wsp">) => (w.brix === null ? null : Math.round(zOdczytu(w.brix, w.wsp) * 100) / 100);
export type Stan = "ok" | "nisko" | "wysoko" | "bez";
/** `bez`: brak wyniku albo brak zakresu, więc nie ma czego oceniać. */
export const wZakresie = (v: number | null, min: number | null, max: number | null): Stan =>
  v === null || (min === null && max === null) ? "bez" : min !== null && v < min ? "nisko" : max !== null && v > max ? "wysoko" : "ok";
export function ocena(w: Wpis, z: Zbiornik) {
  const c = wZakresie(stezenie(w), z.cMin, z.cMax), ph = wZakresie(w.ph, z.phMin, z.phMax), olej: Stan = w.olej === null ? "bez" : w.olej < OLEJ_MAX ? "ok" : "wysoko", cfu: Stan = w.cfu === null ? "bez" : w.cfu === "a" ? "ok" : "wysoko";
  return { c, ph, olej, cfu, uwaga: [c, ph, olej, cfu].some((s) => s === "nisko" || s === "wysoko") };
}
export const poDacie = (a: Wpis, b: Wpis) => a.data.localeCompare(b.data);
export const wpisyZb = (k: Karta, zb: string) => k.wpisy.filter((w) => w.zb === zb).sort(poDacie);
export const dniOd = (data: string, dzis: string) => Math.round((Date.parse(dzis) - Date.parse(data)) / 864e5);

/* ───────────── sprawdzanie danych z pamięci przeglądarki i z pliku ───────────── */
/** Granice pól: te same w formularzu, w pamięci i w pliku. */
export const GRANICE = { poziom: [0, 100000], brix: [0, 100], wsp: [0, 20], ph: [0, 14], temp: [0, 100], olej: [0, 100], c: [0, 100], V: [0, 100000] } as const;
const licz = (v: unknown, g: keyof typeof GRANICE): number | null => (typeof v === "number" && Number.isFinite(v) && v >= GRANICE[g][0] && v <= GRANICE[g][1] ? v : null);
const wspOk = (v: unknown) => { const n = licz(v, "wsp"); return n ? n : null; };
const txt = (v: unknown, max: number) => (typeof v === "string" ? v.replace(/\s+/g, " ").trim().slice(0, max) : "");
export const TEKST = { nazwa: 80, opis: 400 } as const;
export const dataOk = (s: unknown): s is string => typeof s === "string" && /^\d{4}-\d{2}-\d{2}$/.test(s) && !Number.isNaN(Date.parse(s)) && new Date(s).toISOString().slice(0, 10) === s;
export function czyscKarte(v: unknown): Karta {
  const k = v as Partial<Karta> | null; if (!k || !Array.isArray(k.zbiorniki) || !Array.isArray(k.wpisy)) return PUSTA;
  const zbiorniki = k.zbiorniki.flatMap((z) => (z && typeof z.id === "string" && txt(z.maszyna, TEKST.nazwa) ? [{ id: z.id, maszyna: txt(z.maszyna, TEKST.nazwa), produkt: txt(z.produkt, TEKST.nazwa), V: licz(z.V, "V"), wsp: wspOk(z.wsp) ?? 1, cMin: licz(z.cMin, "c"), cMax: licz(z.cMax, "c"), phMin: licz(z.phMin, "ph"), phMax: licz(z.phMax, "ph") }] : []));
  const ids = new Set(zbiorniki.map((z) => z.id));
  return { zbiorniki, wpisy: k.wpisy.flatMap((w) => (w && typeof w.id === "string" && ids.has(w.zb) && dataOk(w.data) ? [{ id: w.id, zb: w.zb, data: w.data, poziom: licz(w.poziom, "poziom"), brix: licz(w.brix, "brix"), wsp: wspOk(w.wsp) ?? 1, ph: licz(w.ph, "ph"), temp: licz(w.temp, "temp"), olej: licz(w.olej, "olej"), cfu: w.cfu && w.cfu in CFU ? w.cfu : null, uwagi: txt(w.uwagi, TEKST.opis), dzialania: txt(w.dzialania, TEKST.opis) }] : [])) };
}

/* ───────────── CSV: średnik i przecinek dziesiętny jak w polskim Excelu ───────────── */
const KOL = ["Data", "Maszyna", "Produkt", "Pojemność [l]", "Stężenie od [%]", "Stężenie do [%]", "pH od", "pH do", "Poziom [l]", "Odczyt [°Bx]", "Współczynnik", "Stężenie [%]", "pH", "Temperatura [°C]", "Olej obcy [%]", "Bakterie [CFU/ml]", "Obserwacje", "Działania"] as const;
const n = (v: number | null) => (v === null ? "" : String(v).replace(".", ","));
/** Tekst zaczynający się od =, +, - albo @ arkusz uznałby za formułę: dostaje apostrof, który wczytanie zdejmuje. */
const kom = (s: string) => { const t = /^['=+\-@]/.test(s) ? `'${s}` : s; return /[;"\n\r]/.test(t) ? `"${t.replace(/"/g, '""')}"` : t; };
export function doCsv(k: Karta): string {
  const w = k.zbiorniki.flatMap((z) => wpisyZb(k, z.id).map((x) => [x.data, kom(z.maszyna), kom(z.produkt), n(z.V), n(z.cMin), n(z.cMax), n(z.phMin), n(z.phMax), n(x.poziom), n(x.brix), n(x.wsp), n(stezenie(x)), n(x.ph), n(x.temp), n(x.olej), x.cfu ? CFU[x.cfu].n : "", kom(x.uwagi), kom(x.dzialania)].join(";")));
  return "\ufeff" + [KOL.join(";"), ...w].join("\r\n") + "\r\n";
}
function wiersze(t: string, sep: string): string[][] {
  const o: string[][] = [[]]; let p = "", q = false;
  for (let i = 0; i < t.length; i++) { const z = t[i];
    if (q) { if (z !== '"') p += z; else if (t[i + 1] === '"') { p += z; i++; } else q = false; }
    else if (z === '"' && p === "") q = true;
    else if (z === sep) { o[o.length - 1].push(p); p = ""; }
    else if (z === "\n") { o[o.length - 1].push(p); p = ""; o.push([]); }
    else if (z !== "\r") p += z; }
  o[o.length - 1].push(p); return o.filter((w) => w.some((x) => x.trim()));
}
/** Excel potrafi zapisać datę jako 24.12.2026. */
const dataZ = (s: string) => { const m = s.trim().match(/^(\d{1,2})[.\-/](\d{1,2})[.\-/](\d{4})$/), d = m ? `${m[3]}-${m[2].padStart(2, "0")}-${m[1].padStart(2, "0")}` : s.trim(); return dataOk(d) ? d : null; };
export type Wczytanie = { ok: true; karta: Karta; dodane: number; powtorzone: number; bledne: number[] } | { ok: false; powod: string };
/** Dokłada wpisy z pliku do karty. Powtórzony wpis (ten sam zbiornik i te same dane) jest pomijany, wiersz z błędem wymieniony z numeru. */
export function zCsv(tekst: string, k: Karta, id: () => string): Wczytanie {
  const t = tekst.replace(/^\ufeff/, ""), glowa = t.split(/\r?\n/, 1)[0], sep = [";", "\t", ","].sort((a, b) => glowa.split(b).length - glowa.split(a).length)[0], [h = [], ...w] = wiersze(t, sep);
  const kol = KOL.map((x) => h.findIndex((y) => y.trim() === x));
  if (["Data", "Maszyna"].some((x) => kol[KOL.indexOf(x as (typeof KOL)[number])] < 0)) return { ok: false, powod: "To nie jest plik karty kontroli: brakuje kolumn Data i Maszyna." };
  const zbiorniki = [...k.zbiorniki], wpisy = [...k.wpisy], bledne: number[] = []; let dodane = 0, powtorzone = 0;
  const odcisk = (x: Wpis) => JSON.stringify([x.zb, x.data, x.poziom, x.brix, x.wsp, x.ph, x.temp, x.olej, x.cfu, x.uwagi, x.dzialania]), znane = new Set(wpisy.map(odcisk));
  w.forEach((r, i) => {
    const g = (x: (typeof KOL)[number]) => { const j = kol[KOL.indexOf(x)]; return j < 0 ? "" : (r[j] ?? "").trim(); }, s = (x: (typeof KOL)[number], max: number) => txt(g(x).replace(/^'(?=['=+\-@])/, ""), max);
    let zle = false;
    const l = (x: (typeof KOL)[number], gr: keyof typeof GRANICE) => { const v = g(x); if (!v) return null; const m = /^\d+([.,]\d+)?$/.test(v) ? licz(Number(v.replace(",", ".")), gr) : null; if (m === null) zle = true; return m; };
    const data = dataZ(g("Data")), maszyna = s("Maszyna", TEKST.nazwa), produkt = s("Produkt", TEKST.nazwa), b = g("Bakterie [CFU/ml]"), cfu = (Object.keys(CFU) as Cfu[]).find((c) => CFU[c].n === b) ?? null, wsp = l("Współczynnik", "wsp");
    const zb = { V: l("Pojemność [l]", "V"), cMin: l("Stężenie od [%]", "c"), cMax: l("Stężenie do [%]", "c"), phMin: l("pH od", "ph"), phMax: l("pH do", "ph") };
    const dane = { poziom: l("Poziom [l]", "poziom"), brix: l("Odczyt [°Bx]", "brix"), ph: l("pH", "ph"), temp: l("Temperatura [°C]", "temp"), olej: l("Olej obcy [%]", "olej") };
    if (!data || !maszyna || zle || wsp === 0 || (b && !cfu)) { bledne.push(i + 2); return; }
    let z = zbiorniki.find((x) => x.maszyna === maszyna && x.produkt === produkt);
    if (!z) { z = { id: id(), maszyna, produkt, wsp: wsp ?? 1, ...zb }; zbiorniki.push(z); }
    const x: Wpis = { id: id(), zb: z.id, data, ...dane, wsp: wsp ?? z.wsp, cfu, uwagi: s("Obserwacje", TEKST.opis), dzialania: s("Działania", TEKST.opis) }, o = odcisk(x);
    if (znane.has(o)) { powtorzone++; return; }
    znane.add(o); wpisy.push(x); dodane++;
  });
  return { ok: true, karta: { zbiorniki, wpisy }, dodane, powtorzone, bledne };
}

/* ───────────── przykład do obejrzenia ───────────── */
/** Osiem tygodni zmyślonych pomiarów: stężenie spada po dolewkach samą wodą, po korekcie wraca do zakresu. */
export function przyklad(dzis: string, id: () => string): Karta {
  const z: Zbiornik = { id: id(), maszyna: "Frezarka (przykład)", produkt: "Emulsja 1,5", V: 200, wsp: 1.5, cMin: 5, cMax: 7, phMin: 8.8, phMax: 9.4 };
  const D: [number, number, number, number, Cfu, string, string][] = [
    [190, 4.1, 9.2, 21, "a", "", ""], [172, 3.9, 9.2, 22, "a", "", "dolewka 20 l wody"], [178, 3.6, 9.1, 22, "a", "", "dolewka 15 l wody"], [170, 3.4, 9.0, 23, "a", "cienka warstwa oleju", "zebrany olej"],
    [160, 3.1, 8.8, 23, "b", "lekki zapach po weekendzie", "dolewka 40 l o stężeniu 8%"], [192, 3.7, 8.9, 22, "b", "", "wyczyszczony filtr"], [185, 3.9, 9.0, 22, "a", "", ""], [176, 4.0, 9.1, 22, "a", "", "dolewka 20 l o stężeniu 4%"]];
  const start = Date.parse(dzis) - 7 * 864e5 * (D.length - 1);
  return { zbiorniki: [z], wpisy: D.map(([poziom, brix, ph, temp, cfu, uwagi, dzialania], i) => ({ id: id(), zb: z.id, data: new Date(start + i * 7 * 864e5).toISOString().slice(0, 10), poziom, brix, wsp: 1.5, ph, temp, olej: i === 3 ? 2 : 1, cfu, uwagi, dzialania })) };
}
