import { cloneElement, isValidElement, type ReactElement, type ReactNode } from "react";
import { LACZNIK, MAKS, NBSP, zlamCzesci } from "@/lib/lamanie";

/*
  Łamanie wierszy w węzłach Reacta. Napisy z całego akapitu (także z pogrubienia, odnośnika i dymka hasła) przechodzą
  razem przez `zlamCzesci`, więc „w **osi**” i „. [[oś|Osie]] kończą” też działają. Kod (także kolorowany: klasy `k-…`, `tk-…`), wzory, rysunki, przyciski
  i pola formularza zostają bez zmian. Akapit w akapicie (punkt listy z listą w środku) przechodzi osobno, przy swoim `jsx()`.
*/
const POMIN = new Set(["code", "pre", "svg", "kbd", "input", "textarea", "select", "option", "button", "script", "style", "math", "img", "canvas", "br"]);
const BLOK = new Set(["p", "li", "ul", "ol", "div", "dl", "dt", "dd", "h1", "h2", "h3", "h4", "figure", "figcaption", "table", "thead", "tbody", "tr", "td", "th", "summary", "details", "section", "blockquote"]);

/** `klocek`: wzór KaTeX, przy którym wiersz łamie się mimo twardej spacji (CSS Text 3, atomic inlines) */
type Cz = { s: string; kod?: boolean; klocek?: boolean };
type El = ReactElement<{ children?: ReactNode; className?: string }>;
const blok = (e: El) => typeof e.type === "string" && BLOK.has(e.type);
const calosc = (e: El) => e.props.children === undefined || (typeof e.type === "string" && POMIN.has(e.type)) || (typeof e.props.className === "string" && /\b(?:m-inline|katex|t?k-[a-z]+)\b/.test(e.props.className));

/** linia programu albo komentarz wielkimi literami: twarda spacja nie może trafić do skopiowanego kodu */
const program = (s: string) => /[A-Z]{3}|\b[A-Z]-?\d/.test(s) && !/[a-ząćęłńóśźż]{2}/.test(s);

function zbierz(n: ReactNode, out: Cz[]) {
  if (typeof n === "string" || typeof n === "number") out.push({ s: String(n), kod: program(String(n)) });
  else if (Array.isArray(n)) for (const x of n) zbierz(x, out);
  else if (isValidElement(n)) {
    const e = n as El, d = e.props.children;
    if (blok(e)) out.push({ s: "\u2029" }); // koniec akapitu: przez niego nic się nie łączy
    else if (calosc(e)) out.push({ s: typeof d === "string" ? d : "x", kod: true, klocek: d === undefined && !!e.props.className?.includes("m-inline") });
    else zbierz(d, out);
  } else if (n !== null && typeof n === "object") out.push({ s: "x", kod: true }); // część strony, która jeszcze się wczytuje
}

function wstaw(n: ReactNode, it: Iterator<string>): ReactNode {
  if (typeof n === "string") return it.next().value;
  if (typeof n === "number") { it.next(); return n; }
  if (Array.isArray(n)) return n.map((x) => wstaw(x, it));
  if (isValidElement(n)) {
    const e = n as El, d = e.props.children;
    if (blok(e) || calosc(e)) { it.next(); return e; }
    const nowe = wstaw(d, it);
    if (nowe === d) return e;
    // dzieci podane jako lista argumentów (bez kluczy) zostają listą argumentów, inaczej React prosi o klucze
    return Array.isArray(nowe) ? cloneElement(e, undefined, ...nowe) : cloneElement(e, undefined, nowe);
  }
  if (n !== null && typeof n === "object") it.next();
  return n;
}

/** Dzieci akapitu z twardymi spacjami tam, gdzie wiersz nie powinien się kończyć. Bez zmian zwraca ten sam obiekt. */
export function zlamWezel(n: ReactNode, maks = MAKS): ReactNode {
  if (n === null || n === undefined || typeof n === "boolean" || typeof n === "number") return n;
  if (typeof n === "string") return program(n) ? n : zlamCzesci([{ s: n }], maks)[0];
  const cz: Cz[] = [];
  zbierz(n, cz);
  if (!cz.some((c) => !c.kod && /[ \n]/.test(c.s))) return n;
  const nowe = zlamCzesci(cz, maks);
  cz.forEach((c, i) => {
    if (!c.klocek) return;
    if (i > 0 && !cz[i - 1].kod && nowe[i - 1].endsWith(NBSP)) nowe[i - 1] += LACZNIK;
    if (i < cz.length - 1 && !cz[i + 1].kod && nowe[i + 1].startsWith(NBSP)) nowe[i + 1] = LACZNIK + nowe[i + 1];
  });
  return nowe.every((s, i) => s === cz[i].s) ? n : wstaw(n, nowe[Symbol.iterator]());
}
