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
  CssWidgetLazy: (await import("@/components/lesson/CssWidget")).default,
}));
