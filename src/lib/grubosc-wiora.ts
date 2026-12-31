/*
  Grubość wióra (warstwy skrawanej) przy frezowaniu obwodowym frezem 90° (lekcja F2.3). mm, radiany.
  Kąt th liczony od boku freza przy gotowej powierzchni (th = 0) do kierunku posuwu (th = π/2): h = fz · sin th.
  Największa grubość przy ae < D/2: 2 · fz · √(ae/D · (1 − ae/D)), źródła `tungaloy-grubosc-wiora`, `sandvik-kat-frezowanie`.
*/
export const FREZ_F2 = { D: 10, z: 4 } as const;
/** szerokość skrawania i posuw na ostrze z przykładu płytki */
export const PRZYKLAD_F2 = { ae: 2, fz: 0.04 } as const;

/** kąt, pod którym ostrze wchodzi w materiał przy frezowaniu współbieżnym */
export const katWejscia = (ae: number, D: number = FREZ_F2.D) => Math.acos(1 - (2 * ae) / D);
export const grubosc = (th: number, fz: number) => fz * Math.sin(th);
export function najwieksza(ae: number, fz: number, D: number = FREZ_F2.D) {
  const wsp = ae >= D / 2 ? 1 : 2 * Math.sqrt((ae / D) * (1 - ae / D));
  return { wsp, h: fz * wsp, /** posuw na ostrze, przy którym największa grubość jest równa fz */ fzPotrzebne: fz / wsp };
}
