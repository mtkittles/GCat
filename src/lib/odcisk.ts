/*
  Odcisk tego, co redakcja sprawdza w artykule: liczby, wzory, programy i źródła (audyt, paczka 7b, decyzja Łukasza 2026-12-29).
  Zapisany razem z datą sprawdzenia: poprawka języka go nie zmienia, zmiana liczby, wzoru, programu albo źródła przywraca artykuł
  do sprawdzenia. Kolejność zdań się nie liczy, kolejność bloków programu tak. Rysunki i kalkulatory z kodu strony są poza odciskiem,
  bo nie ma ich w pliku artykułu. Bez dysku i bez Reacta: liczy go skrypt treści i przycisk w przeglądarce.
*/

/** cyrb53: krótki skrót tekstu, do wykrywania zmian (nie do zabezpieczeń). */
function skrot(t: string): string {
  let a = 0xdeadbeef, b = 0x41c6ce57;
  for (let i = 0; i < t.length; i++) { const c = t.charCodeAt(i); a = Math.imul(a ^ c, 2654435761); b = Math.imul(b ^ c, 1597334677); }
  a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909);
  b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909);
  return (4294967296 * (2097151 & b) + (a >>> 0)).toString(36).padStart(11, "0");
}

export interface TrescSprawdzana { liczby: string[]; wzory: string[]; programy: string[]; zrodla: string[] }

export function trescSprawdzana(body: string, sources: readonly { id: string; loc?: string }[]): TrescSprawdzana {
  const programy: string[] = [], wzory: string[] = [];
  const reszta = body
    // bloki programów: treść bez wcięcia i pustych linii
    .replace(/^( *)(`{3,})[^\n]*\n([\s\S]*?)\n\1\2 *$/gm, (_, _w, _p, src: string) => { programy.push(src.split("\n").map((l) => l.trim().replace(/\s+/g, " ")).filter(Boolean).join("\n")); return " "; })
    // wzory: f i oblicz w blokach, \( … \) w zdaniu; opis i legenda zostają zwykłym tekstem
    .replace(/\s(?:f|oblicz)="([^"]*)"/g, (_, f: string) => { wzory.push(f.replace(/\s+/g, "")); return " "; })
    .replace(/\\{1,2}\(([\s\S]+?)\\{1,2}\)/g, (_, f: string) => { wzory.push(f.replace(/\s+/g, "")); return " "; })
    // adresy, kotwice, identyfikatory i numery punktów listy to nie treść
    .replace(/\s(?:id|href|src|grupa|zakladka|className)="[^"]*"/g, " ")
    .replace(/\]\([^)]*\)/g, "] ").replace(/\\?\{#[^}]*\}/g, " ")
    .replace(/\[\[([^\]|]+)\|/g, " ")
    .replace(/^\s*\d+[.)]\s/gm, " ");
  const liczby = (reszta.match(/\d+(?:[.,]\d+)?/g) ?? []).map((x) => x.replace(",", "."));
  return { liczby: liczby.sort(), wzory: wzory.sort(), programy, zrodla: sources.map((s) => `${s.id}|${(s.loc ?? "").replace(/\s+/g, " ").trim()}`).sort() };
}

export function odcisk(body: string, sources: readonly { id: string; loc?: string }[]): string {
  const t = trescSprawdzana(body, sources);
  return skrot([t.liczby, t.wzory, t.programy, t.zrodla].map((x) => x.join("\u0001")).join("\u0002"));
}

export interface Sprawdzenie { /** odcisk obecnej treści: przycisk porównuje go z plikiem w repozytorium */ dane: string; stan: "szkic" | "sprawdzony"; /** data sprawdzenia, które nadal obowiązuje */ sprawdzono?: string; /** data sprawdzenia, po którym zmieniły się liczby, wzory, programy albo źródła */ zmienionyPo?: string }
export function stanSprawdzenia(d: { sprawdzono?: string; odcisk?: string; sources: readonly { id: string; loc?: string }[] }, body: string): Sprawdzenie {
  const dane = odcisk(body, d.sources);
  if (!d.sprawdzono || !d.odcisk) return { dane, stan: "szkic" };
  return d.odcisk === dane ? { dane, stan: "sprawdzony", sprawdzono: d.sprawdzono } : { dane, stan: "szkic", zmienionyPo: d.sprawdzono };
}

/** Pola frontmattera po sprawdzeniu; `cofnijSprawdzenie` usuwa oba. */
export const poSprawdzeniu = <T extends Record<string, unknown>>(data: T, body: string, dzien: string) =>
  ({ ...data, sprawdzono: dzien, odcisk: odcisk(body, (data.sources ?? []) as { id: string; loc?: string }[]) });
export function cofnijSprawdzenie<T extends Record<string, unknown>>(data: T): Omit<T, "sprawdzono" | "odcisk"> {
  const { sprawdzono: _s, odcisk: _o, ...reszta } = data; void _s; void _o;
  return reszta;
}
/** Dzień według zegara w Polsce, RRRR-MM-DD. */
export const dzis = (d = new Date()) => new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Warsaw" }).format(d);
/** 2026-12-30 → 30.12.2026 */
export const dataKrotka = (iso: string) => iso.split("-").reverse().map((x, i) => (i < 2 ? String(+x).padStart(i ? 2 : 1, "0") : x)).join(".");
