/*
  Nazwy do pasa „producenci, normy, uczelnie” na stronie głównej. Autor z nazwiska nie trafia na pas: jeśli przy nim stoi
  uczelnia, pokazuje się uczelnia (decyzja Łukasza 2026-12-16). Test: tests/strona-glowna.test.ts.
*/
const UCZELNIA = /(Politechnika [A-ZŁŚŻ][a-ząćęłńóśźż]+|AGH|Akademia Górniczo-Hutnicza|Purdue University|Michigan State University|King Saud University|Universität Stuttgart)/;
const IMIE = /^(Andreas|Andrzej|Antoni|Elżbieta|Fritz|Kazimierz|Krzysztof|Marta|Michał|Mieczysław|Paweł|Radosław|Scott|Shuping|Stanisław|Yusuf|Zbigniew) /;
/** Zapisy, które nie są nazwą wydawcy (tytuły, sygnatury, opisy kursów). */
const INNE = /Wikipedia|arXiv|^Plakat |^Norma branżowa|^Open Exam|\d{3}|, .*,/;
export function wydawca(autor: string): string | null {
  const u = UCZELNIA.exec(autor)?.[1];
  if (u) return u === "Akademia Górniczo-Hutnicza" ? "AGH" : u;
  if (/^[A-ZŁŚŻŹ]\. /.test(autor) || IMIE.test(autor) || INNE.test(autor)) return null;
  const a = autor.replace(/\s*\(.*\)$/, "");
  return a === "Siemens" ? "Siemens Sinumerik" : a.length > 34 ? null : a;
}
/** Od najczęściej cytowanych, bez powtórzeń. */
export function pasWydawcow(autorzy: string[]): string[] {
  const n = new Map<string, number>();
  for (const x of autorzy) { const a = wydawca(x); if (a) n.set(a, (n.get(a) ?? 0) + 1); }
  return [...n.entries()].sort((x, y) => y[1] - x[1] || x[0].localeCompare(y[0], "pl")).map(([a]) => a);
}
