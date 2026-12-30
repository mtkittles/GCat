import { Code, Dim, Fig, T } from "@/components/fig";
import { FrezPion, Zespol } from "@/components/fig-narzedzia";
import { Urwanie } from "@/components/fig-tokarka";
import { SzczekaGlebokosc } from "@/components/figs-lazy";

/* Rysunki lekcji wstępnych (moduł P, issue #31 §6): budowa frezarki, zespół narzędziowy, ustawienie. */

/* ================= P.1 — frezarka: dwie budowy, ten sam ruch główny ================= */
/**
  Przestrzeń robocza z boku (oś Y poziomo, X prostopadle do rysunku), jedna skala dla obu maszyn.
  A (Haas VF-2, rysunek układu 1/2023): stół 356 mm w Y, oś wrzeciona 432 mm od osłony stojaka, rowki teowe co 125 mm.
  B (Chiron FZ 18): stół 450 mm, wysięg wrzeciona 435 mm. Wrzeciennik, suport, stojak i imadło poglądowe.
*/
function Przestrzen({ y0, b, c }: { y0: number; b?: boolean; c: { a: (k: "acc") => string } }) {
  const k = 0.36, x = 96, yN = y0 + 84, yS = yN + 220 * k, w = (b ? 450 : 356) * k, xs = x + (b ? 435 : 432) * k;
  const X = (mm: number) => Math.round((x + mm * k) * 10) / 10, os = (cx: number, cy: number) => <g><circle cx={cx} cy={cy} r={6} className="p-acc" fill="none" /><circle cx={cx} cy={cy} r={1.8} className="pt-acc" /></g>;
  return (
    <g>
      {/* stojak i wrzeciennik */}
      <path d={`M${xs + 12} ${y0 + 20}V${yS + (b ? 24 : 50)}H${xs + 86}V${y0 + 20}`} className="mch" />
      <Urwanie x1={xs + 12} y1={y0 + 20} x2={xs + 86} y2={y0 + 20} />
      <path d={`M${X(-120)} ${y0 + 26}H${xs + 12}V${yN - 14}H${X(130)}L${X(60)} ${yN - 6}H${X(-60)}L${X(-120)} ${yN - 22}Z`} className="mch" />
      <Zespol x={x} yN={yN} s={k} L={102} d={12} opr="er" wrz={7} />
      <path d={`M${x - 18} ${yN - 26} a 18 6 0 1 0 36 0`} className="p-acc" fill="none" markerEnd={c.a("acc")} />
      {/* imadło z płytką 80 × 50 × 20 */}
      <path d={`M${X(-120)} ${yS}V${yS - 16}H${X(-70)}V${yS - 28}H${X(-25)}V${yS - 20}H${X(25)}V${yS - 28}H${X(70)}V${yS - 16}H${X(120)}V${yS}Z`} className="clamp" />
      <rect x={X(-25)} y={yS - 30} width={50 * k} height={20 * k} className="p-con plyta" />
      {/* stół z rowkami teowymi, pod nim suport albo podstawa */}
      <path d={`M${x - w / 2} ${yS}${[-125, 0, 125].map((v) => `H${X(v - 8)}V${yS + 5}H${X(v - 15)}V${yS + 10}H${X(v + 15)}V${yS + 5}H${X(v + 8)}V${yS}`).join("")}H${x + w / 2}V${yS + 24}H${x - w / 2}Z`} className="mch-stol" />
      {b ? <path d={`M${x - w / 2 + 8} ${yS + 24}H${x + w / 2 - 8}V${yS + 50}H${x - w / 2 + 8}Z`} className="mch" />
        : <path d={`M${X(-140)} ${yS + 24}H${X(140)}V${yS + 46}H${X(-140)}Z`} className="mch" />}
      <rect x={16} y={yS + 50} width={xs + 86 - 16} height={12} className="clamp" />
      {b && <><rect x={xs + 2} y={yS + 24} width={94} height={22} className="mch-stol" /><path d={`M${xs + 2} ${yS + 48}H${xs + 96}`} className="p-ext" /></>}
      {/* ruchy */}
      <line x1={xs + 26} y1={yN + 2} x2={xs + 26} y2={y0 + 44} className="p-acc thick" markerStart={c.a("acc")} markerEnd={c.a("acc")} />
      <T x={xs + 34} y={y0 + 60} cls="t-acc t-b">Z</T>
      {b ? <>
        <line x1={xs + 18} y1={yS + 6} x2={xs + 56} y2={yS + 6} className="p-acc thick" markerStart={c.a("acc")} markerEnd={c.a("acc")} />
        <T x={xs + 37} y={yS - 2} anchor="middle" cls="t-acc t-b">Y</T>
        {os(xs + 70, yS + 6)}<T x={xs + 70} y={yS - 6} anchor="middle" cls="t-acc t-b">X</T>
      </> : <>
        <line x1={x - 40} y1={yS + 35} x2={x + 6} y2={yS + 35} className="p-acc thick" markerStart={c.a("acc")} markerEnd={c.a("acc")} />
        <T x={x + 12} y={yS + 39} cls="t-acc t-b">Y</T>
        {os(X(150), yS + 17)}<T x={X(150) - 10} y={yS + 21} anchor="end" cls="t-acc t-b">X</T>
      </>}
      {/* nazwy */}
      <T x={16} y={y0 + 14} cls="t-b">{b ? "B: ruchomy stojak" : "A: stół krzyżowy"}</T>
      <T x={X(230)} y={y0 + 46} anchor="middle" cls="t-sm">wrzeciennik</T>
      <T x={xs + 60} y={yN + 30} anchor="middle" cls="t-sm">stojak</T>
      <T x={X(150)} y={yN + 24} cls="t-sm">oprawka i frez</T>
      <T x={X(135)} y={yS - 14} cls="t-sm">imadło</T>
      <T x={X(-100)} y={yS + 20} anchor="middle" cls="t-sm">stół</T>
      {!b && <T x={X(148)} y={yS + 41} cls="t-sm t-mut">suport</T>}
      {b && <T x={x} y={yS + 41} anchor="middle" cls="t-sm t-mut">stół nieruchomy</T>}
    </g>
  );
}

export function MillMachine() {
  return (
    <Fig id="p1mill" code="XYZ" title="Frezarka pionowa z boku: dwie budowy, ten sam tor" h={476} legend={["acc", "plyta"]}
      notes={<><Code k="con">ruch główny: obrót wrzeciona z narzędziem</Code><Code k="acc">A: stół w X, suport w Y, wrzeciennik w Z</Code><Code k="acc">B: stojak w X i Y, wrzeciennik w Z</Code></>}
      caption={<>W maszynie <b>A</b> przesuwa się stół z płytką, a w maszynie <b>B</b> stojak z frezem, ale ruch freza względem płytki jest taki sam. Oś X jest prostopadła do rysunku, a X+ jest skierowana w stronę patrzącego.</>}
      znak="uproszczony" znakOpis="Proporcje przestrzeni roboczej pochodzą z kart dwóch maszyn. Korpusy i imadło są uproszczone.">
      {(c) => <g><Przestrzen y0={4} c={c} /><line x1={12} y1={237} x2={348} y2={237} className="p-cons" /><Przestrzen y0={242} b c={c} /></g>}
    </Fig>
  );
}

/* ================= P.2 — zespół narzędziowy: punkt prowadzony a cała bryła ================= */
export function ToolAssembly() {
  const s = 1.5, x = 170, yN = 58, L = 102, yT = yN + L * s, yO = yN + 70 * s;   // oprawka ER32 na stożku 40, frez ⌀10 z chwytem wsuniętym 40 mm
  return (
    <Fig id="p2asm" code="L ⌀" title="Zespół narzędziowy we wrzecionie: długość L i wysięg" h={262} legend={["acc", "dim", "cons"]}
      notes={<><Code k="acc">punkt programowany: oś freza, płaszczyzna czoła</Code><Code k="dim">L: od płaszczyzny odniesienia N</Code><Code k="dim">wysięg: od czoła oprawki</Code></>}
      caption={<>Współrzędne w programie określają położenie pomarańczowego punktu na osi freza. Przeszkody musi minąć cały zespół, także oprawka szersza od freza.</>}
      znak="uproszczony" znakOpis="W kursie płaszczyzna odniesienia N leży na czole wrzeciona. Pominięto szczelinę, która przy stożku 7:24 zostaje między czołem wrzeciona a kołnierzem oprawki.">
      {(c) => (
        <g>
          <Zespol x={x} yN={yN} s={s} L={L} opr="er" wrz={46} />
          <line x1={90} y1={yN} x2={250} y2={yN} className="p-acc thick" />
          <T x={256} y={yN + 4} cls="t-acc t-b">N</T>
          <T x={256} y={yN + 18} cls="t-sm t-mut">odniesienie L</T>
          <line x1={48} y1={yT} x2={x - 8} y2={yT} className="p-cons" />
          <line x1={x + 8} y1={yT} x2={234} y2={yT} className="p-cons" />
          <line x1={x + 32} y1={yO} x2={234} y2={yO} className="p-cons" />
          <line x1={x - 7.5} y1={yT} x2={x - 7.5} y2={246} className="p-cons" />
          <line x1={x + 7.5} y1={yT} x2={x + 7.5} y2={246} className="p-cons" />
          <Dim c={c} x1={52} y1={yN} x2={52} y2={yT} label="L" lside={-1} />
          <Dim c={c} x1={230} y1={yO} x2={230} y2={yT} label="wysięg" lside={1} />
          <Dim c={c} x1={x - 7.5} y1={242} x2={x + 7.5} y2={242} label="⌀" />
          <line x1={x} y1={4} x2={x} y2={yT + 14} className="p-cons" strokeDasharray="8 3 2 3" />
          <circle cx={x} cy={yT} r={3.4} className="pt-acc" />
          <T x={x + 14} y={yT + 18} cls="t-acc t-b t-sm">punkt programowany</T>
          <T x={244} y={32} cls="t-sm">wrzeciono</T>
          <T x={216} y={yN + 62} cls="t-sm">oprawka</T>
          <T x={x - 14} y={yO + 11} anchor="end" cls="t-sm">część chwytowa</T>
          <T x={x - 14} y={yO + 34} anchor="end" cls="t-sm">część robocza</T>
        </g>
      )}
    </Fig>
  );
}

/* ================= P.3 — ustawienie: zero, imadło, prześwit ================= */
export function SetupSide() {
  const k = 2.6, X = (x: number) => 74 + x * k, Y = (z: number) => 18 + (46 - z) * k;
  const jaw = (x0: number) => <rect x={X(x0)} y={Y(-6)} width={12 * k} height={22 * k} className="clamp" />;
  return (
    <Fig id="p3set" code="W" title="Płytka w imadle: zero, szczęki i głębokość (rzut XZ, widok z przodu)" h={236} legend={["acc", "dim", "plyta", "bad"]}
      notes={<><Code k="acc">W: lewy przedni narożnik górnej powierzchni</Code><Code k="dim">górna powierzchnia szczęk: Z−6</Code><Code k="bad">Z−8: kolizja ze szczęką</Code></>}
      caption={<>Szczęki obejmują dolne 14 mm płytki 80 × 50 × 20 mm. Po lewej frez ⌀12 na Z−5 przechodzi 1 mm nad szczęką, a po prawej na Z−8 zderza się z nią.</>}>
      {(c) => (
        <g>
          <rect x={X(-12)} y={Y(-28)} width={104 * k} height={4 * k} className="clamp" />
          {jaw(-12)}{jaw(80)}
          {/* podkładki między dnem płytki (Z−20) a dnem imadła (Z−28) */}
          <rect x={X(1)} y={Y(-20)} width={10 * k} height={8 * k} className="holder" />
          <rect x={X(69)} y={Y(-20)} width={10 * k} height={8 * k} className="holder" />
          <T x={X(40)} y={Y(-24) + 4} anchor="middle" cls="t-sm t-mut">podkładki</T>
          <rect x={X(0)} y={Y(0)} width={80 * k} height={20 * k} className="p-con plyta" />
          <line x1={X(-14)} y1={Y(-6)} x2={X(104)} y2={Y(-6)} className="p-cons" />
          <T x={X(6)} y={Y(-6) - 4} cls="t-mono t-sm t-mut">szczęki od Z−6</T>

          <FrezPion x={X(-6)} yTip={Y(-5)} d={12 * k} lc={26 * k} ch={19 * k} />
          <line x1={X(-6)} y1={Y(44)} x2={X(-6)} y2={Y(-7)} className="p-cons" strokeDasharray="6 3 2 3" />
          <T x={X(-14)} y={Y(-5) + 4} anchor="end" cls="t-mono t-sm t-acc">Z−5</T>

          <FrezPion x={X(86)} yTip={Y(-8)} d={12 * k} lc={26 * k} ch={19 * k} opacity={.65} />
          <rect x={X(80)} y={Y(-6)} width={12 * k} height={2 * k} style={{ fill: "color-mix(in srgb, var(--red) 55%, transparent)", stroke: "var(--red)" }} />
          <T x={X(94)} y={Y(-8) + 4} cls="t-mono t-sm t-bad">Z−8</T>

          <circle cx={X(0)} cy={Y(0)} r={3.4} className="pt-acc" />
          <T x={X(2)} y={Y(0) - 6} cls="t-acc t-b">W</T>
          <Dim c={c} x1={X(62)} y1={Y(0)} x2={X(62)} y2={Y(-20)} label="20" lside={1} />
          <Dim c={c} x1={X(107)} y1={Y(-6)} x2={X(107)} y2={Y(-20)} label="14" lside={1} />
          <T x={X(-6)} y={Y(-28) + 16} anchor="middle" cls="t-sm t-mut">szczęka</T>
          <T x={X(86)} y={Y(-28) + 16} anchor="middle" cls="t-sm t-mut">szczęka</T>
          <T x={X(-6)} y={Y(44) - 4} anchor="middle" cls="t-sm">frez ⌀12</T>
        </g>
      )}
    </Fig>
  );
}

export const pFigs = {
  "p1-mill": () => <MillMachine />,
  "p2-assembly": () => <ToolAssembly />,
  "p3-setup": () => <SetupSide />,
  "p3-glebokosc": () => <SzczekaGlebokosc />,
};
