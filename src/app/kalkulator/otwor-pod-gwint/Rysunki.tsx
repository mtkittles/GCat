"use client";
/* Rysunki kalkulatora „Wiertło pod gwint”: zwój w przekroju z zakresem otworu oraz głębokość wiercenia i gwintowania. */
import { useId, useState } from "react";
import { Dim, Fig, T } from "@/components/fig";
import { Gwintownik, Wiertlo } from "@/components/fig-narzedzia";
import { Odtworz, Suwak, useClock } from "@/components/sterowanie";
import { type Gwint, glebokosci, type Narzedzie, polozenie, type Zakres } from "@/lib/otwor-gwint";
import { pl } from "../pola";

const r1 = (x: number) => Math.round(x * 10) / 10;
const TG30 = Math.tan(Math.PI / 6), S = 92; // S: jednostek rysunku na skok (promieniowo i wzdłuż osi)
const YG = 34, YD = 199, XOS = 180, XD = 118; // górna i dolna krawędź wycinka, oś otworu, odległość średnicy D od osi
const BR = [-1.5, -0.5, 0.5, 1.5].map((k) => (YG + YD) / 2 + k * S); // środki bruzd gwintu wewnętrznego

/** Brzeg materiału: bruzda sięga średnicy D (dno P/8), boki 60°, wierzchołek zwoju na głębokości `u` (w skokach) od D. */
function brzeg(u: number, s: 1 | -1, falda = false): string {
  const x = (g: number) => r1(XOS + s * (XD - g * S)), pol = (g: number) => (1 / 16 + g * TG30) * S; // pół szerokości bruzdy na głębokości g
  const p: [number, number][] = [];
  BR.forEach((yc, i) => {
    p.push([u, yc - pol(u)], [0, yc - S / 16], [0, yc + S / 16], [u, yc + pol(u)]);
    if (falda && i < 3) { const y = yc + S / 2; p.push([u, y - 5], [u - 0.11, y], [u, y + 5]); }
  });
  return p.map(([g, y]) => `L${x(g)} ${r1(y)}`).join("");
}
const material = (u: number, s: 1 | -1, f = false) => { const xo = XOS + s * 172, xs = r1(XOS + s * (XD - u * S)); return `M${xo} ${YG - 120}L${xs} ${YG - 120}${brzeg(u, s, f)}L${xs} ${YD + 120}L${xo} ${YD + 120}Z`; };
/** Rdzeń po wygniataniu: przykład Waltera M16 × 1,5 (otwór 15,22 → rdzeń 14,37 mm, 15,34 → 14,62 mm) przeliczony na skok. */
const poWygniataniu = (x: number) => Math.max(0.25, 1.087 - 2.08 * (0.52 - x));

export function ZwojFig({ g, n, z, w, setW }: { g: Gwint; n: Narzedzie; z: Zakres; w: number; setW: (v: number) => void }) {
  const id = useId(), roz = z.do_ - z.od, krok = n === "skrawa" ? 0.05 : 0.01, lo = Math.ceil((z.od - roz) / krok) * krok, hi = Math.floor((z.do_ + roz) / krok) * krok;
  const wr = Math.min(hi, Math.max(lo, w)), u = (d: number) => (g.D - d) / 2 / g.P, uw = u(wr), wyg = n === "wygniata", ur = wyg ? poWygniataniu(2 * uw) / 2 : uw;
  const X = (d: number, s: 1 | -1) => r1(XOS + s * (XD - u(d) * S)), xs = (d: number) => r1(30 + ((d - z.od + roz) / (3 * roz)) * 300), poz = polozenie(wr, z);
  const zly = poz < -1e-9 || poz > 1 + 1e-9, cl = `${id.replace(/[^a-zA-Z0-9]/g, "")}-wyc`;
  return (
    <Fig bezOpisow id="kog" title={wyg ? "Otwór pod wygniatak" : "Zwój gwintu i tolerancja 6H"} h={284}
      legend={[["s2", wyg ? "zakres otworu" : "tolerancja 6H"], ["acc", "otwór z Twojego wiertła"], ...(wyg ? [["s3", "materiał wyciśnięty"] as [string, string]] : []), "stock"]}
      caption={wyg ? <>Wygniatak wyciska materiał z bruzd do środka otworu. Kształt zwoju według przykładu Waltera dla M16 × 1,5, z fałdą na wierzchołku.</> : <>Przekrój przez {g.id}. Kształt zwoju w skali, średnica otworu skrócona.</>}
      notes={<div className="wzor-suwaki fig-ws"><div className="ws-rows">
        <Suwak id={`${id}-w`} n="Twoje wiertło" min={Number(lo.toFixed(2))} max={Number(hi.toFixed(2))} step={krok} v={Number(wr.toFixed(2))} set={setW} txt={`⌀${pl(Number(wr.toFixed(2)))} mm`} />
      </div></div>}>
      {(c) => <g>
        <clipPath id={cl}><rect x={8} y={YG} width={344} height={YD - YG} /></clipPath>
        <g clipPath={`url(#${cl})`}>
          {([1, -1] as const).map((s) => <g key={s}>
            <path d={material(ur, s, wyg)} fill={c.hatch} className="p-con" />
            <rect x={Math.min(X(z.od, s), X(z.do_, s))} y={YG} width={r1(Math.abs(X(z.od, s) - X(z.do_, s)))} height={YD - YG} className="p-fill-s2" />
            {wyg && [0, 1, 2].map((i) => { const y = (g0: number, k: 0 | 1) => r1(BR[i + k] + (k ? -1 : 1) * (1 / 16 + g0 * TG30) * S), x = X(wr, s), xr = r1(XOS + s * (XD - ur * S)); return <path key={i} d={`M${x} ${y(uw, 0)}L${xr} ${y(ur, 0)}L${xr} ${y(ur, 1)}L${x} ${y(uw, 1)}Z`} className="p-fill-s3" />; })}
            <line x1={X(wr, s)} x2={X(wr, s)} y1={YG} y2={YD} className={zly ? "p-bad" : "p-acc"} strokeWidth={2} />
          </g>)}
        </g>
        <line x1={XOS} x2={XOS} y1={YG - 6} y2={YD + 6} className="axis-c" />
        <Dim c={c} x1={X(wr, -1)} y1={YG - 8} x2={X(wr, 1)} y2={YG - 8} label={`⌀${pl(Number(wr.toFixed(2)))}`} lside={-1} />
        <Dim c={c} x1={XOS - XD} y1={YD + 12} x2={XOS + XD} y2={YD + 12} label={g.id} lside={1} />
        <line x1={30} x2={330} y1={250} y2={250} className="ax" />
        <rect x={xs(z.od)} y={242} width={r1(xs(z.do_) - xs(z.od))} height={16} className="p-fill-s2" />
        <T x={xs(z.od)} y={274} anchor="middle" cls="t-tick">{pl(z.od)}</T><T x={xs(z.do_)} y={274} anchor="middle" cls="t-tick">{pl(z.do_)}</T>
        <T x={30} y={238} cls="t-sm t-mut">za mały</T><T x={330} y={238} anchor="end" cls="t-sm t-mut">za duży</T>
        <path d={`M${xs(wr)} 250l-6 -11h12z`} className={zly ? "p-fill-bad" : "p-fill-acc"} /><line x1={xs(wr)} x2={xs(wr)} y1={239} y2={260} className={zly ? "p-bad" : "p-acc"} strokeWidth={2} />
      </g>}
    </Fig>
  );
}

export function GlebokoscFig({ g, w, phi, nz, h, luz, przelot, wyg }: { g: Gwint; w: number; phi: number; nz: number; h: number; luz: number; przelot: boolean; wyg: boolean }) {
  const [ref, t, play, setPlay] = useClock(), [t0, setT0] = useState(0), q = glebokosci({ h, przelot, P: g.P, w, phi, nz, luz });
  const R = Math.max(2, 0.18 * h), dno = Math.min(q.zW, q.zG), sz = 196 / (R - dno), sx = Math.max(sz, 34 / g.D), Y0 = 40 + R * sz, CX = 170;
  const Y = (z: number) => r1(Y0 - z * sz), X = (r: number) => r1(CX + r * sx), rw = w / 2, rD = g.D / 2;
  const u = play ? ((t - t0) / 7) % 1 : 1, faza = (a: number, b: number) => Math.min(1, Math.max(0, (u - a) / (b - a)));
  // wiertło: 0–0,38 w dół, do 0,46 w górę; gwintownik: 0,52–0,84 w dół, do 1 w górę (obroty lewe)
  const wDol = faza(0, 0.38), gDol = faza(0.52, 0.84), zw = R + (q.zW - R) * wDol, zg = R + (q.zG - R) * gDol, wWid = play && u < 0.46, gWid = play && u >= 0.5;
  const zwNarz = u < 0.38 ? zw : q.zW + (R + 6 - q.zW) * faza(0.38, 0.46), zgNarz = u < 0.84 ? zg : q.zG + (R - q.zG) * faza(0.84, 1);
  const spod = przelot ? -h : dno - Math.max(3, 0.12 * h), pel = Math.max(q.zW + q.stozek, zw + q.stozek), wierzch = Math.max(q.zW, zw), otw = wierzch < 0;
  const gwDo = Math.max(przelot ? -h : -h - nz * g.P, -Infinity), zgK = Math.max(gwDo, Math.min(0, zg)), zwoje = Math.max(0, Math.floor(-zgK / g.P)), pelny = Math.min(0, zg + nz * g.P);
  const zab = (s: 1 | -1) => { let d = `M${X(s * rw)} ${Y(0)}`; for (let i = 0; i < Math.min(zwoje, 90); i++) { const z = -i * g.P, r = z - g.P >= Math.max(pelny, -h) - 1e-6 ? rD : rw + (rD - rw) * Math.max(0, 1 - (Math.max(pelny, -h) - z + g.P) / (nz * g.P + g.P)); d += `L${X(s * r)} ${Y(z - g.P / 2)}L${X(s * rw)} ${Y(z - g.P)}`; } return d; };
  const blisko = Math.abs(Y(q.zW) - Y(q.zG)) < 15, wNizej = q.zW < q.zG, f = (z: number) => pl(Number(z.toFixed(2))).replace("-", "−"), px = Math.max(g.P * sz, 3);
  return (
    <Fig bezOpisow id="kgd" title="Jak głęboko wiercić i gwintować" h={270}
      legend={[["acc", "koniec wiertła"], ["s2", "koniec gwintownika"], "stock"]}
      caption={<>Z0 leży na górnej powierzchni. {sx > sz * 1.01 ? "Szerokość narysowano większą niż głębokość. " : ""}{przelot ? "Pod ścianką musi być wolne miejsce na oba narzędzia." : `Pełny gwint kończy się na Z−${pl(h)}, niżej zostaje nakrój i luz na wióry.`}</>}
      notes={<div className="wzor-suwaki fig-ws"><div className="ia-akcje"><Odtworz play={play} set={(v) => { if (v) setT0(t); setPlay(v); }} /></div></div>}>
      {(c) => <g ref={ref}>
        <path d={`M20 ${Y(0)}H296V${Y(spod)}H20Z`} fill={c.hatch} className="p-con" />
        {otw && <path d={`M${X(-rw)} ${Y(0)}V${Y(Math.max(pel, spod))}${przelot && pel < spod ? "" : `L${CX} ${Y(Math.max(wierzch, spod))}`}L${X(rw)} ${Y(Math.max(pel, spod))}V${Y(0)}Z`} style={{ fill: "var(--paper)" }} stroke="var(--ink)" strokeWidth={1.2} />}
        {zwoje > 0 && <>{([1, -1] as const).map((s) => <path key={s} d={`${zab(s)}Z`} style={{ fill: "var(--paper)" }} stroke="var(--ink)" strokeWidth={1.1} />)}</>}
        <line x1={CX} x2={CX} y1={Y(R) - 8} y2={Y(Math.min(spod, dno)) + 4} className="axis-c" />
        {wWid && <g transform={`translate(${CX} 0) rotate(90)`}><Wiertlo id="kgd-w" x0={12} xTip={Y(zwNarz)} y={0} d={r1(w * sx)} dCh={r1(w * sx)} lc={Math.max(8, Y(zwNarz) - 24 - q.stozek * sz)} phi={(360 / Math.PI) * Math.atan((rw * sx) / (q.stozek * sz))} /></g>}
        {gWid && <Gwintownik id="kgd-g" x={CX} yTip={Y(zgNarz)} d={g.D * sx} p={px} gw={Math.max(px * 3, Math.min(Y(zgNarz) - 24, 9 * px))} nakroj={nz * g.P * sz} l={Y(zgNarz) - 14} rowki={wyg ? "brak" : "proste"} />}
        <T x={26} y={Y(0) - 5} cls="t-sm t-mono">Z0</T>
        <line x1={X(-rD) - 4} x2={300} y1={Y(q.zW)} y2={Y(q.zW)} className="p-acc" strokeDasharray="4 3" /><line x1={X(-rD) - 4} x2={300} y1={Y(q.zG)} y2={Y(q.zG)} className="p-s2" strokeDasharray="4 3" />
        <T x={304} y={Y(q.zW) + (blisko ? (wNizej ? 11 : -4) : 4)} cls="t-sm t-mono t-b">Z{f(q.zW)}</T><T x={304} y={Y(q.zG) + (blisko ? (wNizej ? -4 : 11) : 4)} cls="t-sm t-mono t-b">Z{f(q.zG)}</T>
        <Dim c={c} x1={62} y1={Y(0)} x2={62} y2={Y(-h)} label={pl(h)} lside={-1} />
        {przelot ? null : <line x1={56} x2={X(-rD)} y1={Y(-h)} y2={Y(-h)} className="p-ext" />}
      </g>}
    </Fig>
  );
}
