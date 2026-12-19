/*
  Napęd wrzeciona i czas przejść: rachunki wspólne dla grafik działu Obliczenia i testów (raport 01–09, C2).
  Charakterystyka przyjęta do rachunku, na wyjściu wrzeciona: 70 Nm do obrotów bazowych, dalej 11 kW, najwyżej 4500 obr/min.
  Obie strony porównania (potrzeba i możliwości) dotyczą tego samego wału i tych samych obrotów.
*/

export const WRZECIONO = { pMax: 11, mMax: 70, nMax: 4500 } as const;
/** Moc [kW] z momentu [Nm] i obrotów [obr/min]. */
export const mocZMomentu = (m: number, n: number) => (2 * Math.PI * n * m) / 60000;
/** Obroty, od których ogranicza moc, a nie moment. */
export const N_BAZOWE = (WRZECIONO.pMax * 60000) / (2 * Math.PI * WRZECIONO.mMax);
/** Moment dostępny na wrzecionie [Nm] przy obrotach n; poza zakresem maszyny null. */
export function momentDostepny(n: number): number | null {
  if (!(n >= 0) || n > WRZECIONO.nMax) return null;
  return n <= N_BAZOWE ? WRZECIONO.mMax : (WRZECIONO.pMax * 60000) / (2 * Math.PI * n);
}

/** Kc [N/mm²] stali miękkiej zależnie od posuwu na obrót: tabela Mitsubishi Materials (toczenie). */
export const KC_STAL_MIEKKA: readonly [fn: number, kc: number][] = [[0.1, 3610], [0.2, 3100], [0.3, 2720], [0.4, 2500], [0.6, 2280]];

export interface PunktPracy {
  n: number; fc: number; moment: number; moc: number;
  /** możliwości wrzeciona przy tych obrotach; null — obroty poza zakresem */
  mDost: number | null; pDost: number | null;
  /** obciążenie (1 = granica) i największa głębokość bez zapasu */
  obc: number | null; apMax: number | null;
}
/** Toczenie na średnicy d [mm]: vc [m/min], ap [mm], fn [mm/obr], kc [N/mm²]. */
export function punktToczenia(d: number, vc: number, ap: number, fn: number, kc: number): PunktPracy {
  const n = (1000 * vc) / (Math.PI * d), fc = kc * ap * fn, moment = (fc * d) / 2000, moc = mocZMomentu(moment, n);
  const mDost = momentDostepny(n);
  return { n, fc, moment, moc, mDost, pDost: mDost === null ? null : mocZMomentu(mDost, n), obc: mDost === null ? null : moment / mDost, apMax: mDost === null ? null : (mDost * 2000) / (kc * fn * d) };
}

/** Norma czasu na sztukę [min]: główny, pomocniczy, uzupełniający (udział czasu wykonania), ustawienie na partię. */
export function normaCzasu({ tg, tp, ku, tpz, N }: { tg: number; tp: number; ku: number; tpz: number; N: number }) {
  const tw = tg + tp, tu = ku * tw, tj = tw + tu, ust = tpz / N;
  return { tw, tu, tj, ust, tk: tj + ust };
}

/** Planowanie od promienia r1 do r2 [mm] przy G96: minuty do promienia granicznego i na limicie obrotów. */
export function czasPlanowaniaG96({ r1, r2 = 0, vc, fn, nMax }: { r1: number; r2?: number; vc: number; fn: number; nMax: number }) {
  const rGr = (1000 * vc) / (2 * Math.PI * nMax), g = Math.min(r1, Math.max(r2, rGr));
  const t1 = (Math.PI * (r1 ** 2 - g ** 2)) / (1000 * vc * fn), t2 = (g - r2) / (fn * nMax);
  return { rGr, t1, t2, t: t1 + t2 };
}
