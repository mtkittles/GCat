"use client";
import Link from "next/link";
import { useMemo, useState } from "react";

export interface Pozycja { id: string; t: string; gdzie: string; n: number }
const POZA = "Dziś na żadnej stronie";
const norm = (s: string) => s.toLocaleLowerCase("pl").normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/ł/g, "l");

/** Rysunki pogrupowane według strony, na której stoją; wyszukiwanie po tytule, stronie i id. */
export default function ListaRysunkow({ lista }: { lista: Pozycja[] }) {
  const [q, setQ] = useState(""), [tylko, setTylko] = useState(false);
  const grupy = useMemo(() => {
    const s = norm(q.trim()), m = new Map<string, Pozycja[]>();
    for (const p of lista) if ((!tylko || p.n) && (!s || norm(`${p.t} ${p.gdzie} ${p.id}`).includes(s))) { const g = p.gdzie || POZA; m.set(g, [...(m.get(g) ?? []), p]); }
    return [...m].sort((a, b) => +(a[0] === POZA) - +(b[0] === POZA));
  }, [lista, q, tylko]);
  const ile = grupy.reduce((a, [, l]) => a + l.length, 0), zmienione = lista.filter((p) => p.n).length;
  return (
    <>
      <div className="op-szukaj">
        <input className="ed-search" type="search" value={q} placeholder="Tytuł rysunku, artykuł, lekcja…" aria-label="Szukaj rysunku" onChange={(e) => setQ(e.target.value)} />
        <label><input type="checkbox" checked={tylko} onChange={(e) => setTylko(e.target.checked)} /> tylko zmienione ({zmienione})</label>
        <span role="status">{ile} z {lista.length}</span>
      </div>
      {grupy.map(([g, l]) => (
        <section key={g} className="grid gap-2">
          <h2 className="card-h">{g}</h2>
          <div className="ed-index-grid">
            {l.map((p) => <Link key={p.id} href={`/edytor/rysunki/${p.id}`} prefetch={false}><code>{p.id}{p.n ? ` · zmienione: ${p.n}` : ""}</code><span>{p.t}</span></Link>)}
          </div>
        </section>
      ))}
      {!ile && <p className="text-muted">Nie ma takiego rysunku.</p>}
    </>
  );
}
