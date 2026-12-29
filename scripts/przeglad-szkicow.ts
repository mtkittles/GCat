/*
  przeglad:szkice — lista kontrolna przeglądu artykułów Technologii w stanie „szkic” (decyzja 2026-12-08:
  przegląd szkiców dział po dziale, potem przycisk „Oznacz jako sprawdzony”). Uruchom: npm run przeglad:szkice
  Wynik: docs/przeglad-szkicow/README.md (spis i instrukcja) + jeden plik na dział.
  Plik generowany — po zmianie treści uruchom skrypt ponownie; zaznaczenia [x] zrób w kopii albo w PR, nie tutaj.
*/
import { artHref } from "../src/lib/technologia";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { flat, lessonHref, type Track } from "@/lib/course";
import { loadContent, splitFrontmatter, type ArtykulEntry } from "@/lib/mdx/loader";
import { mdxPrograms } from "@/lib/mdx/programs";
import { stanSprawdzenia } from "@/lib/odcisk";
import { sources } from "@/content/nauka/sources";
import { pl } from "@/lib/plural";

const SITE = "https://gcat.pl";
const OUT = "docs/przeglad-szkicow";
/** Wartość z jednostką — jak w audit:technologia (LICZBA) + liczba z „×” lub zakresem. */
const LICZBA = /\d+(?:[,.]\d+)?\s?(?:mm|m\/min|obr\/min|mm\/min|mm\/obr|µm|°|HV|HRC|%|kW|Nm|N\/mm²|Hz|bar|MPa|N)(?![\p{L}])|\d\s?×\s?\p{L}|\d\s?[–-]\s?\d|\d+(?:,\d+)?\s?(?:razy|krotn)/u;
/** Słowa, których standard treści każe unikać bez źródła (CLAUDE.md, zasada 1). */
const MOCNE = /\b(zawsze|nigdy|wyłącznie|każd[aye]j? sterowani\w*|na każdej|bez wyjątku|jedyn[aey])\b/iu;

/** Tekst artykułu bez programów i komponentów, z tabelami jako wierszami; dymki [[…|etykieta]] → etykieta. */
function zdania(body: string): string[] {
  const t = body
    .replace(/```[\s\S]*?```/g, "")
    .replace(/\\\[\\\[([^\]|]+)\|([^\]]+)\]\]/g, "$2").replace(/\\\[\\\[([^\]]+)\]\]/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/\\\{#[^}]+\}/g, "").replace(/\\([{}[\]&_*<>])/g, "$1");
  const out: string[] = [];
  for (const raw of t.split("\n")) {
    const l = raw.trim();
    if (!l || l.startsWith("#") || /^<\/?[A-Z]/.test(l) && !/\scaption="/.test(l)) continue;
    if (l.startsWith("|")) {
      if (/^\|[\s:|-]+\|$/.test(l)) continue;
      out.push("Tabela: " + l.replace(/^\||\|$/g, "").split("|").map((c) => c.trim()).join(" · "));
      continue;
    }
    const cap = /\scaption="([^"]+)"/.exec(l);
    const txt = cap ? `Podpis: ${cap[1]}` : l.replace(/^[*-]\s+/, "").replace(/\*\*/g, "");
    out.push(...txt.split(/(?<=[.!?])\s+(?=[A-ZĄĆĘŁŃÓŚŹŻ])/u));
  }
  return out.map((s) => s.trim()).filter(Boolean);
}

const krotko = (s: string, n = 160) => (s.length > n ? s.slice(0, n - 1).trimEnd() + "…" : s);

function sekcja(a: ArtykulEntry): string {
  const d = a.data;
  const body = splitFrontmatter(readFileSync(a.file, "utf8"))!.body;
  const zd = zdania(body);
  const liczby = zd.filter((s) => LICZBA.test(s));
  const mocne = zd.filter((s) => MOCNE.test(s));
  const progs = mdxPrograms(body).length;
  const rys = (body.match(/<(Diagram|Rys)\b/g) ?? []).length;
  const wzory = (body.match(/<Wzor\b/g) ?? []).length;
  const href = artHref(d);
  const L: string[] = [];
  L.push(`### ${d.title}`, "");
  L.push(`[Strona](${SITE}${href}) · [Edytor](${SITE}/edytor/technologia/${d.dzial}/${d.slug}) · dodano ${d.dodano} · poziom ${d.poziom}${d.plan === "pro" ? " · **Pro**" : ""}`, "");
  L.push(`**Źródła (${d.sources.length})**`, "");
  for (const s of d.sources) {
    const r = sources[s.id];
    const link = r?.url ? ` — [otwórz](${r.url})` : "";
    L.push(`- ${r ? `${r.author}: ${r.title}${r.edition ? ` (${r.edition})` : ""}` : s.id}${link}  `, `  potwierdza: ${krotko(s.where.replace(/\s+/g, " "), 220)}`);
  }
  L.push("", "**Do sprawdzenia**", "");
  if (liczby.length) {
    L.push(`- [ ] Wartości liczbowe zgodne ze źródłami (${pl(liczby.length, "miejsce", "miejsca", "miejsc")}):`);
    for (const s of liczby) L.push(`  - ${krotko(s, 200)}`);
  } else L.push("- Wartości liczbowe: brak w tekście.");
  if (mocne.length) {
    L.push(`- [ ] Stanowcze sformułowania — czy źródło je potwierdza, czy złagodzić (${pl(mocne.length, "zdanie", "zdania", "zdań")}):`);
    for (const s of mocne) L.push(`  - ${krotko(s, 200)}`);
  }
  if (wzory) L.push(`- [ ] Wzory (${wzory}): oznaczenia i jednostki jak w źródle, przykład liczbowy przeliczony.`);
  if (progs) L.push(`- [ ] Programy (${progs}): parser i walidator przechodzą (sprawdza audyt) — oceń sens technologiczny: kolejność, dojazdy, parametry.`);
  L.push(rys ? `- [ ] Rysunki (${rys}): zgodne z tekstem, oznaczenia jak w treści.` : "- [ ] Brak rysunku — czy jest potrzebny?");
  L.push("- [ ] Język: zrozumiały dla operatora, bez skrótów bez objaśnienia.");
  L.push("- [ ] **Decyzja:** na końcu artykułu „Oznacz jako sprawdzony” (tryb edycji) albo uwagi do poprawy.", "");
  return L.join("\n");
}

async function main() {
  const lessons = (["frezowanie", "toczenie"] as Track[]).flatMap((t) => flat(t).filter((l) => l.doc && l.slug).map((l) => ({ id: l.id, href: lessonHref(t, l.slug!) })));
  const c = await loadContent("content", { lessonIds: new Set(lessons.map((l) => l.id)) });
  const { dzialy, artykuly } = c.technologia;
  mkdirSync(OUT, { recursive: true });
  const spis: string[] = [];
  let razem = 0;
  for (const dz of dzialy) {
    const lista = artykuly.filter((a) => a.data.dzial === dz.slug && stanSprawdzenia(a.data, a.src).stan === "szkic").sort((a, b) => a.data.order - b.data.order);
    if (!lista.length) continue;
    razem += lista.length;
    const plik = `${dz.slug}.md`;
    writeFileSync(`${OUT}/${plik}`, [
      `# Przegląd szkiców — ${dz.title}`, "",
      `Plik generowany: \`npm run przeglad:szkice\`. Artykułów w stanie „szkic”: ${lista.length}. Spis i instrukcja: [README](README.md).`, "",
      ...lista.map(sekcja),
    ].join("\n"));
    spis.push(`| [${dz.title}](${plik}) | ${lista.length} | ${lista.map((a) => a.data.title).join(", ")} |`);
  }
  writeFileSync(`${OUT}/README.md`, [
    "# Przegląd szkiców Technologii", "",
    `Plik generowany: \`npm run przeglad:szkice\` (skrypt \`scripts/przeglad-szkicow.ts\`). Artykułów do przeglądu: **${razem}**.`, "",
    "Artykuł ma napis „szkic”, dopóki autor go nie sprawdzi. Potem w tym miejscu stoi data sprawdzenia. Gdy później zmieni się liczba, wzór, program albo źródło, artykuł wraca na tę listę.", "",
    "## Jak przejrzeć artykuł", "",
    "1. Otwórz plik działu poniżej (na telefonie: GitHub → ten katalog).",
    "2. Przy artykule kliknij **Strona** — czytasz artykuł tak, jak widzi go czytelnik.",
    "3. Idź po liście „Do sprawdzenia”. Wartości liczbowe porównaj ze źródłem (link **otwórz** przy źródle; strony Sandvik otwierają się w przeglądarce).",
    "4. Wszystko się zgadza → włącz tryb edycji (stopka → **Tryb edycji**) i na końcu artykułu dotknij **Oznacz jako sprawdzony**. Data pojawi się na stronie po 2–3 minutach.",
    "5. Coś nie gra → zapisz uwagę (numer działu, artykuł, zdanie) i przekaż w czacie — poprawię w osobnej paczce.", "",
    "Audyty sprawdzają automatycznie: źródła z rejestru, programy (parser i walidator), odnośniki, dymki, sekcje szablonu. Przegląd dotyczy tego, czego automat nie oceni: czy liczba i zdanie zgadzają się ze źródłem i z praktyką.", "",
    "## Działy", "",
    "| Dział | Szkice | Artykuły |", "|---|---|---|",
    ...spis, "",
  ].join("\n"));
  console.log(`przegląd szkiców: ${razem} artykułów w ${spis.length} działach → ${OUT}/`);
}

main();
