/*
  Wyrażenia do <WzorSuwaki> (V3.3a): bezpieczny parser i kalkulator — bez eval i new Function.
  Składnia: liczby (0.5 albo 0,5), zmienne (litery, cyfry, _), + − * / ^ (potęga, prawostronna), nawiasy,
  funkcje sqrt, sin, cos, tan (argument w stopniach), stała pi. Minus jednoargumentowy: -x, 2 * -x.

  Zmienne suwaków (atrybut `zmienne`), wpisy rozdzielone średnikiem:
    nazwa: symbol [jednostka] od–do co krok = start      np. f: f [mm/obr] 0,05–0,5 co 0,01 = 0,2
    nazwa: symbol [jednostka] w1 | w2 | w3 = start        np. r: r_\varepsilon [mm] 0,4 | 0,8 | 1,2 = 0,8
  Symbol w zapisie LaTeX (jak we wzorze), po nim w nawiasie nazwa wielkości, np. V_c (prędkość skrawania) [m/min].
  Nazwa stoi nad suwakiem. Jednostka opcjonalna (puste [] albo brak).
*/

export type Wezel =
  | { t: "num"; v: number }
  | { t: "var"; n: string }
  | { t: "neg"; a: Wezel }
  | { t: "op"; o: "+" | "-" | "*" | "/" | "^"; a: Wezel; b: Wezel }
  | { t: "fn"; f: Funkcja; a: Wezel };

const FUNKCJE = { sqrt: Math.sqrt, sin: (d: number) => Math.sin((d * Math.PI) / 180), cos: (d: number) => Math.cos((d * Math.PI) / 180), tan: (d: number) => Math.tan((d * Math.PI) / 180) };
type Funkcja = keyof typeof FUNKCJE;
const STALE: Record<string, number> = { pi: Math.PI };

type Tok = { k: "num"; v: number } | { k: "id"; v: string } | { k: "op"; v: string };

/** Liczba w zapisie polskim albo angielskim: „0,25” i „0.25”. */
export const liczba = (s: string): number => (/^\s*-?\d+(?:[.,]\d+)?\s*$/.test(s) ? Number(s.trim().replace(",", ".")) : NaN);

function tokeny(src: string): Tok[] {
  const out: Tok[] = [];
  const re = /\s*(?:(\d+(?:[.,]\d+)?)|([A-Za-z_][A-Za-z0-9_]*)|([-+*/^()]))/y;
  let i = 0;
  while (i < src.length) {
    if (/^\s*$/.test(src.slice(i))) break;
    re.lastIndex = i;
    const m = re.exec(src);
    if (!m) throw new Error(`niezrozumiały znak „${src.slice(i).trim()[0]}” w wyrażeniu`);
    if (m[1]) out.push({ k: "num", v: Number(m[1].replace(",", ".")) });
    else if (m[2]) out.push({ k: "id", v: m[2] });
    else out.push({ k: "op", v: m[3] });
    i = re.lastIndex;
  }
  return out;
}

/** Wyrażenie → drzewo. Błąd zapisu → wyjątek z polskim komunikatem. */
export function parsuj(src: string): Wezel {
  const t = tokeny(src);
  let p = 0;
  const peek = () => t[p];
  const eat = (v: string) => { const x = t[p]; if (x?.k === "op" && x.v === v) { p++; return true; } return false; };
  // suma → iloczyn → potęga → jednoargumentowy → atom
  const suma = (): Wezel => {
    let a = iloczyn();
    for (;;) {
      if (eat("+")) a = { t: "op", o: "+", a, b: iloczyn() };
      else if (eat("-")) a = { t: "op", o: "-", a, b: iloczyn() };
      else return a;
    }
  };
  const iloczyn = (): Wezel => {
    let a = jedno();
    for (;;) {
      if (eat("*")) a = { t: "op", o: "*", a, b: jedno() };
      else if (eat("/")) a = { t: "op", o: "/", a, b: jedno() };
      else return a;
    }
  };
  const jedno = (): Wezel => (eat("-") ? { t: "neg", a: jedno() } : eat("+") ? jedno() : potega());
  const potega = (): Wezel => {
    const a = atom();
    return eat("^") ? { t: "op", o: "^", a, b: jedno() } : a;
  };
  const atom = (): Wezel => {
    const x = peek();
    if (!x) throw new Error("wyrażenie urywa się — brak liczby albo zmiennej na końcu");
    p++;
    if (x.k === "num") return { t: "num", v: x.v };
    if (x.k === "id") {
      if (x.v in FUNKCJE) {
        if (!eat("(")) throw new Error(`po ${x.v} potrzebny nawias, np. ${x.v}(x)`);
        const a = suma();
        if (!eat(")")) throw new Error(`niedomknięty nawias po ${x.v}(`);
        return { t: "fn", f: x.v as Funkcja, a };
      }
      return x.v in STALE ? { t: "num", v: STALE[x.v] } : { t: "var", n: x.v };
    }
    if (x.v === "(") {
      const a = suma();
      if (!eat(")")) throw new Error("niedomknięty nawias (");
      return a;
    }
    throw new Error(`nieoczekiwany znak „${x.v}”`);
  };
  const w = suma();
  if (p < t.length) throw new Error(`nieoczekiwany fragment „${t.slice(p).map((x) => x.v).join(" ")}”`);
  return w;
}

/** Nazwy zmiennych użytych w wyrażeniu. */
export function zmienneWyrazenia(w: Wezel, out = new Set<string>()): Set<string> {
  if (w.t === "var") out.add(w.n);
  else if (w.t === "neg" || w.t === "fn") zmienneWyrazenia(w.a, out);
  else if (w.t === "op") { zmienneWyrazenia(w.a, out); zmienneWyrazenia(w.b, out); }
  return out;
}

/** Wartość wyrażenia dla podanych zmiennych. Nieznana zmienna → wyjątek. */
export function licz(w: Wezel, env: Record<string, number>): number {
  switch (w.t) {
    case "num": return w.v;
    case "var": if (!(w.n in env)) throw new Error(`nieznana zmienna „${w.n}”`); return env[w.n];
    case "neg": return -licz(w.a, env);
    case "fn": return FUNKCJE[w.f](licz(w.a, env));
    case "op": {
      const a = licz(w.a, env), b = licz(w.b, env);
      return w.o === "+" ? a + b : w.o === "-" ? a - b : w.o === "*" ? a * b : w.o === "/" ? a / b : a ** b;
    }
  }
}

export interface Suwak { nazwa: string; sym: string; /** pełna nazwa wielkości, np. „prędkość skrawania” */ opis?: string; jedn?: string; wartosci: number[]; start: number }

const NAZWA = /^[A-Za-z_][A-Za-z0-9_]*$/;
const ZAKRES = /^(-?\d+(?:[.,]\d+)?)\s*[–-]\s*(-?\d+(?:[.,]\d+)?)\s+co\s+(\d+(?:[.,]\d+)?)$/;
/** Liczba kroków na suwaku: powyżej tej granicy zakres jest za gęsty (np. pomyłka w kroku). */
const MAX_KROKOW = 2000;

/** Zapis atrybutu `zmienne` → suwaki. Błąd zapisu → wyjątek z polskim komunikatem. */
export function parsujZmienne(src: string): Suwak[] {
  const wpisy = src.split(";").map((e) => e.trim()).filter(Boolean);
  if (!wpisy.length) throw new Error("brak zmiennych — wpis „nazwa: symbol [jednostka] od–do co krok = start”");
  const out: Suwak[] = [];
  for (const e of wpisy) {
    const m = /^([^:]+):\s*(.+?)\s*(?:\[([^\]]*)\])?\s+([^=\[\]()]+?)\s*=\s*(\S+)$/.exec(e);
    if (!m) throw new Error(`„${e}” — oczekiwany zapis „nazwa: symbol [jednostka] od–do co krok = start” albo „… w1 | w2 | w3 = start”`);
    const nazwa = m[1].trim();
    if (!NAZWA.test(nazwa)) throw new Error(`„${nazwa}” — nazwa zmiennej to litery, cyfry i _ (bez polskich znaków), np. f, r, Vc`);
    if (out.some((s) => s.nazwa === nazwa)) throw new Error(`zmienna „${nazwa}” jest zdefiniowana dwa razy`);
    const sn = /^(.*\S)\s+\(([^()]*\p{L}[^()]*)\)$/u.exec(m[2].trim()), sym = sn ? sn[1] : m[2].trim(), pelna = sn?.[2].trim();
    const jedn = m[3]?.trim() || undefined, opis = m[4].trim(), start = liczba(m[5]);
    let wartosci: number[];
    const z = ZAKRES.exec(opis);
    if (z) {
      const [od, doo, krok] = [liczba(z[1]), liczba(z[2]), liczba(z[3])];
      if (!(krok > 0)) throw new Error(`„${nazwa}”: krok musi być większy od zera`);
      if (!(doo > od)) throw new Error(`„${nazwa}”: koniec zakresu musi być większy od początku`);
      const n = Math.round((doo - od) / krok);
      if (Math.abs(od + n * krok - doo) > krok * 1e-6) throw new Error(`„${nazwa}”: zakres ${z[1]}–${z[2]} nie dzieli się na kroki ${z[3]}`);
      if (n > MAX_KROKOW) throw new Error(`„${nazwa}”: za dużo kroków (${n}) — zwiększ krok`);
      wartosci = Array.from({ length: n + 1 }, (_, i) => Number((od + i * krok).toPrecision(12)));
    } else {
      wartosci = opis.split("|").map((v) => liczba(v));
      if (wartosci.length < 2 || wartosci.some((v) => Number.isNaN(v))) throw new Error(`„${nazwa}”: wartości „${opis}” — zakres „od–do co krok” albo lista „w1 | w2 | w3”`);
      if (wartosci.some((v, i) => i > 0 && v <= wartosci[i - 1])) throw new Error(`„${nazwa}”: wartości listy muszą rosnąć`);
    }
    if (Number.isNaN(start)) throw new Error(`„${nazwa}”: wartość startowa „${m[5]}” nie jest liczbą`);
    if (!wartosci.some((v) => Math.abs(v - start) < 1e-9)) throw new Error(`„${nazwa}”: wartość startowa ${m[5]} nie leży na suwaku (zakres albo lista)`);
    out.push({ nazwa, sym, ...(pelna ? { opis: pelna } : {}), jedn, wartosci, start });
  }
  return out;
}

/** Liczba w zapisie polskim: przecinek, spacja tysięcy od 10 000, `cyfry` miejsc po przecinku (bez zbędnych zer). */
export function formatuj(v: number, cyfry = 2): string {
  if (!Number.isFinite(v)) return "—";
  const t = v.toFixed(cyfry), s = t.includes(".") ? t.replace(/\.?0+$/, "") : t;
  const [c, u] = s.split(".");
  const neg = c.startsWith("-"), cc = neg ? c.slice(1) : c;
  const cal = cc.length >= 5 ? cc.replace(/\B(?=(\d{3})+(?!\d))/g, " ") : cc;
  return `${neg ? "−" : ""}${cal}${u ? `,${u}` : ""}`;
}

/**
 * Wynik suwaków: tyle miejsc, ile chce autor, ale mała wartość nie znika w zaokrągleniu (0,0025 przy dwóch cyfrach
 * to nadal 0,0025, a nie 0). Miejsca dochodzą, dopóki zaokrąglenie zmienia wynik o ponad 5%.
 */
export function formatujWynik(v: number, cyfry = 2): string {
  let d = cyfry;
  while (d < 6 && v !== 0 && Math.abs(Number(v.toFixed(d)) - v) > 0.05 * Math.abs(v)) d++;
  return formatuj(v, d);
}

/**
 * Granice wzoru (atrybut `warunek`), wpisy rozdzielone średnikiem:
 *   lewa < prawa : komunikat      poza warunkiem wyniku nie ma, zostaje komunikat
 *   lewa < prawa ~ uwaga          poza warunkiem wynik zostaje, a pod nim stoi uwaga
 * Po obu stronach wyrażenia jak w `oblicz`, znak <, <=, > albo >=. Przykład: f < 2 * r : Zmniejsz posuw.
 */
export interface Warunek { a: Wezel; b: Wezel; znak: "<" | "<=" | ">" | ">="; twardy: boolean; tekst: string }

export function parsujWarunki(src: string): Warunek[] {
  return src.split(";").map((e) => e.trim()).filter(Boolean).map((e) => {
    const m = /^([^<>]+?)\s*(<=|>=|<|>)\s*([^<>:~]+?)\s*([:~])\s*(.+)$/.exec(e);
    if (!m) throw new Error(`„${e}” — oczekiwany zapis „lewa < prawa : komunikat” albo „lewa < prawa ~ uwaga”`);
    return { a: parsuj(m[1]), b: parsuj(m[3]), znak: m[2] as Warunek["znak"], twardy: m[4] === ":", tekst: m[5] };
  });
}

/** Pierwszy niespełniony warunek: twarde przed uwagami; null — wzór ma zastosowanie. */
export function poza(ws: readonly Warunek[], env: Record<string, number>): Warunek | null {
  const ok = (w: Warunek) => {
    const a = licz(w.a, env), b = licz(w.b, env), e = 1e-9;
    return w.znak === "<" ? a < b - e : w.znak === "<=" ? a <= b + e : w.znak === ">" ? a > b + e : a >= b - e;
  };
  const zle = ws.filter((w) => !ok(w));
  return zle.find((w) => w.twardy) ?? zle[0] ?? null;
}

export interface WzorSuwakiDane { oblicz: string; zmienne: string; cyfry?: string; warunek?: string }

/** Kontrola bloku (remark przy buildzie i panel edytora): komunikat błędu albo null. */
export function bladSuwakow({ oblicz, zmienne, cyfry, warunek }: WzorSuwakiDane): string | null {
  let w: Wezel, s: Suwak[];
  try { w = parsuj(oblicz); } catch (e) { return `oblicz: ${(e as Error).message}`; }
  try { s = parsujZmienne(zmienne); } catch (e) { return `zmienne: ${(e as Error).message}`; }
  const znane = new Set(s.map((x) => x.nazwa));
  for (const n of zmienneWyrazenia(w)) if (!znane.has(n)) return `oblicz używa zmiennej „${n}”, której nie ma w zmienne=…`;
  for (const x of s) if (!zmienneWyrazenia(w).has(x.nazwa)) return `zmienna „${x.nazwa}” ma suwak, ale nie występuje w oblicz=…`;
  if (cyfry !== undefined && !/^[0-6]$/.test(cyfry)) return `cyfry="${cyfry}" — liczba miejsc po przecinku od 0 do 6`;
  const env = Object.fromEntries(s.map((x) => [x.nazwa, x.start]));
  const v = licz(w, env);
  if (!Number.isFinite(v)) return "wynik dla wartości startowych nie jest liczbą (dzielenie przez zero?)";
  if (warunek) {
    let ws: Warunek[];
    try { ws = parsujWarunki(warunek); } catch (e) { return `warunek: ${(e as Error).message}`; }
    for (const x of ws) for (const n of [...zmienneWyrazenia(x.a), ...zmienneWyrazenia(x.b)]) if (!znane.has(n)) return `warunek używa zmiennej „${n}”, której nie ma w zmienne=…`;
    const p = poza(ws, env);
    if (p) return `wartości startowe nie spełniają warunku „${p.tekst}”`;
  }
  return null;
}
