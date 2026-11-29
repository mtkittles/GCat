"use client";
/*
  Fragment przewodnika w innym artykule: <Widget id="materialy" grupa="m" zakladka="narzedzie" />.
  Jedna zakładka jednej grupy z tych samych danych (src/lib/materialy.ts) — tabel doboru nie przepisuje się ręcznie.
  Adresu strony nie zmienia; odnośnik pod kartą prowadzi do pełnego przewodnika z tą grupą i zakładką.
*/
import { useState } from "react";
import { GRUPY_OPIS, MATERIALY, ZAKLADKI, type Grupa, type Zakladka } from "@/lib/materialy";
import KartaGrupy from "./KartaGrupy";
import type { Zrodla } from "./wspolne";

export default function FragmentMaterialu({ g, tab, zrodla }: { g: Grupa; tab: Zakladka; zrodla: Zrodla }) {
  const [mid, setMid] = useState(() => MATERIALY.find((m) => m.group === g)!.id);
  const label = ZAKLADKI.find((t) => t.k === tab)!.label.toLowerCase();
  return (
    <section className="mt-wyb mt-frag" aria-label={`Grupa ${g} (${GRUPY_OPIS[g].nazwa}) — ${label}, z przewodnika po materiałach`}>
      <KartaGrupy g={g} tab={tab} mid={mid} onPick={setMid} zrodla={zrodla} />
    </section>
  );
}
