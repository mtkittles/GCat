import type { ReactNode } from "react";
import { T, type Ctx } from "@/components/fig";
import { Noz } from "@/components/fig-narzedzia";
import { dziura, GWINT, PRZECIAGACZ, rGwintu, rPrzeciagniety, rZeba, suw, type Pkt } from "@/lib/metody";

/*
  Schematy ruchu 17 metod (raport 01–09, F2b1). Każdy to funkcja postępu u = 0…1, pole 360 × 220.
  g: geometria, l: strzałki i napisy (znikają w powiększeniu), z: miejsce usuwania materiału.
  Narzędzia obrotowe kręcą się zgodnie z ruchem wskazówek zegara, patrząc od wrzeciona: przód idzie w lewo.
  Schematy nie są w skali; cienkie warstwy są pogrubione.
*/
export interface Schemat { g: ReactNode; l: ReactNode; z: Pkt }
type Rys = (u: number, c: Ctx, id: string) => Schemat;

export const n2 = (v: number) => Math.round(v * 100) / 100;
export const P = (pts: Pkt[]) => pts.map(([x, y], i) => `${i ? "L" : "M"}${n2(x)} ${n2(y)}`).join("") + "Z";
export const TAU = Math.PI * 2, clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
export const mod1 = (v: number) => v - Math.floor(v);
/** powtarzalna liczba 0…1 z numeru */
const los = (i: number) => mod1(Math.sin(i * 127.1 + 11.7) * 43758.5453);
const CX = 180;

/* ---------- wspólne elementy ---------- */
export const Glowny = ({ d, c }: { d: string; c: Ctx }) => <path d={d} className="p-acc met-ruch" markerEnd={c.a("acc")} />;
const Tam = ({ d, c }: { d: string; c: Ctx }) => <path d={d} className="p-acc met-ruch" markerStart={c.a("acc")} markerEnd={c.a("acc")} />;
export const Posuw = ({ d, c, oba = false }: { d: string; c: Ctx; oba?: boolean }) => <path d={d} className="p-con met-ruch" fill="none" markerStart={oba ? c.a("con") : undefined} markerEnd={c.a("con")} />;
/** obrót wokół osi pionowej: przednia część łuku idzie w lewo */
export const obrotV = (y: number, r: number, cx = CX) => `M${cx + r} ${y}A${r} ${n2(r * 0.32)} 0 0 1 ${cx - r} ${y}`;

/** Przekrój płyty z otworem o zarysie h: [promień, y] od góry. */
function Przekroj({ c, h, xL, xR, yT, yB, cx = CX }: { c: Ctx; h: Pkt[]; xL: number; xR: number; yT: number; yB: number; cx?: number }) {
  const prawa = h.map(([r, y]) => [cx + r, y] as Pkt), lewa = h.map(([r, y]) => [cx - r, y] as Pkt);
  const slepy = h[h.length - 1][0] < 1e-6;
  if (slepy) return <path d={P([[xL, yT], ...lewa, ...prawa.slice(0, -1).reverse(), [xR, yT], [xR, yB], [xL, yB]])} fill={c.hatch} className="p-con" />;
  return (
    <g>
      <path d={`M${n2(cx - h[0][0])} ${yT}H${n2(cx + h[0][0])}M${n2(cx - h[h.length - 1][0])} ${yB}H${n2(cx + h[h.length - 1][0])}`} className="p-ext" />
      <path d={P([[xL, yT], ...lewa, [lewa[lewa.length - 1][0], yB], [xL, yB]])} fill={c.hatch} className="p-con" />
      <path d={P([[xR, yT], ...prawa, [prawa[prawa.length - 1][0], yB], [xR, yB]])} fill={c.hatch} className="p-con" />
    </g>
  );
}

/** Rowki śrubowe na walcu: prawa linia śrubowa („/”), wzór idzie w lewo. */
export function Rowki({ id, x, y, w, h, ph, skok = 20 }: { id: string; x: number; y: number; w: number; h: number; ph: number; skok?: number }) {
  if (h <= 0) return null;
  const b = h * 0.75, n = Math.ceil((w + b) / skok) + 2;
  return (
    <g>
      <clipPath id={id}><rect x={n2(x)} y={n2(y)} width={n2(w)} height={n2(h)} /></clipPath>
      <g clipPath={`url(#${id})`}>
        {Array.from({ length: n }, (_, i) => { const x0 = x - b + (i - mod1(ph)) * skok; return <path key={i} d={`M${n2(x0)} ${n2(y + h)}L${n2(x0 + b)} ${n2(y)}`} className="met-rowek" />; })}
      </g>
    </g>
  );
}
/** Proste ostrza na walcu: widoczne krawędzie przesuwają się w lewo. */
export function Proste({ r, y0, y1, ph, z = 6, cx = CX }: { r: number; y0: number; y1: number; ph: number; z?: number; cx?: number }) {
  return <g>{Array.from({ length: z }, (_, i) => { const a = mod1((i + ph) / z) * TAU; return Math.sin(a) > 0.12 ? <path key={i} d={`M${n2(cx + r * Math.cos(a))} ${n2(y0)}V${n2(y1)}`} className="met-rowek" /> : null; })}</g>;
}
const Oprawka = ({ w = 52, y = 6, h = 30 }: { w?: number; y?: number; h?: number }) => <rect x={CX - w / 2} y={n2(y)} width={w} height={h} className="holder" />;
const Os = ({ y0 = 2, y1 = 216 }: { y0?: number; y1?: number }) => <line x1={CX} y1={y0} x2={CX} y2={y1} className="axis-c" />;
/** Wióry wyrzucane nad krawędź otworu. */
function Wiory({ x, y, u, n = 4 }: { x: number; y: number; u: number; n?: number }) {
  return <g>{Array.from({ length: n }, (_, i) => {
    const s = mod1(u * 9 + i / n), z = i % 2 ? 1 : -1;
    return <path key={i} d={`M${n2(CX + z * (x + 34 * s))} ${n2(y - 26 * s * (1 - s) * 4 * (0.6 + 0.4 * los(i)))}q4 -7 9 -2q2 6 -4 6`} className="met-wior" opacity={n2(1 - s * s)} />;
  })}</g>;
}
const Praca = ({ children, y, x = 352, cls = "" }: { children: ReactNode; y: number; x?: number; cls?: string }) => <T x={x} y={y} anchor="end" cls={`t-sm ${cls}`}>{children}</T>;

/* ---------- obróbka wiórowa ---------- */
const toczenie: Rys = (u, c) => {
  const y = 118, r0 = 46, r1 = 33, xk = 306, xt = xk + 6 - 176 * u, xc = Math.min(xt, xk);
  return {
    z: [xc, y - r1 - 6],
    g: <g>
      <rect x={14} y={y - 62} width={40} height={124} className="holder" /><rect x={54} y={y - 62} width={16} height={18} className="holder" /><rect x={54} y={y + 44} width={16} height={18} className="holder" />
      <path d={P([[54, y - r0], [xc, y - r0], [xc, y - r1], [xk, y - r1], [xk, y + r1], [xc, y + r1], [xc, y + r0], [54, y + r0]])} className="p-con walek-kon" />{xc < xk && <path d={`M${n2(xc)} ${y - r1}V${y + r1}`} className="walek-kr" />}
      {xc < xk && <path d={`M${n2(xc)} ${y - r0}H${xk}M${n2(xc)} ${y + r0}H${xk}`} className="p-cons" />}
      {[0, 1, 2, 3, 4].map((i) => { const a = mod1(i / 5 + u * 5) * Math.PI, k = Math.cos(a); return <path key={i} d={`M74 ${n2(y - r0 * k)}H${n2(xc - 3)}M${n2(xc + 3)} ${n2(y - r1 * k)}H${xk - 3}`} className="met-obrot" opacity={n2(0.25 + 0.6 * Math.sin(a))} />; })}
      <line x1={6} y1={y} x2={340} y2={y} className="axis-c" />
      <Noz typ="zgrubny" tip={[n2(xt), y - r1]} s={2.2} dl={36} kraw={0} />
      {xt < xk && <path d={`M${n2(xt)} ${y - r1 - 1}q-4 -14 3 -21q10 -9 14 1q2 9 -7 8`} className="met-wior" />}
    </g>,
    l: <g>
      <Glowny c={c} d={`M326 ${y - 24}A9 24 0 0 1 326 ${y + 24}`} /><T x={350} y={y + 42} anchor="end" cls="t-sm t-acc">ruch główny</T>
      <Posuw c={c} d={`M${n2(xt - 12)} ${y - r0 - 26}H${n2(xt - 44)}`} /><T x={n2(clamp(xt - 28, 34, 300))} y={y - r0 - 34} anchor="middle" cls="t-sm">posuw</T>
      <T x={60} y={206} cls="t-sm t-mut">uchwyt i pręt</T>
    </g>,
  };
};

const frezowanie: Rys = (u, c, id) => {
  const yT = 116, yd = 142, R = 24, x = 24 + 270 * u, xe = clamp(x + R, 40, 326);
  return {
    z: [xe, yd - 12],
    g: <g>
      <path d={P(xe > 40 ? [[40, yd], [xe, yd], [xe, yT], [326, yT], [326, 196], [40, 196]] : [[40, yT], [326, yT], [326, 196], [40, 196]])} fill={c.hatch} className="p-con" />
      {xe > 40 && <path d={`M40 ${yT}H${n2(xe)}`} className="p-cons" />}
      <rect x={n2(x - 30)} y={6} width={60} height={34} className="holder" /><rect x={n2(x - R)} y={40} width={2 * R} height={yd - 40} className="cutter" />
      <Rowki id={`${id}f`} x={x - R} y={62} w={2 * R} h={yd - 62} ph={u * 30} />
      {xe < 326 && xe > 40 && [0, 1, 2, 3].map((i) => { const s = mod1(u * 12 + i / 4); return <path key={i} d={`M${n2(xe + 4 + 32 * s)} ${n2(yT - 8 - 90 * s * (1 - s))}q4 -6 9 -1q1 5 -4 5`} className="met-wior" opacity={n2(1 - s * s)} />; })}
    </g>,
    l: <g>
      <Glowny c={c} d={obrotV(50, 34, n2(x))} /><Posuw c={c} d={x < 200 ? `M${n2(x + 40)} 24H${n2(x + 74)}` : `M${n2(x - 74)} 24H${n2(x - 40)}`} />
      {x < 200 ? <><T x={n2(x + 80)} y={28} cls="t-sm">posuw</T><T x={n2(x + 42)} y={62} cls="t-sm t-acc">ruch główny</T></> : <><T x={n2(x - 80)} y={28} anchor="end" cls="t-sm">posuw</T><T x={n2(x - 42)} y={62} anchor="end" cls="t-sm t-acc">ruch główny</T></>}
      <T x={40} y={211} cls="t-sm t-mut">przedmiot w przekroju</T>
    </g>,
  };
};

/** Wysokość strzałek: jedzie z narzędziem, ale zostaje nad płytą. */
const wys = (y: number) => clamp(y - 100, 22, 56);
/** Wspólny układ narzędzi osiowych: strzałki po prawej, posuw w dół po lewej. */
const osiowe = (c: Ctx, y: number, r: number, przekroj = "płyta w przekroju", posuw = "posuw") => (
  <g>
    <Glowny c={c} d={obrotV(n2(y), r)} /><T x={n2(CX + r + 6)} y={n2(y + 4)} cls="t-sm t-acc">ruch główny</T>
    <Posuw c={c} d={`M${CX - r - 16} ${n2(y - 14)}V${n2(y + 18)}`} /><T x={CX - r - 24} y={n2(y + 6)} anchor="end" cls="t-sm">{posuw}</T>
    <T x={70} y={211} cls="t-sm t-mut">{przekroj}</T>
  </g>
);

const wiercenie: Rys = (u, c, id) => {
  const yT = 96, yB = 190, R = 20, tip = 12, yb = 84 + 124 * u, yk = yb - tip;
  return {
    z: [CX + (yb > yT ? 11 : 0), clamp(yb - 6, yT, yB)],
    g: <g>
      <Przekroj c={c} h={dziura(R, tip, yb, yT, yB)} xL={70} xR={290} yT={yT} yB={yB} />
      <Oprawka y={yb - 152} h={30} /><path d={P([[CX - R, yb - 122], [CX + R, yb - 122], [CX + R, yk], [CX, yb], [CX - R, yk]])} className="cutter" />
      <Rowki id={`${id}w`} x={CX - R} y={yb - 104} w={2 * R} h={104 - tip} ph={u * 26} skok={26} />
      <path d={P([[CX - R, yk], [CX, yb], [CX + R, yk]]).slice(0, -1)} className="p-acc" />
      {yb > yT + 6 && <Wiory x={R + 4} y={yT} u={u} />}<Os />
    </g>,
    l: osiowe(c, wys(yb), 36),
  };
};

const powiercanie: Rys = (u, c, id) => {
  const yT = 96, yB = 190, R = 26, tip = 15.6, yb = 84 + 128 * u, yk = yb - tip;
  return {
    z: [CX + 18, clamp(yb - 11, yT, yB)],
    g: <g>
      <Przekroj c={c} h={dziura(R, tip, yb, yT, yB, 11)} xL={70} xR={290} yT={yT} yB={yB} />
      <Oprawka y={yb - 156} h={30} w={60} /><path d={P([[CX - R, yb - 126], [CX + R, yb - 126], [CX + R, yk], [CX, yb], [CX - R, yk]])} className="cutter" />
      <Rowki id={`${id}p`} x={CX - R} y={yb - 104} w={2 * R} h={104 - tip} ph={u * 26} skok={30} />
      <path d={`M${CX - R} ${n2(yk)}L${CX - 11} ${n2(yb - tip * 11 / R)}M${CX + R} ${n2(yk)}L${CX + 11} ${n2(yb - tip * 11 / R)}`} className="p-acc" />
      {yb > yT + 10 && <Wiory x={R + 4} y={yT} u={u} />}<Os />
    </g>,
    l: <g>{osiowe(c, wys(yb), 40)}{yb < 170 && <><path d={`M${CX + 8} 182L300 206`} className="p-ext" /><T x={352} y={211} anchor="end" cls="t-sm">otwór wstępny</T></>}</g>,
  };
};

const rozwiercanie: Rys = (u, c) => {
  const yT = 96, yB = 190, R = 18, r0 = 15, yb = 98 + 110 * u, yk = yb - R, yc = yb - r0 + 2;
  return {
    z: [CX + 16, clamp(yk + 1, yT, yB)],
    g: <g>
      <Przekroj c={c} h={dziura(R, R, yb, yT, yB, r0)} xL={70} xR={290} yT={yT} yB={yB} />
      <Oprawka y={yb - 152} h={30} /><rect x={CX - 11} y={n2(yb - 122)} width={22} height={38} className="cutter" />
      <path d={P([[CX - R, yb - 86], [CX + R, yb - 86], [CX + R, yk], [CX + r0 - 2, yc], [CX - r0 + 2, yc], [CX - R, yk]])} className="cutter" />
      <Proste r={R} y0={yb - 86} y1={yk + 1} ph={u * 34} />
      <path d={`M${CX - R} ${n2(yk)}L${CX - r0 + 2} ${n2(yc)}M${CX + R} ${n2(yk)}L${CX + r0 - 2} ${n2(yc)}`} className="p-acc" /><Os />
    </g>,
    l: <g>{osiowe(c, wys(yb), 36)}<Praca y={211}>naddatek pogrubiony</Praca></g>,
  };
};

const wytaczanie: Rys = (u, c) => {
  const yT = 96, yB = 190, r0 = 32, R = 40, y = 88 + 112 * u, a = u * 9 * TAU, k = Math.cos(a), przod = Math.sin(a) >= 0;
  const h: Pkt[] = y <= yT ? [[r0, yT], [r0, yB]] : y >= yB ? [[R, yT], [R, yB]] : [[R, yT], [R, y], [r0, y], [r0, yB]];
  const plytka = <path d={P([[CX + 10 * k, y - 7], [CX + R * k, y], [CX + (R - 3) * k, y + 8], [CX + 10 * k, y + 9]])} className="met-plytka" />;
  return {
    z: [CX + R - 3, clamp(y, yT, yB)],
    g: <g>
      <Przekroj c={c} h={h} xL={70} xR={290} yT={yT} yB={yB} />
      {!przod && plytka}<Oprawka y={y - 146} h={30} w={60} /><rect x={CX - 16} y={n2(y - 116)} width={32} height={128} className="cutter" />{przod && plytka}<Os />
    </g>,
    l: <g>{osiowe(c, wys(y), 40)}<Praca y={211}>jedno ostrze</Praca></g>,
  };
};

const poglebianie: Rys = (u, c, id) => {
  const yT = 104, yB = 194, r0 = 13, R = 28, y = 90 + 52 * Math.min(1, u * 1.15);
  const h: Pkt[] = y <= yT ? [[r0, yT], [r0, yB]] : [[R, yT], [R, y], [r0, y], [r0, yB]];
  return {
    z: [CX + 21, Math.max(y, yT)],
    g: <g>
      <Przekroj c={c} h={h} xL={70} xR={290} yT={yT} yB={yB} />
      <Oprawka y={y - 86} h={26} /><rect x={CX - R} y={n2(y - 60)} width={2 * R} height={60} className="cutter" /><rect x={CX - r0 + 1} y={n2(y)} width={2 * r0 - 2} height={26} className="cutter" />
      <Rowki id={`${id}g`} x={CX - R} y={y - 46} w={2 * R} h={46} ph={u * 22} skok={28} />
      <path d={`M${CX - R} ${n2(y)}H${CX - r0}M${CX + r0} ${n2(y)}H${CX + R}`} className="p-acc" />{y > yT + 4 && <Wiory x={R + 4} y={yT} u={u} />}<Os />
    </g>,
    l: <g>{osiowe(c, wys(y), 38)}<path d={`M${CX + 8} ${n2(y + 20)}L300 206`} className="p-ext" /><Praca y={211}>czop prowadzący</Praca></g>,
  };
};

const gwintowanie: Rys = (u, c) => {
  const yT = 96, yB = 188, yb = 92 + 116 * u, yg = yb - 82;
  const probki = (a: number, b: number) => { const o: number[] = []; for (let y = a; y < b; y += 2) o.push(y); o.push(b); return o; };
  const otwor: Pkt[] = probki(yT, yB).map((y) => [y < yb ? rGwintu(y, yb) : GWINT.r, y]);
  const zab = (y: number) => Math.min(rGwintu(y, yb), GWINT.r - 2 + (yb - y) * 0.3);
  const bok = probki(yg, yb);
  return {
    z: [CX + 17, clamp(yb - 14, yT, yB)],
    g: <g>
      <Przekroj c={c} h={otwor} xL={70} xR={290} yT={yT} yB={yB} />
      <Oprawka y={yg - 74} h={30} /><rect x={CX - 11} y={n2(yg - 44)} width={22} height={45} className="cutter" />
      <path d={P([...bok.map((y) => [CX + zab(y), y] as Pkt), ...bok.map((y) => [CX - zab(y), y] as Pkt).reverse()])} className="cutter" />
      <Proste r={12} y0={yg} y1={yb - 2} ph={(yb / GWINT.P) * 3} z={3} /><Os />
    </g>,
    l: osiowe(c, wys(yg), 36, "otwór w przekroju", "posuw = skok"),
  };
};

const przeciaganie: Rys = (u, c) => {
  const y = 110, xa = 132, xb = 236, { zeby, podzialka: p, r0 } = PRZECIAGACZ, x1 = 118 + 362 * u;
  const skok: number[] = [xb]; for (let i = 0; i < zeby; i++) { const x = x1 - i * p; if (x > xa && x < xb) skok.push(x); } skok.push(xa);
  const zarys = (z: 1 | -1): Pkt[] => { const o: Pkt[] = []; for (let i = 0; i < skok.length - 1; i++) { const r = rPrzeciagniety((skok[i] + skok[i + 1]) / 2, x1); o.push([skok[i], y + z * r], [skok[i + 1], y + z * r]); } return o; };
  const wBloku = Array.from({ length: zeby }, (_, i) => x1 - i * p).filter((x) => x > xa && x < xb);
  const zx = wBloku[0] ?? (u < 0.5 ? xa : xb);
  return {
    z: [zx, y - rPrzeciagniety(zx - 1, x1)],
    g: <g>
      {([-1, 1] as const).map((z) => <path key={z} d={P([[xa, y + z * 72], [xb, y + z * 72], ...zarys(z)])} fill={c.hatch} className="p-con" />)}
      <rect x={n2(x1 - zeby * p)} y={y - r0 + 4} width={n2(zeby * p)} height={2 * r0 - 8} className="cutter" /><rect x={n2(x1)} y={y - r0 + 2} width={360} height={2 * r0 - 4} className="cutter" />
      {Array.from({ length: zeby }, (_, i) => { const x = x1 - i * p, r = rZeba(i); return x > -10 && x < 380 ? <g key={i}>{([-1, 1] as const).map((z) => <path key={z} d={P([[x, y + z * (r0 - 4)], [x, y + z * r], [x - 5, y + z * r], [x - 15, y + z * (r0 - 4)]])} className="met-plytka" />)}</g> : null; })}
      <line x1={6} y1={y} x2={354} y2={y} className="axis-c" />
    </g>,
    l: <g>
      <Glowny c={c} d="M262 60H322" /><T x={292} y={50} anchor="middle" cls="t-sm t-acc">ruch główny</T>
      <T x={16} y={50} cls="t-sm">bez ruchu</T><T x={16} y={62} cls="t-sm">posuwowego</T><T x={184} y={211} anchor="middle" cls="t-sm t-mut">przedmiot w przekroju</T>
    </g>,
  };
};

const dlutowanie: Rys = (u, c) => {
  const q = suw(u, 6), yT = 88, yB = 184, ap = 4, x0 = 216, y = 72 + 126 * q.s;
  const dx = -ap * (q.nr + q.posuw), xr = x0 + ap, wciety = q.roboczy ? clamp(y, yT, yB) : yB; // powyżej `wciety` ścianka jest już pogłębiona
  const xp = x0 + ap + dx + ap * q.nr, xs = x0 + dx + ap * q.nr; // pozycje ścianek po i przed suwem (przedmiot już przesunięty)
  const prawa: Pkt[] = wciety <= yT ? [[xs, yT], [xs, yB]] : wciety >= yB ? [[xp, yT], [xp, yB]] : [[xp, yT], [xp, wciety], [xs, wciety], [xs, yB]];
  return {
    z: [xr - 2, clamp(y, yT, yB)],
    g: <g>
      <path d={P([[66 + dx, yT], [140 + dx, yT], [140 + dx, yB], [66 + dx, yB]])} fill={c.hatch} className="p-con" />
      <path d={P([...prawa, [310 + dx, yB], [310 + dx, yT]])} fill={c.hatch} className="p-con" />
      <path d={`M${n2(140 + dx)} ${yT}H${n2(xs)}M${n2(140 + dx)} ${yB}H${n2(xs)}`} className="p-ext" />
      <path d={P([[x0 - 34, -20], [x0 - 8, -20], [x0 - 8, y - 28], [xr, y - 10], [xr, y], [x0 - 34, y - 5]])} className="cutter" />
      {q.roboczy && y > yT && y < yB && <path d={`M${xr - 2} ${n2(y + 1)}q-6 10 -14 5q-5 -7 3 -9`} className="met-wior" />}
    </g>,
    l: <g>
      {q.roboczy ? <Glowny c={c} d="M160 18V60" /> : <path d="M160 60V18" className="p-cons met-ruch" markerEnd={c.a("dim")} />}
      <T x={152} y={36} anchor="end" cls="t-sm t-acc">ruch główny</T><T x={152} y={48} anchor="end" cls="t-sm">{q.roboczy ? "suw roboczy" : "suw powrotny"}</T>
      <Posuw c={c} d="M330 204H288" /><T x={280} y={208} anchor="end" cls="t-sm">posuw przedmiotu po skoku</T>
    </g>,
  };
};

const struganie: Rys = (u, c) => {
  const q = suw(u, 6), xa = 26, xb = 216, yT = 112, yd = 126, yB = 176, x = xa - 14 + (xb - xa + 28) * q.s, b = 10;
  const xc = q.roboczy ? clamp(x, xa, xb) : xb, xN = 296, xL = xN - b * (q.nr + q.posuw), zrobione = q.nr + (q.roboczy ? 0 : 1);
  return {
    z: [xc, yd - 6],
    g: <g>
      <path d={P(q.posuw > 0 || xc <= xa ? [[xa, yT], [xb, yT], [xb, yB], [xa, yB]] : xc >= xb ? [[xa, yd], [xb, yd], [xb, yB], [xa, yB]] : [[xa, yd], [xc, yd], [xc, yT], [xb, yT], [xb, yB], [xa, yB]])} fill={c.hatch} className="p-con" />
      <path d={P([[x, yd], [x - 5, yd - 34], [x - 5, 34], [x - 27, 34], [x - 27, yd - 30], [x - 8, yd - 3]])} className="cutter" /><rect x={n2(x - 36)} y={24} width={40} height={22} className="holder" />
      {q.roboczy && xc > xa && xc < xb && <path d={`M${n2(x + 1)} ${yd - 2}q10 -12 6 -22q-8 -8 -5 4`} className="met-wior" />}
      {/* widok wzdłuż suwu: kolejne pasy obrobionej powierzchni */}
      <path d={P(zrobione === 0 ? [[xL, yT], [xL + 6 * b, yT], [xL + 6 * b, yB], [xL, yB]] : zrobione >= 6 ? [[xL, yd], [xL + 6 * b, yd], [xL + 6 * b, yB], [xL, yB]] : [[xL, yd], [xL + zrobione * b, yd], [xL + zrobione * b, yT], [xL + 6 * b, yT], [xL + 6 * b, yB], [xL, yB]])} fill={c.hatch} className="p-con" />
      <path d={P([[xN, yd], [xN + b, yd], [xN + b + 4, 60], [xN - 4, 60]])} className="cutter" />
    </g>,
    l: <g>
      {q.roboczy ? <Glowny c={c} d="M84 14H150" /> : <path d="M150 14H84" className="p-cons met-ruch" markerEnd={c.a("dim")} />}
      <T x={158} y={18} cls="t-sm t-acc">ruch główny</T><T x={220} y={18} cls="t-sm">{q.roboczy ? "suw roboczy" : "suw powrotny"}</T>
      <Posuw c={c} d="M342 190H306" /><T x={348} y={206} anchor="end" cls="t-sm">posuw po skoku</T>
      <T x={26} y={194} cls="t-sm t-mut">widok z boku</T><T x={300} y={50} anchor="middle" cls="t-sm t-mut">wzdłuż suwu</T>
    </g>,
  };
};

/* ---------- obróbka ścierna ---------- */
/** Ziarno: nieregularny wielokąt. */
const ziarno = (x: number, y: number, r: number, i: number, a0 = 0): string =>
  P(Array.from({ length: 6 }, (_, k) => { const a = a0 + (k / 6) * TAU + 0.5 * los(i * 7 + k), q = r * (0.7 + 0.5 * los(i * 13 + k)); return [x + q * Math.cos(a), y + q * Math.sin(a)] as Pkt; }));

const szlifowanie: Rys = (u, c) => {
  const yc = 74, R = 58, yd = yc + R, dh = 5, xL = 176 - 156 * u, w = 170, xe = Math.sqrt(R * R - (R - dh) ** 2), a = u * 5 * TAU;
  const zetk = xL < CX, prawo = xL + w;
  const gora: Pkt[] = !zetk ? [[xL, yd - dh], [prawo, yd - dh]] : [[xL, yd], [CX, yd], ...[0.25, 0.5, 0.75, 1].map((k) => { const x = xe * k; return [CX + x, yc + Math.sqrt(R * R - x * x)] as Pkt; }).filter(([x]) => x < prawo), [prawo, yd - dh]];
  return {
    z: [CX + 8, yd - 2],
    g: <g>
      <path d={P([...gora, [prawo, 184], [xL, 184]])} fill={c.hatch} className="p-con" /><rect x={n2(xL - 10)} y={184} width={w + 20} height={10} className="holder" />
      <circle cx={CX} cy={yc} r={R} className="met-scier" />
      {Array.from({ length: 46 }, (_, i) => { const f = a + (i / 46) * TAU, r = i % 2 ? R - 2 : R - 13 - 26 * los(i); return <path key={i} d={ziarno(CX + r * Math.cos(f), yc + r * Math.sin(f), i % 2 ? 3.4 : 2.8, i, f)} className="met-ziarno" />; })}
      <circle cx={CX} cy={yc} r={11} className="holder" />
      {zetk && [0, 1, 2, 3, 4].map((i) => { const s = mod1(u * 40 + i / 5); return <path key={i} d={`M${n2(CX - 16 - 66 * s)} ${n2(yd - 1.5 - (2 + 4 * i) * s * s)}l-7 ${n2(-0.4 - i * s * 0.7)}`} className="met-iskra" opacity={n2(1 - s)} />; })}
    </g>,
    l: <g>
      <Glowny c={c} d={`M${CX + 46} ${yc - 52}A70 70 0 0 1 ${CX + 70} ${yc + 8}`} /><T x={CX + 76} y={yc - 20} cls="t-sm t-acc">ruch główny</T>
      <Posuw c={c} d="M96 208H52" /><T x={104} y={212} cls="t-sm">posuw przedmiotu</T><Praca y={212}>warstwa pogrubiona</Praca>
    </g>,
  };
};

const honowanie: Rys = (u, c, id) => {
  const yT = 62, yB = 194, R = 44, y = 128 + 40 * Math.sin(u * 5 * TAU), ph = u * 7;
  const slady = Math.round(16 * Math.min(1, u * 1.6));
  return {
    z: [CX + R - 3, y],
    g: <g>
      <Przekroj c={c} h={[[R, yT], [R, yB]]} xL={104} xR={256} yT={yT} yB={yB} />
      <clipPath id={`${id}h`}><rect x={CX - R} y={yT} width={2 * R} height={yB - yT} /></clipPath>
      <g clipPath={`url(#${id}h)`}>{Array.from({ length: slady }, (_, i) => { const y0 = yT - 40 + ((i * 7) % 16) * 12; return <path key={i} d={i % 2 ? `M${CX - R} ${y0}l${2 * R} 50` : `M${CX - R} ${y0 + 50}l${2 * R} -50`} className="met-slad" />; })}</g>
      <rect x={CX - 9} y={-4} width={18} height={n2(y - 30)} className="cutter" /><rect x={CX - 30} y={n2(y - 36)} width={60} height={72} rx={4} className="met-scier" />
      {[0, 1, 2, 3, 4, 5].map((i) => { const a = mod1((i + ph) / 6) * TAU, s = Math.sin(a); if (s < -0.05) return null; const w = 3 + 10 * s, x = CX + (R - w / 2) * Math.cos(a); return <rect key={i} x={n2(x - w / 2)} y={n2(y - 28)} width={n2(w)} height={56} className="met-oselka" />; })}<Os />
    </g>,
    l: <g>
      <Glowny c={c} d={obrotV(24, 32)} /><T x={CX + 40} y={28} cls="t-sm t-acc">ruch główny</T>
      <Posuw c={c} oba d="M290 96V160" /><T x={298} y={124} cls="t-sm">skok</T><T x={298} y={136} cls="t-sm">głowicy</T>
      <T x={96} y={124} anchor="end" cls="t-sm t-mut">tuleja</T><T x={96} y={136} anchor="end" cls="t-sm t-mut">w przekroju</T>
    </g>,
  };
};

const docieranie: Rys = (u, c) => {
  const s = u * 260, dx = 14 * Math.sin(u * 3 * TAU);
  return {
    z: [CX + dx, 124],
    g: <g>
      <path d={P([[100 + dx, 62], [260 + dx, 62], [260 + dx, 110], [100 + dx, 110]])} fill={c.hatch} className="p-con" />
      <rect x={24} y={110} width={312} height={30} className="met-ciecz" /><rect x={24} y={140} width={312} height={44} className="holder" />
      {Array.from({ length: 8 }, (_, i) => { const x = 24 + ((((i * 39 - s) % 312) + 312) % 312); return <path key={i} d={`M${n2(x)} 142v40`} className="met-obrot" opacity={0.6} />; })}
      {Array.from({ length: 17 }, (_, i) => { const x = 28 + ((((i * 18 - s / 2) % 304) + 304) % 304), r = 5 + 5.5 * los(i + 3); return <path key={i} d={ziarno(x, 137 - r - (24 - 2 * r) * los(i + 40), r, i, -s / (2 * r))} className="met-ziarno" />; })}
    </g>,
    l: <g>
      <path d="M180 22V56" className="p-dim met-ruch" markerEnd={c.a("dim")} /><T x={190} y={36} cls="t-sm">docisk</T>
      <Posuw c={c} oba d="M34 86H72" /><T x={53} y={76} anchor="middle" cls="t-sm">posuw</T><T x={284} y={90} cls="t-sm t-mut">przedmiot</T>
      <Glowny c={c} d="M160 200H96" /><T x={168} y={204} cls="t-sm t-acc">ruch główny docieraka</T>
      <T x={336} y={36} anchor="end" cls="t-sm t-mut">ziarna powiększone</T>
    </g>,
  };
};

const dogladzanie: Rys = (u, c, id) => {
  const y = 138, r = 42, x = 92 + 176 * u + 7 * Math.sin(u * 26 * TAU);
  return {
    z: [x, y - r],
    g: <g>
      <rect x={24} y={y - r} width={312} height={2 * r} fill={c.hatch} className="p-con" />
      {[0, 1, 2, 3].map((i) => { const a = mod1(i / 4 + u * 5) * Math.PI; return <path key={i} d={`M28 ${n2(y - r * Math.cos(a))}H332`} className="met-obrot" opacity={n2(0.2 + 0.55 * Math.sin(a))} />; })}
      <clipPath id={`${id}d`}><rect x={62} y={y - r} width={n2(Math.max(0, x - 62))} height={2 * r} /></clipPath>
      <g clipPath={`url(#${id}d)`}>{Array.from({ length: 13 }, (_, i) => <path key={i} d={`M${66 + i * 17} ${y - r}q12 ${r / 2} 0 ${r}t0 ${r}`} className="met-slad" />)}</g>
      <line x1={8} y1={y} x2={352} y2={y} className="axis-c" />
      <rect x={n2(x - 30)} y={y - r - 24} width={60} height={24} className="met-oselka" />{Array.from({ length: 9 }, (_, i) => <path key={i} d={ziarno(x - 26 + i * 6.5, y - r - 4 - 14 * los(i + 9), 1.9, i)} className="met-ziarno" />)}
      <rect x={n2(x - 36)} y={y - r - 46} width={72} height={24} className="holder" />
    </g>,
    l: <g>
      <Tam c={c} d={`M${n2(x - 22)} 38H${n2(x + 22)}`} /><T x={n2(clamp(x, 60, 300))} y={28} anchor="middle" cls="t-sm t-acc">oscylacja osełki</T>
      <Posuw c={c} d={`M${n2(clamp(x + 44, 0, 318))} 66h28`} /><T x={n2(clamp(x + 46, 0, 318))} y={56} cls="t-sm">posuw</T>
      <Glowny c={c} d={`M344 ${y - 24}A9 24 0 0 1 344 ${y + 24}`} /><T x={350} y={204} anchor="end" cls="t-sm t-acc">obrót przedmiotu</T>
      <T x={24} y={204} cls="t-sm t-mut">ślady pogrubione</T>
    </g>,
  };
};

/* ---------- obróbka erozyjna ---------- */
const erozja = (u: number, szcz: number) => { const yT = 116, ye = 100 + 58 * u, dno = ye + szcz; return { yT, yB: 194, ye, h: (dno <= yT ? [[0, yT]] : [[34 + szcz, yT], [34 + szcz, dno], [0, dno]]) as Pkt[], dno: Math.max(dno, yT) }; };

const edm: Rys = (u, c) => {
  const { yT, yB, ye, h, dno } = erozja(u, 7), k = Math.floor(u * 80), sx = CX - 30 + 60 * los(k), wlacz = k % 3 !== 1;
  return {
    z: [sx, (ye + dno) / 2],
    g: <g>
      <path d="M44 72V200H316V72" className="p-ext" fill="none" /><rect x={44} y={80} width={272} height={120} className="met-ciecz" />
      <Przekroj c={c} h={h} xL={76} xR={284} yT={yT} yB={yB} />
      <rect x={CX - 20} y={6} width={40} height={24} className="holder" /><rect x={CX - 34} y={30} width={68} height={n2(ye - 30)} className="met-elektroda" />
      {wlacz && <g><circle cx={n2(sx)} cy={n2((ye + dno) / 2)} r={7} className="met-blysk" /><path d={`M${n2(sx)} ${n2(ye)}l-3 ${n2((dno - ye) * 0.45)}l5 ${n2((dno - ye) * 0.1)}l-2 ${n2((dno - ye) * 0.45)}`} className="met-iskra" /></g>}
      {[0, 1, 2, 3].map((i) => { const s = mod1(u * 8 + i / 4), z = i % 2 ? 1 : -1; const yb = dno - 2 - (dno - 88) * s; return <circle key={i} cx={n2(CX + z * (37.5 + Math.max(0, yT - 3 - yb) * 0.5))} cy={n2(yb)} r={1.8} className="met-babel" />; })}
    </g>,
    l: <g>
      <Posuw c={c} d="M126 24V58" /><T x={118} y={44} anchor="end" cls="t-sm">posuw elektrody</T><T x={224} y={48} cls="t-sm">elektroda</T>
      <T x={308} y={96} anchor="end" cls="t-sm">dielektryk</T><Praca x={316} y={213}>szczelina powiększona</Praca>
    </g>,
  };
};

const ecm: Rys = (u, c) => {
  const { yT, yB, ye, h, dno } = erozja(u, 10);
  return {
    z: [CX + 18, (ye + dno) / 2],
    g: <g>
      <rect x={76} y={yT - 16} width={208} height={16} className="met-ciecz" />{dno > yT && <rect x={CX - 44} y={yT} width={88} height={n2(dno - yT)} className="met-ciecz" />}
      <Przekroj c={c} h={h} xL={76} xR={284} yT={yT} yB={yB} />
      <rect x={CX - 5} y={12} width={10} height={n2(ye - 12)} className="met-ciecz" />
      {([-1, 1] as const).map((z) => <rect key={z} x={z < 0 ? CX - 34 : CX + 5} y={30} width={29} height={n2(ye - 30)} className="met-elektroda" />)}
      {Array.from({ length: 12 }, (_, i) => { // elektrolit: kanałem w dół, szczeliną na boki, do góry przy ściance
        const s = mod1(u * 6 + i / 12), z = i % 2 ? 1 : -1, a = ye - 14, m = (ye + dno) / 2, p = s * (a + 39 + m - yT + 12);
        const [x, y] = p < a ? [0, 14 + p] : p < a + 39 ? [p - a, m] : [39, m - (p - a - 39)];
        return <circle key={i} cx={n2(CX + z * x)} cy={n2(y)} r={2} className={p < a ? "met-babel" : "met-jon"} />;
      })}
    </g>,
    l: <g>
      <Posuw c={c} d="M126 24V58" /><T x={118} y={44} anchor="end" cls="t-sm">posuw elektrody</T><T x={224} y={48} cls="t-sm">elektroda (−)</T>
      <T x={90} y={186} cls="t-sm">przedmiot (+)</T><T x={280} y={94} anchor="end" cls="t-sm">elektrolit</T><Praca x={284} y={213}>szczelina powiększona</Praca>
    </g>,
  };
};

export const SCHEMATY: Record<string, Rys> = { toczenie, frezowanie, wiercenie, powiercanie, rozwiercanie, wytaczanie, poglebianie, gwintowanie, przeciaganie, dlutowanie, struganie, szlifowanie, honowanie, docieranie, dogladzanie, edm, ecm };

/* ================= powiększenia: co usuwa materiał ================= */
/** Strefa pracy w kole o środku (0, 0) i promieniu 84: narzędzie u góry, przedmiot u dołu, powierzchnia na y = 20. */
export const MECHANIZMY: Record<string, (u: number, c: Ctx) => ReactNode> = {
  wiercenie: (u, c) => {
    const x = -70 + 130 * u;
    return <g>
      <path d={P([[-90, 38], [x, 38], [x, 20], [90, 20], [90, 90], [-90, 90]])} fill={c.hatch} className="p-con" />
      <path d={P([[x, 38], [x - 20, -90], [x - 100, -90], [x - 100, 24]])} className="cutter" />
      <path d={`M${n2(x)} 38L${n2(x + 10)} 20C${n2(x + 13)} -4 ${n2(x + 20)} -20 ${n2(x + 36)} -18L${n2(x + 44)} -38C${n2(x + 24)} -56 ${n2(x - 4)} -42 ${n2(x - 7)} -7Z`} className="met-wior-f" />
    </g>;
  },
  honowanie: (u, c) => {
    const s = 150 * u, xs = [-120, -76, -40, 6, 50];
    const rys = xs.map((x, i) => ({ x0: -90, x1: clamp(x + s, -90, 90), d: 2 + 4 * los(i + 2) })), dno = (x: number) => Math.max(0, ...rys.filter((q) => q.x1 >= x).map((q) => q.d));
    const top: Pkt[] = Array.from({ length: 46 }, (_, i) => { const x = -90 + i * 4; return [x, 20 + dno(x) + 1.2 * los(i)]; });
    return <g>
      <path d={P([...top, [90, 90], [-90, 90]])} fill={c.hatch} className="p-con" />
      <rect x={-90} y={-90} width={180} height={98} className="met-oselka" />
      {Array.from({ length: 24 }, (_, i) => <path key={i} d={ziarno(-105 + mod1(los(i) + s / 210) * 210, -80 + 68 * los(i + 60), 8, i)} className="met-ziarno" />)}
      {xs.map((x, i) => <path key={i} d={ziarno(x + s, 20 + rys[i].d - 13, 15, i + 5)} className="met-ziarno" />)}
      {xs.map((x, i) => { const w = mod1(u * 5 + i / 5); return x + s < 84 ? <path key={i} d={`M${n2(x + s + 11 + 10 * w)} ${n2(18 - 8 * w)}q3 -4 6 0`} className="met-wior" /> : null; })}
    </g>;
  },
  edm: (u, c) => {
    const n = 11, k = Math.floor(u * n), f = u * n - k, X = (i: number) => -66 + 132 * mod1(i * 0.618), G = 12;
    const y = (x: number, ile: number) => { let d = 0; for (let i = 0; i < ile; i++) { const q = Math.abs(x - X(i)); if (q < G) d += 7 * Math.sqrt(1 - (q / G) ** 2); } return 20 + d; };
    const top: Pkt[] = Array.from({ length: 91 }, (_, i) => { const x = -90 + 2 * i; return [x, y(x, k)]; }), sx = X(k), sy = y(sx, k);
    return <g>
      <rect x={-90} y={-90} width={180} height={180} className="met-ciecz" /><path d={P([...top, [90, 90], [-90, 90]])} fill={c.hatch} className="p-con" />
      <rect x={-90} y={-90} width={180} height={74} className="met-elektroda" />
      {f < 0.55 && u < 1 && <g><circle cx={n2(sx)} cy={n2(sy)} r={n2(8 + 12 * f)} className="met-blysk" /><path d={`M${n2(sx)} -16l-5 ${n2((sy + 16) * 0.4)}l9 ${n2((sy + 16) * 0.15)}L${n2(sx)} ${n2(sy)}`} className="met-iskra gruba" /></g>}
      {f >= 0.55 && [0, 1, 2, 3].map((i) => <circle key={i} cx={n2(sx + (i - 1.5) * 26 * (f - 0.4))} cy={n2(sy - 34 * (f - 0.5) * (0.6 + los(i)))} r={2.2} className="met-jon" />)}
    </g>;
  },
  ecm: (u, c) => {
    const d = 26 * u;
    return <g>
      <rect x={-90} y={-90} width={180} height={180} className="met-ciecz" /><rect x={-90} y={n2(20 + d)} width={180} height={80} fill={c.hatch} className="p-con" />
      <rect x={-90} y={-90} width={180} height={n2(68 + d)} className="met-elektroda" />
      {Array.from({ length: 14 }, (_, i) => { const s = mod1(u * 5 + los(i)), x0 = -86 + 13 * i; return <circle key={i} cx={n2(x0 + 70 * s * s)} cy={n2(17 + d - 24 * Math.sqrt(s))} r={3.4} className="met-jon" opacity={n2(1 - 0.6 * s)} />; })}
      <T x={-40} y={n2(-34 + d)} cls="t-b">−</T><T x={-40} y={n2(50 + d)} cls="t-b">+</T>
    </g>;
  },
};
