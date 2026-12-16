import { izoSciany, miejsce, RZUT_NAZWA, rzut, STRONY, type Bryla, type Metoda, type Odc, type Strona } from "@/lib/rzuty";

/* Rysowanie rzutów policzonych w lib/rzuty.ts: pojedynczy rzut, arkusz sześciu rzutów, symbol metody, obraz izometryczny. Klasy rz-* w narzedzie3d.css. */
const r1 = (v: number) => Math.round(v * 10) / 10;
const sciezka = (o: Odc[], k: number, h: number) => o.map((s) => `M${r1(s.x1 * k)} ${r1((h - s.y1) * k)}L${r1(s.x2 * k)} ${r1((h - s.y2) * k)}`).join("");

/** Rzut z lewym górnym rogiem w (0, 0). */
export function RzutSvg({ b, s, k }: { b: Bryla; s: Strona; k: number }) {
  const r = rzut(b, s);
  return <g><path d={r.pelne.map(([a, c, d, e]) => `M${r1(a * k)} ${r1((r.h - c) * k)}H${r1(d * k)}V${r1((r.h - e) * k)}H${r1(a * k)}Z`).join("")} className="rz-tlo" /><path d={sciezka(r.niewidoczne, k, r.h)} className="rz-nie" /><path d={sciezka(r.widoczne, k, r.h)} className="rz-wid" /></g>;
}

/** Symbol metody: stożek ścięty z boku i od mniejszego czoła. Pierwszy kąt: koła przy dużym końcu, trzeci: przy małym. */
export function SymbolMetody({ m, x, y, k = 1 }: { m: Metoda; x: number; y: number; k?: number }) {
  const st = m === "pierwszy" ? 0 : 34, ko = m === "pierwszy" ? 42 : 12;
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`} className="rz-sym">
      <path d="M-4 0H58" className="rz-os" /><path d={`M${ko} -14V14`} className="rz-os" />
      <g className="rz-rusz" style={{ transform: `translateX(${st}px)` }}><path d="M0-5L22-10V10L0 5Z" /></g>
      <g className="rz-rusz" style={{ transform: `translateX(${ko}px)` }}><circle r="10" /><circle r="5" /></g>
    </g>
  );
}

/** Arkusz 360 × 232: rzut główny w środku, pozostałe według metody. `widac` — rzuty już odkryte, `on` — podświetlony. */
export function Arkusz({ b, m, widac, on }: { b: Bryla; m: Metoda; widac: (s: Strona) => boolean; on?: Strona }) {
  const k = 1.42, g = 13 * k, [W, H, D] = b.w.map((v) => v * k), x0 = 14 + D + g, y0 = 14 + D + g;
  const xy = (s: Strona): [number, number] => {
    const [c, w] = miejsce(m, s);
    return [c === 0 ? x0 : c === -1 ? x0 - g - D : c === 1 ? x0 + W + g : x0 + W + 2 * g + D, w === 0 ? y0 : w === 1 ? y0 - g - D : y0 + H + g];
  };
  return (
    <svg viewBox="0 0 360 232" className="rz-ark" role="img" aria-label={`Arkusz, metoda ${m === "pierwszy" ? "pierwszego" : "trzeciego"} kąta. Odkryte rzuty: ${STRONY.filter(widac).map((s) => { const [c, w] = miejsce(m, s); return `${RZUT_NAZWA[s]} ${s === "przod" ? "w środku" : w === 1 ? "nad rzutem głównym" : w === -1 ? "pod rzutem głównym" : c === -1 ? "po lewej" : "po prawej"}`; }).join(", ")}.`}>
      <rect x="1" y="1" width="358" height="230" rx="3" className="rz-ramka" />
      {STRONY.map((s) => {
        const [x, y] = xy(s), w = s === "lewo" || s === "prawo" ? D : W, h = s === "gora" || s === "dol" ? D : H, jest = widac(s);
        return (
          <g key={s} className={`rz-rusz rz-rzut${jest ? "" : " is-brak"}${on === s ? " is-on" : ""}`} style={{ transform: `translate(${r1(x)}px, ${r1(y)}px)` }}>
            {jest ? <RzutSvg b={b} s={s} k={k} /> : <><rect width={r1(w)} height={r1(h)} className="rz-puste" /><text x={r1(w / 2)} y={r1(h / 2 + 4)} textAnchor="middle">?</text></>}
          </g>
        );
      })}
      <path d="M226 178H359M226 178V231" className="rz-ramka" /><text x="234" y="193">metoda {m === "pierwszy" ? "pierwszego" : "trzeciego"} kąta</text>
      <SymbolMetody m={m} x={262} y={212} k={1.05} />
    </svg>
  );
}

/** Obraz izometryczny bryły; (x, y) — środek, k — skala. */
export function Izo({ b, x, y, k }: { b: Bryla; x: number; y: number; k: number }) {
  const s = izoSciany(b), xs = s.flatMap((q) => q.pts.map((p) => p[0])), ys = s.flatMap((q) => q.pts.map((p) => p[1]));
  const cx = (Math.min(...xs) + Math.max(...xs)) / 2, cy = (Math.min(...ys) + Math.max(...ys)) / 2, P = (p: [number, number]) => `${r1(x + (p[0] - cx) * k)} ${r1(y + (p[1] - cy) * k)}`;
  return <g>{s.map((q, i) => <g key={i}><path d={`M${q.pts.map(P).join("L")}Z`} className={`rz-izo rz-izo-${q.ton}`} /><path d={q.kr.map(([a, b1, c, d]) => `M${P([a, b1])}L${P([c, d])}`).join("")} className="rz-wid" /></g>)}</g>;
}
