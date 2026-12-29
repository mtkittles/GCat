/* Audyt programów osadzonych w treści: każdy przez parser + walidator (Fanuc).
   Błędy parsera/walidatora kończą się kodem 1 (poza starterami, które z założenia są niekompletne).
   Uruchom: npm run audit:programy */
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { parseProgram } from "@/lib/parser";
import { validate } from "@/lib/parser/validate";
import { checkExercise } from "@/lib/checker";
import { runTaskChecks } from "@/lib/taskCheck";
import { gcodes } from "@/lib/gcodes";
import { exercises } from "@/lib/content";
import { flat, type Track } from "@/lib/course";
import { flatBlocks } from "@/lib/article";
import { mdxPrograms } from "@/lib/mdx/programs";
import { PROGRAMS } from "@/content/programy";
import { exerciseTools, simTools } from "@/lib/programLibrary";
import { kontrola } from "./lib/kontrola-kolizji";
import type { Stock, Tool } from "@/components/simulator/setup";
import { simGaps } from "@/lib/simGaps";
import { programyKart } from "./lib/programy-kart";
import { profil, textLine } from "./lib/profil-kursu";

type Mode = "mill" | "lathe";
type Item = { where: string; src: string; mode: Mode; starter?: boolean; dialect?: "fanuc" | "sinumerik"; stock?: Partial<Stock>; tools?: Record<number, Tool> };
const items: Item[] = [];
const add = (where: string, src: string | undefined, mode: Mode = "mill", starter = false) => { if (src) items.push({ where, src, mode, starter }); };

for (const g of gcodes) if (g.simulate !== false) items.push({ where: `kody/${g.slug}`, src: g.example, mode: g.exampleMode ?? (g.turning && !g.milling ? "lathe" : "mill"), dialect: g.exampleDialect });
for (const e of exercises) { add(`zadania/${e.slug} starter`, e.starter, e.mode, true); items.push({ where: `zadania/${e.slug} wzorzec`, src: e.reference, mode: e.mode, stock: e.stock, tools: exerciseTools(e.tools) }); }
for (const f of readdirSync("content/kody").filter((x) => x.endsWith(".mdx")).sort()) mdxPrograms(readFileSync(`content/kody/${f}`, "utf8")).forEach((p, i) => add(`artykuł ${f.slice(0, -4)} program ${i}`, p.src, p.mode));
for (const t of ["frezowanie", "toczenie"] as Track[]) for (const l of flat(t)) {
  const d = l.doc; if (!d) continue; const mode: Mode = t === "frezowanie" ? "mill" : "lathe";
  add(`${d.id} przykład przewijany`, d.worked.story?.program, mode);
  flatBlocks(d.theory).forEach((b, i) => { if (b.t === "sim" || b.t === "demo") add(`${d.id} teoria blok ${i}`, b.src, b.mode ?? mode); });
  d.practice.forEach((p, i) => {
    if (p.kind === "task") { add(`${d.id} zadanie ${i} starter`, p.starter, p.mode ?? mode, true); add(`${d.id} zadanie ${i} rozwiązanie`, p.solution, p.mode ?? mode); }
    if (p.kind === "state") add(`${d.id} stan ${i}`, p.program, mode);
  });
}
for (const p of PROGRAMS) items.push({ where: `programy/${p.slug}`, src: p.src, mode: p.mode, dialect: p.dialect, stock: p.stock, tools: simTools(p) });
// Technologia (V3.0): programy z <Sim>/<Demo> w artykułach content/technologia/<dział>/<slug>.mdx
const techProgs = existsSync("content/technologia") ? readdirSync("content/technologia").filter((d) => statSync(`content/technologia/${d}`).isDirectory())
  .flatMap((d) => readdirSync(`content/technologia/${d}`).filter((f) => f.endsWith(".mdx")).sort()
    .flatMap((f) => mdxPrograms(readFileSync(`content/technologia/${d}/${f}`, "utf8")).map((p, i) => ({ where: `technologia/${d}/${f.slice(0, -4)} program ${i}`, ...p })))) : [];
for (const p of techProgs) add(p.where, p.src, p.mode);
// Labs: programy z <Sim>/<Demo> we wpisach content/labs/<slug>.mdx
if (existsSync("content/labs")) for (const f of readdirSync("content/labs").filter((x) => x.endsWith(".mdx")).sort())
  mdxPrograms(readFileSync(`content/labs/${f}`, "utf8")).forEach((p, i) => add(`labs/${f.slice(0, -4)} program ${i}`, p.src, p.mode));
const home = readFileSync("src/content/homeDemo.ts", "utf8").match(/const HOME_DEMO = `([\s\S]*?)`;/);
if (home) add("strona główna DEMO", home[1], "mill");

let errors = 0, warned = 0, warnTotal = 0;
for (const it of items) {
  const prog = parseProgram(it.src, { diameterX: it.mode === "lathe" });
  // kolizje jak w symulatorze: na bieżącym materiale, z oprawką i długością ostrza (przykłady do poprawiania mają prawo je mieć)
  const issues = [...validate(prog, it.dialect ?? "fanuc"), ...(it.starter ? [] : kontrola(prog, it))];
  const errs = [...prog.lines.flatMap((l) => l.errors.map((e) => `L${l.index + 1}: ${e}`)), ...issues.filter((i) => i.level === "error").map((i) => `L${i.line + 1}: ${i.msg}`)];
  const warns = issues.filter((i) => i.level === "warn");
  if (errs.length && !it.starter) { errors++; console.log(`✗ ${it.where}`); [...new Set(errs)].forEach((e) => console.log("   " + e)); }
  else if (warns.length) { warned++; warnTotal += warns.length; console.log(`~ ${it.where}`); warns.forEach((w) => console.log(`   L${w.line + 1}: ${w.msg}`)); }
}

// Rozwiązania wzorcowe muszą przechodzić własne sprawdzenie.
for (const e of exercises) {
  const r = checkExercise(e.reference, { mode: e.mode, reference: e.reference, tolerance: e.tolerance, requireCodes: e.requireCodes, forbidCodes: e.forbidCodes, maxCutLength: e.maxCutLength });
  if (!r.passed) { errors++; console.log(`✗ zadania/${e.slug}: wzorzec nie przechodzi — ${r.checks.filter((c) => !c.ok).map((c) => c.label).join("; ")}`); }
}
for (const t of ["frezowanie", "toczenie"] as Track[]) for (const l of flat(t)) l.doc?.practice.forEach((p, i) => {
  if (p.kind !== "task") return;
  const r = runTaskChecks(p.solution, p.checks, p.mode ?? (t === "frezowanie" ? "mill" : "lathe"));
  if (!r.passed) { errors++; console.log(`✗ ${l.id} zadanie ${i}: rozwiązanie nie przechodzi — ${r.checks.filter((c) => !c.ok).map((c) => c.label).join("; ")}`); }
});

// Profil zapisu w kartach kodów (paczka U, audyt Kody G i M §3.2 i zał. A): nagłówek F1.5/T1.3, G43 przed S M03,
// dojazd XY osobno od Z, kropka, komentarz w nawiasach, linia z komentarzem ≤ 42 znaki, łącznik zamiast minusa.
let profile = 0;
const kart = programyKart();
for (const p of kart) {
  const r = profil({ src: p.src, mode: p.mode, dialect: p.dialect, kind: p.full ? "program" : "fragment" });
  if (r.length) { profile++; console.log(`✗ profil ${p.where}`); r.forEach((x) => console.log("   " + x)); }
}
// Zadania (paczka UB2): wzorzec w pełnym profilu; starter sprawdzany tylko pod kątem zapisu
// (kropka, komentarz, długość linii, łącznik) — brakujące bloki ma dopisać uczący się.
const FORMAT = /kropki|znaków|minus|komentarz/;
for (const e of exercises) {
  for (const [what, src, full] of [["wzorzec", e.reference, true], ["starter", e.starter, false]] as const) {
    const r = profil({ src, mode: e.mode, kind: "program" }).filter((x) => full || FORMAT.test(x));
    if (r.length) { profile++; console.log(`✗ profil zadania/${e.slug} ${what}`); r.forEach((x) => console.log("   " + x)); }
  }
}
// Technologia: pełne programy w tym samym profilu zapisu co karty
for (const p of techProgs) {
  const r = profil({ src: p.src, mode: p.mode, kind: "program" });
  if (r.length) { profile++; console.log(`✗ profil ${p.where}`); r.forEach((x) => console.log("   " + x)); }
}
// Przykład bez podglądu, który symulator odtworzyłby w całości i bez ostrzeżeń, powinien mieć podgląd.
for (const p of kart.filter((x) => x.kind === "example" && !x.simulate && x.full)) {
  const g = simGaps(p.src, p.mode);
  const prog = parseProgram(p.src, { diameterX: p.mode === "lathe" });
  if (g.motion && !g.missing.length && !g.partial.length && !validate(prog, p.dialect).length) { profile++; console.log(`✗ profil ${p.where}: simulate: false, a symulator odtwarza program bez ostrzeżeń — włącz podgląd`); }
}
// Kod w notkach rysunków: łącznik, nie minus typograficzny.
for (const f of ["src/components/figs.tsx", "src/components/figs2.tsx", ...readdirSync("src/components/lesson").filter((x) => /^figs.*\.tsx$/.test(x)).map((x) => `src/components/lesson/${x}`)]) {
  for (const m of readFileSync(f, "utf8").matchAll(/<Code[^>]*>([^<]*)<\/Code>/g)) if (/\b[A-Z]−\d/.test(m[1]) && !textLine(m[1])) { profile++; console.log(`✗ rysunek ${f}: „${m[1]}” — minus typograficzny w kodzie`); }
}
errors += profile;

console.log(`\n${items.length} programów · błędy: ${errors} · programy z ostrzeżeniami: ${warned} (${warnTotal} ostrzeżeń) · profil kart: ${kart.length} bloków, uwagi: ${profile}`);
process.exit(errors ? 1 : 0);
