import type { ReactNode } from "react";
import { FrezPion, Ostrza } from "@/components/fig-narzedzia";
import { ISO_K, iso, KIESZEN, OTWORY, PODST, POMIAR, ROWKI, SKRAWANIE, STOP, TEO, type IsoSeg } from "./drogaData";

/*
  Sceny sekcji „Jeden detal, od rysunku do pomiaru” (480 × 350): każda jest funkcją czasu etapu 0–1, a 1 to stan gotowy,
  widoczny bez odtwarzania. Wymiary płytki z drogaData.ts, narzędzia z biblioteki fig-narzedzia. Style dd-* w pulpit.css.
*/
export const pl = (v: number, d = 2) => v.toFixed(d).replace("-", "−").replace(".", ",");
const r1 = (v: number) => Math.round(v * 10) / 10;
export const r3 = (v: number) => Math.round(v * 1000) / 1000;
export const clamp = (v: number) => Math.max(0, Math.min(1, v));
/** ułamek odcinka [a, b] czasu etapu, wygładzony */
const seg = (t: number, a: number, b: number) => { const u = clamp((t - a) / (b - a)); return u * u * (3 - 2 * u); };
const draw = (u: number) => (u >= 1 ? {} : { pathLength: 1, strokeDasharray: "1 1", strokeDashoffset: r3(1 - u) });

/* ---------- widok z góry, współrzędne od baz C (w X) i B (w Y) ---------- */
interface Widok { X: (x: number) => number; Y: (y: number) => number; k: number }
const widok = (k: number, ox: number, oy: number): Widok => ({ X: (x) => r1(ox + x * k), Y: (y) => r1(oy - y * k), k });
function Plytka({ w: { X, Y, k }, u = 1, cls }: { w: Widok; u?: number; cls?: string }) {
  const S = STOP, sx = (x: number) => X(x + S.x), sy = (y: number) => Y(y + S.y);
  return (
    <g className={cls}>
      <rect x={X(0)} y={Y(PODST.h)} width={PODST.w * k} height={PODST.h * k} className="dd-obrys" {...draw(seg(u, 0, 0.3))} />
      <rect x={sx(0)} y={sy(S.h)} width={S.w * k} height={S.h * k} rx={S.r * k} className="dd-k" {...draw(seg(u, 0.12, 0.4))} />
      <circle cx={sx(KIESZEN.x)} cy={sy(KIESZEN.y)} r={(KIESZEN.d / 2) * k} className="dd-k" {...draw(seg(u, 0.22, 0.45))} />
      {ROWKI.xy.map(([x, y]) => <rect key={x} x={sx(x)} y={sy(y + ROWKI.h)} width={ROWKI.w * k} height={ROWKI.h * k} rx={(ROWKI.h / 2) * k} className="dd-k" {...draw(seg(u, 0.28, 0.5))} />)}
      {OTWORY.xy.map(([x, y]) => <circle key={`${x}${y}`} cx={sx(x)} cy={sy(y)} r={(OTWORY.d / 2) * k} className="dd-k" {...draw(seg(u, 0.35, 0.55))} />)}
    </g>
  );
}

/** Ramka tolerancji pozycji ⌀0,2 | A | B | C, 120 × 23. */
function Ramka({ x, y, o = 1 }: { x: number; y: number; o?: number }) {
  return (
    <g opacity={o}>
      <rect x={x} y={y} width={120} height={23} className="dd-ramka" />
      <path d={`M${x + 20} ${y}v23M${x + 66} ${y}v23M${x + 84} ${y}v23M${x + 102} ${y}v23`} className="dd-l" />
      <circle cx={x + 10} cy={y + 11.5} r={4.2} className="dd-l" /><path d={`M${x + 3} ${y + 11.5}h14M${x + 10} ${y + 4.5}v14`} className="dd-l" />
      <text x={x + 43} y={y + 16.5} textAnchor="middle" className="dd-mono">⌀0,2</text>
      {["A", "B", "C"].map((l, i) => <text key={l} x={x + 75 + i * 18} y={y + 16.5} textAnchor="middle" className="dd-mono">{l}</text>)}
    </g>
  );
}
/** Znak bazy: trójkąt wierzchołkiem przy powierzchni (px), ramka z literą dalej w stronę `dir`. */
function Baza({ x, y, dir, l }: { x: number; y: number; dir: "d" | "l"; l: string }) {
  const [cx, cy] = dir === "d" ? [x, y + 23] : [x - 23, y];
  return (
    <g>
      <path d={dir === "d" ? `M${x} ${y}l-5.5 9h11z` : `M${x} ${y}l-9-5.5v11z`} className="dd-fa" />
      <path d={dir === "d" ? `M${x} ${y + 9}v5` : `M${x - 9} ${y}h-5`} className="dd-a" />
      <rect x={cx - 9} y={cy - 9} width={18} height={18} className="dd-ramka" />
      <text x={cx} y={cy + 5} textAnchor="middle" className="dd-mono">{l}</text>
    </g>
  );
}
const grot = (x: number, y: number, dx: number, dy: number, d = 8) => `M${x} ${y}l${dx * d + dy * 3} ${dy * d - dx * 3}l${-dy * 6} ${dx * 6}z`;
/** Wymiar poziomy albo pionowy między dwoma punktami; `teo`: wymiar teoretyczny w ramce na środku linii. */
function Wym({ a, b, na, pion, t, teo }: { a: number; b: number; na: number; pion?: boolean; t: string; teo?: boolean }) {
  const s = (a + b) / 2;
  return (
    <g>
      <path d={pion ? `M${na} ${a}V${b}` : `M${a} ${na}H${b}`} className="dd-l" />
      <path d={pion ? `${grot(na, Math.min(a, b), 0, 1)}${grot(na, Math.max(a, b), 0, -1)}` : `${grot(Math.min(a, b), na, 1, 0)}${grot(Math.max(a, b), na, -1, 0)}`} className="dd-f" />
      {teo ? <><rect x={(pion ? na : s) - 13} y={(pion ? s : na) - 10} width={26} height={20} className="dd-teo" /><text x={pion ? na : s} y={(pion ? s : na) + 5} textAnchor="middle" className="dd-mono">{t}</text></>
        : <text x={pion ? na - 5 : s} y={pion ? s + 5 : na - 5} textAnchor={pion ? "end" : "middle"} className="dd-mono">{t}</text>}
    </g>
  );
}

/* ---------- 1. rysunek: przekrój przez środek nad widokiem z góry ---------- */
const R = widok(3, 80, 280);
export function Rysunek({ t }: { t: number }) {
  const { X, Y, k } = R, w = seg(t, 0.5, 0.68), f = seg(t, 0.7, 0.85), g = PODST.g, S = STOP;
  const zy = (z: number) => r1(76 - z * k), nq = S.r * k * Math.SQRT1_2, nx = r1(X(S.x + S.w - S.r) + nq), ny = r1(Y(S.y + S.r) + nq);
  const [hx, hy] = OTWORY.xy[2], hX = X(hx + S.x), hY = Y(hy + S.y), kx = X(KIESZEN.x + S.x), ky = Y(KIESZEN.y + S.y);
  const rowek = (x0: number): [number, number][] => [[x0, g], [x0, g - ROWKI.g], [x0 + ROWKI.w, g - ROWKI.g], [x0 + ROWKI.w, g]];
  const kz = KIESZEN.x - KIESZEN.d / 2, prof: [number, number][] = [[-S.x, 0], [-S.x, g - S.g], [0, g - S.g], [0, g], ...rowek(ROWKI.xy[0][0]), [kz, g], [kz, g - KIESZEN.g], [kz + KIESZEN.d, g - KIESZEN.g], [kz + KIESZEN.d, g], ...rowek(ROWKI.xy[1][0]), [S.w, g], [S.w, g - S.g], [S.w + S.x, g - S.g], [S.w + S.x, 0]];
  const o1 = seg(t, 0, 0.3);
  return (
    <g>
      <defs><pattern id="dd-kresk" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="6" className="dd-kreska" /></pattern></defs>
      <path d={`M${prof.map(([x, z]) => `${X(x + S.x)} ${zy(z)}`).join("L")}Z`} fill="url(#dd-kresk)" stroke="none" opacity={seg(t, 0.3, 0.45)} />
      <path d={`M${prof.map(([x, z]) => `${X(x + S.x)} ${zy(z)}`).join("L")}Z`} className="dd-obrys" {...draw(o1)} />
      <path d={`M${X(S.x)} ${zy(g)}H${X(S.x + S.w)}`} className="dd-k" opacity={o1} />
      <Plytka w={R} u={t} />
      <g opacity={w}>
        <path d={`M${kx} 32V${Y(0) + 8}M${X(0) - 8} ${ky}H${X(90) + 6}`} className="dd-os" />
        {OTWORY.xy.map(([x, y]) => <path key={`${x}${y}`} d={`M${X(x + S.x) - 14} ${Y(y + S.y)}h28M${X(x + S.x)} ${Y(y + S.y) - 14}v28`} className="dd-os is-kr" />)}
        {/* wymiary gabarytowe i stopień */}
        <path d={`M${X(S.x)} ${zy(g) - 3}V18M${X(S.x + S.w)} ${zy(g) - 3}V18M${X(S.x) - 3} ${zy(g)}H56M${X(0) - 3} 76H56M${X(S.x + S.w) + 3} ${zy(g)}H370M${X(90) + 3} ${zy(g - S.g)}H370`} className="dd-pom" />
        <Wym a={X(S.x)} b={X(S.x + S.w)} na={22} t="80" /><Wym a={zy(g)} b={76} na={60} pion t="12" />
        <path d={`M366 ${zy(g) - 16}V${zy(g)}M366 ${zy(g - S.g)}v16`} className="dd-l" /><path d={`${grot(366, zy(g), 0, -1)}${grot(366, zy(g - S.g), 0, 1)}`} className="dd-f" /><text x={373} y={zy(g) + 9} className="dd-mono">3</text>
        <path d={`M${X(0)} ${Y(0) + 3}V340M${X(90)} ${Y(0) + 3}V340M${X(0) - 3} ${Y(0)}H21M${X(0) - 3} ${Y(60)}H21`} className="dd-pom" />
        <Wym a={X(0)} b={X(90)} na={336} t="90" /><Wym a={Y(60)} b={Y(0)} na={25} pion t="60" />
        {/* kieszeń, rowki, naroża: strzałka i półka z opisem */}
        <path d={`M${kx + 37.4} ${ky + 25}L${kx + 43} ${ky + 28.7}H476M${X(ROWKI.xy[1][0] + ROWKI.w + S.x)} ${ky}H476M${nx} ${ny}L${nx + 10.3} ${r1(ny + 10.3)}H392`} className="dd-l" />
        <path d={`${grot(X(ROWKI.xy[1][0] + ROWKI.w + S.x), ky, 1, 0)}${grot(r1(kx + 37.4), ky + 25, 0.83, 0.56)}${grot(nx, ny, 0.71, 0.71)}`} className="dd-f" />
        <text x={358} y={ky - 5} className="dd-mono">2× 20 × 10</text><text x={358} y={ky + 15} className="dd-op">głęb. 2</text>
        <text x={358} y={ky + 43} className="dd-mono">⌀30</text><text x={390} y={ky + 43} className="dd-op">głęb. 2</text>
        <text x={358} y={r1(ny + 5.3)} className="dd-mono">R{S.r}</text>
      </g>
      <g opacity={f}>
        {/* wymiary teoretyczne od baz */}
        <path d={`M${X(TEO.x)} ${Y(TEO.y) + 14}V308M${X(TEO.x + TEO.dx)} ${Y(TEO.y) + 14}V308M${X(TEO.x) - 14} ${Y(TEO.y)}H44M${X(TEO.x) - 14} ${Y(TEO.y + TEO.dy)}H44`} className="dd-pom" />
        <Wym a={X(0)} b={X(TEO.x)} na={303} t={String(TEO.x)} teo /><Wym a={X(TEO.x)} b={X(TEO.x + TEO.dx)} na={303} t={String(TEO.dx)} teo />
        <Wym a={Y(TEO.y)} b={Y(0)} na={48} pion t={String(TEO.y)} teo /><Wym a={Y(TEO.y + TEO.dy)} b={Y(TEO.y)} na={48} pion t={String(TEO.dy)} teo />
        <path d={`M${X(90) + 3} 76H394`} className="dd-pom" />
        <Baza x={385} y={76} dir="d" l="A" /><Baza x={X(82)} y={Y(0)} dir="d" l="B" /><Baza x={X(0)} y={Y(55)} dir="l" l="C" />
        <path d={`M${hX + 8.8} ${hY - 1.7}L352 134H478`} className="dd-a" /><path d={grot(r1(hX + 8.8), r1(hY - 1.7), 0.98, -0.19)} className="dd-fa" />
        <text x={358} y={129} className="dd-mono">4× ⌀6</text>
      </g>
      <Ramka x={358} y={r1(134 - 8 * (1 - f))} o={f} />
    </g>
  );
}

/* ---------- 2. narzędzie: frez przy ściance stopnia i to samo z góry ---------- */
export function Narzedzie({ t, s }: { t: number; s: number }) {
  const m = 9, top = 206, edge = 170, dol = top + PODST.g * m, ap = SKRAWANIE.ap * m, ae = SKRAWANIE.ae * m, D = SKRAWANIE.d * m, cx = edge + D / 2;
  const zj = r1(-70 * (1 - seg(t, 0, 0.3))), d = seg(t, 0.35, 0.55), obrot = -s * 150;
  // z góry: frez jedzie w dół rysunku (−Y), część leży po jego lewej stronie
  const px = 400, py = 168, k = D / 2, gora = 66, spod = 292;
  return (
    <g>
      <path d={`M24 ${top}H${edge}V${top + ap}H${edge + ae}V${dol}H24Z`} className="dd-mat" />
      <g transform={`translate(0 ${zj})`} className="rys-narz"><FrezPion x={cx} yTip={top + ap} d={D} lc={22 * m} ch={40} z={SKRAWANIE.z} obrot={obrot} /></g>
      <rect x={edge} y={top} width={ae} height={ap} className="dd-nadd" />
      <path d={`M${edge} ${top}v${ap}h${ae}`} className="dd-ostrze" opacity={d} />
      <g opacity={d}>
        <path d={`M${edge - 4} ${top + ap}H112`} className="dd-pom" /><path d={`M120 ${top}v${ap}`} className="dd-a" /><path d={`${grot(120, top, 0, 1)}${grot(120, top + ap, 0, -1)}`} className="dd-fa" />
        <text x={112} y={top + ap / 2 + 5} textAnchor="end" className="dd-mono dd-acc">ap 3</text>
        <path d={`M${edge} ${top + ap + 5}v32M${edge + ae} ${top + ap + 5}v32`} className="dd-pom" /><path d={`M${edge} ${top + ap + 28}h${ae}`} className="dd-a" /><path d={`${grot(edge, top + ap + 28, 1, 0)}${grot(edge + ae, top + ap + 28, -1, 0)}`} className="dd-fa" />
        <text x={edge + ae / 2} y={top + ap + 50} textAnchor="middle" className="dd-mono dd-acc">ae 5</text>
      </g>
      <text x={24} y={336} className="dd-mut">wzdłuż posuwu</text>

      <path d={`M318 ${gora}H${px}V${spod}H318Z`} className="dd-pods" />
      <path d={`M318 ${gora}H${px - k}V${py}A${k} ${k} 0 0 0 ${px} ${py + k}V${spod}H318Z`} className="dd-mat" />
      <g className="rys-narz"><Ostrza x={px} y={py} d={D} z={SKRAWANIE.z} obrot={-90 + obrot} /></g>
      <path d={`M${px - k} ${py}A${k} ${k} 0 0 0 ${px} ${py + k}`} className="dd-ostrze" opacity={d} />
      <g opacity={d}>
        <path d={`M${px - k} ${gora - 4}V${gora - 22}M${px} ${gora - 4}V${gora - 22}`} className="dd-pom" /><path d={`M${px - k} ${gora - 14}H${px}`} className="dd-a" /><path d={`${grot(px - k, gora - 14, 1, 0)}${grot(px, gora - 14, -1, 0)}`} className="dd-fa" />
        <text x={px - k - 6} y={gora - 9} textAnchor="end" className="dd-mono dd-acc">ae 5</text>
        <path d={`M${px} ${py + k + 12}v48`} className="dd-a" /><path d={grot(px, py + k + 68, 0, -1, 10)} className="dd-fa" /><text x={px + 10} y={py + k + 44} className="dd-mono dd-acc">vf</text>
        <path d={`M${px + 10} ${py - k - 12}A${k + 14} ${k + 14} 0 0 1 ${px + k + 12} ${py - 8}`} className="dd-a" /><path d={grot(px + k + 13, py + 1, -0.12, -1, 10)} className="dd-fa" /><text x={px + k + 4} y={py - k + 2} className="dd-mono dd-acc">n</text>
      </g>
      <text x={318} y={336} className="dd-mut">widok z góry</text>
    </g>
  );
}

/* ---------- 3. mocowanie: imadło w przekroju ---------- */
export function Mocowanie({ t }: { t: number }) {
  // w imadle jest płytka 90 × 60 × 12 widziana wzdłuż osi X; cienka linia to stopień i kieszeń, które dopiero powstaną
  const m = 200 / PODST.h, x0 = 132, w = PODST.h * m, g = PODST.g * m, yTop = 122, yJ = yTop + 5 * m, yB = yTop + g, dno = 238, xz = r1(x0 + STOP.y * m), xk = r1(x0 + w - STOP.y * m), ys = r1(yTop + STOP.g * m);
  const op = r1(32 * (1 - seg(t, 0.28, 0.6))), wl = r1(-64 * (1 - seg(t, 0, 0.26)));
  const f = seg(t, 0.6, 0.72), z = seg(t, 0.75, 0.9);
  return (
    <g>
      <path d="M20 306h440" className="dd-l" /><text x={24} y={326} className="dd-mut">stół frezarki</text>
      <path d={`M48 ${dno}h384v68H48z`} className="dd-opr" />
      <path d={`M48 ${yJ}h76v${dno - yJ}h-76z`} className="dd-opr" />
      <rect x={124} y={yJ} width={8} height={dno - yJ} className="dd-szcz" />
      <g transform={`translate(${op} 0)`}>
        <path d={`M340 ${yJ}h58v${dno - yJ}h-58z`} className="dd-opr" />
        <rect x={332} y={yJ} width={8} height={dno - yJ} className="dd-szcz" />
        <path d={`M398 ${dno - 34}h46v14h-46z`} className="dd-frez" />
        <g opacity={f}><path d={`M392 ${yJ + 50}h-42`} className="dd-a" /><path d={grot(342, yJ + 50, 1, 0, 10)} className="dd-fa" /><text x={372} y={yJ + 40} textAnchor="middle" className="dd-mono dd-acc">Fsp</text></g>
      </g>
      <rect x={136} y={yB} width={14} height={dno - yB} className="dd-frez" /><rect x={314} y={yB} width={14} height={dno - yB} className="dd-frez" />
      <g transform={`translate(0 ${wl})`}><rect x={x0} y={yTop} width={w} height={g} className="dd-mat dd-detal" /></g>
      <g opacity={f}>
        <path d={`M${xz} ${yTop}V${ys}M${xk} ${yTop}V${ys}M${x0} ${ys}H${xz}M${xk} ${ys}H${x0 + w}`} className="dd-plan" />
        <path d={`M${x0} ${yB}h${w}`} className="dd-baza" /><path d={`M${x0} ${yJ}V${yB}`} className="dd-baza" />
        <text x={232} y={yB + 24} textAnchor="middle" className="dd-lit">A</text>
        <text x={232} y={yB + 44} textAnchor="middle" className="dd-mut">podkładki równoległe</text>
        <text x={86} y={yJ + 24} textAnchor="middle" className="dd-lit">B</text>
        <text x={86} y={yJ + 44} textAnchor="middle" className="dd-mut">szczęka</text><text x={86} y={yJ + 60} textAnchor="middle" className="dd-mut">stała</text>
        <text x={232} y={yB - 10} textAnchor="middle" className="dd-op">C: opór przy boku</text>
      </g>
      <g opacity={z}>
        <circle cx={xz} cy={yTop} r={5} className="dd-fa" /><path d={`M${xz} ${yTop}h46M${xz} ${yTop}v-46`} className="dd-a" /><path d={`${grot(xz + 56, yTop, -1, 0, 10)}${grot(xz, yTop - 56, 0, 1, 10)}`} className="dd-fa" />
        <text x={xz + 62} y={yTop - 5} className="dd-mono dd-acc">Y</text><text x={xz + 9} y={yTop - 46} className="dd-mono dd-acc">Z</text>
        <text x={xz - 10} y={yTop - 12} textAnchor="end" className="dd-mono dd-acc">G54</text>
      </g>
    </g>
  );
}

/* ---------- 4. program: tor w rzucie izometrycznym ---------- */
const ring = (x0: number, y0: number, w: number, h: number, r: number, z: number) => {
  const pts: string[] = [];
  for (const [cx, cy, a0] of [[x0 + w - r, y0 + h - r, 0], [x0 + r, y0 + h - r, 90], [x0 + r, y0 + r, 180], [x0 + w - r, y0 + r, 270]]) {
    for (let i = 0; i <= 8; i++) { const a = ((a0 + (i * 90) / 8) * Math.PI) / 180; pts.push(iso(cx + r * Math.cos(a), cy + r * Math.sin(a), z).join(" ")); }
  }
  return `M${pts.join("L")}Z`;
};
const wiel = (p: [number, number, number][]) => `M${p.map(([x, y, z]) => iso(x, y, z).join(" ")).join("L")}Z`;
const B = { x0: -STOP.x, y0: -STOP.y, x1: PODST.w - STOP.x, y1: PODST.h - STOP.y, z0: -PODST.g, z1: -STOP.g };
const wneki: { d: (z: number) => string; g: number }[] = [
  { d: (z) => ring(KIESZEN.x - KIESZEN.d / 2, KIESZEN.y - KIESZEN.d / 2, KIESZEN.d, KIESZEN.d, KIESZEN.d / 2, z), g: KIESZEN.g },
  ...ROWKI.xy.map(([x, y]) => ({ d: (z: number) => ring(x, y, ROWKI.w, ROWKI.h, ROWKI.h / 2, z), g: ROWKI.g })),
];
const BRYLA = {
  bok: wiel([[B.x0, B.y0, B.z0], [B.x1, B.y0, B.z0], [B.x1, B.y0, B.z1], [B.x0, B.y0, B.z1]]), czolo: wiel([[B.x1, B.y0, B.z0], [B.x1, B.y1, B.z0], [B.x1, B.y1, B.z1], [B.x1, B.y0, B.z1]]),
  polka: wiel([[B.x0, B.y0, B.z1], [B.x1, B.y0, B.z1], [B.x1, B.y1, B.z1], [B.x0, B.y1, B.z1]]),
  stopien: [-3, -2, -1, 0].map((z) => ring(0, 0, STOP.w, STOP.h, STOP.r, z)), wneki: wneki.map((w) => [w.d(0), w.d(-w.g)] as const),
  otwory: OTWORY.xy.map(([x, y]) => ring(x - 3, y - 3, 6, 6, 3, 0)),
};
export function pozycja(tor: IsoSeg[], t: number) {
  const suma = tor.reduce((a, s) => a + s.w, 0);
  let left = t * suma, i = 0;
  while (i < tor.length - 1 && left > tor[i].w) { left -= tor[i].w; i++; }
  return { i, f: clamp(left / tor[i].w) };
}
/** Obwiednia narzędzia w rzucie izometrycznym: okrąg średnicy d to elipsa o półosiach d/2 · √1,5 i d/2 · √0,5. */
function Obwiednia({ d }: { d: number }) {
  const a = r1((d / 2) * ISO_K * Math.sqrt(1.5)), b = r1((d / 2) * ISO_K * Math.SQRT1_2), h = 22 * ISO_K, wiertlo = d === OTWORY.d, cz = wiertlo ? r1((d / 2 / Math.tan((59 * Math.PI) / 180)) * ISO_K) : 0;
  return (
    <g>
      <path d={wiertlo ? `M${-a} ${-h}V${-cz}L0 0L${a} ${-cz}V${-h}z` : `M${-a} ${-h}V0a${a} ${b} 0 0 0 ${2 * a} 0V${-h}z`} className="dd-frez3" /><ellipse cy={-h} rx={a} ry={b} className="dd-frez3" />
      <path d={wiertlo ? `M${-a} ${-cz}L0 0L${a} ${-cz}` : `M${-a} 0a${a} ${b} 0 0 0 ${2 * a} 0`} className="dd-ostrze" />
    </g>
  );
}
const DRO: Record<IsoSeg["kind"], string> = { rapid: "var(--pv-g0)", linear: "var(--pv-g1)", arc: "var(--pv-g2)" };
export function Program({ t, tor }: { t: number; tor: IsoSeg[] }) {
  const { i, f } = pozycja(tor, clamp(t / 0.94));
  const s = tor[i], q = f * (s.pts.length - 1), j = Math.min(s.pts.length - 2, Math.floor(q)), a = s.pts[j], b = s.pts[j + 1];
  const x = r1(a[0] + (b[0] - a[0]) * (q - j)), y = r1(a[1] + (b[1] - a[1]) * (q - j));
  return (
    <g>
      <defs>{BRYLA.wneki.map(([rant], k) => <clipPath key={k} id={`dd-wn${k}`}><path d={rant} /></clipPath>)}</defs>
      <path d={BRYLA.bok} className="dd-bok" /><path d={BRYLA.czolo} className="dd-bok is-2" /><path d={BRYLA.polka} className="dd-polka" />
      {BRYLA.stopien.map((d, k) => <path key={k} d={d} className={k === 3 ? "dd-gora" : "dd-sciana"} />)}
      {BRYLA.wneki.map(([rant, dno], k) => <g key={k}><path d={rant} className="dd-wneka" /><path d={dno} className="dd-dno" clipPath={`url(#dd-wn${k})`} /><path d={rant} className="dd-rant" /></g>)}
      {BRYLA.otwory.map((d) => <path key={d} d={d} className="dd-otw" />)}
      {tor.slice(0, i + 1).map((w, k) => (
        <path key={k} d={w.d} stroke={DRO[w.kind]} className="dd-tor" {...(w.kind === "rapid" ? { strokeDasharray: "4 4", opacity: k === i ? 0.4 : 0.7 } : draw(k < i ? 1 : f))} />
      ))}
      <g transform={`translate(${x} ${y})`}><Obwiednia d={s.dia} /></g>
    </g>
  );
}

/* ---------- 5. pomiar: kulka sondy w czterech otworach, pola tolerancji w powiększeniu ---------- */
export const ZMIERZONE = (t: number) => POMIAR.filter((_, i) => t >= 0.12 + (i + 1) * 0.19);
const M5 = widok(3.6, 78, 278);
/** Powiększenie pola tolerancji i odchyłek na scenie pomiaru: pole ⌀0,2 ma na rysunku średnicę 16 mm płytki. */
export const POW = 80;
export function Pomiar({ t }: { t: number }) {
  const { X, Y, k } = M5, P = OTWORY.xy.map(([x, y]) => [X(x + STOP.x), Y(y + STOP.y)] as const);
  const i = Math.min(3, Math.max(0, Math.floor((t - 0.12) / 0.19))), u = clamp((t - 0.12 - i * 0.19) / 0.19);
  const [x, y] = P[i], [xp, yp] = i ? P[i - 1] : [X(45), Y(30)];
  // kulka ⌀3 dotyka czterech punktów otworu ⌀6
  const go = seg(u, 0, 0.35), luz = ((OTWORY.d - 3) / 2) * k, faza = clamp((u - 0.35) / 0.6) * 4, kat = (Math.floor(faza) * Math.PI) / 2, dot = u > 0.35 ? Math.sin((faza % 1) * Math.PI) * luz : 0;
  const kx = t > 0.9 ? x : xp + (x - xp) * go + Math.cos(kat) * dot, ky = t > 0.9 ? y : yp + (y - yp) * go + Math.sin(kat) * dot;
  const zm = ZMIERZONE(t), R0 = (0.2 / 2) * POW * k;
  return (
    <g>
      <Plytka w={M5} cls="dd-czesc" />
      <Baza x={X(45)} y={Y(0)} dir="d" l="B" /><Baza x={X(0)} y={Y(30)} dir="l" l="C" />
      {P.map(([a, b], j) => {
        const z = zm.find((p) => p.nr === j + 1);
        return (
          <g key={j}>
            <circle cx={a} cy={b} r={R0} className={z ? "dd-strefa is-ok" : "dd-strefa"} /><path d={`M${r1(a - R0)} ${b}h${2 * R0}M${a} ${r1(b - R0)}v${2 * R0}`} className="dd-pom" />
            {z && <><path d={`M${a} ${b}L${r1(a + z.dx * POW * k)} ${r1(b - z.dy * POW * k)}`} className="dd-l" /><circle cx={r1(a + z.dx * POW * k)} cy={r1(b - z.dy * POW * k)} r={4} className="dd-wyn" />
              <text x={a} y={b > 170 ? Y(0) + 19 : Y(60) - 8} textAnchor="middle" className="dd-mono dd-ok">⌀{pl(z.poz)}</text></>}
          </g>
        );
      })}
      <circle cx={r1(kx)} cy={r1(ky)} r={1.5 * k} className="dd-rubin" opacity={r3(1 - seg(t, 0.9, 1))} />
      <Ramka x={X(45) - 60} y={16} />
      <text x={240} y={336} textAnchor="middle" className="dd-mut">pola tolerancji i odchyłki powiększone {POW} razy</text>
    </g>
  );
}

/** Scena etapu; `s` to sekundy od początku, potrzebne tylko do obrotu freza. */
export const scena = (e: number, u: number, s: number, tor: IsoSeg[]): ReactNode =>
  e === 0 ? <Rysunek t={u} /> : e === 1 ? <Narzedzie t={u} s={s} /> : e === 2 ? <Mocowanie t={u} /> : e === 3 ? <Program t={u} tor={tor} /> : <Pomiar t={u} />;
