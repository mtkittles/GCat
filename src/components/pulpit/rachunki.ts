import { odchylkaPozycji } from "@/lib/gdt";

/* Rachunki widżetów „Policz od razu” na stronie głównej. Test: tests/strona-glowna.test.ts. */
/** Liczba z pola tekstowego: przecinek albo kropka; pusta albo błędna = null. */
export function liczba(s: string): number | null {
  const t = s.trim().replace(/[−–]/g, "-").replace(",", ".");
  if (!/^-?(\d+\.?\d*|\.\d+)$/.test(t)) return null;
  return Number(t);
}
/** Obroty [obr/min] i posuw [mm/min] z vc [m/min], średnicy [mm], posuwu na ostrze [mm] i liczby ostrzy. */
export function obrotyPosuw(vc: number | null, d: number | null, fz: number | null, z: number | null) {
  if (!vc || !d || vc < 0 || d < 0) return null;
  const n = (1000 * vc) / (Math.PI * d);
  return { n, vf: fz && z && fz > 0 && z > 0 ? n * fz * z : null };
}
/** Odchyłka pozycji osi otworu i ocena względem tolerancji ⌀. */
export function pozycja(dx: number | null, dy: number | null, tol: number | null) {
  if (dx === null || dy === null) return null;
  const p = odchylkaPozycji(dx, dy);
  return { p, ok: tol !== null && tol > 0 ? p <= tol + 1e-9 : null };
}
export interface KodMini { code: string; name: string; short: string; slug: string; /** fragment programu z karty: blok z kodem i sąsiednie */ zapis: string[] }
/** Do trzech bloków z przykładu karty: blok z kodem (najpierw pierwszym z nazwy karty), przed nim i po nim, bez komentarzy. Gdy przykład go nie ma, zapis ogólny z karty. */
export function zapisKodu(code: string, przyklad: string, zapis = ""): string[] {
  const linie = (t: string) => t.split("\n").map((x) => x.replace(/\s*(\(.*\)|;.*)$/, "").trim()).filter(Boolean), l = linie(przyklad);
  for (const c of code.split(/\s+/).filter((x) => /^[A-Z]+\d|^[A-Z]{3,}$/.test(x))) {
    const re = new RegExp(`(^|\\s)${c.replace(/^([GM])0/, "$10?").replace(/\./g, "\\.")}(?![\\d.])`), i = l.findIndex((x) => re.test(x));
    if (i >= 0) return l.slice(Math.max(0, i - 1), i + 2);
  }
  return linie(zapis).slice(0, 3);
}
const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/ł/g, "l").trim();
/** „g2”, „G02”, „g 02” → G02; słowa szukane w nazwie i opisie. Zgodny kod wystarcza; bez niego kody o tym początku, a dla słów najpierw nazwa, potem opis. */
export function szukajKodu<K extends Omit<KodMini, "zapis">>(k: K[], q: string, n = 4): K[] {
  const t = norm(q); if (!t) return [];
  const m = /^([gm])\s*0*(\d+)$/.exec(t);
  // „G54–G59” to także G55…G58
  const kody = (c: string) => [...c.toLowerCase().matchAll(/([gm])\s*0*(\d+)(?:–[gm]0*(\d+))?/g)].flatMap((x) => Array.from({ length: x[3] ? Number(x[3]) - Number(x[2]) + 1 : 1 }, (_, i) => x[1] + (Number(x[2]) + i)));
  if (m) { const w = m[1] + m[2], a = k.filter((x) => kody(x.code).includes(w)); return (a.length ? a : k.filter((x) => kody(x.code).some((c) => c.startsWith(w)))).slice(0, n); }
  const wNazwie = k.filter((x) => norm(x.name).includes(t) || norm(x.code).includes(t));
  return [...wNazwie, ...k.filter((x) => !wNazwie.includes(x) && norm(x.short).includes(t))].slice(0, n);
}
