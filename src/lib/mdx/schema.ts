import { z } from "zod";
import type { Stock, Tool, ToolKind } from "@/components/simulator/setup";
import type { Practice, Question, WorkedStep, WorkedStory } from "@/lib/lesson";
import { LEGEND_KEYS } from "@/lib/rys/model";

/*
  Schematy plików w content/ (frontmatter MDX i YAML), zgodne z docs/raport-tresci.md (5.2–5.5 i decyzje).
  Krok 2: tylko walidacja — żadna strona jeszcze tych plików nie czyta.
  Slugi i kotwice są jawne i muszą być równe nazwie pliku / katalogu (sprawdza loader).
*/

// Komunikaty walidacji po polsku; brak pola nazwany wprost.
z.config(z.locales.pl());
z.config({ customError: (i) => (i.code === "invalid_type" && i.input === undefined ? "brak wymaganego pola" : undefined) });

/** Slug adresu: małe litery, cyfry i myślniki (bez polskich znaków — jak dzisiejsze adresy). */
const slug = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "slug: małe litery, cyfry i pojedyncze myślniki");
/** Kotwica `#…`: jak dziś w słowniku i nagłówkach — litery (także polskie), cyfry i myślniki. */
export const anchorRe = /^[\p{Ll}\p{N}-]+$/u; // dzisiejsze kotwice słownika bywają z myślnikiem na końcu („3-2-obróbka-pozycjonowana-”)
const anchor = z.string().regex(anchorRe, "kotwica: małe litery, cyfry i myślniki");
const text = z.string().min(1);
const level123 = z.union([z.literal(1), z.literal(2), z.literal(3)], { error: "poziom: 1, 2 albo 3" });

// ───────────── karta kodu: content/kody/<slug>.mdx ─────────────

const stock = z.strictObject({ x: z.number(), y: z.number(), z: z.number(), ox: z.number(), oy: z.number(), oz: z.number() });
/** Półfabrykat przykładu w formacie pola warunkowego Keystatic: { discriminant: false } albo { discriminant: true, value }. */
const stockField = z.discriminatedUnion("discriminant", [
  z.strictObject({ discriminant: z.literal(false), value: z.null().optional() }),
  z.strictObject({ discriminant: z.literal(true), value: stock }),
]);

export const kodSchema = z.strictObject({
  /** tekst wyświetlany; słowa z pola służą też do [[G01]] i auto-linków */
  code: text,
  /** = nazwa pliku; adres /kody/<slug> */
  slug,
  /** tytuł karty */
  name: text,
  /** kolejność na listach i w nawigacji (dziś kolejność w gcodes.json); wolne odstępy ułatwiają wstawianie */
  order: z.number().int().positive(),
  group: text,
  level: level123,
  modal: z.boolean(),
  machines: z.array(z.enum(["frezowanie", "toczenie"])).min(1),
  /** ★ — karta opracowana w pełnym układzie (lista /kody, tabela na stronie głównej) */
  star: z.boolean().default(false),
  /** slugi kart powiązanych */
  related: z.array(slug).default([]),
  /** puste = brak (Keystatic zapisuje pusty tekst) */
  variesBy: z.string().default(""),
  short: text,
  /** wynik w Google (SEO-01, opcjonalne): pusty tytuł = „kod — nazwa”, pusty opis = `short`. Do tytułu dochodzi „ — GCat” (razem do 60 znaków) */
  seoTitle: z.string().max(53, "seoTitle: najwyżej 53 znaki (z „ — GCat” razem 60)").default(""),
  seoDescription: z.string().max(160, "seoDescription: najwyżej 160 znaków").default(""),
  /** akapity rozdzielone pustą linią; auto-linki G/M jak dziś */
  desc: text,
  syntax: z.strictObject({ fanuc: text, sinumerik: text }),
  /** notka „różnice w Sinumeriku” */
  sinumerik: text,
  params: z.array(z.strictObject({ key: text, desc: text })).default([]),
  pitfalls: z.array(text).default([]),
  /** źródła jak w lekcjach: id z src/content/nauka/sources.ts, co potwierdza, miejsce; "" = do uzupełnienia */
  sources: z.array(z.strictObject({ id: text, where: text, loc: z.string().default(""), url: z.string().default("") })).default([]),
  example: z.strictObject({
    src: text,
    simulate: z.boolean().default(true),
    /** "" = automatycznie (z maszyn karty) */
    mode: z.enum(["", "mill", "lathe"]).default(""),
    /** "" = Fanuc */
    dialect: z.enum(["", "fanuc", "sinumerik"]).default(""),
    stock: stockField.default({ discriminant: false }),
  }),
});
export type Kod = z.infer<typeof kodSchema>;

// ───────────── hasło słownika: content/slownik/<kotwica>.yaml ─────────────

export const hasloSchema = z.strictObject({
  term: text,
  /** = nazwa pliku; adres /slownik#<anchor>. Zmiana `term` nie zmienia kotwicy. */
  anchor,
  /** kolejność (dziś kolejność w glossary.json) — przy kilku pasujących hasłach dymek bierze pierwsze */
  order: z.number().int().positive(),
  aliases: z.array(text).default([]),
  def: text,
  /** wzory: zapis, objaśnienia symboli („symbol — znaczenie, jednostka”) i przykład liczbowy */
  formulas: z.array(z.strictObject({ expr: text, where: z.array(text).default([]), example: z.string().default("") })).default([]),
  /** slugi kart kodów */
  see: z.array(slug).default([]),
  /** id rysunku z rejestru diagrams.tsx; "" = brak */
  diagram: z.string().default(""),
  /** rysunek z rysownika: nazwa pliku z content/rysunki/ (bez .yaml); "" = brak; ma pierwszeństwo przed `diagram` */
  rysunek: z.string().default(""),
  /** źródła jak w kartach (src/content/nauka/sources.ts) */
  sources: z.array(z.strictObject({ id: text, where: text, loc: z.string().default(""), url: z.string().default("") })).default([]),
});
export type Haslo = z.infer<typeof hasloSchema>;

// ───────────── Technologia: content/technologia/dzialy.yaml i <dział>/<slug>.mdx ─────────────

/** Ikony działów (src/components/technologia/icons.tsx). */
export const DZIAL_IKONY = ["podstawy", "frez", "plytka", "wzory", "proces", "mocowanie", "materialy", "strategie", "technologia", "tolerancje", "rzuty", "chropowatosc", "przyrzady"] as const;
/** odnośnik do artykułu: <dział>/<slug> */
export const artykulRef = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*\/[a-z0-9]+(?:-[a-z0-9]+)*$/, "artykuł: <dział>/<slug>");
export const dzialSchema = z.strictObject({
  /** = nazwa katalogu; adres /technologia/<slug>, w obszarze Pomiar i jakość /pomiar/<slug> */
  slug,
  /** obszar serwisu (src/lib/obszary.ts): tech = Technologia, pomiar = Pomiar i jakość; pliki w tym samym katalogu treści */
  obszar: z.enum(["tech", "pomiar"]).default("tech"),
  title: text,
  /** nagłówek strony działu, gdy ma być pełniejszy niż nazwa w menu; "" = `title` */
  naglowek: z.string().default(""),
  /** jedno zdanie na kaflu i pod tytułem działu */
  short: text,
  /** zakres tematów (pokazywany, dopóki dział nie ma artykułów) */
  zakres: text,
  /** wstęp pod tytułem strony działu; "" = `short` */
  lead: z.string().default(""),
  /** drogi wejścia na stronie działu: napis → artykuł i sugerowany następny krok */
  wejscia: z.array(z.strictObject({ napis: text, opis: text, artykul: artykulRef, potem: artykulRef })).default([]),
  /** ścieżki „od czego zacząć”: pytanie otwierające, kolejne artykuły (z pytaniem łączącym) i programy do obejrzenia; pokazywane w całości */
  sciezki: z.array(z.strictObject({
    napis: text, pytanie: text,
    kroki: z.array(z.strictObject({ artykul: artykulRef, lacznik: z.string().default("") })).min(2),
    programy: z.array(z.strictObject({ napis: text, slug })).default([]),
  })).default([]),
  /** odnośnik pod ścieżkami */
  skrot: z.strictObject({ napis: z.string().default(""), link: text, artykul: artykulRef }).optional(),
  /** nazwy filtra obróbki: metoda albo obrabiarka z przykładów (dział, w którym narzędzie do otworów pracuje na frezarce) */
  filtr: z.enum(["metoda", "obrabiarka"]).default("metoda"),
  /** odsyłacz pod listą do artykułu z innego działu */
  dalej: z.strictObject({ napis: text, artykul: artykulRef }).optional(),
  /** śródtytuły listy artykułów działu (np. przedmiot / narzędzie); puste grupy po filtrowaniu się chowają */
  grupy: z.array(z.strictObject({ tytul: text, artykuly: z.array(artykulRef).min(1) })).default([]),
  icon: z.enum(DZIAL_IKONY),
  order: z.number().int().positive(),
  /** kafel podwójnej szerokości na /technologia */
  big: z.boolean().default(false),
  /** pas na całą szerokość nad kaflami na /technologia (decyzja 2026-12-24: Podstawy nad Narzędziami) */
  pas: z.boolean().default(false),
});
export const dzialySchema = z.array(dzialSchema).min(1);
export type Dzial = z.infer<typeof dzialSchema>;

/** Tagi Technologii: content/technologia/tagi.yaml — zamknięta lista; tag = strona /technologia/tag/<slug>
    (opis z hasła słownika, jeśli `haslo` niepuste, inaczej `opis`; lista artykułów z tym tagiem). */
export const tagSchema = z.strictObject({
  slug,
  /** napis na chipie bez „#”, np. „vc”, „wiór” */
  nazwa: text,
  /** kotwica hasła słownika z definicją; "" = brak hasła, wtedy `opis` */
  haslo: z.string().default(""),
  /** jedno zdanie, gdy nie ma hasła (i opis strony tagu) */
  opis: text,
});
export const tagiSchema = z.array(tagSchema).min(1);
export type Tag = z.infer<typeof tagSchema>;

/** Szablon artykułu (wybór przy „Nowy artykuł”). */
export const ARTYKUL_TYPY = ["narzedzie", "temat", "porownanie"] as const;
export const OBROBKI = ["frezowanie", "toczenie", "wiercenie"] as const;
const sourcesField = z.array(z.strictObject({ id: text, where: text, loc: z.string().default(""), url: z.string().default("") })).default([]);

/**
 * Sprawdzenie przez autora: data i odcisk liczb, wzorów, programów i źródeł z tego dnia (src/lib/odcisk.ts). Oba pola wpisuje przycisk
 * „Oznacz jako sprawdzony” na stronie albo w edytorze, nigdy ręka. Bez nich, albo gdy odcisk już się nie zgadza, artykuł jest szkicem.
 */
const sprawdzenieFields = {
  sprawdzono: z.union([z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "sprawdzono: RRRR-MM-DD"), z.literal("")]).optional(),
  odcisk: z.union([z.string().regex(/^[0-9a-z]{11}$/, "odcisk: wpisuje go przycisk „Oznacz jako sprawdzony”"), z.literal("")]).optional(),
};

/** Powiązania artykułu Technologii i wpisu Labs z kartami, lekcjami, hasłami i artykułami. */
const powiazaneField = z.strictObject({
  /** slugi kart kodów */
  kody: z.array(slug).default([]),
  /** id lekcji, np. F4.2 */
  lekcje: z.array(z.string().regex(/^[FT](\d+|P)\.\d+$/, "id lekcji: F3.2, T1.4 albo FP.1")).default([]),
  /** kotwice haseł słownika */
  hasla: z.array(anchor).default([]),
  /** inne artykuły: <dział>/<slug> */
  artykuly: z.array(artykulRef).default([]),
  /** odnośnik do kalkulatora parametrów skrawania */
  kalkulator: z.boolean().default(false),
}).default({ kody: [], lekcje: [], hasla: [], artykuly: [], kalkulator: false });

export const artykulSchema = z.strictObject({
  title: text,
  /** = nazwa pliku; adres /technologia/<dzial>/<slug> */
  slug,
  /** = katalog pliku (dział z dzialy.yaml) */
  dzial: slug,
  typ: z.enum(ARTYKUL_TYPY, { error: "typ: narzedzie, temat albo porownanie" }),
  /** kolejność w dziale (odstępy co 10) */
  order: z.number().int().positive(),
  /** jedno zdanie pod tytułem (lista, wyszukiwarka) */
  short: text,
  /** tytuł w Google, gdy „tytuł — GCat” przekracza 60 znaków (SEO U2); do 53 znaków */
  seoTitle: z.string().max(53, "seoTitle: najwyżej 53 znaki (z „ — GCat” razem 60)").optional(),
  /** rysunek na liście działu (id z rejestru diagramów); brak = pierwszy rysunek z treści */
  miniatura: text.optional(),
  obrobka: z.array(z.enum(OBROBKI)).min(1),
  poziom: level123,
  normy: z.array(text).default([]),
  /** tagi z content/technologia/tagi.yaml (2–6) — zamiast list „Powiązane” */
  tagi: z.array(slug).max(6, "tagi: najwyżej 6").default([]),
  ...sprawdzenieFields,
  /** pro = widoczne tylko dla planu Pro i konta redakcji */
  plan: z.enum(["free", "pro"]).default("free"),
  /** data dodania RRRR-MM-DD („Ostatnio dodane”) */
  dodano: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "dodano: RRRR-MM-DD"),
  /** źródła jak w kartach (src/content/nauka/sources.ts) */
  sources: sourcesField,
  powiazane: powiazaneField,
});
export type Artykul = z.infer<typeof artykulSchema>;

// ───────────── wpis Labs (laboratorium): content/labs/<slug>.mdx ─────────────

/** Kategorie wpisów; „doswiadczenie” (interaktywne strony w kodzie, np. /labs/r10) nie ma pliku MDX — src/lib/labs.ts. */
export const LABS_KATEGORIE = ["studium", "porownanie", "dobor"] as const;
/** Adresy /labs/<slug> zajęte przez strony w kodzie. */
export const LABS_ZAJETE = ["r10"] as const;
export const wpisLabsSchema = z.strictObject({
  title: text,
  /** = nazwa pliku; adres /labs/<slug> */
  slug,
  kategoria: z.enum(LABS_KATEGORIE, { error: "kategoria: studium, porownanie albo dobor" }),
  /** obliczeniowe = dane przyjęte do rachunku ze źródeł; produkcja = obserwacje z prawdziwej obróbki */
  rodzaj: z.enum(["obliczeniowe", "produkcja"], { error: "rodzaj: obliczeniowe albo produkcja" }).default("obliczeniowe"),
  /** data publikacji RRRR-MM-DD (kolejność na liście, Article JSON-LD) */
  data: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "data: RRRR-MM-DD"),
  autor: text.default("Łukasz Kot"),
  /** lead pod tytułem (lista, opis w wyszukiwarce) */
  short: text,
  /** tytuł w Google, gdy „tytuł — GCat” przekracza 60 znaków (SEO U2); do 53 znaków */
  seoTitle: z.string().max(53, "seoTitle: najwyżej 53 znaki (z „ — GCat” razem 60)").optional(),
  obrobka: z.array(z.enum(OBROBKI)).min(1),
  poziom: level123,
  ...sprawdzenieFields,
  sources: sourcesField,
  powiazane: powiazaneField,
});
export type WpisLabs = z.infer<typeof wpisLabsSchema>;

// ───────────── rysunek z rysownika: content/rysunki/<slug>.yaml ─────────────

/** Elementy sprawdza loader: zapis musi być równy storeDoc(parseDoc(…)) z src/lib/rys/model.ts (zakresy i listy rodzajów w jednym miejscu). */
export const rysunekSchema = z.strictObject({
  title: text,
  /** etykieta przy tytule (np. kod G); "" = brak */
  code: z.string().default(""),
  caption: z.string().default(""),
  /** pusta = legenda automatyczna z użytych rodzajów linii */
  legend: z.array(z.strictObject({ k: z.enum(LEGEND_KEYS), label: z.string().default("") })).default([]),
  rys: z.strictObject({
    h: z.number(), k: z.number().default(1), items: z.array(z.record(z.string(), z.union([z.string(), z.number(), z.boolean()]))),
    /** warstwy (brak = jedna warstwa „Rysunek”); elementy wskazują warstwę polem `l` */
    layers: z.array(z.strictObject({ id: z.string(), name: z.string(), vis: z.boolean(), lock: z.boolean(), op: z.number().optional() })).optional(),
  }),
});
export type Rysunek = z.infer<typeof rysunekSchema>;

// ───────────── opisy rysunków: content/opisy/<id rysunku>.yaml ─────────────

/** Zmienione teksty jednego rysunku z kodu strony; reguły tekstu w src/lib/opisy-reguly.ts. */
export const opisySchema = z.strictObject({
  /** = nazwa pliku = id rysunku (src/lib/opisy-rejestr.json) */
  id: slug,
  /** tytuł rysunku z kodu, dla czytelności pliku */
  tytul: text,
  teksty: z.array(z.strictObject({ bylo: text, jest: text })).default([]),
});
export type OpisyPlik = z.infer<typeof opisySchema>;

// ───────────── lekcja: content/nauka/<tor>/<slug>/index.mdx + cwiczenia.yaml ─────────────

export const lekcjaSchema = z.strictObject({
  /** F0.1 … F7.x, T0.1 … T8.x */
  id: z.string().regex(/^[FT](\d+|P)\.\d+$/, "id lekcji: F3.2, T1.4 albo FP.1"),
  /** = nazwa katalogu; adres lekcji */
  slug,
  title: text,
  minutes: z.number().int().positive(),
  goal: text,
  /** powiązane karty (slugi) — jawne, opcjonalne */
  codes: z.array(slug).default([]),
  dialect: z.literal("sinumerik").optional(),
  controllers: z.strictObject({ rows: z.array(z.tuple([z.string(), z.string(), z.string()])), note: z.string().optional() }).optional(),
  pitfalls: z.array(z.strictObject({ title: text, x: text, fig: z.string().optional(), danger: z.boolean().optional() })).default([]),
  summary: z.array(text).default([]),
  sources: z.array(z.strictObject({ id: text, where: z.string(), loc: z.string().optional(), url: z.string().optional() })).default([]),
});
export type Lekcja = z.infer<typeof lekcjaSchema>;

const review = { why: text, review: z.string().optional() };
export const questionSchema = z.discriminatedUnion("kind", [
  z.strictObject({ kind: z.literal("choice"), q: text, options: z.array(text).min(2), answer: z.number().int().min(0), fig: z.string().optional(), code: z.string().optional(), ...review }),
  z.strictObject({ kind: z.literal("gap"), q: text, template: text, answers: z.array(z.array(z.string()).min(1)).min(1), code: z.string().optional(), ...review }),
  z.strictObject({ kind: z.literal("bughunt"), q: text, program: text, answer: z.number().int().min(0), ...review }),
  z.strictObject({ kind: z.literal("point"), q: text, target: z.tuple([z.number(), z.number()]), ...review }),
  z.strictObject({ kind: z.literal("token"), q: text, block: text, answer: z.number().int().min(0), ...review }),
  z.strictObject({ kind: z.literal("order"), q: text, items: z.array(text).min(2), answer: z.array(z.number().int().min(0)), ...review }),
]);

const xyLabel = { x: z.number(), y: z.number(), label: text };
const taskCheck = z.discriminatedUnion("t", [
  z.strictObject({ t: z.literal("end"), x: z.number().optional(), y: z.number().optional(), z: z.number().optional(), label: text }),
  z.strictObject({ t: z.literal("approach"), x: z.number(), y: z.number(), z: z.number(), label: text }),
  z.strictObject({ t: z.literal("cut"), reference: text, tolerance: z.number().optional() }),
  z.strictObject({ t: z.literal("require"), codes: z.array(text).min(1), before: z.literal("move").optional() }),
  z.strictObject({ t: z.literal("forbid"), codes: z.array(text).min(1) }),
  z.strictObject({ t: z.literal("feed"), on: z.enum(["plunge", "xy"]), f: z.number().positive(), label: text, tol: z.number().positive().optional() }),
  z.strictObject({ t: z.literal("coolant"), label: text, offBeforeStop: z.boolean().optional() }),
  z.strictObject({ t: z.literal("tapFeed"), pitch: z.number().positive(), label: text }),
  z.strictObject({ t: z.literal("rapidAbove"), x0: z.number(), x1: z.number(), z: z.number(), label: text }),
  z.strictObject({
    t: z.literal("state"), label: text, at: z.strictObject({ x: z.number(), y: z.number() }).optional(), on: z.enum(["cut", "xy"]).optional(),
    inLine: text.optional(), nRange: z.tuple([z.number().int(), z.number().int()]).optional(), forTool: z.number().int().optional(),
    tool: z.number().int().optional(), h: z.number().int().optional(), s: z.number().positive().optional(), dir: z.enum(["cw", "ccw"]).optional(), abs: z.boolean().optional(),
    css: z.boolean().optional(), comp: z.union([z.literal(40), z.literal(41), z.literal(42)]).optional(),
  }),
  z.strictObject({ t: z.literal("order"), first: text, then: text, label: text }),
  z.strictObject({ t: z.literal("retract"), label: text }),
  z.strictObject({ t: z.literal("stopBeforeChange"), label: text }),
  z.strictObject({ t: z.literal("dwell"), x: z.number(), y: z.number(), z: z.number(), min: z.number().positive(), label: text }),
  z.strictObject({ t: z.literal("arcFormat"), fmt: z.enum(["R", "IJ"]), label: text }),
  z.strictObject({ t: z.literal("winding"), dir: z.enum(["cw", "ccw"]), label: text }),
]);
const reg = z.enum(["G54", "G55"]);
export const practiceSchema = z.discriminatedUnion("kind", [
  z.strictObject({ kind: z.literal("jog"), intro: text, goals: z.array(z.strictObject({ x: z.number(), y: z.number(), z: z.number(), label: text })).min(1) }),
  z.strictObject({
    kind: z.literal("offset"), intro: text, set: z.boolean().optional(),
    parts: z.array(z.strictObject({ reg, ...xyLabel })),
    goals: z.array(z.discriminatedUnion("kind", [
      z.strictObject({ kind: z.literal("move"), frame: z.enum(["M", "G54", "G55"]), ...xyLabel }),
      z.strictObject({ kind: z.literal("set"), reg, ...xyLabel }),
    ])),
  }),
  z.strictObject({ kind: z.literal("drill"), intro: text, questions: z.array(questionSchema).min(1) }),
  z.strictObject({ kind: z.literal("state"), intro: text, program: text }),
  z.strictObject({
    kind: z.literal("lathejog"), intro: text, setZ: z.boolean().optional(),
    goals: z.array(z.discriminatedUnion("kind", [
      z.strictObject({ kind: z.literal("move"), x: z.number(), z: z.number(), label: text }),
      z.strictObject({ kind: z.literal("setz"), label: text }),
    ])),
  }),
  z.strictObject({ kind: z.literal("css"), intro: text, vc: z.number().optional(), limit: z.number().optional() }),
  z.strictObject({
    kind: z.literal("task"), intro: text, brief: z.array(text).min(1).optional(), view: z.literal("g43").optional(),
    starter: z.string(), checks: z.array(taskCheck).min(1),
    hints: z.array(text).optional(), solution: text, mode: z.enum(["mill", "lathe"]).optional(),
  }),
  z.strictObject({ kind: z.literal("points"), intro: text, tasks: z.array(z.strictObject({ target: z.tuple([z.number(), z.number()]), prompt: text, guides: z.boolean().optional() })).min(1) }),
]);

/** cwiczenia.yaml — dane strukturalne lekcji (bez MDX: `{0}` w lukach byłoby dla MDX wyrażeniem JS). */
export const cwiczeniaSchema = z.strictObject({
  worked: z.strictObject({
    title: text, intro: text, data: z.array(z.tuple([text, text])).optional(), fig: z.string().optional(),
    steps: z.array(z.strictObject({ x: text, code: z.string().optional(), line: z.number().int().min(1).optional(), lineTo: z.number().int().min(1).optional() })).min(1),
    result: text,
    // przykład sterowany przewijaniem (Etap 12, B3) — src/lib/lesson.ts WorkedStory
    story: z.strictObject({
      program: z.string().min(1),
      from: z.number().int().min(0).optional(),
      stock: z.tuple([z.number(), z.number(), z.number(), z.number()]).optional(),
      part: z.union([
        z.strictObject({ x: z.tuple([z.number(), z.number()]), y: z.tuple([z.number(), z.number()]), r: z.number().min(0).optional() }),
        z.strictObject({ cx: z.number(), cy: z.number(), d: z.number().positive() }),
      ]).optional(),
      bar: z.strictObject({ d: z.number().positive(), z: z.tuple([z.number(), z.number()]) }).optional(),
      tool: z.number().positive().optional(),
    }).optional(),
  }),
  practice: z.array(practiceSchema).default([]),
  quiz: z.array(questionSchema).default([]),
});
export type Cwiczenia = z.infer<typeof cwiczeniaSchema>;

// ───────────── program: content/programy/<slug>.mdx + <slug>.nc ─────────────

export const TOOL_KINDS = [
  "endmill", "ballnose", "bullnose", "chamfer", "vbit", "facemill", "tslot",
  "drill", "spotdrill", "reamer", "tap", "threadmill",
  "turning", "grooving", "boring", "threading",
] as const;

const libTool = z.strictObject({
  kind: z.enum(TOOL_KINDS), name: text,
  d: z.number().optional(), flutes: z.number().optional(), angle: z.number().optional(), corner: z.number().optional(),
  len: z.number().optional(), tiltA: z.number().optional(), tiltB: z.number().optional(),
  tip: z.number().int().min(0).max(9).optional(), shape: z.enum(["C", "D", "V", "T", "W", "S"]).optional(),
});

export const programSchema = z.strictObject({
  /** = nazwa pliku; adres /programy/<slug> */
  slug,
  title: text,
  /** tytuł w Google, gdy „tytuł — GCat” przekracza 60 znaków (SEO U2); do 53 znaków */
  seoTitle: z.string().max(53, "seoTitle: najwyżej 53 znaki (z „ — GCat” razem 60)").optional(),
  mode: z.enum(["mill", "lathe"]),
  dialect: z.enum(["fanuc", "sinumerik"]).default("fanuc"),
  category: text,
  level: z.enum(["podstawowy", "średni", "zaawansowany"]),
  features: z.array(text).default([]),
  stock: z.strictObject({
    x: z.number().optional(), y: z.number().optional(), z: z.number().optional(),
    ox: z.number().optional(), oy: z.number().optional(), oz: z.number().optional(),
    d: z.number().optional(), len: z.number().optional(), perWcs: z.boolean().optional(),
    shape: z.enum(["box", "cylX"]).optional(), grip: z.number().optional(), tailstock: z.boolean().optional(),
    /** materiał — wygląd w 3D (components/simulator/wyglad3d.ts) */
    mat: z.enum(["stal", "nierdzewna", "zeliwo", "aluminium", "mosiadz", "tytan"]).optional(),
  }).optional(),
  /** klucz = numer narzędzia T */
  tools: z.record(z.string().regex(/^\d+$/, "klucz narzędzia = numer T"), libTool),
  /** karta technologiczna */
  ops: z.array(z.strictObject({ t: z.number().int().positive(), op: text, how: text, od: text.optional() })).default([]),
  /** id lekcji, np. F7.1 (link liczony z planu kursu) */
  lesson: z.string().regex(/^[FT]\d+\.\d+$/).optional(),
  /** G-kod w pliku obok: ./<slug>.nc … */
  src: z.string().regex(/^\.\/[a-z0-9-]+\.nc$/, "src: ./<slug>.nc").optional(),
  /** … albo generator z kodu (cam.ts) */
  generator: z.string().optional(),
  /** stare adresy przekierowywane na ten program (dziś redirects.ts) */
  redirectsFrom: z.array(slug).default([]),
}).refine((p) => (p.src ? 1 : 0) + (p.generator ? 1 : 0) === 1, { message: "program potrzebuje dokładnie jednego: src (plik .nc) albo generator", path: ["src"] });
export type Program = z.infer<typeof programSchema>;

// ───────────── zadanie: content/zadania/<slug>.yaml ─────────────

export const zadanieSchema = z.strictObject({
  slug, title: text,
  level: level123,
  mode: z.enum(["mill", "lathe"]),
  brief: text, goal: text.optional(), steps: z.array(text).optional(), hints: z.array(text).default([]),
  /** lekcje do powtórki przed zadaniem (id, np. F3.2) */
  lessons: z.array(z.string().regex(/^[FT]\d+\.\d+$/, "id lekcji: F3.2 albo T1.4")).default([]),
  starter: z.string(), reference: text,
  tolerance: z.number().optional(),
  requireCodes: z.array(text).optional(), forbidCodes: z.array(text).optional(), maxCutLength: z.number().optional(),
  stock: z.strictObject({
    x: z.number().optional(), y: z.number().optional(), z: z.number().optional(),
    ox: z.number().optional(), oy: z.number().optional(), oz: z.number().optional(),
    d: z.number().optional(), len: z.number().optional(),
  }).optional(),
  tools: z.record(z.string().regex(/^\d+$/), libTool).optional(),
});
export type Zadanie = z.infer<typeof zadanieSchema>;

// ───────────── zgodność z typami, których dziś używa strona (błąd kompilacji, gdy się rozjadą) ─────────────

type Same<A, B> = [A] extends [B] ? ([B] extends [A] ? true : false) : false;
const ok = <T extends true>(t: T) => t;
ok<Same<(typeof TOOL_KINDS)[number], ToolKind>>(true);
ok<z.infer<typeof questionSchema> extends Question ? true : false>(true);
ok<z.infer<typeof practiceSchema> extends Practice ? true : false>(true);
ok<Cwiczenia["worked"]["steps"][number] extends WorkedStep ? true : false>(true);
ok<Same<NonNullable<Cwiczenia["worked"]["story"]>, WorkedStory>>(true);
ok<Same<keyof z.infer<typeof libTool>, keyof Tool>>(true);
ok<Same<keyof NonNullable<Program["stock"]>, keyof Omit<Stock, "auto">>>(true);
