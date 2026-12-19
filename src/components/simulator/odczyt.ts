import { pointAt, type Obroty, type Segment, type Vec3 } from "@/lib/parser";

/*
  Odczyty odtwarzacza jako funkcja samej drogi: odtwarzanie, krok wstecz, suwak i skok do linii,
  które kończą w tym samym miejscu, dają te same dane (raport 01–09, próba T03).
*/

const f2 = (v: number) => (Math.abs(v) < 0.005 ? 0 : v).toFixed(2);

export interface Miejsce {
  /** wykonywana linia; null — koniec programu */
  line: number | null;
  /** indeks odcinka, z którego pochodzi pozycja; −1 — program bez ruchu */
  i: number;
  pos: Vec3;
}

/** Linia, odcinek i pozycja narzędzia po przejechaniu drogi `progress`. */
export function miejsce(segments: readonly Segment[], lengths: readonly number[], progress: number, total: number): Miejsce {
  const n = segments.length;
  if (!n) return { line: null, i: -1, pos: { x: 0, y: 0, z: 0 } };
  if (progress >= total) return { line: null, i: n - 1, pos: segments[n - 1].to };
  if (progress === 0) return { line: segments[0].line, i: 0, pos: segments[0].from };
  let acc = 0;
  let m: Miejsce = { line: null, i: 0, pos: segments[0].from };
  for (let i = 0; i < n; i++) {
    const len = lengths[i];
    // koniec odcinka z zapasem na zaokrąglenia: pozycja dokładnie w punkcie z programu
    const done = progress >= acc + len - 1e-9 ? (progress > acc ? 1 : 0) : Math.max(0, (progress - acc) / len);
    if (done > 0 && done < 1) return { line: segments[i].line, i, pos: pointAt(segments[i], done) };
    if (done >= 1) m = { line: progress - acc - len < 1e-9 ? segments[i].line : m.line, i, pos: segments[i].to };
    acc += len;
  }
  return m;
}

/** Krok suwaka [mm drogi]. Suwak nie trafia dokładnie w koniec programu, gdy droga nie jest wielokrotnością kroku. */
export const KROK_SUWAKA = 0.1;
export const zSuwaka = (v: number, total: number) => (v >= total - KROK_SUWAKA ? total : v);

/** X na tokarce: średnica jak w programie i promień; frezarka: sama współrzędna. */
export const opisX = (x: number, mode: "mill" | "lathe") => (mode === "lathe" ? `X ⌀${f2(x * 2)} · R ${f2(x)}` : `X ${f2(x)}`);

/** Dopisek przy pozycji, gdy narzędzie jedzie do umownego punktu referencyjnego (G28, G30) albo w nim stoi. */
export const opisRef = (sg: Segment | undefined) => (sg?.kind === "rapid" && sg.ref ? "punkt ref. umowny" : null);

/** G76 i G86: wrzeciono stoi od dna do końca wyjazdu, potem rusza. `koniec` — ruch już wykonany. */
export const opisWrz = (sg: Segment | undefined, koniec: boolean) => (sg && sg.kind !== "dwell" && sg.wrz && !(sg.wrz === "start" && koniec) ? "wrzeciono stoi" : null);

export interface OpisObrotow { tryb: "G96" | "G97"; vc: string | null; n: string; jedn: string; uwaga: string | null }

/** Wartość zadana i obroty osobno. Brak danych jest nazwany, a nie zastąpiony starą liczbą. */
export function opisObrotow(o: Obroty, units: "mm" | "inch" = "mm"): OpisObrotow {
  const vc = o.tryb === 96 ? (o.zadane === null ? "brak S" : `${o.zadane} ${units === "inch" ? "ft/min" : "m/min"}`) : null;
  const tryb = o.tryb === 96 ? "G96" as const : "G97" as const;
  if (o.stoi) return { tryb, vc, n: "0", jedn: "obr/min", uwaga: "M05" };
  if (o.n === null) return { tryb, vc, n: "—", jedn: "", uwaga: o.zadane === null && !o.zG96 ? "brak S" : "oś, brak limitu G50" };
  return { tryb, vc, n: `${o.tryb === 96 ? "≈ " : ""}${Math.round(o.n)}`, jedn: "obr/min", uwaga: o.limit ? "limit G50" : o.zG96 ? "z G96" : null };
}

/** Obroty w jednym wierszu odczytu, np. „G96 vc 180 m/min” i „n ≈ 2204 obr/min”. */
export function wierszeObrotow(d: OpisObrotow): string[] {
  const n = `n ${d.n}${d.jedn ? ` ${d.jedn}` : ""}${d.uwaga ? ` (${d.uwaga})` : ""}`;
  return d.vc !== null ? [`G96 vc ${d.vc}`, n] : [n];
}
