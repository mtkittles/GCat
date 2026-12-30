import { Code, Fig, mapper, Pt, Step, T } from "@/components/fig";
import { Walek } from "@/components/fig-narzedzia";

/* Rysunki modułu T1 — struktura programu tokarskiego. */

/* Mapa z osobną skalą w Z i w promieniu — przy przejściach po 2 mm promieniowo
   rysunek w jednej skali byłby płaski. Podpis rysunku mówi o powiększeniu. */
interface A { X: (z: number) => number; Y: (r: number) => number }
function amap(z0: number, z1: number, r0: number, r1: number, box: [number, number, number, number]): A {
  const [bx, by, bw, bh] = box;
  return { X: (z) => bx + ((z - z0) / (z1 - z0)) * bw, Y: (r) => by + bh - ((r - r0) / (r1 - r0)) * bh };
}

/* pręt ⌀40 (górna połowa, od r = rb), czop ⌀36 do Z−55 zaznaczony jako zebrany materiał */
function Bar({ m, zl = -66, rb = 14 }: { m: A; zl?: number; rb?: number }) {
  return (
    <g>
      <Walek m={m} pts={[[0, 18], [-55, 18], [-55, 20], [zl, 20]]} polowa od={rb} urwany />
      <rect x={m.X(-55)} y={m.Y(20)} width={m.X(0) - m.X(-55)} height={m.Y(18) - m.Y(20)} className="allow" />
    </g>
  );
}

const COL: Record<string, string> = { N: "var(--muted)", G: "var(--cm-g)", X: "var(--ink)", Z: "var(--ink)", F: "var(--cm-fs)" };

/* ================= T1.1: blok tokarski ================= */
export function LatheBlock() {
  const words = [["N30", "numer", "adres N"], ["G01", "funkcja G", "ruch roboczy"], ["X30.", "średnica", "adres X"], ["Z-20.", "położenie", "adres Z"], ["F0.2", "posuw", "mm/obr"]];
  const cw = 9.3, pad = 12, gap = 6, y = 58, h = 30;
  const widths = words.map(([w]) => w.length * cw + pad);
  const total = widths.reduce((a, b) => a + b, 0) + gap * (words.length - 1);
  let x0 = (360 - total) / 2;
  const box = words.map(([w, a, b], i) => { const r = { w, a, b, x: x0, width: widths[i], cx: x0 + widths[i] / 2 }; x0 += widths[i] + gap; return r; });
  return (
    <Fig id="t11bl" code="N G X Z F" title="Pięć słów jednego bloku" h={172}
      caption={<>Adres X podaje średnicę, a F posuw. Przy aktywnym G99 jest to posuw na jeden obrót wrzeciona.</>}>
      {() => (
        <g>
          {box.map((b, i) => (
            <g key={b.w}>
              <rect x={b.x} y={y - h / 2} width={b.width} height={h} rx={6} className="panel-bg" />
              <text x={b.cx} y={y + 5.5} textAnchor="middle" style={{ fontFamily: "var(--font-mono)", fontSize: 15, fontWeight: 700, fill: COL[b.w[0]] }}>{b.w}</text>
              <line x1={b.cx} y1={y + h / 2 + 3} x2={b.cx} y2={(i % 2 ? 140 : 108) - 12} className="p-cons" />
              <T x={b.cx} y={i % 2 ? 140 : 108} anchor="middle" cls="t-b">{b.a}</T>
              <T x={b.cx} y={(i % 2 ? 140 : 108) + 13} anchor="middle" cls="t-mut t-sm">{b.b}</T>
            </g>
          ))}
        </g>
      )}
    </Fig>
  );
}


/* ================= T1.1: przykład — linie 1–5 ================= */
export function LatheModalRun() {
  const m = amap(-70, 14, 13, 25, [10, 8, 340, 196]);
  return (
    <Fig id="t11rn" code="modal" title="Ruchy z linii 1–5, widok z boku" h={214} legend={["rap", "cut", "allow", "walek"]}
      znak="bez skali" znakOpis="Skala promieniowa jest powiększona, aby było widać odstęp noża od powierzchni pręta."
      notes={<><Code k="rap">1  G00 X44. Z2.</Code><Code k="cut">2  G01 X36. F0.2</Code><Code k="cut">3  Z-55.</Code><Code k="cut">4  X42.</Code><Code k="rap">5  G00 Z2.</Code></>}
      caption={<>Linie 3 i 4 nie zawierają kodu ruchu, więc działa w nich G01 z linii 2. Linia 5 włącza ruch szybki.</>}>
      {(c) => (
        <g>
          <Bar m={m} />
          <line x1={m.X(12)} y1={m.Y(24.5)} x2={m.X(2) + 3} y2={m.Y(22) - 1} className="p-rap thick" markerEnd={c.a("rap")} />
          <Step x={m.X(10)} y={m.Y(22.4)} n={1} />
          <line x1={m.X(2)} y1={m.Y(22)} x2={m.X(2)} y2={m.Y(18) - 3} className="p-cut thick" markerEnd={c.a("cut")} />
          <Step x={m.X(6.5)} y={m.Y(19.5)} n={2} />
          <line x1={m.X(2)} y1={m.Y(18)} x2={m.X(-55) + 3} y2={m.Y(18)} className="p-cut thick" markerEnd={c.a("cut")} />
          <Step x={m.X(-26)} y={m.Y(16.6)} n={3} />
          <line x1={m.X(-55)} y1={m.Y(18)} x2={m.X(-55)} y2={m.Y(21) + 3} className="p-cut thick" markerEnd={c.a("cut")} />
          <Step x={m.X(-59.5)} y={m.Y(19.5)} n={4} />
          <line x1={m.X(-55)} y1={m.Y(21)} x2={m.X(2) - 3} y2={m.Y(21)} className="p-rap thick" markerEnd={c.a("rap")} />
          <Step x={m.X(-26)} y={m.Y(22.4)} n={5} />
          <Pt x={m.X(2)} y={m.Y(22)} label="X44 Z2" pos="nw" cls="t-mono t-sm" />
          <Pt x={m.X(-55)} y={m.Y(18)} label="X36 Z−55" pos="sw" cls="t-mono t-sm" />
          <Pt x={m.X(2)} y={m.Y(21)} label="X42 Z2" pos="e" cls="t-mono t-sm" />
          <T x={m.X(-30)} y={m.Y(15) + 4} anchor="middle" cls="t-mut t-sm">pręt ⌀40</T>
        </g>
      )}
    </Fig>
  );
}

/* ================= T1.2: X/Z i U/W ================= */
export function LatheAbsInc() {
  const R: [number, number, number, number] = [-48, 8, -4, 26];
  const m = mapper(R, [10, 6, 340, 196]);
  const path: [number, number][] = [[2, 20], [2, 15], [-20, 15], [-20, 18], [-40, 18]];
  const inc = ["U−10.", "W−22.", "U6.", "W−20."];
  const abs = ["X30.", "Z−20.", "X36.", "Z−40."];
  return (
    <Fig id="t12uw" code="X U" title="Ten sam tor zapisany dwoma sposobami" h={220} legend={["cut", ["acc", "przyrosty U i W"], "walek"]}
      notes={<><Code k="con">X30. → Z-20. → X36. → Z-40.</Code><Code k="acc">U-10. → W-22. → U6. → W-20.</Code></>}
      caption={<>Współrzędne X i Z odnoszą się do punktu W, a przyrosty U i W do bieżącego położenia. Przyrost U−10 zmniejsza średnicę o 10 mm.</>}>
      {(c) => (
        <g>
          <Walek m={m} pts={[[0, 20], [-48, 20]]} polowa urwany />
          <line x1={m.X(-48)} y1={m.Y(0)} x2={m.X(8)} y2={m.Y(0)} className="axis-c" />
          {path.slice(1).map(([z, r], i) => {
            const [z0, r0] = path[i];
            const horiz = r === r0;
            return (
              <g key={i}>
                <line x1={m.X(z0)} y1={m.Y(r0)} x2={m.X(z)} y2={m.Y(r)} className="p-cut thick" markerEnd={c.a("cut")} />
                <T x={horiz ? (m.X(z0) + m.X(z)) / 2 : m.X(z) + 5} y={horiz ? m.Y(r) + 15 : (m.Y(r0) + m.Y(r)) / 2 + 4} anchor={horiz ? "middle" : "start"} cls="t-acc t-b t-mono">{inc[i]}</T>
                <T x={horiz ? (m.X(z0) + m.X(z)) / 2 : m.X(z) - 6} y={horiz ? (i === 3 ? m.Y(r) + 29 : m.Y(r) - 8) : (m.Y(r0) + m.Y(r)) / 2 + 4} anchor={horiz ? "middle" : "end"} cls="t-mono">{abs[i]}</T>
              </g>
            );
          })}
          <Pt x={m.X(2)} y={m.Y(20)} label="X40 Z2" pos="n" cls="t-mono t-b" />
          <Pt x={m.X(0)} y={m.Y(0)} label="W" pos="se" cls="t-acc t-b" />
        </g>
      )}
    </Fig>
  );
}


/* ================= T1.2: przykład — przejście przyrostowo ================= */
export function LatheIncRun() {
  const m = amap(-70, 14, 13, 25, [10, 8, 340, 196]);
  return (
    <Fig id="t12rn" code="U W" title="Przejście na ⌀36 zapisane adresami U i W" h={214} legend={["rap", "cut", ["acc", "przyrosty z programu"], "allow", "walek"]}
      znak="bez skali" znakOpis="Skala promieniowa jest powiększona, aby było widać odstęp noża od powierzchni pręta."
      notes={<><Code k="acc">1 U-8. · 2 W-57. · 3 U6. · 4 G00 W57.</Code><Code k="con">absolutnie: X36. · Z-55. · X42. · Z2.</Code></>}
      caption={<>Przy każdym ruchu zapisano przyrost, a przy kropkach położenie noża. Powrót odbywa się 1 mm nad powierzchnią pręta.</>}>
      {(c) => (
        <g>
          <Bar m={m} />
          <line x1={m.X(2)} y1={m.Y(22)} x2={m.X(2)} y2={m.Y(18) - 3} className="p-cut thick" markerEnd={c.a("cut")} />
          <Step x={m.X(6)} y={m.Y(20.6)} n={1} />
          <T x={m.X(8.2)} y={m.Y(20.6) + 4} cls="t-mono t-acc t-b t-sm">U−8.</T>
          <line x1={m.X(2)} y1={m.Y(18)} x2={m.X(-55) + 3} y2={m.Y(18)} className="p-cut thick" markerEnd={c.a("cut")} />
          <Step x={m.X(-30)} y={m.Y(16.6)} n={2} />
          <T x={m.X(-27.5)} y={m.Y(16.6) + 4} cls="t-mono t-acc t-b t-sm">W−57.</T>
          <line x1={m.X(-55)} y1={m.Y(18)} x2={m.X(-55)} y2={m.Y(21) + 3} className="p-cut thick" markerEnd={c.a("cut")} />
          <Step x={m.X(-51)} y={m.Y(19)} n={3} />
          <T x={m.X(-48.5)} y={m.Y(19) + 4} cls="t-mono t-acc t-b t-sm">U6.</T>
          <line x1={m.X(-55)} y1={m.Y(21)} x2={m.X(2) - 3} y2={m.Y(21)} className="p-rap thick" markerEnd={c.a("rap")} />
          <Step x={m.X(-30)} y={m.Y(22.4)} n={4} />
          <T x={m.X(-27.5)} y={m.Y(22.4) + 4} cls="t-mono t-acc t-b t-sm">G00 W57.</T>
          <Pt x={m.X(2)} y={m.Y(22)} label="X44 Z2" pos="n" cls="t-mono t-sm" />
          <Pt x={m.X(2)} y={m.Y(18)} label="X36 Z2" pos="e" cls="t-mono t-sm" />
          <Pt x={m.X(-55)} y={m.Y(18)} label="X36 Z−55" pos="sw" cls="t-mono t-sm" />
          <Pt x={m.X(-55)} y={m.Y(21)} label="X42 Z−55" pos="n" cls="t-mono t-sm" />
          <T x={m.X(-30)} y={m.Y(15) + 4} anchor="middle" cls="t-mut t-sm">pręt ⌀40</T>
        </g>
      )}
    </Fig>
  );
}

/* ================= T1.3: szkielet programu tokarskiego ================= */
export function LatheSkeleton() {
  const secs: { t: string; d: string; lines: string[]; col: string }[] = [
    { t: "Nagłówek", d: "numer, nazwa, punkt W", lines: ["O2001 (WALEK)", "(W: OS OBROTU, CZOLO)"], col: "var(--muted)" },
    { t: "Blok startowy", d: "tryby, jednostki", lines: ["G18 G21 G40 G80 G99"], col: "var(--accent)" },
    { t: "Punkt zerowy", d: "układ przedmiotu", lines: ["G54"], col: "var(--accent)" },
    { t: "Nóż i wrzeciono", d: "omawia moduł T2", lines: ["T0101", "G50 S3000", "G96 S200 M03", "M08"], col: "var(--cm-t)" },
    { t: "Obróbka", d: "dojazd i skrawanie", lines: ["G00 X44. Z2.", "…"], col: "var(--green)" },
    { t: "Zakończenie", d: "odjazd: X, potem Z", lines: ["M09, potem M05", "G28 U0.", "G28 W0.", "M30"], col: "var(--cm-m)" },
  ];
  let y = 10;
  const boxes = secs.map((s) => { const h = 22 + s.lines.length * 15; const b = { ...s, y, h }; y += h + 6; return b; });
  return (
    <Fig id="t13sk" code="O…M30" title="Układ programu tokarskiego" h={y + 4}
      caption={<>Kolejność sekcji jest podobna jak na frezarce. Inne są płaszczyzna G18, posuw na obrót, wywołanie noża i odjazd.</>}>
      {() => (
        <g>
          {boxes.map((b) => (
            <g key={b.t}>
              <rect x={10} y={b.y} width={340} height={b.h} rx={8} className="panel-bg" />
              <rect x={10} y={b.y} width={4} height={b.h} rx={2} style={{ fill: b.col }} />
              <T x={24} y={b.y + 18} cls="t-b">{b.t}</T>
              <T x={24} y={b.y + 32} cls="t-mut t-sm">{b.d}</T>
              {b.lines.map((l, i) => <T key={i} x={186} y={b.y + 18 + i * 15} cls="t-mono">{l}</T>)}
            </g>
          ))}
        </g>
      )}
    </Fig>
  );
}


/* ================= T1.3: przykład — koniec programu ================= */
export function LatheExit() {
  const m = amap(-70, 44, 13, 33, [10, 8, 340, 216]);
  return (
    <Fig id="t13ex" code="G28" title="Odjazd: najpierw oś X, potem oś Z" h={234} legend={["rap", ["allow", "usunięty naddatek"], "walek"]}
      znak="bez skali" znakOpis="Skala promieniowa jest powiększona, a położenie punktu referencyjnego umowne."
      notes={<><Code k="con">M09 i M05 przed odjazdem</Code><Code k="rap">3  G28 U0. → G28 W0.</Code><Code k="con">4  M30</Code></>}
      caption={<>Nóż zaczyna odjazd w położeniu X42 Z2, czyli przed czołem i ponad prętem.</>}
      marks={[<>odjazd do punktu referencyjnego: oś X, potem oś Z</>, <>koniec programu</>]} marksFrom={3}>
      {(c) => (
        <g>
          <Bar m={m} />
          <line x1={m.X(2)} y1={m.Y(21)} x2={m.X(2)} y2={m.Y(30) - 3} className="p-rap thick" markerEnd={c.a("rap")} />
          <T x={m.X(3.5)} y={m.Y(25.5) + 4} cls="t-mono t-rap t-b t-sm">U0.</T>
          <line x1={m.X(2)} y1={m.Y(30)} x2={m.X(32) - 3} y2={m.Y(30)} className="p-rap thick" markerEnd={c.a("rap")} />
          <T x={m.X(17)} y={m.Y(30) + 15} anchor="middle" cls="t-mono t-rap t-b t-sm">W0.</T>
          <Step x={m.X(-8)} y={m.Y(30)} n={3} />
          <Pt x={m.X(2)} y={m.Y(21)} label="X42 Z2" pos="e" cls="t-mono t-sm" />
          <Pt x={m.X(32)} y={m.Y(30)} />
          <T x={m.X(32)} y={m.Y(30) - 13} anchor="end" cls="t-mut t-sm">punkt referencyjny</T>
          <Step x={m.X(32)} y={m.Y(25.5)} n={4} />
          <T x={m.X(27)} y={m.Y(25.5) + 4} anchor="end" cls="t-mono t-sm">M30</T>
          <T x={m.X(-30)} y={m.Y(15.5) + 4} anchor="middle" cls="t-mut t-sm">wałek po przejściu ⌀36</T>
        </g>
      )}
    </Fig>
  );
}

export const t1Figs = {
  "t11-block": () => <LatheBlock />,
  "t11-run": () => <LatheModalRun />,
  "t12-uw": () => <LatheAbsInc />,
  "t12-run": () => <LatheIncRun />,
  "t13-skeleton": () => <LatheSkeleton />,
  "t13-exit": () => <LatheExit />,
};
