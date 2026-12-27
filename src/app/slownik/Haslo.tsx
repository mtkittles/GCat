import Symbole from "@/components/Symbole";
import type { GlossaryEntry } from "@/lib/content";

/* Części hasła wspólne dla karty w słowniku (klient) i strony hasła (serwer). */

/** „ae — szerokość skrawania” → symbol i nazwa osobno; pozostałe hasła bez zmian. */
export function Title({ term }: { term: string }) {
  const m = term.match(/^(\S{1,3}) — (.+)$/);
  return m ? <><span className="gl-sym">{m[1]}</span> {m[2]}</> : <>{term}</>;
}

/** Nazwy zamienne bez powtórzeń tytułu („n — obroty wrzeciona” nie pokazuje „n”, „3+2 (obróbka pozycjonowana)” nie pokazuje „3+2”). */
export function zamienne(e: Pick<GlossaryEntry, "term" | "aliases">): string[] {
  const own = new Set(e.term.split(/ — | \(|\)/).concat(e.term).map((t) => t.trim().toLocaleLowerCase("pl")).filter(Boolean));
  return e.aliases.filter((a) => !own.has(a.trim().toLocaleLowerCase("pl")));
}

/** Wzory z objaśnieniem symboli i przykładem. */
export function Wzory({ e }: { e: Pick<GlossaryEntry, "formulas"> }) {
  return <>{e.formulas?.map((f) => (
    <div key={f.expr} className="gl-formula">
      <p className="gl-expr"><Symbole t={f.expr} /></p>
      {f.where.length > 0 && (
        <ul className="gl-where">
          {f.where.map((w) => {
            // „symbol — znaczenie, jednostka” (symbol do 6 znaków, np. D_otw, albo para „D_m, D_c”); wiersz bez myślnika to uwaga do wzoru
            const m = w.match(/^(\S{1,6}(?:, \S{1,4})?) — (.+)$/);
            return m ? <li key={w}><b><Symbole t={m[1]} /></b><span>{m[2]}</span></li> : <li key={w} className="is-note"><span>{w}</span></li>;
          })}
        </ul>
      )}
      {f.example && <p className="gl-ex"><b>Przykład.</b> {f.example}</p>}
    </div>
  ))}</>;
}
