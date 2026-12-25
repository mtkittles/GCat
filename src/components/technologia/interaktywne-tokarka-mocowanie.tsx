"use client";

import { useId, useState } from "react";
import { Dim, Fig, T } from "@/components/fig";
import { Tarcza } from "@/components/czujnik/Tarcza";
import { belka } from "@/lib/ugiecie";
import { przeswit } from "@/lib/tuleja";
import { BICIE, odlegloscOdOsi, ugiecieWzgledne, WALEK, wariantWyt, wskazanieBicia, wysiegMin, ZAD_WYT, type PodparcieWalka as TypPodparcia } from "@/lib/mocowanie";
import { Odtworz, Przyciski, Przywroc, Suwak, useClock, zPrzykladem } from "@/components/sterowanie";
import { Pytanie } from "./interaktywne-przedmiot";

/*
  Dział Mocowanie, toczenie (raport 01–09, paczka E4b, karty 08.04 i 08.07). Tuleja z E8 (src/content/tulejaM36.ts),
  wałek ⌀40 × 120 z lekcji 08.01, wspólna tarcza czujnika. Proporcje poglądowe, odchyłki powiększone.
*/

type Pt = [number, number];
const P = (pts: Pt[], z = true) => pts.map(([x, y], i) => `${i ? "L" : "M"} ${x.toFixed(1)} ${y.toFixed(1)}`).join(" ") + (z ? " Z" : "");
const R = (x: number, y: number, w: number, h: number) => P([[x, y], [x + w, y], [x + w, y + h], [x, y + h]]);
const r1 = (x: number) => Math.round(x * 10) / 10;
const zn3 = (v: number) => (v >= 0 ? "+" : "−") + Math.abs(v).toFixed(3).replace(".", ",");
const pl = (x: number, d = 0) => x.toFixed(d).replace(".", ",");

/* ================= 08.04: tuleja po przełożeniu — bicie otworu ⌀26 w jednym przekroju ================= */
export const PrzelozenieBicie = zPrzykladem(function PrzelozenieBicie() {
  const id = useId();
  const [deg, setDeg] = useState(0);
  const [zrobione, setZrobione] = useState(0); // największy kąt już obrócony
  const [t0, setT0] = useState(0);
  const [ref, t, play, setPlay] = useClock();
  const biegnie = play ? (t - t0) * 90 : 0;
  const th = play ? biegnie % 360 : deg;
  const obrot = Math.max(zrobione, play ? biegnie : deg);
  const w = wskazanieBicia((th * Math.PI) / 180);
  let lo = Infinity, hi = -Infinity;
  for (let a = 0; a <= Math.min(360, obrot) + 1e-9; a += 2) { const v = wskazanieBicia((a * Math.PI) / 180); lo = Math.min(lo, v); hi = Math.max(hi, v); }
  const pelny = obrot >= 360;
  // widok od czoła: oś wrzeciona w (cx, cy); oś otworu przesunięta o e (powiększone 900 ×) i obraca się z przedmiotem
  const cx = 116, cy = 108, s = 2.6, ePx = BICIE.e * 900;
  const a = (th * Math.PI) / 180, ox = r1(cx + ePx * Math.sin(a)), oy = r1(cy - ePx * Math.cos(a));
  const zatrzymaj = (v: boolean) => { if (v) setT0(t - deg / 90); else { setDeg(Math.round(th)); setZrobione(Math.max(zrobione, biegnie)); } setPlay(v); };
  return (
    <Fig id="tpb-tuleja" title="Druga strona tulei: bicie otworu po przełożeniu" h={214}
      legend={[["acc", "oś otworu (przesunięcie powiększone)"], "stock"]}
      caption={<>Tuleja z kart noży tokarskich, zaciśnięta szczękami miękkimi na ⌀38, widok od czoła. Czujnik na otworze ⌀26, 5 mm od czoła. W modelu przekrój jest okrągły, a oś otworu przesunięta o 0,010 mm.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <div className="ws-rows"><Suwak id={`${id}-th`} n="Kąt obrotu wrzeciona" sym="θ" min={0} max={360} step={5} v={Math.round(th)} set={(v) => { setPlay(false); setDeg(v); setZrobione(Math.max(zrobione, v)); }} txt={`${Math.round(th)}°`} /></div>
        <dl className="mht-dl" aria-live={play ? "off" : "polite"}>
          <div><dt>Wskazanie</dt><dd>{zn3(w)} mm</dd></div>
          <div><dt>Skrajne</dt><dd>{pelny ? `${zn3(lo)} i ${zn3(hi)} mm` : `po ${Math.round(Math.min(360, obrot))}°: ${zn3(lo)} i ${zn3(hi)} mm`}</dd></div>
          <div><dt>Rozstęp</dt><dd>{pelny ? <b>{pl(hi - lo, 3)} mm = {Math.round((hi - lo) * 1000)} µm</b> : "obróć przedmiot o pełny obrót"}</dd></div>
        </dl>
        <div className="ia-akcje"><Odtworz play={play} set={zatrzymaj} /><Przywroc /></div>
        <Pytanie q="Czy jeden taki pomiar wystarcza do oceny powtarzalności uchwytu?" odp={["Tak", "Nie"]} dobra={1}
          wyj={() => <>To wynik jednego zamocowania w jednym przekroju. Powtarzalność pokazuje seria ponownych zamocowań w tych samych warunkach. Z jednego przekroju nie wynika też współosiowość całej tulei.</>} />
      </div>}>
      {(c) => (
        <g ref={ref}>
          <circle cx={cx} cy={cy} r={66} className="holder" />
          {[0, 120, 240].map((k) => <rect key={k} x={cx - 10} y={cy - 19 * s - 18} width={20} height={18} rx={1.5} className="cutter" transform={`rotate(${k} ${cx} ${cy})`} />)}
          <g transform={`rotate(${r1(th)} ${cx} ${cy})`}>
            <path d={`M ${cx - 19 * s} ${cy} a ${19 * s} ${19 * s} 0 1 0 ${38 * s} 0 a ${19 * s} ${19 * s} 0 1 0 ${-38 * s} 0 M ${cx - 13 * s} ${cy - ePx} a ${13 * s} ${13 * s} 0 1 0 ${26 * s} 0 a ${13 * s} ${13 * s} 0 1 0 ${-26 * s} 0`} fillRule="evenodd" fill={c.hatch} className="p-con" />
          </g>
          <line x1={cx - 74} x2={cx + 74} y1={cy} y2={cy} className="axis-c" /><line x1={cx} x2={cx} y1={cy - 74} y2={cy + 74} className="axis-c" />
          <circle cx={ox} cy={oy} r={3} className="p-fill-acc" />
          {/* czujnik dźwigniowy: końcówka na otworze u góry */}
          <line x1={cx} y1={r1(oy - 13 * s)} x2={cx + 30} y2={r1(oy - 13 * s) + 20} className="p-con" />
          <circle cx={cx} cy={r1(oy - 13 * s)} r={2.2} className="cz-os" />
          <T x={cx + 34} y={r1(oy - 13 * s) + 24} cls="t-sm t-mut">końcówka</T>
          <Tarcza cx={300} cy={82} r={44} v={w} />
        </g>
      )}
    </Fig>
  );
});

/* ================= 08.04: wałek ⌀40 × 120 z 08.01 — bez podparcia, z kłem, z podtrzymką ================= */
const LW = 80; // wysunięcie z uchwytu [mm] (WALEK.dl − WALEK.wsuniecie)
export const PodparcieWalka = zPrzykladem(function PodparcieWalka() {
  const id = useId();
  const [pod, setPod] = useState<TypPodparcia>("brak");
  const [aPos, setA] = useState(60);
  const [t0, setT0] = useState(0);
  const [ref, t, play, setPlay] = useClock();
  const a = play ? 10 + ((t - t0) * 14) % (LW - 10) : aPos;
  const u = ugiecieWzgledne(pod, a, LW);
  const s = 3, x0 = 60, ay = 96, r = 20 * 0.95; // 1 mm = 3 jedn. wzdłuż osi
  const X = (x: number) => r1(x0 + x * s);
  const amp = 30; // ugięcie końca wspornika rysowane jako 30 jedn.
  const pts: Pt[] = [];
  for (let x = 0; x <= LW + 1e-9; x += 2) {
    const y = pod === "brak" ? belka("uchwyt", x, a, LW, 1, 1) : belka("kiel", x, a, LW, 1, 1);
    pts.push([X(x), r1(ay + (y / (LW ** 3 / 3)) * amp)]);
  }
  const yA = r1(ay + u * amp);
  return (
    <Fig id="tpw-podparcie" title="Wałek ⌀40 wysunięty 80 mm: gdzie podeprzeć?" h={186}
      legend={[["acc", "oś po ugięciu (powiększone)"], ["con", "oś bez obciążenia"], "stock"]}
      caption={<>Wałek z lekcji „Ustalanie, mocowanie i podparcie”. Model belki: uchwyt to utwierdzenie, kieł i podtrzymka przy końcu to podpora przegubowa. Ugięcie podano względem końca wałka bez podparcia.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <Przyciski label="Podparcie" radio v={pod} set={(v) => setPod(v as TypPodparcia)} items={[["brak", "Bez podparcia"], ["kiel", "Kieł konika"], ["podtrzymka", "Podtrzymka"]]} />
        <div className="ws-rows"><Suwak id={`${id}-a`} n="Położenie noża" sym="a" min={10} max={LW} step={1} v={Math.round(a)} set={(v) => { setPlay(false); setA(v); }} txt={`${Math.round(a)} mm od szczęk`} /></div>
        <dl className="mht-dl" aria-live={play ? "off" : "polite"}>
          <div><dt>Pod nożem</dt><dd><b>{pl(u * 100, u < 0.1 ? 1 : 0)}%</b> ugięcia końca bez podparcia</dd></div>
        </dl>
        <p className="t83-dna">{pod === "brak" ? "Ugięcie rośnie z trzecią potęgą odległości od szczęk. Ten sam wałek ugina się też przy krótszym wysięgu, tylko mniej." : pod === "kiel" ? "Kieł zajmuje czoło: planowania i wiercenia w osi nie zrobisz. Najbardziej ugina się teraz środek, nie koniec." : "Podtrzymka zostawia czoło wolne, ale styka się z wałkiem na obwodzie i przeszkadza w toczeniu na długości. W tym modelu działa jak podpora przy końcu."}</p>
        <div className="ia-akcje"><Odtworz play={play} set={(v) => { if (v) setT0(t - (aPos - 10) / 14); else setA(Math.round(a)); setPlay(v); }} /><Przywroc /></div>
      </div>}>
      {(c) => (
        <g ref={ref}>
          <path d={R(8, ay - 62, x0 - 8, 124)} className="holder" />
          <path d={R(x0 - 34, ay - r - 12, 34, 12)} className="cutter" /><path d={R(x0 - 34, ay + r, 34, 12)} className="cutter" />
          <line x1={4} x2={356} y1={ay} y2={ay} className="axis-c" />
          <path d={P([[X(0), ay - r], [X(LW), ay - r], [X(LW), ay + r], [X(0), ay + r]])} fill={c.hatch} className="p-con" opacity={0.55} />
          <path d={P(pts, false)} className="p-acc thick" fill="none" />
          {pod === "kiel" && <path d={P([[X(LW) - 6, ay], [X(LW) + 14, ay - 12], [X(LW) + 30, ay - 12], [X(LW) + 30, ay + 12], [X(LW) + 14, ay + 12]])} className="cutter" />}
          {pod === "podtrzymka" && <g>{[-1, 1].map((k) => <circle key={k} cx={X(LW - 6)} cy={ay + k * (r + 6)} r={6} className="cutter" />)}<path d={R(X(LW - 6) - 4, ay - r - 34, 8, 22)} className="holder" /><path d={R(X(LW - 6) - 4, ay + r + 12, 8, 22)} className="holder" /></g>}
          <path d={P([[X(a), yA - r - 2], [X(a) - 7, yA - r - 14], [X(a) + 7, yA - r - 14]])} className="mz-on" />
          <line x1={X(a)} x2={X(a)} y1={yA - r - 30} y2={yA - r - 16} className="p-acc" markerEnd={c.a("acc")} />
          <line x1={X(0)} x2={X(0)} y1={ay + r + 14} y2={ay + 70} className="p-ext" /><line x1={X(LW)} x2={X(LW)} y1={ay + r + 14} y2={ay + 70} className="p-ext" />
          <Dim c={c} x1={X(0)} y1={ay + 64} x2={X(LW)} y2={ay + 64} label={`${LW}`} />
          <T x={X(LW) + 4} y={ay + 76} cls="t-sm t-mut">⌀{WALEK.d} × {WALEK.dl}</T>
        </g>
      )}
    </Fig>
  );
});

/* ================= 08.07: wysokość ostrza przy planowaniu (widok od czoła) ================= */
type Dh = "-" | "0" | "+";
export function WysokoscOstrza() {
  const [dh, setDh] = useState<Dh>("+");
  const [t0, setT0] = useState(0);
  const [ref, t, play, setPlay] = useClock();
  const h = dh === "0" ? 0 : dh === "+" ? 0.2 : -0.2; // [mm], przyjęte do rysunku
  const POW = 60, s = 3.2, cx = 150, cy = 104, Rp = 20 * s;
  const xr = play ? Math.max(-0.8, 22 - ((t - t0) * 7)) : -0.8; // promień w programie: od X44 do X−1.6 (połowa średnicy)
  const tipX = r1(cx + xr * s), tipY = r1(cy - h * s * POW);
  const dmin = odlegloscOdOsi(h);
  return (
    <Fig id="two7" title="Planowanie: wysokość ostrza względem osi" h={210}
      legend={[["acc", "tor punktu ostrza"], ["bad", "obszar, którego tor nie przecina"], "stock"]}
      caption={<>Pręt ⌀40 od czoła, planowanie do X−1.6 jak w programie tulei. Odchyłkę wysokości Δh powiększono {POW} ×. Rzeczywisty kształt i wielkość występu zależą też od geometrii i stanu ostrza.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <Przyciski label="Wysokość ostrza" radio v={dh} set={(v) => setDh(v as Dh)} items={[["+", "Powyżej osi"], ["0", "Na osi"], ["-", "Poniżej osi"]]} />
        <dl className="mht-dl" aria-live="polite">
          <div><dt>Δh</dt><dd>{dh === "0" ? "0 (ostrze na wysokości osi)" : `${dh === "+" ? "+" : "−"}0,2 mm (przyjęte do rysunku)`}</dd></div>
          <div><dt>Tor a oś</dt><dd>{dmin === 0 ? "tor przechodzi przez oś" : "tor mija oś, środek czoła zostaje nieobrobiony"}</dd></div>
        </dl>
        <p className="t83-dna">Przesunięcie w X zmienia położenie w płaszczyźnie roboczej, ale nie usuwa odchyłki wysokości. Najpierw porównaj osadzenie narzędzia z kartą ustawczą, sprawdź naroże, numer narzędzia i korekcji oraz koniec przejścia.</p>
        <div className="ia-akcje"><Odtworz play={play} set={(v) => { if (v) setT0(t); setPlay(v); }} /></div>
      </div>}>
      {(c) => (
        <g ref={ref}>
          <circle cx={cx} cy={cy} r={Rp} fill={c.hatch} className="p-con" />
          <line x1={cx - Rp - 14} x2={cx + Rp + 14} y1={cy} y2={cy} className="axis-c" /><line x1={cx} x2={cx} y1={cy - Rp - 14} y2={cy + Rp + 14} className="axis-c" />
          {h !== 0 && <circle cx={cx} cy={cy} r={r1(Math.abs(h) * s * POW)} className="p-fill-bad" opacity={0.5} />}
          <line x1={cx + 24 * s} x2={cx - 0.8 * s} y1={cy - h * s * POW} y2={cy - h * s * POW} className="p-acc" strokeDasharray="5 3" />
          <path d={P([[tipX, tipY], [tipX + 10, tipY - 6], [tipX + 46, tipY - 6], [tipX + 46, tipY + 10], [tipX + 10, tipY + 10]])} className="cutter" />
          <circle cx={tipX} cy={tipY} r={2.4} className="cz-os" />
          {h !== 0 && <><line x1={cx - Rp - 22} x2={cx - Rp - 22} y1={cy} y2={cy - h * s * POW} className="p-dim" /><T x={cx - Rp - 26} y={cy - h * s * POW / 2 + 4} anchor="end" cls="t-sm t-b">Δh</T></>}
          <T x={cx} y={cy + Rp + 28} anchor="middle" cls="t-sm t-mut">oś wrzeciona</T>
        </g>
      )}
    </Fig>
  );
}

/* ================= 08.07: wysięg L i długość zamocowania Lz wytaczaka (tuleja z E8, otwór ⌀26 do Z−30) ================= */
type War = "A" | "B";
export const WysiegWytaczaka = zPrzykladem(function WysiegWytaczaka() {
  const id = useId();
  const [p, setP] = useState(0);
  const v = wariantWyt(p);
  const s = 2.2, x0 = 16, ay = 92; // czoło części w x = x0 + 40 · s
  const xF = x0 + 40 * s, X = (z: number) => r1(xF + z * s); // z: od czoła części, w głąb ujemne
  const xTul = X(ZAD_WYT.odstep + p), xDno = X(-ZAD_WYT.H);
  const ps = przeswit(26, 26);
  const war: War | null = p === 0 ? "A" : p === 12 ? "B" : null;
  const ok = v.zasieg && v.zamocowanie;
  return (
    <Fig id="twl" title="Wytaczak: wysięg L i długość zamocowania Lz" h={208}
      legend={[["acc", "długość zamocowania Lz"], ["dim", "wymiary"], "stock"]}
      caption={<>Otwór ⌀26 do Z−30 w tulei z kart noży tokarskich, trzonek ⌀16. Odstęp czoła tulei od czoła części 5 mm i warunek Lz ≥ 64 mm z przykładowej karty ustawienia są przyjęte. W modelu cały wsunięty odcinek pracuje w tulei.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <Przyciski label="Wariant" radio v={war ?? ""} set={(k) => setP(k === "A" ? 0 : 12)} items={[["A", "Wariant A"], ["B", "Wariant B (wysunięty o 12 mm)"]]} />
        <div className="ws-rows"><Suwak id={`${id}-p`} n="Zmiana wysięgu" sym="Δ" min={-4} max={16} step={1} v={p} set={setP} txt={`${p > 0 ? "+" : p < 0 ? "−" : ""}${Math.abs(p)} mm`} /></div>
        <div className="ia-akcje"><Przywroc /></div>
        <dl className="mht-dl" aria-live="polite">
          <div><dt>L · L/D</dt><dd>{v.L} mm · {pl(v.ld, 2)}</dd></div>
          <div><dt>Lz</dt><dd>{v.Lz} mm</dd></div>
          <div><dt>Wynik</dt><dd><b>{!v.zasieg ? `Za krótki wysięg: potrzeba co najmniej ${wysiegMin()} mm, żeby dojść do dna.` : !v.zamocowanie ? "Sięga do dna, ale za krótki odcinek jest zamocowany." : "Spełnia oba podane warunki."}</b></dd></div>
        </dl>
        <p className="t83-dna">{ok ? "Spełnienie obu warunków nie dopuszcza jeszcze zabiegu. Zostają wymagania narzędzia, droga dojazdu i wycofania, obciążenie i miejsce na wióry." : "Wysunięcie zwiększa zasięg i zmniejsza długość zamocowania o tyle samo."}</p>
      </div>}>
      {(c) => (
        <g>
          {/* przedmiot: pręt ⌀40 z otworem ⌀26 do Z−30 (przekrój) */}
          <path d={P([[x0, ay - 20 * s], [xF, ay - 20 * s], [xF, ay - 13 * s], [xDno, ay - 13 * s], [xDno, ay + 13 * s], [xF, ay + 13 * s], [xF, ay + 20 * s], [x0, ay + 20 * s]])} fill={c.hatch} className="p-con" />
          <line x1={4} x2={356} y1={ay} y2={ay} className="axis-c" />
          {/* trzonek: ostrze na dnie przy ściance u góry, oś trzonka 2 mm od osi otworu */}
          <path d={R(xDno - 3, ay - r1((ps.os + 8) * s), X(ZAD_WYT.odstep + p + v.Lz) - xDno + 3, 16 * s)} className="cutter" />
          <path d={P([[xDno - 3, ay - 13 * s], [xDno + 10, ay - 13 * s], [xDno + 10, ay - 9 * s]])} className="mz-on" />
          {/* tuleja (blok) */}
          <path d={R(xTul, ay - r1((ps.os + 8) * s) - 9, v.Lz * s, 16 * s + 18)} className="holder" />
          <path d={R(xTul, ay - r1((ps.os + 8) * s) - 3, v.Lz * s, 3)} className={v.zamocowanie ? "p-fill-acc" : "p-fill-bad"} />
          {/* wymiary */}
          <line x1={xDno} x2={xDno} y1={ay + 20 * s + 4} y2={ay + 20 * s + 30} className="p-ext" />
          <line x1={xF} x2={xF} y1={ay + 20 * s + 4} y2={ay + 20 * s + 14} className="p-ext" />
          <line x1={xTul} x2={xTul} y1={ay + 8 * s + 12} y2={ay + 20 * s + 30} className="p-ext" />
          <Dim c={c} x1={xDno} y1={ay + 20 * s + 10} x2={xF} y2={ay + 20 * s + 10} label={`H ${ZAD_WYT.H}`} />
          <Dim c={c} x1={xDno} y1={ay + 20 * s + 26} x2={xTul} y2={ay + 20 * s + 26} label={`L ${v.L}`} />
          <Dim c={c} x1={xTul} y1={ay - 20 * s - 6} x2={xTul + v.Lz * s} y2={ay - 20 * s - 6} label={`Lz ${v.Lz}`} />
          <T x={xF + 2} y={ay - 20 * s - 2} cls="t-sm t-mut">czoło</T>
        </g>
      )}
    </Fig>
  );
});
