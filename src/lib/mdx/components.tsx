import type { ReactNode } from "react";
import type { MDXComponents } from "mdx/types";
import { ArcCalcLazy as ArcCalc, DekoderIsoLazy as DekoderIsoView, FragmentMaterialuLazy as FragmentMaterialu, RijCalcLazy as RijCalc, WyborMaterialuLazy as WyborMaterialu } from "@/components/mdx-lazy";
import { diagrams } from "@/components/diagrams";
import WzorView from "@/components/Wzor";
import type { WzorSuwakiProps } from "@/components/WzorSuwaki";
import { Narzedzie3DLazy as Narzedzie3DView, WzorSuwakiLazy as WzorSuwakiView } from "@/components/mdx-lazy";
import { progHash } from "@/lib/progHash";
import { FigEdit } from "@/components/edycja/EditMode";
import JogDemo from "@/components/lesson/JogDemo";
import { rich } from "@/components/Rich";
import Rys from "@/components/rys/Rys";
import { rysBySlug } from "@/components/rys/registry";
import { SimClientLazy as SimClient } from "@/components/mdx-lazy";
import SortTable from "@/components/ui/SortTable";
import Term from "@/components/ui/Term";
import { simHref, type SimLink } from "@/lib/simLink";
import type { ModelId } from "@/components/narzedzie3d/Narzedzie3D";
import type { ZrodloSkrot } from "@/components/materialy/WyborMaterialu";
import { GRUPY, ZAKLADKI, zrodlaGrupy } from "@/lib/materialy";
import { sources } from "@/content/nauka/sources";

/*
  Komponenty dostępne w treści MDX (karty kodów). Każdy renderuje ten sam HTML co odpowiadający mu blok
  w Article.tsx — poza <Sim> i <Demo>: na karcie to animacja z przyciskiem „Otwórz w symulatorze”
  (paczka Z b, decyzja 7 audytu kart), a lekcje (Article.tsx) mają pełny warsztat jak dotąd. Istniejące komponenty strony (Term, rysunki,
  SimClient, kalkulatory) są tylko używane — bez zmian. Podpisy i tytuły (atrybuty) idą przez rich(),
  jak dziś; plugin remark sprawdza w nich markery [[…]] przy buildzie.
*/

type Mode = "mill" | "lathe";

/** <Diagram id="g01" /> — rysunek z rejestru diagrams.tsx (blok `diagram`). */
export function Diagram({ id }: { id: string }) {
  return <div>{diagrams[id]?.()}<FigEdit kind="diagram" id={id} /></div>;
}

/** <Rys id="nazwa" /> — rysunek z rysownika (content/rysunki/<nazwa>.yaml). */
export function RysBlock({ id }: { id: string }) {
  const fig = rysBySlug(id);
  return fig ? <div><Rys fig={fig} /><FigEdit kind="rys" id={id} /></div> : null;
}

/** <Obraz src="/rysunki/plik.png" alt="…" caption="…" /> — obraz wgrany przez Keystatic do public/rysunki/. */
export function Obraz({ src, alt, caption }: { src: string; alt?: string; caption?: string }) {
  // eslint-disable-next-line @next/next/no-img-element -- plik statyczny o nieznanych wymiarach, bez optymalizacji
  return <figure className="grid gap-1"><img src={src} alt={alt ?? ""} />{caption && <figcaption className="cap">{rich(caption)}</figcaption>}</figure>;
}

/** <Note kind="tip|warn|info">tekst</Note> (blok `note`). */
export function Note({ kind, children }: { kind: "tip" | "warn" | "info"; children?: ReactNode }) {
  return <div role="note" className={`note note-${kind}`}>{children}</div>;
}

/** <Rozwin tytul="…">bloki</Rozwin> — część zwinięta na starcie: teoria „Dla zaawansowanych” albo odpowiedź na pytanie (decyzja 2026-12-19). Natywne <details>: treść jest w HTML. */
export function Rozwin({ tytul, children }: { tytul: string; children?: ReactNode }) {
  return <details className="rozwin"><summary>{tytul}</summary><div className="rozwin-tr">{children}</div></details>;
}

/** <Code caption="…">```…```</Code> — program do przeczytania (blok `code`); `src` wstawia plugin z bloku ```. */
export function Code({ src, caption }: { src: string; caption?: string }) {
  return <figure className="grid gap-1"><pre tabIndex={0} className="syntax">{src}</pre>{caption && <figcaption className="cap">{rich(caption)}</figcaption>}</figure>;
}

/** Widok startowy pokazu: widok="3d" (wiercenie, gwintowanie — z góry otwór to tylko punkt); domyślnie 2D. */
const widokSim = (w?: string) => (w === "3d" ? "3d" : undefined);

/** <Sim mode caption widok?>```…```</Sim> — edytowalny symulator (blok `sim`). Komponent symulatora bez zmian. */
export function Sim({ src, mode, caption, name, widok }: { src: string; mode?: Mode; caption?: string; name?: string; widok?: string }) {
  // na karcie: animacja jak <Demo> + „Otwórz w symulatorze” (paczka Z b, decyzja 7 audytu kart); podpis pod animacją
  return (
    <figure className="grid gap-2 demo-fig" data-prog={progHash(src)}>
      <SimClient initial={src} mode={mode ?? "mill"} showcase autoplay="wide" controls editable={false} view={widokSim(widok)} />
      <OpenInSim src={src} mode={mode ?? "mill"} name={name} />
      {caption && <figcaption className="cap">{rich(caption)}</figcaption>}
    </figure>
  );
}

/** <Demo mode title caption>```…```</Demo> — animacja bez edycji (blok `demo`). */
export function Demo({ src, mode, title, caption, widok }: { src: string; mode?: Mode; title?: string; caption?: string; widok?: string }) {
  return (
    <figure className="grid gap-2 demo-fig" data-prog={progHash(src)}>
      {title && <figcaption className="demo-title">{rich(title)}</figcaption>}
      <SimClient initial={src} mode={mode ?? "mill"} showcase autoplay="wide" controls editable={false} view={widokSim(widok)} />
      <OpenInSim src={src} mode={mode ?? "mill"} name={title} />
      {caption && <figcaption className="cap">{rich(caption)}</figcaption>}
    </figure>
  );
}

/** <Wzor f="…" legend="…" caption="…" kind? /> — wzór w ramce z legendą albo obliczenie (standard treści 2026-11-22). */
export function Wzor({ f, legend, caption, kind }: { f: string; legend?: string; caption?: string; kind?: string }) {
  return <WzorView f={f} legend={legend} caption={caption} kind={kind} />;
}

/** Przycisk „Otwórz w symulatorze” pod animacją — ten sam program w pełnym warsztacie (`/symulator?kod=…`). */
export function OpenInSim({ name, ...p }: SimLink) {
  return (
    <p className="sim-open">
      <a className="btn ghost" href={simHref({ ...p, name: name?.replace(/\[\[([^|\]]*\|)?([^\]]*)\]\]/g, "$2") })}>
        Otwórz w symulatorze <span aria-hidden>↗</span>
      </a>
      <span>edycja, widok 3D, narzędzia i materiał</span>
    </p>
  );
}

/** <DekoderISO kod="CNMG 120408" /> — oznaczenie płytki wg ISO 1832, klik w znak (blok `dekoderIso`, V3.2a). */
export function DekoderISO({ kod }: { kod?: string }) {
  return <DekoderIsoView kod={kod} />;
}

/** <WzorSuwaki f oblicz zmienne …> — wzór z suwakami i wynikiem na żywo (blok `wzorSuwaki`, V3.3a). */
export function WzorSuwaki(p: WzorSuwakiProps) {
  return <WzorSuwakiView {...p} />;
}

/** Skróty i adresy źródeł kart materiałów — liczone na serwerze, żeby rejestr źródeł nie trafiał do klienta. */
function zrodlaMaterialow(): Record<string, ZrodloSkrot> {
  const ids = new Set(GRUPY.flatMap(zrodlaGrupy));
  return Object.fromEntries([...ids].map((id) => [id, { short: sources[id]?.short ?? id, url: sources[id]?.url }]));
}

/** <Widget id="rij|arc|jog|materialy" /> (blok `widget`). `materialy` — przewodnik po materiałach obrabianych (dział Materiały);
    z `grupa` i `zakladka` — fragment: jedna zakładka jednej grupy z tych samych danych (porządki 2026-11-29). */
export function Widget({ id, grupa, zakladka }: { id: "rij" | "arc" | "jog" | "materialy"; grupa?: string; zakladka?: string }) {
  if (id === "materialy") {
    const g = GRUPY.find((x) => x === grupa?.toUpperCase());
    const t = ZAKLADKI.find((x) => x.k === zakladka)?.k;
    return g && t ? <FragmentMaterialu g={g} tab={t} zrodla={zrodlaMaterialow()} /> : <WyborMaterialu zrodla={zrodlaMaterialow()} />;
  }
  return id === "jog" ? <JogDemo /> : <div id="kalkulator-zamiany-r-i-j">{id === "arc" ? <ArcCalc /> : <RijCalc />}</div>;
}

/** Podpis tabeli jako zwykły tekst (aria-label): bez markerów [[…|…]] i znaczników **. */
const texPlainCap = (c: string) => c.replace(/\[\[(?:[^|\]]*\|)?([^\]]*)\]\]/g, "$1").replace(/\*\*|`/g, "");

/** <Table caption="…"> wokół tabeli GFM (blok `table`); plugin owija nią każdą tabelę i dodaje klasy oraz data-label. Podpis nad tabelą (Z a).
    `sort="true"` — sortowanie kliknięciem w nagłówek kolumny (porównania w Technologii).
    `uklad="liczby"` — tabela liczb: na telefonie zostaje tabelą (wzór 2026-12-07, docs/standard-ui.md). */
export function Table({ caption, sort, uklad, children }: { caption?: string; sort?: string; uklad?: string; children?: ReactNode }) {
  const inner = sort === "true" ? <SortTable>{children}</SortTable> : children;
  // uklad="liczby": przewijany w bok obszar tabeli — dostępny z klawiatury (axe: scrollable-region-focusable) i nazwany podpisem
  if (uklad === "liczby") return (
    <figure className="grid gap-1 tbl-num-fig">
      {caption && <figcaption className="cap">{rich(caption)}</figcaption>}
      <div className="tbl-num-wrap" tabIndex={0} role="region" aria-label={caption ? texPlainCap(caption) : "Tabela"}>{inner}</div>
    </figure>
  );
  return <figure className="grid gap-1">{caption && <figcaption className="cap">{rich(caption)}</figcaption>}<div className="overflow-x-auto">{inner}</div></figure>;
}

/** <Kolor k="g00|g01|g02|akcent|blad">tekst</Kolor> — wyróżnienie kolorem z gotowego zestawu (kolory ruchów jak w symulatorze). */
export function Kolor({ k, children }: { k: "g00" | "g01" | "g02" | "akcent" | "blad"; children?: ReactNode }) {
  return <span className={`kolor kolor-${k}`}>{children}</span>;
}

/** <Narzedzie3D id="noz-tokarski-zewnetrzny" caption="…" /> — obracany model narzędzia z parametrami, przekrojem i numerami części (blok `narzedzie3d`, V3.5c). */
export function Narzedzie3D({ id, caption }: { id: ModelId; caption?: string }) {
  return <Narzedzie3DView id={id}>{caption ? rich(caption) : null}</Narzedzie3DView>;
}

export const mdxComponents = { Term, Diagram, Rys: RysBlock, Obraz, Note, Rozwin, Code, Sim, Demo, Widget, Table, Kolor, Wzor, DekoderISO, WzorSuwaki, Narzedzie3D } satisfies MDXComponents;

export { componentNames, diagramIds } from "./names";
