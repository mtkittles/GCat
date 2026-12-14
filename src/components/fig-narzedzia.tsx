import { obrysPlytki, okragWpisany, sciezka, srodekPlytki, type KsztaltP } from "@/lib/plytka2d";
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
        {pasy.map((y) => <path key={y} d={`M ${x - r} ${y} L ${x + r} ${y + run} L ${x + r} ${y + run + w} L ${x - r} ${y + w} Z`} className="holder" />)}
        {k === "fazowy" && <rect x={x - d * 0.12} y={yTop} width={d * 0.24} height={lc} className="holder" />}
      </g>
    </g>
  );
}
