/*
  Strona główna (2026-12-08): producenci i normy z bibliografii jako jedna przewijana linia — w miejscu, gdzie strony
  firm pokazują logotypy. Wcześniej siatka ~40 nazw zajmowała cały ekran telefonu. Czysty CSS (klasy mq-* z pulpit.css):
  dwie kopie listy, druga ukryta dla czytników; najechanie lub fokus zatrzymuje pas, „ogranicz ruch” — lista przewijana palcem.
*/
import { pl } from "@/lib/plural";

function Row({ authors, copy }: { authors: string[]; copy?: boolean }) {
  return (
    <ul className="mq-row src-row" aria-hidden={copy || undefined}>
      {authors.map((a) => <li key={a} className="src-it">{a}</li>)}
    </ul>
  );
}

export default function SourcesMarquee({ authors, n }: { authors: string[]; n: number }) {
  return (
    <section className="src-mq" aria-labelledby="src-mq-t">
      <p id="src-mq-t" className="src-mq-k">Treści oparte na dokumentacji producentów i normach · {pl(n, "pozycja", "pozycje", "pozycji")} w bibliografii</p>
      <div className="mq src-mq-band" tabIndex={0} aria-label={`Wydawcy w bibliografii: ${authors.length}`}>
        <div className="mq-track src-mq-track"><Row authors={authors} /><Row authors={authors} copy /></div>
      </div>
    </section>
  );
}
