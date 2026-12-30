/*
  Własny `jsxImportSource` (tsconfig.json): zwykły React, a teksty akapitów, list, podpisów i komórek przechodzą przez
  regułę łamania wierszy z `lib/lamanie.ts`. Jedno miejsce dla całego serwisu: lekcji, artykułów MDX, kart i tekstów
  wpisanych w komponentach, więc przy pisaniu treści nie trzeba o tym pamiętać.
*/
import * as R from "react/jsx-runtime";
import { zlamane } from "./akapit";

export type { JSX } from "react/jsx-runtime";
export const Fragment = R.Fragment;
export const jsx: typeof R.jsx = (typ, props, klucz) => R.jsx(typ, zlamane(typ, props), klucz);
export const jsxs: typeof R.jsxs = (typ, props, klucz) => R.jsxs(typ, zlamane(typ, props), klucz);
