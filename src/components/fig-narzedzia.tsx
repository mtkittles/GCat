import { obrysPlytki, okragWpisany, sciezka, srodekPlytki, type KsztaltP } from "@/lib/plytka2d";
import { noz2d, type NozTyp, type Pkt } from "@/lib/noze2d";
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

/** Parametry gwintownika (piksele rysunku) — wspólne dla sylwetki i maski rowków. */
export interface GwintownikP { x: number; yTip: number; d: number; p: number; gw: number; nakroj: number; l: number }

/** Obrys gwintownika w widoku z boku: zwoje 60° na części roboczej, nakrój jako stożek, węższy chwyt z kwadratem. */
export function zarysGwintownika({ x, yTip, d, p, gw, nakroj, l }: GwintownikP): [number, number][] {
  const r = d / 2, h = Math.min(0.54 * p, r * 0.4), rIn = r - h;
  const rTip = rIn - h * 0.2;                         // czoło nakroju poniżej średnicy rdzenia
  const n = Math.floor(gw / p);
  const zarys = (side: 1 | -1) => {
    const pts: [number, number][] = [[x + side * rTip, yTip]];
    for (let i = 0; i <= n * 2; i++) {
      const y = yTip - (i * p) / 2;
      // promień zewnętrzny rośnie liniowo na długości nakroju
      const rz = Math.min(r, rTip + ((r - rTip) * (yTip - y)) / Math.max(nakroj, 1e-6));
      pts.push([x + side * (i % 2 === 1 ? Math.max(rz, rIn) : rIn), y]);
    }
    return pts;
  };
  const yGw = yTip - n * p, rCh = r * 0.78, yKw = yTip - l + Math.min(d * 0.9, (l - gw) * 0.45);
  return [...zarys(-1), [x - rCh, yGw - p * 0.3], [x - rCh, yKw], [x - rCh * 0.8, yKw], [x - rCh * 0.8, yTip - l],
    [x + rCh * 0.8, yTip - l], [x + rCh * 0.8, yKw], [x + rCh, yKw], [x + rCh, yGw - p * 0.3], ...zarys(1).reverse()];
}

/**
 * Gwintownik maszynowy w widoku z boku, oś pionowa, ostrze w dół.
 * `x` — oś, `yTip` — czoło (koniec nakroju), `d` — średnica gwintu [px], `p` — skok [px],
 * `gw` — długość części roboczej z nakrojem [px], `nakroj` — długość nakroju [px], `l` — długość całkowita [px].
 * `rowki`: proste (rowek wzdłuż osi), `ostrze` (rowek prosty z ostrzem śrubowym przy nakroju), `srubowe`, `brak` (wygniatający).
 * `znacz` — kreska na końcu nakroju. Rowki rysowane w masce obrysu (`id` — unikalny w rysunku).
 */
export function Gwintownik({ id, rowki = "proste", znacz = false, ...g }: GwintownikP & { id: string; rowki?: "proste" | "ostrze" | "srubowe" | "brak"; znacz?: boolean }) {
  const { x, yTip, d, p, gw, nakroj, l } = g;
  const r = d / 2, yGw = yTip - Math.floor(gw / p) * p, w = r * 0.42;
  const zarys = zarysGwintownika(g);
  return (
    <g>
      <defs><clipPath id={`${id}-gw`}><path d={sciezka(zarys)} /></clipPath></defs>
      <path d={sciezka(zarys)} className="cutter" />
      <g clipPath={`url(#${id}-gw)`}>
        {rowki === "proste" && <rect x={x - w / 2} y={yGw} width={w} height={yTip - yGw} className="holder" />}
        {rowki === "ostrze" && <path d={sciezka([[x - w / 2, yGw], [x + w / 2, yGw], [x + w / 2, yTip - nakroj * 1.3], [x + r, yTip], [x, yTip], [x - w / 2, yTip - nakroj * 0.6]])} className="holder" />}
        {rowki === "srubowe" && Array.from({ length: Math.ceil(gw / (d * 0.95)) + 1 }, (_, i) => yTip - i * d * 0.95).map((y) => (
          <path key={y} d={`M ${x - r} ${y + d * 0.6} L ${x + r} ${y}`} className="p-sym thick" />
        ))}
      </g>
      <line x1={x - r * 0.62} y1={yTip - l + Math.min(d * 0.9, (l - gw) * 0.45)} x2={x + r * 0.62} y2={yTip - l + Math.min(d * 0.9, (l - gw) * 0.45)} className="p-ext" />
      {znacz && <line x1={x - r * 1.25} y1={yTip - nakroj} x2={x + r * 1.25} y2={yTip - nakroj} className="p-cons" />}
    </g>
  );
}

/**
 * Wiertło kręte w widoku z boku, oś pozioma, ostrze w prawo.
 * `x0` — koniec chwytu, `xTip` — wierzchołek, `y` — oś, `d` — średnica [px], `lc` — długość rowków [px],
 * `phi` — kąt wierzchołkowy [°], `beta` — kąt pochylenia rowków [°]. Rowki jako pasy śrubowe w masce części roboczej
 * (rzut linii śrubowej uproszczony do odcinka), krawędzie skrawające rysuje rysunek (punkty z `wiertloPunkty`).
 */
export function wiertloPunkty({ xTip, y, d, phi = 118 }: { xTip: number; y: number; d: number; phi?: number }) {
  const r = d / 2, x2 = xTip - r / Math.tan(rad(phi / 2));
  return { x2, gora: [x2, y - r] as [number, number], dol: [x2, y + r] as [number, number], tip: [xTip, y] as [number, number] };
}
export function Wiertlo({ id, x0, xTip, y, d, lc, phi = 118, beta = 30, dCh }: {
  id: string; x0: number; xTip: number; y: number; d: number; lc: number; phi?: number; beta?: number; dCh?: number;
}) {
  const r = d / 2, rc = (dCh ?? d * 0.8) / 2;
  const { x2 } = wiertloPunkty({ xTip, y, d, phi });
  const x1 = x2 - lc, run = d / Math.tan(rad(beta)), krok = (Math.PI * d) / Math.tan(rad(beta)) / 2, w = krok * 0.42;
  const cialo: [number, number][] = [[x1, y - r], [x2, y - r], [xTip, y], [x2, y + r], [x1, y + r]];
  const pasy: number[] = [];
  for (let x = x2 + run * 0.15; x > x1 - run; x -= krok) pasy.push(x);
  return (
    <g>
      <defs><clipPath id={`${id}-wt`}><path d={sciezka(cialo)} /></clipPath></defs>
      <path d={sciezka([[x0 + 3, y - rc], [x1, y - rc], [x1, y + rc], [x0 + 3, y + rc], [x0, y + rc - 3], [x0, y - rc + 3]])} className="holder" />
      <path d={sciezka(cialo)} className="cutter" />
      <g clipPath={`url(#${id}-wt)`}>
        {pasy.map((x) => <path key={x} d={sciezka([[x - run, y - r], [x - run + w, y - r], [x + w, y + r], [x, y + r]])} className="holder" />)}
      </g>
    </g>
  );
}

/**
 * Rowki śrubowe na części roboczej (widok z boku, oś pozioma): pasy w kolorze `.holder` od `x1` do `x2`,
 * pochylenie `beta` do osi, `z` rowków na obwodzie (w widoku co π·d / z / tg β). Maska prostokąta części roboczej.
 */
export function RowkiSrubowe({ id, x1, x2, y, d, beta = 30, z = 2 }: { id: string; x1: number; x2: number; y: number; d: number; beta?: number; z?: number }) {
  const r = d / 2, run = d / Math.tan(rad(beta)), krok = (Math.PI * d) / Math.tan(rad(beta)) / z, w = krok * 0.4;
  const pasy: number[] = [];
  for (let x = x2 + run; x > x1 - w; x -= krok) pasy.push(x);
  return (
    <g>
      <defs><clipPath id={`${id}-rs`}><rect x={x1} y={y - r} width={x2 - x1} height={d} /></clipPath></defs>
      <g clipPath={`url(#${id}-rs)`}>
        {pasy.map((x) => <path key={x} d={sciezka([[x - run, y - r], [x - run + w, y - r], [x + w, y + r], [x, y + r]])} className="holder" />)}
      </g>
    </g>
  );
}

export type KsztaltFreza = "walcowy" | "kulisty" | "naroze" | "fazowy";
/** Obrys części roboczej freza w pionie (ostrze w dół): ścianki od `yTop` do czoła w `yTip`. */
export function obrysFreza(k: KsztaltFreza, x: number, yTip: number, d: number, yTop: number, o: { re?: number; kat?: number; dt?: number } = {}): string {
  const r = d / 2;
  if (k === "kulisty") return `M ${x - r} ${yTop} V ${yTip - r} A ${r} ${r} 0 0 0 ${x + r} ${yTip - r} V ${yTop} Z`;
  if (k === "naroze") { const re = Math.min(o.re ?? r * 0.3, r); return `M ${x - r} ${yTop} V ${yTip - re} A ${re} ${re} 0 0 0 ${x - r + re} ${yTip} H ${x + r - re} A ${re} ${re} 0 0 0 ${x + r} ${yTip - re} V ${yTop} Z`; }
  if (k === "fazowy") {
    const dt = o.dt ?? d * 0.12, h = (r - dt / 2) / Math.tan(rad((o.kat ?? 90) / 2));
    return `M ${x - r} ${yTop} V ${yTip - h} L ${x - dt / 2} ${yTip} H ${x + dt / 2} L ${x + r} ${yTip - h} V ${yTop} Z`;
  }
  return `M ${x - r} ${yTop} V ${yTip} H ${x + r} V ${yTop} Z`;
}

/**
 * Frez trzpieniowy w widoku z boku, oś pionowa, czoło w dół (rysunki kart, lekcji i Technologii — jeden styl).
 * `lc` — długość części roboczej z rowkami, `ch` — długość chwytu nad nią (0 — chwyt poza rysunkiem), `dCh` — średnica chwytu.
 * Rowki śrubowe jako pasy w masce obrysu (`id` unikalny w rysunku); frez fazowy — rowki proste. Krawędzie skrawające rysuje rysunek.
 */
export function FrezPion({ id, x, yTip, d, lc, ch = 0, dCh, k = "walcowy", re, kat, dt, beta = 30, z = 2, opacity }: {
  id: string; x: number; yTip: number; d: number; lc: number; ch?: number; dCh?: number; k?: KsztaltFreza; re?: number; kat?: number; dt?: number; beta?: number; z?: number; opacity?: number;
}) {
  const r = d / 2, yTop = yTip - lc, rc = (dCh ?? d) / 2;
  const cid = `${id}-${Math.round(x)}-${Math.round(yTip)}`;          // kilka frezów w jednym rysunku (pętle) — osobne maski
  const obrys = obrysFreza(k, x, yTip, d, yTop, { re, kat, dt });
  const run = d / Math.tan(rad(beta)), krok = (Math.PI * d) / Math.tan(rad(beta)) / z, w = krok * 0.4;
  const pasy: number[] = [];
  if (k !== "fazowy") for (let y = yTop - run; y < yTip + w; y += krok) pasy.push(y);
  return (
    <g opacity={opacity}>
      {ch > 0 && <path d={`M ${x - rc} ${yTop + 0.5} V ${yTop - ch + Math.min(2, ch / 4)} L ${x - rc + Math.min(2, ch / 4)} ${yTop - ch} H ${x + rc - Math.min(2, ch / 4)} L ${x + rc} ${yTop - ch + Math.min(2, ch / 4)} V ${yTop + 0.5} Z`} className="holder" />}
      <defs><clipPath id={`${cid}-fp`}><path d={obrys} /></clipPath></defs>
      <path d={obrys} className="cutter" />
      <g clipPath={`url(#${cid}-fp)`}>
        {pasy.map((y) => <path key={y} d={`M ${x - r} ${y + run} L ${x + r} ${y} L ${x + r} ${y + w} L ${x - r} ${y + run + w} Z`} className="holder" />)}
        {k === "fazowy" && <rect x={x - d * 0.12} y={yTop} width={d * 0.24} height={lc} className="holder" />}
      </g>
    </g>
  );
}
