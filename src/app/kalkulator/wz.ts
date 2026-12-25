/* Skład wzoru z podstawieniem w kalkulatorach: wiersze wyrównane do znaku „=”, równy odstęp między nimi. */

/** Odstęp pod wierszem. KaTeX liczy go od dołu zwykłej litery, a nie od dołu ułamka, więc ułamek potrzebuje większego, żeby nie stykał się z następnym. */
const odstep = (w: string) => (/\\d?frac/.test(w) ? "0.75em" : /\\left|\\tfrac|\\sqrt/.test(w) ? "0.5em" : "0.1em");
export function skladWz(f: string, sub: string): string {
  const w = [...f.split(/\\\\/), ...sub.split(/\\\\(?:\[[^\]]*\])?/)].map((x) => x.trim());
  return `\\begin{aligned}${w.map((x, i) => (i < w.length - 1 ? `${x} \\\\[${odstep(x)}]` : x)).join(" ")}\\end{aligned}`;
}

/** Liczba we wzorze: przecinek, odstęp co trzy cyfry od 10 000, `cyfr` znaczących, bardzo małe i bardzo duże jako potęga dziesięciu. */
export function doTex(v: number, cyfr = 6): string {
  if (!Number.isFinite(v)) return "-";
  const a = Math.abs(v);
  if (a > 0 && (a < 0.0001 || a >= 1e9)) { const e = Math.floor(Math.log10(a)); return String.raw`${(v / 10 ** e).toFixed(2).replace(".", "{,}")} \cdot 10^{${e}}`; }
  const z = a >= 10 ** cyfr ? Math.round(v) : Number(v.toPrecision(cyfr)), [c, u] = String(z).split(".");
  return (Math.abs(z) >= 10000 ? c.replace(/\B(?=(\d{3})+$)/g, String.raw`\,`) : c) + (u ? `{,}${u}` : "");
}
