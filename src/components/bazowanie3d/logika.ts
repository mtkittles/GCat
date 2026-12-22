/*
  Model 3D ustalania przedmiotu (decyzja Łukasza 2026-12-15): kostka z rowkiem, zasada 3-2-1 krok po kroku,
  ruchy swobodne, błędy ustalenia. Logika bez three.js — testowana w tests/bazowanie3d.test.ts.
  Układ jak w CAD: X wzdłuż kostki, Y w głąb, Z w górę; wymiary w mm.
  Źródła: Carr Lane (3-2-1, oparcia jak najdalej od siebie, docisk), PRz (6 stopni swobody),
  Łuszczewski i Morek (przestalenie: jeden stopień swobody odbiera jeden układ punktów oporowych).
*/

export type Dof = "Tx" | "Ty" | "Tz" | "Rx" | "Ry" | "Rz";
export type Tryb = "321" | "przestalenie" | "blisko";
export type V3 = [number, number, number];

export const DOF: Dof[] = ["Tx", "Ty", "Tz", "Rx", "Ry", "Rz"];
export const DOF_OPIS: Record<Dof, string> = {
  Tx: "przesuw wzdłuż X", Ty: "przesuw wzdłuż Y", Tz: "przesuw wzdłuż Z",
  Rx: "obrót wokół X", Ry: "obrót wokół Y", Rz: "obrót wokół Z",
};

/** kostka 100 × 60 × 40 z rowkiem 14 × 10 wzdłuż X na górze — ta sama co w 08.01 i 08.03 (lib/mocowanie.ts, KOSTKA) */
export const BLOK = { L: 100, B: 60, H: 40, rowekB: 14, rowekH: 10 } as const;

export interface Pin {
  nr: number;
  /** punkt styku z kostką */
  p: V3;
  /** kierunek, w którym podpora pcha kostkę (normalna do bazy, do wnętrza kostki) */
  n: V3;
  /** stopień swobody, który odbiera (w kolejności dokładania) */
  blok: Dof;
  baza: "A" | "B" | "C";
  /** podpora nadmiarowa (przestalenie) */
  zbedna?: boolean;
}

const A = (nr: number, x: number, y: number, blok: Dof, zbedna?: boolean): Pin => ({ nr, p: [x, y, 0], n: [0, 0, 1], blok, baza: "A", zbedna });
const B = (nr: number, x: number, blok: Dof): Pin => ({ nr, p: [x, -BLOK.B / 2, 20], n: [0, 1, 0], blok, baza: "B" });
const C = (nr: number, blok: Dof): Pin => ({ nr, p: [-BLOK.L / 2, 0, 20], n: [1, 0, 0], blok, baza: "C" });

/** rozstaw oparć bazy B: poprawny i „za blisko”; oparcie B1 zawsze 20 mm od lewego czoła, więc prawe czoło leży 80 mm od B1 (raport 08.02) */
export const ROZSTAW = { dobry: 60, zly: 12 } as const;
export const B1X = -BLOK.L / 2 + 20;
/** odległość od oparcia B1 do kontrolowanego przekroju (prawe czoło) [mm] */
export const X_KONTROLA = BLOK.L / 2 - B1X;

export function piny(tryb: Tryb): Pin[] {
  if (tryb === "przestalenie") return [A(1, -38, -20, "Tz"), A(2, 38, -20, "Ry"), A(3, -38, 20, "Rx"), A(4, 38, 20, "Rx", true), B(5, B1X, "Ty"), B(6, B1X + ROZSTAW.dobry, "Rz"), C(7, "Tx")];
  const L = tryb === "blisko" ? ROZSTAW.zly : ROZSTAW.dobry;
  return [A(1, -38, -20, "Tz"), A(2, 38, -20, "Ry"), A(3, 0, 20, "Rx"), B(4, B1X, "Ty"), B(5, B1X + L, "Rz"), C(6, "Tx")];
}

/** liczba podpór widocznych w danym kroku (tryby błędów pokazują komplet) */
export function widoczne(tryb: Tryb, krok: number): Pin[] {
  const all = piny(tryb);
  return tryb === "321" ? all.slice(0, Math.max(0, Math.min(all.length, krok))) : all;
}

export function zablokowane(tryb: Tryb, krok: number): Set<Dof> {
  return new Set(widoczne(tryb, krok).map((p) => p.blok));
}

/** stopnie swobody odebrane więcej niż raz (przestalenie) */
export function przestalone(tryb: Tryb, krok: number): Set<Dof> {
  const seen = new Set<Dof>(), out = new Set<Dof>();
  for (const p of widoczne(tryb, krok)) { if (seen.has(p.blok)) out.add(p.blok); seen.add(p.blok); }
  return out;
}

export function wolne(tryb: Tryb, krok: number): Dof[] {
  const z = zablokowane(tryb, krok);
  return DOF.filter((d) => !z.has(d));
}

/** błąd położenia od zadzioru δ pod oparciem B2 przy rozstawie L (obrót wokół B1): kąt [°] i przesunięcie [mm] w przekroju l od B1 */
export function bladRozstawu(delta: number, L: number, l = X_KONTROLA) {
  return { kat: (Math.atan(delta / L) * 180) / Math.PI, przes: (l * delta) / L };
}

const pl = (x: number, d: number) => x.toFixed(d).replace(".", ",");

export const KROKI_321: string[] = [
  "Swobodna kostka ma sześć stopni swobody: trzy przesunięcia wzdłuż X, Y, Z i trzy obroty wokół tych osi (PRz). Dodawaj podpory przyciskiem „Dalej”.",
  "Podpora 1 pod spodem blokuje ruch w dół, czyli przesuw wzdłuż Z.",
  "Podpora 2 stoi w jednej linii z podporą 1 wzdłuż X. Kostka nie przechyli się już wokół osi Y.",
  "Podpora 3 leży poza linią 1–2, więc blokuje obrót wokół osi X. Trzy podpory wyznaczają płaszczyznę główną A.",
  "Oparcie 4 z boku blokuje przesuw wzdłuż Y.",
  "Oparcie 5 blokuje obrót wokół osi pionowej Z. Dwa oparcia wyznaczają bazę B.",
  "Oparcie 6 z czoła blokuje ostatni przesuw, wzdłuż X: to baza C. Położenie jest ustalone, dopóki kostka dotyka oparć. Ten kontakt utrzymuje docisk. Zero nie potwierdza jeszcze, że siła mocowania wystarczy.",
];

export function opis(tryb: Tryb, krok: number): string {
  if (tryb === "321") return KROKI_321[Math.max(0, Math.min(6, krok))];
  if (tryb === "przestalenie") return "Nadmiarowe ustalenie (przestalenie, Łuszczewski): cztery stałe podpory pod spodem odbierają te same stopnie swobody co trzy. Na nierównym spodzie kostka oprze się na trzech z nich. Na modelu kiwa się na przekątnej 1–4, więc kontakt traci raz podpora 2, raz podpora 3. Położenie zmienia się z każdą sztuką.";
  const z = bladRozstawu(0.05, ROZSTAW.zly), d = bladRozstawu(0.05, ROZSTAW.dobry);
  return `Oparcia 4 i 5 stoją ${ROZSTAW.zly} mm od siebie. Zadzior 0,05 mm przy oparciu 5 (przyjęty do rachunku) obraca kostkę wokół oparcia 4 o ${pl(z.kat, 2)}°, a prawe czoło, ${X_KONTROLA} mm od oparcia 4, przesuwa się o ${pl(z.przes, 2)} mm. Przy rozstawie ${ROZSTAW.dobry} mm byłoby to ${pl(d.kat, 2)}° i ${pl(d.przes, 2)} mm. Carr Lane zaleca oparcia jak najdalej od siebie. Na modelu kąt jest powiększony.`;
}
