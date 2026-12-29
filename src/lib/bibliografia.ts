import { sourceDoc, sources, type Source } from "@/content/nauka/sources";
import { glossary } from "@/lib/content";
import { flat, lessonHref, type Track } from "@/lib/course";
import { gcodes } from "@/lib/gcodes";
import { hasloHref } from "@/lib/glossaryIndex";
import { KALKULATORY } from "@/lib/kalkulatory";
import { ZRODLA_KALK } from "@/lib/kalkulatory-zrodla";
import { wpisHref, wpisy } from "@/lib/labs";
import { GRUPY, MATERIALY, PRZEWODNIK, zrodlaGrupy, zrodlaMaterialu } from "@/lib/materialy";
import { artHref, obszarDzialu, publicArts } from "@/lib/technologia";
import type { CytatBib, DaneBib, MiejsceBib, PozycjaBib, RodzajZrodla } from "./bibliografia-typy";

/*
  Bibliografia serwisu (/bibliografia, audyt, paczka 7b): rejestr `content/nauka/sources.ts` i odwrócony spis cytowań z lekcji, kart
  kodów, artykułów, słownika, Labs i kalkulatorów. Tylko po stronie serwera: komponent klienta dostaje gotowe dane i typy z
  `bibliografia-typy.ts`. Nowe miejsce z polem `sources` trzeba dopisać w `zbierz()`; test pilnuje, że każde źródło jest gdzieś cytowane.
*/

const STEROWANIE = /^(FANUC|Siemens|Haas Automation|EMCO|Mazak|DMG|Hurco|Chiron|OPTIMUM|OTMT)/;
const NORMY = /^(ISO|DIN|VDI|NIST|USPTO|Bureau of Indian|Sejm|Norma branżowa|Naczelny Dyrektor|Plakat GD&T|Health and Safety|Occupational Safety|Canadian Centre)/;
const PRASA = /Machine Shop|^Production Machining|Cutting Tool Engineering|Quality Magazine|^The Machinist|^The Engineer|Metalworking|Machine Design|Milacron|^Edmund Isakov|^AMESWeb|^Engineering ToolBox|^MFGRobots|^eFunda|^GD&T Basics|^Bolt Science|^CADEM|MorekTECH|^ZEISS Quality|^ASM International|^J\. Ball/;
const UCZELNIE = /Politechnik|Uniwersytet|Akademi|AGH|Universit|University|NPTEL|ORE\)|MEN\)|Washington State|^R\. Kuryjański|^B\. Storch|^K\. Jemielniak|^Kazimierz Zaleski|^Industrial Press|Gutenberg|^Andrzej Zych|^Antoni Świć|^Elżbieta Meller|^Geoffrey Boothroyd|^Stanisław Gil|^Zbigniew Humienny$|^Andrzej Jardzioch/;
/** Zapis autora nie rozstrzyga: praca naukowa z nazwą uczelni albo producent z nazwiskiem. */
const WYJATKI: Record<string, RodzajZrodla> = {
  ...Object.fromEntries(["shamoto-drgania", "silva-304-wior", "boswell-mql", "dobrzynski-pcbn-zuzycie", "mechanik-frezowanie-alsi10mg", "zak-grzesik-2017", "matuszewski-nosnosc", "grzesik-topografia-2015", "polsl-hss-weglik", "wat-skrawalnosc", "iwasinska-dobor-2014", "sirris-moment"].map((id) => [id, "badania" as const])),
  ...Object.fromEntries(["unist-mql", "titan-nawiertaki", "mitutoyo-y145-2018", "mitutoyo-kompendium-pl", "castrol-problemy-cieczy"].map((id) => [id, "producenci" as const])),
  "stfc-kriogenika": "normy",
};
/** Kilku autorów z nazwiska albo czasopismo: artykuł naukowy. */
const BADANIA = /^(\p{Lu}[\p{L}.’'-]* ?)+,|i in\.|Journal|PubMed|Mechanik|^(M\. S\. Carrilero|B\. N\. J\. Persson|S\. Kesriklioglu|Tony Schmitz|E\. Shamoto|Thejas|Olga Iwasińska|Z\. Humienny|K\. Żak|W\. Grzesik)/u;

export function rodzajZrodla(s: Pick<Source, "id" | "author">): RodzajZrodla {
  const a = s.author;
  return WYJATKI[s.id] ?? (NORMY.test(a) ? "normy" : STEROWANIE.test(a) ? "sterowanie" : PRASA.test(a) ? "prasa" : UCZELNIE.test(a) ? "uczelnie" : BADANIA.test(a) ? "badania" : "producenci");
}

interface Odwolanie { id: string; where: string; loc?: string; url?: string }

function zbierz() {
  const miejsca: MiejsceBib[] = [], cytaty: Record<string, CytatBib[]> = {}, adresy: { id: string; url: string; href: string }[] = [];
  const dodaj = (m: MiejsceBib, odw: readonly Odwolanie[] | undefined) => {
    if (!odw?.length) return;
    let n = miejsca.findIndex((x) => x.href === m.href);
    if (n < 0) n = miejsca.push(m) - 1;
    for (const o of odw) {
      if (o.url) adresy.push({ id: o.id, url: o.url, href: m.href });
      const l = (cytaty[o.id] ??= []);
      if (!l.some((x) => x[0] === n && x[1] === o.where)) l.push(o.loc ? [n, o.where, o.loc] : [n, o.where]);
    }
  };
  for (const t of ["frezowanie", "toczenie"] as Track[]) for (const l of flat(t)) if (l.doc && l.slug) dodaj({ k: "lekcja", href: lessonHref(t, l.slug), t: `${l.id} ${l.title}` }, l.doc.sources);
  for (const g of gcodes) dodaj({ k: "kod", href: `/kody/${g.slug}`, t: `${g.code} ${g.name}` }, g.sources);
  for (const a of publicArts) dodaj({ k: obszarDzialu(a.dzial) === "pomiar" ? "pomiar" : "technologia", href: artHref(a), t: a.title }, a.sources);
  // przewodnik materiałów ma własne dane (lib/materialy.ts); do artykułu trafia tylko źródło, którego nie ma w jego polu `sources`
  const mat = publicArts.find((a) => artHref(a) === PRZEWODNIK)!;
  const zGrup = GRUPY.flatMap((g) => zrodlaGrupy(g).map((id) => ({ id, g }))).concat(MATERIALY.flatMap((m) => zrodlaMaterialu(m).map((id) => ({ id, g: m.group }))));
  for (const id of new Set(zGrup.map((x) => x.id))) if (!mat.sources.some((s) => s.id === id)) {
    const g = [...new Set(zGrup.filter((x) => x.id === id).map((x) => x.g))];
    dodaj({ k: "technologia", href: PRZEWODNIK, t: mat.title }, [{ id, where: `dane doboru dla ${g.length > 1 ? "grup" : "grupy"} ${g.join(", ")}` }]);
  }
  for (const h of glossary) dodaj({ k: "haslo", href: hasloHref(h.anchor), t: h.term.split(" — ")[0] }, h.sources);
  for (const k of KALKULATORY) dodaj({ k: "kalkulator", href: k.href, t: k.title }, ZRODLA_KALK[k.href]?.map((x) => ({ id: x.id, where: x.do })));
  for (const w of wpisy) dodaj({ k: "labs", href: wpisHref(w), t: w.title }, w.sources);
  return { miejsca, cytaty, adresy };
}

let cache: { dane: DaneBib; cytaty: Record<string, CytatBib[]>; /** własne odnośniki cytowań (konkretna strona dokumentu) */ adresy: { id: string; url: string; href: string }[] } | null = null;
/** Źródła od najczęściej cytowanych (liczba stron, potem nazwa) i pełny spis cytowań. */
export function bibliografia() {
  if (cache) return cache;
  const { miejsca, cytaty, adresy } = zbierz();
  const zrodla = Object.values(sources).map((s): PozycjaBib => ({
    id: s.id, s: s.short, d: sourceDoc(s), r: rodzajZrodla(s),
    ...(s.control ? { c: s.control } : {}), ...(s.note ? { n: s.note } : {}), ...(s.url ? { u: s.url } : {}), ...(s.url && s.accessed ? { w: s.accessed } : {}),
    m: [...new Set((cytaty[s.id] ?? []).map((c) => c[0]))],
  })).sort((a, b) => b.m.length - a.m.length || a.s.localeCompare(b.s, "pl"));
  return (cache = { dane: { zrodla, miejsca }, cytaty, adresy });
}
