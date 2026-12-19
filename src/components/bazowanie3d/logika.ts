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

/** kostka 80 × 50 × 40 z rowkiem 14 × 10 wzdłuż X na górze */
export const BLOK = { L: 80, B: 50, H: 40, rowekB: 14, rowekH: 10 } as const;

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

/** rozstaw oparć bazy B: poprawny i „za blisko” */
export const ROZSTAW = { dobry: 60, zly: 12 } as const;

export function piny(tryb: Tryb): Pin[] {
  if (tryb === "przestalenie") return [A(1, -30, -16, "Tz"), A(2, 30, -16, "Ry"), A(3, -30, 16, "Rx"), A(4, 30, 16, "Rx", true), B(5, -30, "Ty"), B(6, 30, "Rz"), C(7, "Tx")];
  const b = tryb === "blisko" ? ROZSTAW.zly / 2 : ROZSTAW.dobry / 2;
  return [A(1, -30, -16, "Tz"), A(2, 30, -16, "Ry"), A(3, 0, 16, "Rx"), B(4, -b, "Ty"), B(5, b, "Rz"), C(6, "Tx")];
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

/** błąd położenia końca kostki od zanieczyszczenia δ pod jednym oparciem przy rozstawie L: kąt [°] i przesunięcie [mm] na długości l */
export function bladRozstawu(delta: number, L: number, l = BLOK.L) {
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
  if (tryb === "przestalenie") return "Cztery podpory pod spodem odbierają te same stopnie swobody co trzy. To przestalenie (Łuszczewski): na nierównym spodzie kostka oprze się na trzech podporach i będzie się kiwać, a położenie zmieni się z każdą sztuką.";
  const z = bladRozstawu(0.05, ROZSTAW.zly), d = bladRozstawu(0.05, ROZSTAW.dobry);
  return `Oparcia 4 i 5 stoją ${ROZSTAW.zly} mm od siebie. Zadzior 0,05 mm pod oparciem 5 (przyjęty do rachunku) obraca kostkę o ${pl(z.kat, 2)}°, a jej koniec przesuwa się o ${pl(z.przes, 2)} mm. Przy rozstawie ${ROZSTAW.dobry} mm byłoby to ${pl(d.kat, 2)}° i ${pl(d.przes, 2)} mm. Carr Lane zaleca oparcia jak najdalej od siebie. Na modelu kąt jest powiększony.`;
}
