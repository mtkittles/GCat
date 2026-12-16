import type { ReactNode } from "react";
import { Fig, T } from "@/components/fig";
import Docieranie3D from "@/components/chropowatosc/Docieranie3D";
import Filtr from "@/components/chropowatosc/Filtr";
import Igla3D from "@/components/chropowatosc/Igla3D";
import Krzywa from "@/components/chropowatosc/Krzywa";
import Parametry from "@/components/chropowatosc/Parametry";
import Rdzen from "@/components/chropowatosc/Rdzen";
import Umowa from "@/components/chropowatosc/Umowa";
import { DX, NAZWY, parametry, profil, rozklad, type RodzajPow } from "@/lib/chropowatosc";

/* Rysunki działu Chropowatość powierzchni (2026-12-16). Profile i liczby z lib/chropowatosc.ts. */
const r1 = (v: number) => Math.round(v * 10) / 10, pl = (v: number, d = 1) => v.toFixed(d).replace("-", "−").replace(".", ",");

/** Droga igły: dobieg, pięć odcinków, wybieg. */
function Lengths() {
  const X0 = 22, K = 63, dob = 0.5 * K, a = X0 + dob, e = a + 5 * 49, y = 92;
  const fala = Array.from({ length: 221 }, (_, i) => { const x = X0 + (i * (e + dob - X0)) / 220; return `${i ? "L" : "M"}${r1(x)} ${r1(y - 7 * Math.sin(i * 0.9) - 4 * Math.sin(i * 2.3 + 1) - 5 * Math.sin(i * 0.05))}`; }).join("");
  return (
    <Fig id="cod" title="Odcinki na drodze igły" h={188}
      marks={[<>Dobieg i wybieg: igła rozpędza się i zwalnia, filtr potrzebuje punktów z zapasem.</>, <>Odcinek elementarny lr, w ISO 21920 odcinek lsc. Zwykle równy λc.</>, <>Odcinek pomiarowy: ln, w ISO 21920 le. Domyślnie pięć odcinków.</>]}
      caption={<>Schemat drogi igły; długości dobiegu i wybiegu zależą od przyrządu.</>}>
      {(c) => (
        <g>
          <rect x={a} y={58} width={e - a} height={62} className="p-fill-acc" />
          <path d={fala} className="chr-profil" />
          {Array.from({ length: 6 }, (_, i) => <line key={i} x1={a + i * 49} y1={54} x2={a + i * 49} y2={i === 0 || i === 5 ? 156 : 124} className="p-ext" />)}
          {Array.from({ length: 5 }, (_, i) => <T key={i} x={a + i * 49 + 24.5} y={50} anchor="middle" cls="t-sm">{i + 1}</T>)}
          <path d={`M${a} 132H${a + 49}`} className="p-dim" markerStart={c.a("dim")} markerEnd={c.a("dim")} /><T x={a + 58} y={136} cls="t-sm">lr = λc</T>
          <path d={`M${a} 152H${e}`} className="p-dim" markerStart={c.a("dim")} markerEnd={c.a("dim")} /><T x={(a + e) / 2} y={148} anchor="middle" cls="t-sm">ln = 5 · lr</T>
          <path d={`M${X0} 172H${e + dob}`} className="p-dim" markerStart={c.a("dim")} markerEnd={c.a("dim")} /><T x={(a + e) / 2} y={184} anchor="middle" cls="t-sm">cała droga igły</T>
          <line x1={X0} y1={100} x2={X0} y2={176} className="p-ext" /><line x1={e + dob} y1={100} x2={e + dob} y2={176} className="p-ext" />
          {[[X0 + dob / 2, 70, 1], [a + 73, 70, 2], [e - 12, 144, 3]].map(([x, yy, n]) => <g key={n}><circle cx={x} cy={yy} r={8} className="step" /><text x={x} y={yy + 4} textAnchor="middle" className="step-n">{n}</text></g>)}
        </g>
      )}
    </Fig>
  );
}

/** Cztery powierzchnie o tym samym Ra. */
function SameRa() {
  const R: RodzajPow[] = ["toczona", "szlifowana", "gladzona", "szczyty"], H = 76;
  return (
    <Fig id="csr" title="To samo Ra 0,80 µm, cztery różne powierzchnie" h={50 + 4 * H}
      caption={<>Profile przykładowe policzone tak, żeby Ra było równe; Rz i Rsk z tych samych danych. Po prawej rozkład wysokości.</>}>
      {() => (
        <g>{R.map((r, k) => {
          const z = profil(r), p = parametry(z, DX), y0 = 84 + k * H, h = rozklad(z, -6, 6, 24), hm = Math.max(...h), n = z.length - 1;
          const d: string[] = []; for (let i = 0; i <= n; i += 4) { let j = i; for (let q = i; q < Math.min(i + 4, n + 1); q++) if (Math.abs(z[q]) > Math.abs(z[j])) j = q; d.push(`${d.length ? "L" : "M"}${r1(16 + (210 * j) / n)} ${r1(y0 - z[j] * 4.2)}`); }
          return (
            <g key={r}>
              <line x1={16} y1={y0} x2={226} y2={y0} className="axis-c" /><path d={d.join("")} className="chr-profil" /><T x={16} y={y0 - 36} cls="t-sm t-b">{NAZWY[r]}</T>
              {h.map((v, i) => <rect key={i} x={236} y={r1(y0 - (-6 + (i + 1) * 0.5) * 4.2)} width={r1((v / hm) * 34)} height={1.7} className="chr-his" />)}
              <T x={282} y={y0 - 6} cls="t-mono">Rz {pl(p.Rz)}</T><T x={282} y={y0 + 10} cls="t-mono">Rsk {pl(p.Rsk)}</T>
            </g>
          );
        })}</g>
      )}
    </Fig>
  );
}

/** Wcisk: pomiar po szczytach i stan po wtłoczeniu. */
function PressFit() {
  const z = profil("szlifowana"), n = 90, A = 4.6, g = 4.5, kol = [0, 178];
  const lin = (od: number, x0: number, y0: number, kier: 1 | -1, sc: number) => Array.from({ length: n + 1 }, (_, i) => `${i ? "L" : "M"}${r1(x0 + (150 * i) / n)} ${r1(y0 + kier * Math.min(sc, z[od + i * 9] * A))}`).join("");
  return (
    <Fig id="cwc" title="Wcisk zmierzony i skuteczny" h={212}
      marks={[<>Przyrząd mierzy po szczytach obu części.</>, <>Przy wtłaczaniu szczyty się wygładzają, więc wcisk maleje o ΔW.</>]}
      caption={<>Schemat; wysokość nierówności mocno powiększona.</>}>
      {(c) => (
        <g>{kol.map((x, k) => {
          const x0 = 16 + x, sc = k ? g : 99, yP = k ? 112 - g : 92, yW = k ? 112 + g : 132;
          return (
            <g key={k}>
              <T x={x0} y={50} cls="t-sm t-b">{k ? "po wtłoczeniu" : "przed montażem"}</T>
              {[`${lin(0, x0, yP, 1, sc)}V62H${x0}Z`, `${lin(820, x0, yW, -1, sc)}V172H${x0}Z`].map((d) => <g key={d}><path d={d} className="chr-mat" /><path d={d} className="chr-profil" /></g>)}
              <T x={x0 + 8} y={76} cls="t-sm">piasta</T><T x={x0 + 8} y={165} cls="t-sm">wał</T>
              {k === 1 && <line x1={x0} y1={112} x2={x0 + 150} y2={112} className="p-acc" />}
              <circle cx={x0 + 136} cy={74} r={8} className="step" /><text x={x0 + 136} y={78} textAnchor="middle" className="step-n">{k + 1}</text>
            </g>
          );
        })}
          <path d="M172 194H188" className="p-dim" markerEnd={c.a("dim")} /><T x={164} y={198} anchor="end" cls="t-sm">wcisk zmierzony W</T><T x={194} y={198} cls="t-sm">wcisk skuteczny W − ΔW</T>
        </g>
      )}
    </Fig>
  );
}

export const chropFigs: Record<string, () => ReactNode> = {
  "tech-chrop-igla": () => <Igla3D />,
  "tech-chrop-filtr": () => <Filtr />,
  "tech-chrop-odcinki": () => <Lengths />,
  "tech-chrop-parametry": () => <Parametry />,
  "tech-chrop-to-samo-ra": () => <SameRa />,
  "tech-chrop-krzywa": () => <Krzywa />,
  "tech-chrop-rdzen": () => <Rdzen />,
  "tech-chrop-umowa": () => <Umowa />,
  "tech-chrop-docieranie": () => <Docieranie3D />,
  "tech-chrop-wcisk": () => <PressFit />,
};
