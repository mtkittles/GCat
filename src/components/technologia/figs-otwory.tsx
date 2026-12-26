import type { ReactNode } from "react";
import { Dim, Fig, Step, T } from "@/components/fig";
import { Wiertlo, FrezGwintPion, Ostrza, RozwiertakCzolo, RozwiertakPion } from "@/components/fig-narzedzia";
import { NARZEDZIA } from "@/lib/frezy2d";
import { CyklRozwiercania, CykleWiercenia, DalejOtwor, EtapyG76, FazaPoWierceniu, GlebokoscWiertla, GlowiceWytaczarskie, KatyNawiertaka, NastawaSkali, PomiarH7, PosuwGwintowania, PredkoscPlytek, PrzejscieRozwiercania, PrzekrojGwintu, PrzesuniecieWiertla, RodzajeGwintownikow, TorFrezaGwint, WarstwaNaddatku } from "@/components/figs-lazy";

/*
  Rysunki V3.1b (dział Narzędzia: otwory) — styl jak figs-frezy.tsx: szerokość 360, materiał kreskowany,
  narzędzie w szarościach, krawędź skrawająca kolorem parametru. Proporcje poglądowe; wartości liczbowe
  tylko w treści artykułu, ze źródłem. Numery części (`Step`) objaśnia lista pod rysunkiem w MDX.
*/

const rad = (d: number) => (d * Math.PI) / 180;
const at = (cx: number, cy: number, r: number, deg: number): [number, number] => [cx + r * Math.cos(rad(deg)), cy - r * Math.sin(rad(deg))];
const arc = (cx: number, cy: number, r: number, a0: number, a1: number) => {
  const [x0, y0] = at(cx, cy, r, a0), [x1, y1] = at(cx, cy, r, a1);
  return `M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 0 ${x1.toFixed(1)} ${y1.toFixed(1)}`;
};
const P = (pts: [number, number][]) => pts.map(([x, y], i) => `${i ? "L" : "M"} ${x.toFixed(1)} ${y.toFixed(1)}`).join(" ") + " Z";

/* ================= wiertło kręte — budowa: widok z boku i od czoła ================= */
export function TwistDrill() {
  const { d, L, lc, kat } = NARZEDZIA.wiertlo10, u = 2.25; // DIN 338, ⌀10, px na mm
  const ax = 70, rb = (d / 2) * u, rs = rb, x0 = 14;       // oś, promień, koniec chwytu
  const tip = x0 + L * u, x1 = tip - lc * u, x2 = tip - rb / Math.tan(rad(kat / 2)); // wierzchołek, początek rowków, naroża
  const top = ax - rb, bot = ax + rb;
  // widok od czoła
  const cx = 268, cy = 182, R = 34, w = 5;
  const ex = Math.sqrt(R * R - w * w);
  return (
    <Fig id="two" code="wiertło" title="Wiertło kręte — budowa" h={236} legend={[["acc", "krawędź skrawająca"], "cons"]}
      caption={<>U góry widok z boku, u dołu z prawej widok od czoła. Wiertło ⌀10 w skali, długości i chwyt według DIN 338.</>}>
      {(c) => (
        <g>
          <line x1={8} y1={ax} x2={tip + 24} y2={ax} className="axis-c" />
          {/* chwyt, część robocza z rowkami i stożek ostrza — biblioteka rysunków */}
          <Wiertlo id="two" x0={x0} xTip={tip} y={ax} d={2 * rb} lc={x2 - x1} phi={kat} dCh={2 * rs} />
          <line x1={x2} y1={top} x2={tip} y2={ax} className="p-acc thick" />
          <line x1={x2} y1={bot} x2={tip} y2={ax} className="p-acc thick" />
          {/* kąt wierzchołkowy */}
          <path d={arc(tip, ax, 30, 180 - 59, 180 + 59)} className="p-dim" />
          <T x={tip - 36} y={ax + 4} anchor="end" cls="t-acc t-b">φ</T>
          {/* odnośniki widoku z boku */}
          <line x1={64} y1={34} x2={64} y2={ax - rs} className="p-ext" /><Step x={64} y={26} n={1} />
          <line x1={150} y1={34} x2={150} y2={top} className="p-ext" /><Step x={150} y={26} n={2} />
          <line x1={222} y1={104} x2={212} y2={bot - 4} className="p-ext" /><Step x={224} y={112} n={3} />
          <line x1={330} y1={42} x2={x2 + 4} y2={top + 5} className="p-ext" /><Step x={332} y={34} n={4} />
          <Dim c={c} x1={x1 + 22} y1={top} x2={x1 + 22} y2={bot} label="D" lside={1} />

          {/* widok od czoła */}
          <circle cx={cx} cy={cy} r={R} className="cutter" />
          <path d={`M ${cx + w * 0.6} ${cy - w} L ${cx + ex} ${cy - w} A ${R} ${R} 0 0 1 ${at(cx, cy, R, -70)[0].toFixed(1)} ${at(cx, cy, R, -70)[1].toFixed(1)} Q ${cx + 6} ${cy + 14} ${cx + w * 0.6} ${cy - w} Z`} className="holder" />
          <path d={`M ${cx - w * 0.6} ${cy + w} L ${cx - ex} ${cy + w} A ${R} ${R} 0 0 1 ${at(cx, cy, R, 110)[0].toFixed(1)} ${at(cx, cy, R, 110)[1].toFixed(1)} Q ${cx - 6} ${cy - 14} ${cx - w * 0.6} ${cy + w} Z`} className="holder" />
          <line x1={cx + w * 0.6} y1={cy - w} x2={cx + ex} y2={cy - w} className="p-acc thick" />
          <line x1={cx - w * 0.6} y1={cy + w} x2={cx - ex} y2={cy + w} className="p-acc thick" />
          <line x1={cx - w * 0.6} y1={cy + w} x2={cx + w * 0.6} y2={cy - w} className="p-sym thick" />
          <circle cx={cx} cy={cy} r={w + 3} className="p-cons" />
          <path d={arc(cx, cy, R, 8, 26)} className="p-sym thick" />
          <path d={arc(cx, cy, R, 188, 206)} className="p-sym thick" />
          {/* odnośniki widoku od czoła */}
          <line x1={210} y1={146} x2={cx - 2} y2={cy - 2} className="p-ext" /><Step x={202} y={140} n={5} />
          <line x1={330} y1={150} x2={at(cx, cy, R, 18)[0]} y2={at(cx, cy, R, 18)[1]} className="p-ext" /><Step x={336} y={144} n={6} />
          <line x1={214} y1={222} x2={cx - 4} y2={cy + w + 3} className="p-ext" /><Step x={206} y={224} n={7} />
          <T x={150} y={190} anchor="middle" cls="t-sm t-mut">widok od czoła</T>
          <line x1={186} y1={186} x2={cx - R - 4} y2={cy} className="p-cons" />
        </g>
      )}
    </Fig>
  );
}

/* ================= wiertło z płytkami: widok od czoła i zakresy promienia ================= */
export function InsertDrill() {
  const cx = 96, cy = 112, R = 66, k1 = 0.56, k0 = 0.44;   // płytka środkowa: oś → k1·R; obwodowa: k0·R → R
  const hb = 7;
  const fl1 = at(cx, cy, R * 0.62, 58), fl2 = at(cx, cy, R * 0.62, 238);
  const x0 = 210, x1 = 340, X = (f: number) => x0 + (x1 - x0) * f;
  return (
    <Fig id="twp" code="wiertło" title="Wiertło z płytkami — dwie płytki dzielą promień" h={236}
      legend={[["acc", "krawędź skrawająca i jej zakres"], ["cons", "zakładka zakresów"]]}
      caption={<>Z lewej widok od czoła: płytka środkowa skrawa od osi, a obwodowa, po drugiej stronie osi, do pełnej średnicy. Z prawej zakresy promienia obu płytek; kształty poglądowe.</>}>
      {(c) => (
        <g>
          <defs>
            <mask id="twp-m">
              <rect x={0} y={0} width={360} height={236} fill="white" />
              <circle cx={fl1[0]} cy={fl1[1]} r={R * 0.44} fill="black" />
              <circle cx={fl2[0]} cy={fl2[1]} r={R * 0.44} fill="black" />
            </mask>
          </defs>
          <circle cx={cx} cy={cy} r={R} className="p-cons" fill="none" />
          <circle cx={cx} cy={cy} r={R} className="holder" mask="url(#twp-m)" />
          <line x1={cx - R - 10} y1={cy} x2={cx + R + 10} y2={cy} className="axis-c" />
          <line x1={cx} y1={cy - R - 10} x2={cx} y2={cy + R + 10} className="axis-c" />
          {/* płytka środkowa: od osi (z małym przejściem) w prawo, na czole rowka górnego */}
          <rect x={cx - 3} y={cy - hb - 2} width={R * k1 + 3} height={hb} className="cutter" />
          <line x1={cx - 3} y1={cy - 2} x2={cx + R * k1} y2={cy - 2} className="p-acc thick" />
          {/* płytka obwodowa: od k0·R do R, po drugiej stronie osi, na czole rowka dolnego */}
          <rect x={cx - R} y={cy + 2} width={R * (1 - k0)} height={hb} className="cutter" />
          <line x1={cx - R} y1={cy + 2} x2={cx - R * k0} y2={cy + 2} className="p-acc thick" />
          {/* kanały chłodziwa */}
          {[at(cx, cy, R * 0.5, 150), at(cx, cy, R * 0.5, 330)].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={4.5} className="p-sym" fill="none" />)}
          <path d={arc(cx, cy, R + 12, 100, 150)} className="rot" markerEnd={c.a("dim")} />
          {/* zakresy promienia */}
          <T x={X(0)} y={70} anchor="middle" cls="t-sm t-mut">oś</T>
          <T x={X(1)} y={70} anchor="middle" cls="t-sm t-mut">D/2</T>
          <line x1={X(0)} y1={76} x2={X(0)} y2={170} className="p-cons" />
          <line x1={X(1)} y1={76} x2={X(1)} y2={170} className="p-cons" />
          <rect x={X(0)} y={92} width={X(k1) - X(0)} height={16} className="p-fill-acc" />
          <rect x={X(k0)} y={124} width={X(1) - X(k0)} height={16} className="p-fill-acc" />
          <rect x={X(k0)} y={86} width={X(k1) - X(k0)} height={60} className="p-cons" fill="none" />
          <Step x={X(0) - 12} y={100} n={1} />
          <Step x={X(1) + 12} y={132} n={2} />
          <T x={(X(k0) + X(k1)) / 2} y={162} anchor="middle" cls="t-sm t-mut">zakładka</T>
          {/* odnośniki: 1 środkowa, 2 obwodowa, 3 korpus z rowkami, 4 kanał chłodziwa */}
          <line x1={cx + R * k1 - 6} y1={cy - hb - 2} x2={176} y2={42} className="p-ext" /><Step x={182} y={36} n={1} />
          <line x1={cx - R + 8} y1={cy + hb + 2} x2={22} y2={206} className="p-ext" /><Step x={16} y={212} n={2} />
          <line x1={fl1[0] - 6} y1={fl1[1] + 26} x2={60} y2={26} className="p-ext" /><Step x={54} y={20} n={3} />
          {(() => { const [x, y] = at(cx, cy, R * 0.5, 330); return <><line x1={x + 4} y1={y + 3} x2={176} y2={206} className="p-ext" /><Step x={182} y={212} n={4} /></>; })()}
          <Dim c={c} x1={cx - R} y1={cy + R + 22} x2={cx + R} y2={cy + R + 22} label="D" lside={-1} />
        </g>
      )}
    </Fig>
  );
}

/* ================= nawiertak NC i nawiertak do nakiełków ================= */
export function SpotCenterDrill() {
  const N = NARZEDZIA.nakielkowy, u = 2.5, x0 = 20, xe = x0 + N.L * u, y = 60;   // nawiertak A 4 × 10, px na mm
  const R = (N.d / 2) * u, r = (N.d1 / 2) * u, stoz = (R - r) / Math.tan(rad(30)), czub = r / Math.tan(rad(59));
  const pol = (k: 1 | -1): [number, number][] => { const o = k === 1 ? xe : x0; return [[o - k * (N.l1 * u + stoz), y - k * R], [o - k * N.l1 * u, y - k * r], [o - k * czub, y - k * r], [o, y], [o - k * czub, y + k * r], [o - k * N.l1 * u, y + k * r], [o - k * (N.l1 * u + stoz), y + k * R]]; };
  // nakiełek ⌀4 / ⌀8,5 w czole wałka i kieł 60°: styk na stożku
  const v = 3.2, xf = 268, a = 2 * v, b = 4.25 * v, dn = (b - a) / Math.tan(rad(30)), kon = xf + dn + N.l1 * v, ost = xf + b / Math.tan(rad(30));
  return (
    <Fig id="tnw" code="nawiertak" title="Nawiertak do nakiełków i nakiełek" h={112} legend={[["acc", "krawędź skrawająca"], "stock"]}
      caption={<>Nakiełek to cecha przedmiotu, a nawiertak to narzędzie, tu dwustronny A 4 × 10. W formie A według DIN 333 kieł opiera się na stożku 60°.</>}>
      {(c) => (
        <g>
          <path d={P([...pol(1), ...pol(-1)])} className="nt-korpus nt-sam" />
          <path d={P([pol(1)[0], pol(1)[1]]).replace(" Z", "") + P([pol(1)[2], pol(1)[3], pol(1)[4]]).replace(" Z", "") + P([pol(1)[5], pol(1)[6]]).replace(" Z", "")} className="p-acc thick" fill="none" />
          <line x1={x0 - 8} y1={y} x2={xe + 8} y2={y} className="axis-c" />
          <line x1={156} y1={28} x2={xe - 8} y2={y - r} className="p-ext" /><Step x={158} y={20} n={1} />
          <line x1={128} y1={28} x2={xe - N.l1 * u - stoz / 2} y2={y - (R + r) / 2} className="p-ext" /><Step x={126} y={20} n={2} />
          <T x={90} y={98} anchor="middle" cls="t-sm t-mut">nawiertak do nakiełków</T>
          <path d={P([[xf, 24], [344, 24], [344, 96], [xf, 96], [xf, y + b], [xf + dn, y + a], [kon - a / Math.tan(rad(59)), y + a], [kon, y], [kon - a / Math.tan(rad(59)), y - a], [xf + dn, y - a], [xf, y - b]])} fill={c.hatch} className="p-con" />
          <path d={P([[190, y - 20], [ost - 20 / Math.tan(rad(30)), y - 20], [ost - 3, y - 1.7], [ost - 3, y + 1.7], [ost - 20 / Math.tan(rad(30)), y + 20], [190, y + 20]])} className="holder" />
          <line x1={180} y1={y} x2={352} y2={y} className="axis-c" />
          <T x={216} y={98} anchor="middle" cls="t-sm t-mut">kieł</T>
          <T x={318} y={108} anchor="middle" cls="t-sm t-mut">wałek</T>
          <line x1={250} y1={24} x2={xf + dn / 2} y2={y - (a + b) / 2} className="p-ext" /><Step x={246} y={18} n={3} />
        </g>
      )}
    </Fig>
  );
}

/* ================= frez do gwintów: tor po helisie ================= */
export function ThreadMill() {
  // widok z góry: otwór Do, frez D, tor środka o promieniu A = (Do − D)/2
  const cx = 92, cy = 116, Ro = 62, Rt = 46, A = Ro - Rt, Rh = Ro * 14 / 16; // Ro: ⌀16 gwintu, Rh: ⌀14 przed obróbką
  const tx = cx + A, ty = cy;
  // przekrój: ścianki z zarysem gwintu, frez wieloostrzowy dosunięty do lewej ścianki
  const sx = 268, P0 = 14, yt = 40, yb = 194, wl = sx - 52, wr = sx + 52, dep = 8;
  const zig = (x: number, dir: 1 | -1) => {
    let d = "";
    for (let y = yt + 6; y + P0 <= yb; y += P0) d += ` L ${x} ${y} L ${x + dir * dep} ${y + P0 / 2} L ${x} ${y + P0}`;
    return d;
  };
  const tl = wl + dep, tr = tl + 46;    // frez: zęby sięgają dna zarysu lewej ścianki
  return (
    <Fig id="tfg" code="frez do gwintów" title="Frez do gwintów — tor środka po helisie" h={232} legend={["arc", ["cons", "tor środka"], "stock", "dim"]}
      caption={<>Z lewej widok z góry: tor osi freza o promieniu A wokół osi otworu. Z prawej przekrój: w jednym obiegu oś przesuwa się w Z o skok P.</>}>
      {(c) => (
        <g>
          {/* widok z góry */}
          <path d={`M ${cx - Ro - 14} ${cy} a ${Ro + 14} ${Ro + 14} 0 1 0 ${2 * (Ro + 14)} 0 a ${Ro + 14} ${Ro + 14} 0 1 0 ${-2 * (Ro + 14)} 0 Z M ${cx - Rh} ${cy} a ${Rh} ${Rh} 0 1 0 ${2 * Rh} 0 a ${Rh} ${Rh} 0 1 0 ${-2 * Rh} 0 Z`} fill={c.hatch} fillRule="evenodd" className="p-con" />
          <circle cx={cx} cy={cy} r={Ro} className="p-cons" fill="none" />
          <Ostrza x={tx} y={ty} d={2 * Rt} obrot={0} />
          <circle cx={cx} cy={cy} r={A} className="p-cons" />
          <path d={`M ${cx} ${cy} L ${cx + A / 2} ${cy + A / 2} A ${A / 2} ${A / 2} 0 0 0 ${tx} ${ty}`} className="p-arc thick" />
          <path d={arc(cx, cy, A, 0, 300)} className="p-arc" markerEnd={c.a("arc")} />
          <line x1={cx - 3} y1={cy} x2={cx + 3} y2={cy} className="p-sym" /><line x1={cx} y1={cy - 3} x2={cx} y2={cy + 3} className="p-sym" />
          <Dim c={c} x1={cx - Ro} y1={cy - Ro - 26} x2={cx + Ro} y2={cy - Ro - 26} label="Do ⌀16" lside={-1} />
          <line x1={34} y1={56} x2={cx - Rh * 0.707} y2={cy - Rh * 0.707} className="p-ext" /><T x={6} y={52} cls="t-sm t-mut">⌀14 przed obróbką</T>
          <Dim c={c} x1={tx - Rt} y1={cy + Ro + 26} x2={tx + Rt} y2={cy + Ro + 26} label="D" lside={1} />
          <line x1={cx} y1={cy} x2={tx} y2={ty} className="p-dim" /><T x={(cx + tx) / 2} y={cy - 6} anchor="middle" cls="t-sm t-mono">A</T><circle cx={tx} cy={ty} r={2.5} className="p-fill-acc" />
          {/* przekrój: ścianki z zarysem, dno */}
          <path d={`M ${wl - 22} ${yt} L ${wl} ${yt}${zig(wl, -1)} L ${wl} ${yb} L ${wl - 22} ${yb} Z`} fill={c.hatch} className="p-con" />
          <path d={`M ${wr + 22} ${yt} L ${wr} ${yt}${zig(wr, 1)} L ${wr} ${yb} L ${wr + 22} ${yb} Z`} fill={c.hatch} className="p-con" />
          <rect x={wl - 22} y={yb} width={wr - wl + 44} height={12} fill={c.hatch} className="p-con" />
          <line x1={sx} y1={yt - 6} x2={sx} y2={yb + 4} className="axis-c" />
          {/* frez */}
          <FrezGwintPion id="tfg" x={(tl + tr) / 2} yTip={yt + 6 + 10 * P0} d={tr - tl + 2 * dep} p={P0} lc={8 * P0 + 1} ch={40} dCh={34} />
          {Array.from({ length: 9 }, (_, k) => yt + 20 + 6 + k * P0).filter((y) => y + P0 <= yb - 14).map((y) => (
            <path key={y} d={`M ${tl} ${y} L ${tl - dep} ${y + P0 / 2} L ${tl} ${y + P0}`} className="p-acc" />
          ))}
          <line x1={(tl + tr) / 2} y1={yt + 14} x2={(tl + tr) / 2} y2={yb - 10} className="axis-c" />
          <line x1={wr} y1={yt + 6 + 4 * P0} x2={wr + 34} y2={yt + 6 + 4 * P0} className="p-ext" /><line x1={wr} y1={yt + 6 + 5 * P0} x2={wr + 34} y2={yt + 6 + 5 * P0} className="p-ext" />
          <Dim c={c} x1={wr + 30} y1={yt + 6 + 4 * P0} x2={wr + 30} y2={yt + 6 + 5 * P0} label="P" lside={1} />
          {/* rowek wiórowy w przekroju i oznaczenia części */}
          <line x1={tl - dep} y1={yt + 34 + P0 * 3} x2={tl - 30} y2={yt + 22 + P0 * 3} className="p-ext" /><Step x={tl - 36} y={yt + 18 + P0 * 3} n={1} />
          <line x1={(tl + tr) / 2 + 14} y1={120} x2={tr + 14} y2={120} className="p-ext" /><Step x={tr + 22} y={120} n={2} />
          <line x1={tl + 34} y1={28} x2={tr + 14} y2={28} className="p-ext" /><Step x={tr + 22} y={28} n={3} />
        </g>
      )}
    </Fig>
  );
}

/* ================= rozwiertak: nakrój, część prowadząca, naddatek ================= */
export function Reamer() {
  const { d: D, L, lc } = NARZEDZIA.rozwiertak, u = 2.05; // DIN 212, ⌀10, px na mm
  const ax = 70, r = (D / 2) * u, x0 = 14, x2 = x0 + L * u, x1 = x2 - lc * u, ch = 3, ex = 326, er = 22;
  return (
    <Fig id="trw" code="rozwiertak" title="Rozwiertak maszynowy i naddatek na rozwiercanie" h={220} legend={[["acc", "krawędź skrawająca nakroju"], ["s2", "łysinka"], ["allow", "warstwa naddatku"], "stock"]}
      caption={<>U góry rozwiertak ⌀10 z rowkami prostymi z boku, długości według DIN 212, i od czoła w powiększeniu. U dołu przekrój otworu przed rozwierceniem i po nim; naddatek przesadzony.</>}>
      {(c) => (
        <g>
          <line x1={8} y1={ax} x2={x2 + 10} y2={ax} className="axis-c" />
          <path d={`M ${x0 + 2} ${ax - r} H ${x1} V ${ax + r} H ${x0 + 2} L ${x0} ${ax + r - 2} V ${ax - r + 2} Z`} className="nt-chwyt" />
          <g transform={`rotate(-90 ${x2} ${ax})`}><RozwiertakPion x={x2} yTip={ax} d={2 * r} lc={x2 - x1} nakroj={ch} /></g>
          <line x1={x2 - ch} y1={ax - r} x2={x2} y2={ax - r + ch} className="p-acc thick" />
          <line x1={x2 - ch} y1={ax + r} x2={x2} y2={ax + r - ch} className="p-acc thick" />
          {/* widok od czoła: sześć ostrzy, łysinki na obwodzie */}
          <RozwiertakCzolo x={ex} y={ax} d={2 * er} obrot={44} />
          {Array.from({ length: 6 }, (_, i) => <path key={i} d={arc(ex, ax, er, i * 60 + 32, i * 60 + 44)} className="p-s2 thick" fill="none" />)}
          <line x1={64} y1={30} x2={64} y2={ax - r} className="p-ext" /><Step x={64} y={22} n={1} />
          <line x1={236} y1={30} x2={236} y2={ax - r} className="p-ext" /><Step x={236} y={22} n={2} />
          <line x1={x2 + 6} y1={30} x2={x2 - 3} y2={ax - r + 3} className="p-ext" /><Step x={x2 + 10} y={24} n={3} />
          {/* przekrój otworu: przed (wiertło) i po (rozwiertak) */}
          <rect x={40} y={124} width={250} height={18} fill={c.hatch} className="p-con" />
          <rect x={40} y={182} width={250} height={18} fill={c.hatch} className="p-con" />
          <rect x={40} y={142} width={250} height={9} className="allow" />
          <rect x={40} y={173} width={250} height={9} className="allow" />
          <line x1={20} y1={162} x2={310} y2={162} className="axis-c" />
          <line x1={306} y1={124} x2={280} y2={146} className="p-ext" /><Step x={312} y={118} n={4} />
          <Dim c={c} x1={90} y1={151} x2={90} y2={173} label="d" lside={1} />
          <Dim c={c} x1={190} y1={142} x2={190} y2={182} label="D" lside={1} />
          <line x1={250} y1={177} x2={262} y2={212} className="p-ext" /><T x={266} y={212} cls="t-sm">a/2</T>
        </g>
      )}
    </Fig>
  );
}

/* ================= głowice wytaczarskie w otworze: zgrubna i dokładna (przekrój) ================= */
export const BoringHeads = GlowiceWytaczarskie;

export const otworyFigs: Record<string, () => ReactNode> = {
  "tech-wiertlo-budowa": () => <TwistDrill />,
  "tech-wiertlo-plytki": () => <InsertDrill />,
  "tech-nawiertak": () => <SpotCenterDrill />,
  "tech-wiertlo-glebokosc": () => <GlebokoscWiertla />,
  "tech-wiertlo-cykle": () => <CykleWiercenia />,
  "tech-wiertlo-plytki-przesuniecie": () => <PrzesuniecieWiertla />,
  "tech-wiertlo-plytki-predkosc": () => <PredkoscPlytek />,
  "tech-nawiertak-katy": () => <KatyNawiertaka />,
  "tech-nawiertak-faza": () => <FazaPoWierceniu />,
  "tech-gwintowniki": () => <RodzajeGwintownikow />,
  "tech-gwint-przekroj": () => <PrzekrojGwintu />,
  "tech-gwint-posuw": () => <PosuwGwintowania />,
  "tech-frez-gwint-tor": () => <TorFrezaGwint />,
  "tech-frez-gwint": () => <ThreadMill />,
  "tech-rozwiertak": () => <Reamer />,
  "tech-wytaczadlo": () => <BoringHeads />,
  "tech-rozwiertak-naddatek": () => <WarstwaNaddatku wariant="rozwiertak" />,
  "tech-rozwiertak-przejscie": () => <PrzejscieRozwiercania />,
  "tech-rozwiertak-cykle": () => <CyklRozwiercania />,
  "tech-rozwiertak-pomiar": () => <PomiarH7 />,
  "tech-wytaczadlo-naddatek": () => <WarstwaNaddatku wariant="wytaczadlo" />,
  "tech-wytaczadlo-g76": () => <EtapyG76 />,
  "tech-wytaczadlo-nastawa": () => <NastawaSkali />,
  "tech-otwor-dalej": () => <DalejOtwor />,
};
