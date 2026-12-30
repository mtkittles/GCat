/*
  „Inne programy” na stronie programu: cztery kolejne z tej samej kategorii, licząc od bieżącego w kółko, więc do każdego programu
  prowadzą odnośniki z sąsiednich stron (wcześniej zawsze pierwsze cztery z kategorii, a 17 programów miało odnośnik tylko z galerii).
  Mała kategoria jest dopełniana programami z tej samej maszyny; wtedy `kategoria` = false i nagłówek podaje rodzaj obróbki.
*/
type Prog = { slug: string; mode: string; category: string };

const poKolei = <T extends Prog>(lista: T[], p: Prog, ile: number): T[] => {
  const i = lista.findIndex((x) => x.slug === p.slug);
  return i < 0 ? [] : [...lista.slice(i + 1), ...lista.slice(0, i)].slice(0, ile);
};

export function podobneProgramy<T extends Prog>(p: Prog, programy: T[], ile = 4): { lista: T[]; kategoria: boolean } {
  const maszyna = programy.filter((x) => x.mode === p.mode);
  const lista = poKolei(maszyna.filter((x) => x.category === p.category), p, ile);
  if (lista.length === ile) return { lista, kategoria: true };
  const mam = new Set(lista.map((x) => x.slug));
  const reszta = poKolei(maszyna, p, maszyna.length).filter((x) => !mam.has(x.slug));
  return { lista: [...lista, ...reszta].slice(0, ile), kategoria: false };
}
