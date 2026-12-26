"use client";

import { useId, useState } from "react";
import { Dim, Fig, T } from "@/components/fig";
import { NawiertakPion, Wiertlo } from "@/components/fig-narzedzia";
import { ruchyCyklu } from "@/lib/cykl-g83";
import { dNawiercenia, faza, glebokoscStyku, obrotyDla, przesuniecie, stozek, styk, vNaPromieniu, zDlaPelnej } from "@/lib/otwory";
import { Odtworz, Przyciski, Przywroc, Suwak, useClock, zPrzykladem } from "@/components/sterowanie";

/* Otwory (raport 01–09, karty 04.08–04.10): głębokość z wierzchołkiem, cykle, przesunięcie wiertła z płytkami, prędkość wzdłuż promienia, kąty i faza. Rachunki: lib/otwory.ts. */
const r1 = (x: number) => Math.round(x * 10) / 10;
const pl = (x: number, d = 2) => x.toFixed(d).replace(".", ",").replace("-", "−");
const P = (p: [number, number][]) => p.map(([x, y], i) => `${i ? "L" : "M"}${r1(x)} ${r1(y)}`).join("") + "Z";
const tg = (deg: number) => Math.tan((deg * Math.PI) / 360);
const D85 = 8.5;
const zf = (z: number) => (Number.isInteger(z) ? pl(z, 0) : pl(z));

/* ================= 04.08: czy głębokość obejmuje stożek ================= */
export function GlebokoscWiertla() {
  const [phi, setPhi] = useState("140"), [rodz, setRodz] = useState("p"), [t0, setT0] = useState(0), [ref, t, play, setPlay] = useClock();
  const f = Number(phi), L = stozek(D85, f), Z = rodz === "p" ? -23 : zDlaPelnej(15, D85, f), pelna = Z + L;
  const u = play ? ((t - t0) / 6) % 1 : 1, zc = 2 + (Z - 2) * Math.min(1, u / 0.8);
  const Y = (z: number) => r1(50 - z * 5), cx = 180, r = (D85 / 2) * 5, id = useId().replace(/:/g, "");
  const wiertlo: [number, number][] = [[cx - r, -10], [cx - r, Y(zc + L)], [cx, Y(zc)], [cx + r, Y(zc + L)], [cx + r, -10]];
  return (
    <Fig id="dwg" title="Czy podana głębokość obejmuje stożek?" h={214}
      legend={[["acc", "krawędź skrawająca"], ["cons", "koniec pełnej średnicy"], "stock"]}
      caption={<>Przekrój płyty 20 mm, wiertło ⌀8,5. Idealny stożek: rzeczywisty wierzchołek zmienia ścin i szlif.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <Przyciski label="Kąt wierzchołkowy" radio v={phi} set={setPhi} items={[["140", "140°"], ["118", "118°"]]} />
        <Przyciski label="Otwór" radio v={rodz} set={setRodz} items={[["p", "Przelotowy, Z−23"], ["n", "Nieprzelotowy, 15 mm pełnej ⌀"]]} />
        <dl className="mht-dl" aria-live="polite">
          <div><dt>Stożek L</dt><dd>{pl(L)} mm</dd></div>
          <div><dt>Wierzchołek</dt><dd>Z{zf(Z)}</dd></div>
          <div><dt>Pełna ⌀ do</dt><dd><b>Z{pl(pelna)}</b></dd></div>
        </dl>
        <p className="t83-dna">{rodz === "p" ? `Pełna średnica wychodzi ${pl(-20 - pelna)} mm pod płytę, a wierzchołek ${pl(-20 - Z, 0)} mm. Sprawdź wolne miejsce pod płytą i nad mocowaniem.` : "Głębokość z rysunku dotyczy pełnej średnicy. Wierzchołek schodzi głębiej o długość stożka."}</p>
        <div className="ia-akcje"><Odtworz play={play} set={(v) => { if (v) setT0(t); setPlay(v); }} /></div>
      </div>}>
      {(c) => <g ref={ref}>
        <defs><mask id={`${id}m`}><rect x={0} y={0} width={360} height={214} fill="white" /><path d={P(wiertlo.map(([x, y]) => [x, y < 0 ? -10 : y]))} fill="black" /></mask></defs>
        <rect x={40} y={Y(0)} width={280} height={100} fill={c.hatch} className="p-con" mask={`url(#${id}m)`} />
        <g transform={`rotate(90 ${cx} ${r1(Y(zc))})`}><Wiertlo x0={cx - 260} xTip={cx} y={r1(Y(zc))} d={2 * r} lc={230} phi={Number(phi)} /></g><path d={`M${cx - r} ${Y(zc + L)}L${cx} ${Y(zc)}L${cx + r} ${Y(zc + L)}`} className="p-acc thick" fill="none" />
        <line x1={cx} x2={cx} y1={0} y2={Y(-26)} className="axis-c" />
        {([[0, "Z0"], [2, "R2"], [-20, "Z−20"]] as const).map(([z, s]) => <g key={s}><line x1={30} x2={44} y1={Y(z)} y2={Y(z)} className="ax" /><T x={26} y={Y(z) + (z === 2 ? 0 : z === 0 ? 9 : 4)} anchor="end" cls="t-sm t-mono">{s}</T></g>)}
        <line x1={cx - r - 20} x2={cx + r + 70} y1={Y(pelna)} y2={Y(pelna)} className="p-cons" /><T x={cx + r + 72} y={Y(pelna) + 4} cls="t-sm">pełna ⌀</T>
        <Dim c={c} x1={cx + r + 34} y1={Y(pelna)} x2={cx + r + 34} y2={Y(Z)} label="L" lside={1} />
        {rodz === "n" && <Dim c={c} x1={cx - r - 26} y1={Y(0)} x2={cx - r - 26} y2={Y(pelna)} label="15" lside={-1} />}
        <T x={cx - r - 8} y={Y(Z) + 14} anchor="end" cls="t-sm t-mono">Z{zf(Z)}</T>
      </g>}
    </Fig>
  );
}

/* ================= 04.08: G81, G82 i G83 przy tej samej geometrii ================= */
export const CykleWiercenia = zPrzykladem(function CykleWiercenia() {
  const id = useId(), [k, setK] = useState("83"), [Q, setQ] = useState(4), [t0, setT0] = useState(0), [ref, t, play, setPlay] = useClock();
  const ruchy = ruchyCyklu({ kod: k === "83" ? 83 : 81, start: 10, R: 2, Z: -23, Q, d: 1 }), postoj = k === "82" ? 4 : 0;
  const total = ruchy.reduce((a, m) => a + Math.abs(m.z1 - m.z0), 0) + postoj, sx = 280 / total, Y = (z: number) => r1(36 + (10 - z) * 5);
  const pkt: { x: number; z: number; k: string }[] = [{ x: 54, z: 10, k: "rap" }];
  let x = 54;
  ruchy.forEach((m, i) => { x += Math.abs(m.z1 - m.z0) * sx; pkt.push({ x, z: m.z1, k: m.k }); if (postoj && i === 1) { x += postoj * sx; pkt.push({ x, z: m.z1, k: "post" }); } });
  const dna = ruchy.filter((m) => m.k === "cut").map((m) => m.z1), u = play ? ((t - t0) / 8) % 1 : 1, xs = 54 + u * (x - 54);
  const iz = Math.max(1, pkt.findIndex((p) => p.x >= xs)), a = pkt[iz - 1], b = pkt[iz], zs = b.x === a.x ? b.z : a.z + ((b.z - a.z) * (xs - a.x)) / (b.x - a.x);
  return (
    <Fig id="dcy" title="G81, G82 i G83 przy tej samej geometrii" h={238}
      legend={[["rap", "ruch szybki"], ["cut", "posuw roboczy"], ...(k === "82" ? [["acc", "postój P"] as [string, string]] : [])]}
      caption={<>Oś pozioma pokazuje kolejność ruchów, a nie czas. Krok Q liczy się od płaszczyzny R2. Wiertło ⌀8,5 do Z−23.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <Przyciski label="Cykl" radio v={k} set={setK} items={[["81", "G81"], ["82", "G82"], ["83", "G83"]]} />
        {k === "83" && <div className="ws-rows"><Suwak id={`${id}-q`} n="Krok wiercenia" sym="Q" min={2} max={12} step={1} v={Q} set={setQ} txt={`${Q} mm`} /></div>}
        <p className="t83-dna" aria-live="polite">{k === "81" ? "Jedno wejście posuwem do Z i powrót." : k === "82" ? "Po osiągnięciu Z posuw stoi przez czas P, a wrzeciono się obraca. Kształt dna zależy od ostrza: wiertło stożkowe zostawia stożek także w G82." : `${dna.length} wejść, dna: ${dna.map((z) => pl(z, 0)).join(", ")}. Ostatnie ma ${pl(dna.at(-2)! - dna.at(-1)!, 0)} mm.`}</p>
        <div className="ia-akcje"><Odtworz play={play} set={(v) => { if (v) setT0(t); setPlay(v); }} /><Przywroc /></div>
      </div>}>
      {(c) => <g ref={ref}>
        {([[0, "Z0"], [2, "R2"], [-20, "spód"], [-23, "Z−23"]] as const).map(([z, s]) => <g key={s}><line x1={50} x2={340} y1={Y(z)} y2={Y(z)} className="p-cons" /><T x={46} y={Y(z) + (z === 2 ? 0 : z === 0 ? 9 : 4)} anchor="end" cls="t-sm t-mono">{s}</T></g>)}
        <rect x={50} y={Y(0)} width={290} height={100} fill={c.hatch} opacity={0.45} />
        {pkt.slice(1).map((p, i) => <path key={i} d={`M${r1(pkt[i].x)} ${Y(pkt[i].z)}L${r1(p.x)} ${Y(p.z)}`} className={p.k === "cut" ? "p-cut" : p.k === "post" ? "p-acc thick" : "p-rap"} />)}
        {k === "83" && pkt.filter((p) => p.k === "cut").map((p) => <circle key={p.x} cx={r1(p.x)} cy={Y(p.z)} r={3.2} className="p-fill-cut" />)}
        {k === "82" && <g><T x={300} y={Y(-23) + 18} anchor="middle" cls="t-sm">postój P</T>
          <path d="M252 48h40v24l-20 14l-20-14z" fill={c.hatch} className="p-con" /><T x={272} y={102} anchor="middle" cls="t-sm t-mut">stożek</T>
          <path d="M302 48h36v30h-36z" fill={c.hatch} className="p-con" /><T x={320} y={102} anchor="middle" cls="t-sm t-mut">płaskie</T></g>}
        <circle cx={r1(xs)} cy={Y(zs)} r={5} className="p-fill-acc" />
      </g>}
    </Fig>
  );
});

/* ================= 04.09: wiertło z płytkami przesunięte w X ================= */
const S9 = 9, EP = 10; // px/mm; przesunięcie na rysunku powiększone EP razy
export function PrzesuniecieWiertla() {
  const [po, setPo] = useState("po"), [t0, setT0] = useState(0), [ref, t, play, setPlay] = useClock();
  const p = przesuniecie(20, 20.4), eD = po === "po" ? p.e * S9 * EP : 0, cx = 170, cy = 122, R = 10 * S9, ang = play ? (t - t0) * 1.4 : 0.9;
  const rr = R + eD, mx = cx + rr * Math.cos(ang), my = cy - rr * Math.sin(ang), xa = cx + eD;
  return (
    <Fig id="dwp" title="Przesunięcie osi wiertła i średnica otworu" h={246}
      legend={[["acc", "płytki i ślad naroża obwodowego"], ["cons", "otwór ⌀20"]]}
      caption={<>Widok od czoła na tokarce: obraca się przedmiot, wiertło przesuwa się w Z. Przesunięcie e narysowano {EP} razy większe.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <Przyciski label="Położenie wiertła" radio v={po} set={setPo} items={[["0", "Wycentrowane"], ["po", "Po przesunięciu"]]} />
        <dl className="mht-dl" aria-live="polite"><div><dt>e</dt><dd>{po === "po" ? "0,2 mm" : "0"}</dd></div><div><dt>X w programie</dt><dd><b>{po === "po" ? "X0.4" : "X0"}</b></dd></div><div><dt>Średnica teoretyczna</dt><dd>⌀{po === "po" ? "20,4" : "20"}</dd></div></dl>
        <p className="t83-dna">X podaje się jako średnicę, więc e = 0,2 mm to X0.4. To wynik geometryczny: wykonaj otwór próbny i zmierz go przed kolejną korektą.</p>
        <div className="ia-akcje"><Odtworz play={play} set={(v) => { if (v) setT0(t - 0.9 / 1.4); setPlay(v); }} /></div>
      </div>}>
      {(c) => <g ref={ref}>
        <circle cx={cx} cy={cy} r={R} className="p-cons" fill="none" />
        <circle cx={cx} cy={cy} r={rr} className="p-acc" fill="none" strokeWidth={1.6} />
        <line x1={cx - R - 14} x2={cx + R + 30} y1={cy} y2={cy} className="axis-c" />
        <line x1={cx} x2={cx} y1={cy - R - 12} y2={cy + R + 12} className="axis-c" />
        {eD > 0 && <line x1={xa} x2={xa} y1={cy - 48} y2={cy + 48} className="p-sym" strokeDasharray="5 3" />}
        <rect x={r1(xa + 0.44 * R)} y={cy - 9} width={r1(0.56 * R)} height={8} className="p-fill-acc" /><T x={r1(xa + 0.72 * R)} y={cy - 14} anchor="middle" cls="t-sm">obwodowa</T>
        <rect x={r1(xa - 0.56 * R)} y={cy + 1} width={r1(0.56 * R + 4)} height={8} className="p-fill-acc" /><T x={r1(xa - 0.28 * R)} y={cy + 24} anchor="middle" cls="t-sm">środkowa</T>
        <circle cx={r1(mx)} cy={r1(my)} r={4.5} className="p-fill-s2" />
        <path d={`M${cx + 30} ${cy - R - 14}A${R + 14} ${R + 14} 0 0 0 ${cx - 30} ${cy - R - 14}`} className="rot" fill="none" markerEnd={c.a("dim")} />
        <T x={cx} y={cy + R + 26} anchor="middle" cls="t-sm t-mut">oś wrzeciona</T>
        {eD > 0 && <><T x={xa + 4} y={cy - 52} cls="t-sm">oś wiertła</T><Dim c={c} x1={cx} y1={cy + 40} x2={xa} y2={cy + 40} label="e" lside={1} /></>}
        <T x={cx + rr + 6} y={cy + 4} cls="t-sm t-mono">⌀{po === "po" ? "20,4" : "20"}</T>
      </g>}
    </Fig>
  );
}

/* ================= 04.09: prędkość skrawania wzdłuż promienia ================= */
const N20 = 2387;
export const PredkoscPlytek = zPrzykladem(function PredkoscPlytek() {
  const id = useId(), [r0, setR] = useState(10), [t0, setT0] = useState(0), [ref, t, play, setPlay] = useClock();
  const r = play ? Math.round(10.2 * (0.5 - 0.5 * Math.cos((t - t0) * 0.8)) * 10) / 10 : r0, X = (x: number) => r1(50 + x * 27), V = (v: number) => r1(176 - v * 0.9);
  return (
    <Fig id="dwv" title="Prędkość skrawania wzdłuż promienia" h={232}
      legend={[["acc", "prędkość na promieniu"], ["s2", "zakresy płytek"]]}
      caption={<>Przykład: n = {N20} obr/min dobrane dla 150 m/min na ⌀20, wiertło przesunięte do ⌀20,4. Wartości przyjęte do rachunku.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <div className="ws-rows"><Suwak id={`${id}-r`} n="Promień" sym="r" min={0} max={10.2} step={0.1} v={r} set={(x) => { setPlay(false); setR(x); }} txt={`${pl(r, 1)} mm`} /></div>
        <div className="ws-wynik" aria-live={play ? "off" : "polite"}>vc = <b>{pl(vNaPromieniu(r, N20), 1)} m/min</b></div>
        <p className="t83-dna">W osi obrotu prędkość wynosi zero. Największa jest na zewnętrznym narożu płytki obwodowej: ok. 150 m/min na ⌀20 i ok. 153 m/min po przesunięciu. Żeby mieć dokładnie 150 m/min na ⌀20,4, potrzeba ok. {Math.round(obrotyDla(150, 20.4))} obr/min.</p>
        <div className="ia-akcje"><Odtworz play={play} set={(v) => { if (v) setT0(t); else setR(r); setPlay(v); }} /><Przywroc /></div>
      </div>}>
      {(c) => <g ref={ref}>
        <line x1={50} x2={342} y1={176} y2={176} className="ax" markerEnd={c.a("dim")} /><line x1={50} x2={50} y1={176} y2={22} className="ax" markerEnd={c.a("dim")} />
        {[0, 50, 100, 150].map((v) => <g key={v}><line x1={46} x2={50} y1={V(v)} y2={V(v)} className="ax" /><T x={42} y={V(v) + 4} anchor="end" cls="t-tick">{v}</T></g>)}
        {[0, 2, 4, 6, 8, 10].map((x) => <T key={x} x={X(x)} y={190} anchor="middle" cls="t-tick">{x}</T>)}
        <path d={`M${X(0)} ${V(0)}L${X(10.2)} ${V(vNaPromieniu(10.2, N20))}`} className="p-acc thick" fill="none" />
        <line x1={X(r)} x2={X(r)} y1={176} y2={V(vNaPromieniu(r, N20))} className="p-cons" /><circle cx={X(r)} cy={V(vNaPromieniu(r, N20))} r={5} className="p-fill-acc" />
        <rect x={X(0)} y={200} width={r1(X(5.6) - X(0))} height={8} className="p-fill-s2" /><T x={X(0)} y={222} cls="t-sm">środkowa</T>
        <rect x={X(4.4)} y={210} width={r1(X(10.2) - X(4.4))} height={8} className="p-fill-s2" /><T x={X(10.2)} y={230} anchor="end" cls="t-sm">obwodowa</T>
        <T x={342} y={170} anchor="end" cls="t-ax">r, mm</T><T x={56} y={30} cls="t-ax">vc, m/min</T>
      </g>}
    </Fig>
  );
});

/* ================= 04.10: kąt nawiertaka a pierwszy styk ================= */
const PHIW = 140, S12 = 12;
const OPIS: Record<string, string> = {
  czubek: "Wiertło zaczyna skrawać w osi. To typowy wybór: nawiertak o nieco większym kącie niż wiertło.",
  tworzaca: "Idealne stożki stykają się na całej wspólnej tworzącej. Rzeczywisty styk zależy od ścina, szlifu i bicia. Równy kąt bywa dopuszczalny.",
  brzeg: "Wgłębienie jest węższe od wiertła, więc główne krawędzie dotykają najpierw jego brzegu, z dala od osi.",
  naroza: "Wgłębienie jest szersze od wiertła, więc najpierw dotykają naroża wiertła, z dala od osi.",
};
export const KatyNawiertaka = zPrzykladem(function KatyNawiertaka() {
  const id = useId(), [n, setN] = useState("142"), [z, setZ] = useState(1), [t0, setT0] = useState(0), [ref, t, play, setPlay] = useClock();
  const phiN = Number(n), d = dNawiercenia(z, phiN), s = styk(phiN, PHIW, d, D85), dk = glebokoscStyku(z, phiN, PHIW, D85);
  const u = play ? ((t - t0) / 4) % 1 : 1, dc = -2.5 + (dk + 2.5) * Math.min(1, u / 0.75), cx = 180, y0 = 104, R = (D85 / 2) * S12, a = (d / 2) * S12;
  const Y = (g: number) => r1(y0 + g * S12), tipY = Y(dc), hW = R / tg(PHIW);
  const mat: [number, number][] = [[16, y0], ...(a > 0 ? [[cx - a, y0], [cx, Y(z)], [cx + a, y0]] as [number, number][] : []), [344, y0], [344, 204], [16, 204]];
  const rc = s.r * S12, yc = Y(dk - s.r / tg(PHIW));
  return (
    <Fig id="dnk" title="Kąt nawiertaka a pierwszy styk wiertła" h={214}
      legend={[["acc", "wiertło 140°"], ["s2", "pierwszy styk"], "stock"]}
      caption={<>Idealne, współosiowe stożki. Wiertło ⌀8,5 o kącie 140°, wgłębienie po nawiertaku o kącie φn.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <Przyciski label="Kąt nawiertaka φn" radio v={n} set={setN} items={[["142", "142° (φn > φw)"], ["140", "140° (φn = φw)"], ["120", "120° (φn < φw)"]]} />
        <div className="ws-rows"><Suwak id={`${id}-z`} n="Głębokość nawiercenia" sym="z" min={0.5} max={4} step={0.1} v={z} set={setZ} txt={`${pl(z, 1)} mm`} /></div>
        <dl className="mht-dl" aria-live="polite"><div><dt>Wgłębienie na powierzchni</dt><dd>⌀{pl(d)}</dd></div><div><dt>Wiertło</dt><dd>⌀8,5</dd></div></dl>
        <p className="t83-dna">{OPIS[s.gdzie]}</p>
        <div className="ia-akcje"><Odtworz play={play} set={(v) => { if (v) setT0(t); setPlay(v); }} /><Przywroc /></div>
      </div>}>
      {(c) => <g ref={ref}>
        <path d={P(mat)} fill={c.hatch} className="p-con" />
        <g transform={`rotate(90 ${cx} ${tipY})`}><Wiertlo x0={cx - 260} xTip={cx} y={tipY} d={2 * R} lc={230} phi={(360 / Math.PI) * Math.atan(R / hW)} /></g>
        <path d={`M${cx - R} ${r1(tipY - hW)}L${cx} ${tipY}L${cx + R} ${r1(tipY - hW)}`} className="p-acc thick" fill="none" />
        <line x1={cx} x2={cx} y1={0} y2={206} className="axis-c" />
        {u >= 0.75 && (s.gdzie === "czubek" ? <circle cx={cx} cy={tipY} r={4.5} className="p-fill-s2" />
          : s.gdzie === "tworzaca" ? <path d={`M${cx - rc} ${yc}L${cx} ${tipY}L${cx + rc} ${yc}`} className="p-s2" strokeWidth={4} fill="none" />
            : [-1, 1].map((k) => <circle key={k} cx={r1(cx + k * rc)} cy={yc} r={4.5} className="p-fill-s2" />))}
        <T x={22} y={y0 - 8} cls="t-sm t-mut">powierzchnia</T><T x={cx + R + 8} y={40} cls="t-sm">φw = 140°</T><T x={cx + 8} y={Y(z) + 30} cls="t-sm">φn = {phiN}°</T>
      </g>}
    </Fig>
  );
});

/* ================= 04.10: faza po wierceniu nawiertakiem 90° ================= */
export const FazaPoWierceniu = zPrzykladem(function FazaPoWierceniu() {
  const id = useId(), [w, setW] = useState(0.5), [t0, setT0] = useState(0), [ref, t, play, setPlay] = useClock();
  const f = faza(D85, w), u = play ? ((t - t0) / 4) % 1 : 1, zc = 2 + (f.z - 2) * Math.min(1, u / 0.75);
  const S = 14, cx = 180, y0 = 70, r = (D85 / 2) * S, a = (f.d / 2) * S, Y = (z: number) => r1(y0 - z * S), Rn = 5 * S;
  const tipY = Y(zc), cr = Math.max(r, Math.min(a, -Math.min(0, zc) * S)); // promień fazy już wykonanej [px]
  return (
    <Fig id="dfz" title="Faza po wierceniu nawiertakiem 90°" h={226}
      legend={[["acc", "krawędź nawiertaka"], ["cons", "otwór ⌀8,5"], "stock"]}
      caption={<>Przekrój. Faza powstaje po wierceniu, osobną operacją. Przy nawiertaku ⌀10 zostaje 0,25 mm promienia ostrza ponad ⌀9,5.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <div className="ws-rows"><Suwak id={`${id}-w`} n="Szerokość fazy" sym="s" min={0.2} max={0.7} step={0.05} v={w} set={setW} txt={`${pl(w, 2)} mm`} /></div>
        <dl className="mht-dl" aria-live="polite"><div><dt>⌀ fazy na powierzchni</dt><dd>{pl(f.d)} mm</dd></div><div><dt>Wierzchołek</dt><dd><b>Z{pl(f.z)}</b></dd></div></dl>
        <p className="t83-dna">Szerokość fazy s mierzy się promieniowo. Wierzchołek teoretyczny schodzi w otwór na głębokość połowy średnicy fazy, bo tan 45° = 1. Sprawdź, czy zakres ostrza obejmuje tę średnicę.</p>
        <div className="ia-akcje"><Odtworz play={play} set={(v) => { if (v) setT0(t); setPlay(v); }} /><Przywroc /></div>
      </div>}>
      {(c) => <g ref={ref}>
        <path d={P([[16, y0], [cx - cr, y0], [cx - r, r1(y0 + cr - r)], [cx - r, 214], [16, 214]])} fill={c.hatch} className="p-con" />
        <path d={P([[344, y0], [cx + cr, y0], [cx + r, r1(y0 + cr - r)], [cx + r, 214], [344, 214]])} fill={c.hatch} className="p-con" />
        <line x1={cx - r} x2={cx - r} y1={y0} y2={214} className="p-cons" /><line x1={cx + r} x2={cx + r} y1={y0} y2={214} className="p-cons" />
        <NawiertakPion x={cx} yTip={tipY} d={2 * Rn} lc={Math.max(Rn * 1.4, tipY + 14)} />
        <path d={`M${cx - Rn} ${r1(tipY - Rn)}L${cx} ${tipY}L${cx + Rn} ${r1(tipY - Rn)}`} className="p-acc thick" fill="none" />
        <line x1={cx} x2={cx} y1={0} y2={220} className="axis-c" />
        {u >= 0.75 && <><Dim c={c} x1={cx + r} y1={y0 + 30} x2={cx + a} y2={y0 + 30} label="s" lside={1} /><T x={cx - a - 4} y={y0 - 6} anchor="end" cls="t-sm t-mono">⌀{pl(f.d)}</T></>}
        <T x={22} y={y0 - 8} cls="t-sm t-mut">Z0</T>
      </g>}
    </Fig>
  );
});
