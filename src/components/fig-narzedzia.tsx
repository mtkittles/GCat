import { obrysPlytki, okragWpisany, sciezka, srodekPlytki, type KsztaltP } from "@/lib/plytka2d";
import { noz2d, type NozTyp, type Pkt } from "@/lib/noze2d";
import { NARZEDZIA, przekrojOstrzy, rzutBoczny, type Obrotowe } from "@/lib/frezy2d";
export { srodekPlytki };

/*
  Biblioteka sylwetek narzędzi do rysunków 2D (paczka C audytu Technologii 2026-12-08).
  Jeden styl: korpus `.cutter`/`.holder` z `globals.css`, krawędź skrawająca rysuje rysunek (kolor parametru).
  Płytki — obrys z tej samej geometrii co model 3D (`lib/plytka2d.ts`, kąty naroży ISO 1832), nie „na oko”.
  Współrzędne w pikselach rysunku; kąty jak w rysunkach: 0° = w prawo, 90° = w górę.
*/

const rad = (d: number) => (d * Math.PI) / 180;

/** Kierunek dwusiecznej naroża dla noża: krawędź główna pod kątem `a1`, pomocnicza pod `a1 − ε` (stopnie, od naroża w głąb płytki). */
export const dwusieczna = (a1: number, eps: number) => a1 - eps / 2;

/**
 * Płytka wymienna: naroże skrawające (teoretyczne) w `tip`, dwusieczna do środka pod kątem `kier`.
 * `s` — skala [px/mm] (domyślnie d = 12,7 mm → 3 px/mm), `re` — promień naroża [mm], `otwor` — otwór mocujący.
 */
export function Plytka({ k, tip, kier, s = 3, re = 0.8, d, otwor = k !== "R", cls = "cutter", fill }: {
  k: KsztaltP; tip: [number, number]; kier: number; s?: number; re?: number; d?: number; otwor?: boolean; cls?: string; fill?: string;
}) {
  const pts = obrysPlytki(k, { tip, kier, s, d, re });
  const [cx, cy] = srodekPlytki(k, tip, kier, s, d);
  const dd = d ?? okragWpisany(k);
  return (
    <g>
      <path d={sciezka(pts)} className={cls} fill={fill} />
      {otwor && <circle cx={cx} cy={cy} r={dd * 0.2 * s} className="p-con" fill="none" />}
    </g>
  );
}

/**
 * Nóż tokarski z oprawką w skali rysunku: ostrze (punkt P) w `tip`, trzonek ku górze, `s` [px/mm], obrys z `lib/noze2d.ts`.
 * `dl` — miejsce urwania trzonka [mm od ostrza]; `kraw` — wyróżniona krawędź: 1 główna, 2 druga (planowanie), 0 żadna;
 * `przod` — głowica przednia (nóż od dołu); `glowica={false}` — sama płytka, gdy rysunek jest powiększeniem naroża.
 * `sz` — osobna skala wzdłuż osi Z, gdy rysunek ma inną skalę osiową i promieniową (nóż rozciąga się razem z detalem).
 */
export function Noz({ typ, tip, s, sz = s, dl = 60, kraw = 1, przod = false, glowica = true, re }: {
  typ: NozTyp; tip: [number, number]; s: number; sz?: number; dl?: number; kraw?: 0 | 1 | 2; przod?: boolean; glowica?: boolean; re?: number;
}) {
  const n = noz2d(typ, dl, re), v = przod ? -1 : 1;
  const q = ([z, x]: Pkt): [number, number] => [tip[0] + z * sz, tip[1] - v * x * s];
  const d = (pts: Pkt[]) => pts.map((p, i) => `${i ? "L" : "M"} ${q(p).map((l) => l.toFixed(1)).join(" ")}`).join(" ");
  const kr = kraw === 2 ? n.krawedz2 ?? n.krawedz : n.krawedz;
  // linia urwania w poprzek trzonka: płaska fala wystająca po 1,5 mm poza obrys
  const [a, b] = [q(n.oprawka[0]), q(n.oprawka[n.oprawka.length - 1])];
  const ux = b[0] - a[0], uy = b[1] - a[1], k = Math.min(6, 2.4 * s) / Math.hypot(ux, uy), w = (t: number, o: number) => `${(a[0] + ux * t - uy * k * o).toFixed(1)} ${(a[1] + uy * t + ux * k * o).toFixed(1)}`;
  return (
    <g data-noz={typ}>
      {glowica && <>
        <path d={`${d(n.oprawka)} Z`} className="noz-op" style={{ stroke: "none" }} />
        <path d={d(n.oprawka)} className="noz-op" style={{ fill: "none" }} />
        <path d={`M ${w(-0.06, 0)} C ${w(0.3, 1)} ${w(0.7, -1)} ${w(1.06, 0)}`} className="noz-op" style={{ fill: "none" }} />
      </>}
      <path d={`${d(n.plytka)} Z`} className="noz-pl" />
      {n.otwor && s >= 1.1 && <ellipse cx={q(n.otwor.c)[0]} cy={q(n.otwor.c)[1]} rx={n.otwor.r * sz} ry={n.otwor.r * s} className="noz-otw" />}
      {kraw > 0 && <path d={d(kr)} className="p-acc" fill="none" style={{ strokeWidth: Math.min(2.8, 1.2 + 0.6 * s) }} />}
    </g>
  );
}

/**
 * Ten sam nóż w widoku od czoła (wzdłuż osi Z): ostrze w `tip`, trzonek w prawo, powierzchnia natarcia u góry.
 * Trzonek 25 mm, wysokość ostrza równa wysokości trzonka (HF = H), płytka 4,76 mm pochylona o −6° na podkładce;
 * `typ="rowek"` — listwa przecinaka z płytką. `obrot` — obrót całości wokół ostrza (stopnie, zgodnie ze wskazówkami).
 */
export function NozCzolo({ tip, s, dl = 40, typ = "zgrubny", obrot = 0, kraw = true }: {
  tip: [number, number]; s: number; dl?: number; typ?: "zgrubny" | "rowek"; obrot?: number; kraw?: boolean;
}) {
  const q = (x: number, y: number) => `${(tip[0] + x * s).toFixed(1)} ${(tip[1] + y * s).toFixed(1)}`, d = (p: Pkt[]) => `M ${p.map(([x, y]) => q(x, y)).join(" L ")}`;
  const c = Math.cos(Math.PI / 30), sn = Math.sin(Math.PI / 30), w = (l: number, g: number): Pkt => [l * c + g * sn, -l * sn + g * c];
  const rowek = typ === "rowek";
  const plytka: Pkt[] = rowek ? [[0, 0], [15, 0], [15, 4.5], [0.6, 4.5]] : [w(0, 0), w(12.7, 0), w(12.7, 4.76), w(0, 4.76)];
  // przecinak: listwa wysuwa się przed trzonek na głębokość rowka 20 mm
  const op: Pkt[] = rowek ? [[dl, 0], [2, 0], [1.4, 4.5], [3.6, 21], [20, 21], [22, 25], [dl, 25]] : [[dl, 0], [13.2, 0], [13.2, 6.6], [2, 7.6], [3.8, 25], [dl, 25]];
  const [a, b] = [0, 25];
  return (
    <g transform={obrot ? `rotate(${obrot} ${tip[0]} ${tip[1]})` : undefined} data-noz={`${typ}-czolo`}>
      <path d={`${d(op)} Z`} className="noz-op" style={{ stroke: "none" }} />
      <path d={d(op)} className="noz-op" style={{ fill: "none" }} />
      <path d={`M ${q(dl, a - 1.5)} C ${q(dl + 1.6, a + 8)} ${q(dl - 1.6, b - 8)} ${q(dl, b + 1.5)}`} className="noz-op" style={{ fill: "none" }} />
      <path d={`${d(plytka)} Z`} className="noz-pl" />
      {kraw && <circle cx={tip[0]} cy={tip[1]} r={Math.max(2, 0.6 * s)} className="pt-acc" />}
    </g>
  );
}

/** Pełny wałek stopniowany w widoku z odcinków [x0, x1, połowa wysokości] w pikselach rysunku, oś na `cy`. */
export function WalekSeg({ cy, seg, cls }: { cy: number; seg: [number, number, number][]; cls?: string }) {
  const pts: Profil = [...seg].reverse().flatMap(([x0, x1, h]): Profil => [[x1, h], [x0, h]]);
  return <Walek m={{ X: (x) => x, Y: (r) => cy - r }} pts={pts} cls={cls} />;
}

/** Profil walka: [z, promień] od czoła w lewo. */
export type Profil = [number, number][];
interface Os { X: (z: number) => number; Y: (r: number) => number }

/**
 * Pełny wałek w widoku (bez kreskowania: wałów pełnych nie przekrawa się wzdłuż, ISO 128-3). `pts` — górny zarys od czoła
 * w lewo; krawędzie obrotowe (uskoki, fazy) jako cienkie linie. `polowa` — tylko część nad osią, `od` — dolny promień
 * widocznej części, `urwany` — lewy koniec bez linii konturu (wałek ciągnie się dalej, do uchwytu), `samoCzolo` —
 * powiększenie środka czoła: konturem jest tylko linia czoła.
 */
export function Walek({ m, pts, polowa = false, od = 0, urwany = false, samoCzolo = false, cls = "p-con", krawedzie }: {
  m: Os; pts: Profil; polowa?: boolean; od?: number; urwany?: boolean; samoCzolo?: boolean; cls?: string; krawedzie?: number[];
}) {
  const p = pts.filter(([, r]) => r > od), dol = polowa ? p.map(() => od) : p.map(([, r]) => -r);
  const g = p.map(([z, r]) => `${m.X(z).toFixed(1)} ${m.Y(r).toFixed(1)}`), d = p.map(([z], i) => `${m.X(z).toFixed(1)} ${m.Y(dol[i]).toFixed(1)}`);
  const spod = polowa ? [d[0], d[d.length - 1]] : d;
  const n = p.length - 1, lewy = `L ${spod[spod.length - 1]}`;
  // krawędzie obrotowe: każdy punkt zarysu, w którym zmienia się średnica (bez czoła i lewego końca)
  const kr = krawedzie ? krawedzie.map((z) => [z, Math.min(...p.filter(([a]) => Math.abs(a - z) < 1e-6).map(([, r]) => r))] as [number, number])
    : p.filter(([z, r], i) => i > 0 && i < n && Math.abs(z - p[0][0]) > 1e-6 && Math.abs(z - p[n][0]) > 1e-6 && (p[i + 1][1] !== r || p[i - 1][1] !== r))
      .map(([z]) => [z, Math.min(...p.filter(([a]) => Math.abs(a - z) < 1e-6).map(([, r]) => r))] as [number, number]);
  const jeden = kr.filter(([z], i) => kr.findIndex(([a]) => a === z) === i);
  return (
    <g data-walek>
      <path d={`M ${g.join(" L ")} ${lewy} ${polowa ? `L ${spod[0]}` : `L ${[...spod].reverse().join(" L ")}`} Z`} className="walek" />
      <path d={samoCzolo ? `M ${spod[0]} L ${g[0]}` : `M ${spod[0]} L ${g.join(" L ")}${urwany ? "" : ` ${lewy}`}${polowa ? "" : `${urwany ? ` M ${spod[spod.length - 1]}` : ""} L ${[...spod].reverse().join(" L ")}`}`} className={cls} fill="none" />
      {jeden.map(([z, r]) => <line key={z} x1={m.X(z)} y1={m.Y(r)} x2={m.X(z)} y2={m.Y(polowa ? od : -r)} className="walek-kr" />)}
    </g>
  );
}

/* ───────────── narzędzia obrotowe (paczka 4b): rzut linii śrubowej z `lib/frezy2d.ts` ───────────── */
const n2 = (v: number) => Math.round(v * 100) / 100;
type Mapa = (p: Pkt) => Pkt;
const linia = (p: Pkt[], m: Mapa, zamk = true) => p.map((q, i) => { const [x, y] = m(q); return `${i ? "L" : "M"}${n2(x)} ${n2(y)}`; }).join("") + (zamk ? "Z" : "");

/** Część robocza narzędzia obrotowego: korpus, rowki i krawędzie na widocznej stronie. `m` przenosi mm (x, y od czoła) na rysunek. */
export function CzescRobocza({ p, m, kraw = true }: { p: Obrotowe; m: Mapa; kraw?: boolean }) {
  const r = rzutBoczny(p);
  return (
    <g>
      <path d={linia(r.obrys, m)} className="nt-korpus" />
      <path d={r.rowki.map((q) => linia(q, m)).join("")} className="nt-rowek" />
      {kraw && <path d={r.krawedzie.map((q) => linia(q, m, false)).join("")} className="nt-kraw" />}
      <path d={linia(r.obrys, m)} className="nt-obrys" />
    </g>
  );
}

/** Frez albo wiertło w widoku od strony wrzeciona (z góry): ostrza w kątach `obrot + k · 360°/z`, okrąg średnicy skrawania. */
export function Ostrza({ x, y, d, z = 4, obrot = 0, okrag = true, kraw = 0 }: { x: number; y: number; d: number; z?: number; obrot?: number; okrag?: boolean; /** ile krawędzi wyróżnić kolorem */ kraw?: number }) {
  const o = przekrojOstrzy(d, z, obrot), m: Mapa = ([a, b]) => [x + a, y - b];
  return (
    <g>
      {okrag && <circle cx={x} cy={y} r={d / 2} className="nt-okrag" />}
      <path d={linia(o.obrys, m)} className="nt-korpus nt-sam" />
      {o.ostrza.slice(0, kraw).map((q, i) => { const [a, b] = m(q); return <circle key={i} cx={n2(a)} cy={n2(b)} r={Math.max(1.6, d * 0.035)} className="pt-acc" />; })}
    </g>
  );
}

/** Oprawka ER32 na stożku 40 w widoku z boku: kołnierz ⌀63,55, korpus i nakrętka ⌀50, czoło 70 mm od płaszczyzny N (`yN`). `s` — skala [px/mm]. */
export function OprawkaER({ x, yN, s }: { x: number; yN: number; s: number }) {
  const { kolnierz: K, hKol, d, A } = NARZEDZIA.oprawkaER32, X = (v: number) => n2(x + v * s), Y = (v: number) => n2(yN + v * s), nk = 22.5;
  const rk = K / 2, rd = d / 2, rr = rk - 5.5;                                         // rowek chwytaka w kołnierzu
  return (
    <g>
      <path d={`M${X(-rk)} ${Y(0)}H${X(rk)}V${Y(7.4)}L${X(rr)} ${Y(9.4)}V${Y(12.8)}L${X(rk)} ${Y(14.8)}V${Y(hKol)}H${X(-rk)}V${Y(14.8)}L${X(-rr)} ${Y(12.8)}V${Y(9.4)}L${X(-rk)} ${Y(7.4)}Z`} className="opr" />
      <path d={`M${X(-rd + 3)} ${Y(hKol)}H${X(rd - 3)}V${Y(A - nk)}H${X(-rd + 3)}Z`} className="opr" />
      <path d={`M${X(-rd)} ${Y(A - nk)}H${X(rd)}V${Y(A - 5)}L${X(rd - 5)} ${Y(A)}H${X(-rd + 5)}L${X(-rd)} ${Y(A - 5)}Z`} className="opr" />
      {s > 0.7 && [-0.62, 0, 0.62].map((k) => <path key={k} d={`M${X(rd * k - 2.5)} ${Y(A - nk + 3)}h${n2(5 * s)}V${Y(A - 7)}h${n2(-5 * s)}Z`} className="opr-w" />)}
    </g>
  );
}

/** Parametry gwintownika (piksele rysunku): wspólne dla sylwetki i maski rowków. */
export interface GwintownikP { x: number; yTip: number; d: number; p: number; gw: number; nakroj: number; l: number }

/** Obrys gwintownika w widoku z boku: zwoje 60° na części roboczej, nakrój jako stożek, chwyt z kwadratem. */
export function zarysGwintownika({ x, yTip, d, p, gw, nakroj, l }: GwintownikP): [number, number][] {
  const r = d / 2, h = Math.min(0.54 * p, r * 0.4), rIn = r - h;
  const rTip = rIn - h * 0.2;                         // czoło nakroju poniżej średnicy rdzenia
  const n = Math.floor(gw / p);
  // zwoje po prawej leżą o pół skoku wyżej niż po lewej: tak rzutuje się linia śrubowa gwintu prawego
  const zarys = (side: 1 | -1) => {
    const pts: [number, number][] = [[x + side * rTip, yTip]];
    for (let i = side === 1 ? 1 : 0; i <= n * 2; i++) {
      const y = yTip - (i * p) / 2;
      // promień zewnętrzny rośnie liniowo na długości nakroju
      const rz = Math.min(r, rTip + ((r - rTip) * (yTip - y)) / Math.max(nakroj, 1e-6));
      pts.push([x + side * ((i % 2 === 1) === (side === -1) ? Math.max(rz, rIn) : rIn), y]);
    }
    return pts;
  };
  const yGw = yTip - n * p, rSz = rIn * 0.97, rCh = Math.max(rIn, r * 0.92), rK = r * 0.72;
  const yCh = yTip - Math.min(gw * 1.55, gw + (l - gw) * 0.4), yKw = yTip - l + Math.min(d * 0.9, (l - gw) * 0.42);
  const bok = (k: 1 | -1): [number, number][] => [[x + k * rSz, yGw - p * 0.3], [x + k * rSz, yCh + (rCh - rSz)], [x + k * rCh, yCh], [x + k * rCh, yKw], [x + k * rK, yKw], [x + k * rK, yTip - l + 1.5], [x + k * (rK - 1.5), yTip - l]];
  return [...zarys(-1), ...bok(-1), ...bok(1).reverse(), ...zarys(1).reverse()];
}

/**
 * Gwintownik maszynowy w widoku z boku (DIN 371: chwyt o średnicy gwintu, kwadrat na końcu), oś pionowa, ostrze w dół.
 * `x` oś, `yTip` czoło (koniec nakroju), `d` średnica gwintu [px], `p` skok [px], `gw` część robocza z nakrojem [px],
 * `nakroj` długość nakroju [px], `l` długość całkowita [px]. `rowki`: proste, `ostrze` (rowek prosty z ostrzem śrubowym przy
 * nakroju), `srubowe`, `brak` (wygniatak: wąskie rowki smarowe). `znacz` kreska na końcu nakroju. `id` unikalny w rysunku.
 */
export function Gwintownik({ id, rowki = "proste", znacz = false, ...g }: GwintownikP & { id: string; rowki?: "proste" | "ostrze" | "srubowe" | "brak"; znacz?: boolean }) {
  const { x, yTip, d, p, gw, nakroj, l } = g, r = d / 2, n = Math.floor(gw / p), yKw = yTip - l + Math.min(d * 0.9, (l - gw) * 0.42);
  const zarys = zarysGwintownika(g), m: Mapa = ([a, b]) => [x + a, yTip - b];
  const pr = rzutBoczny({ d, z: 3, beta: rowki === "srubowe" ? 38 : 0, lc: gw * 1.12, rowek: rowki === "brak" ? 0.14 : 0.4, obrot: rowki === "srubowe" ? 0 : rowki === "brak" ? -82 : -66 });
  return (
    <g>
      <defs><clipPath id={`${id}-gw`}><path d={sciezka(zarys)} /></clipPath></defs>
      <path d={sciezka(zarys)} className="nt-korpus" />
      <g clipPath={`url(#${id}-gw)`}>
        {p >= 2.6 && <path d={Array.from({ length: n }, (_, i) => `M${n2(x - r)} ${n2(yTip - (i + 0.5) * p)}L${n2(x + r)} ${n2(yTip - (i + 1) * p)}`).join("")} className="nt-zwoj" />}
        <path d={pr.rowki.map((q) => linia(q, m)).join("")} className="nt-rowek" />
        {rowki === "ostrze" && <path d={sciezka([[x - r * 0.1, yTip - nakroj * 1.7], [x + r, yTip - nakroj * 0.2], [x + r, yTip + 1], [x - r * 0.35, yTip + 1]])} className="nt-rowek" />}
      </g>
      <path d={sciezka(zarys)} className="nt-obrys" />
      <line x1={x - r * 0.72} y1={yKw} x2={x + r * 0.72} y2={yKw} className="p-ext" />
      {znacz && <line x1={x - r * 1.25} y1={yTip - nakroj} x2={x + r * 1.25} y2={yTip - nakroj} className="p-cons" />}
    </g>
  );
}

/**
 * Wiertło kręte w widoku z boku, oś pozioma, ostrze w prawo.
 * `x0` koniec chwytu, `xTip` wierzchołek, `y` oś, `d` średnica [px], `lc` długość rowków [px], `phi` kąt wierzchołkowy [°],
 * `beta` pochylenie rowków [°]. Krawędzie główne leżą w płaszczyźnie rysunku; wyróżnia je rysunek (punkty z `wiertloPunkty`).
 */
export function wiertloPunkty({ xTip, y, d, phi = 118 }: { xTip: number; y: number; d: number; phi?: number }) {
  const r = d / 2, x2 = xTip - r / Math.tan(rad(phi / 2));
  return { x2, gora: [x2, y - r] as [number, number], dol: [x2, y + r] as [number, number], tip: [xTip, y] as [number, number] };
}
export function Wiertlo({ x0, xTip, y, d, lc, phi = 118, beta = 30, dCh }: {
  id?: string; x0: number; xTip: number; y: number; d: number; lc: number; phi?: number; beta?: number; dCh?: number;
}) {
  const rc = (dCh ?? d) / 2, { x2 } = wiertloPunkty({ xTip, y, d, phi }), x1 = x2 - lc, f = Math.min(3, rc * 0.3);
  return (
    <g>
      <path d={sciezka([[x0 + f, y - rc], [x1, y - rc], [x1, y + rc], [x0 + f, y + rc], [x0, y + rc - f], [x0, y - rc + f]])} className="nt-chwyt" />
      <CzescRobocza p={{ d, z: 2, beta, lc: xTip - x1, czolo: "stozek", kat: phi }} m={([a, b]) => [xTip - b, y - a]} />
    </g>
  );
}

/** Wiertło w widoku z boku, oś pionowa, wierzchołek w dół. `lc` część z rowkami razem ze stożkiem, `ch` chwyt nad nią, `obrot` w ruchu [°]. */
export function WiertloPion({ x, yTip, d, lc, ch = 0, dCh, phi = 118, beta = 30, obrot }: { x: number; yTip: number; d: number; lc: number; ch?: number; dCh?: number; phi?: number; beta?: number; obrot?: number }) {
  const rc = (dCh ?? d) / 2, yT = yTip - lc, f = Math.min(3, rc * 0.3, ch / 3);
  return (
    <g>
      {ch > 0 && <path d={`M${n2(x - rc)} ${n2(yT)}V${n2(yT - ch + f)}L${n2(x - rc + f)} ${n2(yT - ch)}H${n2(x + rc - f)}L${n2(x + rc)} ${n2(yT - ch + f)}V${n2(yT)}Z`} className="nt-chwyt" />}
      <CzescRobocza p={{ d, z: 2, beta, lc, czolo: "stozek", kat: phi, obrot }} m={([a, b]) => [x + a, yTip - b]} />
    </g>
  );
}

/**
 * Rowki śrubowe na części roboczej (widok z boku, oś pozioma, czoło w prawo): pasy od `x1` do `x2`,
 * pochylenie `beta` do osi, `z` rowków na obwodzie. Korpus rysuje rysunek.
 */
export function RowkiSrubowe({ x1, x2, y, d, beta = 30, z = 2 }: { id?: string; x1: number; x2: number; y: number; d: number; beta?: number; z?: number }) {
  return <CzescRobocza p={{ d, z, beta, lc: x2 - x1 }} m={([a, b]) => [x2 - b, y - a]} />;
}

export type KsztaltFreza = "walcowy" | "kulisty" | "naroze" | "fazowy";
/**
 * Frez trzpieniowy w widoku z boku, oś pionowa, czoło w dół (rysunki kart, lekcji i Technologii w jednym stylu).
 * `lc` długość części roboczej z rowkami, `ch` długość chwytu nad nią (0: chwyt poza rysunkiem), `dCh` średnica chwytu.
 * Ostrza: walcowy i z narożem 4, kulisty 2, fazowy 4 proste. Pracującą krawędź wyróżnia rysunek.
 */
export function FrezPion({ x, yTip, d, lc, ch = 0, dCh, k = "walcowy", re, kat, dt, beta, z, obrot, opacity, kraw = true }: {
  id?: string; x: number; yTip: number; d: number; lc: number; ch?: number; dCh?: number; k?: KsztaltFreza; re?: number; kat?: number; dt?: number; beta?: number; z?: number; /** w ruchu [°] */ obrot?: number; opacity?: number; kraw?: boolean;
}) {
  const yTop = yTip - lc, rc = (dCh ?? d) / 2, f = Math.min(2, ch / 4), r = d / 2;
  const p: Obrotowe = { d, z: z ?? (k === "kulisty" ? 2 : 4), beta: beta ?? (k === "fazowy" ? 0 : k === "kulisty" ? 30 : 38), lc,
    czolo: k === "kulisty" ? "kuliste" : k === "naroze" ? "naroze" : k === "fazowy" ? "stozek" : "plaskie", re: re ?? r * 0.3, kat: kat ?? 90, dt: dt ?? (k === "fazowy" ? 0 : undefined), obrot };
  return (
    <g opacity={opacity}>
      {ch > 0 && <path d={`M${n2(x - rc)} ${n2(yTop)}V${n2(yTop - ch + f)}L${n2(x - rc + f)} ${n2(yTop - ch)}H${n2(x + rc - f)}L${n2(x + rc)} ${n2(yTop - ch + f)}V${n2(yTop)}Z`} className="nt-chwyt" />}
      <CzescRobocza p={p} m={([a, b]) => [x + a, yTip - b]} kraw={kraw} />
    </g>
  );
}

/** Rozwiertak maszynowy (DIN 212) w widoku z boku, oś pionowa, czoło w dół: nakrój 45°, proste ostrza z łysinkami, chwyt. */
export function RozwiertakPion({ x, yTip, d, lc, nakroj = d * 0.12, ch = 0, dCh, z = 6, obrot }: { x: number; yTip: number; d: number; lc: number; nakroj?: number; ch?: number; dCh?: number; z?: number; obrot?: number }) {
  const yTop = yTip - lc, rc = (dCh ?? d) / 2;
  return (
    <g>
      {ch > 0 && <path d={`M${n2(x - rc)} ${n2(yTop)}V${n2(yTop - ch)}H${n2(x + rc)}V${n2(yTop)}Z`} className="nt-chwyt" />}
      <CzescRobocza p={{ d, z, beta: 0, lc, czolo: "stozek", kat: 90, dt: d - 2 * nakroj, rowek: 0.42, obrot }} m={([a, b]) => [x + a, yTip - b]} />
    </g>
  );
}

/** Końcówka wrzeciona stożka 40 (⌀88,88, DIN 2079) nad płaszczyzną N (`yN`), wysokość `h` [px]; u góry urwana albo do ramki. */
export function Wrzeciono({ x, yN, s, h, otwarte = false }: { x: number; yN: number; s: number; h: number; /** bez górnej krawędzi (rysunek urywa się na ramce) */ otwarte?: boolean }) {
  const r = 44.44 * s;
  return <path d={otwarte ? `M${n2(x - r)} ${n2(yN - h)}V${n2(yN)}H${n2(x + r)}V${n2(yN - h)}` : `M${n2(x - r)} ${n2(yN - h)}H${n2(x + r)}V${n2(yN)}H${n2(x - r)}Z`} className="wrzec" />;
}
/** Oprawka Weldon na stożku 40 (DIN 6359): kołnierz ⌀63,55, korpus ⌀35, czoło `A` = 50 mm od płaszczyzny N; śruba dociska spłaszczenie chwytu. */
export function OprawkaWeldon({ x, yN, s, d = NARZEDZIA.oprawkaWeldon.d, A = NARZEDZIA.oprawkaWeldon.A }: { x: number; yN: number; s: number; d?: number; A?: number }) {
  const { kolnierz: K, hKol } = NARZEDZIA.oprawkaWeldon, X = (v: number) => n2(x + v * s), Y = (v: number) => n2(yN + v * s), rk = K / 2, rr = rk - 5.5, rd = d / 2;
  return (
    <g>
      <path d={`M${X(-rk)} ${Y(0)}H${X(rk)}V${Y(7.4)}L${X(rr)} ${Y(9.4)}V${Y(12.8)}L${X(rk)} ${Y(14.8)}V${Y(hKol)}H${X(-rk)}V${Y(14.8)}L${X(-rr)} ${Y(12.8)}V${Y(9.4)}L${X(-rk)} ${Y(7.4)}Z`} className="opr" />
      <path d={`M${X(-rd)} ${Y(hKol)}H${X(rd)}V${Y(A - 2)}L${X(rd - 2)} ${Y(A)}H${X(-rd + 2)}L${X(-rd)} ${Y(A - 2)}Z`} className="opr" />
      {s > 0.7 && <circle cx={X(0)} cy={Y(A - 14)} r={n2(4 * s)} className="opr-w" />}
    </g>
  );
}
/**
 * Zespół narzędziowy w jednej skali `s` [px/mm]: oprawka i narzędzie, czoło narzędzia `L` mm pod płaszczyzną N.
 * Bez `lc` rowki mają długość z normy, ale nie dłuższą niż wysięg.
 */
export function Zespol({ id = "z", x, yN, s, L, d = 10, typ = "frez", lc, opr = "weldon", wrz = 0, otwarte }: {
  id?: string; x: number; yN: number; s: number; L: number; d?: number; typ?: "frez" | "wiertlo" | "gwintownik" | "brak"; lc?: number; opr?: "weldon" | "er"; /** wysokość końcówki wrzeciona [px] */ wrz?: number; otwarte?: boolean;
}) {
  const A = opr === "er" ? NARZEDZIA.oprawkaER32.A : NARZEDZIA.oprawkaWeldon.A, w = L - A, r = Math.min(w, lc ?? (typ === "frez" ? 2.2 * d : 0.8 * w)), yTip = yN + L * s, D = d * s;
  return (
    <g>
      {wrz > 0 && <Wrzeciono x={x} yN={yN} s={s} h={wrz} otwarte={otwarte} />}
      {typ === "frez" && <FrezPion x={x} yTip={yTip} d={D} lc={r * s} ch={(w - r) * s + 1} />}
      {typ === "wiertlo" && <g transform={`rotate(90 ${n2(x)} ${n2(yTip)})`}><Wiertlo x0={x - w * s - 1} xTip={x} y={yTip} d={D} lc={Math.max(4, (r - 0.3 * d) * s)} /></g>}
      {typ === "gwintownik" && <Gwintownik id={`${id}-zg`} x={x} yTip={yTip} d={D} p={Math.max(1.6, 0.15 * D)} gw={Math.min(w * 0.6, 2.4 * d) * s} nakroj={0.45 * D} l={w * s + 1} />}
      {opr === "er" ? <OprawkaER x={x} yN={yN} s={s} /> : <OprawkaWeldon x={x} yN={yN} s={s} />}
    </g>
  );
}
/** Nawiertak NC w widoku z boku, oś pionowa, ostrze w dół: stożek `kat` (90° albo 142°), dwa krótkie rowki. */
export function NawiertakPion({ x, yTip, d, lc, kat = 90, ch = 0 }: { x: number; yTip: number; d: number; lc: number; kat?: number; ch?: number }) {
  const yTop = yTip - lc, r = d / 2;
  return (
    <g>
      {ch > 0 && <path d={`M${n2(x - r)} ${n2(yTop)}V${n2(yTop - ch)}H${n2(x + r)}V${n2(yTop)}Z`} className="nt-chwyt" />}
      <CzescRobocza p={{ d, z: 2, beta: 25, lc, czolo: "stozek", kat }} m={([a, b]) => [x + a, yTip - b]} />
    </g>
  );
}

/**
 * Wytaczadło do obróbki dokładnej (proporcje Capto C3 → CoroBore 825, ⌀28–36: korpus ⌀25, płytka trójkątna TC..06, κr 92°).
 * Oś pionowa, ostrze w dół i w prawo: `x` oś, `yTip` poziom ostrza, `r` promień wytaczania [px], `s` skala [px/mm], `h` widoczna długość.
 * `rK` promień korpusu [mm]; `lewo` stawia ostrze po lewej. Krawędź pracującą wyróżnia `kraw`.
 */
export function WytaczadloPion({ x, yTip, r, s, h, rK = 12.5, kraw = true, lewo = false }: { x: number; yTip: number; r: number; s: number; h: number; rK?: number; kraw?: boolean; lewo?: boolean }) {
  const X = (v: number) => n2(x + v), R = rK * s, yD = n2(yTip - 1.2 * s), tip: Pkt = [n2(x + r), yTip], ic = 3.97;
  const e = (a: number, d: number): Pkt => [n2(tip[0] + d * s * Math.cos(rad(a))), n2(tip[1] - d * s * Math.sin(rad(a)))];
  const kl = Math.max(R * 0.25, r - 1.4 * s);                                                 // kaseta wysuwa się z korpusu razem z ostrzem
  return (
    <g transform={lewo ? `translate(${2 * x} 0) scale(-1 1)` : undefined}>
      <path d={`M${X(-R)} ${n2(yTip - h)}V${yD}H${X(R)}V${n2(yTip - h)}Z`} className="opr" />
      <path d={`M${X(-R * 0.3)} ${n2(yTip - 11 * s)}H${X(kl - 2.2 * s)}L${X(kl)} ${n2(yTip - 7.5 * s)}V${n2(yTip - 0.7 * s)}H${X(-R * 0.3)}Z`} className="nt-chwyt" />
      <Plytka k="T" tip={tip} kier={148} s={s} d={ic} re={0.4} cls="nt-korpus nt-sam" />
      {kraw && <path d={`M${tip[0]} ${tip[1]}L${e(178, 1.7).join(" ")}`} className="p-acc thick" />}
    </g>
  );
}

/**
 * Głowica frezowa 45° w widoku z boku (proporcje ASX445-063A05R: DC 63, wysokość 40, czoło piasty ⌀50, płytki SEMT 13T3).
 * `d` średnica skrawania [px], `yTip` płaszczyzna czoła. Obrót w prawo: po prawej widać natarcie płytki, z przodu płytkę z boku,
 * po lewej zasłania ją korpus. `hs` wysokość trzpienia nad piastą [px]. Wymiary gniazd i rowków wiórowych poglądowe.
 */
export function GlowicaBok({ x, yTip, d, hs = 0, kraw = true }: { x: number; yTip: number; d: number; hs?: number; kraw?: boolean }) {
  const s = d / 63, X = (v: number) => n2(x + v * s), Y = (v: number) => n2(yTip - v * s), R = 31.5, pl = 13.4;
  const pt = (p: Pkt[]) => p.map(([a, b], i) => `${i ? "L" : "M"}${X(a)} ${Y(b)}`).join("") + "Z", pp = pl * Math.SQRT1_2, a = (18 * Math.PI) / 180, k = Math.sin(a), xf = R * k;
  return (
    <g>
      <Plytka k="S" tip={[X(-R), n2(yTip)]} kier={90} s={s} d={pl} re={0.8} otwor={false} cls="nt-plytka" />
      {hs > 0 && <path d={`M${X(-24)} ${Y(40)}V${n2(yTip - 40 * s - hs)}H${X(24)}V${Y(40)}Z`} className="nt-chwyt" />}
      <path d={pt([[-25, 40], [25, 40], [25, 30], [R + 7, 17], [R + 7, 11], [R - 7, 2.4], [-R + 1, 2.4], [-R - 6, 9.5], [-R - 7, 17], [-25, 30]])} className="nt-korpus" />
      {/* rowki wiórowe przed płytkami */}
      <path d={pt([[R - 14, 2.4], [R - 14, 20], [R - 6, 25.5], [R + 1.5, 21.7], [R + 7, 17], [R + 7, 11], [R - 7, 2.4]])} className="nt-rowek" />
      <path d={pt([[xf - 13, 2.4], [xf - 12, 19], [xf - 5, 24], [xf + 1, 19], [xf + 1, 2.4]])} className="nt-rowek" />
      <path d={pt([[-25, 40], [25, 40], [25, 30], [R + 7, 17], [R + 7, 11], [R - 7, 2.4], [-R + 1, 2.4], [-R - 6, 9.5], [-R - 7, 17], [-25, 30]])} className="nt-obrys" />
      <path d={pt([[xf, 0], [xf + pp * k + 2, pp], [xf + 2.6, 2 * pp], [xf - pp * k, pp]])} className="nt-plytka" />
      <Plytka k="S" tip={[X(R), n2(yTip)]} kier={90} s={s} d={pl} re={0.8} cls="nt-plytka" />
      {kraw && <path d={`M${X(R)} ${n2(yTip)}L${X(R + 8.6)} ${Y(8.6)}`} className="p-acc thick" />}
    </g>
  );
}

/** Frez do rowków teowych (DIN 851, ⌀21 × 9: szyjka ⌀10, chwyt ⌀12): `d` i `b` tarcza, `dn` szyjka do wysokości `hn` nad czołem, `ds` chwyt o długości `hs`. */
export function FrezTeowyPion({ x, yTip, d, b, dn, hn, ds, hs = 0 }: { x: number; yTip: number; d: number; b: number; dn: number; hn: number; ds: number; hs?: number }) {
  const bok = (w: number, y0: number, y1: number) => `M${n2(x - w / 2)} ${n2(y0)}H${n2(x + w / 2)}V${n2(y1)}H${n2(x - w / 2)}Z`;
  return (
    <g>
      {hs > 0 && <path d={bok(ds, yTip - hn - hs, yTip - hn)} className="nt-chwyt" />}
      <path d={bok(dn, yTip - hn, yTip - b)} className="nt-chwyt" />
      <CzescRobocza p={{ d, z: 6, beta: 12, lc: b * 1.0001, rowek: 0.4 }} m={([a, y]) => [x + a, yTip - Math.min(b, y)]} />
    </g>
  );
}

/** Frez tarczowy (DIN 885 A, ⌀80 × 10, 16 zębów naprzemianskośnych) widziany w kierunku posuwu: oś pozioma, `d` średnica, `b` szerokość. */
export function FrezTarczowyBok({ x, y, d, b }: { x: number; y: number; d: number; b: number }) {
  const m: Mapa = ([a, h]) => [x - b / 2 + Math.min(b, h), y - a];
  return <CzescRobocza p={{ d, z: 16, beta: 12, lc: b * 1.0001, rowek: 0.45 }} m={m} />;
}
/** Frez tarczowy z boku tarczy: zęby na obwodzie, piasta ⌀50 i otwór ⌀27 z wpustem (proporcje ⌀80). */
export function FrezTarczowyCzolo({ x, y, d, z = 16 }: { x: number; y: number; d: number; z?: number }) {
  const R = d / 2, g = (2 * Math.PI) / z, p = (r: number, a: number): Pkt => [x + r * Math.cos(a), y + r * Math.sin(a)], rO = (d * 27) / 160;
  const zeby = Array.from({ length: z }, (_, i) => { const a = i * g; return [p(R, a), p(R * 0.965, a + g * 0.3), p(R * 0.84, a + g * 0.62), p(R * 0.83, a + g * 0.86)]; }).flat();
  return (
    <g>
      <path d={sciezka(zeby)} className="nt-korpus nt-sam" />
      <circle cx={x} cy={y} r={n2((d * 50) / 160)} className="nt-okrag nt-piasta" />
      <path d={`M${n2(x - rO * 0.28)} ${n2(y - rO)}V${n2(y - rO * 1.3)}H${n2(x + rO * 0.28)}V${n2(y - rO)}A${n2(rO)} ${n2(rO)} 0 1 1 ${n2(x - rO * 0.28)} ${n2(y - rO)}Z`} className="nt-otw" />
    </g>
  );
}

/** Wielozarysowy frez do gwintów z boku: rzędy zębów bez wzniosu (każdy osobno), rowki śrubowe, chwyt. `p` skok [px]. */
export function FrezGwintPion({ id, x, yTip, d, p, lc, ch = 0, dCh = d * 1.2 }: { id: string; x: number; yTip: number; d: number; p: number; lc: number; ch?: number; dCh?: number }) {
  const r = d / 2, h = 0.54 * p, n = Math.floor(lc / p), bok = (k: 1 | -1): Pkt[] => Array.from({ length: n * 2 + 1 }, (_, i): Pkt => [x + k * (i % 2 ? r : r - h), yTip - (i * p) / 2]);
  const zarys: Pkt[] = [...bok(-1), ...bok(1).reverse()], yG = yTip - n * p;
  return (
    <g>
      <defs><clipPath id={`${id}-fg`}><path d={sciezka(zarys)} /></clipPath></defs>
      {ch > 0 && <path d={`M${n2(x - r + h)} ${n2(yG)}V${n2(yG - p)}H${n2(x - dCh / 2)}V${n2(yG - p - ch)}H${n2(x + dCh / 2)}V${n2(yG - p)}H${n2(x + r - h)}V${n2(yG)}Z`} className="nt-chwyt" />}
      <path d={sciezka(zarys)} className="nt-korpus" />
      <g clipPath={`url(#${id}-fg)`}>
        <path d={Array.from({ length: n }, (_, i) => `M${n2(x - r)} ${n2(yTip - (i + 0.5) * p)}H${n2(x + r)}`).join("")} className="nt-zwoj" />
        <path d={rzutBoczny({ d, z: 4, beta: 15, lc: lc * 1.2 }).rowki.map((q) => linia(q, ([a, b]) => [x + a, yTip - b])).join("")} className="nt-rowek" />
      </g>
      <path d={sciezka(zarys)} className="nt-obrys" />
    </g>
  );
}

/** Wiertło z płytkami wymiennymi z boku: korpus z rowkami, po prawej płytka obwodowa (widać natarcie), po lewej środkowa za korpusem. */
export function WiertloPlytkiPion({ x, yTip, d, h, hk = 0, kraw = true }: { x: number; yTip: number; d: number; h: number; /** kołnierz nad korpusem */ hk?: number; kraw?: boolean }) {
  const r = d / 2, a = d * 0.3, rb = r * 0.96, yb = yTip - d * 0.05;
  const kw = (x0: number, x1: number) => `M${n2(x0)} ${n2(yTip)}L${n2(x0 + a * 0.05)} ${n2(yTip - a)}H${n2(x1 - a * 0.05)}L${n2(x1)} ${n2(yTip)}Z`;
  return (
    <g>
      <path d={kw(x - r * 0.62, x + r * 0.02)} className="nt-plytka" />
      {hk > 0 && <path d={`M${n2(x - r * 1.35)} ${n2(yTip - h - hk)}H${n2(x + r * 1.35)}V${n2(yTip - h)}H${n2(x - r * 1.35)}Z`} className="nt-chwyt" />}
      <CzescRobocza p={{ d: rb * 2, z: 2, beta: 16, lc: h - d * 0.05, rowek: 0.42, obrot: 6 }} m={([p, q]) => [x + p, yb - q]} />
      <path d={kw(x + r - a, x + r)} className="nt-plytka" />
      <circle cx={n2(x + r - a / 2)} cy={n2(yTip - a / 2)} r={n2(a * 0.16)} className="nt-otw" />
      {kraw && <path d={`M${n2(x - r * 0.62)} ${yTip}H${n2(x + r * 0.02)}M${n2(x + r - a)} ${yTip}H${n2(x + r)}`} className="p-acc thick" />}
    </g>
  );
}

/** Rozwiertak od czoła: `z` ostrzy z łysinkami na obwodzie, rowki proste. */
export function RozwiertakCzolo({ x, y, d, z = 6, obrot = 0 }: { x: number; y: number; d: number; z?: number; obrot?: number }) {
  const R = d / 2, g = (2 * Math.PI) / z, p = (r: number, a: number): Pkt => [x + r * Math.cos(a + rad(obrot)), y - r * Math.sin(a + rad(obrot))];
  return <path d={sciezka(Array.from({ length: z }, (_, i) => { const a = -i * g; return [p(R, a), p(R, a - g * 0.16), p(R * 0.95, a - g * 0.34), p(R * 0.7, a - g * 0.56), p(R * 0.62, a - g * 0.8), p(R * 0.66, a - g * 0.98)]; }).flat())} className="nt-korpus nt-sam" />;
}
