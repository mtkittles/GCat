/* Zakładka Opis: wiór, zużycie, ostrze, chłodzenie grupy i jej rysunek (figs-materialy.tsx). */
import type { ReactNode } from "react";
import { materialyFigs } from "@/components/technologia/figs-materialy";
import { GRUPY_OPIS, type Grupa } from "@/lib/materialy";

export default function TabOpis({ g, refs }: { g: Grupa; refs: (src: string[]) => ReactNode }) {
  const o = GRUPY_OPIS[g];
  const Fig = materialyFigs[o.fig];
  return (
    <>
      <dl className="mt-prof">
        {([["Wiór", o.wior], ["Zużycie", o.zuzycie], ["Ostrze", o.ostrze], ["Chłodzenie", o.chlodzenie]] as const).map(([k, z]) =>
          z ? <div key={k}><dt>{k}</dt><dd>{z.t}{refs(z.src)}</dd></div> : null)}
      </dl>
      {Fig && <div className="mt-fig">{Fig()}</div>}
    </>
  );
}
