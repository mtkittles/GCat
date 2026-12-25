/*
  Zarys gwintu metrycznego zewnętrznego (ISO 68-1) do rysunków: kąt 60°, wierzchołek ścięty na P/8,
  dno zaokrąglone promieniem R = H/6, głębokość h3 = 17/24 · H = 0,61343 · P. Wszystkie wymiary w jednostkach skoku.
  Rysunki (T7.1, słownik „skok gwintu”) biorą kształt stąd, żeby podpisany kąt i narysowany były te same.
*/
const TG30 = Math.tan(Math.PI / 6), COS30 = Math.cos(Math.PI / 6);
const r2 = (v: number) => Math.round(v * 100) / 100;

export function bruzda(P: number) {
  const H = P / 2 / TG30, R = H / 6, h3 = (17 / 24) * H;
  return {
    H, R, h3,
    /** połowa szerokości bruzdy na średnicy zewnętrznej (wierzchołek ma P/8) */
    b: (7 / 16) * P,
    /** punkt styczności boku z łukiem dna: odsunięcie od osi bruzdy i głębokość */
    sx: R * COS30, sg: h3 - R / 2,
    /** teoretyczny (ostry) wierzchołek kąta 60° */
    ostrze: ((7 / 16) * P) / TG30,
  };
}

/** Odcinek ścieżki SVG przez `n` bruzd: od środka wierzchołka w (x0, y0) w prawo, głębokość w dół (`znak` −1: w górę). */
export function sciezkaZarysu({ P, n, x0, y0, znak = 1 }: { P: number; n: number; x0: number; y0: number; znak?: 1 | -1 }): string {
  const { b, sx, sg, R } = bruzda(P);
  return Array.from({ length: n }, (_, i) => {
    const o = x0 + (i + 0.5) * P, y = (g: number) => r2(y0 + znak * g);
    return `L ${r2(o - b)} ${y(0)} L ${r2(o - sx)} ${y(sg)} A ${r2(R)} ${r2(R)} 0 0 ${znak === 1 ? 0 : 1} ${r2(o + sx)} ${y(sg)} L ${r2(o + b)} ${y(0)}`;
  }).join(" ") + ` L ${r2(x0 + n * P)} ${r2(y0)}`;
}
