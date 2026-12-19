"use client";

import { useId, useMemo, useState } from "react";
import { Fig, T, Dim } from "@/components/fig";
import Strz from "@/components/sily/Strz";
import { kienzle, kolo, rozklad, silyFrezu, ugiecieWalka, ugiecieWspornika, type UstFrez } from "@/lib/sily";
import { Chip, chipGeo, dp, Noz, nozGeo, type Pt } from "./fig-skrawanie";
import { Odtworz, Przyciski, Suwak, useClock } from "./interaktywne-obliczenia";

/* Siły skrawania (raport 01–09, 07.L03): grafiki lekcji poza modelami 3D (components/sily). Rachunki: lib/sily.ts. */
const r1 = (x: number) => Math.round(x * 10) / 10, RAD = Math.PI / 180;
const pl = (x: number, d = 0) => x.toFixed(d).replace(".", ",").replace("-", "−");

/* ================= 1. skąd biorą się siły ================= */
const ZROD: [string, string, string][] = [
  ["s", "ścinanie", "Najwięcej pracy wymaga odkształcenie i ścięcie warstwy przed krawędzią. Na rysunku zastępuje je jedna linia."],
  ["n", "tarcie na natarciu", "Wiór dociska się do powierzchni natarcia i po niej ślizga. Stąd nacisk i tarcie na ostrzu."],
  ["p", "tarcie na przyłożeniu", "Powierzchnia przyłożenia ociera się o świeżą powierzchnię części. Na stępionym ostrzu styk jest szerszy."],
];
export function ForceSources() {
  const [s, setS] = useState("s");
  const geo = nozGeo(214, 168, 0.95, 8, 14), ch = chipGeo({ tip: geo.tip, d: geo.d, n: geo.n, h: 16, phi: 25, lc: 40, r0: 44, sweep: 200 }), S = ch.S;
  const N2: Pt = [geo.tip[0] + geo.d[0] * 42, geo.tip[1] + geo.d[1] * 42], k = (x: string) => (s === x ? "p-acc" : "p-con");
  return (
    <Fig id="szr" title="Skąd biorą się siły: wskaż miejsce" h={232} legend={[["acc", "wybrane miejsce"], "stock"]}
      caption={<>Przekrój prostopadły do krawędzi, proporcje poglądowe. Strefy według Zaleskiego i Łozaka.</>}
      notes={<div className="wzor-suwaki fig-ws"><Przyciski radio label="Miejsce powstawania siły" v={s} set={setS} items={ZROD.map(([a, b]) => [a, b])} /><p className="t83-dna" aria-live="polite">{ZROD.find(([a]) => a === s)![2]}</p></div>}>
      {(c) => (
        <g>
          <path d={dp([[8, S[1]], S, geo.tip, [352, geo.tip[1]], [352, 222], [8, 222]])} fill={c.hatch} className="p-con" />
          <Chip g={ch} /><Noz g={geo} an={14} groove={false} />
          <line x1={r1(geo.tip[0])} y1={r1(geo.tip[1])} x2={r1(S[0])} y2={r1(S[1])} className={`${k("s")} thick`} strokeWidth={s === "s" ? 8 : 2} />
          <line x1={r1(geo.tip[0])} y1={r1(geo.tip[1])} x2={r1(N2[0])} y2={r1(N2[1])} className={`${k("n")} thick`} strokeWidth={s === "n" ? 8 : 2} />
          <line x1={r1(geo.tip[0])} y1={r1(geo.tip[1])} x2={r1(geo.tip[0] + 26)} y2={r1(geo.tip[1])} className={`${k("p")} thick`} strokeWidth={s === "p" ? 8 : 2} />
          {([["s", 0], ["n", 1], ["p", 2]] as const).map(([z], i) => {
            const p: Pt = i === 0 ? [S[0] - 4, S[1] + 30] : i === 1 ? [N2[0] - 30, N2[1] - 6] : [geo.tip[0] + 44, geo.tip[1] + 22];
            return <g key={z} className="sz-nr" onClick={() => setS(z)}><circle cx={r1(p[0])} cy={r1(p[1])} r={11} className={s === z ? "is-on" : ""} /><T x={r1(p[0])} y={r1(p[1] + 4)} anchor="middle" cls="t-b">{i + 1}</T></g>;
          })}
        </g>
      )}
    </Fig>
  );
}

/* ================= 5. wiercenie ================= */
export function DrillForces() {
  const A: Pt = [120, 150], W = 46, H = W * Math.tan(20 * RAD);
  return (
    <Fig id="swi" title="Siły na wiertle" h={258}
      legend={[["cut", "posuw"], ["con", "wiertło i materiał"], ["bad", "siły na krawędziach"]]}
      caption={<>Siły i moment działające na wiertło, widok z boku i od czoła. Długości strzałek są umowne.</>}
      marks={[<><b>Krawędzie główne:</b> dwie, skrawają materiał i dają moment.</>, <><b>Ścin:</b> dociska materiał w osi wiertła. Według Mitsubishi Materials daje 50–70% siły osiowej.</>, <><b>Siła osiowa</b> w niutonach: działa wzdłuż osi, przeciw posuwowi.</>, <><b>Moment</b> w niutonometrach: hamuje obrót wrzeciona.</>]}>
      {(c) => (
        <g>
          <path d={dp([[20, 112], [A[0] - W, 112], [A[0] - W, A[1]], [A[0], A[1] + H], [A[0] + W, A[1]], [A[0] + W, 112], [220, 112], [220, 216], [20, 216]])} fill={c.hatch} className="p-con" />
          <path d={dp([[A[0] - W, 24], [A[0] + W, 24], [A[0] + W, A[1]], [A[0], A[1] + H], [A[0] - W, A[1]]])} className="cutter" />
          <path d={`M${A[0] - W} 96C${A[0] - 10} 88 ${A[0] + 10} 60 ${A[0] + W} 50M${A[0] - W} ${A[1] - 8}C${A[0] - 10} 136 ${A[0] + 10} 108 ${A[0] + W} 98`} className="p-con" fill="none" />
          <Strz od={[A[0], A[1] + H]} w={[0, -78]} k="f" t="Ff" gr={3} />
          <line x1={34} y1={44} x2={34} y2={92} className="p-cut" markerEnd={c.a("cut")} /><T x={42} y={72} cls="t-sm">posuw</T>
          <T x={A[0] - 30} y={A[1] + 2} anchor="middle" cls="t-b">1</T><T x={A[0] + 12} y={A[1] + H + 16} cls="t-b">2</T><T x={A[0] - 14} y={104} anchor="middle" cls="t-b">3</T>
          <g transform="translate(290 112)">
            <circle r={50} className="cutter" />
            <path d="M-48 -8L-7 -5M48 8L7 5" className="p-con thick" /><path d="M-7 -5L7 5" className="p-acc thick" />
            <Strz od={[-30, -6.5]} w={[0, -34]} k="c" t="Fc" /><Strz od={[30, 6.5]} w={[0, 34]} k="c" t="Fc" />
            <T x={-38} y={10} anchor="middle" cls="t-b">1</T><T x={13} y={-3} cls="t-b">2</T>
          </g>
          <path d="M340 92A54 54 0 0 1 340 132" className="p-dim" markerEnd={c.a("dim")} fill="none" /><T x={346} y={152} anchor="end" cls="t-sm t-b">4 M</T>
          <T x={290} y={184} anchor="middle" cls="t-sm">widok od czoła</T><T x={290} y={200} anchor="middle" cls="t-sm">obroty w lewo na rysunku</T>
        </g>
      )}
    </Fig>
  );
}

/* ================= 6. posuw i głębokość ================= */
const KC1 = 1500, MC = 0.29;
export function FeedVsDepth() {
  const id = useId(), [f, setF] = useState(0.2), [ap, setAp] = useState(2);
  const F0 = kienzle(KC1, MC, 2, 0.2), F = kienzle(KC1, MC, ap, f), sk = 190 / kienzle(KC1, MC, 4, 0.4), baza = f === 0.2 && ap === 2;
  return (
    <Fig id="sfp" title="Posuw i głębokość: co bardziej zwiększa siłę" h={206}
      legend={[["acc", "przekrój warstwy"], ["bad", "siła Fc"]]}
      caption={<>Model Kienzlego, κr = 90°, więc b = ap i h = f. Przyjęto kc1 = 1500 N/mm² i mc = 0,29, jak w artykule Grubość wióra.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <div className="ws-rows">
          <Suwak id={`${id}-f`} sym={<>f <span className="sr-only">posuw</span></>} min={0.1} max={0.4} step={0.05} v={f} set={setF} txt={`${pl(f, 2)} mm`} />
          <Suwak id={`${id}-a`} sym={<>ap <span className="sr-only">głębokość</span></>} min={1} max={4} step={0.5} v={ap} set={setAp} txt={`${pl(ap, 1)} mm`} />
        </div>
        <div className="ws-wynik" aria-live="polite"><span>Fc ≈ <b>{Math.round(F / 10) * 10} N</b></span><span>względem przykładu: <b>× {pl(F / F0, 2)}</b></span></div>
        <div className="ia-akcje">
          <button type="button" className="ia-play" onClick={() => { setF(0.4); setAp(2); }}>Posuw × 2</button>
          <button type="button" className="ia-play" onClick={() => { setF(0.2); setAp(4); }}>Głębokość × 2</button>
          <button type="button" className="ia-play" disabled={baza} onClick={() => { setF(0.2); setAp(2); }}>Wróć do przykładu</button>
        </div>
      </div>}>
      {(c) => {
        const w = f * 170, h = ap * 34, x = 64, y = 176;
        return (
          <g>
            <rect x={x} y={y - 136} width={68} height={136} className="p-cons" /><rect x={x} y={y - 68} width={34} height={68} className="p-cons" />
            <rect x={x} y={y - h} width={w} height={h} className="sfp-w" />
            <Dim c={c} x1={x} y1={y + 12} x2={x + w} y2={y + 12} label="h" cls="t-mono t-b" lside={1} /><Dim c={c} x1={x - 14} y1={y} x2={x - 14} y2={y - h} label="b" cls="t-mono t-b" lside={-1} />
            <T x={176} y={60} cls="t-sm">przykład: f 0,2 mm, ap 2 mm</T><rect x={176} y={68} width={r1(F0 * sk)} height={20} className="sfp-s is-0" /><T x={r1(182 + F0 * sk)} y={83} cls="t-sm t-mono">{pl(Math.round(F0 / 10) * 10)} N</T>
            <T x={176} y={118} cls="t-sm">teraz</T><rect x={176} y={126} width={r1(Math.min(172, F * sk))} height={24} className="sfp-s" /><T x={176} y={168} cls="t-mono t-b">{pl(Math.round(F / 10) * 10)} N</T>
          </g>
        );
      }}
    </Fig>
  );
}

/* ================= 7. kąt przystawienia ================= */
export function KrSplit() {
  const id = useId(), [kr, setKr] = useState(90), [op, setOp] = useState("t");
  const { posuw, odpor } = rozklad(100, kr), t = op === "t", A: Pt = [186, t ? 150 : 148], L = 84, K = 0.72;
  // toczenie: oś wałka pozioma, posuw w lewo, nóż od dołu; frezowanie czołowe: posuw w lewo, oś frezu pionowa
  const e: Pt = [-Math.cos(kr * RAD), t ? Math.sin(kr * RAD) : -Math.sin(kr * RAD)], k: Pt = [r1(A[0] + e[0] * L), r1(A[1] + e[1] * L)];
  // siła na narzędzie: prostopadle do krawędzi, od materiału
  const n: Pt = [Math.sin(kr * RAD), (t ? 1 : -1) * Math.cos(kr * RAD)];
  return (
    <Fig id="skr" title="Kąt przystawienia rozdziela siłę" h={250}
      legend={[["cut", t ? "wzdłuż posuwu" : "promieniowo"], ["arc", t ? "promieniowo" : "wzdłuż osi"], ["cons", "siła w płaszczyźnie rysunku"]]}
      caption={<>Siły działające na narzędzie. Model prostej krawędzi: siła prostopadła do krawędzi ma stałą wartość 100%. Naroże płytki dodaje siłę w drugim kierunku, więc przy 90° nie spada ona naprawdę do zera.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <Przyciski radio label="Obróbka" v={op} set={(v) => { setOp(v); setKr(90); }} items={[["t", "toczenie"], ["f", "frezowanie czołowe"]]} />
        <div className="ws-rows"><Suwak id={`${id}-k`} sym={<>κr <span className="sr-only">kąt przystawienia</span></>} min={t ? 45 : 10} max={90} step={5} v={kr} set={setKr} txt={`${kr}°`} /></div>
        <div className="ws-wynik" aria-live="polite"><span>{t ? "wzdłuż posuwu" : "promieniowo"}: <b>{pl(posuw)}%</b></span><span>{t ? "promieniowo" : "wzdłuż osi"}: <b>{pl(odpor)}%</b></span></div>
      </div>}>
      {(c) => (
        <g>
          {t ? <path d={dp([[8, 60], [352, 60], [352, A[1]], A, k, [8, k[1]]])} fill={c.hatch} className="p-con" /> : <path d={dp([[8, k[1]], k, A, [352, A[1]], [352, 236], [8, 236]])} fill={c.hatch} className="p-con" />}
          {t && <line x1={4} x2={356} y1={60} y2={60} className="ax" />}
          {t && <T x={20} y={52} cls="t-sm">oś wałka</T>}
          <path d={dp([A, k, [k[0] + 60, k[1] + (t ? 12 : -12)], [A[0] + 74, A[1] + (t ? 22 : -22)]])} className="cutter" />
          <line x1={A[0]} y1={A[1]} x2={k[0]} y2={k[1]} className="p-acc thick" />
          <Strz od={[r1((A[0] + k[0]) / 2), r1((A[1] + k[1]) / 2)]} w={[n[0] * 100 * K, n[1] * 100 * K]} k="r" przer />
          <Strz od={[r1((A[0] + k[0]) / 2), r1((A[1] + k[1]) / 2)]} w={[n[0] * 100 * K, 0]} k="f" t={t ? "Ff" : "Fr"} gr={3} />
          <Strz od={[r1((A[0] + k[0]) / 2), r1((A[1] + k[1]) / 2)]} w={[0, n[1] * 100 * K]} k="p" t={t ? "Fp" : "Fa"} gr={3} />
          <line x1={120} x2={60} y1={t ? 238 : 30} y2={t ? 238 : 30} className="p-cut" markerEnd={c.a("cut")} /><T x={128} y={t ? 242 : 34} cls="t-sm">posuw</T>
          <T x={A[0] + 78} y={t ? A[1] + 78 : A[1] - 60} cls="t-mono t-b t-acc">κr {kr}°</T>
        </g>
      )}
    </Fig>
  );
}

/* ================= 8. wałek między kłami ================= */
export function ShaftBarrel() {
  const id = useId(), [x, setX] = useState(50), [ref, czas, play, setPlay] = useClock(true), [t0, setT0] = useState(0);
  const p = play ? Math.round(98 - (((czas - t0) * 14 + (98 - x)) % 97)) : x;             // posuw od konika do uchwytu
  const X = (u: number) => r1(50 + u * 2.6), Y0 = 108, R = 30, UG = 15, NAD = 10;
  const lin = (od: number, do_: number, f: (u: number) => number) => Array.from({ length: 41 }, (_, i) => { const u = od + ((do_ - od) * i) / 40; return `${i ? "L" : "M"}${X(u)} ${r1(f(u))}`; }).join("");
  // ugięcie od noża (nóż od dołu, wałek odsuwa się w górę): kształt belki podpartej przegubowo, skala umowna
  const a = p / 100, d = UG * ugiecieWalka(a, 1), osi = (u: number) => { const v = u / 100, b = 1 - a, w = v <= a ? (v * b * (1 - b * b - v * v)) : ((1 - v) * a * (1 - a * a - (1 - v) ** 2)), m = a * b * (2 * a * b); return m > 0 ? (d * w) / m : 0; };
  const gotowy = (u: number) => R + UG * ugiecieWalka(u / 100, 1);                        // promień, który zostaje po odciążeniu
  return (
    <Fig id="swk" title="Wałek ugina się pod nożem" h={240}
      legend={[["con", "wałek"], ["acc", "zarys po toczeniu"], ["cons", "wymiar zadany"]]}
      caption={<>Fp′ to siła działająca na wałek. Wałek podparty na obu końcach, sztywny nóż i podpory, stała siła. Ugięcie powiększone umownie, a przy rzeczywistej obróbce dochodzi podatność konika i wrzeciennika.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <div className="ws-rows"><Suwak id={`${id}-x`} sym="nóż" min={2} max={98} step={1} v={p} set={(v) => { setPlay(false); setX(v); }} txt={`${p}%`} /></div>
        <div className="ws-wynik" aria-live={play ? "off" : "polite"}><span>ugięcie w tym miejscu: <b>{pl(100 * ugiecieWalka(a, 1))}%</b> największego</span></div>
        <div className="ia-akcje"><Odtworz play={play} set={(v) => { if (v) setT0(czas); else setX(p); setPlay(v); }} /></div>
      </div>}>
      {(c) => (
        <g ref={ref}>
          <path d={`${lin(0, 100, (u) => Y0 - osi(u) - (u < p ? R + NAD : gotowy(u)))}${lin(100, 0, (u) => Y0 - osi(u) + (u < p ? R + NAD : gotowy(u))).replace("M", "L")}Z`} fill={c.hatch} className="p-con" />
          <path d={lin(p, 100, (u) => Y0 - osi(u) + gotowy(u))} className="p-acc thick" fill="none" />
          <line x1={X(0)} x2={X(100)} y1={Y0 + R} y2={Y0 + R} className="p-cons" /><line x1={X(0)} x2={X(100)} y1={Y0 - R} y2={Y0 - R} className="p-cons" />
          <path d={`M${X(0)} ${Y0}l-16 -12h-24v24h24zM${X(100)} ${Y0}l16 -12h24v24h-24z`} className="cutter" />
          <path d={`M${X(p)} ${Y0 + R}l14 8v42h-22v-42z`} className="cutter" />
          <Strz od={[X(p), Y0 + R]} w={[0, -44]} k="p" t="Fp′" gr={3} />
          <path d={`${lin(0, 100, (u) => 220 - (gotowy(u) - R))}`} className="p-acc thick" fill="none" /><line x1={X(0)} x2={X(100)} y1={221} y2={221} className="p-cons" />
          <T x={X(50)} y={234} anchor="middle" cls="t-sm">nadmiar, który zostaje po całym przejściu</T>
        </g>
      )}
    </Fig>
  );
}

/* ================= 8. wspornik ================= */
export function Overhang() {
  const id = useId(), [L, setL] = useState(40), [D, setD] = useState(10), F = 100, E = 210000;
  const y = ugiecieWspornika(F, L, D, E) * 1000, y0 = ugiecieWspornika(F, 40, 10, E) * 1000, m = 0.13, k = (L ** 3 / 40 ** 3) * (10 / D) ** 4, sk = Math.min(70, y * m);
  const X0 = 74, l = L * 2.5, g = D * 1.3, Y = 78, os = (u: number) => Y + sk * ((3 * u * u - u ** 3) / 2);
  const kr = (s: number) => Array.from({ length: 25 }, (_, i) => { const u = i / 24; return `${r1(X0 + u * l)} ${r1(os(u) + s * g)}`; });
  return (
    <Fig id="sws" title="Wysięg i ugięcie wspornika" h={212}
      legend={[["con", "pręt po ugięciu"], ["cons", "pręt bez obciążenia"]]}
      caption={<>Stalowy pręt, E przyjęte 210 000 N/mm², siła 100 N na końcu. Ugięcie na rysunku powiększone około {Math.round((m * 1000) / 2.5)} razy{y * m > 70 ? ", tu obcięte do pola rysunku" : ""}.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <div className="ws-rows">
          <Suwak id={`${id}-l`} sym={<>L <span className="sr-only">wysięg</span></>} min={20} max={100} step={5} v={L} set={setL} txt={`${L} mm`} />
          <Suwak id={`${id}-d`} sym={<>d <span className="sr-only">średnica</span></>} min={6} max={20} step={1} v={D} set={setD} txt={`${D} mm`} />
        </div>
        <div className="ws-wynik" aria-live="polite"><span>δ ≈ <b>{pl(y, y < 10 ? 2 : 1)} µm</b></span><span>względem przykładu ({pl(y0, 1)} µm): <b>× {pl(k, k < 10 ? 2 : 1)}</b></span></div>
        <div className="ia-akcje">
          <button type="button" className="ia-play" onClick={() => { setL(80); setD(10); }}>Wysięg × 2</button>
          <button type="button" className="ia-play" onClick={() => { setL(40); setD(20); }}>Średnica × 2</button>
          <button type="button" className="ia-play" disabled={L === 40 && D === 10} onClick={() => { setL(40); setD(10); }}>Wróć do przykładu</button>
        </div>
      </div>}>
      {(c) => (
        <g>
          <rect x={14} y={30} width={60} height={96} fill={c.hatch} className="p-con" />
          <rect x={X0} y={r1(Y - g)} width={l} height={r1(2 * g)} className="p-cons" />
          <path d={`M${[...kr(-1), ...kr(1).reverse()].join("L")}Z`} className="cutter" />
          <Strz od={[X0 + l, r1(Math.max(24, os(1) - g - 40))]} w={[0, 38]} k="p" t={undefined} gr={3} /><T x={X0 + l + 8} y={r1(Math.max(40, os(1) - g - 22))} cls="t-b">F</T>
          <Dim c={c} x1={X0} y1={192} x2={X0 + l} y2={192} label={`L = ${L}`} />
        </g>
      )}
    </Fig>
  );
}

/* ================= 9. przebieg z siłomierza ================= */
const SYG: UstFrez = { z: 2, ae: 4, ap: 2, fz: 0.1, wsp: true };
export function ForceSignal() {
  const id = useId(), [kan, setKan] = useState("y"), [fs, setFs] = useState("10000"), [ms, setMs] = useState(6);
  const n = 4000, T0 = 60000 / n, kon = 2 * T0, I = { x: 0, y: 1, z: 2 }[kan as "x" | "y" | "z"], naz = `F${kan}`;
  const { gesty, max } = useMemo(() => { const g = Array.from({ length: 401 }, (_, i) => silyFrezu(SYG, ((i / 400) * 720) % 360).suma); return { gesty: g, max: Math.ceil(Math.max(...g.flat().map(Math.abs)) / 50) * 50 }; }, []);
  const krok = 1000 / Number(fs), prob = Array.from({ length: Math.floor(kon / krok) + 1 }, (_, i) => i * krok), w = (t: number) => silyFrezu(SYG, ((t / T0) * 360) % 360).suma[I];
  const X = (t: number) => r1(40 + (t / kon) * 306), Y = (f: number) => r1(112 - (f / max) * 78), naj = Math.round(ms / krok) * krok, szcz = Math.min(...[0, 1, 2, 3].map((j) => Math.max(...prob.filter((t) => t >= (j * T0) / 2 && t <= ((j + 1) * T0) / 2).map((t) => Math.abs(w(t)))))), szP = Math.max(...gesty.map((g) => Math.abs(g[I])));
  return (
    <Fig id="ssy" title="Przebieg z siłomierza: kanał i próbkowanie" h={222}
      legend={[["cons", "przebieg wyliczony z modelu"], ["acc", "próbki siłomierza"]]}
      caption={<>Dane wyliczone, nie zmierzone: model z lekcji, frez ⌀8 o dwóch ostrzach, współbieżnie, 4000 obr/min. Prawdziwy zapis ma jeszcze szum, drgania i wpływ bicia.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <Przyciski radio label="Kanał" v={kan} set={setKan} items={[["x", "Fx: posuw"], ["y", "Fy: normalna"], ["z", "Fz: oś frezu"]]} />
        <Przyciski radio label="Częstotliwość próbkowania" v={fs} set={setFs} items={[["10000", "10 000 Hz"], ["2000", "2000 Hz"], ["500", "500 Hz"]]} />
        <div className="ws-rows"><Suwak id={`${id}-t`} sym="czas" min={0} max={30} step={0.1} v={ms} set={setMs} txt={`${pl(ms, 1)} ms`} /></div>
        <div className="ws-wynik" aria-live="polite"><span>{naz} w próbce {pl(naj, 1)} ms: <b>{pl(w(naj))} N</b></span><span>najniżej odczytany szczyt zęba: <b>{pl(szcz)} N</b>, w modelu {pl(szP)} N</span></div>
      </div>}>
      {(c) => (
        <g>
          <line x1={40} x2={346} y1={Y(0)} y2={Y(0)} className="ax" /><line x1={40} x2={40} y1={196} y2={26} className="ax" markerEnd={c.a("dim")} />
          <T x={46} y={26} cls="t-ax">{naz}, N</T><T x={36} y={Y(max) + 4} anchor="end" cls="t-tick">{max}</T><T x={36} y={Y(0) + 4} anchor="end" cls="t-tick">0</T><T x={36} y={Y(-max) + 4} anchor="end" cls="t-tick">−{max}</T>
          {[0, 5, 10, 15, 20, 25, 30].map((t) => <T key={t} x={X(t)} y={210} anchor="middle" cls="t-tick">{t}</T>)}<T x={346} y={196} anchor="end" cls="t-ax">czas, ms</T>
          <path d={gesty.map((g, i) => `${i ? "L" : "M"}${X((i / 400) * kon)} ${Y(g[I])}`).join("")} className="ssy-m" />
          <path d={prob.map((t, i) => `${i ? "L" : "M"}${X(t)} ${Y(w(t))}`).join("")} className="ssy-p" />
          {Number(fs) < 10000 && prob.map((t) => <circle key={t} cx={X(t)} cy={Y(w(t))} r={2.4} className="p-fill-acc" />)}
          <line x1={X(naj)} x2={X(naj)} y1={30} y2={194} className="p-dim" /><circle cx={X(naj)} cy={Y(w(naj))} r={4.5} className="p-fill-acc" />
        </g>
      )}
    </Fig>
  );
}

/* ================= 10. koło sił Merchanta ================= */
export function MerchantCircle() {
  const id = useId(), [g, setG] = useState(10), [f, setF] = useState(23), [co, setCo] = useState("d"), fc = 400, fd = 200;
  const K = kolo(fc, fd, g, f), s = 0.34, A: Pt = [118, 176], R: Pt = [fc * s, -fd * s], rr = (K.r * s) / 2;
  const sg = Math.sin(g * RAD), cg = Math.cos(g * RAD), sp = Math.sin(f * RAD), cp = Math.cos(f * RAD);
  const w = (v: number, x: number, y: number): [number, number] => [v * s * x, v * s * y], plus = (p: Pt, q: [number, number]): [number, number] => [p[0] + q[0], p[1] + q[1]];
  const F = w(K.f, sg, -cg), N = w(K.n, cg, sg);
  const fs = w(K.fs, cp, sp), fn = w(K.fn, sp, -cp);
  return (
    <Fig id="skm" title="Koło sił Merchanta" h={262}
      legend={[["acc", "wypadkowa R"], ["bad", "pierwsza składowa pary"], ["arc", "druga składowa pary"]]}
      caption={<>Siły działające na narzędzie, skrawanie ortogonalne. Fc = 400 N i Fd = 200 N to dane przyjęte do pokazu. Materiał płynie w prawo, a siły narysowano od wierzchołka ostrza.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <Przyciski radio label="Para składowych" v={co} set={setCo} items={[["d", "Fc i Fd: siłomierz"], ["n", "F i N: natarcie"], ["s", "Fs i Fn: ścinanie"]]} />
        <div className="ws-rows">
          <Suwak id={`${id}-g`} sym={<>γ <span className="sr-only">kąt natarcia</span></>} min={-5} max={20} step={1} v={g} set={setG} txt={`${pl(g)}°`} />
          <Suwak id={`${id}-f`} sym={<>φ <span className="sr-only">kąt ścinania</span></>} min={15} max={40} step={1} v={f} set={setF} txt={`${f}°`} />
        </div>
        <div className="ws-wynik" aria-live="polite">{co === "d" ? <><span>Fc = <b>400 N</b></span><span>Fd = <b>200 N</b></span></> : co === "n" ? <><span>F ≈ <b>{pl(K.f)} N</b></span><span>N ≈ <b>{pl(K.n)} N</b></span><span>β ≈ <b>{pl(K.beta)}°</b></span></> : <><span>Fs ≈ <b>{pl(K.fs)} N</b></span><span>Fn ≈ <b>{pl(K.fn)} N</b></span></>}<span>R ≈ <b>{pl(K.r)} N</b></span></div>
      </div>}>
      {() => (
        <g>
          <path d={dp([A, [A[0] + 150 * sg, A[1] - 150 * cg], [352, A[1] - 150 * cg], [352, A[1] - 22]])} className="cutter" opacity={0.45} />
          <path d={dp([[8, A[1] - 26], [A[0] - 26 / Math.tan(f * RAD), A[1] - 26], A, [352, A[1]], [352, 252], [8, 252]])} className="wgr-mat" />
          <line x1={A[0]} y1={A[1]} x2={r1(A[0] - 26 / Math.tan(f * RAD))} y2={A[1] - 26} className="p-cons thick" />
          <circle cx={r1(A[0] + R[0] / 2)} cy={r1(A[1] + R[1] / 2)} r={r1(rr)} className="skm-k" />
          <Strz od={A} w={R} k="r" t="R" gr={3.4} />
          {co === "d" && <><Strz od={A} w={[fc * s, 0]} k="c" t="Fc" gr={3} /><Strz od={plus(A, [fc * s, 0])} w={[0, -fd * s]} k="p" gr={3} /><T x={r1(A[0] + fc * s + 8)} y={r1(A[1] - (fd * s) / 2 + 4)} cls="t-b">Fd</T></>}
          {co === "n" && <><Strz od={A} w={N} k="p" t="N" gr={3} /><Strz od={plus(A, N)} w={F} k="c" gr={3} /><T x={r1(A[0] + N[0] + F[0] / 2 + 10)} y={r1(A[1] + N[1] + F[1] / 2 + 6)} cls="t-b">F</T></>}
          {co === "s" && <><Strz od={A} w={fs} k="c" t="Fs" gr={3} /><Strz od={plus(A, fs)} w={fn} k="p" gr={3} /><T x={r1(A[0] + fs[0] + fn[0] / 2 + 8)} y={r1(A[1] + fs[1] + fn[1] / 2 + 6)} cls="t-b">Fn</T></>}
          <T x={300} y={44} anchor="middle" cls="t-sm">ostrze</T><T x={20} y={240} cls="t-sm">materiał</T>
        </g>
      )}
    </Fig>
  );
}
