/*
  audit:technologia — kontrola działu Technologia (content/technologia/) i wpisów Labs (content/labs/). Uruchom: npm run audit:technologia
  Błędy (kod wyjścia 1):
   • treść nie przechodzi loadera (schemat, dział, slug, kotwice, markery [[…]], rysunki <Diagram>/<Rys>, powiązania),
   • źródło spoza rejestru albo bez opisu „co potwierdza”, artykuł z wartościami liczbowymi bez źródeł,
   • program z <Sim>/<Demo> z błędem parsera albo z ostrzeżeniem walidatora,
   • odnośnik wewnętrzny [tekst](/…) do strony, której nie ma (artykuły, działy, kody, słownik, lekcje); parametry ?g=&t= tylko
     do przewodnika po materiałach i tylko z dozwolonymi wartościami,
   • nazwa gatunku z przewodnika po materiałach (GC…, IC…, CB…) w innym artykule — tabele doboru są tylko w przewodniku.
  Raport (bez błędu): sekcje szablonu, których brakuje, artykuły bez rysunku, szkice do weryfikacji, artykuły Pro,
  źródła z rejestru bez wydania lub adresu, liczba wartości liczbowych do sprawdzenia ze źródłem,
  symbole (vc, fz, kc, hm…) w tekście bez dymka [[hasło|symbol]] w artykule, mniej niż 2 tagi.
*/
import { hasloHref } from "@/lib/glossaryIndex";
import { readFileSync } from "node:fs";
import { flat, lessonHref, type Track } from "@/lib/course";
import { ContentErrors, loadContent, splitFrontmatter, type ArtykulEntry, type WpisLabsEntry } from "@/lib/mdx/loader";
import { mdxPrograms } from "@/lib/mdx/programs";
import { MARKER_RE } from "@/lib/mdx/remark";
import { glossaryAnchor, resolveKey, sourcesFrom } from "@/lib/mdx/resolve";
import { parseProgram } from "@/lib/parser";
import { validate } from "@/lib/parser/validate";
import { stanSprawdzenia } from "@/lib/odcisk";
import { sources } from "@/content/nauka/sources";
import { pl } from "@/lib/plural";
import { GRUPY, PRZEWODNIK, ZAKLADKI, gatunkiW } from "@/lib/materialy";

/** Sekcje szablonów (src/lib/edytor/szablony.ts) — kotwice, których szukamy w artykule danego typu. */
const szkic = (a: ArtykulEntry | WpisLabsEntry) => stanSprawdzenia(a.data, a.src).stan === "szkic";
const SEKCJE: Record<string, string[]> = {
  // Karta narzędzia (decyzja 2026-12-12): obowiązkowe Budowa, Dobór, Na co uważać; Rodzaje, Parametry startowe, W G-kodzie — gdy niosą treść.
  narzedzie: ["budowa", "dobór", "na-co-uważać"],
  temat: ["teoria", "na-co-uważać"],
  porownanie: ["wnioski"],
};
/** Wpis Labs: układ „problem → analiza → wniosek” (decyzja 2026-12-07). */
const LABS_SEKCJE = ["problem", "analiza", "wniosek"];
/** Liczba z jednostką technologiczną — każda wymaga źródła (CLAUDE.md, zasada 1). */
const LICZBA = /\d+(?:[,.]\d+)?\s?(?:mm|m\/min|obr\/min|mm\/min|mm\/obr|µm|°|HV|HRC|%|kW|Nm|N\/mm²)(?![\p{L}])/gu;

/** Symbole z hasłem w słowniku: przy pierwszym wystąpieniu w tekście dymek [[hasło|symbol]] (audyt 2026-12-08). */
const SYMBOLE: [string, string, string][] = ([
  ["vc", "vc-prędkość-skrawania"], ["fz", "fz-posuw-na-ostrze"], ["fn", "posuw-na-obrót"], ["vf", "posuw-minutowy"],
  ["ap", "ap-głębokość-skrawania"], ["ae", "ae-szerokość-skrawania"], ["[kK]c1?", "kc-właściwy-opór-skrawania", "kc"], ["Pc", "pc-moc-skrawania"],
  ["Mc", "mc-moment-skrawania"], ["Tc", "tc-czas-skrawania"], ["De", "de-średnica-efektywna"], ["hex|hm", "pocienianie-wióra", "hex/hm"],
  ["rε", "promień-naroża-płytki"], ["κr?", "kąt-przystawienia", "κr"], ["VB", "vb-zużycie-przyłożenia"], ["R[atz]", "rz-chropowatość", "Ra/Rz"],
  ["HSS", "hss-stal-szybkotnąca"], ["γ", "kąt-natarcia"], ["CVD|PVD", "powłoka-cvd-i-pvd", "CVD/PVD"],
] as string[][]).map(([s, h, l]) => [`(?<![\\p{L}\\d_])(?:${s})(?![\\p{L}\\d_])`, h, l ?? s]);
/** Tekst do szukania symboli: bez programów, wzorów, komponentów, nagłówków, odnośników i samych dymków. */
const tekst = (body: string) => body.replace(/\\\[/g, "[").replace(/```[\s\S]*?```/g, "").replace(/<[A-Z][^>]*\/>/g, "").replace(/^#.*$/gm, "")
  .replace(/\[\[[^\]]*\]\]/g, "").replace(/\]\([^)]*\)/g, "]").replace(/`[^`]*`/g, "");

const lessons = (["frezowanie", "toczenie"] as Track[]).flatMap((t) => flat(t).filter((l) => l.doc && l.slug).map((l) => ({ id: l.id, href: lessonHref(t, l.slug!) })));

async function main() {
  let c;
  try { c = await loadContent("content", { lessonIds: new Set(lessons.map((l) => l.id)) }); } catch (e) {
    console.error(e instanceof ContentErrors ? e.message : e);
    process.exit(1);
  }
  const { dzialy, artykuly } = c.technologia;
  const errors: string[] = [];
  const notes: string[] = [];
  const baza = (dzial: string) => (dzialy.find((d) => d.slug === dzial)?.obszar === "pomiar" ? "/pomiar" : "/technologia");
  const known = new Set<string>([
    "/technologia", "/pomiar", ...dzialy.map((d) => `${baza(d.slug)}/${d.slug}`), ...artykuly.map((a) => `${baza(a.data.dzial)}/${a.data.dzial}/${a.data.slug}`),
    ...c.kody.map((k) => `/kody/${k.data.slug}`), ...lessons.map((l) => l.href),
    "/labs", ...c.labs.map((w) => `/labs/${w.data.slug}`), "/labs/r10",
    "/kalkulator", "/kalkulator/otwor-pod-gwint", "/kalkulator/czas-obrobki", "/kalkulator/pasowania", "/kalkulator/ugiecie", "/kalkulator/rozszerzalnosc", "/kalkulator/ciecz", "/kalkulator/ciecz/karta", "/kalkulator/trwalosc", "/slownik", "/symulator", "/kody", "/nauka", "/nauka/frezowanie", "/nauka/toczenie", "/zadania", "/programy", "/fiszki",
  ]);
  const anchors = new Set(c.slownik.map((h) => h.data.anchor));
  for (const h of c.slownik) known.add(hasloHref(h.data.anchor));
  const termSrc = sourcesFrom(c.kody.map((k) => k.data), c.slownik.map((h) => h.data));
  // resolveKey zwraca kotwicę liczoną z terminu — mapa na kotwicę zapisaną w pliku hasła
  const byAnchor = new Map(c.slownik.map((h) => [glossaryAnchor(h.data.term), h.data.anchor]));
  let liczbyAll = 0;

  // artykuł Technologii albo wpis Labs (klucz „labs/<slug>”; sekcje szablonu i miniatura tylko dla Technologii)
  const per = (a: ArtykulEntry | WpisLabsEntry) => {
    const tech = "dzial" in a.data ? a as ArtykulEntry : null;
    const key = tech ? `${tech.data.dzial}/${tech.data.slug}` : `labs/${a.data.slug}`;
    const body = splitFrontmatter(readFileSync(a.file, "utf8"))!.body;
    const err = (m: string) => errors.push(`${key}: ${m}`);
    // źródła
    a.data.sources.forEach((s, i) => {
      if (!sources[s.id]) err(`źródło ${i + 1}: „${s.id}” nie ma w rejestrze (src/content/nauka/sources.ts)`);
      else if (!s.where.trim()) err(`źródło ${i + 1}: brak opisu „co potwierdza”`);
    });
    // wartości liczbowe (poza programami)
    const prose = body.replace(/```[\s\S]*?```/g, "");
    const liczby = [...prose.matchAll(LICZBA)].length;
    liczbyAll += liczby;
    if (liczby && !a.data.sources.length) err(`${liczby} wartości liczbowych bez żadnego źródła (pole sources)`);
    // programy
    for (const [i, p] of mdxPrograms(body).entries()) {
      const prog = parseProgram(p.src, { diameterX: p.mode === "lathe" });
      const errs = prog.lines.flatMap((l) => l.errors.map((e) => `L${l.index + 1}: ${e}`));
      const issues = validate(prog, "fanuc").map((x) => `L${x.line + 1}: ${x.msg}`);
      if (errs.length || issues.length) err(`program ${i + 1}: ${[...errs, ...issues].join("; ")}`);
    }
    // odnośniki wewnętrzne
    for (const m of body.matchAll(/\]\((\/[^)\s]*)\)/g)) {
      const [pq, hash] = m[1].replace(/\\(.)/g, "$1").split("#"); // zapis edytora: \& w adresie
      const [path, query] = pq.split("?");
      if (query !== undefined) {
        // parametry adresu: zakładka kalkulatora cieczy (?tryb=koszty) i przewodnik po materiałach: ?g=p…h&t=opis|narzedzie|parametry|problemy
        const q = new URLSearchParams(query), g = q.get("g"), t = q.get("t");
        if (path === "/kalkulator/ciecz" && query === "tryb=koszty") { /* zakładka kosztu rocznego */ }
        else if (path !== PRZEWODNIK) err(`odnośnik ${m[1]} — parametry adresu (?…) obsługuje tylko ${PRZEWODNIK}`);
        else if ([...q.keys()].some((k) => k !== "g" && k !== "t" && k !== "m") || (g !== null && !GRUPY.some((x) => x.toLowerCase() === g)) || (t !== null && !ZAKLADKI.some((x) => x.k === t))) err(`odnośnik ${m[1]} — zła grupa albo zakładka (g=p…h, t=${ZAKLADKI.map((x) => x.k).join("|")})`);
      }
      if (path === "/slownik" && hash) { if (!anchors.has(decodeURIComponent(hash))) err(`odnośnik ${m[1]} — nie ma takiego hasła`); }
      else if (!known.has(path.replace(/\/$/, ""))) err(`odnośnik ${m[1]} — nie ma takiej strony`);
    }
    // gatunki producentów tylko w przewodniku po materiałach (inne artykuły wstawiają fragment <Widget id="materialy" grupa zakladka />)
    if (!tech || `/technologia/${key}` !== PRZEWODNIK) { const g = gatunkiW(prose); if (g.length) err(`nazwy gatunków z przewodnika po materiałach (${g.join(", ")}) — wstaw fragment <Widget id="materialy" grupa="…" zakladka="narzedzie" /> albo odnośnik zamiast tabeli`); }
    // raport
    const ids = new Set(a.meta.headings.map((h) => h.id));
    const brak = (tech ? SEKCJE[tech.data.typ] ?? [] : LABS_SEKCJE).filter((s) => !ids.has(s));
    if (brak.length) notes.push(`${key}: brak sekcji szablonu — ${brak.join(", ")}`);
    if (tech?.data.typ === "porownanie" && !/<Table[^>]*\ssort="true"/.test(body)) notes.push(`${key}: porównanie bez tabeli sortowanej (<Table sort="true">)`);
    // opis pod tytułem: zdania dla uczącego się, nie lista tematów po dwukropku (uwaga Łukasza 2026-12-14)
    const opis = String(tech?.data.short ?? "");
    const poDwukropku = opis.includes(":") ? opis.slice(opis.indexOf(":") + 1) : "";
    if ((poDwukropku.match(/,/g) ?? []).length >= 3) notes.push(`${key}: opis (short) jako lista po dwukropku — napisz 1–2 zdania: czym jest temat i czego się czytelnik dowie`);
    if (tech) {
      const txt = tekst(body);
      // hasła, do których prowadzą dymki artykułu (klucz markera jak w resolveKey: karta kodu, potem termin lub alias hasła)
      const dymki = new Set([...body.replace(/\\\[/g, "[").matchAll(MARKER_RE)].map((m) => resolveKey(m[1], termSrc)).flatMap((r) => (r?.kind === "pojęcie" ? [byAnchor.get(r.anchor)] : [])));
      const bez = SYMBOLE.filter(([re, h]) => new RegExp(re, "u").test(txt) && !dymki.has(h)).map(([, , l]) => l);
      if (bez.length) notes.push(`${key}: symbole bez dymka [[hasło|symbol]] — ${bez.join(", ")}`);
      if (tech.data.tagi.length < 2) notes.push(`${key}: ${tech.data.tagi.length ? "jeden tag" : "brak tagów"} (pole tagi, 2–6 z technologia/tagi.yaml)`);
    }
    if (tech && tech.data.typ !== "porownanie" && !a.thumb) notes.push(`${key}: brak rysunku (miniatura na liście = ikona działu)`);
    for (const s of a.data.sources) { const r = sources[s.id]; if (r && !r.edition && !r.url) notes.push(`${key}: źródło „${s.id}” w rejestrze bez wydania i adresu`); }
    return liczby;
  };

  console.log(`Technologia: ${pl(dzialy.length, "dział", "działy", "działów")}, ${pl(artykuly.length, "artykuł", "artykuły", "artykułów")}\n`);
  for (const d of dzialy) {
    const arts = artykuly.filter((a) => a.data.dzial === d.slug);
    console.log(`${d.title.padEnd(20)} ${arts.length ? arts.map((a) => `${a.data.slug} (${a.data.typ}${szkic(a) ? ", szkic" : ""}${a.data.plan === "pro" ? ", Pro" : ""})`).join(" · ") : "—"}`);
  }
  const liczby = artykuly.map((a) => [a, per(a)] as const);
  const labs = c.labs.map((w) => [w, per(w)] as const);
  const szkice = artykuly.filter((a) => szkic(a));
  const pro = artykuly.filter((a) => a.data.plan === "pro");
  console.log(`\nDo weryfikacji merytorycznej (szkic): ${szkice.length || "brak"}`);
  for (const [a, n] of liczby) if (szkic(a)) console.log(`  • ${a.data.dzial}/${a.data.slug} — ${a.data.title}: ${pl(a.data.sources.length, "źródło", "źródła", "źródeł")}, wartości liczbowe do sprawdzenia ze źródłem: ${n}`);
  console.log(`\nLabs: ${pl(c.labs.length, "wpis", "wpisy", "wpisów")}`);
  for (const [w, n] of labs) console.log(`  • labs/${w.data.slug} — ${w.data.title} (${w.data.kategoria}, ${w.data.rodzaj}${szkic(w) ? ", szkic" : ""}): ${pl(w.data.sources.length, "źródło", "źródła", "źródeł")}, wartości liczbowe: ${n}`);
  if (pro.length) console.log(`\nArtykuły Pro (widoczne tylko dla redakcji i planu Pro): ${pro.map((a) => `${a.data.dzial}/${a.data.slug}`).join(", ")}`);
  if (notes.length) { console.log("\nUwagi:"); notes.forEach((n) => console.log("  ~ " + n)); }
  if (errors.length) { console.log("\nBłędy:"); errors.forEach((e) => console.log("  ✗ " + e)); }
  console.log(`\n${pl(artykuly.length, "artykuł", "artykuły", "artykułów")} · wartości liczbowe: ${liczbyAll} · błędy: ${errors.length} · uwagi: ${notes.length}`);
  process.exit(errors.length ? 1 : 0);
}
void main();
