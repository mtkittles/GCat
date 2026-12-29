/*
  mapa — drzewko wszystkich działów i podstron GCat do docs/mapa-strony.md. Uruchom: npm run mapa
  Wszystko z danych serwisu (lekcje, karty, artykuły, zadania, programy, Labs), więc po zmianie treści wystarczy uruchomić ponownie.
*/
import { hasloHref } from "@/lib/glossaryIndex";
import { readFileSync, writeFileSync } from "node:fs";
import { lessonHref, trackList, trackStats } from "@/lib/course";
import { exercises, glossary } from "@/lib/content";
import { gcodes, levelName } from "@/lib/gcodes";
import { PROGRAMS } from "@/content/programy";
import { sources } from "@/content/nauka/sources";
import { FLASHCARDS } from "@/lib/flashcards";
import { POMIAR_PLAN } from "@/lib/obszary";
import { artHref, artsByTag, artsObszaru, artsOf, dzialHref, dzialyObszaru, publicArts, tagHref, tagi, type Obszar, type TechArt } from "@/lib/technologia";
import { wpisHref, wpisy } from "@/lib/labs";
import { SITE_URL } from "@/lib/site";

type Wezel = { t: string; h?: string; d?: Wezel[] };
const w = (t: string, h?: string, d?: Wezel[]): Wezel => ({ t, h, d });
const rysuj = (n: Wezel[], p = ""): string[] => n.flatMap((x, i) => {
  const ost = i === n.length - 1;
  return [`${p}${ost ? "└── " : "├── "}${x.t}${x.h ? `  →  ${x.h}` : ""}`, ...(x.d ? rysuj(x.d, `${p}${ost ? "    " : "│   "}`) : [])];
});
const ile = (n: Wezel[]): number => n.reduce((s, x) => s + (x.h ? 1 : 0) + (x.d ? ile(x.d) : 0), 0);
const plik = (a: TechArt) => readFileSync(`content/technologia/${a.dzial}/${a.slug}.mdx`, "utf8").replace(/^---[\s\S]*?\n---\n/, "");
const slowa = (s: string) => s.replace(/<[^>]*>/g, " ").replace(/[`*#|>\\{}[\]()-]/g, " ").split(/\s+/).filter((x) => /[a-ząćęłńóśźż]/i.test(x)).length;
const licz = (s: string, re: RegExp) => [...s.matchAll(re)].length;
const art = (a: TechArt) => w(a.title, artHref(a));

const obszar = (o: Obszar): Wezel[] => dzialyObszaru(o).map((d) => w(`${d.title} (${artsOf(d.slug, publicArts).length})`, dzialHref(d.slug), artsOf(d.slug, publicArts).map(art)));
const grupy = [...new Set(gcodes.map((g) => g.group))];
const tagiPubl = tagi.filter((t) => artsByTag(t.slug).length > 0);

const CZESCI: [string, Wezel[]][] = [
  ["Strona główna i strony wspólne", [
    w("Pulpit, strona główna", "/", [w("Wybór działu: trzy karty"), w("Jeden detal, od rysunku do pomiaru"), w("Zobacz, zanim przeczytasz: pole tolerancji, rzutowanie"), w("Policz i sprawdź od razu: kod, obroty, odchyłka pozycji"), w("Program, zanim trafi na maszynę"), w("Nowe artykuły"), w("Od czego zacząć i reszta serwisu")]),
    w("Kalkulator: frezowanie, toczenie, wiercenie, gwintowanie", "/kalkulator", [w("Wiertło pod gwint", "/kalkulator/otwor-pod-gwint"), w("Kalkulator czasu obróbki", "/kalkulator/czas-obrobki"), w("Kalkulator pasowań ISO 286", "/kalkulator/pasowania"), w("Kalkulator ugięcia", "/kalkulator/ugiecie"), w("Kalkulator rozszerzalności cieplnej", "/kalkulator/rozszerzalnosc"), w("Kalkulator cieczy obróbkowej", "/kalkulator/ciecz"), w("Karta kontroli cieczy", "/kalkulator/ciecz/karta"), w("Kalkulator trwałości ostrza", "/kalkulator/trwalosc")]), w(`Słownik CNC (${glossary.length} haseł)`, "/slownik", glossary.map((g) => w(g.term, hasloHref(g.anchor)))), w(`Fiszki (${FLASHCARDS.length} kart: Słownik, Wzory, Kody G i M)`, "/fiszki"), w("Wyszukiwarka", "/szukaj"),
    w("GCat Labs", "/labs", [...wpisy.map((x) => w(x.title, wpisHref(x))), w("Doświadczenie R10", "/labs/r10")]),
    w("Twój postęp", "/konto"), w("Bibliografia", "/bibliografia"), w("Regulamin", "/regulamin"), w("Polityka prywatności", "/polityka-prywatnosci"),
  ]],
  ["Obszar 1: Programowanie CNC", [
    w("Nauka", "/nauka", [w("Plan na 7 dni", "/nauka/start"), ...trackList.map((t) => w(`${t.title} (${trackStats(t.key).ready} z ${trackStats(t.key).total} lekcji)`, `/nauka/${t.key}`, t.modules.map((m) => w(`${m.id}. ${m.title}`, undefined, m.lessons.map((l) => w(`${l.id} ${l.title}${l.slug ? "" : " (w przygotowaniu)"}`, l.slug ? lessonHref(t.key, l.slug) : undefined))))))]),
    w(`Kody G i M (${gcodes.length} kart)`, "/kody", grupy.map((g) => w(g, undefined, gcodes.filter((x) => x.group === g).map((x) => w(`${x.code}: ${x.name}${x.hasArticle ? "" : " (karta krótka)"}`, `/kody/${x.slug}`))))),
    w("Symulator 2D/3D", "/symulator"),
    w(`Zadania (${exercises.length})`, "/zadania", exercises.map((e) => w(e.title, `/zadania/${e.slug}`))),
    w(`Gotowe programy (${PROGRAMS.length})`, "/programy", [...new Set(PROGRAMS.map((p) => p.category))].map((c) => w(c, undefined, PROGRAMS.filter((p) => p.category === c).map((p) => w(p.title, `/programy/${p.slug}`))))),
  ]],
  [`Obszar 2: Technologia (${artsObszaru("tech").length} artykułów)`, [w("Technologia", "/technologia", [...obszar("tech"), w(`Tematy, strony tagów (${tagiPubl.length})`, undefined, tagiPubl.map((t) => w(`${t.nazwa} (${artsByTag(t.slug).length})`, tagHref(t.slug))))])]],
  [`Obszar 3: Pomiar i jakość (${artsObszaru("pomiar").length} artykułów)`, [w("Pomiar i jakość", "/pomiar", [...obszar("pomiar"), ...POMIAR_PLAN.map((x) => w(`${x} (zapowiedź, bez strony)`))])]],
  ["Narzędzia redakcji (tylko konto GitHub z prawem zapisu, poza mapą strony)", [
    w("Edytor treści", "/edytor", [w("Karta kodu", "/edytor/kody/<slug>"), w("Hasło słownika", "/edytor/slownik/<kotwica>"), w("Artykuł", "/edytor/technologia/<dział>/<slug>"), w("Nowy artykuł", "/edytor/technologia/nowy"), w("Przegląd uwag", "/edytor/uwagi"), w("Dziennik zadań", "/edytor/zdarzenia")]),
    w("Rysownik", "/rysownik"), w("Tryb edycji", "/edycja"), w("Panel Keystatic", "/keystatic"),
  ]],
  ["Wyłączone razem z kontami (przełącznik w src/lib/funkcje.ts)", [w("Plan Pro", "/konto/pro"), w("Certyfikat ukończenia", "/konto/certyfikat/<ścieżka>")]],
];

const tabela = (o: Obszar) => dzialyObszaru(o).flatMap((d) => [`\n**${d.title}**\n`, "| Artykuł | Słowa | Grafiki | Programy | Suwaki i widżety | Źródła | Poziom | Stan |", "|---|---|---|---|---|---|---|---|",
  ...artsOf(d.slug, publicArts).map((a) => { const s = plik(a); return `| [${a.title}](${SITE}${artHref(a)}) | ${slowa(s)} | ${licz(s, /<(Diagram|Rys|Narzedzie3D)\b/g)} | ${licz(s, /<(Sim|Demo)\b/g)} | ${licz(s, /<(WzorSuwaki|DekoderISO|Widget)\b/g)} | ${a.sources.length} | ${levelName(a.poziom)} | ${a.stan} |`; })]);
const SITE = SITE_URL.startsWith("http://localhost") ? "https://gcat.pl" : SITE_URL, szkice = publicArts.filter((a) => a.stan === "szkic").length, bezArt = gcodes.filter((g) => !g.hasArticle);
const publiczne = CZESCI.slice(0, 4).reduce((s, [, n]) => s + ile(n), 0);

const md = `# GCat: mapa strony

Plik generowany poleceniem \`npm run mapa\` (skrypt \`scripts/mapa-strony.ts\`). Nie poprawiaj go ręcznie. Adresy dopisuje się do \`${SITE}\`.

## W liczbach

| Co | Ile |
|---|---|
| Strony publiczne w drzewku | ${publiczne} |
| Lekcje | ${trackList.map((t) => `${trackStats(t.key).ready} ${t.key}`).join(", ")} |
| Karty kodów | ${gcodes.length}, w tym ${bezArt.length} krótkich (bez pełnego artykułu) |
| Artykuły Technologii | ${artsObszaru("tech").length} w ${dzialyObszaru("tech").length} działach |
| Artykuły Pomiaru i jakości | ${artsObszaru("pomiar").length} w ${dzialyObszaru("pomiar").length} działach |
| Artykuły ze stanem „szkic” | ${szkice} z ${publicArts.length} |
| Zadania, gotowe programy | ${exercises.length}, ${PROGRAMS.length} |
| Hasła słownika, fiszki | ${glossary.length}, ${FLASHCARDS.length} |
| Wpisy Labs | ${wpisy.length} i doświadczenie R10 |
| Źródła w rejestrze | ${Object.keys(sources).length} |

## Drzewko

${CZESCI.map(([t, n]) => `### ${t}\n\n\`\`\`text\n${rysuj(n).join("\n")}\n\`\`\``).join("\n\n")}

## Artykuły: dane do audytu

Słowa liczone z treści MDX bez znaczników, więc wynik różni się trochę od \`audit:jezyk\`. Grafiki to rysunki i modele 3D razem.

### Technologia
${tabela("tech").join("\n")}

### Pomiar i jakość
${tabela("pomiar").join("\n")}

## Karty kodów bez pełnego artykułu

${bezArt.map((g) => `- [${g.code}: ${g.name}](${SITE}/kody/${g.slug})`).join("\n")}
`;
writeFileSync("docs/mapa-strony.md", md);
console.log(`docs/mapa-strony.md: ${md.split("\n").length} linii, ${publiczne} stron publicznych`);
