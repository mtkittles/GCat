"use client";

import { useState } from "react";
import { Fig, T } from "@/components/fig";
import { bueGeo, Chip, chipGeo, dp, Noz, nozGeo } from "./fig-skrawanie";
import { Odtworz, useClock } from "./interaktywne-obliczenia";

/*
  Mapa twardość–ciągliwość materiałów narzędziowych (paczka Materiały, 2026-12-15).
  Oś pionowa: zakres twardości HV grupy (Mitsubishi Materials, skala logarytmiczna).
  Oś pozioma: kolejność ciągliwości — porządek jakościowy, nie wartości liczbowe.
  Dane w opisach: Zaleski i Matuszak (rozdz. 3.3), Mitsubishi, Sandvik, NTK, BIG DAISHOWA.
*/

type Mat = {
  k: string; n: string; s: string; hv: [number, number]; x: number;
  tw: string; temp: string; do: string; nie: string;
};

const MATS: Mat[] = [
  { k: "pcd", s: "PCD", n: "diament polikrystaliczny (PCD)", hv: [8000, 12000], x: 0.08,
    tw: "8000–12 000 HV", temp: "diament: do ok. 700 °C",
    do: "aluminium i inne metale nieżelazne, tworzywa wzmacniane włóknem",
    nie: "stal, żeliwo, stopy niklu — węgiel diamentu reaguje z żelazem" },
  { k: "cbn", s: "CBN", n: "polikrystaliczny regularny azotek boru (PCBN)", hv: [2000, 5000], x: 0.22,
    tw: "2000–5000 HV", temp: "twardość zachowuje powyżej 1000 °C",
    do: "stal hartowana (do ok. 68 HRC), żeliwo, spieki",
    nie: "zgrubnej obróbki miękkiej stali; CBN stosuje się zwykle wykańczająco" },
  { k: "cer", s: "CER", n: "ceramika", hv: [1000, 4000], x: 0.36,
    tw: "1000–4000 HV (tlenkowa 1650–2400 HV)", temp: "pracuje do ok. 1200 °C",
    do: "żeliwo, stopy żaroodporne, materiały hartowane",
    nie: "uderzeń i niestabilnego mocowania — materiał kruchy" },
  { k: "cmt", s: "CMT", n: "cermetal", hv: [500, 3000], x: 0.52,
    tw: "500–3000 HV", temp: "przewodzi ciepło ok. 4 razy słabiej niż węglik",
    do: "obróbka wykańczająca: duża prędkość, mały przekrój warstwy",
    nie: "obróbki zgrubnej z dużym przekrojem warstwy" },
  { k: "wc", s: "WC", n: "węglik spiekany", hv: [500, 3000], x: 0.68,
    tw: "500–3000 HV (gatunki WC-Co 1290–1700 HV30)", temp: "pracuje do ok. 900 °C",
    do: "płytki (80–90% to węglik powlekany), frezy i wiertła monolityczne",
    nie: "uderzeń przy małej zawartości kobaltu — gatunek twardy jest kruchy" },
  { k: "hss", s: "HSS", n: "stal szybkotnąca (HSS)", hv: [200, 1200], x: 0.88,
    tw: "200–1200 HV (62–66 HRC po hartowaniu)", temp: "pracuje do ok. 550–600 °C",
    do: "tanie narzędzia monolityczne, gdy liczy się ciągliwość",
    nie: "materiałów hartowanych" },
];

const X0 = 52, X1 = 344, Y0 = 214, Y1 = 46;
const LO = Math.log10(150), HI = Math.log10(14000);
const Y = (hv: number) => Y0 - ((Math.log10(hv) - LO) / (HI - LO)) * (Y0 - Y1);
const X = (t: number) => X0 + t * (X1 - X0);

export function HardnessToughnessMap() {
  const [sel, setSel] = useState("wc");
  const m = MATS.find((q) => q.k === sel) ?? MATS[0];
  return (
    <Fig id="mht" title="Twardość i ciągliwość: dotknij materiału" h={246}
      legend={[["acc", "wybrany materiał"], ["allow", "zakres twardości grupy"]]}
      caption={<>Twardość według tabeli Mitsubishi Materials w skali logarytmicznej. Skróty: WC węglik spiekany, CMT cermetal, CER ceramika. Pełna nazwa w karcie pod wykresem.</>}
      notes={<div className="mht-panel">
        <div className="mht-chips" role="group" aria-label="Materiał ostrza">
          {MATS.map((q) => <button key={q.k} type="button" aria-pressed={q.k === sel} aria-label={q.n} onClick={() => setSel(q.k)}>{q.s}</button>)}
        </div>
        <p className="t83-dna"><b>{m.n}</b></p>
        <dl className="mht-dl" aria-live="polite">
          <div><dt>Twardość</dt><dd>{m.tw}</dd></div>
          <div><dt>Ciepło</dt><dd>{m.temp}</dd></div>
          <div><dt>Do czego</dt><dd>{m.do}</dd></div>
          <div><dt>Unikaj</dt><dd>{m.nie}</dd></div>
        </dl>
      </div>}>
      {(c) => (
        <g>
          <line x1={X0} y1={Y0} x2={X1} y2={Y0} className="ax" markerEnd={c.a("dim")} />
          <line x1={X0} y1={Y0} x2={X0} y2={Y1 - 6} className="ax" markerEnd={c.a("dim")} />
          {[200, 500, 1000, 2000, 5000, 10000].map((v) => (
            <g key={v}>
              <line x1={X0} y1={Y(v)} x2={X1 - 8} y2={Y(v)} className="gr-min" />
              <T x={X0 - 5} y={Y(v) + 4} anchor="end" cls="t-tick">{v >= 1000 ? `${v / 1000}k` : v}</T>
            </g>
          ))}
          <T x={X0 + 6} y={Y1 - 6} cls="t-ax">HV</T>
          <T x={X1} y={Y0 + 18} anchor="end" cls="t-ax">kolejność umowna: większa ciągliwość →</T>
          {MATS.map((q) => {
            const on = q.k === sel, x = X(q.x), ya = Y(q.hv[1]), yb = Y(q.hv[0]);
            const w = 40;
            return (
              /* klik na wykresie to skrót dla myszy i dotyku; klawiatura i czytnik ekranu używają przycisków pod wykresem */
              <g key={q.k} className="mht-blob" onClick={() => setSel(q.k)}>
                <rect x={x - w / 2} y={ya} width={w} height={yb - ya} rx={w / 2 - 2} className={on ? "mht-on" : "allow"} />
                <T x={x} y={(ya + yb) / 2 + 4} anchor="middle" cls={on ? "t-sm t-b t-acc" : "t-sm t-b"}>{q.s}</T>
              </g>
            );
          })}
        </g>
      )}
    </Fig>
  );
}

/* ================= materiał obrabiany a wiór: animacja toczenia ================= */
const r1m = (x: number) => Math.round(x * 10) / 10;
type MatK = "p" | "m" | "k" | "n" | "s";
const OBR: Record<MatK, { n: string; wior: string; cieplo?: string; uwaga: string; kv: string; sweep: number; r0: number; breakAt: number | null; bue?: boolean; layer?: boolean; heat?: boolean; frag?: boolean }> = {
  p: { n: "stal niestopowa", wior: "ciągły; łamie go łamacz wióra, stal poniżej 0,25% C łamie się słabo", uwaga: "dobór łamacza do operacji, krater i narost na ostrzu", kv: "C45 = 1 (stal automatowa 1,2–1,5)", sweep: 300, r0: 40, breakAt: 0.85 },
  m: { n: "stal austenityczna", wior: "ciągły, długi; materiał umacnia się pod ostrzem", uwaga: "czy krawędź jest ostra i tnie pod warstwą umocnioną", kv: "0,4–0,6", sweep: 330, r0: 42, breakAt: null, layer: true },
  k: { n: "żeliwo szare", wior: "łamliwy, odrywany; grafit łamie wiór", uwaga: "zużycie ścierne; pierwsze przejście po twardszym naskórku odlewu", kv: "0,9–1,0", sweep: 50, r0: 22, breakAt: 0.3, frag: true },
  n: { n: "aluminium", wior: "ciągły; miękki materiał może tworzyć narost na ostrzu", uwaga: "ostrość krawędzi i ślady narostu", kv: "duraluminium 4,0–6,0", sweep: 320, r0: 42, breakAt: null, bue: true },
  s: { n: "stop tytanu", wior: "może mieć budowę segmentową", cieplo: "niewielka przewodność cieplna stopu sprzyja wzrostowi temperatury w pobliżu krawędzi skrawającej", uwaga: "doprowadzenie chłodziwa i stan ostrza", kv: "0,15–0,4", sweep: 260, r0: 38, breakAt: 0.9, heat: true },
};

export function MaterialChips() {
  const [k, setK] = useState<MatK>("p");
  const m = OBR[k];
  const [ref, t, play, setPlay] = useClock(true);
  const per = m.frag ? 0.9 : 2.6, ph = (t % per) / per;          // faza jednego cyklu wióra
  const g = nozGeo(206, 142, 0.95, -6, 0);
  const h = m.frag ? 10 : 12;
  const bue = m.bue ? bueGeo(g.tip, g.d, g.n, 24) : null;
  const grow = m.breakAt ? Math.min(1, ph / m.breakAt) : ph;
  const ch = chipGeo({ tip: g.tip, d: g.d, n: g.n, h: h + (bue ? bue.edge[1] - g.tip[1] : 0), phi: 22, root: bue?.edge, lc: m.frag ? 10 : 26, r0: m.r0, sweep: Math.max(8, m.sweep * grow) });
  const broke = m.breakAt !== null && ph > m.breakAt;
  const fall = broke ? (ph - (m.breakAt ?? 0)) / (1 - (m.breakAt ?? 0)) : 0;
  const y1 = bue ? bue.edge[1] : g.tip[1];
  const S = ch.S;
  const shift = (t * 40) % 24;                                       // znaczniki na detalu: ruch względny
  return (
    <Fig id="mwi" title="Materiał a wiór: wybierz materiał" h={246}
      legend={[["acc", "wiór"], ["bue", "narost"], ["cieplo", "strefa cieplna"], ["cons", "warstwa umocniona"], "stock"]}
      caption={<>Postać wióra według Mitsubishi Materials, Sandvik Coromant oraz Zaleskiego i Matuszaka; przykład poglądowy, kształt wióra zależy też od warunków skrawania.</>}
      notes={<div className="mht-panel fig-ws">
        <div className="mht-chips" role="group" aria-label="Materiał obrabiany">
          {(Object.keys(OBR) as MatK[]).map((q) => <button key={q} type="button" aria-pressed={q === k} onClick={() => setK(q)}>{OBR[q].n}</button>)}
        </div>
        <div className="ia-akcje"><Odtworz play={play} set={setPlay} /></div>
        <dl className="mht-dl" aria-live="polite">
          <div><dt>Wiór</dt><dd>{m.wior}</dd></div>
          {m.cieplo && <div><dt>Ciepło</dt><dd>{m.cieplo}</dd></div>}
          <div><dt>Co sprawdzić</dt><dd>{m.uwaga}</dd></div>
          <div><dt>Wskaźnik kv</dt><dd>{m.kv}</dd></div>
        </dl>
      </div>}>
      {(c) => (
        <g ref={ref}>
          <path d={dp([[8, S[1]], S, bue ? bue.edge : g.tip, [352, y1], [352, 196], [8, 196]])} fill={c.hatch} className="p-con" />
          {[0, 1, 2, 3, 4, 5, 6].map((i) => { const x = 20 + i * 24 + shift; return x < S[0] - 6 ? <line key={i} x1={x} y1={S[1] + 4} x2={x} y2={S[1] + 10} className="gr-min" /> : null; })}
          {m.layer && <rect x={g.tip[0] + 2} y={y1} width={350 - g.tip[0]} height={5} className="p-fill-acc" />}
          {m.layer && <line x1={g.tip[0] + 2} y1={y1 + 5} x2={350} y2={y1 + 5} className="p-cons" />}
          {!broke && <Chip g={ch} />}
          {broke && <g transform={`translate(${-30 * fall} ${70 * fall * fall}) rotate(${-40 * fall} ${S[0]} ${S[1]})`} opacity={1 - fall * 0.6}><Chip g={ch} /></g>}
          {m.frag && [0, 1, 2].map((i) => { const q = (ph + i / 3) % 1; const x = S[0] - 6 - q * 70, y = S[1] - 10 - 40 * q + 120 * q * q; return <path key={i} d={dp([[x, y], [x + 6, y - 4], [x + 10, y + 2], [x + 4, y + 6]])} className="chip" />; })}
          <Noz g={g} />
          {bue && <path d={dp(bue.poly)} className="bue" />}
          {m.heat && <circle cx={g.tip[0]} cy={g.tip[1] - 4} r={r1m(16 + 3 * Math.sin(t * 4))} className="p-fill-rap" opacity={0.85} />}
          <line x1={20} y1={212} x2={80} y2={212} className="p-con" markerStart={c.a("dim")} />
          <T x={88} y={216} cls="t-sm t-mut">ruch narzędzia względem detalu</T>
          <T x={20} y={48} cls="t-sm t-b">{m.n}</T>
          {bue && <><line x1={g.tip[0] - 12} y1={y1 - 4} x2={g.tip[0] - 34} y2={y1 + 24} className="p-ext" /><T x={g.tip[0] - 38} y={y1 + 34} anchor="end" cls="t-sm t-b">narost</T></>}
          {m.heat && <><line x1={g.tip[0] - 6} y1={g.tip[1] + 12} x2={g.tip[0] - 28} y2={g.tip[1] + 28} className="p-ext" /><T x={g.tip[0] - 32} y={g.tip[1] + 36} anchor="end" cls="t-sm t-b">strefa cieplna</T></>}
        </g>
      )}
    </Fig>
  );
}
