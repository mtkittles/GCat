import Link from "next/link";
import { czyKopia } from "@/lib/bibliografia-typy";
import { sourceDoc, sources } from "@/content/nauka/sources";

/*
  Lista źródeł — wspólna dla lekcji, kart kodów i artykułów Technologii. Każdy wpis: dokument (wydanie, numer),
  co potwierdza, miejsce (rozdział i strona; bez wiersza, gdy jeszcze nieustalone — braki wylicza
  audit:nauka), uwaga dla czytelnika (`note`, bez notatek redakcji `internal`) i link z datą dostępu.
  Decyzja Łukasza 2026-11-29: źródła wszędzie domyślnie zwinięte i zwarte — jeden pasek „Źródła · liczba ·
  skróty nazw” (nagłówek w <summary>, kotwica spisu treści zostaje), po rozwinięciu lista bez kart.
  Bez JS działa tak samo (natywne <details>).
*/

export interface SourceRef { id: string; where: string; loc?: string; url?: string }

export default function SourceList({ items, id = "zrodla" }: { items: SourceRef[]; id?: string }) {
  if (!items.length) return null;
  const names = [...new Set(items.map((s) => sources[s.id]?.short ?? s.id))];
  return (
    <section className="ls-src" aria-labelledby={id}>
      <details className="ls-src-more">
        <summary>
          <h2 id={id}>Źródła <span className="ls-src-n">{names.length}</span></h2>
          <span className="ls-src-names">{names.join(" · ")}</span>
        </summary>
        <ul className="ls-src-list">
          {items.map((s) => {
            const src = sources[s.id];
            const url = s.url || src?.url;
            return (
              <li key={s.id + s.where} className="ls-src-item">
                <span className="ls-src-head"><b>{src?.short ?? s.id}</b>{src && <span className="ls-src-doc"> — {sourceDoc(src)}{src.control && `, ${src.control}`}</span>}</span>
                <span className="ls-src-where">{s.where}</span>
                {(s.loc || s.url || url || src) && (
                  <span className="ls-src-meta">
                    {(s.loc || s.url) && <span>{s.loc || "strona pod linkiem"}</span>}
                    {url && <a href={url} target="_blank" rel="noopener noreferrer">{czyKopia(url) ? "Otwórz kopię w Internet Archive ↗" : "Otwórz ↗"}{src?.accessed && <small> dostęp {src.accessed}</small>}</a>}
                    {src && <Link className="ls-src-bib" href={`/bibliografia#${s.id}`} prefetch={false}>W bibliografii</Link>}
                  </span>
                )}
                {src?.note && <span className="ls-src-note">{src.note}</span>}
              </li>
            );
          })}
        </ul>
      </details>
    </section>
  );
}
