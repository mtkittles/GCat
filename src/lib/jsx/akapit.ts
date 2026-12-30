import type { ElementType, ReactNode } from "react";
import { zlamWezel } from "./wezel";

/** Elementy, których tekst łamie się w wiersze. Wąskie miejsca (tabela, nagłówek) dostają krótsze ciągi bez złamania. */
const AKAPIT: Record<string, number> = { p: 24, li: 24, figcaption: 24, dd: 24, blockquote: 24, summary: 24, dt: 18, h1: 18, h2: 18, h3: 18, h4: 18, td: 16, th: 14 };

/**
 * `div` i `span` tylko wtedy, gdy stoi w nich wprost zdanie albo dłuższy opis (karta, uwaga), a nie linia programu,
 * nazwa pola czy zmieniający się odczyt.
 */
const opis = (n: ReactNode): boolean => (typeof n === "string" ? n.length >= 20 && /[a-ząćęłńóśźż]{3}/.test(n) && !/^\s*(?:[(;%/]|N\d|[GMTO]\d[\d.]*\s+[A-Z(])/.test(n) : Array.isArray(n) && n.some((x) => typeof x === "string" && opis(x)));

export function zlamane<P>(typ: ElementType, props: P): P {
  if (typeof typ !== "string") return props;
  const d = (props as { children?: ReactNode }).children;
  if (d === undefined || d === null) return props;
  const maks = AKAPIT[typ] ?? ((props as { role?: string }).role === "note" ? 24 : undefined) ?? ((typ === "div" || typ === "span") && opis(d) ? 24 : 0);
  if (!maks) return props;
  const nowe = zlamWezel(d, maks);
  return nowe === d ? props : { ...props, children: nowe };
}
