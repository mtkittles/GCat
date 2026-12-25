"use client";

import { useId, useRef, useState, type PointerEvent as RPointerEvent } from "react";
import { Fig, T } from "@/components/fig";
import { GdtView } from "@/components/rys/symbols";
import type { GdtItem, GdtMod, GdtSym } from "@/lib/rys/model";
import { gdtLayout } from "@/lib/rys/symbols";
import { kolejnoscBaz, odchylkaPozycji, pasMinimalny, premiaMmr } from "@/lib/gdt";
import { Odtworz, Przyciski, Przywroc, Suwak, useClock, zPrzykladem } from "@/components/sterowanie";

/*
  Grafiki interaktywne działu Pomiar i jakość: tolerancje geometryczne (2026-12-16). Rachunki w src/lib/gdt.ts (test tests/gdt.test.ts),
  ramka i znaki z biblioteki rysownika (lib/rys/symbols). Płytka 80 × 50 ta sama co na stronie głównej.
*/
type Pt = [number, number];
const r1 = (x: number) => Math.round(x * 10) / 10;
const pl = (x: number, d = 2) => x.toFixed(d).replace("-", "−").replace(".", ",");
const L = (p: Pt[], close = false) => p.map(([x, y], i) => `${i ? "L" : "M"} ${r1(x)} ${r1(y)}`).join(" ") + (close ? " Z" : "");

export const ramka = (x: number, y: number, sym: GdtSym, tol: string, dat = "", o: { dia?: boolean; mod?: GdtMod; size?: number } = {}): GdtItem =>
  ({ t: "gdt", id: "g", x, y, sym, tol, dat, dia: !!o.dia, mod: o.mod ?? "", size: o.size ?? 13, font: "sans" } as unknown as GdtItem);

/* ================= ramka tolerancji: czytanie pole po polu ================= */
interface Przyklad { k: GdtSym; n: string; tol: string; dat: string; dia?: boolean; pola: string[]; calosc: string }
const PRZYKLADY: Przyklad[] = [
  { k: "flat", n: "Płaskość", tol: "0,05", dat: "", pola: ["znak płaskości: tolerancja kształtu", "pole o szerokości 0,05 mm"],
    calosc: "Cała powierzchnia mieści się między dwiema równoległymi płaszczyznami odległymi o 0,05 mm. Bazy nie ma." },
  { k: "par", n: "Równoległość", tol: "0,05", dat: "A", pola: ["znak równoległości: tolerancja kierunku", "pole o szerokości 0,05 mm", "baza A: spód płytki"],
    calosc: "Powierzchnia mieści się między dwiema płaszczyznami odległymi o 0,05 mm i równoległymi do bazy A." },
  { k: "perp", n: "Prostopadłość", tol: "0,05", dat: "A", dia: true, pola: ["znak prostopadłości: tolerancja kierunku", "walec o średnicy 0,05 mm", "baza A: spód płytki"],
    calosc: "Oś otworu mieści się w walcu o średnicy 0,05 mm prostopadłym do bazy A." },
  { k: "pos", n: "Pozycja", tol: "0,2", dat: "A|B|C", dia: true, pola: ["znak pozycji: tolerancja położenia", "walec o średnicy 0,2 mm", "baza główna A: spód", "baza druga B: dłuższy bok", "baza trzecia C: krótszy bok"],
    calosc: "Oś otworu mieści się w walcu o średnicy 0,2 mm. Walec stoi dokładnie w miejscu podanym wymiarami w ramkach, liczonym od baz A, B i C." },
  { k: "run", n: "Bicie", tol: "0,02", dat: "A", pola: ["znak bicia: tolerancja bicia", "różnica wskazań do 0,02 mm", "baza A: oś czopa"],
    calosc: "Przy obrocie wokół bazy A wskazanie czujnika w jednym przekroju zmienia się najwyżej o 0,02 mm." },
];
export function FrameReader() {
  const [k, setK] = useState<GdtSym>("pos");
  const [ref, t, play, setPlay] = useClock();
  const [pick, setPick] = useState<number | null>(null);
  const p = PRZYKLADY.find((x) => x.k === k)!;
  const it = ramka(0, 84, p.k, p.tol, p.dat, { dia: p.dia, size: 22 });
  const w = gdtLayout(it).w, x0 = r1((360 - w) / 2);
  const item = { ...it, x: x0 }, cells = gdtLayout(item).cells;
  const on = pick ?? Math.floor(t / 1.8) % cells.length;
  const c = cells[Math.min(on, cells.length - 1)], mid = (c.x0 + c.x1) / 2;
  return (
    <Fig id="pgr" title="Ramka tolerancji: czytaj od lewej" h={178}
      legend={[["acc", "czytane pole ramki"]]}
      caption={<>Kolejność pól według ISO 1101: znak, wartość w milimetrach, bazy; wartości przykładowe.</>}
      notes={<div className="mht-panel fig-ws">
        <Przyciski label="Tolerancja" v={k} set={(x) => { setK(x as GdtSym); setPick(null); }} items={PRZYKLADY.map((x) => [x.k, x.n])} />
        <div className="ia-akcje">
          <button type="button" className="ia-play" onClick={() => { setPlay(false); setPick((on + cells.length - 1) % cells.length); }}>Poprzednie pole</button>
          <button type="button" className="ia-play" onClick={() => { setPlay(false); setPick((on + 1) % cells.length); }}>Następne pole</button>
          <Odtworz play={play} set={(v) => { setPick(null); setPlay(v); }} />
        </div>
        <dl className="mht-dl"><div><dt>Całość</dt><dd>{p.calosc}</dd></div></dl>
      </div>}>
      {() => (
        <g ref={ref}>
          <GdtView it={item} />
          <rect x={c.x0} y={gdtLayout(item).y0} width={c.x1 - c.x0} height={gdtLayout(item).h} className="mht-on" />
          <line x1={mid} y1={gdtLayout(item).y1 + 2} x2={mid} y2={128} className="p-acc" />
          <T x={180} y={146} anchor="middle" cls="t-b">{p.pola[Math.min(on, p.pola.length - 1)]}</T>
          <T x={20} y={48} cls="t-sm t-mut">pole {on + 1} z {cells.length}</T>
        </g>
      )}
    </Fig>
  );
}

/* ================= pozycja otworu: przeciągnij zmierzoną oś ================= */
const SK = 600, CX = 128, CY = 150, T0 = 0.2, DMIN = 6, XN = 12, YN = 10;
export const PositionZone = zPrzykladem(function PositionZone() {
  const id = useId();
  const [p, setP] = useState<Pt>([0.03, -0.04]);
  const [m, setM] = useState<"" | "M">("");
  const [d, setD] = useState(6.05);
  const [drag, setDrag] = useState(false);
  const g = useRef<SVGGElement>(null);
  const tol = T0 + (m ? premiaMmr(d, DMIN) : 0);
  const dev = odchylkaPozycji(p[0], p[1]);
  const ok = dev <= tol + 1e-9;
  const a = T0 / 2 / Math.SQRT2, wKw = Math.abs(p[0]) <= a && Math.abs(p[1]) <= a;
  const move = (e: RPointerEvent<SVGElement>) => {
    const svg = g.current?.ownerSVGElement, mt = svg?.getScreenCTM(); if (!svg || !mt) return;
    const q = new DOMPoint(e.clientX, e.clientY).matrixTransform(mt.inverse());
    const lim = (v: number) => Math.round(Math.max(-0.16, Math.min(0.16, v)) * 100) / 100;
    setP([lim((q.x - CX) / SK), lim((CY - q.y) / SK)]);
  };
  const px = r1(CX + p[0] * SK), py = r1(CY - p[1] * SK);
  return (
    <Fig id="pgp" title="Pozycja otworu: przeciągnij zmierzoną oś" h={268}
      legend={[["acc", "pole tolerancji (walec)"], ["cons", "to samo jako ± od wymiaru"], ["con", "zmierzona oś"]]}
      caption={<>Otwór ⌀6 +0,1/0 płytki 80 × 50, tolerancja pozycji ⌀0,2 od baz A, B, C; odchyłki powiększone 600 razy, wartości przyjęte do rachunku.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <Przyciski label="Wymaganie maksimum materiału" v={m} set={(x) => setM(x as "" | "M")} items={[["", "Bez Ⓜ"], ["M", "Z Ⓜ"]]} />
        <div className="ws-rows">
          <Suwak id={`${id}-x`} n="Odchylenie osi w X" sym="Δx" min={-0.16} max={0.16} step={0.01} v={p[0]} set={(x) => setP([x, p[1]])} txt={`${pl(p[0])} mm`} />
          <Suwak id={`${id}-y`} n="Odchylenie osi w Y" sym="Δy" min={-0.16} max={0.16} step={0.01} v={p[1]} set={(y) => setP([p[0], y])} txt={`${pl(p[1])} mm`} />
          <Suwak id={`${id}-d`} n="Średnica otworu" sym="D" min={6} max={6.1} step={0.01} v={d} set={setD} txt={`${pl(d)} mm`} />
        </div>
        <div className="ia-akcje"><Przywroc /></div>
        <div className="ws-wynik" aria-live="polite">
          <span>odchyłka ⌀<b>{pl(dev, 3)}</b></span><span>wolno ⌀<b>{pl(tol)}</b></span>
          <span>{ok ? <b>zgodny</b> : <b className="t-bad">niezgodny</b>}</span>
        </div>
      </div>}>
      {() => (
        <g ref={g}>
          <T x={CX} y={48} anchor="middle" cls="t-sm t-mut">widok wzdłuż osi otworu</T>
          <line x1={CX - 104} y1={CY} x2={CX + 104} y2={CY} className="axis-c" /><line x1={CX} y1={CY - 92} x2={CX} y2={CY + 104} className="axis-c" />
          <circle cx={CX} cy={CY} r={r1((tol / 2) * SK)} className="allow" />
          {m && tol > T0 && <circle cx={CX} cy={CY} r={(T0 / 2) * SK} className="p-acc" fill="none" />}
          <rect x={r1(CX - a * SK)} y={r1(CY - a * SK)} width={r1(2 * a * SK)} height={r1(2 * a * SK)} className="p-cons" fill="none" />
          <line x1={CX} y1={CY} x2={px} y2={CY} className="p-s2" /><line x1={px} y1={CY} x2={px} y2={py} className="p-s3" />
          <line x1={CX} y1={CY} x2={px} y2={py} className={ok ? "p-con" : "p-bad"} />
          <circle cx={px} cy={py} r={drag ? 8 : 7} className={ok ? "mht-on" : "p-fill-bad"} /><circle cx={px} cy={py} r={2.2} className="pt" />
          <rect x={CX - 104} y={CY - 98} width={208} height={204} fill="transparent" style={{ cursor: "grab", touchAction: "none" }}
            onPointerDown={(e) => { (e.target as Element).setPointerCapture(e.pointerId); setDrag(true); move(e); }}
            onPointerMove={(e) => { if (drag) move(e); }} onPointerUp={() => setDrag(false)} onPointerCancel={() => setDrag(false)} />
          <GdtView it={ramka(228, 72, "pos", "0,2", "A|B|C", { dia: true, mod: m, size: 11 })} />
          <T x={246} y={108} cls="t-sm t-mut">zmierzone położenie</T>
          <T x={246} y={124} cls="t-mono">X {pl(XN + p[0])}</T><T x={246} y={139} cls="t-mono">Y {pl(YN + p[1])}</T>
          <T x={246} y={164} cls="t-sm t-mut">w kwadracie ±0,07</T><T x={246} y={179} cls={wKw ? "t-sm t-b" : "t-sm t-b t-bad"}>{wKw ? "tak" : "nie"}</T>
          <T x={246} y={204} cls="t-sm t-mut">w walcu ⌀{pl(tol)}</T><T x={246} y={219} cls={ok ? "t-sm t-b" : "t-sm t-b t-bad"}>{ok ? "tak" : "nie"}</T>
          {m === "M" && <T x={246} y={246} cls="t-sm t-acc">premia {pl(premiaMmr(d, DMIN))} mm</T>}
        </g>
      )}
    </Fig>
  );
});

/* ================= płaskość a równoległość: czujnik jedzie po powierzchni ================= */
const N = 60, X0 = 40, X1 = 320, Y0 = 128, KZ = 700, TOL = 0.05;
export const FlatnessScan = zPrzykladem(function FlatnessScan() {
  const id = useId();
  const [tryb, setTryb] = useState<"flat" | "par">("flat");
  const [poch, setPoch] = useState(0.06);
  const [fala, setFala] = useState(0.02);
  const [ref, t, play, setPlay] = useClock();
  const z = (u: number) => poch * u + (fala / 2) * Math.sin(u * Math.PI * 3);
  const pts: Pt[] = Array.from({ length: N + 1 }, (_, i) => [i / N, z(i / N)]);
  const pas = tryb === "flat" ? pasMinimalny(pts) : { a: 0, lo: Math.min(...pts.map((q) => q[1])), hi: Math.max(...pts.map((q) => q[1])), w: Math.max(...pts.map((q) => q[1])) - Math.min(...pts.map((q) => q[1])) };
  const ok = pas.w <= TOL + 1e-9;
  const X = (u: number) => X0 + u * (X1 - X0), Y = (v: number) => Y0 - v * KZ;
  const per = 5, f = (t % per) / per, u = f < 0.5 ? f * 2 : 2 - f * 2, v = z(u);
  const kat = Math.max(-80, Math.min(80, (v - z(0)) * 900));
  const dx = X(u), dy = Y(v);
  const ln = (b: number) => L([[X(0), Y(b)], [X(1), Y(pas.a + b)]]);
  return (
    <Fig id="pgf" title="Płaskość a równoległość: ta sama powierzchnia" h={232}
      legend={[["acc", "pole: najwęższy pas, w którym mieści się powierzchnia"], "stock"]}
      caption={<>Kształt powierzchni powiększony 700 razy w pionie; tolerancja 0,05 mm w obu przypadkach, wartości przykładowe.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <Przyciski label="Tolerancja" v={tryb} set={(x) => setTryb(x as "flat" | "par")} items={[["flat", "Płaskość 0,05"], ["par", "Równoległość 0,05 do A"]]} />
        <div className="ws-rows">
          <Suwak id={`${id}-p`} n="Pochylenie" min={0} max={0.08} step={0.01} v={poch} set={setPoch} txt={`${pl(poch)} mm`} />
          <Suwak id={`${id}-f`} n="Falistość" min={0} max={0.06} step={0.01} v={fala} set={setFala} txt={`${pl(fala)} mm`} />
        </div>
        <div className="ia-akcje"><Odtworz play={play} set={setPlay} /><Przywroc /></div>
        <div className="ws-wynik" aria-live="polite"><span>szerokość pasa <b>{pl(pas.w, 3)}</b> mm</span><span>{ok ? <b>zgodna</b> : <b className="t-bad">niezgodna</b>}</span></div>
      </div>}>
      {(c) => (
        <g ref={ref}>
          <path d={L([...pts.map(([q, w]): Pt => [X(q), Y(w)]), [X1, 190], [X0, 190]], true)} fill={c.hatch} className="p-con" />
          <path d={`${ln(pas.lo)} L ${X1} ${r1(Y(pas.a + pas.hi))} L ${X0} ${r1(Y(pas.hi))} Z`} className={ok ? "p-fill-acc" : "p-fill-bad"} />
          <path d={ln(pas.lo)} className={ok ? "p-acc" : "p-bad"} /><path d={ln(pas.hi)} className={ok ? "p-acc" : "p-bad"} />
          <line x1={20} y1={190} x2={340} y2={190} className="p-con" />
          <path d="M 60 190 l -6 10 h 12 z" className="f-sym" /><rect x={53} y={202} width={14} height={14} className="p-sym" /><T x={60} y={213} anchor="middle" cls="t-sm t-b">A</T>
          <T x={180} y={210} anchor="middle" cls="t-sm t-mut">płyta pomiarowa</T>
          {/* czujnik zegarowy */}
          <g>
            <line x1={r1(dx)} y1={r1(dy - 4)} x2={r1(dx)} y2={34} className="p-con" />
            <circle cx={r1(dx)} cy={r1(dy - 3.5)} r={3.5} className="ruby" />
            <circle cx={r1(dx)} cy={32} r={19} className="probe" />
            <g transform={`rotate(${r1(kat)} ${r1(dx)} 32)`}><line x1={r1(dx)} y1={32} x2={r1(dx)} y2={18} className="p-acc thick" /></g>
            <circle cx={r1(dx)} cy={32} r={2} className="pt" />
          </g>
        </g>
      )}
    </Fig>
  );
});

/* ================= kolejność baz: płytka z niekątowym narożem ================= */
export function DatumOrder() {
  const [o, setO] = useState<"BC" | "CB">("BC");
  const E = 0.2, W = 80, H = 50, hole: Pt = [12, 40];
  const w = kolejnoscBaz(hole, W, H, E, o);
  // rysunek: błąd powiększony (9 mm zamiast 0,2 mm), płytka obraca się wokół lewego dolnego naroża
  const ED = 9, k = 2.3, ox = 88, oy = 190, rot = o === "BC" ? 0 : (Math.atan(ED / H) * 180) / Math.PI;
  const S = (x: number, y: number): Pt => [ox + x * k, oy - y * k];
  const part: Pt[] = [S(0, 0), S(W, 0), S(W, H), S(-ED, H)];
  const ang = (rot * Math.PI) / 180;
  const low = Math.max(...part.map(([x, y]) => oy + (x - ox) * Math.sin(ang) + (y - oy) * Math.cos(ang)));
  const left = Math.min(...part.map(([x, y]) => ox + (x - ox) * Math.cos(ang) - (y - oy) * Math.sin(ang)));
  const lift = oy - low, push = 66 - left;
  return (
    <Fig id="pgb" title="Kolejność baz: ta sama płytka, inne wymiary" h={262}
      legend={[["acc", "baza druga w kolejności: styk w jednym punkcie"], ["con", "baza pierwsza: styk na całej długości"], "stock"]}
      caption={<>Naroże odbiega od kąta prostego o 0,2 mm na 50 mm; na rysunku błąd powiększony 45 razy. Obie powierzchnie leżą już na bazie głównej A.</>}
      notes={<div className="mht-panel fig-ws">
        <Przyciski label="Kolejność baz" v={o} set={(x) => setO(x as "BC" | "CB")} items={[["BC", "A | B | C"], ["CB", "A | C | B"]]} />
        <dl className="mht-dl" aria-live="polite">
          <div><dt>Otwór</dt><dd>X = {pl(w[0])} mm, Y = {pl(w[1])} mm od baz</dd></div>
          <div><dt>Ustalenie</dt><dd>{o === "BC" ? "Dłuższy bok B przylega cały i wyznacza kierunek. Bok C dotyka jednym punktem." : "Krótszy bok C przylega cały i wyznacza kierunek. Bok B dotyka jednym narożem."}</dd></div>
        </dl>
      </div>}>
      {(c) => (
        <g>
          <GdtView it={ramka(20, 56, "pos", "0,2", o === "BC" ? "A|B|C" : "A|C|B", { dia: true, size: 11 })} />
          <line x1={40} y1={oy} x2={330} y2={oy} className={o === "BC" ? "p-con thick" : "p-acc thick"} />
          <line x1={66} y1={82} x2={66} y2={214} className={o === "CB" ? "p-con thick" : "p-acc thick"} />
          <T x={322} y={oy + 16} anchor="end" cls="t-b">B</T><T x={54} y={94} anchor="end" cls="t-b">C</T>
          <g className="gdt-obrot" style={{ transform: `translate(${r1(push)}px, ${r1(lift)}px) rotate(${r1(rot)}deg)`, transformOrigin: `${ox}px ${oy}px` }}>
            <path d={L(part, true)} fill={c.hatch} className="p-con" />
            <circle cx={S(...hole)[0]} cy={S(...hole)[1]} r={3 * k} className="hole" />
            <circle cx={S(...hole)[0]} cy={S(...hole)[1]} r={2} className="pt" />
          </g>
          <T x={200} y={244} anchor="middle" cls="t-mono t-b">X {pl(w[0])} · Y {pl(w[1])}</T>
        </g>
      )}
    </Fig>
  );
}
