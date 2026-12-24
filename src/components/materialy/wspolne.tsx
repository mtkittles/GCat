/*
  Wspólne części przewodnika po materiałach obrabianych: znacznik grupy, przypisy źródeł, skale, „Więcej w Technologii”.
  Używają ich pełny przewodnik (WyborMaterialu) i fragment (FragmentMaterialu). Style: src/app/materialy.css.
*/
import Link from "next/link";
import { GRUPY, MATERIALY, WIECEJ, ZAKLADKI, vcOf, zakresGrupy, type Grupa, type Zakladka } from "@/lib/materialy";

export type ZrodloSkrot = { short: string; url?: string };
export type Zrodla = Record<string, ZrodloSkrot>;

export const fmt = (v: number) => String(v).replace(".", ",");
/** Skala logarytmiczna 10–1000 m/min → 0–100% (aluminium i Inconel na jednej osi). */
export const LOG = (v: number) => Math.min(100, Math.max(0, ((Math.log10(v) - 1) / 2) * 100));
export const TICKS = [10, 30, 100, 300, 1000];
export const KC_MAX = 5000;
export const isG = (x: string | null | undefined): x is string => !!x && (GRUPY as string[]).includes(x.toUpperCase());
export const isT = (x: string | null | undefined): x is Zakladka => ZAKLADKI.some((t) => t.k === x);
export const zakres = ([a, b]: [number, number]) => (a === b ? `${a}` : `${a}–${b}`);
export const kcGrupy = (x: Grupa) => zakresGrupy(x, (y) => [y.kc1]);
export const vtGrupy = (x: Grupa) => zakresGrupy(x, (y) => vcOf(y, "tocz") ?? []);
export const domyslneMaterialy = () => Object.fromEntries(GRUPY.map((x) => [x, MATERIALY.find((m) => m.group === x)!.id])) as Record<Grupa, string>;

export function Dot({ g }: { g: Grupa }) {
  return <span className="mt-dot" data-g={g} aria-hidden />;
}

/** Numerowane odwołania do listy źródeł grupy (funkcja, nie komponent — reguła react-hooks/static-components). */
export function przypisy(ids: string[]) {
  return function przypis(src: string[]) {
    const n = src.map((s) => ids.indexOf(s) + 1).filter((x) => x > 0).sort((a, b) => a - b);
    return <sup className="mt-ref">{n.join(",")}</sup>;
  };
}

export function ZrodlaGrupy({ g, ids, zrodla }: { g: Grupa; ids: string[]; zrodla: Zrodla }) {
  return (
    <details className="mt-src">
      <summary>Źródła grupy {g} <span className="ls-src-n">{ids.length}</span></summary>
      <ol>
        {ids.map((id) => {
          const s = zrodla[id];
          return <li key={id}>{s?.url ? <a href={s.url} target="_blank" rel="noreferrer">{s.short}</a> : (s?.short ?? id)}</li>;
        })}
      </ol>
    </details>
  );
}

/** Odnośniki do artykułów, które objaśniają pojęcia zakładki (przewodnik ich nie powtarza). */
export function Wiecej({ tab }: { tab: Zakladka }) {
  return (
    <p className="mt-more">
      <span>Więcej w Technologii:</span>
      {WIECEJ[tab].map((w) => <Link key={w.href} href={w.href}>{w.label}</Link>)}
    </p>
  );
}
