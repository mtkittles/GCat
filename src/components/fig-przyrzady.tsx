import { T } from "@/components/fig";
import { katKreski, kreskaNoniusza, kreskaTulei, MIKROMETR, NONIUSZ, obrotBebna, SUWMIARKA, type DzialkaM, type DzialkaS } from "@/lib/przyrzady";

/*
  Przyrządy pomiarowe na rysunkach (audyt, paczka 5a): suwmiarka i mikrometr w skali, z podziałką policzoną z odczytu.
  Wymiary w lib/przyrzady.ts. Czysty SVG bez stanu; współrzędne zaokrąglone (hydratacja). Innych suwmiarek i mikrometrów nie rysujemy.
*/
const r2 = (v: number) => Math.round(v * 100) / 100;
type Pkt = readonly [number, number];
const sciezka = (p: readonly Pkt[], X: (v: number) => number, Y: (v: number) => number) => p.map(([a, b], i) => `${i ? "L" : "M"}${r2(X(a))} ${r2(Y(b))}`).join("") + "Z";
const zakres = (a: number, b: number) => Array.from({ length: Math.max(0, Math.floor(b + 1e-9) - Math.ceil(a - 1e-9) + 1) }, (_, i) => Math.ceil(a - 1e-9) + i);

/* ================= suwmiarka ================= */
const S = SUWMIARKA, H = S.prowadnica, DOL = H + S.szczeka, KON = S.L - S.glowica;
/** Punkt podziałki na prowadnicy: x w mm od stałej szczęki. */
export const xPodzialki = (mm: number) => S.zero + mm;

/**
  Cała suwmiarka: (x, y) to stała powierzchnia pomiarowa na górnej krawędzi prowadnicy, s: jednostki na mm.
  `kreski`: co ile milimetrów kreska podziałki (1 albo 5), `on`: wyróżnione powierzchnie pomiarowe,
  `przechyl`: obrót suwaka w stopniach (rysunek błędu Abbego), `ruch`: klasa animacji części ruchomej (miniatury).
*/
export function Suwmiarka({ x, y, s, v, kreski = 5, dz = 0.05, on, przechyl = 0, ruch }: { x: number; y: number; s: number; v: number; kreski?: 1 | 5; dz?: DzialkaS; on?: "zewn" | "wewn" | "gleb"; przechyl?: number; ruch?: string }) {
  const X = (a: number) => x + a * s, Y = (b: number) => y + b * s, R = (a: number) => X(a + v);
  const stala: Pkt[] = [[0, DOL], [-2.2, DOL], [-5, DOL - 6], [-S.glowica, H + 6], [-S.glowica, -1.5], [-10.5, -S.rygiel], [0, -S.rygiel], [0, -S.gora], [1.4, -S.gora], [8.5, -S.rygiel], [8.5, 0], [KON, 0], [KON, H], [0, H]];
  const suwak: Pkt[] = [[0, DOL], [2.2, DOL], [5, DOL - 6], [12, H + S.dol], [S.suwak - 12, H + S.dol], [S.suwak - 10.5, H + S.dol + 3.4], [S.suwak - 2, H + S.dol + 3.4], [S.suwak, H + S.dol], [S.suwak, -S.rygiel], [0, -S.rygiel], [0, -S.gora], [-1.4, -S.gora], [-8.5, -S.rygiel], [-8.5, 0], [0, 0]];
  const okno: Pkt[] = [[6, 2.2], [S.suwak - 4, 2.2], [S.suwak - 4, H], [6, H]];
  const n = NONIUSZ[dz], obrot = przechyl ? `rotate(${r2(przechyl)} ${r2(R(S.suwak / 2))} ${r2(Y(H / 2))})` : undefined;
  return (
    <g className="prz">
      <g className={ruch}><rect x={r2(X(KON - 20))} y={r2(Y(6.2))} width={r2((v + 20) * s)} height={r2(3 * s)} className={on === "gleb" ? "prz-ciemny prz-on" : "prz-ciemny"} /></g>
      <path d={sciezka(stala, X, Y)} className="prz-staly" />
      {zakres(0, KON - S.zero - 6).filter((m) => m % kreski === 0).map((m) => <line key={m} x1={r2(X(xPodzialki(m)))} x2={r2(X(xPodzialki(m)))} y1={r2(Y(H))} y2={r2(Y(H - (m % 10 === 0 ? 6 : m % 5 === 0 ? 4.6 : 3)))} className="prz-kr" />)}
      {on === "zewn" && <path d={`M${r2(X(0))} ${r2(Y(H))}V${r2(Y(DOL))}`} className="prz-kraw" />}
      {on === "wewn" && <path d={`M${r2(X(0))} ${r2(Y(-S.rygiel))}V${r2(Y(-S.gora))}`} className="prz-kraw" />}
      <g className={ruch} transform={obrot}>
        <path d={`${sciezka(suwak, R, Y)}${sciezka(okno, R, Y)}`} fillRule="evenodd" className="prz-suwak" />
        {Array.from({ length: (n.n / n.cyfra) * (kreski === 1 ? n.cyfra : 1) + 1 }, (_, i) => { const nr = i * (kreski === 1 ? 1 : n.cyfra), a = S.zero + (nr * n.dl) / n.n; return <line key={i} x1={r2(R(a))} x2={r2(R(a))} y1={r2(Y(H))} y2={r2(Y(H + (nr % n.cyfra === 0 ? 4.6 : 3)))} className="prz-kr" />; })}
        <rect x={r2(R(33))} y={r2(Y(-S.rygiel - 4.6))} width={r2(6.4 * s)} height={r2(4.6 * s)} rx={r2(0.7 * s)} className="prz-ciemny" />
        {on === "zewn" && <path d={`M${r2(R(0))} ${r2(Y(H + S.dol))}V${r2(Y(DOL))}`} className="prz-kraw" />}
        {on === "wewn" && <path d={`M${r2(R(0))} ${r2(Y(-S.rygiel))}V${r2(Y(-S.gora))}`} className="prz-kraw" />}
      </g>
    </g>
  );
}

/**
  Podziałka prowadnicy i noniusz w powiększeniu: okno od `od` mm, `w` × (`hg` + `hd`) jednostek, `s` jednostek na mm.
  `zgodna`: numer kreski noniusza wyróżnionej razem z kreską prowadnicy.
*/
export function SkalaSuw({ id, x, y, w, hg, hd, s, od, v, dz, zgodna, cyfry = true, lupa = false }: { id: string; x: number; y: number; w: number; hg: number; hd: number; s: number; od: number; v: number; dz: DzialkaS; zgodna?: number | null; cyfry?: boolean; lupa?: boolean }) {
  const X = (mm: number) => r2(x + (mm - od) * s), kon = od + w / s, n = NONIUSZ[dz], ym = y + hg, k = lupa ? 1 : 0;
  const L = lupa ? [0.42, 0.52, 0.58] : [0.36, 0.48, 0.6];
  const mmOn = zgodna == null ? null : Math.round(kreskaNoniusza(v, dz, zgodna));
  return (
    <g className={lupa ? "prz prz-lupa" : "prz"}>
      <defs><clipPath id={`${id}-k`}><rect x={x} y={y} width={w} height={hg + hd} rx={lupa ? 8 : 2} /></clipPath></defs>
      <g clipPath={`url(#${id}-k)`}>
        <rect x={x} y={y} width={w} height={hg} className="prz-staly prz-bez" />
        <rect x={X(v - 5)} y={ym} width={r2((n.dl + 11) * s)} height={hd} className="prz-suwak prz-bez" />
        <line x1={x} x2={x + w} y1={ym} y2={ym} className="prz-podz" />
        {zakres(Math.max(0, od), kon).map((m) => <line key={m} x1={X(m)} x2={X(m)} y1={ym} y2={r2(ym - hg * L[m % 10 === 0 ? 2 : m % 5 === 0 ? 1 : 0])} className={m === mmOn ? "prz-kr is-on" : "prz-kr"} />)}
        {cyfry && zakres(Math.max(0, od), kon).filter((m) => m % 10 === 0 && X(m) > x + 8 && X(m) < x + w - 8).map((m) => <T key={m} x={X(m)} y={y + (lupa ? 15 : 11)} anchor="middle" cls="t-tick">{m}</T>)}
        {Array.from({ length: n.n + 1 }, (_, i) => { const a = kreskaNoniusza(v, dz, i); return a < od - 0.5 || a > kon + 0.5 ? null : <g key={i}>
          <line x1={X(a)} x2={X(a)} y1={ym} y2={r2(ym + hd * L[i % n.cyfra === 0 ? 1 : 0])} className={i === zgodna ? "prz-kr is-on" : "prz-kr"} />
          {cyfry && i % n.cyfra === 0 && X(a) > x + 5 && X(a) < x + w - 5 && <T x={X(a)} y={r2(ym + hd - 4 - k)} anchor="middle" cls="t-tick">{i / n.cyfra === 10 ? 0 : i / n.cyfra}</T>}</g>; })}
      </g>
      <rect x={x} y={y} width={w} height={hg + hd} rx={lupa ? 8 : 2} className={lupa ? "prz-ramka is-lupa" : "prz-ramka"} />
    </g>
  );
}

/* ================= mikrometr ================= */
const M = MIKROMETR, X_ZERO = M.otwarcie + M.ucho + M.luz;
/** Położenie zera podziałki tulei od powierzchni kowadełka [mm]. */
export const X_TULEI = X_ZERO;

/** Ryflowanie: cienkie linie wzdłuż osi na walcu (rzut boczny, gęściej przy brzegach). */
const Ryfle = ({ x1, x2, y, r, n, s }: { x1: number; x2: number; y: number; r: number; n: number; s: number }) => (
  <>{Array.from({ length: n }, (_, i) => { const a = ((i + 0.5) / n - 0.5) * Math.PI * 0.94, yy = r2(y + Math.sin(a) * r * s); return <line key={i} x1={r2(x1)} x2={r2(x2)} y1={yy} y2={yy} className="prz-ryf" />; })}</>
);

/** Cały mikrometr: (x, y) to powierzchnia pomiarowa kowadełka na osi, s: jednostki na mm, v: odczyt. */
export function Mikrometr({ x, y, s, v, kreski = true, on }: { x: number; y: number; s: number; v: number; kreski?: boolean; on?: "tuleja" | "beben" | "sprzeglo" }) {
  const X = (a: number) => r2(x + a * s), Y = (b: number) => r2(y + b * s), k = -M.kowadelko, o = M.otwarcie, u = o + M.ucho, g = M.glebokosc, e = X_ZERO + v, rw = M.wrzeciono / 2, rt = M.tuleja / 2, rb = M.beben / 2, sr = o / 2 - 1;
  const kablak = `M${X(k)} ${Y(-5)}H${X(k - 5)}C${X(k - 8)} ${Y(-5)} ${X(k - 8.5)} ${Y(-1)} ${X(k - 8.6)} ${Y(4)}C${X(k - 9)} ${Y(24)} ${X(sr - 14)} ${Y(g + M.kablak)} ${X(sr + 2)} ${Y(g + M.kablak)}C${X(sr + 20)} ${Y(g + M.kablak)} ${X(u)} ${Y(26)} ${X(u)} ${Y(rt + 0.5)}V${Y(-rt - 0.5)}H${X(o)}V${Y(rt - 1)}C${X(o)} ${Y(19)} ${X(sr + 9)} ${Y(g)} ${X(sr)} ${Y(g)}C${X(sr - 10)} ${Y(g)} ${X(k)} ${Y(19)} ${X(k)} ${Y(5)}Z`;
  return (
    <g className="prz">
      <path d={`M${X(v)} ${Y(-rw)}H${X(o + 1)}V${Y(rw)}H${X(v)}Z`} className="prz-suwak" />
      <path d={`M${X(k - 1)} ${Y(-rw)}H${X(0)}V${Y(rw)}H${X(k - 1)}Z`} className="prz-suwak" />
      <path d={kablak} className="prz-staly" />
      <path d={`M${X(sr - 12)} ${Y(g + 1.2)}C${X(sr - 7)} ${Y(g + 3)} ${X(sr + 7)} ${Y(g + 3)} ${X(sr + 13)} ${Y(g + 0.6)}L${X(sr + 17)} ${Y(g + 4.6)}C${X(sr + 9)} ${Y(g + 9)} ${X(sr - 6)} ${Y(g + 9.4)} ${X(sr - 15)} ${Y(g + 5.4)}Z`} className="prz-ciemny" />
      <path d={`M${X(-0.9)} ${Y(-rw)}H${X(0)}V${Y(rw)}H${X(-0.9)}ZM${X(v)} ${Y(-rw)}H${X(v + 0.9)}V${Y(rw)}H${X(v)}Z`} className="prz-weglik" />
      <circle cx={X(o + M.ucho / 2)} cy={Y(-rt - 1)} r={r2(2.4 * s)} className="prz-ciemny" /><line x1={X(o + M.ucho / 2)} y1={Y(-rt - 1)} x2={X(o + M.ucho / 2 + 6.5)} y2={Y(-rt - 3.6)} className="prz-dzwig" />
      <rect x={X(u)} y={Y(-rt)} width={r2((e - u + 2) * s)} height={r2(2 * rt * s)} className={on === "tuleja" ? "prz-suwak prz-on" : "prz-suwak"} />
      {kreski && <><line x1={X(X_ZERO - 1)} x2={X(e)} y1={Y(0)} y2={Y(0)} className="prz-kr" />{zakres(0, v).map((m) => <line key={m} x1={X(X_ZERO + m)} x2={X(X_ZERO + m)} y1={Y(0)} y2={Y(m % 5 === 0 ? -3.4 : -2.2)} className="prz-kr" />)}</>}
      <path d={`M${X(e)} ${Y(-rt - 0.3)}L${X(e + M.faza)} ${Y(-rb)}H${X(e + M.dlBebna)}V${Y(rb)}H${X(e + M.faza)}L${X(e)} ${Y(rt + 0.3)}Z`} className={on === "beben" ? "prz-staly prz-on" : "prz-staly"} />
      {kreski && zakres(-22, 22).map((i) => { const a = (i - (obrotBebna(v) % 1)) * 7.2 * (Math.PI / 180), q = Math.sin(a); return Math.abs(a) > 1.5 || (i + 50 + Math.floor(obrotBebna(v))) % 5 !== 0 ? null : <line key={i} x1={X(e)} x2={X(e + 4)} y1={Y(-(rt + 0.3) * q)} y2={Y(-(rb - 0.4) * q)} className="prz-kr" />; })}
      <line x1={X(e + M.faza)} x2={X(e + M.faza)} y1={Y(-rb)} y2={Y(rb)} className="prz-ryf" />
      <Ryfle x1={X(e + 21)} x2={X(e + M.dlBebna - 3)} y={y} r={rb} n={11} s={s} />
      <path d={`M${X(e + M.dlBebna)} ${Y(-3.4)}h${r2(2.4 * s)}V${Y(-M.sprzeglo / 2)}H${X(e + M.dlBebna + M.dlSprzegla)}V${Y(M.sprzeglo / 2)}H${X(e + M.dlBebna + 2.4)}V${Y(3.4)}H${X(e + M.dlBebna)}Z`} className={on === "sprzeglo" ? "prz-suwak prz-on" : "prz-suwak"} />
      <Ryfle x1={X(e + M.dlBebna + 4)} x2={X(e + M.dlBebna + M.dlSprzegla - 1.5)} y={y} r={M.sprzeglo / 2} n={8} s={s} />
    </g>
  );
}

/**
  Podziałka tulei i bębna w powiększeniu, w rzucie walca: `xe` to krawędź bębna, `y` oś, okno od `x` do `x + w`.
  `zgodna`: kreska noniusza wyróżniona razem z kreską bębna; bez noniusza wyróżnia się kreska bębna przy linii wskaźnikowej. `okno`: [góra, wysokość] zamiast całego bębna.
*/
export function SkalaMik({ id, x, w, xe, y, s, v, dz, wyroznij, zgodna, okno }: { id: string; x: number; w: number; xe: number; y: number; s: number; v: number; dz: DzialkaM; wyroznij?: boolean; zgodna?: number | null; okno?: [number, number] }) {
  const X = (a: number) => r2(xe + a * s), Y = (b: number) => r2(y + b * s), rt = M.tuleja / 2, r0 = rt + 0.3, rb = M.beben / 2, rad = (d: number) => (d * 7.2 * Math.PI) / 180;
  const h = rb + 1, non = dz === 0.001, ob = obrotBebna(v), [oy, oh] = okno ?? [r2(y - h * s), r2(2 * h * s)];
  const poziom = (d: number, r: number) => Y(-r * Math.sin(rad(d)));
  const naBebnie = zgodna == null ? null : (Math.round(ob + zgodna * 0.9) + 50) % 50;
  return (
    <g className="prz">
      <defs><clipPath id={`${id}-k`}><rect x={x} y={oy} width={w} height={oh} rx={2} /></clipPath></defs>
      <g clipPath={`url(#${id}-k)`}>
        <rect x={x} y={r2(y - rt * s)} width={r2(xe - x + 4)} height={r2(2 * rt * s)} className="prz-suwak" />
        {zakres(Math.max(0, v - (xe - x) / s), v).map((m) => <g key={m}>
          <line x1={X(m - v)} x2={X(m - v)} y1={y} y2={non ? Y(m % 5 === 0 ? 3.6 : 2.6) : Y(m % 5 === 0 ? -3.4 : -2.4)} className="prz-kr" />
          {m % 5 === 0 && (v - m > 0.9 || non) && <T x={X(m - v)} y={non ? Y(3.6) + 12 : Y(-3.4) - 4} anchor="middle" cls="t-tick">{m}</T>}</g>)}
        {zakres(Math.max(0, v - (xe - x) / s - 0.5), v - 0.5).map((m) => <line key={m} x1={X(m + 0.5 - v)} x2={X(m + 0.5 - v)} y1={y} y2={Y(non ? 1.3 : 2.4)} className="prz-kr" />)}
        <line x1={X(Math.max(-v - 1.5, (x - xe) / s))} x2={X(0)} y1={y} y2={y} className="prz-kr prz-gl" />
        {non && Array.from({ length: 11 }, (_, k) => <g key={k}><line x1={X(-7)} x2={X(0)} y1={poziom(kreskaTulei(k), rt)} y2={poziom(kreskaTulei(k), rt)} className={k === zgodna ? "prz-kr is-on" : "prz-kr"} />
          {k > 0 && k % 5 === 0 && <T x={X(-7) - 4} y={poziom(kreskaTulei(k), rt) + 4} anchor="end" cls="t-tick">{k === 10 ? 0 : k}</T>}</g>)}
        <path d={`M${X(0)} ${Y(-r0)}L${X(M.faza)} ${Y(-rb)}H${x + w + 4}V${Y(rb)}H${X(M.faza)}L${X(0)} ${Y(r0)}Z`} className="prz-staly" />
        {Array.from({ length: 50 }, (_, m) => {
          const a = katKreski(m, v); if (Math.abs(a) > 11.6) return null;
          const dl = m % 5 === 0 ? 4.4 : 3, on = non ? m === naBebnie : wyroznij && Math.abs(a) < 0.5;
          return <g key={m}><line x1={X(0)} x2={X(dl)} y1={poziom(a, r0)} y2={poziom(a, r0 + ((rb - r0) * dl) / M.faza)} className={on ? "prz-kr is-on" : "prz-kr"} />
            {m % 5 === 0 && Math.abs(a) < 9.4 && poziom(a, rb) > oy + 7 && poziom(a, rb) < oy + oh - 7 && <T x={X(M.faza) + 5} y={r2(poziom(a, rb) + 4)} cls="t-tick">{m}</T>}</g>;
        })}
      </g>
      <rect x={x} y={oy} width={w} height={oh} rx={2} className="prz-ramka" />
    </g>
  );
}

/** Noniusz tulei i podziałka bębna rozwinięte na płasko: `u` jednostek na działkę bębna, `y` to linia wskaźnikowa, `xe` krawędź bębna. */
export function LupaMik({ id, x, w, xe, y, u, v, zgodna }: { id: string; x: number; w: number; xe: number; y: number; u: number; v: number; zgodna?: number | null }) {
  const ob = obrotBebna(v), g = r2(y - 9 * u - 16), h = r2(9 * u + 32), Y = (d: number) => r2(y - d * u);
  const naBebnie = zgodna == null ? null : Math.round(ob + zgodna * 0.9);
  return (
    <g className="prz prz-lupa">
      <defs><clipPath id={`${id}-k`}><rect x={x} y={g} width={w} height={h} rx={8} /></clipPath></defs>
      <g clipPath={`url(#${id}-k)`}>
        <rect x={x} y={g} width={xe - x} height={h} className="prz-suwak prz-bez" /><rect x={xe} y={g} width={x + w - xe} height={h} className="prz-staly prz-bez" />
        <line x1={xe} x2={xe} y1={g} y2={g + h} className="prz-podz" />
        {Array.from({ length: 11 }, (_, k) => <g key={k}><line x1={xe - 30} x2={xe} y1={Y(kreskaTulei(k))} y2={Y(kreskaTulei(k))} className={k === zgodna ? "prz-kr is-on" : k ? "prz-kr" : "prz-kr prz-gl"} />
          {k % 2 === 0 && <T x={xe - 36} y={Y(kreskaTulei(k)) + 4} anchor="end" cls="t-tick">{k === 10 ? 0 : k}</T>}</g>)}
        {zakres(ob - 1, ob + 10).map((m) => <g key={m}><line x1={xe} x2={xe + (m % 5 === 0 ? 30 : 22)} y1={Y(m - ob)} y2={Y(m - ob)} className={m === naBebnie ? "prz-kr is-on" : "prz-kr"} />
          {m % 5 === 0 && Y(m - ob) > g + 7 && Y(m - ob) < g + h - 7 && <T x={xe + 35} y={Y(m - ob) + 4} cls="t-tick">{(m + 50) % 50}</T>}</g>)}
      </g>
      <rect x={x} y={g} width={w} height={h} rx={8} className="prz-ramka is-lupa" />
    </g>
  );
}
