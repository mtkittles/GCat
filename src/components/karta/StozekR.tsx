"use client";

import { useId, useState } from "react";
import { Dim, Fig, mapper, T } from "@/components/fig";
import { Noz, Walek } from "@/components/fig-narzedzia";
import { Odtworz, Przyciski, Przywroc, Suwak, useClock, zPrzykladem } from "@/components/sterowanie";
import { czoloBezRozbiegu, rStozka, STOZEK } from "@/lib/cykle-proste";
import { adres } from "@/lib/kontur-g71";

/* Karta G90 G92 G94 (tokarka): R stożka liczy się od punktu początkowego, a nie od czoła. Rachunek: lib/cykle-proste.ts. */
const m = mapper([-32, 16, -5, 29], [8, 8, 344, 238]), pl = (v: number, n = 2) => String(+v.toFixed(n)).replace(".", ",").replace("-", "−");
const MALEJE = { d0: 48, d1: 40, l: 20 };
function Stozek() {
  const id = useId(), [zs, setZs] = useState(2), [kier, setKier] = useState<"rosnie" | "maleje">("rosnie"), [od, setOd] = useState<"start" | "czolo">("start"), [ref, t, play, setPlay] = useClock(), [t0, setT0] = useState(0);
  const s = kier === "rosnie" ? STOZEK : MALEJE, R0 = (s.d0 - s.d1) / 2, R = od === "start" ? rStozka(zs, s) : R0, rk = s.d1 / 2, rp = rk + R, czolo = od === "start" ? s.d0 : czoloBezRozbiegu(zs, s), XS = 27;
  const tor: [number, number, boolean][] = [[zs, XS, false], [zs, rp, false], [-s.l, rk, true], [-s.l, XS, true], [zs, XS, false]], czasy = [0.6, 2.2, 0.5, 0.7];
  let u = play ? (t - t0) % 4.8 : 0, i = 0; while (play && i < 3 && u >= czasy[i]) { u -= czasy[i]; i++; }
  const f = Math.min(1, u / czasy[i]), noz = [tor[i][0] + (tor[i + 1][0] - tor[i][0]) * f, tor[i][1] + (tor[i + 1][1] - tor[i][1]) * f];
  return (
    <Fig id="g90st" code="G90" title="Skąd wziąć R stożka" h={252} legend={["rap", "cut", ["cons", "przedłużenie stożka"], "walek", ...(od === "czolo" ? [["bad", "błąd kształtu"] as [string, string]] : [])]}
      znak="przykład" znakOpis="Górna połowa przedmiotu, ostatnie przejście cyklu. Stożek ma 4 mm różnicy promieni na długości 20 mm."
      caption={<>Przejście zaczyna się przed czołem. Dlatego R jest większe niż różnica promieni z rysunku.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <Przyciski label="Średnica w stronę uchwytu" radio v={kier} set={(v) => setKier(v as "rosnie" | "maleje")} items={[["rosnie", "rośnie"], ["maleje", "maleje"]]} />
        <Przyciski label="R policzone" radio v={od} set={(v) => setOd(v as "start" | "czolo")} items={[["start", "od punktu początkowego"], ["czolo", "tylko z rysunku"]]} />
        <div className="ws-rows"><Suwak id={`${id}-z`} n="Punkt początkowy" sym="Z" min={1} max={8} step={1} v={zs} set={setZs} txt={`${zs} mm`} /></div>
        <div className="ia-akcje"><Odtworz play={play} set={(v) => { if (v) setT0(t); setPlay(v); }} /><Przywroc /></div>
        <dl className="mht-dl">
          <div><dt>Różnica promieni</dt><dd>({s.d0} − {s.d1}) : 2 = <b>{pl(R0)} mm</b></dd></div>
          <div><dt>Długość przejścia</dt><dd>{s.l} + {zs} = <b>{s.l + zs} mm</b></dd></div>
          <div><dt>R w bloku</dt><dd>{od === "start" ? <>{pl(R0)} · {s.l + zs} : {s.l} = <b>{pl(R)}</b></> : <><b>{pl(R)}</b>, bez rozbiegu</>}</dd></div>
          <div><dt>Średnica na czole</dt><dd><b>⌀{pl(czolo)}</b>{od === "czolo" ? <> zamiast ⌀{s.d0}</> : null}</dd></div>
          <div><dt>Blok</dt><dd><code>{`G90 X${s.d1}. Z-${s.l}. R${adres(R)} F0.25`}</code></dd></div>
        </dl>
      </div>}>
      {(c) => <g ref={ref}>
        <Walek m={m} pts={[[0, czolo / 2], [-s.l, rk], [-s.l, 25], [-32, 25]]} polowa urwany />
        {od === "czolo" && <polygon points={[[0, s.d0 / 2], [0, czolo / 2], [-s.l, rk]].map(([z, r]) => `${m.X(z).toFixed(1)},${m.Y(r).toFixed(1)}`).join(" ")} className="p-fill-bad" style={{ stroke: "none" }} />}
        <line x1={m.X(-32)} x2={352} y1={m.Y(0)} y2={m.Y(0)} className="axis-c" />
        <line x1={m.X(0)} y1={m.Y(czolo / 2)} x2={m.X(zs)} y2={m.Y(rp)} className="p-cons" /><line x1={m.X(-s.l)} x2={m.X(zs + 4)} y1={m.Y(rk)} y2={m.Y(rk)} className="p-cons" /><line x1={m.X(zs)} x2={m.X(zs + 4)} y1={m.Y(rp)} y2={m.Y(rp)} className="p-cons" />
        {tor.slice(1).map((q, j) => (!play || j <= i) && <line key={j} x1={m.X(tor[j][0])} y1={m.Y(tor[j][1])} x2={m.X(play && j === i ? noz[0] : q[0])} y2={m.Y(play && j === i ? noz[1] : q[1])} className={q[2] ? "p-cut" : "p-rap"} markerEnd={play ? undefined : c.a(q[2] ? "cut" : "rap")} />)}
        {!play && <><Dim x1={m.X(zs + 3)} y1={m.Y(Math.min(rp, rk))} x2={m.X(zs + 3)} y2={m.Y(Math.max(rp, rk))} label="R" c={c} cls="t-mono t-b t-acc" lside={1} />
          <Dim x1={m.X(-s.l)} y1={m.Y(0)} x2={m.X(0)} y2={m.Y(0)} off={22} label={String(s.l)} c={c} cls="t-mono" /><Dim x1={m.X(0)} y1={m.Y(0)} x2={m.X(zs)} y2={m.Y(0)} off={22} label={zs > 2 ? String(zs) : ""} c={c} cls="t-mono t-b" />
          {zs < 3 && <T x={m.X(zs) + 14} y={m.Y(0) + 26} cls="t-mono t-b">{String(zs)}</T>}</>}
        {play && <Noz typ={kier === "maleje" ? "wykanczajacy" : "zgrubny"} tip={[m.X(noz[0]), m.Y(noz[1])]} s={m.u} dl={9} kraw={tor[i + 1][2] ? 1 : 0} />}
      </g>}
    </Fig>
  );
}
export default zPrzykladem(Stozek);
