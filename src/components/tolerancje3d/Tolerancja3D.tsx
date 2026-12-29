"use client";
/*
  Pole tolerancji w 3D (2026-12-16): jeden komponent na wszystkie tolerancje działu. Zapis na rysunku (ramka), model do
  obracania z przezroczystym polem, suwaki odchyłki i tolerancji, „Odtwórz”: kulka idzie po elemencie, a wykres pod modelem
  pokazuje odchylenie w każdym punkcie. Błąd i pole rysowane w tym samym powiększeniu. three.js po wejściu w widok.
*/
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { GdtView } from "@/components/rys/symbols";
import type { GdtSym } from "@/lib/rys/model";
import { gdtLayout } from "@/lib/rys/symbols";
import PasekRysunku from "@/components/PasekRysunku";
import { Odtworz, Przyciski, Przywroc, Suwak, WidokPoczatkowy } from "@/components/sterowanie";
import { ramka } from "@/components/technologia/interaktywne-pomiar";
import { droga, ksztalt, zakresyPrzejazdow, zBoku, KSZTALTY, zgodna, type Element, type Rodzaj } from "./logika";
import type { ScenaT } from "./scena-tolerancje";
import WykresBok from "./WykresBok";
import { zOpisami } from "@/lib/opisy";

const um = (v: number) => `${(v / 1000).toFixed(v % 10 ? 3 : 2).replace(".", ",")} mm`;
interface Opis { sym: GdtSym; n: string; ksz: string; pole: (t: string, el: Element) => ReactNode }
const OPIS: Record<Rodzaj, Opis> = {
  prostoliniowosc: { sym: "str", n: "Prostoliniowość", ksz: "luk", pole: (t, el) => el === "os" ? <>Pole osi to walec o średnicy {t}. Cała oś ma się w nim zmieścić.</> : <>Pole tworzącej to pas między dwiema równoległymi prostymi odległymi o {t}.</> },
  plaskosc: { sym: "flat", n: "Płaskość", ksz: "wypukla", pole: (t) => <>Pole to przestrzeń między dwiema równoległymi płaszczyznami odległymi o {t}.</> },
  okraglosc: { sym: "circ", n: "Okrągłość", ksz: "trojkat", pole: (t) => <>Pole w jednym przekroju to pierścień między dwoma współśrodkowymi okręgami. Ich promienie różnią się o {t}.</> },
  walcowosc: { sym: "cyl", n: "Walcowość", ksz: "barylka", pole: (t) => <>Pole to przestrzeń między dwoma współosiowymi walcami. Ich promienie różnią się o {t}.</> },
};

/** Zapis na rysunku: widok elementu ze strzałką i ramką. */
function Zapis({ r, t, el }: { r: Rodzaj; t: string; el: Element }) {
  const os = r === "prostoliniowosc" && el === "os", it = ramka(0, 0, OPIS[r].sym, t, "", { dia: os, size: 13 }), w = gdtLayout(it).w, x = 344 - w, plyta = r === "plaskosc";
  return (
    <div className="fig t3d-ram"><svg viewBox="0 0 360 92" className="t3d-zapis" role="img" aria-label={`Zapis na rysunku: ramka ze znakiem ${OPIS[r].n.toLowerCase()} i wartością ${os ? "średnica " : ""}${t} mm.`}>
      {plyta ? <path d="M24 34H196V74H24Z" className="rz-wid t3d-cz" /> : <><path d="M24 30H196V74H24Z" className="rz-wid t3d-cz" /><path d="M14 52H206" className="rz-os" /></>}
      {os ? <><path d="M208 30H232M208 74H232M226 30V74" className="t3d-w" /><path d="M226 30l-3 9h6zM226 74l-3-9h6z" className="t3d-g" /><path d={`M226 30V20H${x}`} className="t3d-w" /><text x="236" y="58">⌀60</text></>
        : <><path d={`M${x} 20H120V${plyta ? 34 : 30}`} className="t3d-w" /><path d={`M120 ${plyta ? 34 : 30}l-3-9h6z`} className="t3d-g" /></>}
      <GdtView it={{ ...it, x, y: 20 }} />
    </svg></div>
  );
}

/** Wykres odchylenia wzdłuż drogi końcówki; pas = pole tolerancji. Płaskość ma przejazdy nałożone na siebie (WykresBok). */
function Wykres({ r, ksz, e, t, prz, s }: { r: Rodzaj; ksz: string; e: number; t: number; prz: number; s: number | null }) {
  const f = ksztalt(r, ksz).f, N = 320, Y = (v: number) => Math.round((45 - v * 0.62) * 10) / 10, X = (q: number) => 10 + 340 * q;
  const v = Array.from({ length: N + 1 }, (_, i) => f(...droga(r, i / N, prz)) * e), q = s ?? 1;
  const opis = r === "okraglosc" ? ["0°", "360°"] : r === "walcowosc" ? ["początek wałka", "koniec, 5 obrotów"] : null;
  const P = v.map((y, i) => [X(i / N), Y(y)] as const), do_ = Math.max(1, Math.round(q * N));
  const d = P.slice(0, do_ + 1).map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(""), zle = v.slice(0, do_ + 1).some((y) => Math.abs(y) > t / 2 + 1e-6);
  return (
    <svg viewBox={`0 0 360 ${opis ? 106 : 90}`} className="t3d-wyk" role="img" aria-label={`Wykres odchylenia wzdłuż drogi pomiaru; rozstęp ${um(e)}, szerokość pola ${um(t)}.`}>
      <rect x="10" y={Y(t / 2)} width="340" height={t * 0.62} className="t3d-pas" /><path d={`M10 ${Y(t / 2)}H350M10 ${Y(-t / 2)}H350`} className="t3d-gr" />
      <path d={d} className={zle ? "t3d-lin is-zle" : "t3d-lin"} /><circle cx={P[do_][0]} cy={P[do_][1]} r="4" className="t3d-pkt" />
      {opis && <><text x="10" y="102">{opis[0]}</text><text x="350" y="102" textAnchor="end">{opis[1]}</text></>}
    </svg>
  );
}

function Tolerancja3D({ rodzaj: r }: { rodzaj: Rodzaj }) {
  const O = OPIS[r], id = useId(), box = useRef<HTMLDivElement>(null), et = useRef<HTMLSpanElement>(null), scena = useRef<ScenaT | null>(null);
  const [stan, setStan] = useState<"czeka" | "laduje" | "gotowa" | "brak">("czeka");
  const [ksz, setKsz] = useState(O.ksz), [e, setE] = useState(40), [t, setT] = useState(50), [el, setEl] = useState<Element>("tworzaca");
  const [prz, setPrz] = useState(0.3), [pochyl, setPochyl] = useState(0), [s, setS] = useState<number | null>(null), [mierzy, setMierzy] = useState(false);

  useEffect(() => {
    const b = box.current; if (!b) return;
    let zywy = true;
    const io = new IntersectionObserver(([x]) => {
      if (!x?.isIntersecting) return;
      io.disconnect(); setStan("laduje");
      import("./scena-tolerancje").then(({ utworz }) => {
        if (!zywy) return;
        const n = utworz(b, r, () => { const p = scena.current?.etykieta(); if (p && et.current) { et.current.style.left = `${Math.min(b.clientWidth - 46, Math.max(46, p.x))}px`; et.current.style.top = `${Math.max(14, p.y - 16)}px`; } });
        if (!n) { setStan("brak"); return; }
        scena.current = n; setStan("gotowa");
      }).catch(() => zywy && setStan("brak"));
    }, { rootMargin: "200px" });
    io.observe(b);
    const mo = new MutationObserver(() => scena.current?.motyw());
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => { zywy = false; io.disconnect(); mo.disconnect(); scena.current?.zwolnij(); scena.current = null; };
  }, [r]);
  useEffect(() => { if (stan === "gotowa") scena.current?.ustaw({ ksz, e, t, el, przekroj: prz, pochyl, s }); }, [stan, ksz, e, t, el, prz, pochyl, s]);
  // „Odtwórz”: jeden przejazd kulki; przy ograniczonym ruchu od razu cały wykres
  useEffect(() => {
    if (!mierzy) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { const k = requestAnimationFrame(() => { setS(null); setMierzy(false); }); return () => cancelAnimationFrame(k); }
    const ms = r === "plaskosc" || r === "walcowosc" ? 9000 : 5000; let t0 = 0, raf = 0;
    const k = (x: number) => { t0 ||= x; const u = Math.min(1, (x - t0) / ms); setS(u); if (u < 1) raf = requestAnimationFrame(k); else { setS(null); setMierzy(false); } };
    raf = requestAnimationFrame(k);
    return () => cancelAnimationFrame(raf);
  }, [mierzy, r]);

  const ok = zgodna(e, t), tt = um(t);
  return (
    <figure className="n3d t3d" aria-label={`Model 3D pola tolerancji: ${O.n.toLowerCase()}`}>
      <PasekRysunku title={`${O.n}: pole tolerancji w 3D`} skala={false} />
      <Zapis r={r} t={(t / 1000).toFixed(2).replace(".", ",")} el={el} />
      <div className="n3d-view" ref={box}>
        {stan === "gotowa" ? <span className="t3d-et" ref={et}>{r === "prostoliniowosc" && el === "os" ? "⌀" : ""}{(t / 1000).toFixed(2).replace(".", ",")}</span>
          : stan === "brak" ? <div className="n3d-msg n3d-brak">{r === "plaskosc" && <svg viewBox="0 0 300 110" role="img" aria-label="Przekrój: powierzchnia mieści się między dwiema równoległymi płaszczyznami">
              <path d="M20 62C70 34 110 60 150 46S240 30 280 56V100H20Z" className="p-fill" /><path d="M20 62C70 34 110 60 150 46S240 30 280 56" className="p-acc thick" fill="none" /><path d="M10 32H290M10 68H290" className="p-cons" /><text x={150} y={22} textAnchor="middle">pole tolerancji t</text></svg>}<span>Ta przeglądarka nie wyświetla grafiki 3D (WebGL). Wykres pod spodem działa bez niej.</span></div>
          : <p className="n3d-msg">Model 3D ładuje się po przewinięciu do niego.</p>}
      </div>
      <div className="ster">
        {r === "prostoliniowosc" && <Przyciski label="Element" v={el} set={(x) => setEl(x as Element)} items={[["tworzaca", "Tworząca"], ["os", "Oś wałka"]]} />}
        <Przyciski label="Kształt błędu" v={ksz} set={setKsz} items={KSZTALTY[r].map((k) => [k.id, k.n])} />
      </div>
      <div className="ws-rows">
        <Suwak id={`${id}e`} n="Odchyłka" min={0} max={100} step={5} v={e} set={setE} txt={um(e)} />
        <Suwak id={`${id}t`} n="Tolerancja" sym="t" min={20} max={100} step={10} v={t} set={setT} txt={um(t)} />
        {r === "okraglosc" && <Suwak id={`${id}p`} n="Położenie przekroju" min={-60} max={90} step={5} v={Math.round(prz * 100)} set={(x) => setPrz(x / 100)} txt={`${Math.round((prz + 1) * 50)}%`} />}
        {r === "plaskosc" && <Suwak id={`${id}n`} n="Pochylenie części" min={-12} max={12} step={1} v={pochyl} set={setPochyl} txt={`${String(pochyl).replace("-", "−")}°`} />}
      </div>
      {r === "plaskosc" ? <WykresBok w={zBoku(zakresyPrzejazdow(), (q) => { const [a, y] = droga(r, q); return [a, ksztalt(r, ksz).f(a, y) * e]; }, s)} t={t} k={0.62} opis="widok z boku" podpis="pięć przejazdów" label={`Wskazania czujnika w pięciu przejazdach, widok z boku; rozstęp ${um(e)}, szerokość pola ${um(t)}.`} />
        : <Wykres r={r} ksz={ksz} e={e} t={t} prz={prz} s={s} />}
      <div className="ia-akcje">
        <Odtworz play={mierzy} set={(v) => { setMierzy(v); if (!v) setS(null); }} />
        <Przywroc zmienione={ksz !== O.ksz || e !== 40 || t !== 50 || prz !== 0.3 || pochyl !== 0} onClick={() => { setKsz(O.ksz); setE(40); setT(50); setPrz(0.3); setPochyl(0); }} />
        <WidokPoczatkowy disabled={stan !== "gotowa"} onClick={() => scena.current?.reset()} />
      </div>
      <p className="b3d-opis" aria-live="polite">{ok ? <b>Zgodna.</b> : <b className="t-bad">Niezgodna.</b>} Odchyłka {um(e)} przy tolerancji {tt}. {O.pole(tt, el)}</p>
      <p className="n3d-help">Przeciągnij model w bok, żeby go obrócić. Błąd i pole są powiększone 200 razy względem części, wartości przyjęte do rachunku.</p>
    </figure>
  );
}

export default zOpisami((p) => `tolerancja-3d-${p.rodzaj}`, Tolerancja3D);
