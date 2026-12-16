"use client";
/*
  Tolerancje kierunku i położenia w 3D (2026-12-16): równoległość, prostopadłość, nachylenie, pozycja, współosiowość, symetria.
  Układ jak w Tolerancja3D (kształt): zapis na rysunku, model do obracania, suwaki, „Mierz” z wykresem. Dochodzi baza
  i porównanie trzech odchyłek tego samego elementu: kształt ≤ kierunek ≤ położenie. Rachunki: logika-relacje.ts.
*/
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { GdtView } from "@/components/rys/symbols";
import type { GdtSym } from "@/lib/rys/model";
import { gdtLayout } from "@/lib/rys/symbols";
import { Przyciski, Suwak } from "@/components/technologia/interaktywne-obliczenia";
import { ramka } from "@/components/technologia/interaktywne-pomiar";
import { zgodna } from "./logika";
import { GRUPA, ocena, odch, odchylka, srodekPola, type Blad, type ElementR, type RodzajR } from "./logika-relacje";
import type { EtykietaR, ScenaRel } from "./scena-relacje";

const mm = (v: number, d = 3) => (Math.round(v) / 1000 || 0).toFixed(d).replace("-", "−").replace(".", ",");
const um = (v: number) => `${mm(v, Math.round(v) % 10 ? 3 : 2)} mm`;
interface Opis { sym: GdtSym; n: string; dat: string; el: [ElementR, string][]; b: Blad; pole: (t: string, el: ElementR) => ReactNode }
const OPIS: Record<RodzajR, Opis> = {
  rownoleglosc: { sym: "par", n: "Równoległość", dat: "A", el: [["plaszczyzna", "Powierzchnia"], ["os", "Oś otworu"]], b: { e: 10, p: 30, q: 0, qy: 0 },
    pole: (t, el) => el === "os" ? <>Pole to walec ⌀{t} równoległy do osi A. Wolno go przesuwać, nie wolno pochylać.</> : <>Pole to dwie płaszczyzny odległe o {t} i równoległe do A. Wolno je przesuwać, nie wolno pochylać.</> },
  prostopadlosc: { sym: "perp", n: "Prostopadłość", dat: "A", el: [["plaszczyzna", "Powierzchnia"], ["os", "Oś czopa"]], b: { e: 10, p: 30, q: 0, qy: 0 },
    pole: (t, el) => el === "os" ? <>Pole to walec ⌀{t} prostopadły do podstawy A.</> : <>Pole to dwie płaszczyzny odległe o {t} i prostopadłe do A.</> },
  nachylenie: { sym: "ang", n: "Nachylenie", dat: "A", el: [["plaszczyzna", "Powierzchnia"]], b: { e: 10, p: 30, q: 0, qy: 0 },
    pole: (t) => <>Pole to dwie płaszczyzny odległe o {t}, pochylone do A dokładnie o kąt z ramki, tu 30°.</> },
  pozycja: { sym: "pos", n: "Pozycja", dat: "A|B|C", el: [["os", "Oś otworu"]], b: { e: 0, p: 10, q: 10, qy: 5 },
    pole: (t) => <>Pole to walec ⌀{t}. Stoi w punkcie z wymiarów w ramkach, liczonym od B i C, i jest prostopadły do A.</> },
  wspolosiowosc: { sym: "coax", n: "Współosiowość", dat: "A", el: [["os", "Oś czopa"]], b: { e: 0, p: 10, q: 10, qy: 0 },
    pole: (t) => <>Pole to walec ⌀{t}, którego osią jest oś A. Oś mniejszego czopa ma się w nim zmieścić.</> },
  symetria: { sym: "sym", n: "Symetria", dat: "A", el: [["srodek", "Płaszczyzna środkowa"]], b: { e: 0, p: 10, q: 10, qy: 0 },
    pole: (t) => <>Pole to dwie płaszczyzny odległe o {t}, po połowie z każdej strony płaszczyzny A. Ma się w nim zmieścić płaszczyzna środkowa rowka.</> },
};

/** Zapis na rysunku: widok części, ramka na elemencie tolerowanym, znak bazy. */
function Zapis({ r, t, el }: { r: RodzajR; t: string; el: ElementR }) {
  const O = OPIS[r], os = el === "os", it = ramka(0, 0, O.sym, t, O.dat, { dia: os, size: 12 }), w = gdtLayout(it).w, x = 350 - w;
  const gr = (px: number, py: number, k: "g" | "d" | "l" | "p") => <path d={{ g: `M${px} ${py}l-3 9h6z`, d: `M${px} ${py}l-3-9h6z`, l: `M${px} ${py}l9-3v6z`, p: `M${px} ${py}l-9-3v6z` }[k]} className="t3d-g" />;
  // znak bazy: trójkąt na linii, litera w kwadracie; k — kierunek od elementu
  const bz = (px: number, py: number, lit: string, k: "d" | "l") => k === "d"
    ? <g><path d={`M${px - 5} ${py}h10l-5 8z`} className="t3d-g" /><path d={`M${px} ${py + 8}v5`} className="t3d-w" /><rect x={px - 8} y={py + 13} width={16} height={15} className="t3d-ram-b" /><text x={px} y={py + 24.5} textAnchor="middle">{lit}</text></g>
    : <g><path d={`M${px} ${py - 5}v10l-8-5z`} className="t3d-g" /><path d={`M${px - 8} ${py}h-4`} className="t3d-w" /><rect x={px - 28} y={py - 7.5} width={16} height={15} className="t3d-ram-b" /><text x={px - 20} y={py + 4} textAnchor="middle">{lit}</text></g>;
  const ted = (px: number, py: number, s: string) => <g><rect x={px - 13} y={py - 8} width={26} height={15} className="t3d-ram-b" /><text x={px} y={py + 3.8} textAnchor="middle">{s}</text></g>;
  const C = (d: string) => <path d={d} className="rz-wid t3d-cz" />, W = (d: string) => <path d={d} className="t3d-w" />, A = (d: string) => <path d={d} className="rz-os" />, H = (d: string) => <path d={d} className="rz-nie" />;
  const rys = {
    rownoleglosc: os
      ? <>{C("M40 26H180V106H40Z")}{H("M40 38H180M40 54H180M40 78H180M40 94H180")}{A("M30 46H190M30 86H190")}{W(`M182 38H206M182 54H206M200 38V54M200 38V20H${x}`)}{gr(200, 38, "g")}{gr(200, 54, "d")}{W("M182 78H206M182 94H206M200 78V94")}{gr(200, 78, "g")}{gr(200, 94, "d")}{bz(200, 94, "A", "d")}</>
      : <>{C("M34 46H184V86H34Z")}{W(`M${x} 20H110V46`)}{gr(110, 46, "d")}{bz(60, 86, "A", "d")}</>,
    prostopadlosc: os
      ? <>{C("M40 66H170V88H40Z")}{C("M88 24H122V66H88Z")}{A("M105 14V98")}{W(`M88 22V8M122 22V8M88 12H122M122 12H${x - 10}V20H${x}`)}{gr(88, 12, "l")}{gr(122, 12, "p")}{bz(60, 88, "A", "d")}</>
      : <>{C("M40 66H170V88H40Z")}{C("M70 18H104V66H70Z")}{W(`M${x} 20H${x - 12}V42H104`)}{gr(104, 42, "l")}{bz(60, 88, "A", "d")}</>,
    nachylenie: <>{C("M36 88V82L166 24V88Z")}{W(`M${x} 20H120V45`)}{gr(120, 45, "d")}{W("M36 88H20M36 82L22 88")}{ted(66, 54, "30°")}{bz(140, 88, "A", "d")}</>,
    pozycja: <>{C("M52 20H168V90H52Z")}<circle cx="98" cy="58" r="13" className="rz-wid" />{A("M78 58H118M98 38V78")}{W(`M98 72V106M52 92V106M52 102H98`)}{gr(52, 102, "l")}{gr(98, 102, "p")}{ted(75, 102, "46")}{W(`M112 58H192M168 90H192M188 58V90`)}{gr(188, 58, "g")}{gr(188, 90, "d")}{ted(188, 74, "34")}{W(`M107 48L134 14H${x - 8}V20H${x}`)}{gr(107, 48, "g")}{bz(150, 90, "B", "d")}{bz(52, 40, "C", "l")}<text x="212" y="100">A: spód płytki</text></>,
    wspolosiowosc: <>{C("M30 30H110V94H30Z")}{C("M110 46H178V78H110Z")}{A("M20 62H196")}{W(`M180 46H208M180 78H208M202 46V78M202 46V20H${x}`)}{gr(202, 46, "g")}{gr(202, 78, "d")}<text x="210" y="66">⌀32</text>{W("M28 30H8M28 94H8M14 30V94")}{gr(14, 30, "g")}{gr(14, 94, "d")}{bz(14, 94, "A", "d")}</>,
    symetria: <>{C("M36 34H82V66H110V34H156V88H36Z")}{A("M96 24V98")}{W(`M82 32V14M110 32V14M82 18H110M110 18H${x - 8}V20H${x}`)}{gr(82, 18, "l")}{gr(110, 18, "p")}{W("M36 90V104M156 90V104M36 100H156")}{gr(36, 100, "l")}{gr(156, 100, "p")}{bz(36, 100, "A", "l")}</>,
  }[r];
  return (
    <div className="fig t3d-ram"><svg viewBox="0 0 360 130" className="t3d-zapis" role="img" aria-label={`Zapis na rysunku: ramka ze znakiem ${O.n.toLowerCase()}, wartość ${os ? "średnica " : ""}${t} mm, ${O.dat.includes("|") ? `bazy ${O.dat.split("|").join(", ")}` : `baza ${O.dat}`}.`}>
      {rys}<GdtView it={{ ...it, x, y: 20 }} />
    </svg></div>
  );
}

/** Wykres odchylenia wzdłuż elementu. Przy pozycji: odległość osi od położenia teoretycznego (pole od zera w górę). */
function Wykres({ r, b, t, s }: { r: RodzajR; b: Blad; t: number; s: number | null }) {
  const od0 = r === "pozycja", N = 160, m = srodekPola(r, b), Y = (v: number) => Math.round((od0 ? 84 - v * 0.8 : 46 - v * 0.48) * 10) / 10, X = (q: number) => 10 + 340 * q;
  const v = Array.from({ length: N + 1 }, (_, i) => { const d = odch(b, (2 * i) / N - 1); return od0 ? Math.hypot(d, b.qy) : d - m; }), k = Math.max(1, Math.round((s ?? 1) * N));
  const lim = (y: number) => Math.min(88, Math.max(2, y)), zle = v.slice(0, k + 1).some((y) => Math.abs(y) > t / 2 + 1e-6), g = Y(t / 2), d0 = od0 ? Y(0) : Y(-t / 2);
  return (
    <svg viewBox="0 0 360 92" className="t3d-wyk" role="img" aria-label={`Wykres odchylenia wzdłuż elementu; odchyłka ${um(odchylka(r, b))}, tolerancja ${um(t)}.`}>
      <rect x="10" y={g} width="340" height={d0 - g} className="t3d-pas" /><path d={`M10 ${g}H350M10 ${d0}H350`} className="t3d-gr" />
      <path d={v.slice(0, k + 1).map((y, i) => `${i ? "L" : "M"}${X(i / N).toFixed(1)} ${lim(Y(y)).toFixed(1)}`).join("")} className={zle ? "t3d-lin is-zle" : "t3d-lin"} /><circle cx={X(k / N)} cy={lim(Y(v[k]))} r="4" className="t3d-pkt" />
    </svg>
  );
}

export default function Relacja3D({ rodzaj: r }: { rodzaj: RodzajR }) {
  const O = OPIS[r], id = useId(), box = useRef<HTMLDivElement>(null), scena = useRef<ScenaRel | null>(null), et = useRef<HTMLDivElement>(null);
  const [stan, setStan] = useState<"czeka" | "laduje" | "gotowa" | "brak">("czeka");
  const [b, setB] = useState<Blad>(O.b), [t, setT] = useState(50), [el, setEl] = useState<ElementR>(O.el[0][0]);
  const [s, setS] = useState<number | null>(null), [mierzy, setMierzy] = useState(false);
  const opis = useRef("");
  useEffect(() => { opis.current = `${el === "os" ? "⌀" : ""}${(t / 1000).toFixed(2).replace(".", ",")}`; }, [t, el]);

  useEffect(() => {
    const w = box.current; if (!w) return;
    let zywy = true;
    // etykiety ustawiane wprost w DOM po każdej klatce (bez renderu Reacta przy obracaniu)
    const ustaw = (l: EtykietaR[]) => {
      const h = et.current; if (!h) return;
      while (h.children.length < l.length) h.appendChild(document.createElement("span"));
      [...h.children].forEach((n, i) => { const e = l[i], x = n as HTMLElement; x.hidden = !e; if (!e) return; x.className = `t3d-e-${e.k}`; x.textContent = e.k === "t" ? opis.current : e.t; const p = Math.max(16, x.offsetWidth / 2 + 4); x.style.left = `${Math.min(w.clientWidth - p, Math.max(p, e.x))}px`; x.style.top = `${Math.min(w.clientHeight - 14, Math.max(14, e.y - (e.k === "t" ? 14 : 0)))}px`; });
    };
    const io = new IntersectionObserver(([x]) => {
      if (!x?.isIntersecting) return;
      io.disconnect(); setStan("laduje");
      import("./scena-relacje").then(({ utworz }) => {
        if (!zywy) return;
        const n = utworz(w, r, () => { if (scena.current) ustaw(scena.current.etykiety()); });
        if (!n) { setStan("brak"); return; }
        scena.current = n; setStan("gotowa");
      }).catch(() => zywy && setStan("brak"));
    }, { rootMargin: "200px" });
    io.observe(w);
    const mo = new MutationObserver(() => scena.current?.motyw());
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => { zywy = false; io.disconnect(); mo.disconnect(); scena.current?.zwolnij(); scena.current = null; };
  }, [r]);
  useEffect(() => { if (stan === "gotowa") scena.current?.ustaw({ b, t, el, s }); }, [stan, b, t, el, s]);
  useEffect(() => {
    if (!mierzy) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { const k = requestAnimationFrame(() => { setS(null); setMierzy(false); }); return () => cancelAnimationFrame(k); }
    let t0 = 0, raf = 0;
    const k = (x: number) => { t0 ||= x; const u = Math.min(1, (x - t0) / 5000); setS(u); if (u < 1) raf = requestAnimationFrame(k); else { setS(null); setMierzy(false); } };
    raf = requestAnimationFrame(k);
    return () => cancelAnimationFrame(raf);
  }, [mierzy]);

  const w = ocena(b), d = odchylka(r, b), ok = zgodna(Math.round(d), t), pol = GRUPA[r] === "polozenie", zm = (k: keyof Blad) => (v: number) => setB({ ...b, [k]: v });
  const suwak = (k: keyof Blad, n: string, min: number, max: number) => <Suwak id={`${id}${k}`} sym={n} min={min} max={max} step={5} v={b[k]} set={zm(k)} txt={um(b[k])} />;
  return (
    <figure className="n3d t3d" aria-label={`Model 3D pola tolerancji: ${O.n.toLowerCase()}`}>
      <Zapis r={r} t={(t / 1000).toFixed(2).replace(".", ",")} el={el} />
      {O.el.length > 1 && <Przyciski label="Element tolerowany" v={el} set={(x) => setEl(x as ElementR)} items={O.el} />}
      <div className="n3d-view" ref={box}>
        <div className="t3d-ety" ref={et} aria-hidden />
        {stan !== "gotowa" && <p className="n3d-msg">{stan === "brak" ? "Ta przeglądarka nie wyświetla grafiki 3D (WebGL). Suwaki i wykres działają bez niej." : "Model 3D ładuje się po przewinięciu do niego."}</p>}
      </div>
      <div className="ws-rows ws-slowa">
        {suwak("q", "Przesunięcie", -60, 60)}
        {r === "pozycja" && suwak("qy", "Przesun. Y", -60, 60)}
        {suwak("p", "Pochylenie", -80, 80)}
        {suwak("e", "Falistość", 0, 60)}
        <Suwak id={`${id}t`} sym="Tolerancja" min={20} max={100} step={10} v={t} set={setT} txt={um(t)} />
      </div>
      <Wykres r={r} b={b} t={t} s={s} />
      <div className="n3d-grp">
        <button type="button" className="pill-f" aria-pressed={mierzy} onClick={() => { setMierzy(!mierzy); if (mierzy) setS(null); }}>{mierzy ? "Zatrzymaj pomiar" : "Mierz"}</button>
        <button type="button" className="pill-f" onClick={() => { setB(O.b); setT(50); scena.current?.reset(); }}>Od nowa</button>
      </div>
      <p className="b3d-opis" aria-live="polite">{ok ? <b>Zgodna.</b> : <b className="t-bad">Niezgodna.</b>} {O.n} {el === "os" ? "⌀" : ""}{um(d)} przy tolerancji {el === "os" ? "⌀" : ""}{um(t)}. {O.pole(um(t), el)}</p>
      <dl className="t3d-trzy">
        <div><dt>Kształt</dt><dd>{um(w.ksztalt)}</dd></div>
        <div className={pol ? undefined : "is-on"}><dt>Kierunek</dt><dd>{um(w.kierunek)}</dd></div>
        {pol && <div className="is-on"><dt>Położenie</dt><dd>{um(w.polozenie)}</dd></div>}
      </dl>
      <p className="n3d-help">Przeciągnij model w bok, żeby go obrócić. Błąd i pole są powiększone 200 razy względem części, wartości przyjęte do rachunku.</p>
    </figure>
  );
}
