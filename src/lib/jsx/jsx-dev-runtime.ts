/* To samo co jsx-runtime.ts dla `next dev`. */
import * as R from "react/jsx-dev-runtime";
import { zlamane } from "./akapit";

export type { JSX } from "react/jsx-dev-runtime";
export const Fragment = R.Fragment;
export const jsxDEV: typeof R.jsxDEV = (typ, props, ...reszta) => R.jsxDEV(typ, zlamane(typ, props), ...reszta);
