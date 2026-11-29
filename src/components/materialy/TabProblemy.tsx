/* Zakładka Problemy: objaw → rada, po trzy na grupę (formy zużycia objaśnia artykuł „Zużycie ostrza”). */
import type { ReactNode } from "react";
import { GRUPY_OPIS, type Grupa } from "@/lib/materialy";

export default function TabProblemy({ g, refs }: { g: Grupa; refs: (src: string[]) => ReactNode }) {
  return (
    <ul className="mt-prob">
      {GRUPY_OPIS[g].problemy.map((p) => (
        <li key={p.objaw}><b>{p.objaw}</b><span>{p.rada}{refs(p.src)}</span></li>
      ))}
    </ul>
  );
}
