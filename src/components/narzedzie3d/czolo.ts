/*
  Czoło narzędzia monolitycznego (S3a, poprawki po uwagach Łukasza 2026-11-30): siatka biegunowa od pierwszego
  pierścienia bryły do osi. Wysokość punktu y0 + h(θ, t), t = 0 w osi … 1 na brzegu — z niej powstają ostrza
  czołowe, powierzchnie przyłożenia, wręby i stożek ostrza wiertła. Kąty i proporcje poglądowe.
*/
export interface CzoloP {
  /** wysokość czoła nad y0 w kącie przekroju θ i ułamku promienia t (0 — oś, 1 — brzeg przekroju) */
  h: (th: number, t: number) => number;
  /** liczba pierścieni od osi do brzegu */
  M?: number;
}

/** Dokłada czoło: pierwszy pierścień siatki (wierzchołki 0…N−1) jest brzegiem; jego y musi już wynosić y0 + h(θ, 1). */
export function czoloBiegunowe(pos: number[], idx: number[], N: number, y0: number, c: CzoloP) {
  const M = Math.max(2, c.M ?? 12);
  const base = pos.length / 3;
  for (let k = 1; k <= M; k++) {
    const t = k / M;
    for (let i = 0; i < N; i++) {
      const th = (i / N) * Math.PI * 2;
      pos.push(pos[i * 3] * t, k === M ? pos[i * 3 + 1] : y0 + c.h(th, t), pos[i * 3 + 2] * t);
    }
  }
  const srodek = pos.length / 3;
  pos.push(0, y0 + c.h(0, 0), 0);
  for (let i = 0; i < N; i++) idx.push(srodek, base + i, base + ((i + 1) % N));
  for (let k = 0; k < M - 1; k++) for (let i = 0; i < N; i++) {
    const a = base + k * N + i, b = base + k * N + ((i + 1) % N), c2 = base + (k + 1) * N + i, d = base + (k + 1) * N + ((i + 1) % N);
    idx.push(a, c2, d, a, d, b);
  }
}

const gladko = (t: number) => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t));
/** położenie w obrębie ostrza: 0 na krawędzi skrawającej, rośnie za nią (przyłożenie), → 1 przed następną krawędzią */
export const wOstrzu = (th: number, z: number) => { const s = (Math.PI * 2) / z; return (((th % s) + s) % s) / s; };

/**
  Czoło freza trzpieniowego: powierzchnia przyłożenia za każdym ostrzem czołowym (kąt α), wklęsłość ku osi
  i wrąb przed krawędzią przy osi (miejsce na wiór) — ostrza czołowe widać jak na fotografii freza.
*/
export function czoloFreza(R: number, z: number, alfa = 8): CzoloP {
  const s = (Math.PI * 2) / z, tg = Math.tan((alfa * Math.PI) / 180);
  return {
    M: 14,
    h: (th, t) => {
      const u = wOstrzu(th, z);
      const przyl = tg * Math.min(u, 0.4) * s * t * R;                     // przyłożenie za krawędzią
      const wkl = Math.tan((2 * Math.PI) / 180) * (1 - t) * R;             // wklęsłość czoła 2°
      const wrab = R * 0.32 * gladko((u - 0.62) / 0.3) * Math.min(1, t / 0.12) * (1 - gladko((t - 0.25) / 0.45));
      return przyl + wkl + wrab;
    },
  };
}
