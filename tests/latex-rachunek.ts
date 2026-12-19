/*
  Rachunki z treści: zapis LaTeX bloku <Wzor kind="obliczenie"> → liczby do porównania.
  Zakres: ułamki, pierwiastki, potęgi, \cdot, \pi, sin/cos/tan/arctan/arccos w stopniach, przecinek dziesiętny.
  Część z symbolem (np. „V_c”) nie jest liczbą i daje null — porównuje się tylko części liczbowe.
*/

/** Treść nawiasu {…} od pozycji i (na „{”): [środek, pozycja za „}”]. */
function klamra(s: string, i: number): [string, number] {
  let g = 0;
  for (let k = i; k < s.length; k++) {
    if (s[k] === "{") g++;
    else if (s[k] === "}" && --g === 0) return [s.slice(i + 1, k), k + 1];
  }
  throw new Error("niedomknięta klamra");
}
/** Argument polecenia: {…} albo jeden znak/liczba. */
function arg(s: string, i: number): [string, number] {
  while (s[i] === " ") i++;
  if (s[i] === "{") return klamra(s, i);
  if (s[i] === "\\") { const m = /^\\[a-zA-Z]+/.exec(s.slice(i))!; if (m[0] === "\\frac" || m[0] === "\\sqrt") { let k = i + m[0].length; for (let n = m[0] === "\\frac" ? 2 : 1; n; n--) k = arg(s, k)[1]; return [s.slice(i, k), k]; } return [m[0], i + m[0].length]; }
  const m = /^\d+(\.\d+)?|^./.exec(s.slice(i))!;
  return [m[0], i + m[0].length];
}
const FN: Record<string, string> = { sin: "SIN", cos: "COS", tan: "TAN", arctan: "ATAN", arccos: "ACOS" };

function naJs(src: string): string {
  let o = "", i = 0;
  while (i < src.length) {
    if (src.startsWith("\\frac", i)) { const [a, j] = arg(src, i + 5), [b, k] = arg(src, j); o += `((${naJs(a)})/(${naJs(b)}))`; i = k; continue; }
    if (src.startsWith("\\sqrt", i)) { const [a, j] = arg(src, i + 5); o += `Math.sqrt(${naJs(a)})`; i = j; continue; }
    const f = /^\\(arctan|arccos|sin|cos|tan)(?![a-z])/.exec(src.slice(i));
    if (f) {
      let j = i + f[0].length; while (src[j] === " ") j++;
      if (src[j] === "(") { let g = 0, k = j; for (; k < src.length; k++) { if (src[k] === "(") g++; else if (src[k] === ")" && --g === 0) break; } o += `${FN[f[1]]}(${naJs(src.slice(j + 1, k))})`; i = k + 1; }
      else { const [a, k] = arg(src, j); o += `${FN[f[1]]}(${naJs(a)})`; i = k; }
      continue;
    }
    if (src[i] === "^") { const [a, j] = arg(src, i + 1); o += `**(${naJs(a)})`; i = j; continue; }
    if (src.startsWith("\\cdot", i)) { o += "*"; i += 5; continue; }
    if (src.startsWith("\\pi", i)) { o += "Math.PI"; i += 3; continue; }
    if (src[i] === "{") { const [a, j] = klamra(src, i); o += a.trim() ? `(${naJs(a)})` : ""; i = j; continue; }
    if (/[\d.+\-*/() ]/.test(src[i])) { o += src[i++]; continue; }
    throw new Error(`symbol ${src.slice(i, i + 8)}`);
  }
  return o;
}

export interface Czesc { tekst: string; v: number | null; /** miejsca po przecinku, gdy część to sama liczba */ miejsca: number | null; jedn: string }

/** Wiersz „symbol = działanie ≈ wynik” → części; jednostki po `\ ` są odcinane. */
export function czesci(wiersz: string): Czesc[] {
  const s = wiersz.replace(/\\(begin|end)\{aligned\}/g, "").replace(/&/g, "").replace(/\\(left|right)(?![a-z])/g, "").replace(/\^\{?\\circ\}?/g, "");
  return s.split(/=|\\approx/).map((c) => {
    const t = c.replace(/\\,/g, "").replace(/\\ .*$/, "").replace(/\\?\\text\{.*$/, "").replace(/\\%/, "").replace(/(\d),(\d)/g, "$1.$2").trim();
    const jedn = /\\?\\text\{\s*([^}]*)\}/.exec(c)?.[1]?.trim() ?? (/\\%/.test(c) ? "%" : "");
    let v: number | null = null;
    try {
      const js = naJs(t);
      if (js.trim()) v = new Function("SIN", "COS", "TAN", "ATAN", "ACOS", `"use strict";return (${js})`)(
        ...[Math.sin, Math.cos, Math.tan].map((f) => (x: number) => f((x * Math.PI) / 180)), ...[Math.atan, Math.acos].map((f) => (x: number) => (f(x) * 180) / Math.PI)) as number;
    } catch { v = null; }
    const m = /^-?\d+(?:\.(\d+))?$/.exec(t);
    return { tekst: t, v: Number.isFinite(v) ? v : null, miejsca: m ? (m[1]?.length ?? 0) : null, jedn };
  });
}

/** Przeliczenie jednostek między częściami „0,625 min = 37,5 s”. */
const PRZELICZ: Record<string, number> = { "min>s": 60, "N>kN": 1e-3, ">%": 100 };

/** Niezgodności: wynik podany liczbą musi być zaokrągleniem poprzedniej części (tolerancja: pół ostatniego miejsca). */
export function niezgodnosci(f: string): { bledy: string[]; sprawdzone: number } {
  const bledy: string[] = []; let sprawdzone = 0;
  for (const w of f.split("\\\\")) {
    const c = czesci(w);
    for (let i = 1; i < c.length; i++) {
      const a = c[i - 1], b = c[i];
      if (a.v === null || b.v === null || b.miejsca === null) continue;
      if (a.jedn && b.jedn && a.jedn !== b.jedn && !PRZELICZ[`${a.jedn}>${b.jedn}`]) continue;
      const k = PRZELICZ[`${a.jedn}>${b.jedn}`] ?? 1;
      sprawdzone++;
      // przy zmianie jednostki lewa strona bywa już zaokrąglona — jej pół ostatniego miejsca też się liczy
      const tol = 0.5 * 10 ** -b.miejsca + (k !== 1 && a.miejsca !== null ? 0.5 * 10 ** -a.miejsca * k : 0);
      if (Math.abs(a.v * k - b.v) > tol + 1e-9) bledy.push(`${a.tekst} = ${a.v.toPrecision(7)}, w treści ${b.tekst}`);
    }
  }
  return { bledy, sprawdzone };
}
