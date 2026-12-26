/*
  Tokarka na rysunkach: uchwyt ze szczękami, konik i cała przestrzeń robocza (paczka 4a audytu, 2026-12-26). Wymiary w milimetrach:
  uchwyt trójszczękowy ⌀210, szerokość 91 (Kitagawa B-208, Haas: przeciętna szerokość uchwytu 91 mm), szczęki miękkie
  95 × 35 × 37 (Kitagawa, uchwyty 8″), kieł obrotowy MK4: korpus ⌀68,5, wysięg 102,5, ostrze ⌀32, 60° (Hoffmann).
  Tarcza głowicy i końcówka wrzeciona są poglądowe.
*/

export const UCHWYT = { D: 210, B: 91, szczeka: { L: 95, H: 37 } };
export const KIEL = { D: 68.5, B: 102.5, d: 32 };

interface M { X: (z: number) => number; Y: (r: number) => number; u: number }

const fala = (x1: number, y1: number, x2: number, y2: number, k = 4) => {
  const L = Math.hypot(x2 - x1, y2 - y1) || 1, nx = (-(y2 - y1) / L) * k, ny = ((x2 - x1) / L) * k, p = (t: number, o: number) => `${(x1 + (x2 - x1) * t + nx * o).toFixed(1)} ${(y1 + (y2 - y1) * t + ny * o).toFixed(1)}`;
  return `M ${p(-0.03, 0)} C ${p(0.3, 1)} ${p(0.7, -1)} ${p(1.03, 0)}`;
};
/** Linia urwania: cienka fala między dwoma punktami rysunku (piksele). */
export const Urwanie = ({ x1, y1, x2, y2, k }: { x1: number; y1: number; x2: number; y2: number; k?: number }) => <path d={fala(x1, y1, x2, y2, k)} className="urwanie" />;

/**
 * Uchwyt: czoło szczęk w `z`, przedmiot o promieniu `r`. `rMax` — promień, na którym rysunek urywa szczęki i korpus,
 * `lewo` — lewa granica rysunku (z). Skala ta sama co detalu, więc przy małym polu widać tylko część szczęk.
 */
export function Uchwyt({ m, z, r, rMax = 200, lewo = -1000 }: { m: M; z: number; r: number; rMax?: number; lewo?: number }) {
  const { L, H } = UCHWYT.szczeka, zs = Math.max(lewo, z - H), zk = z - H - UCHWYT.B, zl = Math.max(lewo, zk);
  const R = Math.min(rMax, UCHWYT.D / 2), rs = Math.min(rMax, r + L), urw = rMax < UCHWYT.D / 2;
  return (
    <g>
      {zl < z - H && <>
        <rect x={m.X(zl)} y={m.Y(R)} width={(z - H - zl) * m.u} height={2 * R * m.u} className="uchwyt" />
        {zl > zk && <Urwanie x1={m.X(zl)} y1={m.Y(R)} x2={m.X(zl)} y2={m.Y(-R)} />}
      </>}
      {[1, -1].map((s) => (
        <g key={s}>
          <rect x={m.X(zs)} y={s > 0 ? m.Y(rs) : m.Y(-r)} width={(z - zs) * m.u} height={(rs - r) * m.u} className="szczeka" />
          {rs < r + L && <Urwanie x1={m.X(zs)} y1={m.Y(s * rs)} x2={m.X(z)} y2={m.Y(s * rs)} />}
          {zs > z - H && <Urwanie x1={m.X(zs)} y1={m.Y(s * r)} x2={m.X(zs)} y2={m.Y(s * rs)} />}
        </g>
      ))}
      {urw && zl < z - H && [1, -1].map((s) => <Urwanie key={s} x1={m.X(zl)} y1={m.Y(s * R)} x2={m.X(z - H)} y2={m.Y(s * R)} />)}
    </g>
  );
}

/** Kieł obrotowy konika z ostrzem w `z`; korpus i pinola urwane na `prawo`. */
export function Konik({ m, z, prawo }: { m: M; z: number; prawo: number }) {
  const { D, B, d } = KIEL, l = d / 2 / Math.tan(Math.PI / 6), zk = z + B - 62, zp = z + B;
  const p = (pts: [number, number][]) => pts.map(([a, r]) => `${m.X(a).toFixed(1)},${m.Y(r).toFixed(1)}`).join(" ");
  return (
    <g>
      <polygon points={p([[z, 0], [z + l, d / 2], [zk, d / 2], [zk, -d / 2], [z + l, -d / 2]])} className="noz-pl" />
      <polygon points={p([[zk, D / 2 - 6], [zk + 6, D / 2], [Math.min(zp, prawo), D / 2], [Math.min(zp, prawo), -D / 2], [zk + 6, -D / 2], [zk, -D / 2 + 6]])} className="noz-op" />
      {prawo > zp && <><rect x={m.X(zp)} y={m.Y(42)} width={(prawo - zp) * m.u} height={84 * m.u} className="noz-op" /><Urwanie x1={m.X(prawo)} y1={m.Y(42)} x2={m.X(prawo)} y2={m.Y(-42)} /></>}
      {prawo <= zp && <Urwanie x1={m.X(prawo)} y1={m.Y(D / 2)} x2={m.X(prawo)} y2={m.Y(-D / 2)} />}
    </g>
  );
}

/** Tarcza głowicy rewolwerowej z boku: dolna krawędź na promieniu `r`, od `z0` do `z1`, u góry urwana na `rMax`. */
export function Glowica({ m, z0, z1, r, rMax }: { m: M; z0: number; z1: number; r: number; rMax: number }) {
  return (
    <g>
      <path d={`M ${m.X(z0)} ${m.Y(rMax)} V ${m.Y(r + 6)} L ${m.X(z0 + 6)} ${m.Y(r)} H ${m.X(z1 - 6)} L ${m.X(z1)} ${m.Y(r + 6)} V ${m.Y(rMax)}`} className="uchwyt" />
      <Urwanie x1={m.X(z0)} y1={m.Y(rMax)} x2={m.X(z1)} y2={m.Y(rMax)} />
    </g>
  );
}
