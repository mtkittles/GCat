"use client";
/* „Rozpoznaj wiór” (raport 01–09, 07.L02): losowane przypadki z wyjaśnieniem; „za mało danych” bywa dobrą odpowiedzią. */
import PasekRysunku from "@/components/PasekRysunku";
import { useRef, useState } from "react";
import { QUIZ, type Oper } from "@/lib/wiory";
import { Przyciski } from "@/components/sterowanie";
import RysWiora from "./RysWiora";
import { zOpisami } from "@/lib/opisy";

type Zakres = Oper | "wszystkie";
const pula = (z: Zakres) => QUIZ.filter((q) => z === "wszystkie" || q.oper === z);

function Quiz() {
  const [z, setZ] = useState<Zakres>("wszystkie"), [idQ, setIdQ] = useState(QUIZ[0].id), [odp, setOdp] = useState<number | null>(null);
  const [byly, setByly] = useState<string[]>([QUIZ[0].id]), [wynik, setWynik] = useState<[number, number]>([0, 0]);
  const tyt = useRef<HTMLParagraphElement>(null);
  const q = QUIZ.find((x) => x.id === idQ)!, p = pula(z);
  const pokaz = (id: string, b: string[]) => { setIdQ(id); setByly(b); setOdp(null); };
  const nastepne = () => {
    let zost = p.filter((x) => !byly.includes(x.id)), b = byly;
    if (!zost.length) { zost = p.filter((x) => x.id !== idQ); b = []; }      // cała pula pokazana: zaczyna się od nowa
    const n = zost[Math.floor(Math.random() * zost.length)];
    pokaz(n.id, [...b, n.id]); tyt.current?.focus();
  };
  const zmien = (v: string) => { const nz = v as Zakres, n = pula(nz)[0]; setZ(nz); setWynik([0, 0]); pokaz(n.id, [n.id]); };
  const wybierz = (i: number) => { if (odp !== null) return; setOdp(i); setWynik(([a, b]) => [a + (i === q.ok ? 1 : 0), b + 1]); };
  return (
    <figure className="n3d wq" aria-label="Ćwiczenie: rozpoznaj wiór">
      <PasekRysunku title="Rozpoznaj wiór" skala={false} />
      <Przyciski radio label="Obróbka" v={z} set={zmien} items={[["wszystkie", "wszystkie"], ["toczenie", "toczenie"], ["frezowanie", "frezowanie"], ["wiercenie", "wiercenie"]]} />
      <div className="wq-pyt">
        <RysWiora k={q.ksztalt} w={170} h={110} />
        <p ref={tyt} tabIndex={-1}><small>{q.oper}</small>{q.pyt}</p>
      </div>
      <div className="wq-odp" role="group" aria-label="Odpowiedzi">
        {q.odp.map((o, i) => <button key={o} type="button" disabled={odp !== null} className={odp === null ? "" : i === q.ok ? "is-ok" : i === odp ? "is-zle" : ""} onClick={() => wybierz(i)}>{o}{odp !== null && i === q.ok ? " ✓" : ""}</button>)}
      </div>
      <div className="wq-wyj" role="status">
        {odp !== null && <><p><b>{odp === q.ok ? "Dobrze." : "Nie tym razem."}</b> {q.dlaczego}</p>{q.brak && <p><b>Czego brakuje:</b> {q.brak}</p>}</>}
      </div>
      <div className="ia-akcje wq-dol">
        <button type="button" className="ia-play" onClick={nastepne}>{odp === null ? "Losuj inne" : "Następne pytanie"}</button>
        <span>Wynik: {wynik[0]} z {wynik[1]}</span>
      </div>
    </figure>
  );
}

export default zOpisami("wiory-quiz", Quiz);
