import { vi } from "vitest";

/*
  `src/components/mdx-lazy.tsx` ładuje bloki przez `next/dynamic` (osobny fragment JS, SEO-08).
  Next renderuje je na serwerze z treścią, ale `renderToStaticMarkup` w testach nie czeka na leniwy import —
  w testach te same komponenty podstawiamy bezpośrednio.
*/
vi.mock("@/components/mdx-lazy", async () => ({
  WzorSuwakiLazy: (await import("@/components/WzorSuwaki")).default,
  Narzedzie3DLazy: (await import("@/components/narzedzie3d/Narzedzie3D")).default,
  ArcCalcLazy: (await import("@/components/ArcCalc")).default,
  RijCalcLazy: (await import("@/components/RijCalc")).default,
  FragmentMaterialuLazy: (await import("@/components/materialy/FragmentMaterialu")).default,
  WyborMaterialuLazy: (await import("@/components/materialy/WyborMaterialu")).default,
  DekoderIsoLazy: (await import("@/components/DekoderISO")).default,
  SimClientLazy: (await import("@/components/simulator/SimClient")).default,
  ProgramTaskLazy: (await import("@/components/lesson/ProgramTask")).default,
  WorkedStoryLazy: (await import("@/components/lesson/WorkedStory")).default,
  CssWidgetLazy: (await import("@/components/lesson/CssWidget")).default,
}));

/* `src/components/figs-lazy.tsx`: 169 grafik rejestru rysunków; lista czytana z pliku, żeby nie powtarzać jej tutaj. */
vi.mock("@/components/figs-lazy", async () => {
  const { readFileSync } = await import("node:fs"), { resolve } = await import("node:path"), dir = resolve("src/components");
  const o: Record<string, unknown> = {};
  for (const [, n, p, k] of readFileSync(`${dir}/figs-lazy.tsx`, "utf8").matchAll(/^export const (\w+) = dynamic\(\(\) => import\("([^"]+)"\)(?:\.then\(\(m\) => m\.(\w+)\))?\);$/gm))
    o[n] = ((await import(/* @vite-ignore */ `${dir}/${p.slice(2)}.tsx`)) as Record<string, unknown>)[k ?? "default"];
  return o;
});
