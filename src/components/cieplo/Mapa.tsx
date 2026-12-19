"use client";
/* „Gdzie jest gorąco” (raport 01–09, 07.L04): względne nagrzanie w przekroju, liczone modelem z lib/cieplo.ts, wspólna skala dla wszystkich przypadków. */
import { useEffect, useRef, useState } from "react";
import { MAX_ODN, ODNIESIENIE, odczyt, poleCiepla, PUNKTY, SIATKA, strefa, type Przypadek } from "@/lib/cieplo";
import { MAT_CIEPLNE, matCieplny } from "@/lib/materialy-cieplne";
import { Przyciski } from "@/components/technologia/interaktywne-obliczenia";
import { PASMA, pasmo } from "./skala";

const { nx, ny, dx, x0, y0 } = SIATKA, K = 180, W = nx * dx * K, H = ny * dx * K;
const X = (x: number) => Math.round((x - x0) * K * 10) / 10, Y = (y: number) => Math.round(H * 10 - (y - y0) * K * 10) / 10;
const GE = 4, KROKOW = 30, PUNKT = { natarcie: "natarcie", krawedz: "krawędź", wior: "wiór", przedmiot: "przedmiot" } as const;
type Pkt = keyof typeof PUNKTY;
const proc = (v: number) => Math.round((100 * v) / MAX_ODN);

export default function Mapa() {
  const cv = useRef<HTMLCanvasElement>(null), pole = useRef<Float64Array | undefined>(undefined);
  const [vc, setVc] = useState("200"), [h, setH] = useState("0.2"), [mat, setMat] = useState("c45"), [ciecz, setCiecz] = useState("sucho"), [strz, setStrz] = useState(true), [pkt, setPkt] = useState<Pkt>("natarcie");
  const [wyn, setWyn] = useState<{ t: Record<Pkt, number>; u: [number, number, number]; gotowe: boolean } | null>(null), [zap, setZap] = useState<{ opis: string; t: Record<Pkt, number> } | null>(null);
  const hh = Number(h), hch = 2.5 * hh, m = matCieplny(mat);
  useEffect(() => {
    const p: Przypadek = { ...ODNIESIENIE, vc: Number(vc), h: Number(h), lam: m.lam, cp: m.cp, ro: m.ro, ciecz: ciecz === "ciecz" };
    const P = poleCiepla(p, pole.current), ctx = cv.current?.getContext("2d"); let i = 0, raf = 0;
    const rysuj = () => {
      pole.current = P.T;
      if (ctx) {
        // puste komórki dostają wartość sąsiada, żeby krawędź mapy nie ciemniała; obraz 4× gęstszy od siatki, między komórkami liniowo
        const V = new Float64Array(nx * ny), im = ctx.createImageData(nx * GE, ny * GE);
        for (let j = 0; j < ny; j++) for (let q = 0; q < nx; q++) {
          let v = P.T[j * nx + q];
          if (!strefa(x0 + (q + 0.5) * dx, y0 + (j + 0.5) * dx, p.h)) for (const [a, b] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) { const qq = q + a, jj = j + b; if (qq >= 0 && jj >= 0 && qq < nx && jj < ny) v = Math.max(v, P.T[jj * nx + qq]); }
          V[j * nx + q] = v;
        }
        for (let a = 0; a < ny * GE; a++) for (let b = 0; b < nx * GE; b++) {
          const x = Math.min(nx - 1, Math.max(0, (b + 0.5) / GE - 0.5)), y = Math.min(ny - 1, Math.max(0, ny - 0.5 - (a + 0.5) / GE)), i0 = Math.min(nx - 2, Math.floor(x)), j0 = Math.min(ny - 2, Math.floor(y)), fx = x - i0, fy = y - j0, o = j0 * nx + i0;
          const c = PASMA[pasmo((100 / MAX_ODN) * ((1 - fy) * ((1 - fx) * V[o] + fx * V[o + 1]) + fy * ((1 - fx) * V[o + nx] + fx * V[o + nx + 1])))].rgb, k = (a * nx * GE + b) * 4;
          im.data[k] = c[0]; im.data[k + 1] = c[1]; im.data[k + 2] = c[2]; im.data[k + 3] = 255;
        }
        ctx.putImageData(im, 0, 0);
      }
      const u = P.udzialy();
      setWyn({ t: Object.fromEntries((Object.keys(PUNKTY) as Pkt[]).map((k) => [k, proc(odczyt(P.T, PUNKTY[k](p.h)))])) as Record<Pkt, number>, u: [u.wior, u.przedmiot, u.ostrze], gotowe: i >= KROKOW });
    };
    const krok = () => { P.licz(45); i++; if (i % 3 === 0 || i === KROKOW) rysuj(); if (i < KROKOW) raf = requestAnimationFrame(krok); };
    raf = requestAnimationFrame(krok);
    return () => cancelAnimationFrame(raf);
  }, [vc, h, m, ciecz]);
  const opis = `${m.nazwa}, vc ${vc} m/min, h ${h.replace(".", ",")} mm, ${ciecz === "ciecz" ? "z cieczą" : "na sucho"}`, u = wyn?.u ?? [0.87, 0.03, 0.1], gr = (x: number) => Math.round((2 + 12 * x) * 10) / 10, P0 = PUNKTY[pkt](hh);
  const strzal = (a: [number, number], b: [number, number], g: number) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]), e = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], s = 5 + g * 0.9, k = [b[0] - e[0] * s * 1.5, b[1] - e[1] * s * 1.5]; return <g className="cm-st"><line x1={a[0]} y1={a[1]} x2={k[0]} y2={k[1]} strokeWidth={g} /><path d={`M${b[0]} ${b[1]}L${k[0] - e[1] * s} ${k[1] + e[0] * s}L${k[0] + e[1] * s} ${k[1] - e[0] * s}Z`} /></g>; };
  const reset = vc === "200" && h === "0.2" && mat === "c45" && ciecz === "sucho";
  return (
    <figure className="n3d t3d si cm" aria-label="Mapa nagrzania w strefie skrawania">
      <p className="si-konw">Względne nagrzanie w przekroju<small>100% to najgorętsze miejsce w przypadku: C45, 200 m/min, 0,2 mm, na sucho</small></p>
      <div className="cm-uklad">
        <div className="cm-pole">
          <canvas ref={cv} width={nx * GE} height={ny * GE} aria-hidden />
          <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={wyn ? `${opis}. Nagrzanie: natarcie ${wyn.t.natarcie}%, krawędź ${wyn.t.krawedz}%, wiór ${wyn.t.wior}%, przedmiot ${wyn.t.przedmiot}%` : "Mapa nagrzania"}>
            <path d={`M-2 -2H${X(-hch)}V${Y(hh)}H-2Z`} className="cm-pow" />
            <path d={`M${X(0)} ${Y(0)}L${W + 2} ${Y(((W + 2) / K + x0) * Math.tan((8 * Math.PI) / 180))}V${Y(0)}Z`} className="cm-pow" />
            <path d={`M-2 ${Y(hh)}H${X(-hch)}V-2M${X(0)} -2V${Y(0)}M${X(0)} ${Y(0)}H${W + 2}M${X(0)} ${Y(0)}L${W + 2} ${Y(((W + 2) / K + x0) * Math.tan((8 * Math.PI) / 180))}`} className="cm-lin" />
            <line x1={X(0)} y1={Y(0)} x2={X(-hch)} y2={Y(hh)} className="cm-sc" />
            {strz && <>{strzal([X(-hch / 2), 92], [X(-hch / 2), 34], gr(u[0]))}{strzal([X(0.5), Y(-0.2)], [X(0.74), Y(-0.2)], gr(u[1]))}{strzal([X(0.4), Y(0.62)], [X(0.66), Y(0.74)], gr(u[2]))}</>}
            <text x={X(-hch) - 8} y={60} textAnchor="end" className="cm-t is-p">wiór</text><text x={X(0.46)} y={30} className="cm-t">ostrze</text><text x={12} y={H - 14} className="cm-t">przedmiot →</text>
            <circle cx={X(P0[0])} cy={Y(P0[1])} r={6} className="cm-pkt" />
          </svg>
        </div>
        <div className="si-panel fig-ws">
          <ol className="cm-skala" aria-label="Legenda: nagrzanie względne">{PASMA.map((p, i) => <li key={i}><i style={{ background: `rgb(${p.rgb.join(",")})` }} />{p.opis}</li>)}</ol>
          <Przyciski radio label="Punkt odczytu" v={pkt} set={(v) => setPkt(v as Pkt)} items={Object.entries(PUNKT)} />
          <p className="cm-wyn" aria-live="polite">{PUNKT[pkt]}: <b>{wyn ? `${wyn.t[pkt]}%` : "…"}</b>{zap && <span>zapamiętane: {zap.t[pkt]}%</span>}</p>
          {zap && <p className="wa-pod">Porównujesz z: {zap.opis}</p>}
          <div className="ia-akcje">
            <button type="button" className="ia-play" disabled={!wyn?.gotowe} onClick={() => wyn && setZap({ opis, t: wyn.t })}>Zapamiętaj do porównania</button>
            <button type="button" className="ia-play" aria-pressed={strz} onClick={() => setStrz(!strz)}>Strzałki</button>
            <button type="button" className="ia-play" disabled={reset} onClick={() => { setVc("200"); setH("0.2"); setMat("c45"); setCiecz("sucho"); }}>Wróć do przykładu</button>
          </div>
        </div>
      </div>
      <div className="fig-ws si-ster">
        <div className="cm-par"><span>prędkość, m/min</span><Przyciski radio label="Prędkość skrawania" v={vc} set={setVc} items={[["100", "100"], ["200", "200"], ["300", "300"]]} /></div>
        <div className="cm-par"><span>grubość warstwy h, mm</span><Przyciski radio label="Grubość warstwy" v={h} set={setH} items={[["0.1", "0,1"], ["0.2", "0,2"], ["0.3", "0,3"]]} /></div>
        <div className="cm-par"><span>chłodzenie</span><Przyciski radio label="Chłodzenie" v={ciecz} set={setCiecz} items={[["sucho", "na sucho"], ["ciecz", "ciecz"]]} /></div>
        <div className="cm-par"><span>właściwości cieplne</span><Przyciski radio label="Właściwości cieplne materiału" v={mat} set={setMat} items={MAT_CIEPLNE.map((x) => [x.id, x.nazwa])} /></div>
      </div>
      <p className="n3d-cap">Model poglądowy, nie pomiar i nie stopnie Celsjusza. Właściwa siła skrawania jest we wszystkich przypadkach taka sama, więc zmiana materiału pokazuje tylko wpływ przewodzenia ciepła. Grubość strzałek: ile ciepła odpływa daną drogą.</p>
    </figure>
  );
}
