import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { LineCounter, parseDocument, YAMLParseError } from "yaml";
import type { z } from "zod";
import { compileContentMeta } from "./compile";
import { componentNames, diagramIds as liveDiagramIds } from "./names";
import { ContentError, MARKER_RE, type ContentIssue, type GcatMeta } from "./remark";
import { bledyOpisow } from "@/lib/opisy-reguly";
import { parseDoc, storeDoc, type RysFigure } from "@/lib/rys/model";
import { knownCodes, resolveKey, selfCodes, sourcesFrom, type TermSources } from "./resolve";
import { firstThumb, maModel3D, readingMinutes, type Thumb } from "./tech-meta";
import {
  artykulSchema, cwiczeniaSchema, LABS_ZAJETE, wpisLabsSchema, dzialySchema, hasloSchema, kodSchema, lekcjaSchema, opisySchema, programSchema, rysunekSchema, tagiSchema, zadanieSchema,
  type Artykul, type Cwiczenia, type Dzial, type Haslo, type Kod, type Lekcja, type OpisyPlik, type Program, type Tag, type WpisLabs, type Zadanie,
} from "./schema";

/*
  Loader treści z content/ — używany przez npm run tresci (walidacja + dane strony) i testy.
  Czyta pliki, waliduje schematem (zod), sprawdza slugi/kotwice = nazwy plików, odwołania między plikami
  i kompiluje MDX (markery [[…]], kotwice {#id}, <Diagram>). Zbiera wszystkie błędy i rzuca jeden
  ContentErrors z listą „plik:linia:kolumna — opis”.
*/

export interface LoadOptions {
  /** źródła kluczy markerów (domyślnie: karty i hasła wczytane z tego samego katalogu treści) */
  sources?: TermSources;
  diagramIds?: Set<string>;
  components?: string[];
  /** id lekcji z planu kursu (F1.2, T3.1…) do sprawdzenia `powiazane.lekcje` w Technologii; brak = bez kontroli */
  lessonIds?: Set<string>;
}

export interface KodEntry { file: string; data: Kod; self: string[]; body: string; meta: GcatMeta; fields: Record<string, string> }
export interface HasloEntry { file: string; data: Haslo }
export interface LekcjaEntry { file: string; tor: "frezowanie" | "toczenie"; data: Lekcja; body: string; cwiczenia: Cwiczenia }
export interface ProgramEntry { file: string; data: Program; body: string; nc: string | null }
export interface ZadanieEntry { file: string; data: Zadanie }
/** rysunek z rysownika: `data` w kształcie, którego używa strona (slug = nazwa pliku) */
export interface RysunekEntry { file: string; data: RysFigure }
/** artykuł Technologii: frontmatter, skompilowana treść, spis, miniatura (pierwszy rysunek) i czas czytania */
export interface ArtykulEntry { file: string; data: Artykul; /** treść MDX z pliku */ src: string; /** po kompilacji */ body: string; meta: GcatMeta; thumb: Thumb | null; model3d: boolean; minutes: number }
/** zmienione opisy rysunku z kodu */
export interface OpisyEntry { file: string; data: OpisyPlik }
export interface WpisLabsEntry { file: string; data: WpisLabs; src: string; body: string; meta: GcatMeta; thumb: Thumb | null; minutes: number }
export interface Content { kody: KodEntry[]; slownik: HasloEntry[]; lekcje: LekcjaEntry[]; programy: ProgramEntry[]; zadania: ZadanieEntry[]; rysunki: RysunekEntry[]; opisy: OpisyEntry[]; technologia: { dzialy: Dzial[]; artykuly: ArtykulEntry[]; tagi: Tag[] }; labs: WpisLabsEntry[] }

export { firstThumb, readingMinutes, type Thumb } from "./tech-meta";

export class ContentErrors extends Error {
  constructor(public errors: ContentError[]) {
    const n = errors.reduce((s, e) => s + e.issues.length, 0);
    super(`Błędy w treści (${n}):\n` + errors.map((e) => e.message).join("\n"));
    this.name = "ContentErrors";
  }
}

const TORY = ["frezowanie", "toczenie"] as const;
const IGNORED = new Set(["README.md", ".gitkeep"]);

/** Plik z frontmatterem `---`: YAML + treść. Frontmatter zastąpiony pustymi liniami, żeby numery linii treści = numery w pliku. */
export function splitFrontmatter(src: string): { yaml: string; body: string; yamlLine: number } | null {
  const m = src.match(/^---\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)/);
  if (!m) return null;
  const blank = "\n".repeat(m[0].split("\n").length - 1);
  return { yaml: m[1], body: blank + src.slice(m[0].length), yamlLine: 2 };
}

/** YAML → schemat. Błędy z numerem linii w pliku (yamlLine = linia, od której zaczyna się YAML). */
function parseYaml<S extends z.ZodType>(yaml: string, schema: S, yamlLine: number): { data?: z.infer<S>; issues: ContentIssue[] } {
  const lc = new LineCounter();
  const doc = parseDocument(yaml, { lineCounter: lc, prettyErrors: true, uniqueKeys: true });
  if (doc.errors.length) {
    return { issues: doc.errors.map((e: YAMLParseError) => ({ line: (e.linePos?.[0].line ?? 1) + yamlLine - 1, column: e.linePos?.[0].col, message: `błąd YAML: ${e.message.split("\n")[0]}` })) };
  }
  const r = schema.safeParse(doc.toJS());
  if (r.success) return { data: r.data, issues: [] };
  return {
    issues: r.error.issues.map((i) => {
      // pozycja: najgłębszy istniejący węzeł na ścieżce błędu
      let line: number | undefined;
      for (let k = i.path.length; k >= 0 && line === undefined; k--) {
        const node = doc.getIn(i.path.slice(0, k) as (string | number)[], true); // [] = korzeń dokumentu
        const range = (node as { range?: [number, number, number] } | undefined)?.range;
        if (range) line = lc.linePos(range[0]).line + yamlLine - 1;
      }
      const where = i.path.length ? `pole „${i.path.join(".")}”` : "plik";
      return { line, message: `${where}: ${i.message}` };
    }),
  };
}

const rel = (f: string) => path.relative(process.cwd(), f) || f;
const list = (dir: string) => (existsSync(dir) ? readdirSync(dir).filter((f) => !IGNORED.has(f)).sort() : []);

export async function loadContent(root = "content", o: LoadOptions = {}): Promise<Content> {
  const diagramIds = o.diagramIds ?? liveDiagramIds;
  const components = o.components ?? componentNames;
  const errors: ContentError[] = [];
  const fail = (file: string, issues: ContentIssue[]) => { if (issues.length) errors.push(new ContentError(rel(file), issues)); };
  let sources: TermSources = { gcodes: [], glossary: [] };
  const rysIds = new Set<string>();
  const publicFile = (src: string) => existsSync(path.join(process.cwd(), "public", src));
  const compileOpts = (file: string) => ({ file: rel(file), sources, components, diagramIds, rysIds, publicFile });
  const tryCompileMeta = async (file: string, src: string, extra: { autoCodes?: { known: Set<string>; self: string[] } } = {}) => {
    try { return await compileContentMeta(src, { ...compileOpts(file), ...extra }); } catch (e) {
      if (e instanceof ContentError) errors.push(e); else throw e;
      return { code: "", meta: { headings: [], diagrams: 0, text: "", programs: [] } };
    }
  };
  const tryCompile = async (file: string, src: string, extra: { autoCodes?: { known: Set<string>; self: string[] } } = {}) => (await tryCompileMeta(file, src, extra)).code;
  const readMdx = <S extends z.ZodType>(file: string, schema: S) => {
    const src = readFileSync(file, "utf8");
    const fm = splitFrontmatter(src);
    if (!fm) { fail(file, [{ line: 1, message: "brak frontmattera (plik musi zaczynać się od ---)" }]); return null; }
    const { data, issues } = parseYaml(fm.yaml, schema, fm.yamlLine);
    fail(file, issues);
    return data ? { data, body: fm.body } : null;
  };
  const readYaml = <S extends z.ZodType>(file: string, schema: S) => {
    const { data, issues } = parseYaml(readFileSync(file, "utf8"), schema, 1);
    fail(file, issues);
    return data ?? null;
  };
  /** Markery [[…]] w polach tekstowych YAML (nie przechodzą przez MDX) — ta sama kontrola kluczy. */
  const checkMarkers = (file: string, data: unknown) => {
    const issues: ContentIssue[] = [];
    const walk = (v: unknown, at: string) => {
      if (typeof v === "string") {
        for (const m of v.matchAll(MARKER_RE)) if (!resolveKey(m[1], sources)) issues.push({ message: `pole „${at}”: marker [[${m[0].slice(2, -2)}]] — klucz „${m[1]}” nie pasuje do żadnej karty ani hasła słownika` });
      } else if (Array.isArray(v)) v.forEach((x, i) => walk(x, at ? `${at}.${i}` : String(i)));
      else if (v && typeof v === "object") for (const [k, x] of Object.entries(v)) walk(x, at ? `${at}.${k}` : k);
    };
    walk(data, "");
    fail(file, issues);
  };
  const unexpected = (dir: string, f: string, want: string) => fail(path.join(dir, f), [{ message: `nieoczekiwany plik — w tym katalogu tylko ${want} (i README.md)` }]);

  const out: Content = { kody: [], slownik: [], lekcje: [], programy: [], zadania: [], rysunki: [], opisy: [], technologia: { dzialy: [], artykuly: [], tagi: [] }, labs: [] };

  // ── faza 0: rysunki z rysownika (karty i hasła odwołują się do nich po nazwie pliku)
  const rysDir = path.join(root, "rysunki");
  const rysRaw: { file: string; data: RysFigure }[] = [];
  for (const f of list(rysDir)) {
    if (!f.endsWith(".yaml")) { unexpected(rysDir, f, "<nazwa>.yaml"); continue; }
    const file = path.join(rysDir, f), s = f.slice(0, -5);
    const data = readYaml(file, rysunekSchema);
    if (!data) continue;
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(s)) fail(file, [{ message: `nazwa pliku „${f}”: małe litery, cyfry i pojedyncze myślniki` }]);
    const canon = storeDoc(parseDoc(data.rys));
    if (JSON.stringify(canon) !== JSON.stringify(data.rys)) fail(file, [{ message: "pole „rys”: zapis inny niż z rysownika (nieznany element, wartość spoza zakresu albo inna kolejność pól) — otwórz rysunek w panelu i zapisz" }]);
    rysIds.add(s);
    rysRaw.push({ file, data: { slug: s, title: data.title, code: data.code, caption: data.caption, legend: data.legend, h: canon.h, k: canon.k, items: canon.items, ...(canon.layers ? { layers: canon.layers } : {}) } });
  }

  // ── opisy rysunków z kodu zmienione w edytorze
  const opisyDir = path.join(root, "opisy");
  for (const f of list(opisyDir)) {
    if (!f.endsWith(".yaml")) { unexpected(opisyDir, f, "<id rysunku>.yaml"); continue; }
    const file = path.join(opisyDir, f), data = readYaml(file, opisySchema);
    if (!data) continue;
    const bledy = bledyOpisow(data, f.slice(0, -5));
    if (bledy.length) fail(file, bledy.map((message) => ({ message })));
    out.opisy.push({ file: rel(file), data });
  }

  // ── faza 1: frontmatter kart i hasła słownika (z nich powstają źródła markerów [[…]])
  const kodyDir = path.join(root, "kody");
  const kodyRaw: { file: string; data: Kod; body: string }[] = [];
  for (const f of list(kodyDir)) {
    if (!f.endsWith(".mdx")) { unexpected(kodyDir, f, "<slug>.mdx"); continue; }
    const file = path.join(kodyDir, f);
    const r = readMdx(file, kodSchema);
    if (!r) continue;
    if (r.data.slug !== f.slice(0, -4)) fail(file, [{ message: `slug „${r.data.slug}” ≠ nazwa pliku „${f}”` }]);
    kodyRaw.push({ file, data: r.data, body: r.body });
  }
  kodyRaw.sort((x, y) => x.data.order - y.data.order);

  const slownikDir = path.join(root, "slownik");
  for (const f of list(slownikDir)) {
    if (!f.endsWith(".yaml")) { unexpected(slownikDir, f, "<kotwica>.yaml"); continue; }
    const file = path.join(slownikDir, f);
    const data = readYaml(file, hasloSchema);
    if (!data) continue;
    if (data.anchor !== f.slice(0, -5)) fail(file, [{ message: `anchor „${data.anchor}” ≠ nazwa pliku „${f}”` }]);
    if (data.diagram !== "" && !diagramIds.has(data.diagram)) fail(file, [{ message: `diagram „${data.diagram}” — nie ma takiego rysunku w diagrams.tsx` }]);
    if (data.rysunek !== "" && !rysIds.has(data.rysunek)) fail(file, [{ message: `rysunek „${data.rysunek}” — nie ma pliku content/rysunki/${data.rysunek}.yaml` }]);
    out.slownik.push({ file: rel(file), data });
  }
  out.slownik.sort((x, y) => x.data.order - y.data.order);

  sources = o.sources ?? sourcesFrom(kodyRaw.map((k) => k.data), out.slownik.map((h) => h.data));
  const known = knownCodes(sources);
  for (const h of out.slownik) checkMarkers(h.file, h.data);
  for (const r of rysRaw) { checkMarkers(r.file, { caption: r.data.caption }); out.rysunki.push({ file: rel(r.file), data: r.data }); }

  // ── faza 2: treść kart (MDX) i pola z auto-linkami gołych kodów G/M jak CodeText
  for (const { file, data, body: src } of kodyRaw) {
    const self = selfCodes(data.code);
    const { code: body, meta } = await tryCompileMeta(file, src);
    const fields: Record<string, string> = {};
    const fieldTexts: [string, string][] = [
      ["short", data.short], ["desc", data.desc], ["sinumerik", data.sinumerik],
      ...data.params.map((p, i): [string, string] => [`params.${i}`, p.desc]),
      ...data.pitfalls.map((p, i): [string, string] => [`pitfalls.${i}`, p]),
    ];
    for (const [k, v] of fieldTexts) fields[k] = await tryCompile(`${file} (pole ${k})`, v, { autoCodes: { known, self } });
    out.kody.push({ file: rel(file), data, self, body, meta, fields });
  }

  // ── lekcje: nauka/<tor>/<slug>/{index.mdx, cwiczenia.yaml}
  const naukaDir = path.join(root, "nauka");
  for (const tor of list(naukaDir)) {
    const torDir = path.join(naukaDir, tor);
    if (!(TORY as readonly string[]).includes(tor) || !statSync(torDir).isDirectory()) { unexpected(naukaDir, tor, `katalogi ${TORY.join(", ")}`); continue; }
    for (const dir of list(torDir)) {
      const lDir = path.join(torDir, dir);
      if (!statSync(lDir).isDirectory()) { unexpected(torDir, dir, "katalogi lekcji <slug>/"); continue; }
      for (const f of list(lDir)) if (f !== "index.mdx" && f !== "cwiczenia.yaml") unexpected(lDir, f, "index.mdx i cwiczenia.yaml");
      const index = path.join(lDir, "index.mdx"), cw = path.join(lDir, "cwiczenia.yaml");
      if (!existsSync(index)) { fail(lDir, [{ message: "brak index.mdx" }]); continue; }
      if (!existsSync(cw)) { fail(lDir, [{ message: "brak cwiczenia.yaml" }]); continue; }
      const r = readMdx(index, lekcjaSchema);
      const c = readYaml(cw, cwiczeniaSchema);
      if (!r || !c) continue;
      if (r.data.slug !== dir) fail(index, [{ message: `slug „${r.data.slug}” ≠ nazwa katalogu „${dir}”` }]);
      if (!r.data.id.startsWith(tor === "frezowanie" ? "F" : "T")) fail(index, [{ message: `id „${r.data.id}” nie pasuje do toru „${tor}” (F… frezowanie, T… toczenie)` }]);
      const figs = [...r.data.pitfalls.map((p) => p.fig), c.worked.fig, ...c.quiz.map((q) => ("fig" in q ? q.fig : undefined))];
      for (const fig of figs) if (fig && !diagramIds.has(fig)) fail(index, [{ message: `fig „${fig}” — nie ma takiego rysunku w diagrams.tsx` }]);
      checkMarkers(index, r.data);
      checkMarkers(cw, c);
      const body = await tryCompile(index, r.body);
      out.lekcje.push({ file: rel(index), tor: tor as LekcjaEntry["tor"], data: r.data, body, cwiczenia: c });
    }
  }

  // ── programy: <slug>.mdx + <slug>.nc
  const progDir = path.join(root, "programy");
  for (const f of list(progDir)) {
    if (f.endsWith(".nc")) { if (!existsSync(path.join(progDir, f.slice(0, -3) + ".mdx"))) fail(path.join(progDir, f), [{ message: "plik .nc bez pliku .mdx o tej samej nazwie" }]); continue; }
    if (!f.endsWith(".mdx")) { unexpected(progDir, f, "<slug>.mdx i <slug>.nc"); continue; }
    const file = path.join(progDir, f);
    const r = readMdx(file, programSchema);
    if (!r) continue;
    const s = f.slice(0, -4);
    if (r.data.slug !== s) fail(file, [{ message: `slug „${r.data.slug}” ≠ nazwa pliku „${f}”` }]);
    let nc: string | null = null;
    if (r.data.src) {
      if (r.data.src !== `./${s}.nc`) fail(file, [{ message: `src „${r.data.src}” — oczekiwano „./${s}.nc”` }]);
      const ncFile = path.join(progDir, r.data.src);
      if (existsSync(ncFile)) nc = readFileSync(ncFile, "utf8"); else fail(file, [{ message: `brak pliku ${r.data.src}` }]);
    }
    for (const op of r.data.ops) if (!r.data.tools[String(op.t)]) fail(file, [{ message: `ops: narzędzie T${op.t} nie ma wpisu w tools` }]);
    checkMarkers(file, r.data);
    const body = await tryCompile(file, r.body);
    out.programy.push({ file: rel(file), data: r.data, body, nc });
  }

  // ── zadania
  const zadDir = path.join(root, "zadania");
  for (const f of list(zadDir)) {
    if (!f.endsWith(".yaml")) { unexpected(zadDir, f, "<slug>.yaml"); continue; }
    const file = path.join(zadDir, f);
    const data = readYaml(file, zadanieSchema);
    if (!data) continue;
    if (data.slug !== f.slice(0, -5)) fail(file, [{ message: `slug „${data.slug}” ≠ nazwa pliku „${f}”` }]);
    checkMarkers(file, data);
    out.zadania.push({ file: rel(file), data });
  }

  // ── Technologia: dzialy.yaml + <dział>/<slug>.mdx
  const techDir = path.join(root, "technologia");
  if (existsSync(techDir)) {
    const dzFile = path.join(techDir, "dzialy.yaml");
    const dzialy = existsSync(dzFile) ? readYaml(dzFile, dzialySchema) : (fail(dzFile, [{ message: "brak pliku dzialy.yaml" }]), null);
    if (dzialy) {
      out.technologia.dzialy = [...dzialy].sort((a, b) => a.order - b.order);
      const seen = new Set<string>();
      for (const d of dzialy) { if (seen.has(d.slug)) fail(dzFile, [{ message: `dział „${d.slug}” powtarza się` }]); seen.add(d.slug); }
    }
    const dzSlugs = new Set((dzialy ?? []).map((d) => d.slug));
    const tagFile = path.join(techDir, "tagi.yaml");
    const tagi = existsSync(tagFile) ? readYaml(tagFile, tagiSchema) : null;
    if (tagi) {
      out.technologia.tagi = tagi;
      const seenT = new Set<string>();
      for (const t of tagi) { if (seenT.has(t.slug)) fail(tagFile, [{ message: `tag „${t.slug}” powtarza się` }]); seenT.add(t.slug); }
    }
    for (const dir of list(techDir)) {
      if (dir === "dzialy.yaml" || dir === "tagi.yaml") continue;
      const dDir = path.join(techDir, dir);
      if (!statSync(dDir).isDirectory()) { unexpected(techDir, dir, "dzialy.yaml i katalogi działów"); continue; }
      if (!dzSlugs.has(dir)) { fail(dDir, [{ message: `katalog „${dir}” — nie ma takiego działu w dzialy.yaml` }]); continue; }
      for (const f of list(dDir)) {
        if (!f.endsWith(".mdx")) { unexpected(dDir, f, "<slug>.mdx"); continue; }
        const file = path.join(dDir, f);
        const r = readMdx(file, artykulSchema);
        if (!r) continue;
        if (r.data.slug !== f.slice(0, -4)) fail(file, [{ message: `slug „${r.data.slug}” ≠ nazwa pliku „${f}”` }]);
        if (r.data.miniatura && !diagramIds.has(r.data.miniatura)) fail(file, [{ message: `miniatura „${r.data.miniatura}” — nie ma takiego rysunku w diagrams.tsx` }]);
        if (r.data.dzial !== dir) fail(file, [{ message: `dzial „${r.data.dzial}” ≠ katalog „${dir}”` }]);
        checkMarkers(file, r.data);
        const { code: body, meta } = await tryCompileMeta(file, r.body);
        out.technologia.artykuly.push({ file: rel(file), data: r.data, src: r.body, body, meta, thumb: firstThumb(r.body), model3d: maModel3D(r.body), minutes: readingMinutes(meta.text) });
      }
    }
    out.technologia.artykuly.sort((x, y) => x.data.dzial.localeCompare(y.data.dzial) || x.data.order - y.data.order);
  }

  // ── Labs (laboratorium): <slug>.mdx — wpisy; doświadczenia interaktywne są stronami w kodzie (src/lib/labs.ts)
  const labsDir = path.join(root, "labs");
  if (existsSync(labsDir)) {
    for (const f of list(labsDir)) {
      if (!f.endsWith(".mdx")) { unexpected(labsDir, f, "<slug>.mdx"); continue; }
      const file = path.join(labsDir, f);
      const r = readMdx(file, wpisLabsSchema);
      if (!r) continue;
      if (r.data.slug !== f.slice(0, -4)) fail(file, [{ message: `slug „${r.data.slug}” ≠ nazwa pliku „${f}”` }]);
      if ((LABS_ZAJETE as readonly string[]).includes(r.data.slug)) fail(file, [{ message: `slug „${r.data.slug}” zajęty przez stronę /labs/${r.data.slug}` }]);
      checkMarkers(file, r.data);
      const { code: body, meta } = await tryCompileMeta(file, r.body);
      out.labs.push({ file: rel(file), data: r.data, src: r.body, body, meta, thumb: firstThumb(r.body), minutes: readingMinutes(meta.text) });
    }
    out.labs.sort((x, y) => y.data.data.localeCompare(x.data.data) || x.data.slug.localeCompare(y.data.slug));
  }

  // ── odwołania między plikami
  const dup = <T,>(items: T[], key: (t: T) => string, file: (t: T) => string, what: string) => {
    const seen = new Map<string, string>();
    for (const t of items) { const k = key(t); if (seen.has(k)) fail(file(t), [{ message: `${what} „${k}” powtarza się (także w ${seen.get(k)})` }]); else seen.set(k, file(t)); }
  };
  const kodSlugs = new Set([...sources.gcodes.map((g) => g.slug), ...out.kody.map((k) => k.data.slug)]);
  dup(out.kody, (k) => k.data.slug, (k) => k.file, "slug karty");
  dup(out.kody, (k) => String(k.data.order), (k) => k.file, "order karty");
  dup(out.slownik, (h) => String(h.data.order), (h) => h.file, "order hasła");
  dup(out.slownik, (h) => h.data.term.toLowerCase(), (h) => h.file, "hasło");
  dup(out.lekcje, (l) => l.data.slug, (l) => l.file, "slug lekcji");
  dup(out.lekcje, (l) => l.data.id, (l) => l.file, "id lekcji");
  dup(out.programy.flatMap((p) => [p.data.slug, ...p.data.redirectsFrom].map((s) => ({ s, file: p.file }))), (x) => x.s, (x) => x.file, "adres programu");
  for (const k of out.kody) for (const r of k.data.related) if (!kodSlugs.has(r)) fail(k.file, [{ message: `related: nie ma karty „${r}”` }]);
  for (const h of out.slownik) for (const r of h.data.see) if (!kodSlugs.has(r)) fail(h.file, [{ message: `see: nie ma karty „${r}”` }]);
  for (const l of out.lekcje) for (const r of l.data.codes) if (!kodSlugs.has(r)) fail(l.file, [{ message: `codes: nie ma karty „${r}”` }]);
  // Technologia: powiązania z kartami, hasłami, lekcjami i innymi artykułami
  const arts = out.technologia.artykuly;
  dup(arts, (a) => `${a.data.dzial}/${a.data.slug}`, (a) => a.file, "artykuł");
  dup(arts, (a) => `${a.data.dzial}#${a.data.order}`, (a) => a.file, "order artykułu w dziale");
  const artKeys = new Set(arts.map((a) => `${a.data.dzial}/${a.data.slug}`));
  for (const d of out.technologia.dzialy) for (const r of [...d.wejscia.flatMap((w) => [w.artykul, w.potem]), ...d.sciezki.flatMap((s) => s.kroki.map((k) => k.artykul)), ...(d.skrot ? [d.skrot.artykul] : []), ...(d.dalej ? [d.dalej.artykul] : [])])
    if (!artKeys.has(r)) fail(path.join(techDir, "dzialy.yaml"), [{ message: `dział „${d.slug}”: nie ma artykułu „${r}”` }]);
  for (const d of out.technologia.dzialy) {
    const w = d.grupy.flatMap((g) => g.artykuly);
    const bad = [
      ...w.filter((r) => !artKeys.has(r) || !r.startsWith(`${d.slug}/`)).map((r) => `dział „${d.slug}”, grupy: artykuł „${r}” nie należy do działu`),
      ...w.filter((r, i) => w.indexOf(r) !== i).map((r) => `dział „${d.slug}”, grupy: „${r}” w dwóch grupach`),
    ];
    if (bad.length) fail(path.join(techDir, "dzialy.yaml"), bad.map((message) => ({ message })));
  }
  const anchors = new Set(out.slownik.map((h) => h.data.anchor));
  const checkPowiazane = (a: { file: string; data: { powiazane: Artykul["powiazane"] } }, self: string) => {
    const p = a.data.powiazane;
    const bad = [
      ...p.kody.filter((k) => !kodSlugs.has(k)).map((k) => `powiazane.kody: nie ma karty „${k}”`),
      ...p.hasla.filter((h) => !anchors.has(h)).map((h) => `powiazane.hasla: nie ma hasła „${h}”`),
      ...p.artykuly.filter((x) => !artKeys.has(x) || x === self).map((x) => (x === self ? "powiazane.artykuly: artykuł wskazuje sam siebie" : `powiazane.artykuly: nie ma artykułu „${x}”`)),
      ...(o.lessonIds ? p.lekcje.filter((l) => !o.lessonIds!.has(l)).map((l) => `powiazane.lekcje: nie ma gotowej lekcji „${l}”`) : []),
    ];
    if (bad.length) fail(a.file, bad.map((message) => ({ message })));
  };
  for (const a of arts) checkPowiazane(a, `${a.data.dzial}/${a.data.slug}`);
  // Technologia: tagi z tagi.yaml, hasła tagów w słowniku
  const tagSlugs = new Set(out.technologia.tagi.map((t) => t.slug));
  for (const a of arts) {
    const bad = a.data.tagi.filter((t) => !tagSlugs.has(t)).map((t) => `tagi: nie ma tagu „${t}” w technologia/tagi.yaml`);
    if (new Set(a.data.tagi).size !== a.data.tagi.length) bad.push("tagi: tag powtarza się");
    // hasła i artykuły z „Powiązanych” zastąpiły tagi i dymki [[hasło|symbol]] w tekście (audyt 2026-12-08)
    if (a.data.powiazane.hasla.length || a.data.powiazane.artykuly.length) bad.push("powiazane.hasla / powiazane.artykuly: w Technologii zastąpione tagami (pole tagi) i dymkami [[hasło|symbol]] w tekście");
    if (bad.length) fail(a.file, bad.map((message) => ({ message })));
  }
  for (const t of out.technologia.tagi) if (t.haslo && !anchors.has(t.haslo)) fail(path.join(root, "technologia", "tagi.yaml"), [{ message: `tag „${t.slug}”: nie ma hasła „${t.haslo}”` }]);
  dup(out.labs, (w) => w.data.slug, (w) => w.file, "wpis Labs");
  for (const w of out.labs) checkPowiazane(w, `labs/${w.data.slug}`);

  if (errors.length) throw new ContentErrors(errors);
  return out;
}
