/* Macierz sześciu grup ISO 513 (kc1, Vc toczenia, wiór, zużycie, ostrze, chłodzenie); nagłówek kolumny wybiera grupę. */
import { GRUPY, GRUPY_OPIS, type Grupa } from "@/lib/materialy";
import { Dot, kcGrupy, vtGrupy, zakres } from "./wspolne";

const ROWS: { k: string; v: (x: Grupa) => string }[] = [
  { k: "kc1 [N/mm²]", v: (x) => zakres(kcGrupy(x)) },
  { k: "Vc tocz. [m/min]", v: (x) => zakres(vtGrupy(x)) },
  { k: "Wiór", v: (x) => GRUPY_OPIS[x].krotko.wior },
  { k: "Zużycie", v: (x) => GRUPY_OPIS[x].krotko.zuzycie },
  { k: "Ostrze", v: (x) => GRUPY_OPIS[x].krotko.ostrze },
  { k: "Chłodzenie", v: (x) => GRUPY_OPIS[x].krotko.chlodzenie },
];

export default function Macierz({ g, onPick }: { g: Grupa; onPick: (x: Grupa) => void }) {
  return (
    <div className="mt-mx-wrap" tabIndex={0} aria-label="Macierz grup — przewiń w bok">
      <table className="mt-mx">
        <caption className="sr-only">Sześć grup ISO 513 w skrócie</caption>
        <thead>
          <tr>
            <td />
            {GRUPY.map((x) => (
              <th key={x} scope="col" className={x === g ? "is-sel" : undefined}>
                <button type="button" aria-pressed={x === g} onClick={() => onPick(x)}><span><Dot g={x} />{x}</span><small>{GRUPY_OPIS[x].nazwa}</small></button>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {ROWS.map((r) => (
            <tr key={r.k}>
              <th scope="row">{r.k}</th>
              {GRUPY.map((x) => <td key={x} className={x === g ? "is-sel" : undefined}>{r.v(x)}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
