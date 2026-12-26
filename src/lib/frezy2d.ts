/*
  Narzędzia obrotowe w widoku z boku i od czoła (audyt, paczka 4b, 2026-12-26): jedna geometria w mm dla lekcji, kart i Technologii.
  Układ: x w prawo, y w górę od czoła (y = 0), oś w x = 0. Rowki, krawędzie i zarys to rzut prawdziwej linii śrubowej
  α(y) = α₀ + y · tg β / R, x = r(y) · sin α, widać stronę zwróconą do patrzącego (|α| < 90°). Narzędzia są prawotnące
  z prawą linią śrubową: na widocznej stronie krawędź wznosi się w prawo, a rowek leży przed nią (po lewej).
  Wymiary typów w `NARZEDZIA` pochodzą z kart katalogowych i norm; rdzeń, szerokość rowka i wybieg są poglądowe.
*/
export type Pkt = [number, number];
const rad = (d: number) => (d * Math.PI) / 180, PI = Math.PI;

/** promień rdzenia względem R, rośnie z liczbą ostrzy (poglądowo) */
export const rdzen = (z: number) => (z <= 2 ? 0.5 : z === 3 ? 0.56 : 0.62);

export type CzoloNarzedzia = "plaskie" | "kuliste" | "naroze" | "stozek";
export interface Obrotowe {
  /** średnica [mm] */ d: number;
  /** liczba ostrzy */ z: number;
  /** pochylenie linii śrubowej [°], 0 — rowki proste, ujemne — lewa */ beta: number;
  /** długość części z rowkami [mm] */ lc: number;
  czolo?: CzoloNarzedzia;
  /** promień naroża [mm] */ re?: number;
  /** kąt wierzchołkowy stożka [°] (wiertło, nawiertak, frez fazowy, nakrój) */ kat?: number;
  /** średnica czoła stożka [mm], 0 — ostrze */ dt?: number;
  /** szerokość rowka jako część podziałki 360°/z */ rowek?: number;
  /** obrót narzędzia wokół osi [°]; 0 — krawędź po prawej w płaszczyźnie rysunku */ obrot?: number;
}
export interface Rzut2D { obrys: Pkt[]; rowki: Pkt[][]; krawedzie: Pkt[][]; /** wysokość części czołowej (kula, naroże, stożek) */ yCzola: number }

/** Wysokość części czołowej i promień na wysokości y. */
export function czolo2d({ d, czolo = "plaskie", re = 1, kat = 118, dt = 0 }: Pick<Obrotowe, "d" | "czolo" | "re" | "kat" | "dt">) {
  const R = d / 2;
  if (czolo === "kuliste") return { h: R, r: (y: number) => (y >= R ? R : Math.sqrt(Math.max(0, R * R - (R - y) ** 2))) };
  if (czolo === "naroze") { const e = Math.min(re, R); return { h: e, r: (y: number) => (y >= e ? R : R - e + Math.sqrt(Math.max(0, e * e - (e - y) ** 2))) }; }
  if (czolo === "stozek") { const t = Math.tan(rad(kat / 2)), h = (R - dt / 2) / t; return { h, r: (y: number) => Math.min(R, dt / 2 + y * t) }; }
  return { h: 0, r: () => R };
}

const zawin = (a: number, b: number, c: number) => Math.min(c, Math.max(b, a));

/** Rzut narzędzia z boku. Dwa ostrza stoją przy czole w płaszczyźnie rysunku, więc czoło ma pełną średnicę. */
export function rzutBoczny(p: Obrotowe): Rzut2D {
  const { d, z, beta, lc } = p, R = d / 2, { h, r } = czolo2d(p), s = (2 * PI) / z, w = s * (p.rowek ?? (z <= 2 ? 0.44 : 0.52));
  const prosto = p.czolo === "stozek" || p.czolo === "kuliste", T = Math.tan(rad(beta)) / R, wyb = Math.min(0.45 * d, lc * 0.3);
  const ob = rad((p.obrot ?? 0) % (360 / z)); // obrót o podziałkę daje ten sam rysunek
  // na stożku i na kuli krawędzie leżą w płaszczyźnie rysunku: linia śrubowa zaczyna się nad nimi
  const kat = (y: number) => PI / 2 + ob + Math.max(0, prosto ? y - h : y) * T;
  const ys: number[] = [], n = Math.max(10, Math.ceil(((lc - h) * Math.abs(T)) / 0.16));
  if (h > 0) for (let i = 0; i < 8; i++) ys.push(p.czolo === "stozek" ? (h * i) / 8 : h * (1 - Math.cos((i / 8) * (PI / 2))));
  for (let i = 0; i <= n; i++) ys.push(h + ((lc - h) * i) / n);
  const szer = (y: number) => (y > lc - wyb ? w * Math.sqrt(Math.max(0, (lc - y) / wyb)) : w);       // rowek zwęża się na wybiegu
  // zarys: tam, gdzie rowek wychodzi na bok, widać krawędź albo grzbiet obok niego, a nie walec
  const bok = (y: number, str: 1 | -1) => {
    const cel = (str * PI) / 2, e = kat(y), a = ((((cel - e) % s) + s) % s);          // odległość od krawędzi w stronę grzbietu
    const g = s - szer(y); if (a <= g || y >= lc) return str * r(y);
    return str * r(y) * Math.max(rdzen(z), Math.cos(Math.min(a - g, s - a)));
  };
  const rowki: Pkt[][] = [], krawedzie: Pkt[][] = [], obr = Math.ceil((Math.abs(T) * lc) / s) + z + 1;
  for (let k = -obr; k <= obr; k++) {
    let le: Pkt[] = [], pr: Pkt[] = [], kr: Pkt[] = [];
    const zamknij = () => { if (le.length > 1) rowki.push([...le, ...pr.reverse()]); if (kr.length > 1) krawedzie.push(kr); le = []; pr = []; kr = []; };
    for (const y of ys) {
      const e = kat(y) + k * s, a = e - szer(y);
      if (e <= -PI / 2 || a >= PI / 2) { zamknij(); continue; }
      const q = r(y), wz = (x: number) => zawin(x, bok(y, -1), bok(y, 1));
      le.push([wz(q * Math.sin(zawin(a, -PI / 2, PI / 2))), y]); pr.push([wz(q * Math.sin(zawin(e, -PI / 2, PI / 2))), y]);
      if (e <= PI / 2 + 1e-9) kr.push([q * Math.sin(e), y]); else if (kr.length) { if (kr.length > 1) krawedzie.push(kr); kr = []; }
    }
    zamknij();
  }
  const pr = ys.map((y): Pkt => [bok(y, 1), y]), le = ys.map((y): Pkt => [bok(y, -1), y]);
  return { obrys: [...pr, ...le.reverse()], rowki, krawedzie, yCzola: h };
}

/** Promień przekroju względem R w kącie θ [rad] od krawędzi: łysinka, grzbiet, dno rowka, powierzchnia natarcia. */
export function profilOstrza(theta: number, z: number) {
  const s = (PI * 2) / z, u = (((theta % s) + s) % s) / s, rc = rdzen(z);
  if (u < 0.1) return 1 - 0.02 * (u / 0.1);
  if (u < 0.78) { const k = Math.sin((((u - 0.1) / 0.68) * PI) / 2); return 0.98 - (0.98 - rc) * k * k; }
  return rc + (1 - rc) * Math.pow((u - 0.78) / 0.22, 0.55);
}
/**
  Widok na przekrój od strony wrzeciona (z góry, M03 zgodnie z zegarem): krawędzie w kątach `obrot + k · 360°/z`,
  mierzonych od osi x przeciwnie do zegara. Przed krawędzią (zgodnie z zegarem) leży rowek, za nią grzbiet.
*/
export function przekrojOstrzy(d: number, z: number, obrot = 0): { obrys: Pkt[]; ostrza: Pkt[] } {
  const R = d / 2, N = z * 24, p0 = rad(obrot);
  return {
    obrys: Array.from({ length: N }, (_, i): Pkt => { const t = (i / N) * 2 * PI, q = R * profilOstrza(t, z); return [q * Math.cos(p0 + t), q * Math.sin(p0 + t)]; }),
    ostrza: Array.from({ length: z }, (_, k): Pkt => [R * Math.cos(p0 + (k * 2 * PI) / z), R * Math.sin(p0 + (k * 2 * PI) / z)]),
  };
}

/** Wymiary typów [mm]: `d` średnica, `lc` długość rowków albo gwintu, `L` całkowita, `ds` chwyt, `z` ostrza, `beta` pochylenie. */
export const NARZEDZIA = {
  frez: { d: 10, z: 4, beta: 38, lc: 22, L: 72, ds: 10, zrodla: ["hoffmann-frez-10"] },
  frezZasieg: { d: 10, z: 4, beta: 38, lc: 22, L: 72, ds: 10, dn: 9.5, zasieg: 32, zrodla: ["hoffmann-frez-10-szyjka"] },
  kulisty: { d: 10, z: 2, beta: 30, lc: 10, L: 66, ds: 10, zrodla: ["iscar-kulisty-10"] },
  fazowy: { d: 10, z: 4, beta: 0, lc: 12, L: 67, ds: 10, kat: 90, zrodla: ["hoffmann-fazowy-10"] },
  teowy: { d: 21, b: 9, z: 6, dn: 10, l3: 29, ds: 12, L: 74, zrodla: ["zps-teowy-21"] },
  tarczowy: { d: 80, b: 10, z: 16, otwor: 27, piasta: 50, zrodla: ["hoffmann-tarczowy-80"] },
  glowica: { d: 63, z: 5, LF: 40, trzpien: 22, czolo: 50, ic: 13.4, ap: 6, zrodla: ["mmc-asx445", "mmc-semt13t3"] },
  wiertlo5: { d: 5, z: 2, beta: 30, lc: 52, L: 86, ds: 5, kat: 118, zrodla: ["din338"] },
  wiertlo8: { d: 8.5, z: 2, beta: 30, lc: 75, L: 117, ds: 8.5, kat: 118, zrodla: ["din338"] },
  wiertlo10: { d: 10, z: 2, beta: 30, lc: 87, L: 133, ds: 10, kat: 118, zrodla: ["din338"] },
  nawiertak: { d: 10, z: 2, beta: 25, lc: 25, L: 89, ds: 10, kat: 90, zrodla: ["hoffmann-nawiertak-10"] },
  nakielkowy: { d: 10, d1: 4, l1: 5, L: 56, zrodla: ["hoffmann-nakielek-a4"] },
  gwintownikM6: { d: 6, P: 1, z: 3, lc: 19, l2: 30, L: 80, ds: 6, a: 4.9, zrodla: ["abrams-din371"] },
  gwintownikM10: { d: 10, P: 1.5, z: 3, lc: 24, l2: 39, L: 100, ds: 10, a: 8, zrodla: ["abrams-din371"] },
  rozwiertak: { d: 10, z: 6, beta: 0, lc: 38, L: 133, ds: 10, zrodla: ["din212"] },
  wytaczadlo: { dmin: 28, dmax: 36, korpus: 25, kr: 92, zrodla: ["sandvik-c3-r825a", "sandvik-corobore-katalog"] },
  oprawkaER32: { kolnierz: 63.55, hKol: 19.1, d: 50, A: 70, zrodla: ["haas-sk40-er32"] },
  oprawkaWeldon: { kolnierz: 63.55, hKol: 19.1, d: 35, A: 50, zrodla: ["haimer-sk40-weldon-10"] },
} as const;
export type NarzedzieTyp = keyof typeof NARZEDZIA;
