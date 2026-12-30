"use client";

import { useId, useState } from "react";
import { Dim, Fig, Step, T } from "@/components/fig";
import { Gwintownik, Ostrza } from "@/components/fig-narzedzia";
import { NARZEDZIA } from "@/lib/frezy2d";
import { useMedia } from "@/lib/ui/prefs";
import { czasPosuwu, obrotyNaObieg, OTWOR, pierwszyKontakt, pierwszyPelny, posuwG84, PRZEKROJ, punkt, wciecie, zKonca } from "@/lib/gwinty";
import { stozek } from "@/lib/otwory";
import { Odtworz, Przyciski, Przywroc, Suwak, useClock, zPrzykladem } from "@/components/sterowanie";

/* Gwinty (raport 01–09, karty 04.11–04.12): rodzaje gwintowników, przekrój pod G84, posuw G94/G95, tor osi freza i pierwszy kontakt. Rachunki: lib/gwinty.ts. */
const r1 = (x: number) => Math.round(x * 10) / 10;
const pl = (x: number, d = 2) => x.toFixed(d).replace(".", ",").replace("-", "−");
const zf = (z: number) => (Number.isInteger(z) ? pl(z, 0) : Number.isInteger(z * 10) ? pl(z, 1) : pl(z));
const P = (p: [number, number][]) => p.map(([x, y], i) => `${i ? "L" : "M"}${r1(x)} ${r1(y)}`).join("") + "Z";

/* ================= 04.11: rodzaje gwintowników, na telefonie 2 × 2 ================= */
const TYPY = [["proste", "rowki proste", "(wiór w rowkach)"], ["ostrze", "ostrze śrubowe", "(wiór do przodu)"], ["srubowe", "rowki śrubowe", "(wiór do chwytu)"], ["brak", "wygniatak", "(bez wióra)"]] as const;
export function RodzajeGwintownikow() {
  const waski = useMedia("(max-width: 639px)"), k = waski ? 1.15 : 1, u = 3.7, hw = (NARZEDZIA.gwintownikM10.d / 2) * u; // M10 × 1,5, DIN 371, px na mm
  const poz = (i: number): [number, number] => (waski ? [i % 2 ? 268 : 92, Math.floor(i / 2) * 250] : [50 + i * 90, 0]);
  return (
    <Fig id="tgw" code="gwintownik" title="Gwintowniki: rowki i kierunek odprowadzania wióra" h={waski ? 500 : 232} tel="360 / 500" legend={[["acc", "kierunek wióra"], ["cons", "nakrój"]]}
      caption={<>Gwintowniki M10 × 1,5 z boku. Część robocza 24 mm według DIN 371, chwyt skrócony. Strzałka pokazuje, dokąd uchodzi wiór.</>}>
      {(c) => (
        <g>
          {TYPY.map(([t, nazwa, wior], i) => { const [ox, oy] = poz(i), nak = (t === "proste" || t === "ostrze" ? 4.5 : 2.5) * 1.5 * u; return (
            <g key={t} transform={`translate(${ox} ${oy}) scale(${k})`}>
              <Gwintownik id={`tgw${i}`} x={0} yTip={160} d={2 * hw} p={1.5 * u} gw={NARZEDZIA.gwintownikM10.lc * u} nakroj={nak} l={148} rowki={t} />
              <rect x={-hw - 4} y={160 - nak} width={2 * hw + 8} height={nak} className="p-cons" fill="none" />
              {t === "ostrze" && <line x1={30} y1={150} x2={30} y2={182} className="p-acc" markerEnd={c.a("acc")} />}
              {t === "srubowe" && <line x1={30} y1={150} x2={30} y2={50} className="p-acc" markerEnd={c.a("acc")} />}
              {i === 0 && <>
                <line x1={-9} y1={34} x2={-28} y2={34} className="p-ext" /><Step x={-36} y={34} n={1} />
                <line x1={-18} y1={90} x2={-28} y2={90} className="p-ext" /><Step x={-36} y={90} n={2} />
                <line x1={-22} y1={150} x2={-28} y2={150} className="p-ext" /><Step x={-36} y={150} n={3} />
                <line x1={4} y1={100} x2={36} y2={100} className="p-ext" /><Step x={43} y={100} n={4} />
                <line x1={8} y1={21} x2={30} y2={10} className="p-ext" /><T x={32} y={12} cls="t-sm t-mut">kwadrat</T>
              </>}
              <T x={0} y={196} anchor="middle" cls="t-sm">{nazwa}</T><T x={0} y={208} anchor="middle" cls="t-sm t-mut">{wior}</T>
            </g>
          ); })}
        </g>
      )}
    </Fig>
  );
}

/* ================= 04.11: przekrój — którą głębokość programuję? ================= */
const SZ = 5, Z0Y = 46, YZ = (z: number) => r1(Z0Y - z * SZ), CX = 140, RO = 4.25, RG = 5;
export function PrzekrojGwintu() {
  const id = useId(), [rodz, setRodz] = useState("p"), [t0, setT0] = useState(0), [ref, t, play, setPlay] = useClock();
  const pr = rodz === "p" ? PRZEKROJ.przelotowy : PRZEKROJ.nieprzelotowy, Zk = zKonca(pr.Lg, pr.nz, pr.P), zp = pierwszyPelny(Zk, pr.nz, pr.P);
  const u = play ? ((t - t0) / 6) % 1 : 1, zc = pr.R + (Zk - pr.R) * Math.min(1, u / 0.8), zpc = pierwszyPelny(zc, pr.nz, pr.P), g = pr.grubosc;
  const dDno = rodz === "p" ? null : -(PRZEKROJ.nieprzelotowy.Lg + PRZEKROJ.nieprzelotowy.nz * 1.5 + PRZEKROJ.nieprzelotowy.luz), stz = stozek(8.5, 140);
  const X = (r: number) => r1(CX + r * SZ), zKon = Math.max(-g, Math.min(0, zpc));
  const zab = (s: 1 | -1) => { let d = `M${X(s * RO)} ${YZ(0)}`; for (let z = 0; z - 1.5 >= zKon - 1e-9; z -= 1.5) d += `L${X(s * RG)} ${YZ(z - 0.75)}L${X(s * RO)} ${YZ(z - 1.5)}`; return d; };
  const otwor: [number, number][] = rodz === "p" ? [[X(-RO), YZ(0)], [X(RO), YZ(0)], [X(RO), YZ(-g)], [X(-RO), YZ(-g)]] : [[X(-RO), YZ(0)], [X(RO), YZ(0)], [X(RO), YZ(dDno!)], [CX, YZ(dDno! - stz)], [X(-RO), YZ(dDno!)]];
  return (
    <Fig id="dgp" title="Którą głębokość programuję w G84?" h={246}
      legend={[["acc", "pełny zarys gwintu"], ["cons", "pierwszy pełny ząb"], "stock"]}
      caption={<>Przekrój, Z0 na górnej powierzchni. Rzeczywistą odległość do pełnego zarysu podaje rysunek narzędzia.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <Przyciski label="Otwór" radio v={rodz} set={setRodz} items={[["p", "Przelotowy, jak w programie"], ["n", "Otwór nieprzelotowy"]]} />
        <dl className="mht-dl" aria-live="polite">
          <div><dt>Nakrój</dt><dd>{rodz === "p" ? "B" : "C"}, {pr.nz} zwojów · {pl(pr.nz * pr.P, 1)} mm</dd></div>
          <div><dt>Pełny gwint</dt><dd>{pr.Lg} mm od Z0</dd></div>
          <div><dt>Koniec gwintownika</dt><dd><b>Z{zf(Zk)}</b></dd></div>
        </dl>
        <p className="t83-dna">{rodz === "p" ? `Pierwszy pełny ząb jest ${pl(pr.nz * pr.P, 1)} mm za końcem gwintownika. Żeby doszedł do spodu płyty, koniec musi zejść do Z−27,5. Sprawdź wolne miejsce pod płytą, także na wióry.` : `Zk = −(15 + 4,5) mm = −19,5 mm. Otwór ma pełną średnicę do 22 mm, czyli 2,5 mm luzu pod końcem gwintownika na wióry. Niżej jest stożek wiertła.`} Pierwszy pełny ząb: Z{zf(zp)}.</p>
        <div className="ia-akcje"><Odtworz play={play} set={(v) => { if (v) setT0(t); setPlay(v); }} /></div>
      </div>}>
      {(c) => <g ref={ref}>
        <rect x={X(-20)} y={YZ(0)} width={r1(40 * SZ)} height={g * SZ} fill={c.hatch} className="p-con" />
        <path d={P(otwor)} className="panel-bg" />
        {zpc < 0 && <><path d={zab(-1)} className="p-acc" fill="none" /><path d={zab(1)} className="p-acc" fill="none" /></>}
        <Gwintownik id={`${id}-g`} x={CX} yTip={YZ(zc)} d={2 * RG * SZ} p={pr.P * SZ} gw={24 * SZ} nakroj={pr.nz * pr.P * SZ} l={Math.max(34 * SZ, YZ(zc) - YZ(pr.R + 9))} rowki={rodz === "p" ? "ostrze" : "srubowe"} />
        <line x1={X(-RG - 1.5)} x2={X(RG + 1.5)} y1={YZ(zpc)} y2={YZ(zpc)} className="p-cons" />
        <line x1={CX} x2={CX} y1={YZ(pr.R + 9)} y2={YZ(-g - 1)} className="axis-c" />
        <line x1={X(-19)} x2={X(-RG - 2)} y1={YZ(pr.R)} y2={YZ(pr.R)} className="p-rap" /><T x={X(-19)} y={YZ(pr.R) - 4} cls="t-sm t-mono">R5</T>
        <T x={X(-19)} y={YZ(0) - 4} cls="t-sm t-mono">Z0</T>
        <line x1={X(RG + 2)} x2={X(19)} y1={YZ(Zk)} y2={YZ(Zk)} className="p-cut" /><T x={X(19)} y={YZ(Zk) + 14} anchor="end" cls="t-sm t-mono t-b">Z{zf(Zk)}</T>
        <Dim c={c} x1={X(13)} y1={YZ(0)} x2={X(13)} y2={YZ(-pr.Lg)} label={`${pr.Lg}`} lside={1} />
        {rodz === "n" && <><Dim c={c} x1={X(-11)} y1={YZ(0)} x2={X(-11)} y2={YZ(dDno!)} label="22" lside={-1} /><T x={X(-RO) - 6} y={YZ(dDno! - stz) + 6} anchor="end" cls="t-sm t-mut">stożek wiertła</T></>}
        {rodz === "p" && <T x={X(-19)} y={YZ(-g) + 14} cls="t-sm t-mut">wolne miejsce</T>}
      </g>}
    </Fig>
  );
}

/* ================= 04.11: posuw G84 przy G94 i G95 ================= */
export const PosuwGwintowania = zPrzykladem(function PosuwGwintowania() {
  const id = useId(), [tryb, setTryb] = useState<"G94" | "G95">("G94"), [n, setN] = useState(400), [t0, setT0] = useState(0), [ref, t, play, setPlay] = useClock();
  const F = posuwG84(tryb, n, 1.5), obr = play ? (t - t0) % 8 : 3, z = -obr * 1.5, a = obr * 2 * Math.PI, cx = 70, cy = 110;
  return (
    <Fig id="dgf" title="Posuw w G84 wynika ze skoku" h={210}
      legend={[["acc", "położenie gwintownika"], ["cons", "kolejne obroty"]]}
      caption={<>Gwint jednokrotny M10 × 1,5, więc skok jest równy podziałce. W gwincie wielokrotnym skok to krotność gwintu razy podziałka.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <Przyciski label="Tryb posuwu" radio v={tryb} set={(v) => setTryb(v as "G94" | "G95")} items={[["G94", "G94, mm/min"], ["G95", "G95, mm/obr"]]} />
        <div className="ws-rows"><Suwak id={`${id}-n`} n="Obroty" sym="n" min={200} max={800} step={50} v={n} set={setN} txt={`${n} obr/min`} /></div>
        <div className="ws-wynik" aria-live="polite">F = <b>{tryb === "G94" ? `${F} mm/min` : `${pl(F, 1)} mm/obr`}</b></div>
        <p className="t83-dna"><code>{tryb} G99 G84 Z-27.5 R5. F{tryb === "G94" ? F : "1.5"}</code>. Na obrót zawsze 1,5 mm. Droga od R5 do Z−27,5 to 32,5 mm, czyli {pl(czasPosuwu(32.5, n, 1.5), 2)} s w dół bez nawrotu i rozpędzania. Czy cykl przyjmuje G95, sprawdź w dokumentacji sterowania.</p>
        <div className="ia-akcje"><Odtworz play={play} set={(v) => { if (v) setT0(t); setPlay(v); }} /><Przywroc /></div>
      </div>}>
      {(c) => <g ref={ref}>
        <Ostrza x={cx} y={cy} d={84} z={3} obrot={90 - (a * 180) / Math.PI} kraw={1} />
        <path d={`M${cx + 20} ${cy - 54}A56 56 0 0 1 ${cx + 56} ${cy - 20}`} className="rot" markerEnd={c.a("dim")} fill="none" /><T x={cx} y={cy + 62} anchor="middle" cls="t-sm">obroty: {pl(obr, 1)}</T>
        {Array.from({ length: 9 }, (_, i) => <g key={i}><line x1={210} x2={250} y1={r1(40 + i * 18)} y2={r1(40 + i * 18)} className="p-cons" /><T x={256} y={r1(44 + i * 18)} cls="t-sm t-mono">{pl(-i * 1.5, 1)}</T></g>)}
        <Gwintownik id={`${id}-p`} x={230} yTip={r1(48 - (z / 1.5) * 18)} d={34} p={5.1} gw={58} nakroj={8} l={Math.max(24, r1(18 - (z / 1.5) * 18)) + 60} />
        <line x1={200} x2={262} y1={r1(40 - (z / 1.5) * 18)} y2={r1(40 - (z / 1.5) * 18)} className="p-acc thick" />
        <T x={262} y={24} cls="t-ax">Z od R, mm</T>
      </g>}
    </Fig>
  );
});

/* ================= 04.12: tor osi freza i pierwszy kontakt ================= */
const S12 = 11, TX = (x: number) => r1(150 + (x - OTWOR.x) * S12), TY = (y: number) => r1(124 - (y - OTWOR.y) * S12);
const RX = (r: number) => r1(60 + r * 22), RZ = (z: number) => r1(196 - (z + 16) * 32);
export const TorFrezaGwint = zPrzykladem(function TorFrezaGwint() {
  const id = useId(), [w, setW] = useState<"program" | "wariant">("program"), [widok, setWidok] = useState("gora"), [s0, setS] = useState(0.054), [t0, setT0] = useState(0), [ref, t, play, setPlay] = useClock();
  const s = play ? ((t - t0) / 14) % 1 : s0, q = punkt(w, s), wc = wciecie(q), k = pierwszyKontakt(w)!, d = Math.hypot(q.x - OTWOR.x, q.y - OTWOR.y);
  const probki = Array.from({ length: 401 }, (_, i) => punkt(w, i / 400));
  const sciezka = (pts: { x: number; y: number }[]) => pts.map((p, i) => `${i ? "L" : "M"}${TX(p.x)} ${TY(p.y)}`).join("");
  const obieg = obrotyNaObieg(2, 133, OTWOR.n);
  return (
    <Fig id="dtg" title="Gdzie zaczyna się skrawanie?" h={240}
      legend={[["cons", "tor osi freza"], ["acc", "obwiednia freza ⌀12"], ["s2", "pierwszy kontakt"], "plyta"]}
      caption={<>M16 × 2 w otworze ⌀14, frez ⌀12, środek otworu X30 Y30. Kontrola obwiedni, a nie pomiar uszkodzenia zwoju.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <Przyciski label="Tor" radio v={w} set={(v) => setW(v as "program" | "wariant")} items={[["program", "Tor z karty"], ["wariant", "Wejście półokręgiem"]]} />
        <Przyciski label="Widok" radio v={widok} set={setWidok} items={[["gora", "Z góry"], ["przekroj", "Przekrój"]]} />
        <div className="ws-rows"><Suwak id={`${id}-s`} n="Przebieg toru" min={0} max={1} step={0.002} v={s} set={(x) => { setPlay(false); setS(x); }} txt={`${Math.round(s * 100)}% toru`} /></div>
        <dl className="mht-dl" aria-live={play ? "off" : "polite"}><div><dt>X Y</dt><dd>{pl(q.x, 3)} {pl(q.y, 3)}</dd></div><div><dt>Z</dt><dd>{pl(q.z, 3)}</dd></div><div><dt>Wcięcie w ⌀14</dt><dd><b>{wc > 0 ? `${pl(wc, 3)} mm, kontakt` : "brak kontaktu"}</b></dd></div></dl>
        <p className="t83-dna">{w === "program" ? `Pierwszy kontakt wypada na prostej, w X${pl(k.q.x, 3)} Y${pl(k.q.y, 3)}, przed łukiem wejścia. Po łuku wyjścia frez kończy skrawanie na prostej powrotu.` : "Pierwszy kontakt wypada na półokręgu wejścia, a wyjście też jest łukiem. To wariant geometryczny do próby: profil wejścia, głębokość i warunki sprawdź u producenta freza."} W jednym obiegu wrzeciono wykonuje ok. {Math.round(obieg)} obrotów.</p>
        <div className="ia-akcje"><Odtworz play={play} set={(v) => { if (v) setT0(t - s * 14); else setS(s); setPlay(v); }} /><Przywroc /></div>
      </div>}>
      {(c) => <g ref={ref}>
        {widok === "gora" ? <>
          <path d={`M${TX(30 - 10)} ${TY(30)}a${10 * S12} ${10 * S12} 0 1 0 ${20 * S12} 0a${10 * S12} ${10 * S12} 0 1 0 ${-20 * S12} 0ZM${TX(23)} ${TY(30)}a${7 * S12} ${7 * S12} 0 1 0 ${14 * S12} 0a${7 * S12} ${7 * S12} 0 1 0 ${-14 * S12} 0Z`} fillRule="evenodd" className="p-con plyta" />
          <circle cx={TX(30)} cy={TY(30)} r={8 * S12} className="p-cons" fill="none" /><T x={TX(30) + 6} y={TY(30) - 8 * S12 - 4} cls="t-sm">⌀16</T><T x={TX(30) + 6} y={TY(30) - 7 * S12 + 12} cls="t-sm t-mut">⌀14</T>
          <path d={sciezka(probki)} className="p-cons" strokeWidth={1.2} fill="none" />
          <circle cx={TX(q.x)} cy={TY(q.y)} r={6 * S12} className="p-acc" fill="none" strokeWidth={1.6} />
          <circle cx={TX(q.x)} cy={TY(q.y)} r={3} className="p-fill-acc" />
          <circle cx={TX(k.q.x)} cy={TY(k.q.y)} r={4} className="p-fill-s2" />
          {wc > 0 && <T x={TX(q.x) + (q.x - 30) / Math.max(d, 1e-6) * 6.6 * S12} y={TY(q.y) - (q.y - 30) / Math.max(d, 1e-6) * 6.6 * S12 + 4} anchor="middle" cls="t-sm t-b">kontakt</T>}
          <line x1={TX(30) - 5} x2={TX(30) + 5} y1={TY(30)} y2={TY(30)} className="p-sym" /><line x1={TX(30)} x2={TX(30)} y1={TY(30) - 5} y2={TY(30) + 5} className="p-sym" />
        </> : <>
          <rect x={RX(7)} y={RZ(-11)} width={RX(10) - RX(7)} height={RZ(-16) - RZ(-11)} fill={c.hatch} className="p-con" />
          <line x1={RX(8)} x2={RX(8)} y1={RZ(-11)} y2={RZ(-16)} className="p-cons" /><T x={RX(8) + 4} y={RZ(-11) + 14} cls="t-sm">⌀16</T><T x={RX(7) - 4} y={RZ(-11) + 14} anchor="end" cls="t-sm t-mut">⌀14</T>
          <line x1={RX(0)} x2={RX(0)} y1={RZ(-11)} y2={RZ(-16)} className="axis-c" /><T x={RX(0) + 4} y={RZ(-11) + 14} cls="t-sm t-mut">oś otworu</T>
          <path d={probki.map((p, i) => `${i ? "L" : "M"}${RX(Math.hypot(p.x - 30, p.y - 30))} ${RZ(p.z)}`).join("")} className="p-cons" strokeWidth={1.2} fill="none" />
          <rect x={RX(Math.max(-2.5, d - 6))} y={RZ(q.z + 1)} width={RX(d + 6) - RX(Math.max(-2.5, d - 6))} height={RZ(q.z - 1) - RZ(q.z + 1)} className="cutter" opacity={0.75} />
          <line x1={RX(d + 6)} x2={RX(d + 6)} y1={RZ(q.z + 1.3)} y2={RZ(q.z - 1.3)} className="p-acc thick" />
          <circle cx={RX(d)} cy={RZ(q.z)} r={3} className="p-fill-acc" />
          {[-15, -14, -13, -12].map((z) => <T key={z} x={RX(10) + 6} y={RZ(z) + 4} cls="t-tick">Z{z}</T>)}
          <T x={RX(0)} y={232} cls="t-ax">odległość osi freza od osi otworu</T>
          {wc > 0 && <T x={RX(d + 6) + 6} y={RZ(q.z) - 10} cls="t-sm t-b">kontakt</T>}
        </>}
      </g>}
    </Fig>
  );
});

