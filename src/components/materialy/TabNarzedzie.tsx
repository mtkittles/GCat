"use client";
/* Zakładka Narzędzie: dobór według Sandvik Coromant i ISCAR, osobno dla toczenia, frezowania i wiercenia.
   To jedyne miejsce w serwisie z gatunkami grup — kontroluje to tests/materialy.test.ts (gatunkiW). */
import { useState, type ReactNode } from "react";
import { GRUPY_OPIS, OBROBKI, type Grupa, type Obrobka } from "@/lib/materialy";

export default function TabNarzedzie({ g, refs }: { g: Grupa; refs: (src: string[]) => ReactNode }) {
  const [obr, setObr] = useState<Obrobka>("tocz");
  const o = GRUPY_OPIS[g];
  return (
    <>
      <div className="mt-sub" role="group" aria-label="Obróbka">
        {OBROBKI.map((x) => <button key={x.k} type="button" className="pill-f" aria-pressed={obr === x.k} onClick={() => setObr(x.k)}>{x.label}</button>)}
      </div>
      <table className="mt-ntbl">
        <caption className="sr-only">Dobór narzędzia — grupa {g}, {OBROBKI.find((x) => x.k === obr)!.label.toLowerCase()}</caption>
        <tbody>
          {o.narzedzie[obr].map((w) => (
            <tr key={w.k}><th scope="row">{w.k}</th><td>{w.v}{refs(w.src)}</td></tr>
          ))}
        </tbody>
      </table>
      <p className="mt-note">Pierwszy wybór producenta to punkt startowy; gatunek dobiera się do warunków: stabilności, cięcia przerywanego, chłodzenia.</p>
    </>
  );
}
