"use client";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight } from "lucide-react";

/* Strona główna: „Od czego zacząć”. Na komputerze cztery karty (od 1200 px w rzędzie, niżej dwa rzędy po dwie); poniżej 900 px jedna naraz, wybierana zakładką (klasa is-off). */
export interface Droga { h: string; tab: string; p: string; k: { href: string; t: string }[] }
export default function Start({ drogi }: { drogi: Droga[] }) {
  const [w, setW] = useState(0);
  return (
    <div className="zc-w">
      <div className="mz-tab zc-tab" role="group" aria-label="Czego szukasz">{drogi.map((s, i) => <button key={s.tab} type="button" aria-pressed={w === i} onClick={() => setW(i)}>{s.tab}</button>)}</div>
      <div className="zc">
        {drogi.map((s, i) => (
          <section key={s.h} className={`zc-k${w === i ? "" : " is-off"}`}>
            <h3>{s.h}</h3><p>{s.p}</p>
            <ol>{s.k.map((x) => <li key={x.href}><Link href={x.href}>{x.t}<ArrowRight aria-hidden /></Link></li>)}</ol>
          </section>
        ))}
      </div>
    </div>
  );
}
