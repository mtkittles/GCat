import { Code, Dim, Fig, mapper, Pt, Step, T } from "@/components/fig";
import { Gwintownik, NawiertakPion, Wiertlo } from "@/components/fig-narzedzia";
import { GlebokoscGwintu } from "@/components/figs-lazy";

/* Rysunki modułu F5: cykle wiercenia. Styl i kolory z fig.tsx. */

const Num = ({ x, y, n }: { x: number; y: number; n: number }) => (
  <g><circle cx={x} cy={y} r={8} className="step" /><text x={x} y={y + 3.8} textAnchor="middle" className="step-n">{n}</text></g>
);

/* ================= F5.1: przebieg cyklu ================= */
export function CycleSteps() {
  const R: [number, number, number, number] = [-6, 78, -16, 56];
  const m = mapper(R, [10, 6, 340, 232]);
  const hx = 40;
  return (
    <Fig id="f51cy" code="G81" title="Cykl wiercenia w czterech ruchach" h={254} legend={["rap", "cut", "stock"]}
      notes={<Code k="cut">G81 X40. Y… Z-10. R2. F120</Code>}
      caption={<>Wszystkie cztery ruchy opisuje jeden blok programu.</>}
      marks={[<>ruch szybki nad otwór</>, <>ruch szybki do płaszczyzny R</>, <>posuw do dna Z</>, <>ruch szybki do góry</>]}>
      {(c) => (
        <g>
          <rect x={m.X(18)} y={m.Y(0)} width={60 * m.u} height={16 * m.u} fill={c.hatch} className="p-con" />
          <rect x={m.X(hx - 2.5)} y={m.Y(0)} width={5 * m.u} height={10 * m.u} className="panel-bg" />
          <line x1={m.X(-6)} y1={m.Y(50)} x2={m.X(78)} y2={m.Y(50)} className="p-cons" />
          <line x1={m.X(-6)} y1={m.Y(2)} x2={m.X(78)} y2={m.Y(2)} className="p-cons" />
          <T x={m.X(76)} y={m.Y(50) - 5} anchor="end" cls="t-mut">poziom początkowy</T>
          <T x={m.X(76)} y={m.Y(2) - 5} anchor="end" cls="t-acc t-b">R2</T>
          <T x={m.X(hx) + 10} y={m.Y(-10) + 4} cls="t-cut t-b t-mono">Z−10</T>
          <line x1={m.X(0)} y1={m.Y(50)} x2={m.X(hx) - 3} y2={m.Y(50)} className="p-rap thick" markerEnd={c.a("rap")} />
          <line x1={m.X(hx) - 4} y1={m.Y(50)} x2={m.X(hx) - 4} y2={m.Y(2) - 3} className="p-rap thick" markerEnd={c.a("rap")} />
          <line x1={m.X(hx)} y1={m.Y(2)} x2={m.X(hx)} y2={m.Y(-10) - 3} className="p-cut thick" markerEnd={c.a("cut")} />
          <line x1={m.X(hx) + 4} y1={m.Y(-10)} x2={m.X(hx) + 4} y2={m.Y(50) + 3} className="p-rap" markerEnd={c.a("rap")} />
          <Num x={m.X(20)} y={m.Y(50) - 13} n={1} />
          <Num x={m.X(hx) - 16} y={m.Y(26)} n={2} />
          <Num x={m.X(hx) - 14} y={m.Y(-5)} n={3} />
          <Num x={m.X(hx) + 18} y={m.Y(26)} n={4} />
          <Pt x={m.X(0)} y={m.Y(50)} />
        </g>
      )}
    </Fig>
  );
}

/* ================= F5.1: głębokość nawiercenia ================= */
export function SpotDepth() {
  const R: [number, number, number, number] = [-13, 13, -7, 15];
  const m = mapper(R, [14, 6, 332, 206]);
  const P = (x: number, z: number) => `${m.X(x)},${m.Y(z)}`;
  return (
    <Fig id="f51sp" code="90°" title="Nawiertak 90°: głębokość a średnica fazki" h={230} legend={["dim", "stock"]}
      notes={<><Code k="acc">fazka ⌀6 → Z−3</Code><Code k="acc">fazka ⌀8 → Z−4</Code></>}
      caption={<>Ściana stożka jest nachylona pod kątem 45°, dlatego głębokość jest równa połowie średnicy fazki.</>}>
      {(c) => (
        <g>
          <polygon points={`${P(-13, 0)} ${P(-3, 0)} ${P(0, -3)} ${P(3, 0)} ${P(13, 0)} ${P(13, -7)} ${P(-13, -7)}`} fill={c.hatch} className="p-con" />
          <NawiertakPion x={m.X(0)} yTip={m.Y(3)} d={10 * m.u} lc={12 * m.u} />
          <Dim x1={m.X(-3)} y1={m.Y(0)} x2={m.X(3)} y2={m.Y(0)} off={-m.u * 1.4} label="⌀6" c={c} cls="t-acc t-b t-mono" />
          <Dim x1={m.X(8)} y1={m.Y(0)} x2={m.X(8)} y2={m.Y(-3)} off={0} label="3" c={c} lside={1} cls="t-acc t-b t-mono" />
          <line x1={m.X(0)} y1={m.Y(-3)} x2={m.X(8)} y2={m.Y(-3)} className="p-cons" />
          <T x={m.X(-7)} y={m.Y(11)} anchor="end" cls="t-mut">nawiertak ⌀10</T>
        </g>
      )}
    </Fig>
  );
}

const rr = (m: ReturnType<typeof mapper>, x0: number, y0: number, x1: number, y1: number, r: number) => {
  const R = r * m.u;
  return `M ${m.X(x0)} ${m.Y(y0 + r)} L ${m.X(x0)} ${m.Y(y1 - r)} A ${R} ${R} 0 0 1 ${m.X(x0 + r)} ${m.Y(y1)} L ${m.X(x1 - r)} ${m.Y(y1)} A ${R} ${R} 0 0 1 ${m.X(x1)} ${m.Y(y1 - r)} L ${m.X(x1)} ${m.Y(y0 + r)} A ${R} ${R} 0 0 1 ${m.X(x1 - r)} ${m.Y(y0)} L ${m.X(x0 + r)} ${m.Y(y0)} A ${R} ${R} 0 0 1 ${m.X(x0)} ${m.Y(y0 + r)} Z`;
};

/* ================= F5.1: otwory płytki ================= */
export function PlateHoles() {
  const R: [number, number, number, number] = [-6, 86, -10, 58];
  const m = mapper(R, [10, 6, 340, 220]);
  const H = [[10, 10], [70, 10], [70, 40], [10, 40]] as const;
  return (
    <Fig id="f51ho" code="4 × M6" title="Cztery otwory w środkach naroży R10" h={242} legend={["rap", "plyta"]}
      notes={<><Code k="con">X10 Y10 → X70 → Y40 → X10</Code></>}
      caption={<>Przy tej kolejności każdy następny otwór różni się od poprzedniego tylko jedną współrzędną.</>}>
      {(c) => (
        <g>
          <path d={rr(m, 0, 0, 80, 50, 10)} className="p-con plyta" />
          {H.map(([x, y], i) => {
            const q = H[(i + 1) % 4];
            return (
              <g key={i}>
                {i < 3 && <line x1={m.X(x) + (q[0] - x) * 0.12 * m.u} y1={m.Y(y) - (q[1] - y) * 0.2 * m.u} x2={m.X(q[0]) - (q[0] - x) * 0.12 * m.u} y2={m.Y(q[1]) + (q[1] - y) * 0.2 * m.u} className="p-rap" markerEnd={c.a("rap")} />}
                <circle cx={m.X(x)} cy={m.Y(y)} r={3 * m.u} className="p-cons" />
                <circle cx={m.X(x)} cy={m.Y(y)} r={2.5 * m.u} className="hole-top" />
                <T x={m.X(x) + (x < 40 ? -4 : -10)} y={m.Y(y) + (y < 25 ? -20 : 28)} anchor={x < 40 ? "start" : "end"} cls="t-mono t-b">{`${i + 1}  X${x} Y${y}`}</T>
              </g>
            );
          })}
          <Pt x={m.X(0)} y={m.Y(0)} label="W" pos="sw" cls="t-b" />
        </g>
      )}
    </Fig>
  );
}

/* ================= F5.2: G83 krok po kroku ================= */
/* Pięć przekrojów tego samego otworu — po jednym na każde zagłębienie.
   Zagłębienia liczone od płaszczyzny R (jak w parserze GCat i opisie G83 Haas):
   R2, Z−18, Q4 → dna Z−2, −6, −10, −14, −18. Odstęp ponownego najazdu (1 mm) jest
   przykładowy, w sterowaniu ustawia go parametr. Tory w osi otworu rozsunięte w bok
   tylko po to, żeby ruch w dół i w górę nie nakładały się na siebie. */
const PK = { zR: 2, depth: 18, q: 4, gap: 1 };
const peckBottoms = () => {
  const out: number[] = [];
  for (let d = PK.zR; d > -PK.depth + 1e-9;) { d = Math.max(-PK.depth, d - PK.q); out.push(d); }
  return out;
};

export function PeckCompare() {
  const bottoms = peckBottoms();
  const top = 40, k = 10.5;                      // y dla Z=+2 … skala px/mm
  const Y = (z: number) => top + (PK.zR - z) * k;
  const x0 = 70, col = 57, hw = 7;               // pierwsza kolumna, odstęp kolumn, pół szerokości otworu
  const zBot = -PK.depth - 2;
  const fmtZ = (z: number) => (z < 0 ? `−${Math.abs(z)}` : `${z}`);
  return (
    <Fig id="f52pk" code="G83" title="Pięć zagłębień w cyklu G83" h={300} legend={["cut", "rap", "stock"]}
      notes={<Code k="acc">G83 X… Y… Z-18. R2. Q4. F90</Code>}
      caption={<>Każda kolumna pokazuje ten sam otwór po kolejnym zagłębieniu. Po każdym z nich wiertło wyjeżdża ruchem szybkim do płaszczyzny R.</>}
      znak="uproszczony" znakOpis="Ruch w dół i do góry odbywa się w osi otworu. Na rysunku oba tory rozsunięto, a odstęp 1 mm nad poprzednim dnem jest przykładowy.">
      {(c) => (
        <g>
          {/* oś głębokości */}
          {[PK.zR, 0, ...bottoms].map((z) => (
            <g key={z}>
              <line x1={x0 - 22} y1={Y(z)} x2={x0 + col * 4 + 26} y2={Y(z)} className="p-ext" />
              <T x={x0 - 24} y={Y(z) + 3.5} anchor="end" cls={z === PK.zR ? "t-acc t-b" : "t-mono t-mut"}>{z === PK.zR ? "R2" : `Z${fmtZ(z)}`}</T>
            </g>
          ))}
          {bottoms.map((d, i) => {
            const xc = x0 + i * col;
            const prev = i === 0 ? null : bottoms[i - 1];
            const start = prev === null ? PK.zR : prev + PK.gap;   // gdzie zaczyna się posuw
            const xd = xc - 3.5, xu = xc + 3.5;
            return (
              <g key={d}>
                {/* materiał i otwór wywiercony do bieżącego dna */}
                <rect x={xc - 23} y={Y(0)} width={46} height={Y(zBot) - Y(0)} fill={c.hatch} className="p-con" />
                <polygon points={`${xc - hw},${Y(0)} ${xc + hw},${Y(0)} ${xc + hw},${Y(d) - 2} ${xc},${Y(d) + 2} ${xc - hw},${Y(d) - 2}`} style={{ fill: "var(--paper)", stroke: "var(--ink-2)" }} />
                {/* dojazd szybki nad poprzednie dno */}
                {prev !== null && <line x1={xd} y1={Y(PK.zR)} x2={xd} y2={Y(start) - 3} className="p-rap" markerEnd={c.a("rap")} />}
                {/* posuw do nowego dna */}
                <line x1={xd} y1={Y(start)} x2={xd} y2={Y(d) - 3} className="p-cut thick" markerEnd={c.a("cut")} />
                {/* wyjazd szybki do R */}
                <line x1={xu} y1={Y(d)} x2={xu} y2={Y(PK.zR) + 3} className="p-rap" markerEnd={c.a("rap")} />
                <Num x={xc} y={top - 22} n={i + 1} />
                <T x={xc} y={Y(zBot) + 14} anchor="middle" cls="t-mono t-sm">{`do Z${fmtZ(d)}`}</T>
              </g>
            );
          })}
        </g>
      )}
    </Fig>
  );
}

/* ================= F5.2: stożek wiertła ================= */
/* Wiertło ⌀5, 135° z przykładu F5.2: stożek 2,5 / tan 67,5° ≈ 1,04 mm. */
export function DrillTip() {
  const R: [number, number, number, number] = [-10, 12, -20, 3];
  const m = mapper(R, [14, 6, 332, 214]);
  const P = (x: number, z: number) => `${m.X(x)},${m.Y(z)}`;
  const tip = -18, full = -16.96;
  return (
    <Fig id="f52tp" code="135°" title="Współrzędna Z określa wierzchołek wiertła" h={236} legend={["dim", "stock"]}
      notes={<><Code k="acc">118°: stożek ≈ 0,30 · D</Code><Code k="acc">135°: stożek ≈ 0,21 · D</Code></>}
      caption={<>Wierzchołek wiertła ⌀5 mm o kącie 135° jest na Z−18. Pełna średnica otworu kończy się ok. 1 mm wyżej.</>}>
      {(c) => (
        <g>
          <polygon points={`${P(-10, 0)} ${P(-2.5, 0)} ${P(-2.5, full)} ${P(0, tip)} ${P(2.5, full)} ${P(2.5, 0)} ${P(12, 0)} ${P(12, -20)} ${P(-10, -20)}`} fill={c.hatch} className="p-con" />
          <line x1={m.X(-4)} y1={m.Y(full)} x2={m.X(12)} y2={m.Y(full)} className="p-cons" />
          <line x1={m.X(0)} y1={m.Y(tip)} x2={m.X(12)} y2={m.Y(tip)} className="p-cons" />
          <Dim x1={m.X(-6)} y1={m.Y(0)} x2={m.X(-6)} y2={m.Y(full)} label="17" c={c} lside={-1} cls="t-mono" />
          <Dim x1={m.X(9)} y1={m.Y(0)} x2={m.X(9)} y2={m.Y(tip)} label="Z−18" c={c} lside={1} cls="t-mono t-acc t-b" />
          <T x={m.X(2)} y={m.Y(tip) + 14} cls="t-acc t-sm">stożek ok. 1</T>
          <Dim x1={m.X(-2.5)} y1={m.Y(0)} x2={m.X(2.5)} y2={m.Y(0)} off={-16} label="⌀5" c={c} cls="t-mono" />
        </g>
      )}
    </Fig>
  );
}

/* ================= F5.2: przykład — bilans głębokości i zagłębienia G83 ================= */
export function DrillPlan() {
  const R: [number, number, number, number] = [-22, 26, -21, 5];
  const m = mapper(R, [8, 8, 344, 232]);
  const P = (x: number, z: number) => `${m.X(x)},${m.Y(z)}`;
  const xs = -10, rH = 2.5;
  const lv: [number, string, string, number][] = [[-15, "Z−15 gwintownik", "t-acc t-b", 0], [-17, "Z−17 pełna ⌀5", "t-mut", -2], [-18, "Z−18 wierzchołek", "t-cut t-b", 12]];
  const pecks = [-2, -6, -10, -14, -18];
  return (
    <Fig id="f52pl" code="G83" title="Głębokość otworu i pięć zagłębień" h={250} legend={["cut", "dim", "stock"]}
      notes={<><Code k="cut">G83 X10. Y10. Z-18. R2. Q4. F90</Code></>}
      caption={<>Po lewej głębokość otworu: gwint 12 mm, nakrój 3 mm, zapas 2 mm i stożek ok. 1 mm. Po prawej zagłębienia liczone od płaszczyzny R2.</>}>
      {(c) => (
        <g>
          <polygon points={`${P(-22, 0)} ${P(xs - rH, 0)} ${P(xs - rH, -17.1)} ${P(xs, -18)} ${P(xs + rH, -17.1)} ${P(xs + rH, 0)} ${P(26, 0)} ${P(26, -20)} ${P(-22, -20)}`} fill={c.hatch} className="p-con" />
          <line x1={m.X(-22)} y1={m.Y(2)} x2={m.X(26)} y2={m.Y(2)} className="p-cons" strokeDasharray="4 4" />
          <T x={m.X(-21)} y={m.Y(2) - 4} cls="t-acc t-b t-sm">R2</T>
          {lv.map(([z, t, cls, dy]) => (
            <g key={z}>
              <line x1={m.X(xs - 4)} y1={m.Y(z)} x2={m.X(xs + 6)} y2={m.Y(z)} className="p-cons" />
              <T x={m.X(xs + 6.5)} y={m.Y(z) + dy} cls={`${cls} t-sm`}>{t}</T>
            </g>
          ))}
          <Dim c={c} x1={m.X(-19)} y1={m.Y(0)} x2={m.X(-19)} y2={m.Y(-12)} label="12" lside={1} />
          <Dim c={c} x1={m.X(-19)} y1={m.Y(-12)} x2={m.X(-19)} y2={m.Y(-15)} label="3" lside={1} />
          {pecks.map((z, i) => (
            <g key={z}>
              <line x1={m.X(14 + i * 2.6)} y1={m.Y(2)} x2={m.X(14 + i * 2.6)} y2={m.Y(z) - 2} className="p-cut" markerEnd={c.a("cut")} />
              <T x={m.X(14 + i * 2.6)} y={m.Y(z) + 13} anchor="middle" cls="t-mono t-sm">{String(z).replace("-", "−")}</T>
            </g>
          ))}
          <T x={m.X(19.2)} y={m.Y(2) - 6} anchor="middle" cls="t-cut t-b t-sm">Q4 × 5</T>
        </g>
      )}
    </Fig>
  );
}

/* ================= F5.3: gwintowanie ================= */
/* Otwór z F5.2 (pełna średnica do Z−17, wierzchołek Z−18), pełny gwint do Z−12,
   nakrój 3 mm (założenie lekcji) → koniec gwintownika Z−15. */
export function TapCycle() {
  const R: [number, number, number, number] = [-14, 14, -20, 9];
  const m = mapper(R, [14, 6, 332, 214]);
  const P = (x: number, z: number) => `${m.X(x)},${m.Y(z)}`;
  const full = Array.from({ length: 12 }, (_, i) => -i - 0.5);
  const chamf = [-12.5, -13.5, -14.5];
  return (
    <Fig id="f53tp" code="G84" title="Gwintowanie: posuw zgodny ze skokiem" h={248} legend={[["cut", "ruch w głąb, F = S · P"], ["arc", "ruch powrotny"], "stock"]}
      notes={<><Code k="cut">wejście: obroty w prawo</Code><Code k="arc">wyjście: obroty w lewo</Code></>}
      caption={<>Podczas każdego obrotu gwintownik M6 × 1 przesuwa się o 1 mm. Na dnie cykl zmienia kierunek obrotów i wykręca narzędzie.</>}>
      {(c) => (
        <g>
          <polygon points={`${P(-14, 0)} ${P(-2.5, 0)} ${P(-2.5, -17.1)} ${P(0, -18)} ${P(2.5, -17.1)} ${P(2.5, 0)} ${P(14, 0)} ${P(14, -20)} ${P(-14, -20)}`} fill={c.hatch} className="p-con" />
          {full.map((z) => <g key={z}><line x1={m.X(-3)} y1={m.Y(z) - 4} x2={m.X(-2.5)} y2={m.Y(z) + 4} className="p-dim" /><line x1={m.X(3)} y1={m.Y(z) - 4} x2={m.X(2.5)} y2={m.Y(z) + 4} className="p-dim" /></g>)}
          {chamf.map((z) => <g key={z}><line x1={m.X(-2.8)} y1={m.Y(z) - 3} x2={m.X(-2.5)} y2={m.Y(z) + 3} className="p-ext" /><line x1={m.X(2.8)} y1={m.Y(z) - 3} x2={m.X(2.5)} y2={m.Y(z) + 3} className="p-ext" /></g>)}
          <Gwintownik id="f53tp" x={m.X(0)} yTip={m.Y(-15)} d={6 * m.u} p={1 * m.u} gw={15 * m.u} nakroj={3 * m.u} l={26 * m.u} rowki="srubowe" />
          <line x1={m.X(-14)} y1={m.Y(5)} x2={m.X(14)} y2={m.Y(5)} className="p-cons" />
          <T x={m.X(13.5)} y={m.Y(5) - 5} anchor="end" cls="t-acc t-b">R5</T>
          <line x1={m.X(-8)} y1={m.Y(5)} x2={m.X(-8)} y2={m.Y(-15) - 3} className="p-cut thick" markerEnd={c.a("cut")} />
          <line x1={m.X(8)} y1={m.Y(-15)} x2={m.X(8)} y2={m.Y(5) + 3} className="p-arc thick" markerEnd={c.a("arc")} />
          <T x={m.X(-9)} y={m.Y(-4)} anchor="end" cls="t-cut t-b">M03</T>
          <T x={m.X(9)} y={m.Y(-4)} cls="t-arc t-b">M04</T>
          <line x1={m.X(-5)} y1={m.Y(-15)} x2={m.X(5)} y2={m.Y(-15)} className="p-cut" />
          <T x={m.X(-9)} y={m.Y(-15) + 4} anchor="end" cls="t-mono t-b">Z−15</T>
        </g>
      )}
    </Fig>
  );
}

/* ================= F5.3: przykład — przebieg G84 krok po kroku =================
   Numery zgodne z krokami przykładu w f5-3.ts. Pełny gwint 12, nakrój 3, wiertło ⌀5 135°; bez fazki. */
export function TapRun() {
  const R: [number, number, number, number] = [-19, 25, -20.5, 9];
  const m = mapper(R, [8, 8, 344, 226]);
  const P = (x: number, z: number) => `${m.X(x)},${m.Y(z)}`;
  const xs = -4, rH = 2.5, rT = 3;
  const L = 12, zTap = -15, zFull = -16.96, zTip = -18, zR = 5;
  const lv: { z: number; t: string; cls: string; dy: number }[] = [
    { z: -L, t: "Z−12 pełny gwint", cls: "t-acc t-b", dy: 2 },
    { z: zTap, t: "Z−15 koniec gwintownika", cls: "t-cut t-b", dy: 2 },
    { z: zFull, t: "Z−17 pełna ⌀5", cls: "t-mut", dy: 2 },
    { z: zTip, t: "Z−18 wierzchołek wiertła", cls: "t-mut", dy: 12 },
  ];
  return (
    <Fig id="f53rn" code="G84" title="Przebieg cyklu G84 w jednym otworze" h={246} legend={[["cut", "ruch w głąb"], ["arc", "ruch powrotny"], "stock"]}
      notes={<><Code k="acc">M29 S500</Code><Code k="cut">G84 X10. Y10. Z-15. R5. F500</Code></>}
      caption={<>Otwór pod gwint M6 × 1 w przekroju. Numery odpowiadają krokom przykładu.</>}
      marks={[<>włączenie gwintowania sztywnego</>, <>początek synchronizacji na płaszczyźnie R5</>, <>wejście z posuwem 500 mm/min</>, <>koniec gwintownika 3 mm poniżej pełnego gwintu</>, <>zapas 2 mm pod gwintownikiem</>, <>zmiana kierunku obrotów i powrót do R5</>]}>
      {(c) => (
        <g>
          <polygon points={`${P(-19, 0)} ${P(xs - rH, 0)} ${P(xs - rH, zFull)} ${P(xs, zTip)} ${P(xs + rH, zFull)} ${P(xs + rH, 0)} ${P(25, 0)} ${P(25, -20.5)} ${P(-19, -20.5)}`} fill={c.hatch} className="p-con" />
          {Array.from({ length: L }, (_, i) => {
            const z1 = -i, z2 = z1 - 0.5, z3 = z1 - 1;
            return (
              <g key={i}>
                <polyline points={`${P(xs - rH, z1)} ${P(xs - rT, z2)} ${P(xs - rH, z3)}`} className="p-acc" fill="none" />
                <polyline points={`${P(xs + rH, z1)} ${P(xs + rT, z2)} ${P(xs + rH, z3)}`} className="p-acc" fill="none" />
              </g>
            );
          })}
          <line x1={m.X(xs - rT)} y1={m.Y(-L)} x2={m.X(xs - rH)} y2={m.Y(zTap)} className="p-acc dashed" />
          <line x1={m.X(xs + rT)} y1={m.Y(-L)} x2={m.X(xs + rH)} y2={m.Y(zTap)} className="p-acc dashed" />
          {/* płaszczyzna R i rozbieg */}
          <line x1={m.X(-19)} y1={m.Y(zR)} x2={m.X(25)} y2={m.Y(zR)} className="p-cons" strokeDasharray="4 4" />
          <T x={m.X(24.5)} y={m.Y(zR) - 5} anchor="end" cls="t-acc t-b">R5</T>
          <T x={m.X(24.5)} y={m.Y(0) - 4} anchor="end" cls="t-mut t-sm">Z0</T>
          <Step x={m.X(xs)} y={m.Y(8)} n={1} />
          <T x={m.X(xs) + 12} y={m.Y(8) + 4} cls="t-mono t-sm">M29 S500</T>
          <Step x={m.X(14)} y={m.Y(zR)} n={2} />
          {/* wejście i wyjście */}
          <line x1={m.X(xs - 6)} y1={m.Y(zR)} x2={m.X(xs - 6)} y2={m.Y(zTap) - 3} className="p-cut thick" markerEnd={c.a("cut")} />
          <Step x={m.X(xs - 6) - 14} y={m.Y(-3)} n={3} />
          <T x={m.X(xs - 6) - 6} y={m.Y(-7)} anchor="end" cls="t-cut t-b t-sm">F500</T>
          <line x1={m.X(xs + 5)} y1={m.Y(zTap)} x2={m.X(xs + 5)} y2={m.Y(zR) + 3} className="p-arc thick" markerEnd={c.a("arc")} />
          <Step x={m.X(xs + 5) + 14} y={m.Y(-3)} n={6} />
          {/* poziomy */}
          {lv.map((l) => (
            <g key={l.z}>
              <line x1={m.X(xs - 4)} y1={m.Y(l.z)} x2={m.X(xs + 8.4)} y2={m.Y(l.z)} className={l.z === zTap ? "p-cut" : "p-cons"} />
              <T x={m.X(xs + 10.8)} y={m.Y(l.z) + l.dy} cls={l.cls}>{l.t}</T>
            </g>
          ))}
          <Step x={m.X(xs + 9.6)} y={m.Y(zTap)} n={4} />
          <Dim c={c} x1={m.X(-14.5)} y1={m.Y(-L)} x2={m.X(-14.5)} y2={m.Y(zTap)} label="3" lside={1} />
          <Dim c={c} x1={m.X(-14.5)} y1={m.Y(zTap)} x2={m.X(-14.5)} y2={m.Y(zFull)} label="2" lside={1} />
          <Step x={m.X(-12.3)} y={m.Y((zTap + zFull) / 2) + 4} n={5} />
        </g>
      )}
    </Fig>
  );
}

/* ================= F5.4: przykład — tor narzędzia krok po kroku =================
   Numery zgodne z krokami przykładu w f5-4.ts: Z30, G99 X15, G98 X45, G99 X75, G80. */
export function RetractRun() {
  const R: [number, number, number, number] = [-4, 96, -12, 38];
  const m = mapper(R, [10, 6, 340, 208]);
  const zI = 30, zR = 2, zB = -7, d = 1.6;
  const rap = (x1: number, z1: number, x2: number, z2: number, k: string) => (
    <line key={k} x1={m.X(x1)} y1={m.Y(z1)} x2={m.X(x2)} y2={m.Y(z2)} className="p-rap thick" />
  );
  const hole = (x: number, up: number, k: string) => (
    <g key={k}>
      <line x1={m.X(x - d)} y1={m.Y(zR)} x2={m.X(x - d)} y2={m.Y(zB)} className="p-cut thick" />
      {rap(x + d, zB, x + d, up, k + "u")}
    </g>
  );
  return (
    <Fig id="f54rn" code="G98 G99" title="Tor narzędzia przy trzech otworach" h={232} legend={["rap", "cut", "stock"]}
      notes={<><Code k="cut">G99 G81 X15. … R2.</Code><Code k="cut">G98 X45.</Code><Code k="cut">G99 X75.</Code></>}
      caption={<>Po otworze X45 narzędzie wraca na poziom początkowy, aby przejechać nad dociskiem.</>}
      marks={[<>poziom początkowy na wysokości Z30</>, <>otwór X15 z kodem G99, powrót do R2</>, <>otwór X45 z kodem G98, powrót na Z30</>, <>otwór X75 z kodem G99, powrót do R2</>, <>wyłączenie cyklu kodem G80</>]}>
      {(c) => (
        <g>
          <rect x={m.X(0)} y={m.Y(0)} width={90 * m.u} height={12 * m.u} fill={c.hatch} className="p-con" />
          <rect x={m.X(56)} y={m.Y(25)} width={10 * m.u} height={25 * m.u} rx={2} className="clamp" />
          <T x={m.X(61)} y={m.Y(12)} anchor="middle" cls="t-mut t-sm">docisk</T>
          <T x={m.X(61)} y={m.Y(12) + 13} anchor="middle" cls="t-mut t-sm">25 mm</T>
          {[15, 45, 75].map((x) => <rect key={x} x={m.X(x - 3)} y={m.Y(0)} width={6 * m.u} height={7 * m.u} className="panel-bg" />)}
          <line x1={m.X(-4)} y1={m.Y(zI)} x2={m.X(96)} y2={m.Y(zI)} className="p-cons" strokeDasharray="4 4" />
          <line x1={m.X(-4)} y1={m.Y(zR)} x2={m.X(96)} y2={m.Y(zR)} className="p-cons" strokeDasharray="4 4" />
          <T x={m.X(95)} y={m.Y(zI) - 5} anchor="end" cls="t-mut t-sm">Z30 poziom początkowy</T>
          <T x={m.X(95)} y={m.Y(zR) - 4} anchor="end" cls="t-acc t-b">R2</T>
          {/* 1: start i zejście do R */}
          {rap(15 - d, zI, 15 - d, zR, "s")}
          <circle cx={m.X(15 - d)} cy={m.Y(zI)} r={3} className="pt" />
          <Step x={m.X(15) - 24} y={m.Y(zI) + 12} n={1} />
          {/* 2: X15, G99 */}
          {hole(15, zR, "h1")}
          {rap(15 + d, zR, 45 - d, zR, "t1")}
          <Step x={m.X(30)} y={m.Y(zR) - 14} n={2} />
          {/* 3: X45, G98 */}
          {hole(45, zI, "h2")}
          {rap(45 + d, zI, 75 - d, zI, "t2")}
          <Step x={m.X(52)} y={m.Y(zI) + 14} n={3} />
          {/* 4: X75, G99 */}
          {rap(75 - d, zI, 75 - d, zR, "d3")}
          {hole(75, zR, "h3")}
          <Step x={m.X(75) + 16} y={m.Y(14)} n={4} />
          {/* 5: G80 */}
          <Step x={m.X(75) + 16} y={m.Y(zR) - 12} n={5} />
          {[15, 45, 75].map((x) => <T key={x} x={m.X(x)} y={m.Y(-12) - 3} anchor="middle" cls="t-mono t-sm">{`X${x}`}</T>)}
        </g>
      )}
    </Fig>
  );
}

/* ================= F5.4: G98 i G99 przy docisku ================= */
/** Wiertło z oprawką w rzucie z boku: wierzchołek w (x, tip), wysięg L, oprawka szerokości D. */
function DrillAsm({ m, x, tip, L = 40, d = 6, D = 32, H = 26, bad = false }: { m: ReturnType<typeof mapper>; x: number; tip: number; L?: number; d?: number; D?: number; H?: number; bad?: boolean }) {
  return (
    <g>
      <rect x={m.X(x - D / 2)} y={m.Y(tip + L + H)} width={D * m.u} height={H * m.u} rx={2} className={bad ? "opr p-bad" : "opr"} />
      <g transform={`rotate(90 ${m.X(x)} ${m.Y(tip)})`}><Wiertlo x0={m.X(x) - L * m.u} xTip={m.X(x)} y={m.Y(tip)} d={d * m.u} lc={(L - 8) * m.u} /></g>
    </g>
  );
}

export function RetractLevels() {
  const R: [number, number, number, number] = [-4, 96, -10, 56];
  const m = mapper(R, [10, 6, 340, 256]);
  const holes = [15, 45, 75];
  return (
    <Fig id="f54lv" code="G98 G99" title="Powrót do R albo na poziom początkowy" h={262} legend={["rap", "bad", "dim", "stock"]}
      notes={<><Code k="rap">G99 G81 X15. …</Code><Code k="rap">G98 X45.</Code><Code k="rap">G99 X75.</Code><Code k="dim">wysięg wiertła 40, oprawka ⌀32</Code></>}
      caption={<>Kod G98 podnosi narzędzie nad docisk. Gdy wiertło jest na dnie otworu X45, oprawka znajduje się 8 mm nad dociskiem.</>}>
      {(c) => (
        <g>
          <rect x={m.X(0)} y={m.Y(0)} width={90 * m.u} height={10 * m.u} fill={c.hatch} className="p-con" />
          <rect x={m.X(56)} y={m.Y(25)} width={10 * m.u} height={25 * m.u} rx={2} className="clamp" />
          <T x={m.X(61)} y={m.Y(12)} anchor="middle" cls="t-mut t-sm">docisk</T>
          <T x={m.X(61)} y={m.Y(12) + 13} anchor="middle" cls="t-mut t-sm">25 mm</T>
          {holes.map((h) => <rect key={h} x={m.X(h - 3)} y={m.Y(0)} width={6 * m.u} height={7 * m.u} className="panel-bg" />)}
          <line x1={m.X(-4)} y1={m.Y(30)} x2={m.X(96)} y2={m.Y(30)} className="p-cons" />
          <line x1={m.X(-4)} y1={m.Y(2)} x2={m.X(96)} y2={m.Y(2)} className="p-cons" />
          <T x={m.X(-3)} y={m.Y(30) - 5} cls="t-mut t-sm">początkowy Z30</T>
          <T x={m.X(95)} y={m.Y(2) - 5} anchor="end" cls="t-acc t-b">R</T>

          <DrillAsm m={m} x={45} tip={-7} />
          <line x1={m.X(59)} y1={m.Y(25)} x2={m.X(59)} y2={m.Y(33)} className="p-dim" />
          <T x={m.X(57.5)} y={m.Y(29) + 4} anchor="end" cls="t-mono t-dim t-sm">8</T>

          <line x1={m.X(15) + 3} y1={m.Y(2)} x2={m.X(45) - 3} y2={m.Y(2)} className="p-rap thick" markerEnd={c.a("rap")} />
          <line x1={m.X(45) + 3} y1={m.Y(30)} x2={m.X(75) - 3} y2={m.Y(30)} className="p-rap thick" markerEnd={c.a("rap")} />
          <line x1={m.X(45) + 3} y1={m.Y(2) + 5} x2={m.X(55)} y2={m.Y(2) + 5} className="p-bad" markerEnd={c.a("bad")} />
          <line x1={m.X(75)} y1={m.Y(30)} x2={m.X(75)} y2={m.Y(2) - 3} className="p-rap thick" markerEnd={c.a("rap")} />
          <T x={m.X(30)} y={m.Y(2) - 6} anchor="middle" cls="t-rap t-b">G99</T>
          <T x={m.X(72)} y={m.Y(30) - 6} anchor="middle" cls="t-rap t-b">G98</T>
          <T x={m.X(68)} y={m.Y(2) + 18} cls="t-bad t-sm">G99: kolizja</T>
          <T x={m.X(28)} y={m.Y(46)} anchor="end" cls="t-mut t-sm">oprawka ⌀32</T>
        </g>
      )}
    </Fig>
  );
}

export const f5Figs = {
  "f54-run": () => <RetractRun />,
  "f51-cycle": () => <CycleSteps />,
  "f51-spot": () => <SpotDepth />,
  "f51-holes": () => <PlateHoles />,
  "f52-peck": () => <PeckCompare />,
  "f52-tip": () => <DrillTip />,
  "f52-plan": () => <DrillPlan />,
  "f53-tap": () => <TapCycle />,
  "f53-kalkulator": () => <GlebokoscGwintu />,
  "f53-run": () => <TapRun />,
  "f54-levels": () => <RetractLevels />,
};
