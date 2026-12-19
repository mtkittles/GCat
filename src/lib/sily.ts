/*
  Siły skrawania (raport 01–09, 07.L03). Układ toczenia i frezowania jak w grafikach lekcji „Siły skrawania”.
  Siły w niutonach tylko tam, gdzie są współczynniki ze źródła; w pozostałych miejscach podaje się proporcje.
*/
const RAD = Math.PI / 180;
export type V3 = [number, number, number];

/** Wypadkowa trzech prostopadłych składowych. */
export const wypadkowa = (a: number, b: number, c: number) => Math.hypot(a, b, c);

/* ───────────── toczenie ───────────── */
/** Proporcje zmierzone przy toczeniu zgrubnym stali 4140 (E. Isakov, Cutting Tool Engineering 2013): środki przedziałów 0,43–0,44 i 0,17–0,19. */
export const PROP_4140 = { fc: 1, ff: 0.435, fp: 0.18 };
/** Siła w płaszczyźnie posuwu prostopadła do prostej krawędzi, rozłożona na kierunek posuwu i promieniowy (bez udziału naroża). */
export const rozklad = (fd: number, kr: number) => ({ posuw: fd * Math.sin(kr * RAD), odpor: Math.abs(fd * Math.cos(kr * RAD)) });
/** Kienzle: Fc = kc1 · b · h^(1 − mc) [N], b i h w mm. */
export const kienzle = (kc1: number, mc: number, b: number, h: number) => kc1 * b * h ** (1 - mc);

/* ───────────── ugięcie ───────────── */
/** Wspornik o średnicy d: ugięcie końca [mm]; F [N], L, d [mm], E [N/mm²]. */
export const ugiecieWspornika = (F: number, L: number, d: number, E: number) => (F * L ** 3) / (3 * E * ((Math.PI * d ** 4) / 64));
/** Wałek podparty przegubowo na obu końcach: ugięcie pod siłą w położeniu x względem ugięcia w połowie długości (0…1). */
export const ugiecieWalka = (x: number, L: number) => (16 * (x * (L - x)) ** 2) / L ** 4;

/* ───────────── koło Merchanta (skrawanie ortogonalne) ───────────── */
export interface Kolo { r: number; f: number; n: number; fs: number; fn: number; beta: number }
/** Fc wzdłuż prędkości, Fd prostopadle (odpycha narzędzie). Zwraca składowe na natarciu (F, N) i na płaszczyźnie ścinania (Fs, Fn). */
export function kolo(fc: number, fd: number, gamma: number, phi: number): Kolo {
  const g = gamma * RAD, p = phi * RAD, f = fc * Math.sin(g) + fd * Math.cos(g), n = fc * Math.cos(g) - fd * Math.sin(g);
  return { r: Math.hypot(fc, fd), f, n, fs: fc * Math.cos(p) - fd * Math.sin(p), fn: fc * Math.sin(p) + fd * Math.cos(p), beta: Math.atan2(f, n) / RAD };
}

/* ───────────── frezowanie obwodowe ───────────── */
/** Współczynniki zmierzone dla AlMgSi0,5: frez walcowy ⌀8, helisa 45° (Gradišek i in. 2004, tabela 5, pełne zagłębienie). kc [N/mm²], ke [N/mm]. */
export const AL_GRADISEK = { ktc: 561.2, krc: 204.3, kac: 194.4, kte: 16.2, kre: 6.7, kae: 2.2 };
export const FREZ = { d: 8, helisa: 45 };
export interface UstFrez { z: number; ae: number; ap: number; fz: number; wsp: boolean }
export interface Zab { nr: number; kat: number; ft: number; fr: number; fa: number; sila: V3; kt: number; wys: number }
/** Kąty wejścia i wyjścia ostrza [°], liczone od normalnej do posuwu w kierunku obrotu. */
export function katyPracy({ ae, wsp }: Pick<UstFrez, "ae" | "wsp">): [number, number] {
  const k = Math.acos(Math.max(-1, 1 - ae / (FREZ.d / 2))) / RAD;
  return wsp ? [180 - k, 180] : [0, k];
}
/**
  Siły działające na frez w położeniu `kat` [°]: suma po zębach i plastrach wysokości.
  X — posuw narzędzia, Y — normalna do posuwu, Z — w górę do wrzeciona; widok z góry, obroty w prawo.
*/
export function silyFrezu(u: UstFrez, kat: number, plastry = 24): { zeby: Zab[]; suma: V3 } {
  const [a, b] = katyPracy(u), dz = u.ap / plastry, R = FREZ.d / 2, C = AL_GRADISEK, zeby: Zab[] = [], suma: V3 = [0, 0, 0];
  for (let j = 0; j < u.z; j++) {
    const o = { nr: j + 1, kat: 0, ft: 0, fr: 0, fa: 0, sila: [0, 0, 0] as V3, kt: 0, wys: 0 }; let w = 0;
    for (let i = 0; i < plastry; i++) {
      const z = (i + 0.5) * dz, fi = (((kat + (j * 360) / u.z - ((z * Math.tan(FREZ.helisa * RAD)) / R) / RAD) % 360) + 360) % 360;
      if (i === 0) o.kat = fi;
      if (fi < a || fi > b) continue;
      const s = Math.sin(fi * RAD), c = Math.cos(fi * RAD), h = Math.max(0, u.fz * s);
      const ft = (C.kte + C.ktc * h) * dz, fr = (C.kre + C.krc * h) * dz, fa = (C.kae + C.kac * h) * dz;
      o.ft += ft; o.fr += fr; o.fa += fa; w += ft; o.kt += ft * fi; o.wys += ft * z;
      o.sila[0] += -ft * c - fr * s; o.sila[1] += ft * s - fr * c; o.sila[2] -= fa;
    }
    if (w > 0) { o.kt /= w; o.wys /= w; }
    zeby.push(o); for (const k of [0, 1, 2]) suma[k] += o.sila[k];
  }
  return { zeby, suma };
}
/** Przebieg Fx, Fy, Fz przez jeden obrót, `n` próbek. */
export const przebieg = (u: UstFrez, n = 180): V3[] => Array.from({ length: n + 1 }, (_, i) => silyFrezu(u, (i * 360) / n).suma);
