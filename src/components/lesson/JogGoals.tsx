import { GlowaKarty, ListaKrokow, OsKrokow } from "@/components/Kroki";

/*
  Cele ćwiczeń JOG (frezarka, tokarka, przesunięcia) na wspólnej karcie kroków: bieżący cel pomarańczowy, osiągnięty zielony.
  Zielony oznacza tylko wykonane (audyt wizualny #31, V06).
*/

export interface JogGoalItem { code: string; label: string }

export function JogTarget({ items, done, win }: { items: JogGoalItem[]; done: number; win: string }) {
  if (items.length === 0) return null;
  const g = items[done], ton = g ? "praca" : "gotowe";
  return (
    <div className="kk jog-cel">
      <GlowaKarty zywa ton={ton} tytul={g ? <>Cel {done + 1} z {items.length}: <code>{g.code}</code></> : `Zrobione ${items.length} z ${items.length}`} opis={g ? g.label : win} />
      <OsKrokow mala n={items.length} p={done / items.length} ton={ton} />
    </div>
  );
}

export function JogList({ items, done }: { items: JogGoalItem[]; done: number }) {
  if (items.length === 0) return null;
  return <div className="kk"><ListaKrokow label="Cele" kroki={items.map((q, i) => ({ t: <><code>{q.code}</code> {q.label}</>, stan: i < done ? "zrobiony" : i === done ? "teraz" : "dalej" }))} /></div>;
}
