import { createHash } from "node:crypto";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { createElement as h, Fragment } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { flat } from "@/lib/course";
import { diagrams } from "@/components/diagrams";
import CodeText from "@/components/CodeText";
import { rich } from "@/components/Rich";
import { gcodes } from "@/lib/gcodes";
import { compileContent, renderContent } from "@/lib/mdx/compile";
import { componentNames, diagramIds, mdxComponents } from "@/lib/mdx/components";
import { ContentErrors, loadContent } from "@/lib/mdx/loader";
import { MARKER_RE } from "@/lib/mdx/remark";
import { liveSources } from "@/lib/mdx/live";
import { knownCodes, resolveKey, selfCodes } from "@/lib/mdx/resolve";

/*
  Silnik MDX: fixture → loader → plugin remark → render; zgodność pluginu z rich() i CodeText; komunikaty błędów.
  Fixture leży w tests/fixtures/tresci i nie jest czytany przez żadną stronę. Karty i słownik: tests/kody.test.ts.
*/

const FIX = "tests/fixtures/tresci";
const CARD = `${FIX}/kody/g17-g19.mdx`;
/** id z useId() (aria-controls) zależy od kolejności renderu — pomijany w porównaniach; łamanie wierszy (lib/lamanie.ts) sprawdza osobny test */
const N = (s: string) => s.replace(/ aria-controls="[^"]*"/g, "").replace(/\u00a0/g, " ").replace(/\u2060/g, "");
const html = async (code: string, components = {}) => N(renderToStaticMarkup(await renderContent(code, { ...mdxComponents, ...components })));
// kontrola plików <Obraz> jak w loaderze (npm run tresci); kompilacja w edytorze działa bez dysku
const publicFile = (src: string) => existsSync(path.join(process.cwd(), "public", src));
const opts = { file: "test.mdx", components: componentNames, diagramIds, sources: liveSources, publicFile };
const md = (src: string, extra: Partial<Parameters<typeof compileContent>[1]> = {}) => compileContent(src, { ...opts, ...extra });
const hashDir = (dir: string): string => {
  const hsh = createHash("sha1");
  const walk = (d: string) => { for (const f of readdirSync(d, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) { const p = path.join(d, f.name); if (f.isDirectory()) walk(p); else hsh.update(p).update(readFileSync(p)); } };
  walk(dir);
  return hsh.digest("hex");
};

describe("loader: fixture content/", () => {
  it("czyta wszystkie typy plików, slugi i kotwice = nazwy plików, pliki bez zmian", async () => {
    const before = hashDir(FIX);
    const c = await loadContent(FIX, { sources: liveSources });
    expect(hashDir(FIX)).toBe(before);

    expect(c.kody.map((k) => k.data.slug)).toEqual(["g17-g19"]);
    expect(c.kody[0].data).toMatchObject({ name: "Wybór płaszczyzny", star: false, related: ["g02", "g40-g42"], syntax: { fanuc: "G17 | G18 | G19" } });
    expect(c.kody[0].self).toEqual(["G17", "G18", "G19"]);
    expect(c.slownik.map((s) => s.data.anchor)).toEqual(["frezowanie-współbieżne"]);
    expect(c.lekcje.map((l) => [l.tor, l.data.id, l.data.slug])).toEqual([["frezowanie", "F9.1", "f9-1-test-lekcji"]]);
    expect(c.lekcje[0].cwiczenia.quiz[0]).toMatchObject({ kind: "gap", template: "G{0} — płaszczyzna XY" });
    expect(c.programy[0].data).toMatchObject({ slug: "plytka-testowa", dialect: "fanuc", redirectsFrom: ["stary-adres-testowy"] });
    expect(c.programy[0].nc).toContain("G02 X20 Y0 R10");
    expect(c.zadania.map((z) => z.data.slug)).toEqual(["plaszczyzna-testowa"]);
  });

  it("marker [[…]] zostaje dosłownie w pliku", () => {
    const src = readFileSync(CARD, "utf8");
    for (const m of ["[[G17]]", "[[G18]]", "[[G19]]", "[[funkcja modalna|modalna]]", "[[G02|G02/G03]]", "[[kompensacja promienia]]"]) expect(src).toContain(m);
    expect(src).not.toContain("<Term");
  });

  it("render karty: Term (karta, potem słownik), jawne kotwice, <Diagram>, tabela, `kod`", async () => {
    const c = await loadContent(FIX, { sources: liveSources });
    const out = await html(c.kody[0].body);
    // kotwice jawne, bez {#…} w tekście
    expect([...out.matchAll(/<h2 id="([^"]+)">([^<]*)<\/h2>/g)].map((m) => [m[1], m[2]])).toEqual([["trzy-plaszczyzny", "Trzy płaszczyzny"], ["fanuc-i-sinumerik", "Fanuc i Sinumerik"]]);
    expect(out).not.toContain("{#");
    // markery → Term (ten sam HTML co rich() dla tych samych markerów)
    for (const [k, label] of [["G17", "G17"], ["funkcja modalna", "modalna"], ["G02", "G02/G03"], ["kompensacja promienia", "kompensacja promienia"]]) {
      expect(out).toContain(N(renderToStaticMarkup(h(Fragment, null, rich(`[[${k}|${label}]]`)))));
    }
    expect(out).not.toMatch(/\[\[|\]\]/);
    // marker w komórce tabeli z | nie dzieli komórki
    expect(out).toMatch(/<td data-label="Uwagi">łuki z <span class="term-wrap">.*?G02\/G03<\/span><\/span> i I, J<\/td>/);
    // 3 kolumny z krótkimi wartościami → para wartości pod etykietą wiersza (Z a)
    expect(out).toContain('<figure class="grid gap-1"><div class="overflow-x-auto"><table class="code-table tbl-pair"><thead><tr><th>Płaszczyzna</th>');
    // <Diagram> = ten sam rysunek co blok `diagram` w Article.tsx
    expect(out).toContain(renderToStaticMarkup(h("div", null, diagrams["g17-g19"]())));
    expect(out).toContain('<code class="inline-code">G17</code>');
    expect(out).toContain('<strong><code class="inline-code">G17</code></strong>');
  });

  it("pola karty: auto-linki gołych kodów G/M (G02, G41 → Term; G17 bieżącej karty — tylko wyróżniony)", async () => {
    const c = await loadContent(FIX, { sources: liveSources });
    const out = await html(c.kody[0].fields.desc);
    expect(out).toContain('<code class="inline-code is-link is-g02">G02</code>'); // słowo ruchu dostaje kolor (lib/motionClass)
    expect(out).toContain('<code class="inline-code is-link">G41</code>');
    expect(out).toContain('<code class="inline-code">G17</code>');
    expect(out).not.toContain('is-link">G17');
  });
});

describe("zgodność z dzisiejszym renderem (1:1)", () => {
  it("akapity lekcji (rich() w TS, przed migracją lekcji): MDX == rich()", async () => {
    const ps = (["frezowanie", "toczenie"] as const).flatMap((t) => flat(t)).flatMap((l) => l.doc?.theory ?? [])
      .filter((b): b is { t: "p"; x: string } => b.t === "p").map((b) => b.x)
      // wzór w zdaniu \(…\) (standard treści) — w MDX klamry LaTeX to wyrażenia JSX; przy migracji lekcji idzie do <Wzor>
      .filter((x) => !x.includes("\\("));
    expect(ps.length).toBeGreaterThan(100);
    const diff: string[] = [];
    for (const x of ps) if ((await html(await md(x))) !== N(renderToStaticMarkup(h("p", null, rich(x))))) diff.push(x);
    expect(diff).toEqual([]);
  });

  it("pola wszystkich 56 kart: MDX z auto-linkami == CodeText", async () => {
    const known = knownCodes(liveSources);
    expect(gcodes.length).toBe(56);
    let n = 0;
    for (const g of gcodes) {
      const self = selfCodes(g.code);
      const fields = [g.short, ...g.desc.split(/\n\n+/), g.sinumerik, ...g.params.map((p) => p.desc), ...g.pitfalls];
      for (const t of fields) {
        const want = N(renderToStaticMarkup(h("p", null, h(CodeText, { text: t, self }))));
        expect(await html(await md(t, { autoCodes: { known, self } })), `${g.slug}: ${t}`).toBe(want);
        n++;
      }
    }
    expect(n).toBeGreaterThan(200);
  });

  it("wszystkie markery w treści rozwiązują się (karta albo słownik z content/)", () => {
    // treść w użyciu: content/kody, content/slownik, lekcje i programy w TS (do kroków 5–6), zadania
    const ts = [...readdirSync("src/content", { recursive: true, withFileTypes: true })]
      .filter((f) => f.isFile() && f.name.endsWith(".ts") && !f.name.startsWith("articles")).map((f) => path.join(f.parentPath, f.name));
    const mdx = ["content/kody", "content/slownik"].flatMap((d) => readdirSync(d).filter((f) => /\.(mdx|yaml)$/.test(f)).map((f) => `${d}/${f}`));
    const keys = new Set<string>();
    // w plikach MDX edytor zapisuje markery z ucieczką: \[\[G17]] — znaczenie to samo
    const tekst = (f: string) => readFileSync(f, "utf8").replace(/\\([[\]|])/g, "$1");
    for (const f of [...ts, ...mdx, "content/exercises.json"]) for (const m of tekst(f).matchAll(MARKER_RE)) if (m[0] !== "[[...]]" && !/^["\d-]/.test(m[1])) keys.add(m[1]); // pomija tablice JSON odpowiedzi [["26"]]
    const missing = [...keys].filter((k) => !resolveKey(k, liveSources));
    expect(keys.size).toBeGreaterThanOrEqual(60);
    expect(missing).toEqual([]);
  });

  it("postać z backslashami (edytor może ucieczkować nawiasy) działa tak samo", async () => {
    expect(await html(await md("Patrz \\[\\[G17\\]\\] i \\[\\[funkcja modalna|modalne\\]\\]."))).toBe(await html(await md("Patrz [[G17]] i [[funkcja modalna|modalne]].")));
  });
});

describe("błędy: czytelny komunikat z nazwą pliku", () => {
  const tmp = () => mkdtempSync(path.join(tmpdir(), "gcat-tresci-"));
  const put = (root: string, rel: string, s: string) => { mkdirSync(path.dirname(path.join(root, rel)), { recursive: true }); writeFileSync(path.join(root, rel), s); };
  const card = readFileSync(CARD, "utf8");
  const errs = async (root: string) => { try { await loadContent(root, { sources: liveSources }); } catch (e) { expect(e).toBeInstanceOf(ContentErrors); return (e as Error).message; } throw new Error("oczekiwano błędu"); };

  it("nierozpoznany marker, nagłówek bez kotwicy, zły <Diagram>, nieznany komponent, wyrażenie {…}", async () => {
    const r = tmp();
    put(r, "kody/g17-g19.mdx", card + "\n## Bez kotwicy\n\nZobacz [[G999]].\n\n<Diagram id=\"nie-ma\" />\n\n<Script />\n\n{1 + 1}\n");
    const m = await errs(r);
    expect(m).toMatch(/kody\/g17-g19\.mdx:\d+:\d+ — nagłówek bez jawnej kotwicy/);
    expect(m).toContain(`g17-g19.mdx:${card.split("\n").length + 3}:8 — marker [[G999]]: klucz „G999” nie pasuje`);
    expect(m).toContain('<Diagram id="nie-ma" /> — nie ma takiego rysunku');
    expect(m).toContain("nieznany komponent <Script>");
    expect(m).toContain("wyrażenie {…} jest niedozwolone");
    const lines = card.split("\n").length;
    expect(m).toContain(`g17-g19.mdx:${lines + 1}:1 — nagłówek bez jawnej kotwicy`);
  });

  it("slug ≠ nazwa pliku, kotwica ≠ nazwa pliku, brak pola, błąd YAML z linią, zła lekcja", async () => {
    const r = tmp();
    put(r, "kody/inna.mdx", card);
    put(r, "slownik/zla.yaml", "term: X\nanchor: inna\norder: 10\ndef: Y\n");
    put(r, "zadania/z.yaml", "slug: z\ntitle: [niedomknięte\n");
    put(r, "programy/p.mdx", "---\nslug: p\ntitle: P\nmode: mill\ncategory: K\nlevel: podstawowy\ntools: {}\n---\nOpis.\n");
    put(r, "nauka/frezowanie/f1-1-x/index.mdx", "---\nid: F1.1\nslug: f1-1-x\ntitle: T\nminutes: 1\ngoal: G\n---\n");
    const m = await errs(r);
    expect(m).toContain("kody/inna.mdx — slug „g17-g19” ≠ nazwa pliku „inna.mdx”");
    expect(m).toContain("slownik/zla.yaml — anchor „inna” ≠ nazwa pliku „zla.yaml”");
    expect(m).toMatch(/zadania\/z\.yaml:\d+:\d+ — błąd YAML/);
    expect(m).toMatch(/programy\/p\.mdx:\d+:\d+ — pole „src”: program potrzebuje dokładnie jednego/);
    expect(m).toContain("nauka/frezowanie/f1-1-x — brak cwiczenia.yaml");
  });

  it("tabela: data-label bez escape'ów Markdown (zapis Keystatic \\[mm] = [mm])", async () => {
    const out = await html(await md("| Otwór \\[mm] | A \\| B |\n| - | - |\n| 4,2 | 1 |\n"));
    expect(out).toContain('<td data-label="Otwór [mm]">4,2</td><td data-label="A | B">1</td>');
  });

  it("<Table uklad=\"liczby\">: klasa tbl-num, przewijany obszar dostępny z klawiatury; zła wartość = błąd", async () => {
    const out = await html(await md('<Table uklad="liczby" caption="Wiertła [[G84]]">\n  | Gwint | P |\n  | - | - |\n  | M8 | 1,25 |\n</Table>\n'));
    expect(out).toContain('<div class="tbl-num-wrap" tabindex="0" role="region" aria-label="Wiertła G84"><table class="code-table tbl-num">');
    await expect(md('<Table uklad="karty">\n  | a | b |\n  | - | - |\n  | 1 | 2 |\n</Table>\n')).rejects.toThrow('<Table uklad="karty"> — dozwolone: liczby');
  });

  it("<Sim widok>: tylko 3d (albo brak = 2D)", async () => {
    await expect(md('<Sim mode="mill" widok="xz">\n  ```\n  G00 X0\n  ```\n</Sim>\n')).rejects.toThrow('<Sim widok="xz"> — dozwolone: 3d');
  });

  it("<Obraz>: plik z public/rysunki/ → figure z img i podpisem; brak pliku lub zła ścieżka = błąd", async () => {
    const dir = "public/rysunki/test-mdx";
    mkdirSync(dir, { recursive: true });
    writeFileSync(`${dir}/a.png`, "PNG");
    try {
      const out = await html(await md('<Obraz src="/rysunki/test-mdx/a.png" alt="Opis" caption="Zob. [[G01]]" />\n'));
      expect(out).toContain('<figure class="grid gap-1"><img src="/rysunki/test-mdx/a.png" alt="Opis"/><figcaption class="cap">Zob. ');
      await expect(md('<Obraz src="/rysunki/test-mdx/brak.png" />\n')).rejects.toThrow("nie ma pliku public/rysunki/test-mdx/brak.png");
      await expect(md('<Obraz src="/inne/a.png" />\n')).rejects.toThrow('<Obraz> wymaga src="/rysunki/…"');
      await expect(md('<Obraz src="/rysunki/../favicon.ico" />\n')).rejects.toThrow('<Obraz> wymaga src="/rysunki/…"');
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });

  it("zły typ pola wskazuje linię w pliku", async () => {
    const r = tmp();
    put(r, "kody/g17-g19.mdx", card.replace("level: 2", "level: 7"));
    expect(await errs(r)).toMatch(/kody\/g17-g19\.mdx:7:1 — pole „level”: poziom: 1, 2 albo 3/);
  });
});

describe("schematy pasują do danych jeszcze w TS (lekcje, programy, zadania — kroki 5, 6, 8)", () => {
  it("lekcje, programy, zadania", async () => {
    const { exercises } = await import("@/lib/content");
    const { flat } = await import("@/lib/course");
    const { PROGRAMS } = await import("@/content/programy");
    const { lekcjaSchema, cwiczeniaSchema, programSchema, zadanieSchema } = await import("@/lib/mdx/schema");
    const bad: string[] = [];
    const check = (what: string, s: { safeParse: (x: unknown) => { success: boolean; error?: { issues: { path: PropertyKey[]; message: string }[] } } }, x: unknown) => {
      const r = s.safeParse(x);
      if (!r.success) bad.push(`${what}: ${r.error!.issues.map((i) => `${i.path.join(".")} ${i.message}`).join("; ")}`);
    };
    let lessons = 0;
    for (const tor of ["frezowanie", "toczenie"] as const) for (const l of flat(tor)) {
      if (!l.doc) continue;
      lessons++;
      const d = l.doc;
      check(`lekcja ${d.id}`, lekcjaSchema, { id: d.id, slug: d.slug, title: d.title, minutes: d.minutes, goal: d.goal, controllers: d.controllers, pitfalls: d.pitfalls, summary: d.summary, sources: d.sources });
      check(`ćwiczenia ${d.id}`, cwiczeniaSchema, JSON.parse(JSON.stringify({ worked: d.worked, practice: d.practice, quiz: d.quiz })));
    }
    for (const p of PROGRAMS) {
      // lesson ({href,label}) → id lekcji, src → plik .nc, summary → treść MDX: poza frontmatterem
      const fm = JSON.parse(JSON.stringify(p));
      for (const k of ["lesson", "src", "summary"]) delete fm[k];
      check(`program ${p.slug}`, programSchema, { ...fm, src: `./${p.slug}.nc` });
    }
    for (const e of exercises) check(`zadanie ${e.slug}`, zadanieSchema, e);
    expect(bad).toEqual([]);
    expect([lessons, PROGRAMS.length, exercises.length]).toEqual([59, 42, 17]);
  });
});
