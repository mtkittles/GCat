"use client";

import Link from "next/link";
import { useId, useState, type ReactNode } from "react";
import { Dim, Fig, T } from "@/components/fig";
import SimClient from "@/components/simulator/SimClient";
import type { Pkt } from "@/lib/metody";
import { droga, naDrodze, zarys, type Ruch } from "@/lib/toczenie-ruchy";
import { usePrzebieg } from "./interaktywne-atlas";
import { Odtworz, Przyciski, Suwak } from "./interaktywne-obliczenia";
import { Pytanie } from "./interaktywne-przedmiot";
import { Glowny, mod1, n2, P, Posuw } from "./schematy-metod";

/*
  Lekcje 1.3.1 i 1.3.2 (raport 01–09, F2c): jeden symulator z listą krótkich programów (`content/programy/podstawy.ts`)
  i schemat trzech ruchów noża. Symulator bez zmian; po zmianie programu montuje się od nowa.
*/
export interface DemoProgram { slug: string; title: string; mode: "mill" | "lathe"; src: string; stock?: Record<string, number>; patrz: string }

export function ProgramyDemo({ programy, tytul, widok }: { programy: DemoProgram[]; tytul: string; widok?: "2d" | "3d" }) {
  const [slug, setSlug] = useState(programy[0].slug);
  const p = programy.find((x) => x.slug === slug)!;
  return (
    <figure className="grid gap-2 demo-fig prd" aria-label={tytul}>
      <figcaption className="demo-title">{tytul}</figcaption>
      <Przyciski label="Program" radio v={slug} set={setSlug} items={programy.map((x) => [x.slug, x.title])} />
      <p className="prd-patrz" aria-live="polite"><b>Na co patrzeć.</b> {p.patrz}</p>
      <SimClient key={p.slug} initial={p.src} mode={p.mode} stock={p.stock} showcase autoplay="wide" controls editable={false} view={widok} />
      <p className="sim-open"><Link className="btn ghost" href={`/symulator?program=${p.slug}`}>Otwórz w symulatorze <span aria-hidden>↗</span></Link><span>edycja, widok 3D, narzędzia i materiał</span></p>
    </figure>
  );
}

/* ================= ten sam pręt, trzy ruchy noża ================= */
const OPIS: Record<Ruch, { nazwa: string; posuw: string; widac: ReactNode }> = {
  czolo: { nazwa: "Planowanie czoła", posuw: "prostopadle do osi, od obwodu ku osi", widac: <>Zmienia się długość pręta, a średnica zostaje. Od gotowego czoła odmierzasz 40 mm.</> },
  wzdluz: { nazwa: "Toczenie wzdłużne", posuw: "równolegle do osi", widac: <>Na odcinku 40 mm powstaje powierzchnia walcowa ⌀30.</> },
  profil: { nazwa: "Toczenie profilowe", posuw: "po zarysie, w osiach X i Z", widac: <>Osobny wariant, niezależny od wałka z zadania: czop ⌀28 i przejście promieniem R2 do ⌀32.</> },
};

export function TrzyRuchy() {
  const id = useId();
  const [r, setR] = useState<Ruch>("czolo");
  const p = usePrzebieg();
  const s = 4.4, x0 = 306, y0 = 122, zL = -(x0 - 52) / s, X = (z: number) => x0 + s * z, Y = (m: number) => y0 - s * m;
  const pt = ([z, m]: Pkt): Pkt => [X(z), Y(m)];
  const gora = zarys(r, p.u, zL), dol = gora.slice(0, -1).map(([z, m]) => [z, -m] as Pkt).reverse();
  const { p: ost } = naDrodze(droga(r), p.u), [ox, oy] = pt(ost), gotowe = p.u >= 0.999;
  const L = r === "profil" ? 26 : 34, kat = (a: number): Pkt => [ox + L * Math.sin((a * Math.PI) / 180), oy - L * Math.cos((a * Math.PI) / 180)];
  const [a, b] = r === "profil" ? [3, 38] : [5, 85], ka = kat(a), kb = kat(b);
  const plytka: Pkt[] = [[ox, oy], ka, [ka[0] + kb[0] - ox, ka[1] + kb[1] - oy], kb], sr: Pkt = [plytka[2][0], plytka[2][1]];
  const o = OPIS[r];
  return (
    <Fig id="ttr" title={`Trzy ruchy noża: ${o.nazwa.toLowerCase()}`} h={236} legend={[["acc", "ruch główny, krawędź"], ["con", "ruch posuwowy"], "stock"]}
      caption="Pręt ⌀32 w przekroju, wymiary w jednej skali. Naddatek na czole jest pogrubiony."
      notes={<div className="wzor-suwaki fig-ws fig-obok">
        <Przyciski label="Ruch noża" radio v={r} set={(v) => { setR(v as Ruch); p.odNowa(); }} items={(Object.keys(OPIS) as Ruch[]).map((k) => [k, OPIS[k].nazwa])} />
        <div className="ws-rows met-suwak"><Suwak id={`${id}-u`} sym="Przebieg" min={0} max={100} step={1} v={Math.round(p.u * 100)} set={(v) => p.ustaw(v / 100)} txt={`${Math.round(p.u * 100)}%`} /></div>
        <div className="ia-akcje"><Odtworz play={p.play} set={p.przelacz} /></div>
        <div aria-live="polite"><dl className="met-dl"><div><dt>Ruch główny</dt><dd>obrót przedmiotu</dd></div><div><dt>Posuw noża</dt><dd>{o.posuw}</dd></div></dl><p className="t83-dna">{o.widac}</p></div>
      </div>}>
      {(c) => (
        <g ref={p.ref}>
          <rect x={10} y={y0 - 92} width={42} height={184} className="holder" /><rect x={52} y={y0 - 92} width={20} height={92 - 16 * s} className="holder" /><rect x={52} y={y0 + 16 * s} width={20} height={92 - 16 * s} className="holder" />
          <path d={P([...gora.map(pt), ...dol.map(pt)])} fill={c.hatch} className="p-con" />
          {[0, 1, 2, 3, 4].map((i) => { const f = mod1(i / 5 + p.u * 6) * Math.PI; return <path key={i} d={`M78 ${n2(y0 - 14 * s * Math.cos(f))}H${n2(X(-1))}`} className="met-obrot" opacity={n2(0.2 + 0.5 * Math.sin(f))} />; })}
          <line x1={4} y1={y0} x2={354} y2={y0} className="axis-c" />
          <path d={P(plytka)} className="cutter" /><circle cx={n2((ox + sr[0]) / 2)} cy={n2((oy + sr[1]) / 2)} r={4} className="p-con" fill="none" />
          <path d={r === "czolo" ? `M${n2(ox)} ${n2(oy)}L${n2(ox + (kb[0] - ox) * 0.3)} ${n2(oy + (kb[1] - oy) * 0.3)}` : `M${n2(ox)} ${n2(oy)}L${n2(ox + (ka[0] - ox) * 0.3)} ${n2(oy + (ka[1] - oy) * 0.3)}`} className="p-acc thick" />
          <Glowny c={c} d={`M30 ${y0 - 34}A9 34 0 0 1 30 ${y0 + 34}`} />
          {!gotowe && (r === "czolo" ? <Posuw c={c} d={`M${n2(ox + 43)} ${n2(Math.min(oy - 20, 150))}v32`} /> : <Posuw c={c} d={`M${n2(ox + 34)} ${n2(oy - L - 12)}h-32`} />)}
          {gotowe && r === "wzdluz" && <g><Dim c={c} x1={X(-40)} y1={Y(-15)} x2={X(0)} y2={Y(-15)} off={18} label="40" lside={1} /><Dim c={c} x1={X(-20)} y1={Y(15)} x2={X(-20)} y2={Y(-15)} label="⌀30" lside={1} lpos={0.3} /></g>}
          {gotowe && r === "profil" && <g><Dim c={c} x1={X(-8)} y1={Y(14)} x2={X(-8)} y2={Y(-14)} label="⌀28" lside={1} lpos={0.3} /><T x={X(-24)} y={Y(18.5)} anchor="middle" cls="t-mono t-dim">R2</T><line x1={X(-23.4)} y1={Y(17.6)} x2={X(-19.3)} y2={Y(14.8)} className="p-ext" /></g>}
          {gotowe && r === "czolo" && <T x={354} y={212} anchor="end" cls="t-sm">gotowe czoło</T>}
          <T x={84} y={228} cls="t-sm t-mut">uchwyt i pręt w przekroju</T>
        </g>
      )}
    </Fig>
  );
}

export function SprawdzToczenie() {
  return (
    <div className="wzor-suwaki fig-ws od-sprawdz">
      <Pytanie q="Nóż przesuwa się prostopadle do osi wałka i zostawia na obwodzie wąski rowek. Czy to planowanie czoła?" dobra={1} odp={["Tak", "Nie"]}
        wyj={() => <>To toczenie rowka. Kierunek posuwu jest taki sam jak przy planowaniu, ale ostrze pracuje w innym miejscu i powstaje inna powierzchnia. Porównaj programy „Planowanie czoła” i „Toczenie rowka”.</>} />
      <Pytanie q="W którym programie średnica zmienia się wzdłuż Z?" dobra={1} odp={["Toczenie wzdłużne", "Toczenie stożka"]}
        wyj={() => <>Na czopie X wynosi stale 30 mm. Na stożku rośnie z 28 do 32 mm na długości 20 mm, bo X i Z zmieniają się w jednym bloku.</>} />
      <Pytanie q="W którym programie ostrze dochodzi do osi obrotu?" dobra={1} odp={["Toczenie rowka", "Przecinanie pręta"]}
        wyj={() => <>Przecinak kończy ruch na X0. Nóż do rowków zatrzymuje się na X28 i zostawia dno rowka ⌀28 mm.</>} />
    </div>
  );
}
