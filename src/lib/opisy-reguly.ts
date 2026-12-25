/*
  Zapis i kontrola opisów rysunków (content/opisy/<id>.yaml). Bez importu danych, bo korzysta z tego też
  `npm run tresci`, który te dane dopiero tworzy. Podmiana w rysunkach: src/lib/opisy.ts.
*/

import dane from "./opisy-rejestr.json";
import { klucz, rowny, zbior, type Wpis } from "./opisy-zapis";

/** Rysunki z opisami do edycji: id → `k` klucz grafiki (components/edytor/grafiki.tsx), `t` tytuł z kodu. Plik generowany: `npm run opisy`. */
export const rejestr: Record<string, { k: string; t: string }> = dane;

/** Błędy całego pliku opisów (nazwa, znany rysunek, teksty). */
export function bledyOpisow(d: { id: string; teksty: Wpis[] }, plik: string): string[] {
  const out: string[] = [];
  if (d.id !== plik) out.push(`id „${d.id}” ≠ nazwa pliku „${plik}.yaml”`);
  if (!(d.id in rejestr)) out.push(`nie ma rysunku o id „${d.id}”`);
  const klucze = d.teksty.map((t) => klucz(t.bylo));
  klucze.forEach((k, i) => { if (klucze.indexOf(k) !== i) out.push(`tekst „${d.teksty[i].bylo}” jest w pliku dwa razy`); });
  for (const t of d.teksty) { const b = bladOpisu(t); if (b) out.push(`„${t.bylo}”: ${b}`); }
  return out;
}

/** Błąd w zmienionym tekście albo null. Te same reguły w edytorze, w API i przy budowaniu strony. */
export function bladOpisu({ bylo, jest }: Wpis): string | null {
  if (!rowny(jest)) return "Opis nie może być pusty. Usunięcie napisu zgłoś uwagą do rysunku.";
  if (jest.length > 1200) return "Opis jest za długi.";
  if (/[<>]/.test(jest) && !/[<>]/.test(bylo)) return "Znaki < i > są tu niedozwolone.";
  const l = zbior(bylo, /^\d/), c = zbior(bylo, /^\{/).sort(), kody = zbior(jest, /^[GM]/), brak = zbior(bylo, /^[GM]/).filter((x) => !kody.includes(x));
  if (l.join("|") !== zbior(jest, /^\d/).join("|")) return `Liczby zostają bez zmian i w tej samej kolejności: ${l.join("; ") || "tu nie ma liczb"}. Błędną liczbę zgłoś uwagą, bo wynika z kształtu.`;
  if (brak.length) return `Zostaw w tekście ${brak.join(", ")}: to oznaczenie z rysunku.`;
  if (c.join() !== zbior(jest, /^\{/).sort().join()) return `Zostaw znaczniki ${c.join(", ") || "(tu ich nie ma)"}: w tym miejscu stoi symbol albo odnośnik.`;
  if ((jest.match(/\*\*/g)?.length ?? 0) % 2 || (jest.match(/`/g)?.length ?? 0) % 2) return "Pogrubienie i kod muszą być zamknięte: **tekst**, `G01`.";
  return null;
}
