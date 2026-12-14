"use client";
import TermPop from "@/components/ui/TermPop";
import { motionClass } from "@/lib/motionClass";
import { richDane, RICH_RE } from "./rich-dane";

/**
 * `rich()` dla komponentów klienta — ten sam zapis co `Rich.tsx`, ale wzory i dymki z danych policzonych na serwerze
 * (`<RichDane>`), bez KaTeX i słownika w JS. Brak danych: wzór jako tekst, hasło bez dymka.
 */
export function rich(s: string) {
  const d = richDane();
  const out: React.ReactNode[] = [];
  const re = new RegExp(RICH_RE.source, "g");
  let last = 0; let m: RegExpExecArray | null; let k = 0;
  while ((m = re.exec(s))) {
    if (m.index > last) out.push(s.slice(last, m.index));
    if (m[5]) {
      const html = d.tex[m[5]];
      out.push(html ? <span key={k++} className="m-inline" dangerouslySetInnerHTML={{ __html: html }} /> : <code key={k++}>{m[5]}</code>);
    } else if (m[1]) out.push(<strong key={k++}>{m[1]}</strong>);
    else if (m[2]) out.push(<code key={k++} className={`inline-code${motionClass(m[2])}`}>{m[2]}</code>);
    else { const f = d.terms[m[3]]; out.push(f ? <TermPop key={k++} found={f}>{m[4] ?? m[3]}</TermPop> : (m[4] ?? m[3])); }
    last = m.index + m[0].length;
  }
  if (last < s.length) out.push(s.slice(last));
  return out;
}
