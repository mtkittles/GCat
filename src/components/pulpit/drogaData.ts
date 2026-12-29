import { odchylkaPozycji } from "@/lib/gdt";

/*
  Dane sekcji „Jeden detal, od rysunku do pomiaru”: ta sama płytka co w programie pokazowym (src/content/homeDemo.ts).
  Od paczki 7 (2026-12-27) detal zgadza się z programem: podstawa 90 × 60 × 12, na niej stopień 80 × 50 × 3 z narożami R6,
  w stopniu kieszeń ⌀30 i dwa rowki o głębokości 2 mm, cztery otwory przelotowe ⌀6. Zero programu leży w lewym dolnym narożu
  stopnia, a bazy A, B, C na spodzie i bokach podstawy, więc wymiary od baz są większe o `STOP.x` i `STOP.y`.
  Parametry skrawania policzone z S i F programu, tor z parsera (heroData), wyniki pomiaru przykładowe, odchyłka z tego
  samego wzoru co w artykule o ramce tolerancji (src/lib/gdt.ts). Etap „Program” rysuje model bryla3d.ts z tego samego toru.
*/
export const PODST = { w: 90, h: 60, g: 12 };
/** Stopień: `x`, `y` to odległość jego naroża (zera programu) od baz C i B. */
export const STOP = { w: 80, h: 50, r: 6, g: 3, x: 5, y: 5 };
export const KIESZEN = { x: 40, y: 25, d: 30, g: 2 };
export const ROWKI = { w: 20, h: 10, g: 2, xy: [[3, 20], [57, 20]] as const };
export const OTWORY = { d: 6, xy: [[12, 10], [68, 10], [68, 40], [12, 40]] as const };
/** Wymiary teoretyczne otworów od baz C (w X) i B (w Y): pierwszy otwór i rozstaw. */
export const TEO = { x: OTWORY.xy[0][0] + STOP.x, dx: OTWORY.xy[1][0] - OTWORY.xy[0][0], y: OTWORY.xy[0][1] + STOP.y, dy: OTWORY.xy[3][1] - OTWORY.xy[0][1] };
export const MATERIAL = "stal S235";

const S = 2400, F = 400, D = 10, Z = 3;
export const SKRAWANIE = { d: D, z: Z, n: S, vf: F, vc: Math.round((Math.PI * D * S) / 1000), fz: F / (S * Z), ap: STOP.g, ae: STOP.x };

export const TOL_POZ = 0.2;
/** Zmierzone przesunięcia osi otworów [mm] — wartości przykładowe. */
const ODCH = [[0.03, -0.04], [0.02, 0.01], [-0.05, 0.02], [0.01, -0.03]] as const;
export const POMIAR = ODCH.map(([dx, dy], i) => ({ nr: i + 1, dx, dy, poz: odchylkaPozycji(dx, dy) }));
