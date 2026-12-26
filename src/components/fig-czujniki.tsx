import { Tarcza } from "@/components/czujnik/Tarcza";
import { CZUJNIK, DZWIGNIOWY, SREDNICOWKA } from "@/lib/czujniki";
import { sciezkaGwintu, SPRAWDZIAN } from "@/lib/sprawdziany";

/*
  Czujniki, średnicówka i sprawdziany na rysunkach (audyt, paczka 5b, 2026-12-26). Wymiary w lib/czujniki.ts i lib/sprawdziany.ts,
  kolory jak w fig-przyrzady.tsx. Czysty SVG bez stanu, współrzędne zaokrąglone (hydratacja). Innych czujników i sprawdzianów nie rysujemy.
*/
const r2 = (v: number) => Math.round(v * 100) / 100;
const C = CZUJNIK, D = DZWIGNIOWY, S = SREDNICOWKA;
/** Prostokąt w mm: od lewej, od góry. */
const pros = (X: (v: number) => number, Y: (v: number) => number, x0: number, y0: number, x1: number, y1: number) => ({ x: X(x0), y: Y(y0), width: r2(X(x1) - X(x0)), height: r2(Y(y1) - Y(y0)) });

/** Odległość końcówki od osi tarczy [mm] przy trzpieniu wsuniętym o `w` mm. */
export const doKoncowki = (w: number) => C.os - w;

/**
  Czujnik zegarowy z przodu: (x, y) to oś tarczy, s: jednostki na mm, v: wskazanie [mm], n0: napięcie wstępne w obrotach.
  `yk`: położenie końcówki w jednostkach rysunku, gdy ruch powierzchni jest powiększony (trzpień się wtedy wydłuża).
  `napisy`: cyfry na tarczy (od ok. 1,6 jednostki na mm), `on`: wyróżniona część.
*/
export function Zegarowy({ x, y, s, v, n0 = 1, napisy = false, on, yk }: { x: number; y: number; s: number; v: number; n0?: number; yk?: number; napisy?: boolean; on?: "tuleja" | "trzpien" }) {
  const X = (a: number) => r2(x + a * s), Y = (b: number) => r2(y + b * s), R = C.obudowa / 2, dol = R + C.dlTulei, k = yk === undefined ? doKoncowki(n0 * C.obrot + v) : (yk - y) / s, t = C.trzpien / 2;
  return (
    <g className="prz">
      <rect {...pros(X, Y, -C.kapturek / 2, -R - C.gora, C.kapturek / 2, -R + 2)} rx={r2(1.2 * s)} className="prz-suwak" />
      <rect {...pros(X, Y, -t, dol - 1, t, k - C.koncowka)} className={on === "trzpien" ? "prz-suwak prz-on" : "prz-suwak"} />
      <path d={`M${X(-t)} ${Y(k - C.koncowka)}H${X(t)}L${X(1.5)} ${Y(k - 1.4)}A${r2(1.5 * s)} ${r2(1.5 * s)} 0 0 1 ${X(-1.5)} ${Y(k - 1.4)}Z`} className="prz-ciemny" />
      <rect {...pros(X, Y, -C.tuleja / 2, R - 2, C.tuleja / 2, dol)} className={on === "tuleja" ? "prz-staly prz-on" : "prz-staly"} />
      <circle cx={X(0)} cy={Y(0)} r={r2(R * s)} className="prz-suwak" />
      <Tarcza cx={X(0)} cy={Y(0)} r={r2((C.tarcza / 2) * s)} v={v} opis={null} napisy={napisy} mala={napisy ? n0 + v / C.obrot : undefined} />
    </g>
  );
}

/**
  Czujnik dźwigniowy z boku: (x, y) to punkt styku kulki z powierzchnią, th: kąt końcówki do powierzchni [°].
  Korpus poziomo, tarcza u góry widoczna z krawędzi.
*/
export function Dzwigniowy({ x, y, s, th, on }: { x: number; y: number; s: number; th: number; on?: boolean }) {
  const a = (th * Math.PI) / 180, r = D.kulka / 2, px = D.koncowka * Math.cos(a), py = -r - D.koncowka * Math.sin(a), h = D.wys / 2;
  const X = (v: number) => r2(x + v * s), Y = (v: number) => r2(y + v * s);
  return (
    <g className="prz">
      <rect {...pros(X, Y, px + 6, py - h - 6.5, px + 6 + D.tarcza, py - h + 0.5)} rx={r2(1.4 * s)} className="prz-suwak" />
      <rect {...pros(X, Y, px + 8.5, py - h - 8.2, px + 3.5 + D.tarcza, py - h - 6.5)} rx={r2(0.8 * s)} className="prz-staly" />
      <path d={`M${X(px - 3)} ${Y(py - 3)}L${X(px + 3)} ${Y(py - h)}H${X(px + D.korpus - 4)}V${Y(py + h)}H${X(px + 3)}L${X(px - 3)} ${Y(py + 3)}Z`} className="prz-staly" />
      <line x1={X(0)} y1={Y(-r)} x2={X(px)} y2={Y(py)} className={on ? "prz-kraw" : "prz-dzwig"} />
      <circle cx={X(0)} cy={Y(-r)} r={r2(r * s)} className="prz-weglik" />
      <circle cx={X(px)} cy={Y(py)} r={r2(2.4 * s)} className="prz-ciemny" />
    </g>
  );
}

/** Odległość płytki centrującej od osi otworu: jej krawędzie opierają się o ściankę. */
export const plytkaOdOsi = (Dm: number) => Math.sqrt((Dm / 2) ** 2 - (S.plytka / 2) ** 2);

/**
  Średnicówka czujnikowa w płaszczyźnie osi otworu: (x, y) środek linii pomiaru, rura w górę, Dm: rozstaw końcówek [mm].
  `rura`: ile mm rury nad linią pomiaru narysować; `cala`: z uchwytem i czujnikiem (v: wskazanie czujnika 0,001 mm).
*/
export function Srednicowka({ x, y, s, Dm, rura = S.glebokosc, cala = false, v = 0, on }: { x: number; y: number; s: number; Dm: number; rura?: number; cala?: boolean; v?: number; on?: "ruchoma" | "stala" | "plytka" }) {
  const X = (a: number) => r2(x + a * s), Y = (b: number) => r2(y + b * s), R = Dm / 2, g = S.glowica / 2, t = S.trzpien / 2, pc = plytkaOdOsi(Dm), k = -S.glebokosc, u = k - S.dlUchwytu, o = u - 6 - C.dlTulei - C.obudowa / 2;
  return (
    <g className="prz">
      {cala && <g>
        <rect {...pros(X, Y, -C.tuleja / 2, o + C.obudowa / 2 - 2, C.tuleja / 2, u)} className="prz-staly" />
        <rect {...pros(X, Y, -7, u - 6, 7, u + 1)} rx={r2(s)} className="prz-suwak" />
        <circle cx={X(0)} cy={Y(o)} r={r2((C.obudowa / 2) * s)} className="prz-suwak" />
        <Tarcza cx={X(0)} cy={Y(o)} r={r2((C.tarcza / 2) * s)} v={v} um opis={null} napisy={false} />
        <rect {...pros(X, Y, -C.kapturek / 2, o - C.obudowa / 2 - 10, C.kapturek / 2, o - C.obudowa / 2 + 0.6)} rx={r2(s)} className="prz-suwak" />
        <rect {...pros(X, Y, -S.uchwyt / 2, u, S.uchwyt / 2, k)} rx={r2(3 * s)} className="prz-ciemny" />
      </g>}
      <rect {...pros(X, Y, -S.rura / 2, cala ? k - 1 : -rura, S.rura / 2, -9)} className="prz-staly" />
      <path d={`M${X(-R)} ${Y(0)}L${X(-R + 1.2)} ${Y(-t)}H${X(-g + 1)}V${Y(t)}H${X(-R + 1.2)}Z`} className={on === "ruchoma" ? "prz-suwak prz-on" : "prz-suwak"} />
      <rect {...pros(X, Y, -pc, -5, -pc + 2, 5)} rx={r2(0.4 * s)} className={on === "plytka" ? "prz-ciemny prz-on" : "prz-ciemny"} />
      <path d={`M${X(R)} ${Y(0)}L${X(R - 1.2)} ${Y(-t)}H${X(g - 1)}V${Y(t)}H${X(R - 1.2)}Z`} className={on === "stala" ? "prz-suwak prz-on" : "prz-suwak"} />
      <rect {...pros(X, Y, g, -4.4, g + 2.6, 4.4)} className="prz-ciemny" />
      <path d={`M${X(-g)} ${Y(-9)}L${X(-S.rura / 2)} ${Y(-12)}H${X(S.rura / 2)}L${X(g)} ${Y(-9)}V${Y(S.dol - 3)}A${r2(3 * s)} ${r2(3 * s)} 0 0 1 ${X(g - 3)} ${Y(S.dol)}H${X(-g + 3)}A${r2(3 * s)} ${r2(3 * s)} 0 0 1 ${X(-g)} ${Y(S.dol - 3)}Z`} className="prz-staly" />
      <circle cx={X(-R + 0.5)} cy={Y(0)} r={r2(0.7 * s)} className="prz-weglik" /><circle cx={X(R - 0.5)} cy={Y(0)} r={r2(0.7 * s)} className="prz-weglik" />
    </g>
  );
}

/** Głowica średnicówki wzdłuż osi otworu: (x, y) środek linii pomiaru, L: rozstaw końcówek, `plytka`: odległość płytki od osi głowicy albo null (zdjęta). */
export function GlowicaSr({ x, y, s, L, plytka }: { x: number; y: number; s: number; L: number; plytka: number | null }) {
  const X = (a: number) => r2(x + a * s), Y = (b: number) => r2(y + b * s), R = L / 2, g = S.glowica / 2, t = S.trzpien / 2;
  return (
    <g className="prz">
      <path d={`M${X(-R)} ${Y(0)}L${X(-R + 1.2)} ${Y(-t)}H${X(0)}V${Y(t)}H${X(-R + 1.2)}ZM${X(R)} ${Y(0)}L${X(R - 1.2)} ${Y(-t)}H${X(0)}V${Y(t)}H${X(R - 1.2)}Z`} className="prz-suwak" />
      <rect {...pros(X, Y, g, -4.4, g + 2.6, 4.4)} className="prz-ciemny" />
      {plytka !== null && <rect {...pros(X, Y, -plytka, -S.plytka / 2, -plytka + 2, S.plytka / 2)} rx={r2(0.4 * s)} className="prz-ciemny" />}
      <circle cx={X(0)} cy={Y(0)} r={r2(g * s)} className="prz-staly" />
    </g>
  );
}

/* ================= sprawdziany ================= */
const W = SPRAWDZIAN;
/** Ryflowany uchwyt poziomo od x0 do x1 [mm] o średnicy d. */
const Uchwyt = ({ X, Y, x0, x1, d }: { X: (v: number) => number; Y: (v: number) => number; x0: number; x1: number; d: number }) => <g><rect {...pros(X, Y, x0, -d / 2, x1, d / 2)} rx={3} className="prz-ciemny" />{[-0.36, -0.12, 0.12, 0.36].map((k) => <line key={k} x1={X(x0 + 3)} x2={X(x1 - 3)} y1={Y(d * k)} y2={Y(d * k)} className="prz-ryf" />)}</g>;

/** Końcówka tłoczka poziomo: czoło w (0, 0), walec w prawo na długość L; z `P` gwintowana, `sc`: ścięcie wierzchołków zarysu [mm]. */
function Koniec({ X, Y, d, L, P, sc = 0, s }: { X: (v: number) => number; Y: (v: number) => number; d: number; L: number; P?: number; sc?: number; s: number }) {
  if (P) return <path d={sciezkaGwintu({ d, P, L, sc, X, Y })} className="prz-suwak" />;
  const f = 0.8; return <path d={`M${X(0)} ${Y(-d / 2 + f)}L${X(f)} ${Y(-d / 2)}H${X(L)}V${Y(d / 2)}H${X(f)}L${X(0)} ${Y(d / 2 - f)}Z`} className="prz-suwak" data-s={s} />;
}
export interface PolaTloczka { x: number; y: number; s: number; d: number; no: boolean; P?: number; kat?: number; uchwyt?: number; /** długość części pomiarowej, gdy inna niż przyjęta w lib/sprawdziany.ts */ dl?: number }
/** Jedna strona sprawdzianu tłoczkowego: (x, y) to czoło, kat 0: tłoczek w prawo, −90: w górę. Nieprzechodnia ma czerwony pierścień. */
export function StronaTloczka({ x, y, s, d, no, P, kat = 0, uchwyt = W.uchwyt / 2, dl }: PolaTloczka) {
  const X = (a: number) => r2(x + a * s), Y = (b: number) => r2(y + b * s), L = dl ?? (no ? (P ? W.gwintNo : W.no) : P ? W.gwintGo : W.go), sz = Math.min(9, d / 2), du = Math.min(W.dUchwytu, d * 0.8);
  return (
    <g className="prz" transform={kat ? `rotate(${kat} ${x} ${y})` : undefined}>
      <rect {...pros(X, Y, L - 1, -sz / 2, L + W.szyjka + 1, sz / 2)} className="prz-staly" />
      <Koniec X={X} Y={Y} d={d} L={L} P={P} sc={no ? W.sciecie : 0} s={s} />
      <Uchwyt X={X} Y={Y} x0={L + W.szyjka} x1={L + W.szyjka + uchwyt} d={du} />
      {no && <rect {...pros(X, Y, L + W.szyjka + 2, -du / 2, L + W.szyjka + 5, du / 2)} className="spr-czerw" />}
    </g>
  );
}
/** Cały sprawdzian tłoczkowy poziomo: (x, y) to czoło strony przechodniej. */
export function Tloczkowy({ x, y, s, d, P }: { x: number; y: number; s: number; d: number; P?: number }) {
  const go = P ? W.gwintGo : W.go, no = P ? W.gwintNo : W.no, ca = go + no + 2 * W.szyjka + W.uchwyt;
  return <g><StronaTloczka x={x} y={y} s={s} d={d} no={false} P={P} /><StronaTloczka x={r2(x + ca * s)} y={y} s={s} d={d} no P={P} kat={180} /></g>;
}
/** Długość całego sprawdzianu tłoczkowego [mm]. */
export const dlTloczkowego = (P?: number) => (P ? W.gwintGo + W.gwintNo : W.go + W.no) + 2 * W.szyjka + W.uchwyt;

/** Jedna strona sprawdzianu szczękowego otwarta w dół: (x, y) środek krawędzi szczęk, d: rozstaw. */
export function StronaSzczek({ x, y, s, d, no, kat = 0 }: { x: number; y: number; s: number; d: number; no: boolean; kat?: number }) {
  const X = (a: number) => r2(x + a * s), Y = (b: number) => r2(y + b * s), r = d / 2, b = r + W.szczeka, g = -W.gardlo, h = g - 12;
  return (
    <g className="prz" transform={kat ? `rotate(${kat} ${x} ${y})` : undefined}>
      <path d={`M${X(-r - 1)} ${Y(0)}L${X(-r)} ${Y(-1.5)}V${Y(-14)}L${X(-r - 1)} ${Y(-15)}V${Y(g + 5)}Q${X(-r - 1)} ${Y(g)} ${X(-r + 4)} ${Y(g)}H${X(r - 4)}Q${X(r + 1)} ${Y(g)} ${X(r + 1)} ${Y(g + 5)}V${Y(-15)}L${X(r)} ${Y(-14)}V${Y(-1.5)}L${X(r + 1)} ${Y(0)}H${X(b)}V${Y(h + 8)}L${X(b - 8)} ${Y(h)}H${X(-b + 8)}L${X(-b)} ${Y(h + 8)}V${Y(0)}Z`} className="prz-suwak" />
      {no && <rect {...pros(X, Y, -b + 8, h + 2, b - 8, h + 5)} className="spr-czerw" />}
    </g>
  );
}

/** Pierścień gwintowy w przekroju: (x, y) środek dolnej krawędzi, wysokość według strony. */
export function Pierscien({ x, y, s, d, P, no, hatch }: { x: number; y: number; s: number; d: number; P: number; no: boolean; hatch: string }) {
  const h = no ? W.pierscienNo : W.pierscienGo, R = W.pierscien / 2, X = (a: number) => r2(x + a * s), Y = (b: number) => r2(y + b * s);
  const bok = (zn: 1 | -1) => sciezkaGwintu({ d, P, L: h, sc: 0, X: (a) => X(zn * a), Y: (b) => Y(b), pierscien: { R, zn } });
  return (
    <g className="prz">
      <rect {...pros(X, Y, -R, -h, R, 0)} className="prz-staly" />
      <path d={bok(-1)} fill={hatch} className="p-con" /><path d={bok(1)} fill={hatch} className="p-con" />
      {no && <><rect {...pros(X, Y, -R - 0.1, -h / 2 - 0.7, -R + 1.4, -h / 2 + 0.7)} className="spr-czerw" /><rect {...pros(X, Y, R - 1.4, -h / 2 - 0.7, R + 0.1, -h / 2 + 0.7)} className="spr-czerw" /></>}
    </g>
  );
}
