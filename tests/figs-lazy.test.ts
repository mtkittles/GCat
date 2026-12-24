import { describe, expect, it } from "vitest";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join, resolve } from "node:path";

/*
  Waga JS stron z treścią (SEO-08). Rejestr rysunków (`diagrams.tsx` → `figs-*.tsx`) i mapa MDX są wspólne dla kart,
  lekcji i artykułów, więc komponent klienta zaimportowany tam wprost trafia do przeglądarki na każdej z tych stron.
  Dane całych zbiorów (artykuły, karty kodów, programy) zostają na serwerze.
*/
const SRC = resolve("src");
const pliki = (d: string): string[] => readdirSync(d).flatMap((n) => { const p = join(d, n); return statSync(p).isDirectory() ? pliki(p) : /\.tsx?$/.test(n) ? [p] : []; });
const klient = (p: string) => /^\s*(\/\*[\s\S]*?\*\/\s*)?"use client"/.test(readFileSync(p, "utf8"));
const rozwin = (z: string, s: string) => { const b = s.startsWith("@/") ? join(SRC, s.slice(2)) : s.startsWith(".") ? resolve(dirname(z), s) : ""; return b && [b, `${b}.tsx`, `${b}.ts`, `${b}/index.ts`, `${b}/index.tsx`].find((p) => existsSync(p) && statSync(p).isFile()); };
/** Importy wartości (bez `import type` i `import { type X }`), statyczne. */
const importy = (p: string) => [...readFileSync(p, "utf8").matchAll(/^(?:import|export)\s+(?!type\b)([\w*{][^;"']*?)\s+from\s+"([^"]+)"/gm)]
  .filter(([, co]) => !/^\{/.test(co) || co.replace(/[{}]/g, "").split(",").some((x) => x.trim() && !/^type\s/.test(x.trim())))
  .map(([, , s]) => rozwin(p, s)).filter((x): x is string => !!x);
const skrot = (p: string) => p.slice(SRC.length + 1);

describe("grafiki interaktywne ładują się osobno", () => {
  it("rejestr rysunków nie importuje wprost komponentów klienta", () => {
    const wolno = new Set(["components/figs-lazy.tsx", "components/mdx-lazy.tsx", "components/FigZoom.tsx", "components/lesson/TableMotion.tsx"]);
    const zle = pliki(join(SRC, "components")).filter((p) => /\/(figs-[\w-]+|diagrams)\.tsx$/.test(p) && !klient(p))
      .flatMap((p) => importy(p).filter((q) => klient(q) && !wolno.has(skrot(q))).map((q) => `${skrot(p)} → ${skrot(q)}`));
    expect(zle).toEqual([]);
  });
  it("każdy wpis figs-lazy wskazuje istniejący eksport", () => {
    const f = join(SRC, "components/figs-lazy.tsx"), t = readFileSync(f, "utf8"), w = [...t.matchAll(/^export const (\w+) = dynamic\(\(\) => import\("([^"]+)"\)(?:\.then\(\(m\) => m\.(\w+)\))?\);$/gm)];
    expect(w.length).toBe(t.match(/^export const /gm)!.length);
    expect(w.length).toBeGreaterThan(150);
    for (const [, , s, k] of w) { const p = rozwin(f, s); expect(p, s).toBeTruthy(); expect(readFileSync(p!, "utf8")).toMatch(k ? new RegExp(`export (async )?(function|const) ${k}\\b|export \\{[^}]*\\b${k}\\b`) : /export default/); }
  });
});

describe("strony treści nie ciągną ciężkich modułów", () => {
  /** Moduły, które przeglądarka dostaje z danej strony: od korzenia serwerowego po granicę klienta, dalej wszystkie importy statyczne. */
  const doPrzegladarki = (korzen: string) => {
    const serwer = new Set<string>(), kl = new Map<string, string>(), stos: [string, boolean, string][] = [[join(SRC, korzen), false, korzen]];
    while (stos.length) {
      const [p, k, droga] = stos.pop()!, jest = k || klient(p);
      if (jest ? kl.has(p) : serwer.has(p)) continue;
      if (jest) kl.set(p, droga); else serwer.add(p);
      for (const q of importy(p)) stos.push([q, jest, `${droga} → ${skrot(q)}`]);
    }
    return kl;
  };
  const CIEZKIE = ["lib/technologia.ts", "lib/gcodes.ts", "components/simulator/SimClient.tsx", "components/simulator/Simulator.tsx", "components/narzedzie3d/Narzedzie3D.tsx", "content/programy/index.ts"];
  for (const k of ["app/kody/[slug]/page.tsx", "components/lesson/LessonView.tsx", "components/technologia/strony.tsx", "app/technologia/page.tsx", "app/slownik/page.tsx", "app/page.tsx"])
    it(k, () => {
      const m = doPrzegladarki(k);
      expect(m.size).toBeGreaterThan(3);
      expect(CIEZKIE.map((c) => m.get(join(SRC, c))).filter(Boolean)).toEqual([]);
    });
});
