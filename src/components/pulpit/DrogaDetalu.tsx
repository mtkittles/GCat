"use client";
import Link from "next/link";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { ArrowRight, Pause, Play } from "lucide-react";
import { useWidok } from "@/components/obszary/live";
import { useRuch } from "@/lib/ui/prefs";
import { stoi } from "@/lib/ui/wyjscie";
import BrylaPlotno from "./BrylaPlotno";
import { MATERIAL, PODST, POMIAR, SKRAWANIE, STOP, TOL_POZ } from "./drogaData";
import { clamp, pl, pozycja, r3, scena, ZMIERZONE } from "./drogaSceny";
import type { HDetal } from "./heroData";

/*
  Strona główna: „Jeden detal, od rysunku do pomiaru” (2026-12-16, przebudowa w paczce 7 audytu 2026-12-27). Ta sama płytka
  przechodzi pięć etapów; każdy ma scenę jako funkcję czasu 0–1 (rysunki SVG w drogaSceny.tsx, program na tym samym modelu co pokaz u góry), dane i odnośnik. Na ekranie
  etapy grają jeden po drugim i przenikają się; wybrany etap gra raz i zostaje w stanie gotowym. Przycisk zatrzymuje ruch, a przy
  „ogranicz ruch” i wyłączonym „Ruch” etap stoi gotowy, dopóki ktoś go nie odtworzy. Style dd-* w pulpit.css.
*/
const CZAS = [6, 7, 6, 11, 9]; // s na etap
const POSTOJ = 1.8; // s w stanie gotowym przed następnym etapem

/* ---------- etapy ---------- */
interface Etap { k: string; tyt: string; h: string; opis: string; href: string; link: string; obszar: string }
const ETAPY: Etap[] = [
  { k: "rysunek", tyt: "Rysunek", h: "Rysunek i tolerancje", opis: "Płytka 90 × 60 ma stopień z kieszenią, dwoma rowkami i czterema otworami. Wymiary w ramkach prowadzą od baz do osi otworów, a ramka tolerancji mówi, ile oś może odejść.", href: "/pomiar/tolerancje-geometryczne/ramka-tolerancji-i-bazy", link: "Jak czytać ramkę tolerancji", obszar: "Pomiar i jakość" },
  { k: "narzedzie", tyt: "Narzędzie", h: "Frez i parametry do tego konturu", opis: "Wokół stopnia frez zbiera pas o szerokości 5 mm i głębokości 3 mm. Każdy ząb pracuje na ćwiartce obrotu. Wartości są przykładowe.", href: "/technologia/obliczenia", link: "Wzory i przykłady", obszar: "Technologia" },
  { k: "mocowanie", tyt: "Mocowanie", h: "Jak ustalić i zamocować przedmiot w imadle?", opis: "Płytka leży i opiera się na tych samych powierzchniach, które na rysunku są bazami A, B i C. Stopień i otwory powstają w jednym zamocowaniu, od tego samego zera.", href: "/technologia/mocowanie/imadlo-maszynowe", link: "Imadło krok po kroku", obszar: "Technologia" },
  { k: "program", tyt: "Program", h: "Program i tor narzędzia", opis: "Tor pochodzi z gotowego programu tej płytki. Ten sam kod otworzysz w symulatorze i zmienisz po swojemu.", href: "/symulator", link: "Otwórz w symulatorze", obszar: "Programowanie CNC" },
  { k: "pomiar", tyt: "Pomiar", h: "Pomiar położenia otworu", opis: "Układ pomiarowy powstaje z baz A, B i C. Sonda wyznacza środek każdego otworu w jednym przekroju, więc wynik nie mówi o przebiegu osi na całej głębokości.", href: "/pomiar", link: "Pomiar i jakość", obszar: "Pomiar i jakość" },
];

const PROGRAM = 3; // etap z modelem obróbki

export default function DrogaDetalu({ d }: { d: HDetal }) {
  const { code, simHref } = d;
  const [ref, inView] = useWidok<HTMLDivElement>();
  const [e, setE] = useState(0);
  const [t, setT] = useState<number | null>(null); // s od początku etapu; null = stan końcowy
  const ruch = useRuch();
  const [gra, setGra] = useState(true);
  const [recznie, setRecznie] = useState(false); // odtworzone przyciskiem: gra też przy wyłączonym ruchu
  const [dalej, setDalej] = useState(true); // po etapie następny, do pierwszego wyboru
  const [stara, setStara] = useState<number | null>(null); // poprzednia scena, gaśnie pod nową
  const run = inView && gra && (ruch || recznie);

  useEffect(() => {
    if (!run) return;
    let raf = 0, last = performance.now(), cur = t ?? 0;
    const step = (now: number) => {
      const dt = Math.min(0.1, (now - last) / 1000); last = now;
      if (!stoi()) cur += dt;
      if (dalej && cur >= CZAS[e] + POSTOJ) { setStara(e); setE((e + 1) % ETAPY.length); setT(0); return; }
      if (!dalej && cur >= CZAS[e]) { setT(null); setGra(false); return; }
      setT(cur);
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [run, e, dalej]); // eslint-disable-line react-hooks/exhaustive-deps

  const u = t === null ? 1 : clamp(t / CZAS[e]);
  const et = ETAPY[e];
  const wybierz = (i: number) => { setDalej(false); if (i !== e) setStara(e); setE(i); setT(ruch ? 0 : null); setGra(ruch); };
  const przelacz = () => { if (run) { setGra(false); return; } if (t === null) setT(0); setRecznie(true); setGra(true); };
  const ruchN = useMemo(() => pozycja(d.segs, clamp(u / 0.94)), [d, u]), line = e === PROGRAM ? d.segs[ruchN.i].line : 0;
  const od = Math.max(0, Math.min(code.length - 5, line - 2));
  const zm = e === 4 ? ZMIERZONE(u) : [];

  const dane: ReactNode = [
    <dl key="r" className="dd-dl"><div><dt>Podstawa</dt><dd>90 × 60 × 12</dd></div><div><dt>Stopień, naroża</dt><dd>80 × 50 × 3, R6</dd></div><div><dt>Kieszeń</dt><dd>⌀30, głęb. 2</dd></div><div><dt>Rowki</dt><dd>2× 20 × 10, głęb. 2, rozstaw 54</dd></div><div><dt>Otwory przelotowe</dt><dd>4× ⌀6</dd></div></dl>,
    <dl key="n" className="dd-dl"><div><dt>Materiał</dt><dd>{MATERIAL}</dd></div><div><dt>Frez</dt><dd>⌀{SKRAWANIE.d}, {SKRAWANIE.z} ostrza, węglik</dd></div><div><dt>Głębokość ap, szerokość ae</dt><dd>{SKRAWANIE.ap} mm, {SKRAWANIE.ae} mm</dd></div><div><dt>Prędkość vc, obroty n</dt><dd>{SKRAWANIE.vc} m/min, {SKRAWANIE.n} obr/min</dd></div><div><dt>Na ostrze fz, posuw vf</dt><dd>{pl(SKRAWANIE.fz, 3)} mm, {SKRAWANIE.vf} mm/min</dd></div></dl>,
    <dl key="m" className="dd-dl"><div><dt>Spód, baza A</dt><dd>podkładki</dd></div><div><dt>Dłuższy bok, baza B</dt><dd>szczęka stała</dd></div><div><dt>Krótszy bok, baza C</dt><dd>opór</dd></div><div><dt>Płytka nad szczękami</dt><dd>5 mm z {PODST.g} mm</dd></div><div><dt>Zero G54</dt><dd>naroże stopnia, {STOP.x} mm od B i C</dd></div></dl>,
    <ol key="p" className="dd-code">{code.slice(od, od + 5).map((c, i) => <li key={od + i} className={od + i === line ? "is-on" : undefined}><em>{od + i + 1}</em><span className={c.k ? `k-${c.k}` : /^\s*\(/.test(c.t) ? "k-cm" : undefined}>{c.t}</span></li>)}</ol>,
    <dl key="q" className="dd-dl">{POMIAR.map((p) => { const ok = zm.some((z) => z.nr === p.nr); return <div key={p.nr} className={ok ? "is-ok" : "is-czeka"}><dt>Otwór {p.nr}</dt><dd>{ok ? <>⌀{pl(p.poz)} z ⌀{pl(TOL_POZ, 1)} <span className="dd-zg">zgodny</span></> : "—"}</dd></div>; })}</dl>,
  ][e];

  return (
    <div ref={ref} className="dd">
      <div className="dd-kroki" role="group" aria-label="Etapy pracy nad detalem">
        {ETAPY.map((x, i) => (
          <button key={x.k} type="button" className="dd-krok" aria-pressed={i === e} onClick={() => wybierz(i)}>
            <b>{String(i + 1).padStart(2, "0")}</b><span>{x.tyt}</span>
            <i aria-hidden style={{ transform: `scaleX(${i === e ? r3(u) : 0})` }} />
          </button>
        ))}
      </div>
      <div className="dd-body">
        <div className="dd-scena">
          {stara !== null && stara !== e && stara !== PROGRAM && <svg key={`s${stara}`} viewBox="0 0 480 350" aria-hidden className="dd-schodzi" onAnimationEnd={() => setStara(null)}>{scena(stara, 1, CZAS[stara])}</svg>}
          {/* model zostaje ten sam, gdy etap wchodzi i gdy gaśnie pod następnym */}
          {(e === PROGRAM || stara === PROGRAM) && (
            <div key="model" className={`dd-model ${e === PROGRAM ? "dd-wchodzi" : "dd-schodzi"}`} inert={e !== PROGRAM} onAnimationEnd={() => { if (e !== PROGRAM) setStara(null); }}>
              <BrylaPlotno d={d} seg={e === PROGRAM ? ruchN.i : d.segs.length - 1} f={e === PROGRAM ? ruchN.f : 1} gra={run && e === PROGRAM && u < 0.94} label="Płytka w trakcie obróbki, z torem narzędzia z programu." />
            </div>
          )}
          {e !== PROGRAM && <svg key={e} viewBox="0 0 480 350" role="img" className="dd-wchodzi" aria-label={`Etap ${e + 1}: ${et.tyt.toLowerCase()}. ${et.opis}`}>{scena(e, u, t ?? 0)}</svg>}
          <button type="button" className="hw-play dd-play" onClick={przelacz} aria-label={gra && (ruch || recznie) ? "Zatrzymaj" : "Odtwórz"} title={gra && (ruch || recznie) ? "Zatrzymaj" : "Odtwórz"}>{gra && (ruch || recznie) ? <Pause aria-hidden /> : <Play aria-hidden />}</button>
        </div>
        <div className="dd-panel">
          {ETAPY.map((x, i) => (
            <div key={x.k} hidden={i !== e} className="dd-txt">
              <p className="dd-ob">{x.obszar}</p>
              <h3>{x.h}</h3>
              <p>{x.opis}</p>
            </div>
          ))}
          <div key={e} className="dd-dane">{dane}</div>
          <Link href={et.k === "program" ? simHref : et.href} className="h3-link dd-link">{et.link} <ArrowRight aria-hidden /></Link>
        </div>
      </div>
    </div>
  );
}
