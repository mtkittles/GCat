"use client";
/*
  Krzywa materiałowa z profilu (2026-12-16): poziome cięcie schodzi po profilu albo przesuwa się je palcem, a punkt po prawej
  rysuje krzywą. Uchwyt to tylko pas przy linii, reszta rysunku przewija stronę. Rachunki: lib/chropowatosc.ts.
*/
import { useId, useMemo, useRef, useState, type PointerEvent } from "react";
import { Fig, T } from "@/components/fig";
import { krzywa, NAZWY, profil, rmr, type RodzajPow } from "@/lib/chropowatosc";
import { Odtworz, Przyciski, Przywroc, Suwak, useClock, zPrzykladem } from "@/components/sterowanie";
import { chwyt } from "@/lib/ui/chwyt";
import { rysujProfil } from "./rysuj";

const r1 = (v: number) => Math.round(v * 10) / 10, pl = (v: number, d = 1) => v.toFixed(d).replace(".", ",");
const X0 = 14, W = 200, KX = 236, KW = 108, YG = 46, YD = 190;
export default zPrzykladem(function Krzywa() {
  const id = useId(), [pow, setPow] = useState<RodzajPow>("gladzona"), [reka, setReka] = useState<number | null>(null), [ref, t, play, setPlay] = useClock(true, 2.9), ciagnie = useRef(false);
  const o = useMemo(() => {
    const z = profil(pow), K = krzywa(z), hi = K[0], lo = K[K.length - 1], KY = (YD - YG) / (hi - lo), Y = (v: number) => r1(YG + (hi - v) * KY);
    return { z, K, hi, lo, KY, Y, H: hi - lo, d: rysujProfil(z, X0, W, Y) };
  }, [pow]);
  const { z, K, hi, H, KY, Y } = o, n = z.length - 1, f = t % 9, c = reka ?? Math.min(1, Math.max(0, (f - 0.4) / 6.5)) * H, lim = Math.min(H, c), y = Y(hi - lim), p = rmr(z, hi - lim);
  const ciecia = useMemo(() => { const s: string[] = []; let a = -1; for (let i = 0; i <= n + 1; i++) { const w = i <= n && z[i] >= hi - lim; if (w && a < 0) a = i; if (!w && a >= 0) { s.push(`M${r1(X0 + (W * a) / n)} ${y}H${r1(X0 + (W * Math.max(a + 1, i - 1)) / n)}`); a = -1; } } return s.join(""); }, [z, n, hi, lim, y]);
  const kr = useMemo(() => Array.from({ length: 101 }, (_, i) => `${i ? "L" : "M"}${r1(KX + (KW * i) / 100)} ${Y(K[Math.round((i / 100) * n)])}`), [K, n, Y]);
  const rusz = (e: PointerEvent<SVGElement>) => {
    const svg = ref.current?.ownerSVGElement, m = svg?.getScreenCTM(); if (!svg || !m) return;
    setReka(Math.round(Math.max(0, Math.min(H, (new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse()).y - YG) / KY)) * 10) / 10); setPlay(false);
  };
  return (
    <Fig id="ckm" title="Od profilu do krzywej materiałowej" h={216}
      legend={[["con", "profil i krzywa"], ["acc", "cięcie: materiał na tym poziomie"]]}
      caption={<>Przeciągnij linię cięcia w górę lub w dół. Profile przykładowe o Ra 0,80 µm, wysokości powiększone.</>}
      notes={<div className="mht-panel fig-ws">
        <Przyciski label="Powierzchnia" v={pow} set={(x) => setPow(x as RodzajPow)} items={(Object.keys(NAZWY) as RodzajPow[]).map((k) => [k, NAZWY[k]])} />
        <div className="ws-rows"><Suwak id={`${id}c`} n="Głębokość cięcia" sym="c" min={0} max={r1(H)} step={0.1} v={r1(lim)} set={(v) => { setReka(v); setPlay(false); }} txt={`${pl(lim)} µm`} /></div>
        <div className="ia-akcje"><Odtworz play={play && reka === null} set={(v) => { setReka(v ? null : lim); setPlay(v); }} /><Przywroc /></div>
        <dl className="chr-par" aria-live={play && reka === null ? "off" : "polite"}><div><dt>od szczytu</dt><dd>{pl(lim)} µm</dd></div><div className="is-on"><dt>materiał</dt><dd>{Math.round(p * 100)}%</dd></div><div><dt>pustka</dt><dd>{100 - Math.round(p * 100)}%</dd></div></dl>
      </div>}>
      {(u) => (
        <g ref={ref}>
          <path d={`${o.d}L${X0 + W} ${YD + 6}H${X0}Z`} className="chr-mat" />
          <path d={o.d} className="chr-profil" />
          <path d={`M${KX} ${YG - 4}V${YD + 6}H${KX + KW}`} className="chr-os" />
          {[0, 50, 100].map((q) => <T key={q} x={KX + (KW * q) / 100} y={YD + 18} anchor={q === 100 ? "end" : "middle"} cls="t-sm">{q}%</T>)}
          <path d={kr.join("")} className="chr-krz is-tlo" /><path d={`${kr.slice(0, Math.round(p * 100) + 1).join("")}L${r1(KX + KW * p)} ${y}`} className="chr-krz" />
          <line x1={X0} y1={y} x2={KX + KW} y2={y} className="p-cons" /><path d={ciecia} className="chr-ciecie" />
          <line x1={r1(KX + KW * p)} y1={y} x2={r1(KX + KW * p)} y2={YD + 6} className="p-cons" /><circle cx={r1(KX + KW * p)} cy={y} r={4.5} className="pt-acc" />
          <path d={`M${X0 + W + 10} ${YG}V${y}`} className="p-dim" markerEnd={lim > 0.5 ? u.a("dim") : undefined} />
          <rect x={X0} y={y - 22} width={KX + KW - X0} height={44} fill="transparent" ref={chwyt} className="chr-chwyt"
            onPointerDown={(e) => { ciagnie.current = true; e.currentTarget.setPointerCapture(e.pointerId); rusz(e); }} onPointerMove={(e) => { if (ciagnie.current) rusz(e); }} onPointerUp={() => { ciagnie.current = false; }} onPointerCancel={() => { ciagnie.current = false; }} />
        </g>
      )}
    </Fig>
  );
});
