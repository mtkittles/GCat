import Link from "next/link";
import { pl } from "@/lib/plural";

/*
  Strona główna: najczęściej cytowane źródła w jednym stałym wierszu (paczka 7, 2026-12-27). Wcześniej przewijał się tu pas
  z ponad 60 nazwami. Lista z `najmocniejsi()` w wydawcy.ts, liczba pozycji z bibliografii serwisu.
*/
export default function Zrodla({ nazwy, n }: { nazwy: string[]; n: number }) {
  return (
    <section className="src-mq" aria-labelledby="src-mq-t">
      <p id="src-mq-t" className="src-mq-k">Najczęściej cytowani wydawcy z {pl(n, "pozycji", "pozycji", "pozycji")} bibliografii</p>
      <ul className="src-row">{nazwy.map((a) => <li key={a} className="src-it">{a}</li>)}</ul>
      <Link href="/bibliografia" className="src-mq-l">Zobacz bibliografię</Link>
    </section>
  );
}
