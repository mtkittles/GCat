"use client";

import { useId, useRef, useState } from "react";
import { Fig, T } from "@/components/fig";
import { Przelaczniki, Przyciski, Przywroc, Suwak, zPrzykladem } from "@/components/sterowanie";
import { chwytPoziomy } from "@/lib/ui/chwyt";

/*
  Karta 04.01 „Geometria ostrza” (raport 01–09, E6; prototyp GCat-Geometria-ostrza.html): trzy widoki jednego ostrza
  w układzie narzędzia (ISO 3002-1): klin w Po, naroże w rzucie na Pr i lokalny model płaszczyzn z widokiem w Ps.
  „Z ilustracji” i „Z przykładu” zmieniają naraz geometrię, napisy i wzory. Model jest schematem lokalnym.
*/

const R = Math.PI / 180;
const cos = (a: number) => Math.cos(a * R), sin = (a: number) => Math.sin(a * R), tan = (a: number) => Math.tan(a * R);
const r1 = (x: number) => Math.round(x * 10) / 10;
const fmt = (x: number, n = 0) => x.toFixed(n).replace(".", ",").replace("-", "−");
type Pt = [number, number];
const pts = (p: Pt[]) => p.map(([x, y]) => `${r1(x)},${r1(y)}`).join(" ");
const seq = (n: number, f: (t: number) => Pt): Pt[] => Array.from({ length: n + 1 }, (_, i) => f(i / n));
const luk = (p: Pt, r: number, a: number, b: number): Pt[] => seq(40, (t) => [p[0] + r * cos(a + t * (b - a)), p[1] + r * sin(a + t * (b - a))]);
const Linia = ({ a, b, cls }: { a: Pt; b: Pt; cls: string }) => <line x1={r1(a[0])} y1={r1(a[1])} x2={r1(b[0])} y2={r1(b[1])} className={cls} />;
const Luk = ({ p, cls }: { p: Pt[]; cls: string }) => <polyline points={pts(p)} className={cls} fill="none" />;

export const ILUSTRACJA = { a: 8, g: 10, k: 75, e: 80 };
export const PRZYKLAD = { a: 7, g: 6, k: 95, e: 80 };
/** αo + βo + γo = 90° w przekroju Po */
export const betaO = (a: number, g: number) => 90 - a - g;
/** κr + εr + κ′r = 180° w Pr */
export const kappaPom = (k: number, e: number) => 180 - k - e;
/** ψr = 90° − κr (konwencja ISO 3002-1; katalogi podają „lead angle” różnie) */
export const psiR = (k: number) => 90 - k;
/** grubość warstwy przed odkształceniem dla prostej krawędzi przy toczeniu wzdłużnym, bez wpływu naroża */
export const hToczenia = (f: number, k: number) => f * sin(k);

function Presety({ set }: { set: (p: typeof ILUSTRACJA) => void }) {
  const [v, setV] = useState("il");
  return <Przyciski label="Dane" radio v={v} set={(x) => { setV(x); set(x === "il" ? ILUSTRACJA : PRZYKLAD); }} items={[["il", "Z ilustracji"], ["pr", "Z przykładu"]]} />;
}

/* ================= 1. klin w przekroju Po ================= */
export const KlinPo = zPrzykladem(function KlinPo() {
  const id = useId();
  const [s, setS] = useState({ a: ILUSTRACJA.a, g: ILUSTRACJA.g });
  const { a, g } = s, b = betaO(a, g);
  const A: Pt = [161, 232];
  const p = (t: number): Pt => [161 + 170 * t * tan(g), 232 - 170 * t];   // powierzchnia natarcia
  const q = (t: number): Pt => [161 + 224 * t, 232 - 224 * t * tan(a)];   // powierzchnia przyłożenia
  // etykiety małych kątów na zewnątrz łuku
  const gLab: Pt = g >= 0 ? [161 + 132 * sin(g / 2) + 6, 232 - 132 * cos(g / 2)] : [161 + 132 * sin(g / 2) - 6, 232 - 132 * cos(g / 2)];
  const aLab: Pt = [161 + 150 * cos(a / 2), 232 - 150 * sin(a / 2) - (a < 6 ? 10 : 0)];
  return (
    <Fig id="go1" w={440} h={300} title="Klin ostrza w płaszczyźnie ortogonalnej Po"
      legend={[["acc", "powierzchnie ostrza i kąt ostrza βo"], ["s2", "ślad Pr i kąt natarcia γo"], ["s3", "ślad Ps i kąt przyłożenia αo"]]}
      caption={<>Ślady płaszczyzn Pr i Ps przecinają się w punkcie A. Kąty narzędzia w układzie narzędzia; zakres suwaków ograniczony do geometrii, którą da się poprawnie narysować.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <Presety set={(x) => setS({ a: x.a, g: x.g })} />
        <div className="ws-rows">
          <Suwak id={`${id}-a`} n="Kąt przyłożenia" sym="α_o" min={3} max={16} step={1} v={a} set={(v) => setS((x) => ({ ...x, a: v }))} txt={`${fmt(a)}°`} />
          <Suwak id={`${id}-g`} n="Kąt natarcia" sym="γ_o" min={-15} max={24} step={1} v={g} set={(v) => setS((x) => ({ ...x, g: v }))} txt={`${fmt(g)}°`} />
        </div>
        <div className="ia-akcje"><Przywroc /></div>
        <p className="t83-dna" aria-live="polite">βₒ = 90° − αₒ − γₒ = 90° − {fmt(a)}° − ({fmt(g)}°) = <b>{fmt(b)}°</b>. {g < 0 ? "Ujemny kąt natarcia zwiększa kąt ostrza przy stałym kącie przyłożenia." : "Zmień znak kąta natarcia i porównaj kształt klina."}</p>
      </div>}>
      {() => (
        <g>
          <polygon points={pts([A, p(1), [394, 62], [394, q(1)[1]], q(1)])} className="cutter" />
          <Linia a={[161, 22]} b={[161, 268]} cls="go-pr" />
          <Linia a={[50, 232]} b={[415, 232]} cls="go-ps" />
          <Linia a={A} b={p(1)} cls="p-acc thick" />
          <Linia a={A} b={q(1)} cls="p-acc thick" />
          <Luk p={luk(A, 78, -90 + g, -a)} cls="p-acc" />
          <Luk p={luk(A, 127, -a, 0)} cls="go-ps-l" />
          {g !== 0 && <Luk p={luk(A, 119, Math.min(-90, -90 + g), Math.max(-90, -90 + g))} cls="go-pr-l" />}
          <T x={146} y={30} anchor="end" cls="t-sm go-t-pr">Pr</T>
          <T x={412} y={250} anchor="end" cls="t-sm go-t-ps">Ps</T>
          <T x={148} y={252} anchor="end" cls="t-b">A</T>
          {(() => { const m = luk(A, 60, -90 + g, -a)[20]; return <T x={m[0]} y={m[1] + 4} anchor="middle" cls="t-sm t-acc t-b">βₒ</T>; })()}
          {g !== 0 && <T x={gLab[0]} y={gLab[1]} anchor={g >= 0 ? "start" : "end"} cls="t-sm go-t-pr">γₒ = {fmt(g)}°</T>}
          <T x={aLab[0] + 6} y={aLab[1]} cls="t-sm go-t-ps">αₒ = {fmt(a)}°</T>
          <T x={280} y={50} cls="t-sm t-acc">powierzchnia natarcia Aγ</T>
          <Linia a={[278, 54]} b={p(0.89)} cls="p-ext" />
          <T x={300} y={180} cls="t-sm t-acc">przyłożenia Aα</T>
          <Linia a={[300, 184]} b={q(0.62)} cls="p-ext" />
        </g>
      )}
    </Fig>
  );
});

/* ================= 2. naroże płytki w rzucie na Pr ================= */
const PLYTKI: [string, number][] = [["C · 80°", 80], ["D · 55°", 55], ["V · 35°", 35], ["T · 60°", 60], ["S · 90°", 90]];
export const NarozePr = zPrzykladem(function NarozePr() {
  const id = useId();
  const [e, setE] = useState(ILUSTRACJA.e);
  const [k0, setK] = useState(ILUSTRACJA.k);
  const [r, setR] = useState(0.8);
  const [f, setF] = useState(0.2);
  const [d, setD] = useState(2);
  const kMax = Math.min(105, 179 - e), k = Math.min(k0, kMax), b = kappaPom(k, e);
  const L = 24, x = 205, y = 85, Rn = r * L;
  const N = (t: number): Pt => [x - Rn * sin(t), y + Rn * (1 - cos(t))];
  const left = N(k), right = N(-b);
  const ray = (p: Pt, t: number, n: number): Pt => [p[0] + n * cos(t), p[1] + n * sin(t)];
  const B = ray(left, 180 - k, 137), C = ray(right, b, 137);
  const vtx = ray(left, 180 - k, -Rn / Math.max(0.01, tan(e / 2)));
  const krawedz = seq(50, (t) => N(k - (k + b) * t));
  const h0 = r * (1 - cos(k)), z = Math.min(d, h0), theta = r ? Math.acos(Math.max(-1, Math.min(1, 1 - z / r))) / R : 0;
  const prosta = Math.max(0, d - h0) / sin(k);
  const koniec = ray(left, 180 - k, prosta * L);
  const czynny: Pt[] = [...seq(30, (t) => N(theta * t)), ...(prosta ? [koniec] : [])];
  const dl = r * theta * R + prosta;
  return (
    <Fig id="go2" w={440} h={300} title="Naroże płytki w rzucie na płaszczyznę podstawową Pr"
      legend={[["acc", "czynny odcinek krawędzi i εr"], ["s2", "kąt przystawienia κr"], ["s3", "κ′r"], ["cons", "teoretyczny wierzchołek i ślad Pf"], "stock"]}
      caption={<>Powiększenie naroża przy toczeniu wzdłużnym, posuw w lewo. Długość czynnego odcinka dla jednego zarysu, bez śladu poprzedniego obrotu.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <Presety set={(p) => { setE(p.e); setK(p.k); }} />
        <Przyciski label="Płytka" radio v={String(e)} set={(v) => setE(Number(v))} items={PLYTKI.map(([t, n]) => [String(n), t])} />
        <div className="ws-rows">
          <Suwak id={`${id}-k`} n="Kąt przystawienia" sym="κ_r" min={45} max={kMax} step={1} v={k} set={setK} txt={`${fmt(k)}°`} />
          <Suwak id={`${id}-r`} n="Promień naroża" sym="r_ε" min={0} max={1.6} step={0.1} v={r} set={setR} txt={`${fmt(r, 1)} mm`} />
          <Suwak id={`${id}-f`} n="Posuw" sym="f" min={0.05} max={0.5} step={0.01} v={f} set={setF} txt={`${fmt(f, 2)} mm/obr`} />
          <Suwak id={`${id}-d`} n="Głębokość skrawania" sym="a_p" min={0.2} max={4} step={0.1} v={d} set={setD} txt={`${fmt(d, 1)} mm`} />
        </div>
        <div className="ia-akcje"><Przywroc /></div>
        <p className="t83-dna" aria-live="polite">κ′ᵣ = 180° − {fmt(k)}° − {fmt(e)}° = <b>{fmt(b)}°</b>, ψᵣ = 90° − κᵣ = <b>{fmt(psiR(k))}°</b> (konwencja ISO 3002-1). Łuk i odcinek ≈ {fmt(dl, 2)} mm. {prosta ? <>Na prostej h ≈ f · sin κᵣ = {fmt(hToczenia(f, k), 4)} mm.</> : "Pracuje tylko naroże."}</p>
      </div>}>
      {(c) => (
        <g>
          <polygon points={pts([[15, 20], [425, 20], [425, y], [x, y], [x, y + d * L], [15, y + d * L]])} fill={c.hatch} className="p-con" />
          <Linia a={[18, y]} b={[422, y]} cls="go-pf" />
          <Linia a={[60, y + d * L]} b={[60, y]} cls="p-dim" />
          <T x={50} y={y + (d * L) / 2 + 4} anchor="end" cls="t-sm">aₚ</T>
          <polygon points={pts([B, ...krawedz, C])} className="cutter" />
          <Linia a={left} b={vtx} cls="p-cons" />
          <Linia a={right} b={vtx} cls="p-cons" />
          <line x1={103} y1={26} x2={19} y2={26} className="p-dim" markerEnd={c.a("dim")} />
          <T x={64} y={18} anchor="middle" cls="t-sm">posuw</T>
          <T x={420} y={y - 6} anchor="end" cls="t-sm go-t-pf">ślad Pf</T>
          <polyline points={pts(czynny)} className="p-acc thick" fill="none" />
          <T x={B[0]} y={Math.min(292, B[1] + 16)} anchor="middle" cls="t-sm t-acc">S</T>
          <T x={C[0]} y={Math.min(292, C[1] + 16)} anchor="middle" cls="t-sm">S′</T>
          <Linia a={[vtx[0] - 52, vtx[1]]} b={[vtx[0] + 52, vtx[1]]} cls="go-pf" />
          <Luk p={luk(vtx, 49, 180 - k, 180)} cls="go-pr-l" />
          <Luk p={luk(vtx, 42, b, 180 - k)} cls="p-acc" />
          <Luk p={luk(vtx, 50, 0, b)} cls="go-ps-l" />
          <T x={220} y={290} anchor="middle" cls="t-sm">κᵣ = {fmt(k)}°   εᵣ = {fmt(e)}°   κ′ᵣ = {fmt(b)}°</T>
          <T x={vtx[0] - 6} y={vtx[1] - 8} anchor="end" cls="t-sm t-mut">teoretyczny wierzchołek</T>
        </g>
      )}
    </Fig>
  );
});

/* ================= 3. model płaszczyzn i widok w Ps (pochylenie λs) ================= */
export const PlaszczyznyPs = zPrzykladem(function PlaszczyznyPs() {
  const id = useId();
  const [l, setL] = useState(0);
  const [u, setU] = useState(32);
  const [v, setV] = useState(26);
  const [on, setOn] = useState<Record<string, boolean>>({ pr: true, ps: true, po: false, pf: false });
  const k = ILUSTRACJA.k, a = ILUSTRACJA.a, g = ILUSTRACJA.g;
  const drag = useRef<[number, number, number, number] | null>(null);
  const proj = ([px, py, pz]: [number, number, number]): Pt => [220 + cos(u) * px - sin(u) * py, 120 + sin(v) * (sin(u) * px + cos(u) * py) - cos(v) * pz];
  const E = (px: number, py: number, pz: number) => proj([px, py, pz + px * tan(l)]);
  const A = proj([0, 0, 0]);
  const xz = (t: number): [number, number, number][] => [[-95, -67], [95, -67], [95, 67], [-95, 67]].map(([px, pz]) => [px * cos(t), px * sin(t), pz]);
  const face = (px: number): Pt[] => [E(px, 0, 0), E(px, 60, 60 * tan(g)), E(px, 60, 60 * tan(g) - 44), E(px, 44 * tan(a), -44)];
  const lo = face(-67), hi = face(67);
  const PL: [string, string, [number, number, number][]][] = [
    ["pr", "go-f-pr", [[-94, -80, 0], [94, -80, 0], [94, 80, 0], [-94, 80, 0]]],
    ["pf", "go-f-pf", xz(-k)], ["ps", "go-f-ps", xz(0)], ["po", "go-f-po", xz(90)],
  ];
  const znak = l > 0 ? "dodatni" : l < 0 ? "ujemny" : "zero";
  return (
    <Fig id="go3" w={440} h={300} title="Płaszczyzny odniesienia i kąt pochylenia λs"
      legend={[["s2", "Pr"], ["s3", "Ps"], ["con", "Po"], ["cons", "Pf"], ["acc", "krawędź S"]]}
      caption={<>Lokalny fragment ostrza; przeciągnij model albo użyj suwaków obrotu. Kąt λs odczytujesz w przekroju 2D na dole: patrzysz od naroża wzdłuż S, ruch główny w dół.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <div className="ws-rows">
          <Suwak id={`${id}-l`} n="Kąt pochylenia krawędzi" sym="λ_s" min={-15} max={15} step={1} v={l} set={setL} txt={`${fmt(l)}°`} />
          <Suwak id={`${id}-u`} n="Obrót widoku" min={-180} max={180} step={1} v={u} set={setU} txt={`${fmt(u)}°`} />
          <Suwak id={`${id}-v`} n="Wznios widoku" min={-80} max={80} step={1} v={v} set={setV} txt={`${fmt(v)}°`} />
        </div>
        <div className="ia-akcje"><Przywroc /></div>
        <Przelaczniki label="Pokaż płaszczyzny" items={([["pr", "Pr"], ["ps", "Ps"], ["po", "Po"], ["pf", "Pf"]] as const).map(([k, n]) => ({ n, on: on[k], set: (v: boolean) => setOn((x) => ({ ...x, [k]: v })) }))} />
        <p className="t83-dna" aria-live="polite">λₛ = {fmt(l)}°: {znak === "zero" ? "krawędź leży w Pr." : `kąt ${znak} w przyjętej orientacji widoku (krawędź wznosi się ${l > 0 ? "przeciwnie do" : "zgodnie z"} założonym ruchem głównym).`} Przy κᵣ = 90° płaszczyzny Po i Pf pokrywają się.</p>
      </div>}>
      {(c) => (
        <g ref={chwytPoziomy}
          onPointerDown={(ev) => { drag.current = [ev.clientX, ev.clientY, u, v]; (ev.currentTarget as Element).setPointerCapture?.(ev.pointerId); }}
          onPointerMove={(ev) => { const d0 = drag.current; if (!d0) return; setU(Math.round(Math.max(-180, Math.min(180, d0[2] + ev.clientX - d0[0])))); setV(Math.round(Math.max(-80, Math.min(80, d0[3] + ev.clientY - d0[1])))); }}
          onPointerUp={() => { drag.current = null; }} onLostPointerCapture={() => { drag.current = null; }}>
          <rect x={0} y={0} width={440} height={222} fill="transparent" />
          {PL.filter(([kk]) => on[kk]).map(([kk, cls, q]) => <polygon key={kk} points={pts(q.map(proj))} className={cls} />)}
          <polygon points={pts(lo)} className="cutter" opacity={0.5} />
          {[1, 3].map((i) => <polygon key={i} points={pts([lo[0], hi[0], hi[i], lo[i]])} className="cutter" opacity={i === 1 ? 0.85 : 0.65} />)}
          <Linia a={lo[0]} b={hi[0]} cls="p-acc thick" />
          <Linia a={A} b={proj([0, 0, -80])} cls="p-cut" />
          <T x={A[0] - 8} y={A[1] - 9} anchor="end" cls="t-b">A</T>
          <T x={hi[0][0] + 11} y={hi[0][1]} cls="t-sm t-acc">S</T>
          {/* widok w Ps */}
          <line x1={14} y1={226} x2={426} y2={226} className="p-ext" />
          <T x={14} y={248} cls="t-sm t-b">Widok w Ps</T>
          <T x={14} y={272} cls="t-sm t-acc">λₛ = {fmt(l)}°</T>
          <Linia a={[140, 266]} b={[415, 266]} cls="go-pr" />
          <Linia a={[172, 266 + 96 * tan(l)]} b={[364, 266 - 96 * tan(l)]} cls="p-acc thick" />
          <circle cx={268} cy={266} r={3} className="mz-on" />
          <T x={268} y={254} anchor="middle" cls="t-sm">A</T>
          <T x={393} y={254} cls="t-sm go-t-pr">Pr</T>
          <line x1={118} y1={242} x2={118} y2={288} className="p-cut" markerEnd={c.a("dim")} />
          <T x={110} y={270} anchor="end" cls="t-sm">vc</T>
        </g>
      )}
    </Fig>
  );
});
