"use client";

import { useEffect, useId, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Fig, T } from "@/components/fig";
import { Plytka } from "@/components/fig-narzedzia";
import { useMedia } from "@/lib/ui/prefs";

/*
  Grafiki interaktywne paczki Obliczenia (standard od 2026-12-15: w każdym artykule co najmniej jedna
  grafika z ruchem albo przeciąganiem). Ruch tylko, gdy rysunek jest w widoku i strona widoczna;
  przy „ogranicz ruch” animacja rusza dopiero po „Odtwórz”. Proporcje poglądowe, liczby z wzorów artykułów.
*/

type Pt = [number, number];
/** zaokrąglenie współrzędnych: Math.sin na serwerze i w przeglądarce różni się w ostatniej cyfrze (błąd hydratacji) */
const r1 = (x: number) => Math.round(x * 10) / 10;
const pl = (x: number, d = 0) => x.toFixed(d).replace(".", ",");
const fmtN = (x: number) => Math.round(x).toLocaleString("pl-PL");
const P = (pts: Pt[], close = true) => pts.map(([x, y], i) => `${i ? "L" : "M"} ${x.toFixed(1)} ${y.toFixed(1)}`).join(" ") + (close ? " Z" : "");

/** Zegar animacji: sekundy od startu, gdy rysunek widoczny i włączony; ok. 30 klatek/s. */
export function useClock(on: boolean, samo = true): [React.RefObject<SVGGElement | null>, number, boolean, (v: boolean) => void] {
  const ref = useRef<SVGGElement>(null);
  const reduce = useMedia("(prefers-reduced-motion: reduce)");
  const [inView, setInView] = useState(false);
  const [play, setPlay] = useState<boolean | null>(null);
  const [t, setT] = useState(0);
  const playing = (play ?? (samo && !reduce)) && inView && on;
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { rootMargin: "40px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!playing) return;
    let raf = 0, last = performance.now(), acc = 0;
    const step = (now: number) => {
      const dt = Math.min(0.1, (now - last) / 1000); last = now; acc += dt;
      if (acc >= 1 / 30 && !document.hidden) { const a = acc; acc = 0; setT((x) => x + a); }
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [playing]);
  return [ref, t, play ?? (samo && !reduce), setPlay];
}

export function Suwak({ id, sym, min, max, step, v, set, txt }: { id: string; sym: ReactNode; min: number; max: number; step: number; v: number; set: (x: number) => void; txt: string }) {
  return (
    <div className="ws-row">
      <label htmlFor={id} className="ws-sym">{sym}</label>
      <div className="kn" style={{ "--p": `${(100 * (v - min)) / (max - min)}%` } as CSSProperties}>
        <input id={id} type="range" min={min} max={max} step={step} value={v} aria-valuetext={txt} onChange={(e) => set(Number(e.target.value))} />
      </div>
      <output htmlFor={id} className="ws-val">{txt}</output>
    </div>
  );
}

/** Rząd przycisków jednokrotnego wyboru; `radio` — grupa radiowa (jeden przystanek Tab, strzałki zmieniają wybór). */
export function Przyciski({ items, v, set, label, radio = false }: { items: [string, string][]; v: string; set: (k: string) => void; label: string; radio?: boolean }) {
  if (radio) return (
    <div className="mht-chips" role="radiogroup" aria-label={label} onKeyDown={(e) => {
      const d = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
      if (!d) return;
      e.preventDefault();
      const i = (items.findIndex(([k]) => k === v) + d + items.length) % items.length;
      set(items[i][0]);
      (e.currentTarget.children[i] as HTMLElement).focus();
    }}>
      {items.map(([k, n]) => <button key={k} type="button" role="radio" aria-checked={k === v} tabIndex={k === v ? 0 : -1} onClick={() => set(k)}>{n}</button>)}
    </div>
  );
  return (
    <div className="mht-chips" role="group" aria-label={label}>
      {items.map(([k, n]) => <button key={k} type="button" aria-pressed={k === v} onClick={() => set(k)}>{n}</button>)}
    </div>
  );
}

export function Odtworz({ play, set }: { play: boolean; set: (v: boolean) => void }) {
  return <button type="button" className="ia-play" aria-pressed={play} onClick={() => set(!play)}>{play ? "Zatrzymaj ruch" : "Odtwórz ruch"}</button>;
}

/* ================= toczenie czoła: G97 i G96 z limitem obrotów ================= */
const D0 = 100, VC96 = 200, NLIM = 3000, N97 = 1000;
export function FaceTurning() {
  const id = useId();
  const [mode, setMode] = useState<"g96" | "g97">("g96");
  const [D, setD] = useState(60);
  const [auto, setAuto] = useState(false);
  const [t0, setT0] = useState(0);
  const [ang, setAng] = useState(0);
  const [ref, t, play, setPlay] = useClock(true);
  const lastT = useRef(0);
  const nOf = (d: number) => (mode === "g97" ? N97 : Math.min(NLIM, (1000 * VC96) / (Math.PI * Math.max(d, 0.01))));
  // planowanie: nóż jedzie od ⌀100 do osi w ok. 8 s
  const Dnow = auto ? Math.max(0, D0 - ((t - t0) / 8) * D0) : D;
  const n = nOf(Dnow), vc = (Math.PI * Dnow * n) / 1000;
  // obrót tarczy całkowany w czasie: n/1500 obr/s (poglądowo)
  useEffect(() => { const dt = t - lastT.current; lastT.current = t; if (dt > 0) setAng((x) => (x + dt * (n / 1500) * 360) % 360); }, [t, n]);
  const cx = 104, cy = 140, R = 84, r = (Dnow / D0) * R;
  const a = ang;
  const spokes = [0, 60, 120, 180, 240, 300];
  const dLim = (1000 * VC96) / (Math.PI * NLIM);
  const bx = 218, bw = 124;
  return (
    <Fig id="tcz" title="Planowanie czoła: przeciągnij nóż do osi" h={250}
      legend={[["acc", "nóż i bieżąca średnica"], ["allow", "czoło już splanowane"]]}
      caption={<>Przy G97 obroty są stałe, a Vc spada do zera w osi; przy G96 S200 Vc jest stałe, dopóki obroty nie dojdą do limitu G50 S3000 na średnicy ok. 21 mm.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <Przyciski label="Tryb wrzeciona" v={mode} set={(k) => setMode(k as "g96" | "g97")} items={[["g96", "G96 S200 (limit 3000)"], ["g97", "G97 S1000"]]} />
        <div className="ws-rows">
          <Suwak id={`${id}-d`} sym="D" min={0} max={100} step={1} v={Math.round(Dnow)} set={(x) => { setAuto(false); setD(x); }} txt={`${pl(Dnow)} mm`} />
        </div>
        <div className="ia-akcje">
          <button type="button" className="ia-play" onClick={() => { setT0(t); setAuto(true); setPlay(true); }}>Planuj od ⌀100 do osi</button>
          <button type="button" className="ia-play" onClick={() => { setAuto(false); setMode("g96"); setD(10); }}>Pokaż limit na ⌀10</button>
          <Odtworz play={play} set={setPlay} />
        </div>
        <div className="ws-wynik" aria-live="polite">
          <span>n ≈ <b>{fmtN(n)}</b> obr/min</span><span>Vc ≈ <b>{fmtN(vc)}</b> m/min</span>
        </div>
      </div>}>
      {() => (
        <g ref={ref}>
          <T x={cx} y={46} anchor="middle" cls="t-sm t-b">czoło detalu, widok od konika</T>
          <circle cx={cx} cy={cy} r={R} className="matryca" />
          <circle cx={cx} cy={cy} r={R} className="allow" />
          <circle cx={cx} cy={cy} r={Math.max(0.5, r)} className="matryca" />
          {spokes.map((s) => { const q = ((a + s) * Math.PI) / 180; return <line key={s} x1={r1(cx + Math.cos(q) * Math.max(r, 6) * 0.15)} y1={r1(cy + Math.sin(q) * Math.max(r, 6) * 0.15)} x2={r1(cx + Math.cos(q) * Math.max(r - 2, 0))} y2={r1(cy + Math.sin(q) * Math.max(r - 2, 0))} className="gr-min" />; })}
          {[0, 120, 240].map((s) => { const q = ((a + s) * Math.PI) / 180; return <circle key={s} cx={r1(cx + Math.cos(q) * (R - 8))} cy={r1(cy + Math.sin(q) * (R - 8))} r={3} className="grafit" />; })}
          <circle cx={cx} cy={cy} r={2.5} className="pt" />
          {mode === "g96" && <circle cx={cx} cy={cy} r={(dLim / D0) * R} className="p-cons" fill="none" />}
          <circle cx={cx} cy={cy} r={Math.max(0.5, r)} className="p-acc thick" fill="none" />
          <rect x={cx + r + 14} y={cy - 7} width={Math.max(0, 210 - (cx + r + 14))} height={14} className="holder" />
          <Plytka k="T" tip={[cx + r, cy]} kier={0} s={2.2} />
          {/* odczyty */}
          <T x={bx} y={70} cls="t-sm t-mut">obroty n</T>
          <rect x={bx} y={76} width={bw} height={10} rx={5} className="matryca" />
          <rect x={bx} y={76} width={(bw * Math.min(n, NLIM)) / NLIM} height={10} rx={5} className={mode === "g96" && n >= NLIM - 1 ? "p-fill-bad" : "mht-on"} />
          <T x={bx + bw} y={102} anchor="end" cls="t-sm t-mono">{fmtN(n)} / {fmtN(NLIM)}</T>
          <T x={bx} y={128} cls="t-sm t-mut">prędkość Vc</T>
          <rect x={bx} y={134} width={bw} height={10} rx={5} className="matryca" />
          <rect x={bx} y={134} width={(bw * Math.min(vc, 320)) / 320} height={10} rx={5} className="mht-on" />
          <T x={bx + bw} y={160} anchor="end" cls="t-sm t-mono">{fmtN(vc)} m/min</T>
          <T x={bx} y={190} cls="t-sm t-mono t-b t-acc">⌀{pl(Dnow)} mm</T>
          {mode === "g96" && Dnow < dLim && <T x={bx} y={208} cls="t-sm t-bad">limit obrotów G50</T>}
          {mode === "g97" && Dnow > 0 && <T x={bx} y={208} cls="t-sm t-mut">Vc maleje ze średnicą</T>}
          {Dnow === 0 && <T x={bx} y={226} cls="t-sm t-mut">w osi Vc = 0</T>}
        </g>
      )}
    </Fig>
  );
}

/* ================= frez z ostrzami: posuw na ostrze i ślady kolejnych ostrzy ================= */
export function MillTeethFeed() {
  const id = useId();
  const [z, setZ] = useState(2);
  const [fzZad, setFz] = useState(0.1);
  const [n, setN] = useState(2000);
  // co zostaje stałe: posuw na ostrze (katalog) albo F z programu przy G94
  const [stale, setStale] = useState<"fz" | "vf">("fz");
  const [vfZad, setVf] = useState(400);
  const fz = stale === "fz" ? fzZad : vfZad / (z * n);
  const [ref, t, play, setPlay] = useClock(true);
  const [revs, setRevs] = useState(0);
  const lastT = useRef(0);
  // obroty całkowane w czasie: n/4000 obr/s (poglądowo), więc zmiana suwaka nie przeskakuje
  useEffect(() => { const dt = t - lastT.current; lastT.current = t; if (dt > 0) setRevs((x) => x + (dt * n) / 4000); }, [t, n]);
  const R = 42, cy = 140, SC = 110;            // SC: px na mm posuwu (powiększenie)
  const adv = Math.min(fz, 0.25) * z * SC;     // przesuw na obrót w px
  const x0 = 70, span = 150;
  const travel = (revs * adv) % span, cx = x0 + travel;
  const rot = revs * 360;
  // ślady: położenia środka, gdy kolejne ostrze przechodzi przez przód (kąt 0)
  const kNow = Math.floor(revs * z);
  const marks: number[] = [];
  for (let k = kNow; k > kNow - 7; k--) { const x = x0 + ((k / z) * adv) % span; if (x <= cx + 0.01 && k >= 0 && x >= x0) marks.push(x); }
  const vf = fz * z * n;
  const teeth = Array.from({ length: z }, (_, i) => -rot + (i * 360) / z);
  const top = cy - R - 4, bot = cy + R + 4;
  return (
    <Fig id="tfp" title="Frez w rowku: ślady kolejnych ostrzy" h={250}
      legend={[["acc", "ostrze"], ["cut", "ślad ostrza"], "stock"]}
      caption={<>Odstęp kolejnych śladów to fz. Skala odstępów jest powiększona i taka sama w obu próbach, więc można je porównać.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <Przyciski label="Co zostaje stałe" v={stale} set={(k) => { if (k === "vf") setVf(Math.round(fzZad * z * n)); else setFz(Math.min(0.2, Math.max(0.02, Math.round(fz * 100) / 100))); setStale(k as "fz" | "vf"); }}
          items={[["fz", "Zachowaj fz"], ["vf", "Zachowaj vf (G94 F)"]]} />
        <Przyciski label="Liczba ostrzy z" v={String(z)} set={(k) => setZ(Number(k))} items={[["1", "z = 1"], ["2", "z = 2"], ["3", "z = 3"], ["4", "z = 4"], ["6", "z = 6"]]} />
        <div className="ws-rows">
          {stale === "fz"
            ? <Suwak id={`${id}-f`} sym="fz" min={0.02} max={0.2} step={0.01} v={fzZad} set={setFz} txt={`${pl(fzZad, 2)} mm`} />
            : <Suwak id={`${id}-v`} sym="vf" min={100} max={2400} step={20} v={Math.min(2400, vfZad)} set={setVf} txt={`${fmtN(vfZad)} mm/min`} />}
          <Suwak id={`${id}-n`} sym="n" min={1000} max={6000} step={100} v={n} set={setN} txt={`${fmtN(n)} obr/min`} />
        </div>
        <div className="ia-akcje"><Odtworz play={play} set={setPlay} /></div>
        <div className="ws-wynik" aria-live="polite">
          <span>fn = <b>{pl(fz * z, 2)}</b> mm/obr</span>
          {stale === "fz" ? <span>vf = <b>{fmtN(vf)}</b> mm/min</span> : <span>fz = <b>{pl(fz, 3)}</b> mm</span>}
        </div>
        <p className="t83-dna">{stale === "fz" ? "Stałe fz: zmiana z albo n zmienia vf, odstęp śladów zostaje." : "Stałe vf, jak F w programie: zmiana z albo n zmienia fz, czyli odstęp śladów."}</p>
      </div>}>
      {(c) => (
        <g ref={ref}>
          <T x={24} y={48} cls="t-sm t-b">widok z góry, posuw w prawo</T>
          <path d={`M ${cx} ${top} H 340 V ${bot} H ${cx} A ${R + 4} ${R + 4} 0 0 0 ${cx} ${top} Z`} className="p-con" fill={c.hatch} />
          <line x1={20} y1={top} x2={340} y2={top} className="p-con" />
          <line x1={20} y1={bot} x2={340} y2={bot} className="p-con" />
          {marks.map((x, i) => <path key={i} d={`M ${x} ${top + 4} A ${R} ${R} 0 0 1 ${x} ${bot - 4}`} className="p-cut" fill="none" opacity={i === 0 ? 1 : 0.75 - i * 0.1} />)}
          <circle cx={cx} cy={cy} r={R} className="cutter" />
          {teeth.map((d, i) => {
            const q = (d * Math.PI) / 180, ux = Math.cos(q), uy = Math.sin(q), vx = -uy, vy = ux;
            const tip: Pt = [cx + ux * (R + 4), cy + uy * (R + 4)];
            const pts: Pt[] = [tip, [cx + ux * (R - 9) + vx * 3, cy + uy * (R - 9) + vy * 3], [cx + ux * (R - 9) - vx * 9, cy + uy * (R - 9) - vy * 9], [cx + ux * (R + 1) - vx * 8, cy + uy * (R + 1) - vy * 8]];
            return (
              <g key={i}>
                <path d={P([[cx + ux * (R - 2) + vx * 4, cy + uy * (R - 2) + vy * 4], [cx + ux * (R - 16) + vx * 10, cy + uy * (R - 16) + vy * 10], [cx + ux * (R - 16) + vx * 2, cy + uy * (R - 16) + vy * 2]])} className="holder" />
                <path d={P(pts)} className="ins" />
                <line x1={r1(tip[0])} y1={r1(tip[1])} x2={r1(pts[3][0])} y2={r1(pts[3][1])} className="p-acc thick" />
              </g>
            );
          })}
          <circle cx={cx} cy={cy} r={3} className="pt" />
          {marks.length > 1 && <g>
            <line x1={marks[1] + R} y1={cy + R + 14} x2={marks[0] + R} y2={cy + R + 14} className="p-dim" markerStart={c.a("dim")} markerEnd={c.a("dim")} />
            <T x={(marks[0] + marks[1]) / 2 + R} y={cy + R + 30} anchor="middle" cls="t-sm t-mono t-b t-acc">fz</T>
          </g>}
          <line x1={24} y1={226} x2={64} y2={226} className="p-dim" markerEnd={c.a("dim")} />
          <T x={70} y={230} cls="t-sm t-mut">vf</T>
        </g>
      )}
    </Fig>
  );
}

/* ================= frezowanie bokiem: łuk przyporu i wiór w kształcie przecinka ================= */
export function SideMillingChip() {
  const id = useId();
  const [a, setA] = useState(0.1);
  // dana z katalogu: posuw na ostrze dla tych warunków albo docelowa grubość hex
  const [dana, setDana] = useState<"fz" | "hex">("fz");
  const [wej, setWej] = useState(0.1);
  const [ref, t, play, setPlay] = useClock(true);
  const cx = 150, cy = 150, R = 66, K = 250;   // K: px na mm grubości (powiększenie)
  const xs = cx + R - 2 * R * Math.min(a, 1);
  const phi = Math.acos(Math.max(-1, 1 - 2 * a));            // kąt przyporu [rad]
  const ratio = a >= 0.5 ? 1 : Math.sin(phi);
  const fz = dana === "fz" ? wej : wej / ratio, hex = fz * ratio;
  const f = Math.min(fz, 0.3) * K;                           // na rysunku najwyżej 0,3 mm
  // promień do poprzedniego toru (środek o f niżej) wzdłuż promienia pod kątem θ (θ od +x w górę)
  const sPrev = (th: number) => {
    const ux = Math.cos(th), uy = -Math.sin(th);
    const b = uy * f;                                         // u · d, d = (0, f)
    const s = b + Math.sqrt(Math.max(0, b * b - (f * f - R * R)));
    const sx = ux > 1e-6 ? (xs - cx) / ux : -Infinity;        // granica materiału x = xs
    return Math.min(R, Math.max(s, sx));
  };
  const thMax = Math.min(phi, Math.PI);
  const N = 60, outer: Pt[] = [], inner: Pt[] = [];
  for (let i = 0; i <= N; i++) {
    const th = (thMax * i) / N, ux = Math.cos(th), uy = -Math.sin(th), s = sPrev(th);
    outer.push([cx + ux * R, cy + uy * R]);
    inner.push([cx + ux * Math.min(R, s), cy + uy * Math.min(R, s)]);
  }
  // ostrze: obrót zgodny z ruchem wskazówek (frezowanie współbieżne); faza ostrza w łuku przyporu
  const per = 2.4, ph = ((t % per) / per) * 2 * Math.PI;      // pełny obrót co 2,4 s
  const toothTh = thMax + 0.5 - ph;                            // wchodzi od góry, schodzi do 0
  const inCut = toothTh <= thMax && toothTh >= 0;
  const cut: Pt[] = [];
  if (inCut) {
    const steps = 30;
    const o2: Pt[] = [], i2: Pt[] = [];
    for (let i = 0; i <= steps; i++) {
      const th = toothTh + ((thMax - toothTh) * i) / steps, ux = Math.cos(th), uy = -Math.sin(th), s = sPrev(th);
      o2.push([cx + ux * R, cy + uy * R]); i2.push([cx + ux * Math.min(R, s), cy + uy * Math.min(R, s)]);
    }
    cut.push(...o2, ...i2.reverse());
  }
  const thHex = Math.min(phi, Math.PI / 2);
  const hO: Pt = [cx + Math.cos(thHex) * R, cy - Math.sin(thHex) * R];
  const sh = sPrev(thHex), hI: Pt = [cx + Math.cos(thHex) * sh, cy - Math.sin(thHex) * sh];
  const tq = toothTh, tip: Pt = [cx + Math.cos(tq) * (R + 3), cy - Math.sin(tq) * (R + 3)];
  return (
    <Fig id="tbk" title="Frezowanie bokiem: wiór w kształcie przecinka" h={262}
      legend={[["acc", "wiór zbierany przez ostrze"], ["allow", "wiór do zebrania"], ["cons", "tor poprzedniego ostrza"], "stock"]}
      caption={<>Wiór leży między torem bieżącego i poprzedniego ostrza; przy ae poniżej połowy średnicy jego grubość hex = fz · sin φ jest mniejsza niż fz. Grubość wióra powiększona.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <Przyciski label="Co znasz z katalogu" v={dana} set={(k) => { setDana(k as "fz" | "hex"); setWej(0.1); }} items={[["fz", "Mam gotowe fz"], ["hex", "Mam docelowe hex"]]} />
        <div className="ws-rows">
          <Suwak id={`${id}-a`} sym="ae/Dc" min={0.02} max={1} step={0.01} v={a} set={setA} txt={pl(a, 2)} />
          <Suwak id={`${id}-f`} sym={dana} min={0.05} max={dana === "fz" ? 0.3 : 0.2} step={0.01} v={wej} set={setWej} txt={`${pl(wej, 2)} mm`} />
        </div>
        <div className="ia-akcje"><Odtworz play={play} set={setPlay} /></div>
        <div className="ws-wynik" aria-live="polite">
          <span>φ ≈ <b>{pl((phi * 180) / Math.PI)}°</b></span>{dana === "fz" ? <span>hex ≈ <b>{pl(hex, 3)}</b> mm</span> : <span>fz ≈ <b>{pl(fz, 3)}</b> mm</span>}
        </div>
        <p className="t83-dna">{dana === "fz" ? "Gotowe fz dla tych warunków wpisujesz bez korekty. Rysunek pokazuje tylko, jaką warstwę daje." : "fz liczone z docelowego hex dla κr = 90°. Drugi raz go nie koryguj."}</p>
      </div>}>
      {(c) => (
        <g ref={ref}>
          <T x={20} y={48} cls="t-sm t-b">widok z góry, posuw w górę, frezowanie współbieżne</T>
          <path d={`M ${xs} 60 H 344 V 244 H ${cx + R} V ${cy} H ${xs} Z`} className="p-con" fill={c.hatch} />
          <circle cx={cx} cy={cy + f} r={R} className="p-cons" fill="none" />
          <circle cx={cx} cy={cy} r={R} className="cutter" />
          <path d={P([...outer, ...inner.slice().reverse()])} className="allow" />
          {cut.length > 0 && <path d={P(cut)} className="mht-on" />}
          <line x1={cx} y1={cy} x2={r1(tip[0])} y2={r1(tip[1])} className="p-acc" />
          <circle cx={r1(tip[0])} cy={r1(tip[1])} r={4} className="p-fill-acc" />
          <line x1={r1(hI[0])} y1={r1(hI[1])} x2={r1(hO[0])} y2={r1(hO[1])} className="p-dim" />
          <T x={r1(hO[0] + 6)} y={r1(hO[1] - 6)} cls="t-sm t-mono t-b t-acc">hex</T>
          <circle cx={cx} cy={cy} r={2.5} className="pt" />
          <line x1={24} y1={230} x2={24} y2={190} className="p-dim" markerEnd={c.a("dim")} />
          <T x={30} y={214} cls="t-sm t-mut">vf</T>
          <T x={20} y={66} cls="t-sm t-mono">ae = {pl(a, 2)} · Dc</T>
        </g>
      )}
    </Fig>
  );
}
