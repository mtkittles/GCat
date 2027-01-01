"use client";

import { useId, useState } from "react";
import { Dim, Fig, mapper, Pt, T } from "@/components/fig";
import { Odtworz, Przywroc, Suwak, useClock, zPrzykladem } from "@/components/sterowanie";
import { FREZ, NAJAZD, najazd, srodek } from "@/lib/najazd-naroze";

/* Lekcja F4.3: odległość punktu wejścia od naroża wewnętrznego, promień łuku i naddatek na sąsiedniej ścianie. Rachunek: lib/najazd-naroze.ts. */
const m = mapper([-5, 32, -5, 23], [10, 6, 340, 250]), RN = 6, XK = 27, LUK = 1.6, KONTUR = 1.3;
const pl = (x: number) => String(Math.round(x * 10) / 10).replace(".", ",").replace("-", "−");
const adres = (v: number) => (Number.isInteger(v) ? `${v}.` : String(v));
const p = (x: number, y: number) => `${m.X(x).toFixed(1)} ${m.Y(y).toFixed(1)}`, a = (r: number) => `${(r * m.u).toFixed(1)} ${(r * m.u).toFixed(1)}`;

function Naroze() {
  const id = useId(), [R, setR] = useState(NAJAZD.R), [d, setD] = useState(NAJAZD.d), [n, setN] = useState(NAJAZD.n);
  const [ref, t, play, setPlay] = useClock(), [t0, setT0] = useState(0);
  const w = najazd({ R, d, n }), alarm = w.stan === "alarm", zle = alarm || w.stan === "sciana" || w.stan === "naddatek", r = FREZ.r;
  // ruch: łuk najazdu, odcinek konturu, krótki postój; bez ruchu frez stoi na początku łuku, gdzie sięga najdalej w stronę naroża
  const u = play ? (t - t0) % (LUK + KONTUR + 0.5) : 0, k = Math.min(1, u / LUK), dalej = Math.min(1, Math.max(0, (u - LUK) / KONTUR));
  const [lx, ly] = srodek({ R, d }, k), x = lx + (XK - d) * dalej, y = ly, wsz = Math.sqrt(Math.max(0, 2 * r * n - n * n));
  // naddatek na obu ścianach; po wejściu na kontur znika za frezem
  const kon = k < 1 ? `L${p(32, 0)}L${p(32, n)}` : `L${p(d, 0)}A${a(r)} 0 0 1 ${p(d - wsz, n)}`;
  const nad = `M${p(0, 23)}L${p(0, RN)}A${a(RN)} 0 0 0 ${p(RN, 0)}${kon}L${p(RN, n)}A${a(RN - n)} 0 0 1 ${p(n, RN)}L${p(n, 23)}Z`;
  // część freza, która wchodzi w naddatek albo w gotową ścianę
  const gl = n - (x - r), c2 = Math.sqrt(Math.max(0, r * r - (n - x) ** 2));
  return (
    <Fig id="f43wn" code="G03 R" title="Punkt wejścia w pobliżu naroża wewnętrznego" h={262}
      legend={[["arc", "ruch po łuku najazdu"], ["acc", "tor środka freza"], ["allow", "naddatek"], "plyta"]}
      znak="uproszczony" znakOpis="Widok z góry, frez ⌀10 mm, kod G41. Rysunek pomija odcinek z włączeniem korekcji i ugięcie narzędzia. Zapas dobierasz do naddatku i dokładności półfabrykatu."
      caption={<>Kontur biegnie od naroża w prawo, punkt (0, 0) leży w narożu gotowych ścian. Na początku łuku frez sięga najdalej w stronę sąsiedniej ściany.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <div className="ws-rows">
          <Suwak id={`${id}-r`} n="Promień łuku najazdu" sym="R" min={4} max={14} step={1} v={R} set={setR} txt={`${R} mm`} />
          <Suwak id={`${id}-d`} n="Odległość wejścia od ściany" sym="d" min={8} max={22} step={0.5} v={d} set={setD} txt={`${pl(d)} mm`} />
          <Suwak id={`${id}-n`} n="Naddatek na ścianie" sym="n" min={0} max={2} step={0.5} v={n} set={setN} txt={`${pl(n)} mm`} />
        </div>
        <dl className="mht-dl">
          <div><dt>Najazd</dt><dd><code>{`G41 D1 G01 X${adres(d - R)} Y${adres(R)}`}</code> <code>{`G03 X${adres(d)} Y0. R${adres(R)}`}</code></dd></div>
          <div><dt>Potrzebna odległość</dt><dd>więcej niż {pl(w.potrzebna)} mm</dd></div>
          <div><dt>Odstęp freza od naddatku</dt><dd className={zle ? "t-bad" : undefined}><b>{alarm ? "brak toru" : w.odstep < 0 ? "brak" : `${pl(w.odstep)} mm`}</b></dd></div>
        </dl>
        <p className={`t83-dna${zle ? " t-bad" : ""}`} aria-live="polite">{alarm ? "Promień łuku nie jest większy niż promień freza. Środek freza nie ma toru, a sterowanie zgłasza alarm."
          : w.stan === "sciana" ? `Frez wcina się w gotową ścianę o ${pl(R - d)} mm. Odsuń punkt wejścia od naroża albo zmniejsz promień łuku.`
          : w.stan === "naddatek" ? `Na początku łuku frez wchodzi w naddatek na ${pl(-w.odstep)} mm. Zaczyna skrawać sąsiednią ścianę, zanim dojdzie do konturu.`
          : w.stan === "styk" ? "Frez dotyka naddatku na początku łuku. Potrzebny jest dodatkowy zapas."
          : "Frez mija naddatek na sąsiedniej ścianie. Zmniejsz odległość wejścia i sprawdź, kiedy zacznie skrawać za wcześnie."}</p>
        <div className="ia-akcje"><Odtworz play={play} set={(v) => { if (v) setT0(t); setPlay(v); }} /><Przywroc /></div>
      </div>}>
      {(c) => <g ref={ref}>
        <path d={`M${p(-5, 23)}L${p(0, 23)}L${p(0, RN)}A${a(RN)} 0 0 0 ${p(RN, 0)}L${p(32, 0)}L${p(32, -5)}L${p(-5, -5)}Z`} className="p-con plyta" />
        {n > 0 && <path d={nad} className="allow" />}
        {n > 0 && k === 1 && <path d={`M${p(x, 0)}A${a(r)} 0 0 0 ${p(x + wsz, n)}L${p(32, n)}L${p(32, 0)}Z`} className="allow" />}
        <line x1={m.X(d)} y1={m.Y(0)} x2={m.X(31)} y2={m.Y(0)} className="p-cut thick" markerEnd={c.a("cut")} />
        {!alarm && <circle cx={m.X(x)} cy={m.Y(y)} r={r * m.u} className="tool" />}
        {!alarm && gl > 0.001 && k < 1 && <path d={`M${p(n, y + c2)}A${a(r)} 0 0 0 ${p(n, y - c2)}Z`} className="p-fill-bad" />}
        <path d={`M${p(d - R, R)}A${a(R)} 0 0 0 ${p(d, 0)}`} className={alarm ? "p-bad thick" : "p-arc thick"} fill="none" markerEnd={c.a(alarm ? "bad" : "arc")} />
        {!alarm && <path d={`M${p(d - R + r, R)}A${a(R - r)} 0 0 0 ${p(d, r)}L${p(XK, r)}`} className="p-acc dashed" fill="none" />}
        {!alarm && <Pt x={m.X(x)} y={m.Y(y)} dot="pt-acc" />}
        <Pt x={m.X(d)} y={m.Y(0)} />
        <Dim c={c} x1={m.X(0)} y1={m.Y(-2.4)} x2={m.X(d)} y2={m.Y(-2.4)} label={pl(d)} cls="t-mono t-b" lside={1} />
        <T x={m.X(31)} y={m.Y(-3.2)} anchor="end" cls="t-mut t-sm">obrabiana ściana</T>
        <T x={m.X(31)} y={m.Y(20)} anchor="end" cls="t-sm">frez ⌀10</T>
      </g>}
    </Fig>
  );
}
export default zPrzykladem(Naroze);
