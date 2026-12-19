import type { Source } from "@/content/nauka/sources";
/** Lista źródeł pod kalkulatorem: opis, do czego służyło, i odnośnik. Dane przekazuje strona (komponent klienta nie wczytuje bibliografii). */
export interface ZrodloKalk { do: string; s: Pick<Source, "short" | "title" | "url"> }
export default function Zrodla({ z }: { z: ZrodloKalk[] }) {
  return (
    <section className="calc-card calc-src" aria-labelledby="kal-zr">
      <h2 id="kal-zr" className="calc-h">Źródła</h2>
      <ul>{z.map((x) => <li key={x.do}>{x.do}: {x.s.url ? <a href={x.s.url} target="_blank" rel="noopener noreferrer">{x.s.short}</a> : x.s.short}, „{x.s.title}”.</li>)}</ul>
    </section>
  );
}
