import Link from "next/link";
import type { ZrodloKalk } from "@/lib/kalkulatory-zrodla";
/** Lista źródeł pod kalkulatorem: opis, do czego służyło, i odnośnik. Dane przekazuje strona (komponent klienta nie wczytuje bibliografii). */
export default function Zrodla({ z }: { z: ZrodloKalk[] }) {
  return (
    <section className="calc-card calc-src" aria-labelledby="kal-zr">
      <h2 id="kal-zr" className="calc-h">Źródła</h2>
      <ul>{z.map((x) => <li key={x.do}>{x.do}: {x.s.url ? <a href={x.s.url} target="_blank" rel="noopener noreferrer">{x.s.short}</a> : x.s.short}, „{x.s.title}”.</li>)}</ul>
      <p className="calc-src-bib"><Link href="/bibliografia?dzial=kalkulator">Źródła wszystkich kalkulatorów</Link></p>
    </section>
  );
}
