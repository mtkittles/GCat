import { Code, Dim, Fig, mapper, Pt, Step, T } from "@/components/fig";
import { Noz, Walek, type Profil } from "@/components/fig-narzedzia";
import { Glowica, Konik, Uchwyt } from "@/components/fig-tokarka";

/* Rysunki modułu T0 — tokarka. Widok z boku: Z w prawo, X (promień) w górę. */

/* profil wałka: [z, r] — górna połowa od czoła do końca ⌀36 */
export const PROFILE: [number, number][] = [[0, 0], [0, 9], [-1, 10], [-20, 10], [-20, 14], [-21, 15], [-40, 15], [-40, 18], [-55, 18], [-55, 0]];
/** pręt ⌀40 od czoła w lewo do `z` */
const PRET = (z: number): Profil => [[0, 20], [z, 20]];

/* ================= T0.1: przestrzeń robocza tokarki (#31, V15; paczka 4a: prawdziwe proporcje) ================= */
export function LatheMachine() {
  const m = mapper([-232, 150, -120, 134], [8, 8, 344, 236]);
  const lin = (z: number, r: number, z2: number, r2: number) => <line x1={m.X(z)} y1={m.Y(r)} x2={m.X(z2)} y2={m.Y(r2)} className="p-cons" />;
  return (
    <Fig id="t01mc" code="T" title="Tokarka: przestrzeń robocza (widok od operatora, głowica tylna)" h={252} legend={["walek", "noz"]}
      notes={<><Code k="con">ruch główny: wrzeciono, uchwyt i przedmiot</Code><Code k="acc">ruchy posuwowe X i Z: suport z głowicą</Code><Code k="dim">konik: wyposażenie opcjonalne</Code></>}
      caption={<>Wrzeciono obraca uchwyt z prętem wokół osi Z, a głowica z nożem przemieszcza się na suporcie w osiach X i Z. W kursie głowica znajduje się za osią obrotu, a na niektórych tokarkach przed nią.</>}
      znak="uproszczony" znakOpis="Proporcje są jak na tokarce z uchwytem ⌀210. Wrzeciennik, głowica i konik są uproszczone.">
      {() => (
        <g>
          <rect x={m.X(-232)} y={m.Y(120)} width={20 * m.u} height={240 * m.u} className="holder" />
          <rect x={m.X(-212)} y={m.Y(82)} width={14 * m.u} height={164 * m.u} className="noz-op" />
          <Walek m={m} pts={[[0, 19], [-1, 20], [-112, 20]]} krawedzie={[-1]} />
          <Uchwyt m={m} z={-70} r={20} />
          <line x1={m.X(-232)} y1={m.Y(0)} x2={m.X(150)} y2={m.Y(0)} className="axis-c" />
          <Glowica m={m} z0={0} z1={100} r={70} rMax={128} />
          <Noz typ="zgrubny" tip={[m.X(4), m.Y(24)]} s={m.u} dl={52} kraw={0} />
          <rect x={m.X(7)} y={m.Y(82)} width={33 * m.u} height={22 * m.u} rx={2} className="szczeka" />
          <Konik m={m} z={38} prawo={150} />

          <T x={m.X(-226)} y={m.Y(126)} cls="t-sm">wrzeciennik</T>
          <T x={m.X(-152.5)} y={m.Y(50)} anchor="middle" cls="t-sm">uchwyt</T>
          {lin(-88, 92, -60, 104)}<T x={m.X(-58)} y={m.Y(104) + 3} cls="t-sm">szczęki</T>
          <T x={m.X(-36)} y={m.Y(0) - 5} anchor="middle" cls="t-sm t-b">pręt</T>
          <T x={m.X(50)} y={m.Y(108)} anchor="middle" cls="t-sm">głowica</T>
          <T x={m.X(50)} y={m.Y(94)} anchor="middle" cls="t-sm">narzędziowa</T>
          {lin(41, 66, 56, 58)}<T x={m.X(58)} y={m.Y(56) + 3} cls="t-sm">oprawka</T>
          {lin(5, 34, -14, 50)}<T x={m.X(-16)} y={m.Y(52)} anchor="end" cls="t-sm">nóż</T>
          {lin(56, -8, 50, -30)}<T x={m.X(48)} y={m.Y(-42)} anchor="middle" cls="t-sm">kieł</T>
          <T x={m.X(112)} y={m.Y(-52)} anchor="middle" cls="t-sm">konik</T>
          <T x={m.X(112)} y={m.Y(-66)} anchor="middle" cls="t-sm t-mut">(opcjonalnie)</T>
        </g>
      )}
    </Fig>
  );
}

/* ================= T0.1: osie tokarki ================= */
export function LatheAxes() {
  const m = mapper([-98, 46, -34, 64], [8, 8, 344, 236]);
  return (
    <Fig id="t01ax" code="X Z" title="Osie X i Z na tokarce, widok z boku" h={252} legend={[["acc", "kierunki X+ i Z+"], "walek", "noz"]}
      caption={<>Kierunek Z+ prowadzi od uchwytu w stronę konika, a X+ od osi obrotu na zewnątrz. Głowica z nożem znajduje się za osią obrotu.</>}>
      {(c) => (
        <g>
          <Walek m={m} pts={PRET(-98)} urwany />
          <Uchwyt m={m} z={-70} r={20} rMax={34} lewo={-98} />
          <line x1={m.X(-98)} y1={m.Y(0)} x2={m.X(46)} y2={m.Y(0)} className="axis-c" />
          <Noz typ="zgrubny" tip={[m.X(12), m.Y(24)]} s={m.u} dl={36} kraw={0} />
          <line x1={m.X(0)} y1={m.Y(0)} x2={m.X(38)} y2={m.Y(0)} className="p-acc thick" markerEnd={c.a("acc")} />
          <line x1={m.X(0)} y1={m.Y(0)} x2={m.X(0)} y2={m.Y(46)} className="p-acc thick" markerEnd={c.a("acc")} />
          <T x={m.X(38)} y={m.Y(0) + 16} anchor="end" cls="t-acc t-b">Z+</T>
          <T x={m.X(0) - 6} y={m.Y(46) + 10} anchor="end" cls="t-acc t-b">X+</T>
          <line x1={m.X(-4)} y1={m.Y(-26)} x2={m.X(-40)} y2={m.Y(-26)} className="p-dim" markerEnd={c.a("dim")} />
          <T x={m.X(-22)} y={m.Y(-26) + 16} anchor="middle" cls="t-mut">Z− w stronę uchwytu</T>
          <T x={m.X(31.5)} y={m.Y(52)} anchor="middle" cls="t-sm">nóż</T>
          <Pt x={m.X(0)} y={m.Y(0)} label="W" pos="sw" cls="t-acc t-b" dot="pt-acc" />
          <T x={m.X(-36)} y={m.Y(10) + 4} anchor="middle" cls="t-b">pręt ⌀40</T>
          <T x={m.X(-36)} y={m.Y(0) + 14} anchor="middle" cls="t-mut t-sm">oś obrotu</T>
          <T x={m.X(-84)} y={m.Y(38)} anchor="middle" cls="t-sm">szczęki</T>
        </g>
      )}
    </Fig>
  );
}

/* ================= T0.1: detal przewodni ================= */
export function LathePart() {
  const R: [number, number, number, number] = [-66, 10, -39, 26];
  const m = mapper(R, [10, 6, 340, 250]);
  const vd = (z: number, r: number, label: string) => (
    <g key={label}>
      <line x1={m.X(z)} y1={m.Y(r)} x2={m.X(z)} y2={m.Y(-r)} className="p-dim" markerStart={`url(#t01pt-a-dim)`} markerEnd={`url(#t01pt-a-dim)`} />
      <T x={m.X(z) + 4} y={m.Y(-r / 2)} cls="t-mono t-acc t-b">{label}</T>
    </g>
  );
  return (
    <Fig id="t01pt" code="⌀" title="Wałek stopniowany z tej ścieżki" h={272} legend={[["acc", "średnice i punkt W"], "dim", "walek"]}
      notes={<><Code k="con">⌀20 × 20</Code><Code k="con">⌀30 × 20</Code><Code k="con">⌀36 × 15</Code><Code k="con">fazy 1 × 45°</Code></>}
      caption={<>Punkt zerowy W leży na osi obrotu i na czole wałka. Linia przerywana to pręt ⌀40, z którego powstaje przedmiot.</>}>
      {(c) => (
        <g>
          <rect x={m.X(-62)} y={m.Y(20)} width={62 * m.u} height={40 * m.u} className="stock-out" />
          <Walek m={m} pts={PROFILE} />
          <line x1={m.X(-66)} y1={m.Y(0)} x2={m.X(10)} y2={m.Y(0)} className="axis-c" />
          {vd(-10, 10, "⌀20")}{vd(-30, 15, "⌀30")}{vd(-48, 18, "⌀36")}
          <Dim x1={m.X(0)} y1={m.Y(-20)} x2={m.X(-20)} y2={m.Y(-20)} off={-14} label="20" c={c} lside={1} />
          <Dim x1={m.X(0)} y1={m.Y(-20)} x2={m.X(-40)} y2={m.Y(-20)} off={-34} label="40" c={c} lside={1} />
          <Dim x1={m.X(0)} y1={m.Y(-20)} x2={m.X(-55)} y2={m.Y(-20)} off={-54} label="55" c={c} lside={1} />
          <Pt x={m.X(0)} y={m.Y(0)} label="W" pos="ne" cls="t-acc t-b" dot="pt-acc" />
        </g>
      )}
    </Fig>
  );
}


/* ================= T0.1: przykład — punkty konturu ================= */
export function ContourPoints() {
  const R: [number, number, number, number] = [-46, 8, -3, 24];
  const m = mapper(R, [10, 8, 340, 240]);
  const pts = PROFILE.slice(0, 7);
  return (
    <Fig id="t01cp" code="X Z" title="Punkty konturu, górna połowa wałka" h={258} legend={[["con", "kontur wałka"], "walek"]}
      notes={<><Code k="con">X0 Z0 · X18 Z0 → X20 Z-1</Code><Code k="con">X20 Z-20 · X28 Z-20 → X30 Z-21</Code></>}
      caption={<>Przy każdym punkcie podano średnicę X i współrzędną Z. Oś Z jest skierowana w prawo, a X w górę.</>}>
      {() => (
        <g>
          <line x1={m.X(-44)} y1={m.Y(20)} x2={m.X(4)} y2={m.Y(20)} className="stock-out" />
          <T x={m.X(-44)} y={m.Y(20) - 5} cls="t-mut t-sm">pręt ⌀40</T>
          <Walek m={m} pts={[...pts.slice(1, 6), [-44, 15]]} polowa urwany />
          <line x1={m.X(-46)} y1={m.Y(0)} x2={m.X(8)} y2={m.Y(0)} className="axis-c" />
          <Pt x={m.X(0)} y={m.Y(0)} label="W  X0 Z0" pos="se" cls="t-mono t-b t-sm" dot="pt-acc" />
          <Step x={m.X(4)} y={m.Y(3)} n={1} />
          <Pt x={m.X(0)} y={m.Y(9)} label="X18 Z0" pos="e" cls="t-mono t-sm" />
          <Pt x={m.X(-1)} y={m.Y(10)} label="X20 Z−1" pos="n" cls="t-mono t-b t-sm" />
          <Step x={m.X(5)} y={m.Y(12.6)} n={2} />
          <Pt x={m.X(-20)} y={m.Y(10)} label="X20 Z−20" pos="se" cls="t-mono t-b t-sm" />
          <Step x={m.X(-12)} y={m.Y(5)} n={3} />
          <Pt x={m.X(-20)} y={m.Y(14)} label="X28 Z−20" pos="e" cls="t-mono t-sm" />
          <Pt x={m.X(-21)} y={m.Y(15)} label="X30 Z−21" pos="nw" cls="t-mono t-b t-sm" />
          <Step x={m.X(-15)} y={m.Y(17.5)} n={4} />
        </g>
      )}
    </Fig>
  );
}

/* ================= T0.2: promień i średnica ================= */
export function DiaRadius() {
  const m = mapper([-46, 34, -23, 44], [8, 8, 344, 236]);
  const nad = (y: number) => <rect x={m.X(-30)} y={m.Y(y)} width={30 * m.u} height={5 * m.u} className="allow" />;
  return (
    <Fig id="t02dr" code="⌀ / r" title="Współrzędna X jest średnicą" h={252} legend={[["acc", "promień i krawędź skrawająca"], ["cut", "tor ostrza"], "allow", "walek", "noz"]}
      notes={<><Code k="acc">X30 → promień 15</Code><Code k="cut">ap = (40 − 30) / 2 = 5</Code></>}
      caption={<>Na X30 ostrze znajduje się 15 mm od osi obrotu. Przejście z ⌀40 na ⌀30 ma głębokość skrawania 5 mm.</>}>
      {(c) => (
        <g>
          <Walek m={m} pts={[[0, 15], [-30, 15], [-30, 20], [-46, 20]]} urwany />
          {nad(20)}{nad(-15)}
          <line x1={m.X(-46)} y1={m.Y(0)} x2={m.X(32)} y2={m.Y(0)} className="axis-c" />
          <line x1={m.X(0)} y1={m.Y(15)} x2={m.X(23)} y2={m.Y(15)} className="p-ext" />
          <line x1={m.X(0)} y1={m.Y(-15)} x2={m.X(23)} y2={m.Y(-15)} className="p-ext" />
          <Noz typ="zgrubny" tip={[m.X(0), m.Y(15)]} s={m.u} dl={28} />
          <Dim x1={m.X(8)} y1={m.Y(0)} x2={m.X(8)} y2={m.Y(15)} label="r 15" c={c} lside={1} cls="t-mono t-acc t-b" />
          <Dim x1={m.X(21)} y1={m.Y(-15)} x2={m.X(21)} y2={m.Y(15)} lpos={0.3} label="⌀30" c={c} lside={1} cls="t-mono t-b" />
          <Dim x1={m.X(-33)} y1={m.Y(15)} x2={m.X(-33)} y2={m.Y(20)} off={0} label="ap 5" c={c} lside={-1} cls="t-mono t-cut t-b" />
          <line x1={m.X(-32)} y1={m.Y(15)} x2={m.X(0)} y2={m.Y(15)} className="p-cut dashed" />
        </g>
      )}
    </Fig>
  );
}


/* ================= T0.2: przykład — dwa przejścia ================= */
export function TwoPasses() {
  const R: [number, number, number, number] = [-25, 9, 9, 23];
  const m = mapper(R, [10, 8, 340, 214]);
  return (
    <Fig id="t02tp" code="ap" title="Z ⌀40 na ⌀30 w dwóch przejściach" h={232} legend={["cut", "allow", "walek"]}
      notes={<><Code k="cut">1. przejście: X35., ap 2,5</Code><Code k="cut">2. przejście: X30., ap 2,5</Code></>}
      caption={<>Powiększony fragment pręta przy jego powierzchni. Każde przejście ma głębokość 2,5 mm i zmniejsza średnicę o 5 mm.</>}>
      {(c) => (
        <g>
          <Walek m={m} pts={[[0, 15], [-20, 15], [-20, 20], [-25, 20]]} polowa od={9} urwany />
          <rect x={m.X(-20)} y={m.Y(20)} width={20 * m.u} height={2.5 * m.u} className="allow" opacity={0.9} />
          <rect x={m.X(-20)} y={m.Y(17.5)} width={20 * m.u} height={2.5 * m.u} className="allow" opacity={0.45} />
          <line x1={m.X(6)} y1={m.Y(17.5)} x2={m.X(-20) + 3} y2={m.Y(17.5)} className="p-cut thick" markerEnd={c.a("cut")} />
          <line x1={m.X(6)} y1={m.Y(15)} x2={m.X(-20) + 3} y2={m.Y(15)} className="p-cut thick" markerEnd={c.a("cut")} />
          <T x={m.X(6.3)} y={m.Y(17.5) - 5} cls="t-mono t-cut t-b t-sm">X35.</T>
          <T x={m.X(6.3)} y={m.Y(15) - 5} cls="t-mono t-cut t-b t-sm">X30.</T>
          <Step x={m.X(-10)} y={m.Y(18.75)} n={3} />
          <Step x={m.X(-10)} y={m.Y(16.25)} n={4} />
          <line x1={m.X(-22.5)} y1={m.Y(15)} x2={m.X(-22.5)} y2={m.Y(20)} className="p-dim" markerStart={c.a("dim")} markerEnd={c.a("dim")} />
          <T x={m.X(-21.8)} y={m.Y(17.5) + 4} cls="t-mono t-b t-sm">5</T>
          <Step x={m.X(-22.5)} y={m.Y(21.8)} n={1} />
          <T x={m.X(-3)} y={m.Y(21.4) + 4} anchor="end" cls="t-mono t-sm">2,5 + 2,5</T>
          <Step x={m.X(-1)} y={m.Y(21.4)} n={2} />
          <T x={m.X(-12)} y={m.Y(12) + 4} anchor="middle" cls="t-mut t-sm">czop ⌀30</T>
          <line x1={m.X(0)} y1={m.Y(9)} x2={m.X(0)} y2={m.Y(22.5)} className="p-cons" strokeDasharray="3 3" />
          <T x={m.X(0.5)} y={m.Y(9.4)} cls="t-mut t-sm">Z0</T>
        </g>
      )}
    </Fig>
  );
}

/* ================= T0.2: faza na średnicy ================= */
export function DiaChamfer() {
  const R: [number, number, number, number] = [-5, 3, 6.5, 12];
  const m = mapper(R, [30, 8, 300, 196]);
  return (
    <Fig id="t02ch" code="1×45°" title="Faza 1 × 45° w zapisie średnicowym" h={220} legend={["cut", "walek"]}
      notes={<><Code k="cut">X18. Z0. → X20. Z-1.</Code></>}
      caption={<>Faza ma 1 mm długości i 1 mm w kierunku promieniowym. Średnica rośnie na niej z 18 do 20 mm.</>}>
      {(c) => (
        <g>
          <Walek m={m} pts={[[0, 9], [-1, 10], [-5, 10]]} polowa od={6.5} urwany />
          <line x1={m.X(0)} y1={m.Y(9)} x2={m.X(-1)} y2={m.Y(10)} className="p-cut thick" />
          <Pt x={m.X(0)} y={m.Y(9)} label="X18 Z0" pos="e" cls="t-mono t-b" />
          <Pt x={m.X(-1)} y={m.Y(10)} label="X20 Z−1" pos="nw" cls="t-mono t-b" />
          <line x1={m.X(0)} y1={m.Y(9)} x2={m.X(0)} y2={m.Y(10.75)} className="p-ext" />
          <line x1={m.X(-1)} y1={m.Y(10)} x2={m.X(2.2)} y2={m.Y(10)} className="p-ext" />
          <line x1={m.X(-1)} y1={m.Y(10)} x2={m.X(-1)} y2={m.Y(10.75)} className="p-ext" />
          <line x1={m.X(1.75)} y1={m.Y(9)} x2={m.X(2.2)} y2={m.Y(9)} className="p-ext" />
          <Dim x1={m.X(-1)} y1={m.Y(10.65)} x2={m.X(0)} y2={m.Y(10.65)} label="1" c={c} cls="t-mono" />
          <Dim x1={m.X(2.05)} y1={m.Y(9)} x2={m.X(2.05)} y2={m.Y(10)} label="1" c={c} lside={1} cls="t-mono" />
        </g>
      )}
    </Fig>
  );
}

/* ================= T0.3: zero maszyny i zero detalu ================= */
export function LatheZero() {
  const m = mapper([-206, 46, -80, 66], [8, 8, 344, 212]);
  return (
    <Fig id="t03zr" code="M W" title="Punkt zerowy maszyny i przedmiotu" h={228} legend={[["acc", "punkty zerowe i przesunięcie"], "walek", "noz"]}
      caption={<>Oba punkty leżą na osi obrotu. Odległość między nimi w osi Z zależy od wysięgu pręta z uchwytu.</>}>
      {(c) => (
        <g>
          <Walek m={m} pts={PRET(-112)} />
          <Uchwyt m={m} z={-70} r={20} rMax={50} />
          <line x1={m.X(-206)} y1={m.Y(0)} x2={m.X(46)} y2={m.Y(0)} className="axis-c" />
          <Noz typ="zgrubny" tip={[m.X(0), m.Y(12)]} s={m.u} dl={46} kraw={0} />
          <Pt x={m.X(-198)} y={m.Y(0)} label="M" pos="nw" cls="t-acc t-b" dot="pt-acc" />
          <Pt x={m.X(0)} y={m.Y(0)} label="W" pos="se" cls="t-acc t-b" dot="pt-acc" />
          <line x1={m.X(-198)} y1={m.Y(-50)} x2={m.X(-198)} y2={m.Y(-64)} className="p-ext" />
          <line x1={m.X(0)} y1={m.Y(-20)} x2={m.X(0)} y2={m.Y(-64)} className="p-ext" />
          <Dim x1={m.X(-198)} y1={m.Y(-61)} x2={m.X(0)} y2={m.Y(-61)} label="przesunięcie Z (G54)" c={c} lside={1} cls="t-acc t-b" />
          <T x={m.X(-3)} y={m.Y(46)} anchor="end" cls="t-mut">dotyk czoła</T>
          <T x={m.X(-152)} y={m.Y(30)} anchor="middle" cls="t-sm">uchwyt</T>
          <T x={m.X(-36)} y={m.Y(0) - 6} anchor="middle" cls="t-sm t-b">pręt</T>
        </g>
      )}
    </Fig>
  );
}


/* ================= T0.3: przykład — ustawienie Z0 ================= */
export function FaceTouch() {
  const m = mapper([-44, 36, -9, 43], [8, 8, 344, 224]);
  const raw = [-9, -5, -1, 2].map((r, i) => `${m.X(i % 2 ? 0.9 : 0.4)},${m.Y(r)}`).join(" ");
  return (
    <Fig id="t03ft" code="Z0" title="Zapis Z0 na splanowanym czole" h={240} legend={[["cut", "ruch planowania"], ["acc", "wartość zapisana w G54"], "walek", "noz"]}
      znak="przykład" znakOpis="Położenie maszynowe −312,4 jest przykładowe. Na innej maszynie i przy innym wysięgu pręta wartość będzie inna."
      notes={<><Code k="acc">G54 Z = −312,4 (położenie maszynowe)</Code></>}
      caption={<>Nóż usuwa z czoła nierówną warstwę. Współrzędna Z, na której ją usunął, staje się punktem Z0.</>}>
      {(c) => (
        <g>
          <Walek m={m} pts={PRET(-44)} polowa od={-9} urwany />
          <rect x={m.X(0)} y={m.Y(2)} width={0.6 * m.u} height={11 * m.u} className="allow" />
          <polyline points={raw} className="p-con" fill="none" />
          <line x1={m.X(-44)} y1={m.Y(0)} x2={m.X(36)} y2={m.Y(0)} className="axis-c" />
          <Noz typ="zgrubny" tip={[m.X(0), m.Y(2)]} s={m.u} dl={38} kraw={2} />
          <line x1={m.X(0)} y1={m.Y(27)} x2={m.X(0)} y2={m.Y(2) - 3} className="p-cut thick" markerEnd={c.a("cut")} />
          <Step x={m.X(-4)} y={m.Y(23)} n={1} />
          <T x={m.X(3)} y={m.Y(-5)} cls="t-mut t-sm">naddatek ok. 0,5</T>
          <Step x={m.X(-41)} y={m.Y(33)} n={2} />
          <T x={m.X(-38)} y={m.Y(33) + 4} cls="t-mono t-sm">Z masz. −312,4</T>
          <Step x={m.X(-41)} y={m.Y(27)} n={3} />
          <T x={m.X(-38)} y={m.Y(27) + 4} cls="t-mono t-acc t-b t-sm">G54 Z −312,4</T>
          <Pt x={m.X(0)} y={m.Y(0)} label="W" pos="sw" cls="t-acc t-b" dot="pt-acc" />
          <Step x={m.X(-10)} y={m.Y(-6)} n={4} />
          <T x={m.X(-13)} y={m.Y(-6) + 4} anchor="end" cls="t-mono t-sm">Z0 = czoło</T>
          <T x={m.X(-22)} y={m.Y(10) + 4} anchor="middle" cls="t-b">pręt ⌀40</T>
        </g>
      )}
    </Fig>
  );
}

/* ================= T0.3: głowica przednia i tylna ================= */
function Turret({ x0, rear }: { x0: number; rear: boolean }) {
  const u = 1.55, v = rear ? 1 : -1, y0 = rear ? 156 : 72;
  const m = { X: (z: number) => x0 + (z + 72) * u, Y: (r: number) => y0 - r * u, u };
  return (
    <g>
      <Walek m={m} pts={PRET(-72)} urwany />
      <Uchwyt m={m} z={-46} r={20} rMax={27} lewo={-72} />
      <line x1={m.X(-72)} y1={m.Y(0)} x2={m.X(40)} y2={m.Y(0)} className="axis-c" />
      <Noz typ="zgrubny" tip={[m.X(4), m.Y(v * 22)]} s={u} dl={42} kraw={0} przod={!rear} />
      <line x1={m.X(-14)} y1={m.Y(0)} x2={m.X(-14)} y2={m.Y(v * 46)} className="p-acc thick" markerEnd="url(#t03tu-a-acc)" />
      <T x={m.X(-18)} y={m.Y(v * 42) + 4} anchor="end" cls="t-acc t-b">X+</T>
      <T x={x0 + 84} y={18} anchor="middle" cls="t-b">{rear ? "głowica tylna" : "głowica przednia"}</T>
      <T x={x0 + 84} y={222} anchor="middle" cls="t-mut">{rear ? "nóż za osią" : "nóż po stronie operatora"}</T>
    </g>
  );
}
export function TurretPosition() {
  return (
    <Fig id="t03tu" code="X±" title="Głowica przednia i tylna, widok z góry" h={232} legend={[["acc", "kierunek X+"], "walek", "noz"]}
      notes={<Code k="con">operator znajduje się u dołu rysunku</Code>}
      caption={<>Kierunek X+ prowadzi od osi obrotu w stronę noża. Przy głowicy przedniej jest skierowany do operatora, a przy tylnej od operatora.</>}>
      {() => <g><Turret x0={4} rear={false} /><Turret x0={184} rear /></g>}
    </Fig>
  );
}

export const t0Figs = {
  "t01-machine": () => <LatheMachine />,
  "t01-axes": () => <LatheAxes />,
  "t01-part": () => <LathePart />,
  "t01-pts": () => <ContourPoints />,
  "t02-dia": () => <DiaRadius />,
  "t02-pass": () => <TwoPasses />,
  "t02-chamfer": () => <DiaChamfer />,
  "t03-zero": () => <LatheZero />,
  "t03-touch": () => <FaceTouch />,
  "t03-turret": () => <TurretPosition />,
};
