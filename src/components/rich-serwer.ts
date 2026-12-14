import { tex } from "@/components/Wzor";
import { lookup } from "@/components/ui/Term";
import { zbierzRich, type RichDane } from "./rich-dane";

/** Dane `RichDane` dla tekstów, które wyrenderuje komponent klienta (liczone przy buildzie). */
export function daneRich(...obj: unknown[]): RichDane {
  const z = zbierzRich(obj);
  return {
    tex: Object.fromEntries([...z.tex].map((t) => [t, tex(`\\displaystyle ${t}`, false)])),
    terms: Object.fromEntries([...z.terms].map((k) => [k, lookup(k)])),
  };
}
