import { rozbijSymbole } from "@/lib/symbole";

/** Wzór albo symbol z indeksami dolnymi: „D_otw ≈ D − P”, „vc = π · D · n / 1000”. */
export default function Symbole({ t }: { t: string }) {
  return <>{rozbijSymbole(t).map((k, i) => typeof k === "string" ? k : <span key={i} className="sym-i">{k.b}<sub>{k.i}</sub></span>)}</>;
}
