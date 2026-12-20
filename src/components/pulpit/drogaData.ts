import { odchylkaPozycji } from "@/lib/gdt";
import type { HDetal } from "./heroData";

/*
  Dane sekcji „Jeden detal, od rysunku do pomiaru” (2026-12-16): ta sama płytka 80 × 50 co w programie pokazowym
  (src/content/homeDemo.ts). Parametry skrawania policzone z S i F programu, tor z parsera (heroData), wyniki pomiaru
  przykładowe, odchyłka z tego samego wzoru co w artykule o ramce tolerancji (src/lib/gdt.ts).
*/
export const PLYTKA = { w: 80, h: 50, r: 10, g: 12, kieszen: { x: 40, y: 25, d: 30 }, rowki: [[3, 20, 20, 10], [57, 20, 20, 10]] as const, otwory: [[12, 10], [68, 10], [68, 40], [12, 40]] as const, dOtw: 6 };
/** Półfabrykat: naddatek 5 mm na stronę wokół 80 × 50; materiał przyjęty do przykładu. */
export const POLF = { w: 90, h: 60, g: 12, nadd: 5, mat: "stal S235" };
const S = 2400, F = 400, D = 10, Z = 3;
export const SKRAWANIE = { d: D, z: Z, n: S, vf: F, vc: Math.round((Math.PI * D * S) / 1000), fz: F / (S * Z), ap: 3, ae: 5 };

export const TOL_POZ = 0.2;
/** Zmierzone przesunięcia osi otworów [mm] — wartości przykładowe. */
const ODCH = [[0.03, -0.04], [0.02, 0.01], [-0.05, 0.02], [0.01, -0.03]] as const;
export const POMIAR = ODCH.map(([dx, dy], i) => ({ nr: i + 1, dx, dy, poz: odchylkaPozycji(dx, dy) }));

/** Rzut izometryczny płytki: X w prawo w dół, Y w prawo w górę (px sceny 480 × 320). */
export const iso = (x: number, y: number, z: number): [number, number] => {
  const k = 3.15;
  return [Math.round((62 + (x + y) * 0.866 * k) * 10) / 10, Math.round((158 + (x - y) * 0.5 * k - z * k) * 10) / 10];
};
export interface IsoSeg { d: string; kind: "rapid" | "linear" | "arc"; line: number; w: number; a: [number, number]; pts: [number, number][] }
/** Tor programu w rzucie; dojazdy wysoko nad detalem obcięte do 14 mm, żeby zmieściły się w scenie. */
export function torIso(d: HDetal): IsoSeg[] {
  return d.segs.map((s) => {
    const pts = s.pts.map(([x, y, z]) => iso(x, y, Math.min(z, 14)));
    return { d: pts.map(([x, y], i) => `${i ? "L" : "M"}${x} ${y}`).join(""), kind: s.kind, line: s.line, w: s.w, a: pts[0], pts };
  });
}
