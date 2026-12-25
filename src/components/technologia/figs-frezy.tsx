import type { ReactNode } from "react";
import { Dim, Fig, Pt, Step, T, type Ctx } from "@/components/fig";
import { FrezPion, Plytka, srodekPlytki } from "@/components/fig-narzedzia";
import { CzoloFreza, DoborFrezu, FaceMillPosition, FazaPrzekroj, GrzbietyPrzekroj, KlinPo, NarozePr, PlaszczyznyPs, PytanieR2, RowekTeowy, WysiegFreza } from "@/components/figs-lazy";

/*
  Rysunki V3.1a (dział Narzędzia: geometria ostrza i frezy) — styl jak figs-tech.tsx (fig.tsx): szerokość 360,
  tekst 11 px, materiał kreskowany, narzędzie w szarościach, krawędź skrawająca i mierzony kąt — kolor parametru.
  Kąty i proporcje poglądowe; liczby tylko symbolami (wartości w treści artykułu, ze źródłem).
*/

const rad = (d: number) => (d * Math.PI) / 180;
const px = (v: number) => Math.round(v * 100) / 100;
/** punkt na okręgu: kąt matematyczny (0° = w prawo, rośnie przeciwnie do zegara; oś y SVG w dół) */
const at = (cx: number, cy: number, r: number, deg: number): [number, number] => [cx + r * Math.cos(rad(deg)), cy - r * Math.sin(rad(deg))];
/** łuk od kąta a0 do a1 (a1 > a0, przeciwnie do zegara) */
const arc = (cx: number, cy: number, r: number, a0: number, a1: number) => {
  const [x0, y0] = at(cx, cy, r, a0), [x1, y1] = at(cx, cy, r, a1);
  return `M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 0 ${x1.toFixed(1)} ${y1.toFixed(1)}`;
};
const P = (pts: [number, number][]) => pts.map(([x, y], i) => `${i ? "L" : "M"} ${x.toFixed(1)} ${y.toFixed(1)}`).join(" ") + " Z";

/* ================= frez kulisty i z promieniem naroża — średnica efektywna ================= */
export function BallBullDe() {
  const y0 = 150;
  // kulisty: R 40, ap 16 → połowa cięciwy √(ap(2R − ap)) = 32
  const bx = 100, R = 40, apB = 16, hb = Math.sqrt(apB * (2 * R - apB));
  // z promieniem naroża: D 80, rε 24, ap 12 → połowa = (R − rε) + √(ap(2rε − ap)) ≈ 16 + 20,8
  const ux = 260, re = 24, apT = 12, ht = R - re + Math.sqrt(apT * (2 * re - apT));
  const bc = y0 + apB - R, tc = y0 + apT - re;
  return (
    <Fig id="tkb" code="De" title="Frez kulisty i z promieniem naroża — średnica skrawania" h={240}
      legend={[["acc", "część ostrza w materiale"], "dim", "stock"]}
      caption={<>Jednostki rysunku. Kula: R = 40, aₚ = 16, Dₑ = 64; frez z narożem: D = 80, rε = 24, aₚ = 12, Dₑ ≈ 73,6.</>}>
      {(c) => (
        <g>
          <path d={`M 14 ${y0} H ${bx - hb} A ${R} ${R} 0 0 0 ${bx + hb} ${y0} H ${ux - ht} A ${re} ${re} 0 0 0 ${ux - R + re} ${y0 + apT} H ${ux + R - re} A ${re} ${re} 0 0 0 ${ux + ht} ${y0} H 346 V 226 H 14 Z`} fill={c.hatch} className="p-con" />
          {/* frez kulisty */}
          <FrezPion id="tkb-k" x={bx} yTip={bc + R} d={2 * R} lc={bc + R - 46} k="kulisty" z={4} />
          <path d={`M ${bx - hb} ${y0} A ${R} ${R} 0 0 0 ${bx + hb} ${y0}`} className="p-acc thick" />
          <line x1={bx} y1={34} x2={bx} y2={y0 + apB + 14} className="axis-c" />
          {/* frez z promieniem naroża */}
          <FrezPion id="tkb-n" x={ux} yTip={y0 + apT} d={2 * R} lc={y0 + apT - 46} k="naroze" re={re} z={4} />
          <path d={`M ${ux - ht} ${y0} A ${re} ${re} 0 0 0 ${ux - R + re} ${y0 + apT} H ${ux + R - re} A ${re} ${re} 0 0 0 ${ux + ht} ${y0}`} className="p-acc thick" />
          <line x1={ux} y1={34} x2={ux} y2={y0 + apT + 14} className="axis-c" />
          {/* wymiary */}
          <Dim c={c} x1={bx - R} y1={40} x2={bx + R} y2={40} label="D" lside={-1} />
          <Dim c={c} x1={ux - R} y1={40} x2={ux + R} y2={40} label="D" lside={-1} />
          <Dim c={c} x1={bx - hb} y1={y0} x2={bx + hb} y2={y0} off={48} label="De" lside={1} />
          <Dim c={c} x1={ux - ht} y1={y0} x2={ux + ht} y2={y0} off={48} label="De" lside={1} />
          <line x1={bx} y1={y0 + apB} x2={bx + 62} y2={y0 + apB} className="p-ext" />
          <Dim c={c} x1={bx + 56} y1={y0} x2={bx + 56} y2={y0 + apB} label="ap" lside={1} />
          <line x1={ux + R - re} y1={y0 + apT} x2={ux + R + 20} y2={y0 + apT} className="p-ext" />
          <Dim c={c} x1={ux + R + 14} y1={y0} x2={ux + R + 14} y2={y0 + apT} label="ap" lside={1} />
          <line x1={ux - R + re} y1={tc} x2={ux - R + re - re * Math.cos(rad(45))} y2={tc + re * Math.sin(rad(45))} className="p-dim" markerEnd={c.a("dim")} />
          <T x={ux - R + re - 2} y={tc - 6} anchor="middle" cls="t-mono t-dim">rε</T>
          <T x={bx} y={y0 + apB + 20} anchor="middle" cls="t-sm t-mut">Vc = 0 w osi</T>
          <Pt x={bx} y={y0 + apB} />
        </g>
      )}
    </Fig>
  );
}

/* ================= grzbiety między przejściami freza kulistego ================= */
export function Scallops() {
  const R = 44, ae = 70, cy = 126, xs = [60, 130, 200, 270];
  const yc = cy + Math.sqrt(R * R - (ae / 2) ** 2);  // wierzchołek grzbietu
  const yb = cy + R;
  let d = `M ${xs[0] - ae / 2} ${yc.toFixed(1)}`;
  for (const x of xs) d += ` A ${R} ${R} 0 0 0 ${x + ae / 2} ${yc.toFixed(1)}`;
  d += ` V 214 H ${xs[0] - ae / 2} Z`;
  const t = xs[3], a0 = xs[0], a1 = xs[1], xc = (a0 + a1) / 2;
  return (
    <Fig id="tks-kulisty" code="h" title="Grzbiety między przejściami freza kulistego" h={226}
      legend={[["cons", "poprzednie przejścia"], "dim", "stock"]}
      caption={<>Przekrój w poprzek przejść: każde przejście zostawia łuk o promieniu R, a między łukami odległymi o s zostają grzbiety h.</>}>
      {(c) => (
        <g>
          <path d={d} fill={c.hatch} className="p-con" />
          {xs.filter((x) => x !== t).map((x) => <circle key={x} cx={x} cy={cy} r={R} className="p-cons" />)}
          <FrezPion id="tks" x={t} yTip={cy + R} d={2 * R} lc={cy + R - 36} k="kulisty" z={4} />
          <line x1={t} y1={30} x2={t} y2={yb + 8} className="axis-c" />
          <line x1={a0} y1={56} x2={a0} y2={cy} className="p-ext" /><line x1={a1} y1={56} x2={a1} y2={cy} className="p-ext" />
          <Dim c={c} x1={a0} y1={60} x2={a1} y2={60} label="s" lside={-1} />
          <line x1={a1} y1={cy} x2={a1 + R * Math.cos(rad(60))} y2={cy + R * Math.sin(rad(60))} className="p-dim" markerEnd={c.a("dim")} />
          <T x={a1 + 20} y={cy + 10} anchor="middle" cls="t-mono t-dim">R</T>
          <line x1={a0} y1={yb} x2={a1} y2={yb} className="p-cons" />
          <Dim c={c} x1={xc} y1={yc} x2={xc} y2={yb} label="h" lside={-1} />
          <Pt x={xc} y={yc} />
        </g>
      )}
    </Fig>
  );
}

/* ================= kąt przystawienia głowicy: grubość wióra i kierunek siły ================= */
function EnteringPanel({ x0, kr, ap, c, label, force }: { x0: number; kr: number; ap: number; c: Ctx; label: string; force: string }) {
  const top = 70, fz = 16, cx = x0 + 78;
  const u: [number, number] = [-Math.cos(rad(kr)), -Math.sin(rad(kr))];   // krawędź: od naroża w górę i na zewnątrz
  const n: [number, number] = [Math.sin(rad(kr)), -Math.cos(rad(kr))];    // normalna w stronę narzędzia
  const run = ap / Math.tan(rad(kr));
  const C: [number, number] = [cx, top + ap], Cp: [number, number] = [cx + fz, top + ap];
  const Tc: [number, number] = [cx - run, top], Tp: [number, number] = [cx + fz - run, top];
  const m: [number, number] = [(C[0] + Tc[0]) / 2, (C[1] + Tc[1]) / 2];
  const hex = fz * Math.sin(rad(kr));
  const ext = 10; // krawędź wystaje nad materiał
  return (
    <g>
      <T x={x0 + 60} y={24} anchor="middle" cls="t-b">κr = {kr}°</T>
      <path d={P([[x0 + 6, top], Tp, Cp, [x0 + 114, top + ap], [x0 + 114, 186], [x0 + 6, 186]])} fill={c.hatch} className="p-con" />
      <path d={P([Tc, Tp, Cp, C])} className="p-fill-acc" />
      <line x1={C[0]} y1={C[1]} x2={Tc[0] + u[0] * ext} y2={Tc[1] + u[1] * ext} className="p-acc thick" />
      <path d={arc(C[0], C[1], 18, 180 - kr, 180)} className="p-dim" />
      <line x1={m[0] - n[0] * 4} y1={m[1] - n[1] * 4} x2={m[0] - n[0] * 30} y2={m[1] - n[1] * 30} className="p-dim" markerEnd={c.a("dim")} />
      <T x={m[0] - n[0] * 38} y={m[1] - n[1] * 38 + 4} anchor="middle" cls="t-mono t-dim">F</T>
      <line x1={Tc[0]} y1={top} x2={Tc[0]} y2={top - 14} className="p-ext" />
      <line x1={Tp[0]} y1={top} x2={Tp[0]} y2={top - 14} className="p-ext" />
      <Dim c={c} x1={Tc[0]} y1={top - 10} x2={Tp[0]} y2={top - 10} label="fz" lside={-1} />
      <T x={x0 + 60} y={204} anchor="middle" cls="t-mono t-sm">hex {hex >= fz - 0.01 ? "= fz" : `≈ ${(hex / fz).toFixed(2).replace(".", ",")} · fz`}</T>
      <T x={x0 + 60} y={220} anchor="middle" cls="t-sm t-mut">{label}</T>
      <T x={x0 + 60} y={234} anchor="middle" cls="t-sm t-mut">{force}</T>
    </g>
  );
}
export function EnteringAngles() {
  return (
    <Fig id="tka" code="κr" title="Kąt przystawienia głowicy — grubość wióra i kierunek siły" h={244}
      legend={[["acc", "krawędź i przekrój wióra"], "dim", "stock"]}
      caption={<>Przekrój wzdłuż posuwu (posuw w lewo). Strzałki F pokazują tylko tendencję: im mniejszy kąt przystawienia, tym cieńszy wiór hex i większy udział siły osiowej.</>}>
      {(c) => (
        <g>
          <EnteringPanel x0={0} kr={90} ap={40} c={c} label="ścianka 90°" force="mała siła osiowa" />
          <EnteringPanel x0={120} kr={45} ap={40} c={c} label="planowanie ogólne" force="siły wyrównane" />
          <EnteringPanel x0={240} kr={10} ap={12} c={c} label="duży posuw, małe ap" force="duża siła osiowa" />
        </g>
      )}
    </Fig>
  );
}

/* ================= głowica frezowa: budowa (widok od czoła) ================= */
export function FaceMillParts() {
  /* Z lewej widok od strony przedmiotu: powierzchnia natarcia patrzy w stronę obrotu, więc płytkę widać z boku (grubość).
     Z prawej widok wprost na powierzchnię natarcia jednej płytki kwadratowej przy κr 45°. */
  const cx = 104, cy = 112, R = 74, n = 6, gr = 7;
  const ins = Array.from({ length: n }, (_, i) => 90 + (360 / n) * i);
  /** punkt względem naroża na obwodzie: a — promieniowo na zewnątrz, b — w stronę obrotu (przeciwnie do wskazówek) */
  const q = (th: number, a: number, b: number): [number, number] => {
    const c = Math.cos(rad(th)), s = Math.sin(rad(th)), r = R + a;
    return [cx + r * c - b * s, cy - r * s - b * c];
  };
  const tip: [number, number] = [286, 178], sk = 3.9, [ox, oy] = srodekPlytki("S", tip, 90, sk), prawe: [number, number] = [2 * ox - (ox - (tip[1] - oy)), oy];
  return (
    <Fig id="tgb" code="głowica" title="Głowica frezowa — budowa" h={250} legend={[["acc", "krawędź skrawająca"], ["cons", "gniazdo płytki"], "dim"]}
      caption={<>Z lewej widok od czoła: płytki stoją bokiem, a przed każdą jest kieszeń na wiór. Z prawej widok na powierzchnię natarcia jednej płytki przy κr 45°, proporcje poglądowe.</>}>
      {(c) => (
        <g>
          <defs>
            <mask id="tgb-m">
              <rect x={0} y={0} width={360} height={250} fill="white" />
              {ins.map((th) => { const p = [q(th, 12, 0), q(th, -20, 0), q(th, -21, 9), q(th, -10, 24), q(th, 12, 32)]; return <path key={th} d={`M ${p[0].map(px).join(" ")} L ${p[1].map(px).join(" ")} Q ${p[2].map(px).join(" ")} ${p[3].map(px).join(" ")} L ${p[4].map(px).join(" ")} Z`} fill="black" />; })}
              <circle cx={cx} cy={cy} r={18} fill="black" />
            </mask>
          </defs>
          <circle cx={cx} cy={cy} r={R} className="holder" mask="url(#tgb-m)" />
          <circle cx={cx} cy={cy} r={18} className="p-con" fill="none" />
          <path d={`M ${cx - 5} ${cy - 17.3} V ${cy - 24} H ${cx + 5} V ${cy - 17.3}`} className="p-con" fill="none" />
          <line x1={cx - R - 12} y1={cy} x2={cx + R + 12} y2={cy} className="axis-c" />
          <line x1={cx} y1={cy - R - 12} x2={cx} y2={cy + R + 12} className="axis-c" />
          {ins.map((th) => (
            <g key={th}>
              <path d={P([q(th, 5, 0), q(th, 3, -gr), q(th, -20, -gr), q(th, -20, 0)])} className="cutter" />
              <path d={P([q(th, 5, 0), q(th, -20, 0)])} className="p-acc thick" fill="none" />
            </g>
          ))}
          <path d={arc(cx, cy, R + 15, 198, 226)} className="rot" markerEnd={c.a("dim")} />
          <T x={at(cx, cy, R + 25, 212)[0]} y={at(cx, cy, R + 25, 212)[1] + 3} anchor="middle" cls="t-sm t-mut">n</T>
          <line x1={cx - R - 5} y1={cy} x2={cx - R - 5} y2={222} className="p-ext" /><line x1={cx + R + 5} y1={cy} x2={cx + R + 5} y2={222} className="p-ext" />
          <Dim c={c} x1={cx - R - 5} y1={218} x2={cx + R + 5} y2={218} label="Dc" lside={-1} />
          <T x={cx} y={240} anchor="middle" cls="t-b">od czoła</T>
          <line x1={at(cx, cy, 46, 131)[0]} y1={at(cx, cy, 46, 131)[1]} x2={28} y2={25} className="p-ext" /><Step x={22} y={19} n={1} />

          {/* widok na powierzchnię natarcia */}
          <path d={P([[222, 56], [326, 56], [326, prawe[1] + 2], [tip[0] + 6, tip[1] - 10], [222, tip[1] - 10]])} className="holder" />
          <path d={P([[ox, oy - (tip[1] - oy) - 5], [prawe[0] + 5, oy], [ox, tip[1] + 5], [2 * ox - prawe[0] - 5, oy]])} className="p-cons" fill="none" />
          <Plytka k="S" tip={tip} kier={90} s={sk} re={1} />
          <circle cx={ox} cy={oy} r={9} className="holder" />
          <path d={P(Array.from({ length: 6 }, (_, i) => [px(ox + 4.5 * Math.cos((i * Math.PI) / 3)), px(oy + 4.5 * Math.sin((i * Math.PI) / 3))] as [number, number]))} className="p-sym" fill="none" />
          <line x1={tip[0]} y1={tip[1]} x2={prawe[0]} y2={prawe[1]} className="p-acc thick" />
          <line x1={222} y1={tip[1]} x2={350} y2={tip[1]} className="p-cons" />
          <path d={arc(tip[0], tip[1], 30, 0, 45)} className="p-dim" fill="none" />
          <T x={tip[0] + 34} y={tip[1] - 8} cls="t-sm t-b">κr</T>
          <line x1={ox - 24} y1={oy - 18} x2={213} y2={83} className="p-ext" /><Step x={207} y={78} n={2} />
          <line x1={ox + 4} y1={oy - 22} x2={302} y2={84} className="p-ext" /><Step x={306} y={77} n={3} />
          <line x1={ox - 6} y1={oy + 6} x2={248} y2={196} className="p-ext" /><Step x={243} y={201} n={4} />
          <T x={286} y={240} anchor="middle" cls="t-b">na płytkę</T>
        </g>
      )}
    </Fig>
  );
}

/* ================= frez tarczowy i frez teowy ================= */
export function DiscTSlot() {
  return (
    <Fig id="tkt" code="T" title="Frez tarczowy i frez do rowków teowych" h={256}
      legend={[["acc", "krawędzie skrawające"], "dim", "stock"]}
      caption={<>Oba przekroje oglądasz wzdłuż kierunku posuwu. Frez tarczowy ma oś poziomą i szerokość tarczy b, frez do rowków teowych ma oś pionową, średnicę D i wysokość części roboczej.</>}>
      {(c) => (
        <g>
          {/* frez tarczowy */}
          <path d={P([[20, 120], [78, 120], [78, 160], [102, 160], [102, 120], [160, 120], [160, 220], [20, 220]])} fill={c.hatch} className="p-con" />
          <rect x={10} y={94} width={156} height={12} className="holder" />
          <line x1={6} y1={100} x2={170} y2={100} className="axis-c" />
          <rect x={78} y={40} width={24} height={120} rx={2} className="cutter" />
          <line x1={78} y1={160} x2={102} y2={160} className="p-acc thick" />
          <line x1={78} y1={138} x2={78} y2={160} className="p-acc thick" /><line x1={102} y1={138} x2={102} y2={160} className="p-acc thick" />
          <line x1={90} y1={34} x2={90} y2={58} className="p-ext" /><Step x={90} y={26} n={1} />
          <line x1={128} y1={172} x2={100} y2={160} className="p-ext" /><Step x={136} y={176} n={2} />
          <line x1={50} y1={148} x2={78} y2={150} className="p-ext" /><Step x={42} y={146} n={3} />
          <line x1={30} y1={86} x2={30} y2={94} className="p-ext" /><Step x={30} y={78} n={4} />
          <Dim c={c} x1={78} y1={232} x2={102} y2={232} label="b" lside={1} />
          <line x1={78} y1={160} x2={78} y2={236} className="p-ext" /><line x1={102} y1={160} x2={102} y2={236} className="p-ext" />
          {/* frez teowy */}
          <path d={P([[190, 90], [258, 90], [258, 160], [238, 160], [238, 188], [302, 188], [302, 160], [282, 160], [282, 90], [350, 90], [350, 220], [190, 220]])} fill={c.hatch} className="p-con" />
          <rect x={255} y={14} width={30} height={52} className="holder" />
          <rect x={263} y={66} width={14} height={98} className="cutter" />
          <rect x={240} y={163} width={60} height={22} rx={2} className="cutter" />
          <line x1={240} y1={163} x2={240} y2={185} className="p-acc thick" /><line x1={300} y1={163} x2={300} y2={185} className="p-acc thick" />
          <line x1={240} y1={163} x2={263} y2={163} className="p-acc" /><line x1={277} y1={163} x2={300} y2={163} className="p-acc" />
          <line x1={240} y1={185} x2={300} y2={185} className="p-acc" />
          <line x1={270} y1={8} x2={270} y2={200} className="axis-c" />
          <line x1={300} y1={60} x2={277} y2={78} className="p-ext" /><Step x={308} y={54} n={5} />
          <line x1={226} y1={112} x2={258} y2={120} className="p-ext" /><Step x={218} y={110} n={6} />
          <line x1={326} y1={200} x2={302} y2={182} className="p-ext" /><Step x={334} y={206} n={7} />
          <line x1={240} y1={185} x2={240} y2={236} className="p-ext" /><line x1={300} y1={185} x2={300} y2={236} className="p-ext" />
          <Dim c={c} x1={240} y1={232} x2={300} y2={232} label="D" lside={1} />
        </g>
      )}
    </Fig>
  );
}

/* ================= frez fazowy na krawędzi ================= */
export function ChamferMill() {
  const top = 100, wall = 200, cc = 20;           // faza c × 45°
  const ax = 216, tip = 130, rt = 6, rMax = 40;    // oś, wierzchołek, promień czoła, największy promień stożka
  const coneTop = tip - (rMax - rt);
  const ym = top + cc / 2, rm = rt + (tip - ym);   // średnica skrawania w połowie fazy
  return (
    <Fig id="tkf-faza" code="45°" title="Frez do fazowania na krawędzi — średnica skrawania" h={228}
      legend={[["acc", "krawędź skrawająca"], "dim", "stock"]}
      caption={<>Stożek 90° z czołem ściętym na średnicy dₜ, czoło na głębokości h poza ścianą detalu, faza c. Program w karcie zakłada ostry wierzchołek, dₜ = 0.</>}>
      {(c) => (
        <g>
          <path d={P([[14, top], [wall - cc, top], [wall, top + cc], [wall, 214], [14, 214]])} fill={c.hatch} className="p-con" />
          <FrezPion id="tkf" x={ax} yTip={tip} d={2 * rMax} lc={rMax - rt + 6} ch={coneTop - 6 - 24} k="fazowy" dt={2 * rt} kat={90} />
          <line x1={ax - rMax} y1={coneTop} x2={ax - rt} y2={tip} className="p-acc thick" />
          <line x1={ax} y1={16} x2={ax} y2={tip + 16} className="axis-c" />
          <line x1={wall - cc} y1={top} x2={wall} y2={top + cc} className="p-con thick" />
          {/* wymiary */}
          <line x1={wall - cc} y1={top} x2={wall - cc} y2={top - 22} className="p-ext" /><line x1={wall} y1={top + cc} x2={wall} y2={top - 22} className="p-ext" />
          <Dim c={c} x1={wall - cc} y1={top - 16} x2={wall} y2={top - 16} label="c" lside={-1} />
          <line x1={ax + rt} y1={tip} x2={ax + rMax + 26} y2={tip} className="p-ext" /><line x1={ax + rMax} y1={top} x2={ax + rMax + 26} y2={top} className="p-ext" />
          <line x1={wall} y1={top} x2={ax - rMax} y2={top} className="p-ext" />
          <Dim c={c} x1={ax + rMax + 20} y1={top} x2={ax + rMax + 20} y2={tip} label="h" lside={1} />
          <Dim c={c} x1={ax - rt} y1={tip} x2={ax + rt} y2={tip} off={16} label="dt" lside={1} />
          <Dim c={c} x1={ax - rm} y1={ym} x2={ax + rm} y2={ym} label="De" lside={-1} />
          <T x={60} y={190} cls="t-sm">detal</T>
          <T x={ax + rMax + 8} y={56} cls="t-sm">frez do fazowania</T>
          <line x1={ax - rMax} y1={40} x2={158} y2={34} className="p-ext" /><Step x={150} y={32} n={1} />
          <line x1={ax + (rMax + rt) / 2 + 2} y1={(coneTop + tip) / 2 - 6} x2={266} y2={84} className="p-ext" /><Step x={272} y={78} n={2} />
          <line x1={ax + rt - 2} y1={tip + 1} x2={244} y2={148} className="p-ext" /><Step x={251} y={153} n={3} />
        </g>
      )}
    </Fig>
  );
}

/* ================= sylwetki frezów (porównanie) ================= */
function Sil({ x, y, kind, label }: { x: number; y: number; kind: string; label: string }) {
  const shank = <rect x={x - 9} y={y} width={18} height={30} className="holder" />;
  let head: ReactNode = null;
  switch (kind) {
    // frezy trzpieniowe z biblioteki rysunków (fig-narzedzia): rowki śrubowe, ten sam styl co w kartach i lekcjach
    case "walcowy": head = <><FrezPion id="tkm-w" x={x} yTip={y + 80} d={28} lc={50} /><line x1={x - 14} y1={y + 80} x2={x + 14} y2={y + 80} className="p-acc thick" /></>; break;
    case "kulisty": head = <><FrezPion id="tkm-k" x={x} yTip={y + 80} d={28} lc={50} k="kulisty" /><path d={`M ${x - 14} ${y + 66} A 14 14 0 0 0 ${x + 14} ${y + 66}`} className="p-acc thick" /></>; break;
    case "naroze": head = <><FrezPion id="tkm-n" x={x} yTip={y + 78} d={28} lc={48} k="naroze" re={6} /><path d={`M ${x - 14} ${y + 72} A 6 6 0 0 0 ${x - 8} ${y + 78} H ${x + 8} A 6 6 0 0 0 ${x + 14} ${y + 72}`} className="p-acc thick" /></>; break;
    case "fazowy": head = <><FrezPion id="tkm-f" x={x} yTip={y + 72} d={36} lc={42} k="fazowy" dt={6} kat={(2 * Math.atan(15 / 28) * 180) / Math.PI} /><line x1={x - 18} y1={y + 44} x2={x - 3} y2={y + 72} className="p-acc thick" /><line x1={x + 18} y1={y + 44} x2={x + 3} y2={y + 72} className="p-acc thick" /></>; break;
    case "glowica": head = <><rect x={x - 32} y={y + 40} width={64} height={26} rx={2} className="cutter" />{[-28, 20].map((dx) => <rect key={dx} x={x + dx} y={y + 58} width={8} height={10} className="holder" />)}<line x1={x - 32} y1={y + 68} x2={x - 24} y2={y + 68} className="p-acc thick" /><line x1={x + 24} y1={y + 68} x2={x + 32} y2={y + 68} className="p-acc thick" /></>; break;
    case "tarczowy": {
      // 16 zębów: grzbiet na promieniu 32, wręb do 27 (ostrza na obwodzie)
      const zab = Array.from({ length: 16 }, (_, i) => { const a = (i / 16) * Math.PI * 2, b = a + (Math.PI * 2) / 16 * 0.62;
        return `${i ? "L" : "M"} ${x + 32 * Math.cos(a)} ${y + 46 + 32 * Math.sin(a)} L ${x + 27 * Math.cos(b)} ${y + 46 + 27 * Math.sin(b)}`; }).join(" ") + " Z";
      head = <><path d={zab} className="cutter" /><path d={zab} className="p-acc" fill="none" /><circle cx={x} cy={y + 46} r={8} className="holder" /></>; break;
    }
    case "teowy": head = <><rect x={x - 5} y={y + 30} width={10} height={36} className="cutter" /><rect x={x - 24} y={y + 66} width={48} height={12} rx={1.5} className="cutter" /><line x1={x - 24} y1={y + 66} x2={x - 24} y2={y + 78} className="p-acc thick" /><line x1={x + 24} y1={y + 66} x2={x + 24} y2={y + 78} className="p-acc thick" /></>; break;
  }
  return <g>{kind !== "tarczowy" && shank}{head}<T x={x} y={y + 96} anchor="middle" cls="t-sm">{label}</T></g>;
}
export function MillTypes() {
  return (
    <Fig id="tkm" code="frezy" title="Rodzaje frezów — sylwetki" h={228} legend={[["acc", "fragment profilu, który frez kształtuje na przekroju"]]}
      caption={<>Górny rząd: frezy palcowe, dolny: głowica, frez tarczowy i frez do rowków teowych. Proporcje poglądowe.</>}>
      {() => (
        <g>
          <Sil x={45} y={10} kind="walcowy" label="płaskie czoło" />
          <Sil x={135} y={10} kind="kulisty" label="kulisty" />
          <Sil x={225} y={10} kind="naroze" label="z promieniem naroża" />
          <Sil x={315} y={10} kind="fazowy" label="fazowy" />
          <Sil x={90} y={118} kind="glowica" label="głowica frezowa" />
          <Sil x={180} y={118} kind="tarczowy" label="tarczowy" />
          <Sil x={270} y={118} kind="teowy" label="do rowków teowych" />
        </g>
      )}
    </Fig>
  );
}

export const frezyFigs: Record<string, () => ReactNode> = {
  "tech-dobor-frezu": () => <DoborFrezu />,
  "tech-pytanie-r2": () => <PytanieR2 />,
  "tech-wysieg-frezu": () => <WysiegFreza />,
  "tech-grzbiety-przekroj": () => <GrzbietyPrzekroj />,
  "tech-rowek-teowy": () => <RowekTeowy />,
  "tech-faza-przekroj": () => <FazaPrzekroj />,
  "tech-czolo-frezu": () => <CzoloFreza />,
  "tech-klin": () => <KlinPo />,
  "tech-katy-rzut": () => <NarozePr />,
  "tech-plaszczyzny-ps": () => <PlaszczyznyPs />,
  "tech-frez-kulisty": () => <BallBullDe />,
  "tech-grzbiety": () => <Scallops />,
  "tech-glowica-budowa": () => <FaceMillParts />,
  "tech-glowica-katy": () => <EnteringAngles />,
  "tech-glowica-pozycja": () => <FaceMillPosition />,
  "tech-frez-tarczowy": () => <DiscTSlot />,
  "tech-frez-fazowy": () => <ChamferMill />,
  "tech-frezy": () => <MillTypes />,
};
