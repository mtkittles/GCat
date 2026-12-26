import type { ReactNode } from "react";
import { Dim, Fig, Step, T, type Ctx } from "@/components/fig";
import { Noz, NozCzolo, Plytka, srodekPlytki } from "@/components/fig-narzedzia";
import { DosuwGwintu, PrzecinanieTulei, PrzekrojOtworu, RowekWybiegowy, RysunekTulei, SynchronizacjaG32, TorZewnetrzny } from "@/components/figs-lazy";

/*
  Rysunki V3.1c (dział Narzędzia: noże tokarskie) — styl jak figs-otwory.tsx: szerokość 360, materiał kreskowany,
  narzędzie w szarościach, krawędź skrawająca kolorem parametru. Proporcje poglądowe; wartości liczbowe
  tylko w treści artykułu, ze źródłem. Numery części (`Step`) objaśnia lista pod rysunkiem w MDX.
*/

const rad = (d: number) => (d * Math.PI) / 180;
const at = (cx: number, cy: number, r: number, deg: number): [number, number] => [cx + r * Math.cos(rad(deg)), cy - r * Math.sin(rad(deg))];
const arc = (cx: number, cy: number, r: number, a0: number, a1: number) => {
  const [x0, y0] = at(cx, cy, r, a0), [x1, y1] = at(cx, cy, r, a1);
  return `M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 0 ${x1.toFixed(1)} ${y1.toFixed(1)}`;
};
const P = (pts: [number, number][]) => pts.map(([x, y], i) => `${i ? "L" : "M"} ${x.toFixed(1)} ${y.toFixed(1)}`).join(" ") + " Z";

/* ================= nóż tokarski zewnętrzny: oprawka, płytka, docisk, podkładka; κr ================= */

export function ExternalTool() {
  // nóż w jednej skali 4,2 px/mm (oprawka 25 × 25, WF 32, głowica 33 mm); przedmiot od góry, nóż od strony operatora
  const s = 4.2, tx = 118, ty = 92, ap = 26, kr = 95, krp = 5;
  const d1: [number, number] = [-Math.cos(rad(kr)), Math.sin(rad(kr))];
  const q: [number, number] = [tx + (ap / d1[1]) * d1[0], ty + ap];
  const kier = -(180 - kr + krp) / 2, [cx, cy] = srodekPlytki("C", [tx, ty], kier, s);
  return (
    <Fig id="tnz" code="nóż zewnętrzny" title="Nóż tokarski zewnętrzny — budowa" h={268}
      legend={[["acc", "krawędź skrawająca, κr i κr′"], ["cons", "kierunek posuwu, podkładka"], "walek", "noz"]}
      caption={<>Widok z góry na nóż z płytką rombową 80° przy toczeniu wzdłużnym, w ramce przekrój gniazda. Przy κr 95° i εr 80° zostaje κr′ 5°. Wymiary z kart katalogowych: trzonek 25 × 25 mm, od ostrza do tylnej ściany 32 mm, głowica 33 mm (Mitsubishi Materials, Hoffmann Group).</>}>
      {(c) => (
        <g>
          <path d={`M 14 28 V ${ty + ap} H ${q[0]} V ${ty} H 346 V 28`} className="p-con walek-kon" />
          <line x1={10} y1={22} x2={350} y2={22} className="axis-c" />
          <T x={14} y={16} cls="t-sm t-mut">oś przedmiotu</T>
          <Noz typ="zgrubny" przod tip={[tx, ty]} s={s} dl={39} kraw={0} />
          {/* podkładka pod płytką: obrys większy od płytki */}
          <Plytka k="C" tip={[tx - 1.5, ty - 1.5]} kier={kier} s={s * 1.08} otwor={false} cls="p-cons" fill="none" />
          <circle cx={cx} cy={cy} r={3} className="p-sym" fill="none" />
          <line x1={tx} y1={ty} x2={tx + (q[0] - tx) * 1.6} y2={ty + (q[1] - ty) * 1.6} className="p-acc thick" />
          {/* κr: od kierunku posuwu do krawędzi głównej */}
          <line x1={tx} y1={ty} x2={tx - 62} y2={ty} className="p-cons" />
          <path d={arc(tx, ty, 34, 180, 180 + kr)} className="p-acc" />
          {(() => { const [x, y] = at(tx, ty, 46, 180 + kr * 0.62); return <T x={x - 4} y={y + 8} anchor="middle" cls="t-acc t-b">κr</T>; })()}
          <Dim c={c} x1={42} y1={ty} x2={42} y2={q[1]} label="ap" lside={-1} />
          <line x1={98} y1={160} x2={34} y2={160} className="p-dim" markerEnd={c.a("dim")} />
          <T x={66} y={152} anchor="middle" cls="t-sm t-mut">posuw f</T>
          {/* odnośniki */}
          <line x1={284} y1={214} x2={250} y2={226} className="p-ext" /><Step x={292} y={211} n={1} />
          <line x1={214} y1={62} x2={tx + 46} y2={ty + 12} className="p-ext" /><Step x={221} y={57} n={2} />
          <line x1={262} y1={104} x2={cx + 5} y2={cy - 1} className="p-ext" /><Step x={270} y={102} n={3} />
          <line x1={134} y1={56} x2={tx + 1} y2={ty - 2} className="p-ext" /><Step x={138} y={49} n={5} />
          {/* κr′ między krawędzią pomocniczą a kierunkiem przeciwnym do posuwu */}
          <line x1={tx} y1={ty} x2={tx + 84} y2={ty} className="p-cons" strokeDasharray="3 3" />
          <path d={arc(tx, ty, 72, -krp, 0)} className="p-acc" />
          <T x={tx + 80} y={ty + 14} cls="t-sm t-acc t-b">κr′ 5°</T>
          {/* przekrój gniazda: oprawka, podkładka (4), płytka (2) */}
          <g transform="translate(12 194)">
            <rect x={0} y={0} width={84} height={62} className="panel-bg" />
            <rect x={8} y={42} width={68} height={12} className="holder" />
            <rect x={16} y={33} width={52} height={9} fill={c.hatch} className="p-cons" />
            <rect x={16} y={21} width={52} height={12} className="cutter" />
            <T x={42} y={15} anchor="middle" cls="t-sm">gniazdo</T>
            <line x1={70} y1={38} x2={90} y2={38} className="p-ext" /><Step x={98} y={38} n={4} />
          </g>
        </g>
      )}
    </Fig>
  );
}

/* ================= nóż wewnętrzny (wytaczak): wysięg L i średnica trzonka D ================= */
export function BoringBar() {
  const yt = 64, yb = 140, ax = (yt + yb) / 2, rb = 22, ay = yt + 30;     // otwór; trzonek ⌀16 z osią 11 mm od ostrza (2,75 px/mm)
  const xt = 92, xc = 270;                                    // ostrze, czoło tulei mocującej
  return (
    <Fig id="tbb" code="nóż wewnętrzny" title="Nóż wewnętrzny (wytaczak) — wysięg i średnica trzonka" h={236}
      legend={[["acc", "krawędź skrawająca"], ["arc", "kanał i wypływ chłodziwa"], "allow", ["stock", "przekrój przedmiotu"], "dim"]}
      caption={<>Przekrój przez otwór: płytka rombowa 55° przy κr 93°, oś trzonka trochę wyżej niż oś otworu. Sztywność zależy od stosunku wysięgu L do średnicy D trzonka. Wymiary z karty katalogowej: trzonek ⌀16, ostrze 11 mm od osi trzonka (Sandvik Coromant, Mitsubishi Materials).</>}>
      {(c) => (
        <g>
          {/* ścianki otworu (przedmiot w uchwycie z lewej) */}
          <rect x={20} y={24} width={190} height={yt - 24} fill={c.hatch} className="p-con" />
          <rect x={20} y={yb} width={190} height={40} fill={c.hatch} className="p-con" />
          <rect x={20} y={yt} width={xt - 20} height={6} className="allow" />
          <line x1={10} y1={ax} x2={350} y2={ax} className="axis-c" />
          {/* trzonek z kanałem chłodziwa i tuleja */}
          <Noz typ="wytaczak" tip={[xt, yt]} s={2.75} dl={90} kraw={0} />
          <line x1={340} y1={ay + 8} x2={xt + 34} y2={ay + 8} className="p-arc thick" />
          <path d={`M ${xt + 34} ${ay + 8} L ${xt + 2} ${yt + 26}`} className="p-arc thick" markerEnd={c.a("arc")} />
          <rect x={xc} y={ay - rb - 12} width={80} height={2 * rb + 24} className="holder" />
          {/* płytka D przy ściance: krawędź główna κr 93° (3° za prostopadłą), pomocnicza 32° do ścianki */}
          <line x1={xt} y1={yt} x2={xt + 0.8} y2={yt + 15} className="p-acc thick" />
          <line x1={xt - 30} y1={yt + 30} x2={xt - 60} y2={yt + 30} className="p-dim" markerEnd={c.a("dim")} />
          <T x={xt - 45} y={yt + 46} anchor="middle" cls="t-sm t-mut">posuw f</T>
          {/* wymiary */}
          <Dim c={c} x1={xt} y1={206} x2={xc} y2={206} label="L" lside={1} />
          <line x1={xt} y1={yt + 36} x2={xt} y2={210} className="p-ext" />
          <line x1={xc} y1={ay + rb + 12} x2={xc} y2={210} className="p-ext" />
          <Dim c={c} x1={240} y1={ay - rb} x2={240} y2={ay + rb} label="D" lside={-1} />
          {/* odnośniki */}
          <line x1={181} y1={yb + 12} x2={172} y2={ay + rb - 4} className="p-ext" /><Step x={184} y={yb + 19} n={1} />
          <line x1={129} y1={21} x2={xt + 14} y2={yt + 13} className="p-ext" /><Step x={132} y={14} n={2} />
          <line x1={225} y1={21.5} x2={214} y2={ay + 7} className="p-ext" /><Step x={226} y={14} n={3} />
          <line x1={331} y1={37} x2={320} y2={ay - rb - 6} className="p-ext" /><Step x={334} y={30} n={4} />
        </g>
      )}
    </Fig>
  );
}

/* ================= przecinak: widok z boku i od czoła (wysokość osi, czop) ================= */
export function PartingTool() {
  // 3 px/mm: pręt ⌀40, płytka 3 mm, listwa na rowek 20 mm, trzonek 25 mm
  const s = 3, yt = 34, yb = 154, ax = (yt + yb) / 2, gx = 74, w = 3 * s, ytip = ax + 10, wy = ytip + 36;
  const cx = 262, cy = 94, R = 60;
  return (
    <Fig id="tpc" code="przecinak" title="Przecinak — budowa i ustawienie na wysokości osi" h={262}
      legend={[["acc", "krawędź skrawająca"], ["cons", "obszar redukcji posuwu, płytka przesunięta o h"], "walek", "noz", "dim"]}
      caption={<>Z lewej widok z góry, z prawej od czoła: R — odległość krawędzi od osi wzdłuż posuwu, h — odchyłka wysokości prostopadle do posuwu, powiększona. Wymiary noża z karty katalogowej: płytka 3 mm, listwa 2,4 mm, przecinanie do ⌀40, trzonek 25 × 25 mm (Hoffmann Group).</>}>
      {(c) => (
        <g>
          {/* widok z góry: pręt z rowkiem, nóż od strony operatora */}
          <path d={P([[10, yt], [170, yt], [170, yb], [gx + w, yb], [gx + w, ytip], [gx, ytip], [gx, yb], [10, yb]])} className="p-con walek-kon" />
          <path d={`M ${gx} ${ytip} V ${2 * ax - ytip} H ${gx + w} V ${ytip}`} className="p-cons" />
          <line x1={4} y1={ax} x2={180} y2={ax} className="axis-c" />
          <Noz typ="rowek" przod tip={[gx, ytip]} s={s} dl={48} />
          <rect x={gx - 8} y={ax - 12} width={w + 16} height={24} className="p-cons" fill="none" />
          <T x={gx + w + 12} y={ax - 12} cls="t-sm t-mut">obszar redukcji</T>
          <line x1={164} y1={240} x2={164} y2={204} className="p-dim" markerEnd={c.a("dim")} />
          <T x={162} y={198} anchor="middle" cls="t-sm t-mut">posuw f</T>
          <Dim c={c} x1={gx} y1={yb + 14} x2={gx + w} y2={yb + 14} label="" lside={-1} />
          <T x={gx - 5} y={yb + 18} anchor="end" cls="t-mono t-b">w</T>
          {/* widok od czoła */}
          <circle cx={cx} cy={cy} r={R} className="p-con walek-kon" />
          <line x1={cx - R - 14} y1={cy} x2={cx + R + 18} y2={cy} className="axis-c" />
          <line x1={cx} y1={cy - R - 10} x2={cx} y2={cy + R + 10} className="axis-c" />
          <NozCzolo typ="rowek" tip={[cx, cy + 8]} s={s} dl={48} obrot={90} />
          <circle cx={cx} cy={cy} r={5} className="p-fill-acc" />
          <T x={cx + R + 4} y={cy - 6} cls="t-sm t-mut">oś</T>
          <line x1={cx + 34} y1={cy + 52} x2={cx + 34} y2={cy + 14} className="p-dim" markerEnd={c.a("dim")} />
          <T x={cx + 40} y={cy + 60} cls="t-sm t-mut">posuw</T>
          <Dim c={c} x1={cx - 74} y1={cy} x2={cx - 74} y2={cy + 8} label="R" lside={1} />
          <line x1={cx - 78} y1={cy + 8} x2={cx - 8} y2={cy + 8} className="p-ext" />
          {/* ta sama krawędź przesunięta o h */}
          <path d={`M ${cx + 12} ${wy - 14} V ${cy + 8} H ${cx - 1.5}`} className="p-cons" />
          <Dim c={c} x1={cx} y1={cy + 1} x2={cx + 12} y2={cy + 1} label="h" lside={-1} />
          {/* odnośniki */}
          <line x1={24} y1={226} x2={gx + 24} y2={238} className="p-ext" /><Step x={18} y={222} n={1} />
          <line x1={24} y1={190} x2={gx + 2} y2={ytip + 72} className="p-ext" /><Step x={18} y={194} n={2} />
          <line x1={40} y1={ytip + 28} x2={gx + 2} y2={ytip + 14} className="p-ext" /><Step x={33} y={ytip + 32} n={3} />
        </g>
      )}
    </Fig>
  );
}

/* ================= nóż do gwintów: oprawka, płytka, podkładka; kąt wzniosu zwoju ================= */
export function ThreadingTool() {
  // 4,2 px/mm: gwint M36 × 1,5 i nóż z płytką leżącą wielkości 16 w jednej skali; zarys w powiększeniu obok
  const s = 4.2, p = 1.5 * s, tx = 92, ys = 72, h = 0.92 * s, n = 22, x0 = tx - 8 * p;
  // od prawej do lewej: grzbiet, dno bruzdy, grzbiet
  const zab = Array.from({ length: n }, (_, j) => n - 1 - j).flatMap((i): [number, number][] => [[x0 + i * p + h * 0.577, ys], [x0 + i * p, ys - h], [x0 + i * p - h * 0.577, ys]]);
  // powiększony zarys: 1 mm = 40 px
  const k = 40, gx = 292, gy = 62, P1 = 1.5 * k, H1 = 0.92 * k, t30 = Math.tan(rad(30));
  const bx = 232, by = 246, bw = 104, bh = 36;
  return (
    <Fig id="tng" code="nóż do gwintów" title="Nóż do gwintów — budowa i kąt wzniosu zwoju" h={290}
      legend={[["acc", "zarys płytki i kąty"], "walek", "noz", "dim"]}
      caption={<>Z lewej nóż przy gwincie M36 × 1,5 (widok z góry), z prawej powiększony zarys i rozwinięcie jednego zwoju na średnicy podziałowej. Wymiary z kart katalogowych: płytka o okręgu wpisanym 9,525 mm, trzonek 25 × 25 mm, głowica 28 mm (Mitsubishi Materials).</>}>
      {(c) => (
        <g>
          {/* przedmiot z gwintem: nóż od strony operatora, wierzchołek w bruździe */}
          <path d={P([[14, 20], [x0 + (n - 0.5) * p, 20], [x0 + (n - 0.5) * p, ys], ...zab, [14, ys]])} className="p-con walek-kon" style={{ strokeWidth: 1.2 }} />
          <line x1={10} y1={26} x2={194} y2={26} className="axis-c" />
          <T x={16} y={14} cls="t-sm t-mut">oś przedmiotu</T>
          <Noz typ="gwint" przod tip={[tx, ys - h]} s={s} dl={47} kraw={1} />
          <path d={P([[tx - 1.6 * s, ys + 1.6 * s], [tx + 14 * s, ys + 6.6 * s], [tx - 1.6 * s, ys + 15.8 * s]])} className="p-cons" fill="none" />
          <line x1={70} y1={218} x2={30} y2={218} className="p-dim" markerEnd={c.a("dim")} />
          <T x={50} y={234} anchor="middle" cls="t-sm t-mut">posuw</T>
          {/* odnośniki */}
          <line x1={196} y1={236} x2={176} y2={222} className="p-ext" /><Step x={200} y={243} n={1} />
          <line x1={188} y1={98} x2={tx + 9 * s} y2={ys + 6 * s} className="p-ext" /><Step x={195} y={96} n={2} />
          <line x1={52} y1={150} x2={tx - 1.2 * s} y2={ys + 14 * s} className="p-ext" /><Step x={46} y={155} n={3} />
          <line x1={52} y1={108} x2={tx + 2.4 * s} y2={ys + 6.4 * s} className="p-ext" /><Step x={46} y={112} n={4} />
          {/* zarys w powiększeniu */}
          <path d={`M 234 ${gy + H1 + 24} V ${gy} H ${(gx - P1 / 2 - H1 * t30).toFixed(1)} L ${(gx - P1 / 2).toFixed(1)} ${gy + H1} L ${(gx - P1 / 2 + H1 * t30).toFixed(1)} ${gy} H ${(gx + P1 / 2 - H1 * t30).toFixed(1)} L ${gx + P1 / 2} ${gy + H1} L ${(gx + P1 / 2 + H1 * t30).toFixed(1)} ${gy} H 350 V ${gy + H1 + 24}`} className="p-con walek-kon" />
          <path d={`M ${(gx - P1 / 2 - (H1 + 14) * t30).toFixed(1)} ${gy - 14} L ${(gx - P1 / 2).toFixed(1)} ${gy + H1} L ${(gx - P1 / 2 + (H1 + 14) * t30).toFixed(1)} ${gy - 14}`} className="p-acc thick" fill="none" />
          <T x={gx - P1 / 2} y={gy + 4} anchor="middle" cls="t-acc t-b t-sm">60°</T>
          <Dim c={c} x1={gx - P1 / 2} y1={gy + H1 + 12} x2={gx + P1 / 2} y2={gy + H1 + 12} label="P" lside={1} />
          <T x={350} y={36} anchor="end" cls="t-sm t-mut">zarys w powiększeniu</T>
          {/* rozwinięcie zwoju */}
          <path d={P([[bx, by], [bx + bw, by], [bx + bw, by - bh]])} className="p-cons" fill="none" />
          <line x1={bx} y1={by} x2={bx + bw} y2={by - bh} className="p-acc thick" />
          <path d={arc(bx, by, 34, 0, Math.atan(bh / bw) * 180 / Math.PI)} className="p-acc" />
          <T x={bx + 42} y={by - 5} cls="t-acc t-b">φ</T>
          <T x={bx + bw / 2} y={by + 16} anchor="middle" cls="t-sm t-mono">π · d2</T>
          <T x={bx + bw + 6} y={by - bh / 2 + 4} cls="t-sm t-mono">L</T>
          <T x={bx + bw / 2} y={by + 32} anchor="middle" cls="t-sm t-mut">jeden zaczyn: L = P</T>
          <T x={bx + bw / 2} y={by - bh - 16} anchor="middle" cls="t-sm t-mut">rozwinięcie zwoju</T>
        </g>
      )}
    </Fig>
  );
}

/* ================= powrót po przejściu gwintu: skos przez materiał i trzy osobne ruchy ================= */
export function ThreadReturn() {
  // tuleja M36×1,5, szóste przejście: koniec Z−21,5 w rowku, wycofanie na X40, kolejny start X34,12 przed czołem
  const zK = -21.5, zS = 4.48, rO = 18, rW = 20, rD = 17.06;
  const X = (z: number) => Math.round((20 + (z + 31) * 8.4) * 10) / 10;
  const zx = zK + ((zS - zK) * (rW - rO)) / (rW - rD);          // przecięcie skosu z obrysem ⌀20
  const pas = (y0: number, dobrze: boolean, c: Ctx) => {
    const R = (r: number) => Math.round((y0 + (20.6 - r) * 17) * 10) / 10;
    return (
      <g>
        <path d={`M ${X(-31)} ${R(15.4)} V ${R(19)} H ${X(-24)} L ${X(-23)} ${R(18)} V ${R(16.5)} H ${X(-20)} V ${R(rO)} H ${X(0)} V ${R(15.4)} Z`} fill={c.hatch} className="p-con" />
        <line x1={X(-31)} y1={R(rD)} x2={X(0)} y2={R(rD)} className="p-cons" />
        {dobrze ? (
          <>
            <line x1={X(zK)} y1={R(rD)} x2={X(zK)} y2={R(rW)} className="p-rap" markerEnd={c.a("rap")} />
            <line x1={X(zK)} y1={R(rW)} x2={X(zS)} y2={R(rW)} className="p-rap" markerEnd={c.a("rap")} />
            <line x1={X(zS)} y1={R(rW)} x2={X(zS)} y2={R(rD)} className="p-rap" markerEnd={c.a("rap")} />
            <line x1={X(zS)} y1={R(rD)} x2={X(zK) + 3} y2={R(rD)} className="p-cut" markerEnd={c.a("cut")} />
            <Step x={X(zK) + 13} y={R(19)} n={1} /><Step x={X(-11)} y={R(rW)} n={2} /><Step x={X(zS) + 13} y={R(18.7)} n={3} /><Step x={X(-11)} y={R(rD)} n={4} />
          </>
        ) : (
          <>
            <line x1={X(zK)} y1={R(rD)} x2={X(zK)} y2={R(rW)} className="p-rap" markerEnd={c.a("rap")} />
            <line x1={X(zK)} y1={R(rW)} x2={X(zS)} y2={R(rD)} className="p-bad thick" markerEnd={c.a("bad")} />
            <circle cx={X(zx)} cy={R(rO)} r={6} className="p-bad" />
            <T x={X(zx) - 4} y={R(19.35)} anchor="middle" cls="t-sm t-b t-bad">{`wejście w ⌀36 przy Z${zx.toFixed(1).replace("-", "−").replace(".", ",")}`}</T>
          </>
        )}
        <T x={X(-31) + 5} y={R(15.4) - 5} cls="t-sm">tuleja ⌀36 / ⌀38</T>
      </g>
    );
  };
  return (
    <Fig id="tgr" code="G32" title="Powrót przed kolejne przejście gwintu" h={268}
      legend={[["rap", "ruch szybki"], ["cut", "przejście gwintu"], ["bad", "skos przez materiał"], ["cons", "dno gwintu"], "stock"]}
      caption={<>Górą jeden blok z X i Z naraz, dołem trzy osobne ruchy; dane szóstego przejścia M36 × 1,5 tulei, tor prostoliniowy, oś X powiększona.</>}
      marks={[<>Wycofanie w X na ⌀40 w rowku, ponad materiał.</>, <>Powrót w Z przed czoło, nadal na ⌀40.</>, <>Dopiero tu dosunięcie w X na głębokość przejścia.</>, <>Przejście ze skokiem 1,5 mm do Z−21,5, w środku rowka wybiegowego.</>]}>
      {(c) => (
        <g>
          <T x={20} y={16} cls="t-sm t-b t-bad">G00 X34.12 Z4.479 w jednym bloku</T>
          {pas(26, false, c)}
          <T x={20} y={150} cls="t-sm t-b">G00 X40. → G00 Z4.479 → G00 X34.12</T>
          {pas(160, true, c)}
        </g>
      )}
    </Fig>
  );
}

export const nozeFigs: Record<string, () => ReactNode> = {
  "tech-noz-zewnetrzny": () => <ExternalTool />,
  "tech-noz-wewnetrzny": () => <BoringBar />,
  "tech-tuleja": () => <RysunekTulei />,
  "tech-tuleja-tor": () => <TorZewnetrzny />,
  "tech-tuleja-otwor": () => <PrzekrojOtworu />,
  "tech-przecinak": () => <PartingTool />,
  "tech-noz-gwint": () => <ThreadingTool />,
  "tech-dosuw-gwint": () => <DosuwGwintu />,
  "tech-przecinanie-tulei": () => <PrzecinanieTulei />,
  "tech-rowek-wybiegowy": () => <RowekWybiegowy />,
  "tech-g32-synchronizacja": () => <SynchronizacjaG32 />,
  "tech-gwint-powrot": () => <ThreadReturn />,
};
