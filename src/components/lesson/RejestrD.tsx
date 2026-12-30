"use client";

import { useId, useState } from "react";
import { Fig, mapper, T } from "@/components/fig";
import { Przyciski, Przywroc, Suwak, zPrzykladem } from "@/components/sterowanie";
import { KOREKTA, PLYTKA_D, poKorekcie, przesuniecie, stanD, wymiar } from "@/lib/rejestr-d";

/* Lekcja F4.2: wartość w rejestrze D a tor środka freza i wymiar płytki. Rachunek: lib/rejestr-d.ts. */
const r1 = (x: number) => Math.round(x * 10) / 10, pl = (x: number, n: number) => x.toFixed(n).replace(".", ",").replace("-", "−");
const m = mapper([-22, 102, -14, 64], [8, 6, 344, 216]);
/** obrys o narożach r, odsunięty o e od konturu 80 × 50 */
function obrys(e: number) {
  const r = Math.max(0, PLYTKA_D.r + e) * m.u, x0 = m.X(-e), x1 = m.X(PLYTKA_D.x + e), y0 = m.Y(-e), y1 = m.Y(PLYTKA_D.y + e), A = (x: number, y: number) => `A${r1(r)} ${r1(r)} 0 0 1 ${r1(x)} ${r1(y)}`;
  return `M${r1(x0)} ${r1(y0 - r)}V${r1(y1 + r)}${A(x0 + r, y1)}H${r1(x1 - r)}${A(x1, y1 + r)}V${r1(y0 - r)}${A(x1 - r, y0)}H${r1(x0 + r)}${A(x0, y0 - r)}Z`;
}
/* lupa: 1 mm = 1500 jednostek, krawędź nominalna w środku */
const LX = 150, LK = 1500, lx = (v: number) => r1(LX - v * LK);

function Rejestr() {
  const id = useId(), [tryb, setTryb] = useState("korekta"), [fr, setFr] = useState("10"), [D, setD] = useState(5), [z, setZ] = useState(0);
  const lupa = tryb === "korekta", r = Number(fr) / 2, e = przesuniecie(D, r), stan = stanD(D, r);
  const dl = poKorekcie(PLYTKA_D.x, z), sz = poKorekcie(PLYTKA_D.y, z), od = dl - PLYTKA_D.x, wTol = Math.abs(od) <= KOREKTA.tolerancja + 1e-9, ex = lx(od / 2), tol = (KOREKTA.tolerancja / 2) * LK;
  return (
    <Fig id="f42rej" code="D1" title="Rejestr D a wymiar płytki" h={228}
      legend={lupa ? [["con", "krawędź po obróbce"], ["acc", "kontur z rysunku"], ["allow", "przedział tolerancji"]] : [["acc", "tor środka freza"], ["cut", "tor zapisany w programie"], ["allow", "półfabrykat"], ["plyta", "płytka po obróbce"]]}
      znak={lupa ? "przykład" : "uproszczony"} znakOpis={lupa ? "Tolerancję 80 ± 0,02 mm i rzeczywisty promień freza 4,98 mm przyjęto w przykładzie. Lupa pokazuje lewą krawędź w dużym powiększeniu." : "Rysunek pomija ugięcie i zużycie freza. Pokazuje tylko skutek wartości w rejestrze D."}
      caption={lupa ? <>Zużyty frez zostawił płytkę za dużą. Zmień korekcję zużycia tak, aby krawędź po obróbce znalazła się w przedziale tolerancji.</> : <>Sterowanie odsuwa środek freza o wartość D1, niezależnie od tego, jaki frez jest we wrzecionie.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <Przyciski label="Pokaż" v={tryb} set={setTryb} items={[["korekta", "korekta wymiaru"], ["frez", "dobór freza"]]} />
        {lupa ? <div className="ws-rows"><Suwak id={`${id}-z`} n="Korekcja zużycia D1" min={-0.06} max={0.06} step={0.005} v={z} set={setZ} txt={`${z > 0 ? "+" : ""}${pl(z, 3)} mm`} /></div>
          : <><Przyciski label="Frez we wrzecionie" v={fr} set={setFr} items={[["8", "⌀8"], ["10", "⌀10"], ["12", "⌀12"]]} />
            <div className="ws-rows"><Suwak id={`${id}-d`} n="Promień w rejestrze D1" min={2.5} max={10} step={0.5} v={D} set={setD} txt={`${pl(D, 1)} mm`} /></div></>}
        <dl className="mht-dl">
          {lupa ? <>
            <div><dt>Rejestr D1</dt><dd>{pl(KOREKTA.geometria, 3)} {z < 0 ? "−" : "+"} {pl(Math.abs(z), 3)} = {pl(KOREKTA.geometria + z, 3)} mm</dd></div>
            <div><dt>Wymiary płytki</dt><dd className={wTol ? undefined : "t-bad"}><b>{pl(dl, 2)} × {pl(sz, 2)} mm</b></dd></div>
          </> : <>
            <div><dt>Promień freza</dt><dd>{pl(r, 1)} mm</dd></div>
            <div><dt>Wymiary płytki</dt><dd className={stan === "ok" ? undefined : "t-bad"}><b>{pl(wymiar(PLYTKA_D.x, D, r), 0)} × {pl(wymiar(PLYTKA_D.y, D, r), 0)} mm</b></dd></div>
          </>}
        </dl>
        <p className="t83-dna" aria-live="polite">{lupa
          ? wTol ? "Oba wymiary mieszczą się w tolerancji. Program pozostał bez zmian." : od > 0 ? "Płytka jest za duża. Zmniejsz korekcję zużycia, aby frez przysunął się do konturu." : "Płytka jest za mała. Usuniętego materiału nie da się przywrócić, ale korekta poprawi następną sztukę."
          : stan === "ok" ? "Promień w rejestrze jest równy promieniowi freza. Krawędź freza przebiega po konturze." : stan === "za-duzy" ? `Na każdej krawędzi zostaje ${pl(e, 1)} mm materiału.` : stan === "mija" ? "Frez mija boki półfabrykatu. Płytka zachowuje ich wymiary." : `Frez wcina się w płytkę na ${pl(-e, 1)} mm z każdej strony. Przedmiot jest brakiem.`}</p>
        <div className="ia-akcje"><Przywroc /></div>
      </div>}>
      {(c) => lupa ? <g>
        <T x={LX} y={20} anchor="middle" cls="t-sm t-b">lewa krawędź płytki w powiększeniu</T>
        <rect x={20} y={34} width={r1(ex - 20)} height={136} className="tool" />
        <rect x={ex} y={34} width={r1(344 - ex)} height={136} className="p-con plyta" />
        <rect x={r1(LX - tol)} y={34} width={r1(2 * tol)} height={136} className="allow" />
        <line x1={LX} x2={LX} y1={30} y2={176} className="p-acc thick" />
        <T x={28} y={106} cls="t-sm">frez</T><T x={330} y={106} anchor="end" cls="t-sm">płytka</T>
        <line x1={lx(0.08)} x2={lx(-0.12)} y1={190} y2={190} className="p-dim" />
        {[-0.05, 0, 0.05, 0.1].map((v) => <g key={v}><line x1={lx(-v)} x2={lx(-v)} y1={186} y2={194} className="p-dim" /><T x={lx(-v)} y={208} anchor="middle" cls="t-tick">{v === 0 ? "X0" : `${v > 0 ? "+" : ""}${pl(v, 2)}`}</T></g>)}
        <T x={344} y={208} anchor="end" cls="t-tick">mm</T>
      </g> : <g>
        <defs><clipPath id={`${id}-polf`}><rect x={m.X(-2)} y={m.Y(52)} width={r1(84 * m.u)} height={r1(54 * m.u)} /></clipPath></defs>
        <rect x={r1(m.X(-2))} y={r1(m.Y(52))} width={r1(84 * m.u)} height={r1(54 * m.u)} className="allow" />
        <g clipPath={`url(#${id}-polf)`}><path d={obrys(e)} style={{ fill: "var(--paper)" }} /><path d={obrys(e)} className="p-con plyta" /></g>
        <path d={obrys(0)} className="p-cut thick" style={{ fill: "none" }} />
        <path d={obrys(D)} className="p-acc dashed" style={{ fill: "none" }} />
        <circle cx={r1(m.X(-D))} cy={r1(m.Y(25))} r={r1(r * m.u)} className="tool" /><circle cx={r1(m.X(-D))} cy={r1(m.Y(25))} r={2} className="pt" />
        <line x1={r1(m.X(-D))} y1={r1(m.Y(32)) } x2={r1(m.X(-D))} y2={r1(m.Y(37))} className="p-acc" markerEnd={c.a("acc")} />
        <T x={m.X(40)} y={m.Y(25) + 4} anchor="middle" cls="t-sm">kontur 80 × 50</T>
      </g>}
    </Fig>
  );
}
export default zPrzykladem(Rejestr);
