import type { ReactNode } from "react";
import { Dim, Fig, T } from "@/components/fig";
import { FrezPion } from "@/components/fig-narzedzia";
import { HardnessToughnessMap } from "./interaktywne-materialy";

/*
  Rysunki paczki „Materiały + Obliczenia” (standard kompendium, 2026-12-15): materiały narzędziowe,
  materiały obrabiane, prędkość skrawania, posuw, grubość wióra. Szerokość 360, tytuły paneli na y ≥ 40.
  Liczby na rysunkach — ze źródeł artykułów albo z ich przykładów (wartości przyjęte do rachunku).
*/

type Pt = [number, number];
const P = (pts: Pt[], close = true) => pts.map(([x, y], i) => `${i ? "L" : "M"} ${x.toFixed(1)} ${y.toFixed(1)}`).join(" ") + (close ? " Z" : "");
const pl = (x: number, d = 0) => x.toFixed(d).replace(".", ",");

/** Osie wykresu ze strzałkami. */
function Axes({ c, x0, y0, x1, y1, xl, yl }: { c: { a: (k: "dim") => string }; x0: number; y0: number; x1: number; y1: number; xl: string; yl: string }) {
  return (
    <g>
      <line x1={x0} y1={y0} x2={x1} y2={y0} className="ax" markerEnd={c.a("dim")} />
      <line x1={x0} y1={y0} x2={x0} y2={y1} className="ax" markerEnd={c.a("dim")} />
      <T x={x1} y={y0 + 18} anchor="end" cls="t-ax">{xl}</T>
      <T x={x0 + 8} y={y1 + 4} cls="t-ax">{yl}</T>
    </g>
  );
}

/** Generator liczb pseudolosowych z ziarnem — rysunek ten sam przy każdym renderze (SSG). */
function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* ================= temperatura pracy materiałów narzędziowych ================= */
export function WorkTemperature() {
  const x0 = 116, x1 = 300, max = 1300, X = (t: number) => x0 + (t / max) * (x1 - x0);
  const rows: [string, number, number, boolean][] = [
    ["stal narzędziowa", 200, 200, false],
    ["HSS", 550, 600, false],
    ["diament (PCD)", 700, 700, false],
    ["węglik spiekany", 900, 900, false],
    ["CBN", 1000, 1000, true],
    ["ceramika", 1200, 1200, false],
  ];
  const y0 = 66, dy = 24, yb = y0 + dy * rows.length - 6;
  return (
    <Fig id="tpr" title="Do jakiej temperatury ostrze zachowuje twardość" h={244}
      legend={[["acc", "temperatura pracy"], ["bad", "krawędź węglika przy 120–180 m/min"]]}
      caption={<>Wartości przybliżone według Zaleskiego i Matuszaka, dla CBN według Sandvik Coromant; pas to zmierzona temperatura krawędzi węglika (Vornberger i in.).</>}>
      {() => (
        <g>
          <rect x={X(671)} y={y0 - 16} width={X(715) - X(671)} height={yb - y0 + 16} className="p-fill-bad" />
          <T x={X(671) - 4} y={y0 - 20} anchor="end" cls="t-sm t-mono t-bad">671–715 °C</T>
          {[0, 400, 800, 1200].map((t) => (
            <g key={t}>
              <line x1={X(t)} y1={y0 - 12} x2={X(t)} y2={yb} className="gr-min" />
              <T x={X(t)} y={yb + 14} anchor="middle" cls="t-tick">{t}</T>
            </g>
          ))}
          <T x={x1} y={yb + 30} anchor="end" cls="t-mut t-sm">°C</T>
          {rows.map(([n, a, b, open], i) => {
            const y = y0 + i * dy;
            return (
              <g key={n}>
                <T x={x0 - 8} y={y + 4} anchor="end">{n}</T>
                <rect x={x0} y={y - 6} width={X(a) - x0} height={12} rx={2} className="p-fill-acc" />
                {b > a && <rect x={X(a)} y={y - 6} width={X(b) - X(a)} height={12} rx={2} className="allow" />}
                <line x1={X(b)} y1={y - 8} x2={X(b)} y2={y + 8} className="p-acc thick" />
                {open && <path d={`M ${X(b) + 4} ${y - 5} L ${X(b) + 12} ${y} L ${X(b) + 4} ${y + 5}`} className="p-acc" fill="none" />}
                <T x={X(b) + 6 < X(715) + 4 && X(b) + 6 + 44 > X(671) ? X(715) + 6 : X(b) + (open ? 16 : 6)} y={y + 4} cls="t-sm t-mono">{open ? `> ${b}` : a === b ? `ok. ${a}` : `${a}–${b}`}</T>
              </g>
            );
          })}
        </g>
      )}
    </Fig>
  );
}

/* ================= struktura węglika spiekanego: ziarna WC w kobalcie ================= */
function Grains({ id, cx, cy, r, s, seed }: { id: string; cx: number; cy: number; r: number; s: number; seed: number }) {
  const rnd = rng(seed), out: string[] = [];
  const h = (s * Math.sqrt(3)) / 2;
  for (let j = -Math.ceil(r / h) - 1; j <= Math.ceil(r / h) + 1; j++) {
    for (let i = -Math.ceil(r / s) - 1; i <= Math.ceil(r / s) + 1; i++) {
      const gx = cx + i * s + (j % 2 ? s / 2 : 0) + (rnd() - 0.5) * s * 0.18;
      const gy = cy + j * h + (rnd() - 0.5) * s * 0.18;
      if (Math.hypot(gx - cx, gy - cy) > r + s) continue;
      const n = rnd() < 0.5 ? 3 : 4, rot = rnd() * Math.PI * 2, rr = s * (0.56 + rnd() * 0.08);
      const pts: Pt[] = [];
      for (let k = 0; k < n; k++) {
        const a = rot + (k * 2 * Math.PI) / n + (rnd() - 0.5) * 0.35;
        const rk = rr * (n === 3 ? 1.12 : 0.98) * (0.86 + rnd() * 0.24);
        pts.push([gx + Math.cos(a) * rk, gy + Math.sin(a) * rk]);
      }
      out.push(P(pts));
    }
  }
  return (
    <g>
      <defs><clipPath id={id}><circle cx={cx} cy={cy} r={r} /></clipPath></defs>
      <circle cx={cx} cy={cy} r={r} className="gr-co" />
      <g clipPath={`url(#${id})`}>{out.map((d, i) => <path key={i} d={d} className="gr-wc" />)}</g>
      <circle cx={cx} cy={cy} r={r} className="p-con" fill="none" />
    </g>
  );
}

export function CarbideStructure() {
  const r = 66, cy = 132;
  return (
    <Fig id="tws" title="Węglik spiekany: ziarna WC w kobalcie" h={244}
      legend={[["wc", "ziarna węglika wolframu (WC)"], ["co", "spoiwo kobaltowe (Co)"]]}
      caption={<>Schemat struktury przy 6% kobaltu; twardości WC-6Co według Politechniki Śląskiej, wielkość ziaren poglądowa.</>}>
      {() => (
        <g>
          <T x={92} y={50} anchor="middle" cls="t-sm t-b">ziarno poniżej 1 µm</T>
          <T x={268} y={50} anchor="middle" cls="t-sm t-b">ziarno 1–3 µm</T>
          <Grains id="tws-a" cx={92} cy={cy} r={r} s={10} seed={7} />
          <Grains id="tws-b" cx={268} cy={cy} r={r} s={22} seed={11} />
          <T x={92} y={cy + r + 20} anchor="middle" cls="t-sm t-mono t-b t-acc">1780 HV30</T>
          <T x={268} y={cy + r + 20} anchor="middle" cls="t-sm t-mono t-b t-acc">1580 HV30</T>
        </g>
      )}
    </Fig>
  );
}

/* ================= twardość składników materiałów narzędziowych ================= */
export function HardPhases() {
  const x0 = 70, x1 = 330, lo = Math.log10(1000), hi = Math.log10(12000);
  const X = (v: number) => x0 + ((Math.log10(v) - lo) / (hi - lo)) * (x1 - x0);
  const rows: [string, string, number, boolean][] = [
    ["Si₃N₄", "azotek krzemu", 1600, false],
    ["WC", "węglik wolframu", 2100, false],
    ["Al₂O₃", "tlenek glinu", 2100, false],
    ["TiN", "azotek tytanu", 2500, false],
    ["TiC", "węglik tytanu", 3200, false],
    ["CBN", "regularny azotek boru", 4500, true],
    ["C", "diament", 9000, true],
  ];
  const y0 = 52, dy = 23, yb = y0 + dy * rows.length - 8;
  return (
    <Fig id="tsk" title="Twardość twardych składników ostrzy" h={242}
      legend={[["acc", "twardość HV"]]}
      caption={<>Wartości z tabeli Mitsubishi Materials w skali logarytmicznej; strzałka oznacza „powyżej”.</>}>
      {() => (
        <g>
          {[1000, 2000, 5000, 10000].map((t) => (
            <g key={t}>
              <line x1={X(t)} y1={y0 - 12} x2={X(t)} y2={yb} className="gr-min" />
              <T x={X(t)} y={yb + 14} anchor="middle" cls="t-tick">{t >= 10000 ? "10 000" : t}</T>
            </g>
          ))}
          <T x={x1} y={yb + 30} anchor="end" cls="t-mut t-sm">HV</T>
          {rows.map(([f, n, v, open], i) => {
            const y = y0 + i * dy;
            return (
              <g key={f}>
                <T x={x0 - 8} y={y + 4} anchor="end" cls="t-b">{f}</T>
                <rect x={x0} y={y - 7} width={X(v) - x0} height={14} rx={2} className="p-fill-acc" />
                <line x1={X(v)} y1={y - 9} x2={X(v)} y2={y + 9} className="p-acc thick" />
                {open && <path d={`M ${X(v) + 3} ${y - 5} L ${X(v) + 10} ${y} L ${X(v) + 3} ${y + 5}`} className="p-acc" fill="none" />}
                {X(v) - x0 > n.length * 5.6 + 12 && <T x={x0 + 5} y={y + 4} cls="t-sm">{n}</T>}
                <T x={X(v) + (open ? 13 : 5)} y={y + 4} cls="t-sm t-mono">{open ? `> ${v}` : v}{X(v) - x0 > n.length * 5.6 + 12 ? "" : ` · ${n}`}</T>
              </g>
            );
          })}
        </g>
      )}
    </Fig>
  );
}

/* ================= skrawalność względna (C45 = 1) ================= */
export function RelativeMachinability() {
  const x0 = 24, x1 = 330, lo = Math.log10(0.1), hi = Math.log10(8);
  const X = (v: number) => x0 + ((Math.log10(v) - lo) / (hi - lo)) * (x1 - x0);
  const rows: [string, number, number][] = [
    ["duraluminium", 4, 6],
    ["mosiądz", 2, 3],
    ["stal automatowa", 1.2, 1.5],
    ["żeliwo szare", 0.9, 1],
    ["stal nierdzewna ferrytyczna i martenzytyczna", 0.65, 0.65],
    ["stal nierdzewna austenityczna", 0.4, 0.6],
    ["stopy tytanu", 0.15, 0.4],
  ];
  const y0 = 66, dy = 27, yb = y0 + dy * rows.length - 4;
  return (
    <Fig id="tsw" title="Skrawalność względna: stal C45 = 1" h={278}
      legend={[["acc", "wskaźnik kv (zakres)"], ["cons", "stal C45"]]}
      caption={<>Wskaźnik skrawalności względnej według tabeli Zaleskiego i Matuszaka; wartość większa od 1 oznacza materiał łatwiejszy od stali C45.</>}>
      {() => (
        <g>
          {[0.1, 0.2, 0.5, 1, 2, 5].map((t) => (
            <g key={t}>
              <line x1={X(t)} y1={y0 - 18} x2={X(t)} y2={yb} className={t === 1 ? "p-cons thick" : "gr-min"} />
              <T x={X(t)} y={yb + 14} anchor="middle" cls="t-tick">{pl(t, t < 1 ? 1 : 0)}</T>
            </g>
          ))}
          <T x={X(1) + 4} y={y0 - 22} cls="t-sm t-b">C45 = 1</T>
          {rows.map(([n, a, b], i) => {
            const y = y0 + i * dy;
            return (
              <g key={n}>
                <T x={x0} y={y - 3} cls="t-sm">{n}</T>
                <rect x={X(a) - (a === b ? 3 : 0)} y={y + 1} width={Math.max(6, X(b) - X(a))} height={8} rx={4} className="mht-on" />
                <T x={X(b) + 8} y={y + 9} cls="t-sm t-mono t-mut">{a === b ? pl(a, 2) : `${pl(a, a < 1 ? 2 : 1)}–${pl(b, b < 1 ? 2 : 1)}`}</T>
              </g>
            );
          })}
        </g>
      )}
    </Fig>
  );
}

/* ================= żeliwo szare i sferoidalne: postać grafitu ================= */
function Flakes({ x, y, w, h, seed, kind }: { x: number; y: number; w: number; h: number; seed: number; kind: "plat" | "kul" }) {
  const rnd = rng(seed), out: ReactNode[] = [];
  if (kind === "plat") {
    for (let i = 0; i < 22; i++) {
      const cx = x + 10 + rnd() * (w - 20), cy = y + 10 + rnd() * (h - 20), L = 16 + rnd() * 20, a = rnd() * Math.PI;
      const bend = (rnd() - 0.5) * 16, dx = Math.cos(a) * L / 2, dy = Math.sin(a) * L / 2;
      out.push(<path key={i} d={`M ${cx - dx} ${cy - dy} Q ${cx - dy * 0.3 + bend * Math.sin(a)} ${cy + dx * 0.3 - bend * Math.cos(a)} ${cx + dx} ${cy + dy}`} className="grafit-l" />);
    }
  } else {
    for (let i = 0; i < 30; i++) {
      const cx = x + 9 + rnd() * (w - 18), cy = y + 9 + rnd() * (h - 18), r = 3 + rnd() * 2.2;
      out.push(<circle key={i} cx={cx} cy={cy} r={r} className="grafit" />);
    }
  }
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={4} className="matryca" />
      {out}
    </g>
  );
}

export function CastIronGraphite() {
  return (
    <Fig id="tzg" title="Żeliwo szare i sferoidalne: postać grafitu" h={244}
      legend={[["matryca", "osnowa metalowa"], ["grafit", "grafit"]]}
      caption={<>Schemat: w żeliwie szarym grafit tworzy płatki i łamie wiór, w sferoidalnym kulki, a wiór bywa ciągły.</>}>
      {() => (
        <g>
          <T x={92} y={48} anchor="middle" cls="t-sm t-b">żeliwo szare</T>
          <T x={268} y={48} anchor="middle" cls="t-sm t-b">żeliwo sferoidalne</T>
          <Flakes x={20} y={58} w={144} h={110} seed={3} kind="plat" />
          <Flakes x={196} y={58} w={144} h={110} seed={9} kind="kul" />
          <T x={92} y={188} anchor="middle" cls="t-sm">grafit płatkowy</T>
          <T x={92} y={204} anchor="middle" cls="t-sm t-mut">wiór łamliwy</T>
          <T x={268} y={188} anchor="middle" cls="t-sm">grafit kulkowy</T>
          <T x={268} y={204} anchor="middle" cls="t-sm t-mut">wiór ciągły,</T>
          <T x={268} y={220} anchor="middle" cls="t-sm t-mut">skrawalność ok. 30% gorsza</T>
        </g>
      )}
    </Fig>
  );
}

/* ================= prędkość skrawania w funkcji średnicy: G97 i G96 z limitem ================= */
export function VcVsDiameter() {
  const x0 = 50, y0 = 206, X = (d: number) => x0 + d * 2.4, Y = (v: number) => y0 - v * 0.45;
  const dLim = (1000 * 200) / (Math.PI * 3000);
  return (
    <Fig id="tvd" title="Vc w funkcji średnicy na tokarce" h={248}
      legend={[["cut", "G97 S1000 — stałe obroty"], ["acc", "G96 S200, limit 3000 obr/min"]]}
      caption={<>Przy stałych obrotach Vc maleje liniowo ze średnicą; przy G96 jest stała, dopóki obroty nie dojdą do limitu.</>}>
      {(c) => (
        <g>
          <Axes c={c} x0={x0} y0={y0} x1={346} y1={44} xl="D [mm]" yl="Vc [m/min]" />
          {[0, 25, 50, 75, 100].map((d) => (
            <g key={d}>
              <line x1={X(d)} y1={y0} x2={X(d)} y2={y0 + 5} className="p-con" />
              <T x={X(d)} y={y0 + 16} anchor="middle" cls="t-tick">{d}</T>
            </g>
          ))}
          {[100, 200, 300].map((v) => (
            <g key={v}>
              <line x1={x0} y1={Y(v)} x2={X(100)} y2={Y(v)} className="gr-min" />
              <T x={x0 - 5} y={Y(v) + 4} anchor="end" cls="t-tick">{v}</T>
            </g>
          ))}
          <line x1={X(0)} y1={Y(0)} x2={X(100)} y2={Y(314)} className="p-cut thick" />
          <path d={`M ${X(0)} ${Y(0)} L ${X(dLim)} ${Y(200)} L ${X(100)} ${Y(200)}`} className="p-acc thick" fill="none" />
          <line x1={X(dLim)} y1={Y(200)} x2={X(dLim)} y2={y0} className="p-ext" />
          <circle cx={X(dLim)} cy={Y(200)} r={3.5} className="pt" />
          <T x={X(dLim) + 6} y={Y(200) + 18} cls="t-sm t-mono">D ≈ 21 mm</T>
          <circle cx={X(50)} cy={Y(157)} r={3.5} className="pt" />
          <T x={X(50) + 8} y={Y(157) + 14} cls="t-sm t-mono">157 m/min</T>
          <circle cx={X(100)} cy={Y(314)} r={3.5} className="pt" />
          <T x={X(100) - 6} y={Y(314) - 8} anchor="end" cls="t-sm t-mono">314 m/min</T>
          <T x={X(30)} y={Y(200) - 8} cls="t-sm t-mono t-acc">200 m/min</T>
        </g>
      )}
    </Fig>
  );
}

/* ================= średnica efektywna freza kulistego ================= */
export function BallEffectiveDiameter() {
  const k = 13, cx = 180, yTip = 206, D = 10, ap = 1;
  const r = (D * k) / 2, ys = yTip - ap * k, half = Math.sqrt(r * r - (r - ap * k) ** 2);
  return (
    <Fig id="tde" title="Frez kulisty: średnica efektywna De" h={248}
      legend={["stock", "tool", "dim"]}
      caption={<>Przy głębokości ap = 1 mm frez ⌀10 mm skrawa na średnicy 6 mm, więc do tej samej Vc potrzebuje większych obrotów.</>}>
      {(c) => (
        <g>
          <path d={`M 24 ${ys} H ${cx - half} A ${r} ${r} 0 0 0 ${cx + half} ${ys} H 336 V 236 H 24 Z`} className="p-con" fill={c.hatch} />
          <FrezPion id="tde" x={cx} yTip={yTip} d={D * k} lc={134} k="kulisty" z={2} />
          <line x1={cx} y1={56} x2={cx} y2={yTip + 6} className="axis-c" />
          <Dim c={c} x1={cx - r} y1={64} x2={cx + r} y2={64} off={-8} label="D = 10 mm" />
          <Dim c={c} x1={cx - half} y1={ys} x2={cx + half} y2={ys} off={-24} label="De = 6 mm" cls="t-mono t-b t-acc" />
          <line x1={cx} y1={yTip} x2={cx + r + 56} y2={yTip} className="p-ext" />
          <line x1={cx + r + 50} y1={ys - 22} x2={cx + r + 50} y2={ys} className="p-dim" markerEnd={c.a("dim")} />
          <line x1={cx + r + 50} y1={yTip + 22} x2={cx + r + 50} y2={yTip} className="p-dim" markerEnd={c.a("dim")} />
          <T x={cx + r + 56} y={ys - 10} cls="t-mono t-dim">ap = 1 mm</T>
        </g>
      )}
    </Fig>
  );
}

/* ================= ślad posuwu przy toczeniu ================= */
function Scallops({ x, y, f, hpx, n, c, fl, hl, di }: { x: number; y: number; f: number; hpx: number; n: number; c: Parameters<typeof Dim>[0]["c"]; fl: string; hl: string; di: number }) {
  const pts: string[] = [];
  for (let i = 0; i < n; i++) {
    const a = x + i * f, b = a + f;
    pts.push(`${i ? "" : `M ${a} ${y} `}Q ${(a + b) / 2} ${y + 2 * hpx} ${b} ${y}`);
  }
  const top = y + hpx;
  return (
    <g>
      <path d={`${pts.join(" ")} V ${y + 46} H ${x} Z`} className="p-con" fill={c.hatch} />
      <path d={pts.join(" ")} className="p-con thick" fill="none" />
      <line x1={x} y1={top} x2={x + n * f} y2={top} className="p-cons" />
      <Dim c={c} x1={x + di * f} y1={y} x2={x + (di + 1) * f} y2={y} off={-14} label={fl} />
      <Dim c={c} x1={x + n * f + 12} y1={y} x2={x + n * f + 12} y2={top} label="" />
      <T x={x + n * f + 18} y={y + hpx / 2 + 4} cls="t-sm t-mono t-b t-acc">{hl}</T>
    </g>
  );
}

export function FeedMarks() {
  return (
    <Fig id="tsl" title="Ślad posuwu przy toczeniu: rε = 0,8 mm" h={236}
      legend={["stock", ["cons", "dno nierówności"], "dim"]}
      caption={<>Skala pionowa powiększona; połowa posuwu daje nierówność cztery razy niższą, według wzoru h = f² / (8 · rε) · 1000.</>}>
      {(c) => (
        <g>
          <T x={24} y={46} cls="t-sm t-b">f = 0,2 mm/obr</T>
          <Scallops x={24} y={68} f={60} hpx={30} n={4} c={c} fl="f" hl="h ≈ 6,3 µm" di={2} />
          <T x={24} y={156} cls="t-sm t-b">f = 0,1 mm/obr</T>
          <Scallops x={24} y={178} f={30} hpx={7.5} n={8} c={c} fl="f" hl="h ≈ 1,6 µm" di={5} />
        </g>
      )}
    </Fig>
  );
}

/* ================= posuw na ostrze a liczba ostrzy przy tym samym vf ================= */
function ToothPaths({ cx, cy, R, z, s, nArc }: { cx: number; cy: number; R: number; z: number; s: number; nArc: number }) {
  const arcs: ReactNode[] = [];
  for (let i = 0; i < nArc; i++) {
    const y = cy - i * s;
    arcs.push(<path key={i} d={`M ${cx + R} ${y} A ${R} ${R} 0 0 0 ${cx - R} ${y}`} className={i === nArc - 1 ? "p-cut thick" : "p-cut"} fill="none" opacity={0.35 + (0.65 * (i + 1)) / nArc} />);
  }
  const teeth = Array.from({ length: z }, (_, i) => (i * 2 * Math.PI) / z - Math.PI / 2);
  const yc = cy - (nArc - 1) * s;
  return (
    <g>
      <circle cx={cx} cy={yc} r={R} className="cutter" opacity={0.55} />
      {arcs}
      {teeth.map((a, i) => <line key={i} x1={cx + Math.cos(a) * (R - 10)} y1={yc + Math.sin(a) * (R - 10)} x2={cx + Math.cos(a) * (R + 3)} y2={yc + Math.sin(a) * (R + 3)} className="p-acc thick" />)}
      <circle cx={cx} cy={yc} r={2.5} className="pt" />
    </g>
  );
}

export function FeedPerToothZ() {
  const R = 46, cy = 168;
  return (
    <Fig id="tzz" title="Ten sam posuw minutowy, różna liczba ostrzy" h={252}
      legend={[["cut", "tor kolejnego ostrza"], ["acc", "ostrze"], "dim"]}
      caption={<>Przy vf = 400 mm/min i n = 2000 obr/min frez z = 2 ma fz = 0,10 mm, a z = 4 tylko 0,05 mm; odstępy torów powiększone.</>}>
      {(c) => (
        <g>
          <T x={92} y={48} anchor="middle" cls="t-sm t-b">z = 2</T>
          <T x={268} y={48} anchor="middle" cls="t-sm t-b">z = 4</T>
          <ToothPaths cx={92} cy={cy} R={R} z={2} s={16} nArc={4} />
          <ToothPaths cx={268} cy={cy} R={R} z={4} s={8} nArc={7} />
          <T x={92} y={cy + 44} anchor="middle" cls="t-sm t-mono t-b t-acc">fz = 0,10 mm</T>
          <T x={268} y={cy + 44} anchor="middle" cls="t-sm t-mono t-b t-acc">fz = 0,05 mm</T>
          <line x1={180} y1={200} x2={180} y2={150} className="p-dim" markerEnd={c.a("dim")} />
          <T x={186} y={176} cls="t-sm t-mut">vf</T>
        </g>
      )}
    </Fig>
  );
}

/* ================= przekrój warstwy skrawanej przy toczeniu: κr 90° i 45° ================= */
function Section({ c, ox, oy, k, f, ap, kr, fl, hl, bl }: { c: Parameters<typeof Dim>[0]["c"]; ox: number; oy: number; k: number; f: number; ap: number; kr: number; fl: string; hl?: string; bl: string }) {
  const t = (kr * Math.PI) / 180, F = f * k, A = ap * k, run = A / Math.tan(t);
  // równoległobok: górna krawędź pozioma (posuw), boki wzdłuż krawędzi skrawającej
  const p0: Pt = [ox, oy], p1: Pt = [ox + F, oy], p2: Pt = [ox + F + run, oy + A], p3: Pt = [ox + run, oy + A];
  const ex = Math.cos(t), ey = Math.sin(t); // kierunek krawędzi (od p1 do p2)
  const h = F * Math.sin(t);
  const m: Pt = [p1[0] + ex * (A / ey) * 0.55, p1[1] + ey * (A / ey) * 0.55];
  const q: Pt = [m[0] - ey * h, m[1] + ex * h];
  return (
    <g>
      <path d={P([p0, p1, p2, p3])} className="allow" />
      <line x1={p1[0]} y1={p1[1]} x2={p2[0]} y2={p2[1]} className="p-acc thick" />
      <Dim c={c} x1={p0[0]} y1={p0[1]} x2={p1[0]} y2={p1[1]} off={-12} label={fl} />
      <Dim c={c} x1={p0[0] - 18} y1={p0[1]} x2={p0[0] - 18} y2={p3[1]} label="ap = 2" lside={1} />
      {hl && <line x1={q[0]} y1={q[1]} x2={m[0]} y2={m[1]} className="p-dim" markerStart={c.a("dim")} markerEnd={c.a("dim")} />}
      {hl && <T x={q[0] - 4} y={q[1] + 16} anchor="end" cls="t-sm t-mono t-b t-acc">{hl}</T>}
      <Dim c={c} x1={p1[0]} y1={p1[1]} x2={p2[0]} y2={p2[1]} off={-22} label={bl} cls="t-mono t-dim" lside={-1} />
    </g>
  );
}

export function UncutSection() {
  const k = 46;
  return (
    <Fig id="tpw" title="Przekrój warstwy: f = 0,4 mm, ap = 2 mm" h={248}
      legend={[["allow", "warstwa skrawana"], ["acc", "krawędź skrawająca"], "dim"]}
      caption={<>Pole przekroju f · ap jest w obu przypadkach takie samo; mniejszy kąt κr daje cieńszą i szerszą warstwę.</>}>
      {(c) => (
        <g>
          <T x={40} y={48} cls="t-sm t-b">κr = 90°</T>
          <T x={180} y={48} cls="t-sm t-b">κr = 45°</T>
          <Section c={c} ox={82} oy={84} k={k} f={0.4} ap={2} kr={90} fl="f = h = 0,4" bl="b = 2" />
          <Section c={c} ox={214} oy={84} k={k} f={0.4} ap={2} kr={45} fl="f = 0,4" hl="h ≈ 0,28" bl="b ≈ 2,83" />
          <T x={180} y={214} anchor="middle" cls="t-sm t-mono">AD = h · b = f · ap = 0,8 mm²</T>
        </g>
      )}
    </Fig>
  );
}

/* ================= kąt przyporu przy frezowaniu bokiem ================= */
function Engage({ c, cx, cy, R, ae, phiTxt, aeTxt }: { c: Parameters<typeof Dim>[0]["c"]; cx: number; cy: number; R: number; ae: number; phiTxt: string; aeTxt: string }) {
  const xs = cx + R - ae * 2 * R, phi = Math.acos((xs - cx) / R);
  const pE: Pt = [cx + R * Math.cos(phi), cy - R * Math.sin(phi)];
  const right = cx + R + 30;
  const ra = 20;
  return (
    <g>
      <path d={`M ${xs} 80 H ${right} V 214 H ${cx + R} V ${cy} H ${xs} Z`} className="p-con" fill={c.hatch} />
      <path d={`M ${xs} ${cy} H ${cx + R} V 214`} className="p-con" fill="none" />
      <circle cx={cx} cy={cy} r={R} className="cutter" />
      <path d={`M ${cx + R} ${cy} A ${R} ${R} 0 0 0 ${pE[0]} ${pE[1]}`} className="p-acc thick" fill="none" />
      <line x1={cx} y1={cy} x2={cx + R} y2={cy} className="p-cons" />
      <line x1={cx} y1={cy} x2={pE[0]} y2={pE[1]} className="p-cons" />
      <path d={`M ${cx + ra} ${cy} A ${ra} ${ra} 0 0 0 ${cx + ra * Math.cos(phi)} ${cy - ra * Math.sin(phi)}`} className="p-acc" fill="none" />
      <T x={cx + ra * Math.cos(phi / 2) + 4} y={cy - ra * Math.sin(phi / 2) + 2} cls="t-sm t-mono t-b t-acc">φ</T>
      <T x={cx} y={cy + R + 22} anchor="middle" cls="t-sm t-mono t-b t-acc">{phiTxt}</T>
      <Dim c={c} x1={xs} y1={70} x2={cx + R} y2={70} label={aeTxt} />
      <circle cx={cx} cy={cy} r={2.5} className="pt" />
    </g>
  );
}

export function EngagementAngle() {
  return (
    <Fig id="tka" title="Kąt przyporu przy frezowaniu bokiem" h={250}
      legend={["stock", ["acc", "łuk, na którym ostrze skrawa"], "dim"]}
      caption={<>Ostrze skrawa tylko na łuku przyporu; cos φ = 1 − 2 · ae/Dc, więc przy ae/Dc = 0,1 łuk ma ok. 37°, a przy 0,5 aż 90°.</>}>
      {(c) => (
        <g>
          <Engage c={c} cx={74} cy={146} R={46} ae={0.1} phiTxt="φ ≈ 37°" aeTxt="ae = 0,1 Dc" />
          <Engage c={c} cx={234} cy={146} R={46} ae={0.5} phiTxt="φ = 90°" aeTxt="ae = 0,5 Dc" />
          <line x1={18} y1={210} x2={18} y2={160} className="p-dim" markerEnd={c.a("dim")} />
          <T x={24} y={190} cls="t-sm t-mut">vf</T>
        </g>
      )}
    </Fig>
  );
}

/* ================= właściwa siła skrawania a grubość wióra ================= */
export function KcVsThickness() {
  const x0 = 56, y0 = 206, X = (h: number) => x0 + h * 540, Y = (k: number) => y0 - (k - 1500) * 0.064;
  const kc = (h: number) => 1500 * h ** -0.29;
  const pts: string[] = [];
  for (let h = 0.05; h <= 0.5001; h += 0.01) pts.push(`${pts.length ? "L" : "M"} ${X(h).toFixed(1)} ${Y(kc(h)).toFixed(1)}`);
  const marks: [number, string][] = [[0.4, "κr 90°"], [0.2828, "κr 45°"]];
  return (
    <Fig id="tkc" title="Cieńszy wiór, większa właściwa siła skrawania" h={248}
      legend={[["acc", "kc = kc1 · h^−mc"], ["cut", "przykład z artykułu"]]}
      caption={<>Krzywa dla kc1 = 1500 N/mm² i mc = 0,29, wartości przyjęte do rachunku; kształt zależności według modelu Kienzlego.</>}>
      {(c) => (
        <g>
          <Axes c={c} x0={x0} y0={y0} x1={346} y1={44} xl="h [mm]" yl="kc [N/mm²]" />
          {[0.1, 0.2, 0.3, 0.4].map((h) => (
            <g key={h}>
              <line x1={X(h)} y1={y0} x2={X(h)} y2={y0 + 5} className="p-con" />
              <T x={X(h)} y={y0 + 16} anchor="middle" cls="t-tick">{pl(h, 1)}</T>
            </g>
          ))}
          {[2000, 2500, 3000, 3500].map((k) => (
            <g key={k}>
              <line x1={x0} y1={Y(k)} x2={X(0.5)} y2={Y(k)} className="gr-min" />
              <T x={x0 - 5} y={Y(k) + 4} anchor="end" cls="t-tick">{k}</T>
            </g>
          ))}
          <path d={pts.join(" ")} className="p-acc thick" fill="none" />
          {marks.map(([h, l]) => (
            <g key={l}>
              <line x1={X(h)} y1={Y(kc(h))} x2={X(h)} y2={y0} className="p-ext" />
              <circle cx={X(h)} cy={Y(kc(h))} r={4} className="p-fill-cut" />
              <T x={X(h) + 6} y={Y(kc(h)) - 8} cls="t-sm t-mono">{Math.round(kc(h))} ({l})</T>
            </g>
          ))}
        </g>
      )}
    </Fig>
  );
}

export const matOblFigs: Record<string, () => ReactNode> = {
  "tech-mapa-materialow": () => <HardnessToughnessMap />,
  "tech-temperatura-pracy": () => <WorkTemperature />,
  "tech-weglik-struktura": () => <CarbideStructure />,
  "tech-twardosc-skladnikow": () => <HardPhases />,
  "tech-skrawalnosc-wzgledna": () => <RelativeMachinability />,
  "tech-zeliwo-grafit": () => <CastIronGraphite />,
  "tech-vc-srednica": () => <VcVsDiameter />,
  "tech-de-kulisty": () => <BallEffectiveDiameter />,
  "tech-slad-posuwu": () => <FeedMarks />,
  "tech-fz-liczba-ostrzy": () => <FeedPerToothZ />,
  "tech-przekroj-warstwy": () => <UncutSection />,
  "tech-kat-przyporu": () => <EngagementAngle />,
  "tech-kc-grubosc": () => <KcVsThickness />,
};
