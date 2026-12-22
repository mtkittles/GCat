import type { ReactNode } from "react";
import { Dim, Fig, Step, T } from "@/components/fig";
import { ChuckForce } from "./interaktywne-mocowanie";
import { PodparcieWalka, PrzelozenieBicie, WysiegWytaczaka, WysokoscOstrza } from "./interaktywne-tokarka-mocowanie";
import { BicieOstrzy, UgiecieWarianty, Zbieznosc, Zlacza } from "./interaktywne-narzedzie-mocowanie";
import Mocowanie3D from "@/components/mocowanie3d/Mocowanie3D";
import { KostkaPrzesuniecie, PrzejazdImadlo, Przyleganie, Rzuty321, WalekOpor, Zadzior, Zamocowania } from "./interaktywne-przedmiot";

/*
  Rysunki V3.4b cz. 1 (dział Mocowanie: oprawki, złącza wrzeciona, bicie i wysięg) — styl jak figs-oprawki.tsx:
  szerokość 360, oprawka i wrzeciono w szarościach, element zaciskający i powierzchnie styku kolorem parametru.
  Proporcje poglądowe.
*/

type Pt = [number, number];
const P = (pts: Pt[]) => pts.map(([x, y], i) => `${i ? "L" : "M"} ${x.toFixed(1)} ${y.toFixed(1)}`).join(" ") + " Z";
/** górna połowa przekroju (punkty względem osi) + odbicie w dół */
const sym = (x0: number, ax: number, pts: Pt[]) => {
  const top = pts.map(([x, y]) => [x0 + x, ax + y] as Pt), bot = pts.map(([x, y]) => [x0 + x, ax - y] as Pt);
  return [P(top), P(bot)];
};

/* ================= cztery oprawki w przekroju ================= */
export function ChuckTypes() {
  const panel = (x0: number, y0: number, title: string, body: Pt[], extra: ReactNode, shank: string) => {
    const ax = y0 + 82;
    return (
      <g>
        <T x={x0 + 90} y={y0 + 18} anchor="middle" cls="t-b">{title}</T>
        <line x1={x0 + 2} y1={ax} x2={x0 + 178} y2={ax} className="axis-c" />
        {sym(x0, ax, body).map((d, i) => <path key={i} d={d} className="holder" />)}
        <path d={shank} className="cutter" />
        {extra}
      </g>
    );
  };
  const sh = (x0: number, ax: number) => P([[x0 + 42, ax - 10], [x0 + 174, ax - 10], [x0 + 174, ax + 10], [x0 + 42, ax + 10]]);
  // ER
  const e0 = 0, ey = 0, eax = ey + 82;
  const collet = (s: 1 | -1) => P([[54, 10], [54, 13], [88, 22], [98, 16], [98, 10]].map(([x, y]) => [e0 + x, eax - s * y] as Pt));
  const nut = (s: 1 | -1) => P([[82, 33], [108, 33], [108, 16], [100, 16], [100, 23], [82, 23]].map(([x, y]) => [e0 + x, eax - s * y] as Pt));
  // Weldon
  const w0 = 180, wy = 0, wax = wy + 82;
  const wShank = P([[w0 + 42, wax - 10], [w0 + 72, wax - 10], [w0 + 75, wax - 6], [w0 + 95, wax - 6], [w0 + 98, wax - 10], [w0 + 174, wax - 10], [w0 + 174, wax + 10], [w0 + 42, wax + 10]]);
  // hydrauliczna
  const h0 = 0, hy = 150, hax = hy + 82;
  // termokurczliwa
  const t0 = 180, ty = 150, tax = ty + 82;
  return (
    <Fig id="tmo" title="Oprawki do narzędzi z chwytem walcowym" h={300}
      legend={[["acc", "element zaciskający"]]}
      marks={[<>Tulejka ER, ściskana nakrętką na stożku korpusu.</>, <>Śruba dociskająca płaszczyznę chwytu Weldon.</>, <>Komora z olejem: śruba podnosi ciśnienie, tuleja ściska chwyt.</>, <>Wcisk: otwór nagrzanej oprawki kurczy się na chwycie.</>]}
      caption={<>Przekroje osiowe czterech oprawek z chwytem narzędzia; proporcje poglądowe.</>}>
      {() => (
        <g>
          <line x1={180} y1={8} x2={180} y2={292} className="p-cons" />
          <line x1={4} y1={150} x2={356} y2={150} className="p-cons" />
          {panel(e0, ey, "Tulejkowa ER", [[8, 32], [84, 32], [84, 23], [54, 13], [40, 13], [40, 0], [8, 0]],
            <g>
              <path d={collet(1)} className="p-fill-acc" /><path d={collet(1)} className="p-acc" fill="none" />
              <path d={collet(-1)} className="p-fill-acc" /><path d={collet(-1)} className="p-acc" fill="none" />
              <path d={nut(1)} className="holder" /><path d={nut(-1)} className="holder" />
              <T x={95} y={eax + 52} anchor="middle" cls="t-sm t-mut">nakrętka</T>
              <line x1={72} y1={eax - 17} x2={64} y2={eax - 44} className="p-ext" /><Step x={60} y={eax - 52} n={1} />
            </g>, sh(e0, eax))}
          {panel(w0, wy, "Weldon", [[8, 32], [112, 32], [112, 10], [40, 10], [40, 0], [8, 0]],
            <g>
              <path d={P([[w0 + 78, wax - 40], [w0 + 92, wax - 40], [w0 + 92, wax - 6], [w0 + 78, wax - 6]])} className="p-fill-acc" />
              <path d={P([[w0 + 78, wax - 40], [w0 + 92, wax - 40], [w0 + 92, wax - 6], [w0 + 78, wax - 6]])} className="p-acc" fill="none" />
              <line x1={w0 + 92} y1={wax - 34} x2={w0 + 120} y2={wax - 50} className="p-ext" /><Step x={w0 + 126} y={wax - 54} n={2} />
            </g>, wShank)}
          {panel(h0, hy, "Hydrauliczna", [[8, 32], [104, 32], [112, 24], [112, 10], [40, 10], [40, 0], [8, 0]],
            <g>
              {[1, -1].map((s) => (
                <g key={s}>
                  <path d={P([[h0 + 52, hax - s * 13], [h0 + 102, hax - s * 13], [h0 + 102, hax - s * 18], [h0 + 52, hax - s * 18]])} className="p-fill-acc" />
                  <path d={P([[h0 + 52, hax - s * 13], [h0 + 102, hax - s * 13], [h0 + 102, hax - s * 18], [h0 + 52, hax - s * 18]])} className="p-acc" fill="none" />
                </g>
              ))}
              <path d={P([[h0 + 22, hax - 44], [h0 + 32, hax - 44], [h0 + 32, hax - 20], [h0 + 22, hax - 20]])} className="cutter" />
              <path d={`M ${h0 + 32} ${hax - 22} L ${h0 + 52} ${hax - 16}`} className="p-acc" />
              <T x={h0 + 27} y={hax - 50} anchor="middle" cls="t-sm t-mut">śruba</T>
              <line x1={h0 + 86} y1={hax - 18} x2={h0 + 112} y2={hax - 46} className="p-ext" /><Step x={h0 + 118} y={hax - 52} n={3} />
            </g>, sh(h0, hax))}
          {panel(t0, ty, "Termokurczliwa", [[8, 32], [60, 32], [112, 15], [112, 10], [40, 10], [40, 0], [8, 0]],
            <g>
              <line x1={t0 + 62} y1={tax - 10} x2={t0 + 112} y2={tax - 10} className="p-acc thick" />
              <line x1={t0 + 62} y1={tax + 10} x2={t0 + 112} y2={tax + 10} className="p-acc thick" />
              <line x1={t0 + 96} y1={tax - 11} x2={t0 + 124} y2={tax - 44} className="p-ext" /><Step x={t0 + 130} y={tax - 50} n={4} />
            </g>, sh(t0, tax))}
        </g>
      )}
    </Fig>
  );
}

/* ================= złącza wrzeciona: SK/BT, HSK, Capto ================= */
/* ================= uchwyt szczękowy i kieł ================= */
export function ChuckTailstock() {
  const ax = 92, r = 16, xJ = 84, xEnd = 292, t30 = Math.tan(Math.PI / 6);
  // nakiełek 60° w czole wałka: stożek o promieniu wejścia re, na dnie otwór prowadzący (luz pod wierzchołkiem kła)
  const nak = (x: number, y: number, k: number): { dno: Pt[]; kiel: Pt[] } => {
    const re = 8 * k, rp = 2.6 * k, gs = (re - rp) / t30, gp = 7 * k, w = 13 * k;
    return {
      dno: [[x, y - re], [x - gs, y - rp], [x - gs - gp, y - rp], [x - gs - gp, y + rp], [x - gs, y + rp], [x, y + re]],
      kiel: [[x - re / t30, y], [x + (w - re) / t30, y - w], [x + (w - re) / t30, y + w]],
    };
  };
  const a = nak(xEnd, ax, 1), kx = a.kiel[1][0];
  const dx = 268, dy = 246, b = nak(dx, dy, 3.2);
  const fx = 84, fy = 246;
  return (
    <Fig id="tuc" title="Wałek w uchwycie podparty kłem" h={312}
      legend={[["dim", "siła zacisku Fsp jednej szczęki"], ["acc", "siła odśrodkowa Fc i styk kła"], "stock"]}
      marks={[<>Korpus uchwytu.</>, <>Szczęka. Przy zacisku z zewnątrz Fsp działa do osi, a siła odśrodkowa Fc od osi.</>, <>Przedmiot o stałej średnicy D. L to odległość od czoła szczęk do końca wałka. Po podparciu kłem nie jest to swobodny wysięg.</>, <>Kieł obrotowy styka się ze stożkiem nakiełka, a pod wierzchołkiem zostaje luz.</>, <>Tuleja konika.</>]}
      caption={<>Przekrój osiowy przez jedną szczękę, pod nim trzy szczęki co 120° w widoku od czoła i powiększony nakiełek; proporcje poglądowe.</>}>
      {(c) => (
        <g>
          <line x1={4} y1={ax} x2={356} y2={ax} className="axis-c" />
          <path d={P([[10, ax - 62], [60, ax - 62], [60, ax + 62], [10, ax + 62]])} className="holder" />
          <path d={P([[60, ax - 46], [xJ, ax - 46], [xJ, ax - r], [60, ax - r]])} className="cutter" />
          <path d={P([[60, ax + r], [xJ, ax + r], [xJ, ax + 30], [60, ax + 30]])} className="cutter" opacity={0.55} />
          <path d={P([[54, ax - r], [xEnd, ax - r], ...a.dno, [xEnd, ax + r], [54, ax + r]])} fill={c.hatch} className="p-con" />
          <path d={P([a.kiel[0], a.kiel[1], [kx + 8, ax - 13], [kx + 8, ax + 13], a.kiel[2]])} className="cutter" />
          <path d={P([[kx + 8, ax - 16], [352, ax - 16], [352, ax + 16], [kx + 8, ax + 16]])} className="holder" />
          <line x1={68} y1={ax - 40} x2={68} y2={ax - r - 2} className="p-dim thick" markerEnd={c.a("dim")} />
          <T x={62} y={ax - 68} anchor="end" cls="t-sm">Fsp</T><line x1={58} y1={ax - 65} x2={67} y2={ax - 42} className="p-ext" />
          <line x1={78} y1={ax - 40} x2={78} y2={ax - 66} className="p-acc" markerEnd={c.a("acc")} />
          <T x={84} y={ax - 60} cls="t-sm t-acc">Fc</T>
          <line x1={xJ} y1={ax + 34} x2={xJ} y2={ax + 60} className="p-ext" />
          <line x1={xEnd} y1={ax + r + 4} x2={xEnd} y2={ax + 60} className="p-ext" />
          <Dim c={c} x1={xJ} y1={ax + 54} x2={xEnd} y2={ax + 54} label="L" />
          <Dim c={c} x1={200} y1={ax - r} x2={200} y2={ax + r} label="D" lside={1} />
          <Step x={30} y={ax - 74} n={1} />
          <line x1={xJ - 2} y1={ax - 36} x2={xJ + 20} y2={ax - 42} className="p-ext" /><Step x={xJ + 27} y={ax - 44} n={2} />
          <line x1={150} y1={ax - r} x2={146} y2={ax - 34} className="p-ext" /><Step x={146} y={ax - 41} n={3} />
          <line x1={xEnd + 4} y1={ax - 8} x2={xEnd - 4} y2={ax - 34} className="p-ext" /><Step x={xEnd - 6} y={ax - 41} n={4} />
          <line x1={336} y1={ax - 16} x2={336} y2={ax - 34} className="p-ext" /><Step x={336} y={ax - 41} n={5} />
          {/* widok od czoła */}
          <line x1={8} y1={174} x2={352} y2={174} className="p-cons" />
          <circle cx={fx} cy={fy} r={56} className="holder" />
          <circle cx={fx} cy={fy} r={18} fill={c.hatch} className="p-con" />
          {[0, 120, 240].map((k) => (
            <g key={k} transform={`rotate(${k} ${fx} ${fy})`}>
              <rect x={fx - 9} y={fy - 50} width={18} height={32} rx={1.5} className="cutter" />
              <line x1={fx} y1={fy - 46} x2={fx} y2={fy - 21} className="p-dim thick" markerEnd={c.a("dim")} />
            </g>
          ))}
          <T x={152} y={188} anchor="end" cls="t-sm t-mut">3 × 120°</T>
          {/* powiększony nakiełek */}
          <g>
            <path d={P([[190, dy - 48], [dx, dy - 48], ...b.dno, [dx, dy + 48], [190, dy + 48]])} fill={c.hatch} className="p-con" />
            <path d={P([b.kiel[0], [dx + 28, dy - 41.8], [350, dy - 41.8], [350, dy + 41.8], [dx + 28, dy + 41.8]])} className="cutter" />
            <line x1={b.dno[1][0]} y1={b.dno[1][1]} x2={dx} y2={dy - 25.6} className="p-acc thick" />
            <line x1={b.dno[4][0]} y1={b.dno[4][1]} x2={dx} y2={dy + 25.6} className="p-acc thick" />
            <T x={196} y={dy - 34} cls="t-sm">styk na stożku</T>
            <T x={b.dno[2][0] - 4} y={dy + 4} anchor="end" cls="t-sm">luz</T>
          </g>
        </g>
      )}
    </Fig>
  );
}

/* ================= imadło maszynowe — budowa (przekrój wzdłuż śruby) ================= */
export function ViseParts() {
  const bed = 124, base = 168, top = 78;
  return (
    <Fig id="tim" title="Imadło maszynowe — budowa" h={206}
      legend={[["acc", "płyty szczęk, siła mocowania Fsp i reakcja R"], "stock"]}
      marks={[<>Korpus z prowadnicą, przykręcony do stołu.</>, <>Szczęka stała: baza w osi Y.</>, <>Szczęka ruchoma, przesuwana śrubą.</>, <>Śruba z łożyskiem oporowym, obracana rękojeścią.</>, <>Dwie podkładki równoległe: baza w osi Z.</>, <>Przedmiot leży na podkładkach. h to wystawanie ponad płyty szczęk, a nie prześwit dla oprawki.</>]}
      caption={<>Przekrój imadła maszynowego wzdłuż śruby; proporcje poglądowe.</>}>
      {(c) => (
        <g>
          <line x1={4} y1={base} x2={356} y2={base} className="axis-c" />
          <T x={352} y={base + 14} anchor="end" cls="t-sm t-mut">stół</T>
          <path d={P([[18, bed], [332, bed], [332, base], [18, base]])} className="holder" />
          <path d={P([[30, top - 12], [80, top - 12], [80, bed], [30, bed]])} className="holder" />
          <path d={P([[80, top], [88, top], [88, bed], [80, bed]])} className="p-fill-acc" />
          <path d={P([[80, top], [88, top], [88, bed], [80, bed]])} className="p-acc" fill="none" />
          <path d={P([[210, top - 12], [262, top - 12], [262, bed + 10], [210, bed + 10]])} className="holder" />
          <path d={P([[202, top], [210, top], [210, bed], [202, bed]])} className="p-fill-acc" />
          <path d={P([[202, top], [210, top], [210, bed], [202, bed]])} className="p-acc" fill="none" />
          <path d={P([[150, bed + 16], [336, bed + 16], [336, bed + 26], [150, bed + 26]])} className="cutter" />
          {Array.from({ length: 11 }, (_, i) => <line key={i} x1={160 + i * 16} y1={bed + 16} x2={166 + i * 16} y2={bed + 26} className="p-ext" />)}
          <path d={P([[336, bed + 12], [350, bed + 12], [350, bed + 30], [336, bed + 30]])} className="cutter" />
          {[94, 182].map((x) => <path key={x} d={P([[x, 102], [x + 14, 102], [x + 14, bed], [x, bed]])} className="cutter" />)}
          <path d={P([[88, 60], [202, 60], [202, 102], [88, 102]])} fill={c.hatch} className="p-con" />
          <line x1={250} y1={92} x2={204} y2={92} className="p-acc thick" markerEnd={c.a("acc")} />
          <T x={238} y={86} cls="t-sm t-acc t-b">Fsp</T>
          <line x1={40} y1={92} x2={86} y2={92} className="p-acc thick" markerEnd={c.a("acc")} />
          <T x={42} y={86} cls="t-sm t-acc t-b">R</T>
          <line x1={210} y1={top} x2={226} y2={top} className="p-ext" />
          <line x1={202} y1={60} x2={226} y2={60} className="p-ext" />
          <Dim c={c} x1={222} y1={60} x2={222} y2={top} label="h" lside={1} />
          <Step x={60} y={150} n={1} />
          <line x1={55} y1={top - 12} x2={55} y2={40} className="p-ext" /><Step x={55} y={34} n={2} />
          <line x1={248} y1={top - 12} x2={290} y2={40} className="p-ext" /><Step x={296} y={34} n={3} />
          <line x1={320} y1={bed + 16} x2={320} y2={104} className="p-ext" /><Step x={320} y={98} n={4} />
          <line x1={102} y1={bed - 4} x2={118} y2={146} className="p-ext" /><line x1={188} y1={bed - 4} x2={126} y2={150} className="p-ext" /><Step x={120} y={152} n={5} />
          <line x1={146} y1={60} x2={146} y2={40} className="p-ext" /><Step x={146} y={34} n={6} />
        </g>
      )}
    </Fig>
  );
}

/* ================= ustawienie imadła czujnikiem (widok z góry) ================= */
export function ViseIndicate() {
  const y0 = 64, y1 = 150, xL = 54, xR = 306, jaw = 92;
  return (
    <Fig id="tiu" title="Ustawienie imadła równolegle do osi X" h={196}
      legend={[["acc", "ruch końcówki względem szczęki stałej"]]}
      marks={[<>Śruba lewa dokręcona: oś obrotu imadła przy ustawianiu.</>, <>Śruba prawa lekko dokręcona: imadło da się obrócić lekkim stuknięciem.</>, <>Końcówka czujnika na płycie szczęki stałej. Przejazd wzdłuż osi X, na stałej wysokości.</>, <>Odczyty [mm] z całej drogi. Liczy się różnica największego i najmniejszego, tu 0,03 mm, a nie same końce.</>]}
      caption={<>Imadło na stole frezarki w widoku z góry; proporcje poglądowe.</>}>
      {(c) => (
        <g>
          {[30, 176].map((y) => <line key={y} x1={4} y1={y} x2={356} y2={y} className="p-cons" />)}
          <T x={8} y={192} cls="t-sm t-mut">rowek teowy stołu</T>
          <path d={P([[xL, y0], [xR, y0], [xR, y1], [xL, y1]])} className="holder" />
          <path d={P([[xL + 6, y0 + 6], [xR - 6, y0 + 6], [xR - 6, jaw], [xL + 6, jaw]])} className="holder" />
          <line x1={xL + 6} y1={jaw} x2={xR - 6} y2={jaw} className="thick p-acc" />
          <path d={P([[xL + 6, y1 - 30], [xR - 6, y1 - 30], [xR - 6, y1 - 6], [xL + 6, y1 - 6]])} className="holder" />
          <circle cx={xL - 14} cy={(y0 + y1) / 2} r={7} className="cutter" />
          <circle cx={xR + 14} cy={(y0 + y1) / 2} r={7} className="holder" />
          <line x1={xL + 30} y1={jaw + 12} x2={xR - 30} y2={jaw + 12} className="p-acc" markerEnd={c.a("acc")} />
          <T x={180} y={jaw + 28} anchor="middle" cls="t-sm t-acc">ruch końcówki względem szczęki</T>
          <circle cx={xL + 30} cy={jaw + 4} r={4} className="p-con" fill="none" />
          <circle cx={xR - 30} cy={jaw + 4} r={4} className="p-con" fill="none" strokeDasharray="2 2" />
          <circle cx={180} cy={jaw + 4} r={4} className="p-con" fill="none" strokeDasharray="2 2" />
          <T x={180} y={y0 - 8} anchor="middle" cls="t-sm t-b">+0,03 mm</T>
          <T x={xL + 30} y={y0 - 8} anchor="middle" cls="t-sm">0,00 mm</T>
          <T x={xR - 30} y={y0 - 8} anchor="middle" cls="t-sm">0,00 mm</T>
          <T x={180} y={y0 - 22} anchor="middle" cls="t-sm t-mut">przejazd 100 mm</T>
          <line x1={xL - 14} y1={(y0 + y1) / 2 + 9} x2={xL - 14} y2={y1 + 10} className="p-ext" /><Step x={xL - 14} y={y1 + 16} n={1} />
          <line x1={xR + 14} y1={(y0 + y1) / 2 + 9} x2={xR + 14} y2={y1 + 10} className="p-ext" /><Step x={xR + 14} y={y1 + 16} n={2} />
          <line x1={xL + 30} y1={jaw + 8} x2={xL + 60} y2={y1 - 36} className="p-ext" /><Step x={xL + 66} y={y1 - 40} n={3} />
          <line x1={xR - 30} y1={y0 - 4} x2={xR - 30} y2={y0 - 2} className="p-ext" /><Step x={xR - 6} y={y0 - 12} n={4} />
          <T x={180} y={y1 - 14} anchor="middle" cls="t-sm t-mut">szczęka ruchoma</T>
          <T x={180} y={y0 + 20} anchor="middle" cls="t-sm t-mut">szczęka stała</T>
        </g>
      )}
    </Fig>
  );
}

/* ================= miniatury kart działu (raport 08, decyzja 3A: osobne uproszczone miniatury bez numerów) ================= */
const R4 = (x: number, y: number, w: number, h: number) => P([[x, y], [x + w, y], [x + w, y + h], [x, y + h]]);

/** 08.01: kostka w imadle z góry — co ustala, co dociska */
export function MiniUstalanie() {
  return (
    <Fig id="mu1" title="Ustalanie, mocowanie i podparcie" w={320} h={180}>
      {(c) => (
        <g>
          <path d={R4(50, 34, 220, 16)} className="p-fill-acc" /><path d={R4(50, 34, 220, 16)} className="p-acc" fill="none" />
          <path d={R4(64, 50, 170, 80)} fill={c.hatch} className="p-con" />
          <path d={R4(50, 130, 220, 16)} className="holder" />
          <path d={R4(50, 64, 14, 52)} className="p-fill-acc" /><path d={R4(50, 64, 14, 52)} className="p-acc" fill="none" />
          <line x1={150} y1={170} x2={150} y2={150} className="p-acc thick" markerEnd={c.a("acc")} />
          <T x={160} y={26} anchor="middle" cls="t-sm t-acc">ustala: szczęka stała</T>
          <T x={44} y={94} anchor="end" cls="t-sm t-acc">opór</T>
          <T x={160} y={174} cls="t-sm">dociska: szczęka ruchoma</T>
        </g>
      )}
    </Fig>
  );
}

/** 08.02: trzy grupy styków 3-2-1 */
export function Mini321() {
  const tri = (x: number, y: number) => P([[x, y], [x - 8, y + 12], [x + 8, y + 12]]);
  const triR = (x: number, y: number) => P([[x, y], [x - 12, y - 8], [x - 12, y + 8]]);
  return (
    <Fig id="mu2" title="Ustalanie według zasady 3-2-1" w={320} h={180}>
      {(c) => (
        <g>
          <path d={R4(90, 40, 170, 100)} fill={c.hatch} className="p-con" />
          {[[110, 128], [240, 128], [175, 56]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={7} className="p-acc" fill="none" strokeWidth={2} />)}
          {[[120, 140], [230, 140]].map(([x, y], i) => <path key={i} d={tri(x, y)} className="p-fill-acc" />)}
          <path d={triR(90, 90)} className="p-fill-acc" />
          <T x={175} y={170} anchor="middle" cls="t-sm t-acc">3 na spodzie · 2 z boku · 1 z czoła</T>
          <T x={175} y={28} anchor="middle" cls="t-sm">widok z góry</T>
        </g>
      )}
    </Fig>
  );
}

/** 08.03: imadło — szczęka stała i podkładki */
export function MiniImadlo() {
  return (
    <Fig id="mu3" title="Imadło maszynowe" w={320} h={180}>
      {(c) => (
        <g>
          <path d={R4(40, 146, 240, 18)} className="holder" />
          <path d={R4(70, 52, 26, 94)} className="p-fill-acc" /><path d={R4(70, 52, 26, 94)} className="p-acc" fill="none" />
          <path d={R4(224, 52, 26, 94)} className="holder" />
          <path d={R4(104, 108, 16, 38)} className="p-fill-acc" /><path d={R4(200, 108, 16, 38)} className="p-fill-acc" />
          <path d={R4(96, 62, 128, 46)} fill={c.hatch} className="p-con" />
          <line x1={292} y1={86} x2={254} y2={86} className="p-acc thick" markerEnd={c.a("acc")} />
          <T x={83} y={40} anchor="middle" cls="t-sm t-acc">szczęka stała</T>
          <T x={160} y={176} anchor="middle" cls="t-sm t-acc">podkładki</T>
        </g>
      )}
    </Fig>
  );
}

/** 08.04: uchwyt trzyszczękowy i kieł, bez numerów */
export function MiniUchwyt() {
  return (
    <Fig id="mu4" title="Uchwyty tokarskie i podparcie kłem" w={320} h={180}>
      {(c) => (
        <g>
          <line x1={10} x2={310} y1={90} y2={90} className="axis-c" />
          <path d={R4(14, 30, 40, 120)} className="holder" />
          <path d={R4(54, 56, 40, 14)} className="p-fill-acc" /><path d={R4(54, 110, 40, 14)} className="p-fill-acc" />
          <path d={R4(54, 70, 196, 40)} fill={c.hatch} className="p-con" />
          <path d={P([[244, 90], [262, 78], [300, 78], [300, 102], [262, 102]])} className="p-fill-acc" />
          <T x={74} y={46} anchor="middle" cls="t-sm t-acc">szczęki</T>
          <T x={282} y={70} anchor="middle" cls="t-sm t-acc">kieł</T>
          <T x={150} y={146} anchor="middle" cls="t-sm">zacisk · położenie · podparcie</T>
        </g>
      )}
    </Fig>
  );
}

/** 08.07: nóż w bloku głowicy, oś wrzeciona */
export function MiniNoz() {
  return (
    <Fig id="mu5" title="Mocowanie noża tokarskiego i wytaczaka" w={320} h={180}>
      {(c) => (
        <g>
          <circle cx={110} cy={92} r={56} fill={c.hatch} className="p-con" />
          <line x1={40} x2={180} y1={92} y2={92} className="axis-c" /><line x1={110} x2={110} y1={22} y2={162} className="axis-c" />
          <path d={P([[166, 92], [180, 84], [232, 84], [232, 100], [180, 100]])} className="cutter" />
          <path d={R4(232, 70, 40, 44)} className="holder" />
          <path d={R4(272, 40, 30, 104)} className="holder" />
          <line x1={150} x2={170} y1={92} y2={92} className="p-acc thick" />
          <T x={252} y={130} anchor="middle" cls="t-sm">blok</T>
          <T x={287} y={34} anchor="middle" cls="t-sm">głowica</T>
          <T x={168} y={76} anchor="middle" cls="t-sm t-acc">ostrze na osi</T>
        </g>
      )}
    </Fig>
  );
}

/** 08.08: próba BIG DAISHOWA — dwa punkty pomiarowe, bez linii prognozy */
export function ProbaBicia() {
  const bar = (x: number, h: number, cls: string) => <path d={P([[x, 160 - h], [x + 34, 160 - h], [x + 34, 160], [x, 160]])} className={cls} />;
  return (
    <Fig id="tpbi" title="Próba BIG DAISHOWA: frez z węglika ⌀10, 4 ostrza" h={200}
      legend={[["acc", "po zmniejszeniu bicia"], ["con", "przed"]]}
      caption={<>Dwa punkty z jednej próby producenta: bicie 0,0006″ i 0,00008″ (15,24 i 2,03 µm), droga skrawania dłuższa o około 30%. Tylko te dwa pomiary, bez linii prognozy.</>}>
      {() => (
        <g>
          <T x={90} y={22} anchor="middle" cls="t-b">Bicie [µm]</T>
          <T x={270} y={22} anchor="middle" cls="t-b">Droga skrawania</T>
          <line x1={30} x2={160} y1={160} y2={160} className="ax" /><line x1={210} x2={340} y1={160} y2={160} className="ax" />
          {bar(48, 15.24 * 7, "cutter")}{bar(108, 2.03 * 7, "p-fill-acc")}
          <T x={65} y={160 - 15.24 * 7 - 6} anchor="middle" cls="t-sm t-mono">15,24</T>
          <T x={125} y={160 - 2.03 * 7 - 6} anchor="middle" cls="t-sm t-mono">2,03</T>
          {bar(228, 90, "cutter")}{bar(288, 117, "p-fill-acc")}
          <T x={245} y={64} anchor="middle" cls="t-sm t-mono">100%</T>
          <T x={305} y={37} anchor="middle" cls="t-sm t-mono">ok. 130%</T>
          {[["przed", 65], ["po", 125], ["przed", 245], ["po", 305]].map(([t, x]) => <T key={`${t}${x}`} x={Number(x)} y={176} anchor="middle" cls="t-sm t-mut">{t}</T>)}
        </g>
      )}
    </Fig>
  );
}

/** 08.05: stożek w gnieździe wrzeciona, styk podświetlony */
export function MiniZlacze() {
  return (
    <Fig id="mu6" title="Złącza oprawki z wrzecionem" w={320} h={180}>
      {(c) => (
        <g>
          <path d={P([[60, 14], [60, 110], [130, 110], [146, 40], [174, 40], [190, 110], [260, 110], [260, 14]])} fill={c.hatch} className="p-con" />
          <path d={P([[130, 112], [146, 42], [174, 42], [190, 112]])} className="cutter" />
          <path d={R4(108, 112, 104, 18)} className="cutter" /><path d={R4(138, 130, 44, 36)} className="cutter" />
          <line x1={130} y1={112} x2={146} y2={42} className="p-acc thick" /><line x1={190} y1={112} x2={174} y2={42} className="p-acc thick" />
          <line x1={108} y1={111} x2={212} y2={111} className="p-acc thick" />
          <T x={244} y={136} anchor="middle" cls="t-sm t-acc">stożek i czoło</T>
        </g>
      )}
    </Fig>
  );
}

/** 08.08: frez od czoła z przesuniętą osią */
export function MiniBicie() {
  return (
    <Fig id="mu7" title="Bicie i wysięg narzędzia" w={320} h={180}>
      {() => (
        <g>
          <circle cx={110} cy={90} r={56} className="p-cons" fill="none" />
          <circle cx={122} cy={90} r={56} className="p-con" fill="none" />
          {[0, 90, 180, 270].map((a) => <circle key={a} cx={Math.round(122 + 56 * Math.cos((a * Math.PI) / 180))} cy={Math.round(90 - 56 * Math.sin((a * Math.PI) / 180))} r={5} className="mz-on" />)}
          <circle cx={110} cy={90} r={2.5} className="cz-os" /><circle cx={122} cy={90} r={2.5} className="p-fill-acc" />
          <path d={R4(220, 20, 34, 40)} className="holder" />
          <path d="M 230 60 Q 230 120 244 160 L 254 160 Q 244 120 244 60 Z" className="cutter" />
          <T x={110} y={170} anchor="middle" cls="t-sm">bicie</T>
          <T x={262} y={170} anchor="middle" cls="t-sm">ugięcie</T>
        </g>
      )}
    </Fig>
  );
}

export const mocowanieFigs: Record<string, () => ReactNode> = {
  "tech-oprawki-przekroj": () => <ChuckTypes />,
  "tech-zlacza-wrzeciona": () => <Zlacza />,
  "tech-zbieznosc": () => <Zbieznosc />,
  "tech-mini-zlacze": () => <MiniZlacze />,
  "tech-mini-bicie": () => <MiniBicie />,
  "tech-bicie-ostrzy": () => <BicieOstrzy />,
  "tech-ugiecie-warianty": () => <UgiecieWarianty />,
  "tech-proba-bicia": () => <ProbaBicia />,
  "tech-uchwyt-kiel": () => <ChuckTailstock />,
  "tech-uchwyt-obroty": () => <ChuckForce />,
  "tech-imadlo-budowa": () => <ViseParts />,
  "tech-imadlo-ustawienie": () => <ViseIndicate />,
  "tech-bazowanie-321": () => <Rzuty321 />,
  "tech-bazowanie-zadzior": () => <Zadzior />,
  "tech-zamocowania": () => <Zamocowania />,
  "tech-kostka-przesuniecie": () => <KostkaPrzesuniecie />,
  "tech-walek-opor": () => <WalekOpor />,
  "tech-imadlo-przejazd": () => <PrzejazdImadlo />,
  "tech-imadlo-przyleganie": () => <Przyleganie />,
  "tech-mini-ustalanie": () => <MiniUstalanie />,
  "tech-mini-321": () => <Mini321 />,
  "tech-mini-imadlo": () => <MiniImadlo />,
  "tech-mini-uchwyt": () => <MiniUchwyt />,
  "tech-mini-noz": () => <MiniNoz />,
  "tech-przelozenie-bicie": () => <PrzelozenieBicie />,
  "tech-podparcie-walka": () => <PodparcieWalka />,
  "tech-wysokosc-ostrza": () => <WysokoscOstrza />,
  "tech-wysieg-wytaczaka": () => <WysiegWytaczaka />,
  "tech-mocowanie-noza-3d": () => <Mocowanie3D />,
};
