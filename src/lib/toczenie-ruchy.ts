import type { Pkt } from "./metody";

/*
  Lekcja 1.3.1 „Toczenie” (raport 01–09, F2c1): ten sam pręt ⌀32 i trzy ruchy noża. Wymiary jak w programach
  O3101, O3102 i O3104 (`content/programy/podstawy.ts`), sprawdza je `tests/podstawy.test.ts`.
  Współrzędne: z wzdłuż osi (0 na gotowym czole, w głąb ujemne), r promień [mm].
*/
export type Ruch = "czolo" | "wzdluz" | "profil";
export const PRET = { r: 16, czop: { d: 30, l: 40 }, profil: { d: 28, l: 18, R: 2 }, naddatek: 1.5 };

/** Droga wierzchołka noża od pierwszego styku do końca: punkty [z, r]. */
export function droga(ruch: Ruch): Pkt[] {
  if (ruch === "czolo") return [[0, PRET.r + 1.5], [0, 0]];
  if (ruch === "wzdluz") return [[2.5, PRET.czop.d / 2], [-PRET.czop.l, PRET.czop.d / 2], [-PRET.czop.l, PRET.r + 1]];
  const { d, l, R } = PRET.profil, r = d / 2;
  const luk: Pkt[] = Array.from({ length: 9 }, (_, i) => { const a = (i / 8) * (Math.PI / 2); return [-l - R * Math.sin(a), r + R - R * Math.cos(a)]; }); // środek łuku ⌀32, Z−18
  return [[2.5, r], ...luk, [-l - R, PRET.r + 1]];
}

/** Punkt drogi dla postępu 0…1 (równa prędkość) i część drogi już przebyta. */
export function naDrodze(d: Pkt[], u: number): { p: Pkt; slad: Pkt[] } {
  const L = d.slice(1).map((q, i) => Math.hypot(q[0] - d[i][0], q[1] - d[i][1])), cel = L.reduce((a, b) => a + b, 0) * Math.min(1, Math.max(0, u));
  let s = 0; const slad: Pkt[] = [d[0]];
  for (let i = 0; i < L.length; i++) {
    if (s + L[i] >= cel) { const k = L[i] ? (cel - s) / L[i] : 0; const p: Pkt = [d[i][0] + k * (d[i + 1][0] - d[i][0]), d[i][1] + k * (d[i + 1][1] - d[i][1])]; slad.push(p); return { p, slad }; }
    s += L[i]; slad.push(d[i + 1]);
  }
  return { p: d[d.length - 1], slad };
}

/** Górny zarys pręta [z, r] od uchwytu do czoła dla chwili u; zL — lewy koniec rysunku. */
export function zarys(ruch: Ruch, u: number, zL: number): Pkt[] {
  const { p, slad } = naDrodze(droga(ruch), u), R = PRET.r;
  if (ruch === "czolo") { const n = PRET.naddatek, r = Math.min(R, p[1]); return r >= R ? [[zL, R], [n, R], [n, 0]] : [[zL, R], [0, R], [0, r], [n, r], [n, 0]]; }
  const w = slad.filter(([z, r]) => z <= 0 && r <= R); // obrobiona część zarysu, od czoła w głąb
  if (p[0] > 0) return [[zL, R], [0, R], [0, 0]];
  const r0 = w[0][1], kon = w[w.length - 1];
  return [[zL, R], [kon[0], R], ...w.slice().reverse(), [0, r0], [0, 0]];
}

/** Stożek z O3103: zbieżność C = (D − d) / L i kąt nachylenia tworzącej [°]. */
export const stozek = (D: number, d: number, l: number) => ({ C: (D - d) / l, kat: (Math.atan((D - d) / 2 / l) * 180) / Math.PI });
