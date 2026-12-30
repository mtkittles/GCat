"use client";

import { useId, useState } from "react";
import { Dim, Fig, mapper, Pt, T } from "@/components/fig";
import { FrezPion } from "@/components/fig-narzedzia";
import { Urwanie } from "@/components/fig-tokarka";
import { Odtworz, Przyciski, Przywroc, Suwak, useClock, zPrzykladem } from "@/components/sterowanie";
import { czasOsi, G00, przyPowierzchni, torG00, type Punkt, type Sposob } from "@/lib/tor-g00";

/* Lekcja F3.1: tor ruchu szybkiego zależy od prędkości osi, gdy jeden blok łączy X i Z. Rachunek: lib/tor-g00.ts. */
const R: [number, number, number, number] = [-36, 60, -13, 57], m = mapper(R, [8, 6, 344, 244]);
const r1 = (x: number) => Math.round(x * 10) / 10, pl = (x: number, n = 1) => x.toFixed(n).replace(".", ",").replace("-", "−");
const RUCH = 2.6;
/** punkt toru dla u z zakresu 0…1, po długości */
function naTorze(tor: readonly Punkt[], u: number) {
  const L = tor.slice(1).map((b, i) => Math.hypot(b.x - tor[i].x, b.z - tor[i].z)), suma = L.reduce((a, b) => a + b, 0);
  let d = u * suma;
  for (let i = 0; i < L.length; i++) { if (d <= L[i] || i === L.length - 1) { const k = L[i] ? Math.min(1, d / L[i]) : 1; return { x: tor[i].x + (tor[i + 1].x - tor[i].x) * k, z: tor[i].z + (tor[i + 1].z - tor[i].z) * k }; } d -= L[i]; }
  return tor[tor.length - 1];
}

function Tor() {
  const id = useId(), [sposob, setSposob] = useState<Sposob>("jeden"), [osie, setOsie] = useState("osobno"), [vx, setVx] = useState(24), [vz, setVz] = useState(36);
  const [ref, t, play, setPlay] = useClock(), [t0, setT0] = useState(0);
  const jeden = sposob === "jeden", tor = torG00(sposob, osie === "prosta", vx, vz), p = przyPowierzchni(tor), cz = czasOsi(vx, vz);
  const u = play ? Math.min(1, ((t - t0) % (RUCH + 0.9)) / RUCH) : 1, q = naTorze(tor, u), X = (v: number) => r1(m.X(v)), Y = (v: number) => r1(m.Y(v));
  // odcinki przed i po dojściu do powierzchni: dalszy ciąg kolizji na czerwono
  const odc = tor.slice(1).map((b, i) => [tor[i], b] as const);
  return (
    <Fig id="f31tor" code="G00" title="Którędy przemieści się frez" h={256} legend={["rap", "bad", ["plyta", "półfabrykat"]]}
      znak="uproszczony" znakOpis="Prędkości osi są przykładowe. Rysunek pomija ruch w osi Y, rozpędzanie osi i oprawkę. Sprawdza tylko kontakt freza z półfabrykatem."
      caption={<>Widok z boku. Frez przemieszcza się znad środka płytki do położenia X−20 Z−5 obok niej.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <Przyciski label="Zapis w programie" v={sposob} set={(k) => { setSposob(k as Sposob); setT0(t); }} items={[["jeden", "jeden blok"], ["osobne", "osobne bloki"]]} />
        <Przyciski label="Ruch osi" v={osie} set={(k) => { setOsie(k); setT0(t); }} disabled={!jeden} items={[["osobno", "niezależny"], ["prosta", "po prostej"]]} />
        <div className="ws-rows">
          <Suwak id={`${id}-x`} n="Prędkość osi X" min={12} max={60} step={2} v={vx} set={setVx} txt={`${vx} m/min`} />
          <Suwak id={`${id}-z`} n="Prędkość osi Z" min={12} max={60} step={2} v={vz} set={setVz} txt={`${vz} m/min`} />
        </div>
        <dl className="mht-dl">
          <div><dt>{jeden ? "Blok" : "Bloki"}</dt><dd>{jeden ? <code>G00 X-20. Y10. Z-5.</code> : <><code>G00 X-20. Y10.</code>, <code>G00 Z5.</code>, <code>G01 Z-5. F150</code></>}</dd></div>
          {jeden && <div><dt>Czas ruchu osi</dt><dd>X {pl(cz.x, 2)} s, Z {pl(cz.z, 2)} s</dd></div>}
          <div><dt>Wynik</dt><dd className={p.kolizja ? "t-bad" : undefined}><b>{p.kolizja ? "kolizja z płytką" : `odstęp ${pl(p.odstep)} mm`}</b></dd></div>
        </dl>
        <p className="t83-dna" aria-live="polite">{!jeden ? "Frez schodzi dopiero obok półfabrykatu. Prędkości osi nie zmieniają kształtu toru."
          : p.kolizja ? "Frez osiąga powierzchnię Z0, zanim minie krawędź półfabrykatu, i wchodzi w materiał ruchem szybkim."
          : "Przy tych ustawieniach frez mija krawędź półfabrykatu. Na maszynie o innych prędkościach osi ten sam blok może doprowadzić do kolizji."}</p>
        <div className="ia-akcje"><Odtworz play={play} set={(v) => { if (v) setT0(t); setPlay(v); }} /><Przywroc /></div>
      </div>}>
      {(c) => <g ref={ref}>
        <path d={`M${X(R[1])} ${Y(0)}H${X(G00.lewyBok)}V${Y(R[2])}H${X(R[1])}`} className="p-con plyta" />
        <Urwanie x1={X(R[1])} y1={Y(0)} x2={X(R[1])} y2={Y(R[2])} />
        <line x1={X(R[0])} x2={X(G00.lewyBok)} y1={Y(0)} y2={Y(0)} className="p-cons" /><T x={X(R[0]) + 2} y={Y(0) - 5} cls="t-mono t-sm">Z0</T>
        {odc.map(([a, b], i) => {
          const wKolizji = p.kolizja && b.z < 0, dziel = wKolizji && a.z > 0, s = dziel ? { x: p.x, z: 0 } : a, koniec = i === odc.length - 1;
          return <g key={i}>
            {(!wKolizji || dziel) && <line x1={X(a.x)} y1={Y(a.z)} x2={X(dziel ? s.x : b.x)} y2={Y(dziel ? 0 : b.z)} className={b.k === "cut" ? "p-cut thick" : "p-rap thick"} markerEnd={koniec && !dziel ? c.a(b.k === "cut" ? "cut" : "rap") : undefined} />}
            {wKolizji && <line x1={X(s.x)} y1={Y(s.z)} x2={X(b.x)} y2={Y(b.z)} className="p-bad thick" markerEnd={koniec ? c.a("bad") : undefined} />}
          </g>;
        })}
        <FrezPion x={X(q.x)} yTip={Y(q.z)} d={G00.frez * m.u} lc={18 * m.u} ch={8 * m.u} opacity={0.82} />
        {p.kolizja && <path d={`M${X(p.x) - 6} ${Y(0) - 6}l12 12m0 -12l-12 12`} className="p-bad thick" />}
        {!p.kolizja && jeden && <><line x1={X(p.x + 5)} x2={X(p.x + 5)} y1={Y(0)} y2={Y(-12)} className="p-ext" /><Dim c={c} x1={X(p.x + 5)} y1={Y(-10)} x2={X(G00.lewyBok)} y2={Y(-10)} label={pl(p.odstep)} lside={1} /></>}
        <Pt x={X(G00.start.x)} y={Y(G00.start.z)} label="X40 Z50" pos="ne" cls="t-mono t-b t-sm" />
        <T x={X(30)} y={Y(-7)} anchor="middle" cls="t-sm">płytka</T>
      </g>}
    </Fig>
  );
}
export default zPrzykladem(Tor);
