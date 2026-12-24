/* Dopisuje obecne kotwice artykułów do tests/fixtures/kotwice-technologia.json (npm run kotwice, po paczce z nowym artykułem albo sekcją).
   Nic nie usuwa: tests/dawne-kotwice.test.ts pilnuje, żeby raz opublikowany odnośnik do sekcji nadal działał. */
import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const PLIK = "tests/fixtures/kotwice-technologia.json";
const w: Record<string, string[]> = JSON.parse(readFileSync(PLIK, "utf8"));
let nowe = 0;
const BAZA = "content/technologia";
const pliki = readdirSync(BAZA, { withFileTypes: true }).filter((d) => d.isDirectory()).flatMap((d) => readdirSync(`${BAZA}/${d.name}`).filter((f) => f.endsWith(".mdx")).map((f) => `${d.name}/${f.slice(0, -4)}`));
for (const k of pliki) {
  const s = new Set(w[k] ?? []), ile = s.size;
  for (const m of readFileSync(`${BAZA}/${k}.mdx`, "utf8").matchAll(/^#{2,4} .*?\\?\{#([^}]+)\}\s*$/gm)) s.add(m[1]);
  nowe += s.size - ile; w[k] = [...s].sort();
}
const linie = Object.keys(w).sort().map((k) => `  ${JSON.stringify(k)}: [${w[k].map((x) => JSON.stringify(x)).join(", ")}]`);
writeFileSync(PLIK, `{\n${linie.join(",\n")}\n}\n`);
console.log(`${PLIK}: ${linie.length} artykułów, nowych kotwic ${nowe}`);
