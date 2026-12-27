import type { ReactNode } from "react";
import { Dim, Fig, T } from "@/components/fig";
import { DwaPunkty, OdchylkiCwiczenie, PasowaniePara } from "@/components/figs-lazy";
import { granice, IT, odchylki, przedzial, PRZEDZIALY, rozbij } from "@/lib/pasowania";

/* Rysunki artykułu Tolerancje i pasowania ISO 286 (audyt, paczka 6b, 2026-12-27). Liczby z lib/pasowania.ts, nazwy z PN-EN ISO 286-1:2011. */
const r1 = (v: number) => Math.round(v * 10) / 10;
const pl = (v: number, d = 0) => v.toFixed(d).replace(".", ",").replace("-", "−");
const zn = (v: number) => (v > 0 ? "+" : "") + pl(v);
const N40 = PRZEDZIALY.findIndex((g) => 40 <= g);

/* ================= odchyłki i wymiary graniczne ================= */
function Przedzialy() {
  const y0 = 122, k = 2.6, o = odchylki(40, rozbij("H7")!), w = odchylki(40, rozbij("g6")!), go = granice(40, o), gw = granice(40, w), Y = (v: number) => r1(y0 - v * k);
  const slup = (x: number, g: number, d: number, cls: string, t: string) => <g><rect x={x} y={Y(g)} width={56} height={r1((g - d) * k)} className={cls} /><T x={x + 28} y={r1((Y(g) + Y(d)) / 2 + 4)} anchor="middle" cls="t-b">{t}</T></g>;
  return (
    <Fig id="ppl" title="Przedziały tolerancji ⌀40 H7 i ⌀40 g6" h={210}
      legend={[["s2", "otwór"], ["s3", "wałek"], "dim"]}
      caption={<>Odchyłki w µm liczy się od wymiaru nominalnego. Po prawej i po lewej wymiary graniczne w milimetrach.</>}>
      {(c) => (
        <g>
          <line x1={92} x2={270} y1={y0} y2={y0} className="p-con" /><T x={276} y={y0 + 4} cls="t-sm t-b">nominalny 40</T>
          {slup(104, o.g, o.d, "p-fill-s2", "H7")}{slup(196, w.g, w.d, "p-fill-s3", "g6")}
          <T x={98} y={Y(o.g) + 4} anchor="end" cls="t-sm t-mono">{pl(go.max, 3)}</T><T x={86} y={y0 + 4} anchor="end" cls="t-sm t-mono">{pl(go.min, 3)}</T>
          <T x={132} y={Y(o.g) - 7} anchor="middle" cls="t-sm">ES {zn(o.g)}</T><T x={132} y={y0 + 16} anchor="middle" cls="t-sm">EI 0</T>
          <T x={258} y={Y(w.g) + 5} cls="t-sm t-mono">{pl(gw.max, 3)}</T><T x={258} y={Y(w.d) + 4} cls="t-sm t-mono">{pl(gw.min, 3)}</T>
          <T x={224} y={Y(w.g) - 7} anchor="middle" cls="t-sm">es {zn(w.g)}</T><T x={224} y={Y(w.d) + 15} anchor="middle" cls="t-sm">ei {zn(w.d)}</T>
          <Dim c={c} x1={176} y1={y0} x2={176} y2={Y(o.g)} label="IT7" cls="t-mono" lside={1} />
        </g>
      )}
    </Fig>
  );
}

/* ================= litery wałków w skali ================= */
const LITERY = ["c", "d", "e", "f", "g", "h", "js", "k", "m", "n", "p", "r", "s", "u"];
function LiteryWalka() {
  const y0 = 90, k = 0.72, sz = 18, krok = 23;
  return (
    <Fig id="pas-lit" title="Litera przesuwa przedział: wałek ⌀40, IT6" h={208}
      legend={[["s3", "przedział wałka"], ["acc", "odchyłka podstawowa"]]}
      caption={<>Odchyłki z tablic w µm, w skali. Każdy słupek ma tę samą wysokość 16 µm.</>}>
      {() => (
        <g>
          <line x1={36} x2={356} y1={y0} y2={y0} className="p-con" /><T x={31} y={y0 + 4} anchor="end" cls="t-sm t-mono">0</T>
          {[50, -50, -100].map((v) => <g key={v}><line x1={34} x2={38} y1={r1(y0 - v * k)} y2={r1(y0 - v * k)} className="p-ext" /><T x={31} y={r1(y0 - v * k + 4)} anchor="end" cls="t-sm t-mono">{zn(v)}</T></g>)}
          {LITERY.map((l, i) => {
            const o = odchylki(40, { co: "walek", lit: l, kl: 6 }), x = 38 + i * krok, yg = r1(y0 - o.g * k), yd = r1(y0 - o.d * k);
            return <g key={l}><rect x={x} y={yg} width={sz} height={r1(yd - yg)} className="p-fill-s3" />{o.podst !== "js" && <line x1={x} x2={x + sz} y1={o.podst === "g" ? yg : yd} y2={o.podst === "g" ? yg : yd} className="p-acc thick" />}
              <T x={x + sz / 2} y={o.g <= 0 ? r1(yd + 13) : r1(yg - 6)} anchor="middle" cls="t-b">{l}</T></g>;
          })}
        </g>
      )}
    </Fig>
  );
}

/* ================= klasy IT ================= */
function KlasyIT() {
  const k = 1.45, [a, b] = przedzial(40);
  return (
    <Fig id="pit" title="Liczba rozciąga przedział: IT5–IT11 dla ⌀40" h={214}
      legend={[["s2", "tolerancja normalna"]]}
      caption={<>Przedział wymiarów {a}–{b} mm. Od IT6 co pięć klas tolerancja rośnie dziesięć razy: IT6 to {IT[6][N40]} µm, IT11 to {IT[11][N40]} µm.</>}>
      {() => (
        <g>
          {[5, 6, 7, 8, 9, 10, 11].map((n, i) => { const v = IT[n][N40]; return (
            <g key={n}><T x={56} y={30 + i * 27} anchor="end" cls="t-b">IT{n}</T><rect x={66} y={16 + i * 27} width={r1(v * k)} height={18} className="p-fill-s2" /><T x={r1(74 + v * k)} y={30 + i * 27} cls="t-sm t-mono">{v} µm</T></g>
          ); })}
        </g>
      )}
    </Fig>
  );
}

export const pasowaniaFigs: Record<string, () => ReactNode> = {
  "tech-pole-tolerancji": () => <Przedzialy />, "tech-litery-walka": () => <LiteryWalka />, "tech-klasy-it": () => <KlasyIT />,
  "tech-pasowanie-para": () => <PasowaniePara />, "tech-dwa-punkty": () => <DwaPunkty />, "tech-odchylki-cwiczenie": () => <OdchylkiCwiczenie />,
};
