/*
  npm run audit:wzory — gdzie zastosować wzory z 2026-12-07 (raport, bez błędów):
   • <Table uklad="liczby"> — tabela liczb zostaje tabelą na telefonie (przewijanie w bok, stała 1. kolumna).
     Kandydat: ≥ 4 kolumny i ≥ 60% komórek poza 1. kolumną to liczby (z jednostką lub bez).
   • <Sim widok="3d"> / <Demo widok="3d"> — pokaz w 3D z materiałem przezroczystym.
     Kandydat: program z cyklami wiercenia/gwintowania (G73, G74, G76, G81–G89) i bez ruchów G02/G03 — z góry otwór to punkt.
  Zakres: content/kody, content/technologia, content/labs.
*/
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { mdxPrograms } from "@/lib/mdx/programs";

const files = (dir: string): string[] => !existsSync(dir) ? [] : readdirSync(dir).flatMap((f) => {
  const p = path.join(dir, f);
  return statSync(p).isDirectory() ? files(p) : f.endsWith(".mdx") ? [p] : [];
});
const LICZBA = /^[-+−]?\d+(?:[,.]\d+)?\s*(?:%|mm|°|µm|m\/min|obr\/min|mm\/min|mm\/obr)?$/;
const tabele: string[] = [], symulacje: string[] = [];
for (const f of ["content/kody", "content/technologia", "content/labs"].flatMap(files)) {
  const src = readFileSync(f, "utf8");
  const key = f.replace(/^content\//, "").replace(/\.mdx$/, "");
  // tabele GFM: blok wierszy zaczynających się od „|”; atrybut uklad w <Table …> tuż nad nim
  const lines = src.split("\n");
  for (let i = 0; i < lines.length; i++) {
    if (!/^\s*\|/.test(lines[i]) || (i > 0 && /^\s*\|/.test(lines[i - 1]))) continue;
    const rows: string[][] = [];
    for (let j = i; j < lines.length && /^\s*\|/.test(lines[j]); j++) rows.push(lines[j].trim().replace(/^\||\|$/g, "").split(/(?<!\\)\|/).map((c) => c.trim().replace(/\\/g, "")));
    const body = rows.slice(2), cols = rows[0]?.length ?? 0;
    const cells = body.flatMap((r) => r.slice(1));
    const num = cells.filter((c) => LICZBA.test(c.replace(/\*\*/g, ""))).length;
    const opened = lines.slice(Math.max(0, i - 3), i).find((l) => l.includes("<Table")) ?? "";
    if (cols >= 4 && cells.length && num / cells.length >= 0.6 && !opened.includes('uklad="liczby"')) tabele.push(`${key}:${i + 1} — ${cols} kolumn, ${Math.round((100 * num) / cells.length)}% liczb`);
  }
  // pokazy symulatora
  const tags = [...src.matchAll(/<(Sim|Demo)\b([^>]*)>/g)];
  mdxPrograms(src).forEach((p, k) => {
    const attrs = tags[k]?.[2] ?? "";
    if (p.mode === "lathe" || attrs.includes('widok="3d"')) return;
    if (/\bG(7[346]|8[1-9])\b/.test(p.src) && !/\bG0?[23]\b/.test(p.src)) symulacje.push(`${key} — program ${k + 1}`);
  });
}
console.log(`Tabele liczb do <Table uklad="liczby">: ${tabele.length}`);
tabele.forEach((t) => console.log("  • " + t));
console.log(`\nPokazy wiercenia/gwintowania do widok="3d": ${symulacje.length}`);
symulacje.forEach((t) => console.log("  • " + t));
