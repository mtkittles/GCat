import { Code, Dim, Fig, mapper, Pt, Step, T } from "@/components/fig";
import { Zespol } from "@/components/fig-narzedzia";
import { NajazdNaroze, RejestrD } from "@/components/figs-lazy";

/* Rysunki modułu F4: korekcje. Styl i kolory z fig.tsx. */

/* ================= F4.1: długość narzędzia ================= */
export function ToolLength() {
  const top = 176;
  const tools = [{ x: 90, L: 85.2, n: 1, h: "85.200" }, { x: 250, L: 102.7, n: 3, h: "102.700" }];
  return (
    <Fig id="f41tl" code="G43 H" title="Dwa narzędzia na wysokości Z5" h={246} legend={["acc", "dim", "plyta"]}
      notes={<><Code k="acc">N = Z z programu + wartość z rejestru H</Code><Code k="dim">H1: numer rejestru, 85,2 mm: zapisana w nim długość</Code></>}
      caption={<>Oba narzędzia kończą się na wysokości Z5. Czoło wrzeciona N znajduje się nad nią o długość narzędzia, którą sterowanie odczytuje z rejestru.</>}>
      {(c) => (
        <g>
          <rect x={20} y={top} width={320} height={40} className="p-con plyta" />
          <line x1={14} y1={top} x2={346} y2={top} className="p-cons" />
          <T x={344} y={top - 5} anchor="end" cls="t-mono t-mut">Z0</T>
          <line x1={14} y1={top - 14} x2={346} y2={top - 14} className="p-rap" />
          <T x={344} y={top - 18} anchor="end" cls="t-mono t-rap">Z5</T>
          {tools.map((t) => {
            const tip = top - 14, nY = tip - t.L;
            return (
              <g key={t.n}>
                <Zespol x={t.x} yN={nY} s={1} L={t.L} typ={t.n === 1 ? "frez" : "wiertlo"} wrz={30} />
                <line x1={t.x - 44.4} y1={nY} x2={t.x + 58} y2={nY} className="p-acc" />
                <Pt x={t.x} y={nY} label="N" pos="w" cls="t-acc t-b" dot="pt-acc" />
                <Dim x1={t.x + 54} y1={nY} x2={t.x + 54} y2={tip} label={t.h.replace(/0+$/, "").replace(".", ",")} c={c} lside={-1} cls="t-acc t-b t-mono" />
                <T x={t.x} y={top + 16} anchor="middle" cls="t-b t-mono">{`T${t.n} · rejestr H${t.n}`}</T>
                <T x={t.x} y={top + 32} anchor="middle" cls="t-b t-mono">{`ekran: ${t.h}`}</T>
              </g>
            );
          })}
        </g>
      )}
    </Fig>
  );
}

/* zaokrąglony prostokąt w układzie rysunku */
const rr = (m: ReturnType<typeof mapper>, x0: number, y0: number, x1: number, y1: number, r: number) => {
  const R = r * m.u;
  return `M ${m.X(x0)} ${m.Y(y0 + r)} L ${m.X(x0)} ${m.Y(y1 - r)} A ${R} ${R} 0 0 1 ${m.X(x0 + r)} ${m.Y(y1)} L ${m.X(x1 - r)} ${m.Y(y1)} A ${R} ${R} 0 0 1 ${m.X(x1)} ${m.Y(y1 - r)} L ${m.X(x1)} ${m.Y(y0 + r)} A ${R} ${R} 0 0 1 ${m.X(x1 - r)} ${m.Y(y0)} L ${m.X(x0 + r)} ${m.Y(y0)} A ${R} ${R} 0 0 1 ${m.X(x0)} ${m.Y(y0 + r)} Z`;
};

/* ================= F4.2: kontur programowany i tor środka ================= */
export function CompPath() {
  const R: [number, number, number, number] = [-24, 92, -10, 60];
  const m = mapper(R, [10, 6, 340, 220]);
  return (
    <Fig id="f42cp" code="G41" title="Kontur z programu i tor środka freza" h={244} legend={["cut", "acc", "plyta"]}
      notes={<><Code k="cut">program: X0…X80, R10</Code><Code k="acc">środek freza: X−5…X85, R15</Code></>}
      caption={<>Program podaje kontur przedmiotu. Sterowanie odsuwa środek freza na lewą stronę konturu o promień zapisany w rejestrze D1.</>}
      marks={[<>dojazd z włączeniem korekcji</>, <>lewa krawędź</>, <>naroże R10</>, <>pozostałe krawędzie i naroża</>]}>
      {(c) => (
        <g>
          <path d={rr(m, 0, 0, 80, 50, 10)} className="p-con plyta" />
          <path d={rr(m, -5, -5, 85, 55, 15)} className="p-acc dashed" />
          <path d={rr(m, 0, 0, 80, 50, 10)} className="p-cut thick" style={{ fill: "none" }} />
          <line x1={m.X(-20)} y1={m.Y(10)} x2={m.X(0)} y2={m.Y(10)} className="p-cut" />
          <line x1={m.X(-20)} y1={m.Y(12)} x2={m.X(-5)} y2={m.Y(12)} className="p-acc dashed" />
          <line x1={m.X(-2)} y1={m.Y(27)} x2={m.X(-2)} y2={m.Y(33)} className="p-cut thick" markerEnd={c.a("cut")} />
          <T x={m.X(-23)} y={m.Y(10) + 16} cls="t-cut t-mono t-b t-sm">G41 D1</T>
          <Pt x={m.X(-20)} y={m.Y(10)} />
          <Pt x={m.X(0)} y={m.Y(0)} label="W" pos="sw" cls="t-b" />
          <Step x={m.X(-14)} y={m.Y(10) - 12} n={1} />
          <Step x={m.X(6)} y={m.Y(25)} n={2} />
          <Step x={m.X(9)} y={m.Y(41)} n={3} />
          <Step x={m.X(71)} y={m.Y(41)} n={4} />
        </g>
      )}
    </Fig>
  );
}

/* ================= F4.3: najazd i odjazd po łuku ================= */
/* Lekcja: płytka z narożem R10, łuk naroża kończy się w punkcie wejścia. Karta G40–G42: prostokąt z ostrym narożem (audyt kart §5.2). */
export function LeadInOut({ ostre = false }: { ostre?: boolean }) {
  const R: [number, number, number, number] = [-26, 22, -6, 32];
  const m = mapper(R, [10, 6, 340, 226]);
  const arc = (x0: number, y0: number, x1: number, y1: number, r: number, cw: boolean) => `M ${m.X(x0)} ${m.Y(y0)} A ${r * m.u} ${r * m.u} 0 0 ${cw ? 1 : 0} ${m.X(x1)} ${m.Y(y1)}`;
  const naroze = ostre ? `L ${m.X(0)} ${m.Y(0)}` : `L ${m.X(0)} ${m.Y(10)} A ${10 * m.u} ${10 * m.u} 0 0 0 ${m.X(10)} ${m.Y(0)}`;
  const part = `M ${m.X(0)} ${m.Y(32)} ${naroze} L ${m.X(22)} ${m.Y(0)} L ${m.X(22)} ${m.Y(32)} Z`;
  return (
    <Fig id={ostre ? "f43io" : "f43naj"} code="G41 G40" title="Najazd na kontur i odjazd po łukach" h={250} legend={["cut", "arc", "plyta"]}
      notes={<><Code k="cut">G41 D1 G01 X-10. Y0.</Code><Code k="arc">G03 X0. Y10. R10.</Code><Code k="arc">G03 X-10. Y20. R10.</Code><Code k="cut">G40 G01 X-20. Y10.</Code></>}
      caption={<>Rysunek pokazuje tor zapisany w programie. Oba łuki są styczne do lewej krawędzi w punkcie X0 Y10, a korekcję włączają i wyłączają odcinki proste.</>}>
      {(c) => (
        <g>
          <path d={part} className="p-con plyta" />
          <line x1={m.X(0)} y1={m.Y(10)} x2={m.X(0)} y2={m.Y(30)} className="p-cut thick" markerEnd={c.a("cut")} />
          <line x1={m.X(-20)} y1={m.Y(10)} x2={m.X(-10)} y2={m.Y(0)} className="p-cut" markerEnd={c.a("cut")} />
          <path d={arc(-10, 0, 0, 10, 10, false)} className="p-arc" markerEnd={c.a("arc")} />
          <path d={arc(0, 10, -10, 20, 10, false)} className="p-arc" markerEnd={c.a("arc")} />
          <line x1={m.X(-10)} y1={m.Y(20)} x2={m.X(-20) + 3} y2={m.Y(10) + 3} className="p-cut" markerEnd={c.a("cut")} />
          <T x={m.X(-17)} y={m.Y(1)} cls="t-cut t-b">najazd</T>
          <T x={m.X(-19)} y={m.Y(22)} cls="t-arc t-b">odjazd</T>
          <Pt x={m.X(-20)} y={m.Y(10)} label="X−20 Y10" pos="w" cls="t-mono" />
          <Pt x={m.X(0)} y={m.Y(10)} label="X0 Y10" pos="e" cls="t-mono t-b" />
          <Pt x={m.X(-10)} y={m.Y(10)} label="środek łuków" pos="s" cls="t-mut t-sm" />
        </g>
      )}
    </Fig>
  );
}

/* ================= F4.1: dwa narzędzia, ten sam Z5 =================
   Współrzędne maszynowe Z (pionowo). G54 Z = −400 (pozycja N, gdy czoło wrzeciona leżałoby
   na górnej powierzchni przedmiotu), H1 = 85,2 (frez), H3 = 102,7 (wiertło): długości od N do punktu programowanego. Program: G43 Hn Z5. dla obu narzędzi. */
export function TwoLengths() {
  const R: [number, number, number, number] = [0, 200, -418, -268];
  const m = mapper(R, [8, 8, 344, 250]);
  const g54 = -400, z5 = g54 + 5;
  const tools = [
    { x: 55, h: 85.2, name: "T1 frez", reg: "H1", n: g54 + 5 + 85.2, w: 10 },
    { x: 150, h: 102.7, name: "T3 wiertło", reg: "H3", n: g54 + 5 + 102.7, w: 6 },
  ];
  const fmt = (v: number) => v.toFixed(1).replace(".", ",").replace("-", "−");
  return (
    <Fig id="f41tw" code="G43" title="Ta sama wysokość Z5, dwa położenia wrzeciona" h={268} legend={["dim", "plyta"]}
      notes={<><Code k="acc">N = Z z G54 + Z z programu + wartość H</Code><Code k="dim">H1 = 85,2 · H3 = 102,7</Code></>}
      caption={<>W osi pionowej są współrzędne maszynowe. Czoło wrzeciona zajmuje dwa położenia, a różnica 17,5 mm jest równa różnicy długości narzędzi.</>}>
      {(c) => (
        <g>
          <rect x={m.X(0)} y={m.Y(g54)} width={200 * m.u} height={18 * m.u} className="p-con plyta" />
          <line x1={m.X(0)} y1={m.Y(g54)} x2={m.X(200)} y2={m.Y(g54)} className="p-cons" />
          <T x={m.X(198)} y={m.Y(g54) + 13} anchor="end" cls="t-acc t-b t-mono">Z0 · G54 Z −400</T>
          <line x1={m.X(0)} y1={m.Y(z5)} x2={m.X(200)} y2={m.Y(z5)} className="p-cons" strokeDasharray="4 4" />
          <T x={m.X(85)} y={m.Y(z5) - 5} anchor="middle" cls="t-mono t-sm">Z5 = −395</T>
          {tools.map((t) => (
            <g key={t.name}>
              <Zespol x={m.X(t.x)} yN={m.Y(t.n)} s={m.u} L={t.h} d={t.w} typ={t.reg === "H1" ? "frez" : "wiertlo"} wrz={m.Y(t.n) - m.Y(-268)} />
              <line x1={m.X(t.x - 44.4)} y1={m.Y(t.n)} x2={m.X(t.x + 44.4)} y2={m.Y(t.n)} className="p-acc thick" />
              <T x={m.X(t.x)} y={m.Y(t.n) - 5} anchor="middle" cls="t-acc t-b t-mono">{`N ${fmt(t.n)}`}</T>
              <Dim c={c} x1={m.X(t.x - 40)} y1={m.Y(t.n)} x2={m.X(t.x - 40)} y2={m.Y(z5)} label={fmt(t.h)} lside={-1} />
              <T x={m.X(t.x)} y={m.Y(-268) + 12} anchor="middle" cls="t-b t-sm">{t.name}</T>
              <T x={m.X(t.x)} y={m.Y(-268) + 24} anchor="middle" cls="t-mono t-sm t-mut">{`rejestr ${t.reg}`}</T>
            </g>
          ))}
        </g>
      )}
    </Fig>
  );
}

export const f4Figs = {
  "f41-length": () => <ToolLength />,
  "f41-two": () => <TwoLengths />,
  "f42-comp": () => <CompPath />,
  "f42-rejestr": () => <RejestrD />,
  "f43-najazd": () => <LeadInOut />,
  "f43-naroze": () => <NajazdNaroze />,
  "f43-leadin": () => <LeadInOut ostre />,
};
