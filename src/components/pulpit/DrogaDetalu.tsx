"use client";
import Link from "next/link";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { ArrowRight, Pause, Play } from "lucide-react";
import { useLive } from "@/components/obszary/live";
import { useMedia } from "@/lib/ui/prefs";
import { iso, PLYTKA, POLF, POMIAR, SKRAWANIE, TOL_POZ, type IsoSeg } from "./drogaData";
import type { CodeLine } from "./heroData";

/*
  Strona główna: „Jeden detal, od rysunku do pomiaru” (2026-12-16). Ta sama płytka przechodzi pięć etapów; każdy ma
  scenę w SVG (funkcja czasu 0–1), dane i odnośnik do działu. Jeden zegar na całość: etap kończy się i przechodzi
  w następny, wybór etapu zatrzymuje przechodzenie. Ruch tylko w widoku; „ogranicz ruch” i brak JS — etap w stanie końcowym.
  Style dd-* w pulpit.css.
*/
const pl = (v: number, d = 2) => v.toFixed(d).replace("-", "−").replace(".", ",");
const r1 = (v: number) => Math.round(v * 10) / 10;
const clamp = (v: number) => Math.max(0, Math.min(1, v));
/** ułamek odcinka [a, b] czasu etapu, wygładzony */
const seg = (t: number, a: number, b: number) => { const u = clamp((t - a) / (b - a)); return u * u * (3 - 2 * u); };
const CZAS = [6, 7, 6, 11, 9]; // s na etap

/* ---------- rzut z góry: wspólny dla rysunku i pomiaru ---------- */
const K = 4, OX = 74, OY = 250;
const X = (x: number) => OX + x * K, Y = (y: number) => OY - y * K;
const P = PLYTKA;
const draw = (u: number) => ({ pathLength: 1, strokeDasharray: "1 1", strokeDashoffset: r3(1 - u) });
const r3 = (v: number) => Math.round(v * 1000) / 1000;

function Ramka({ x, y, o = 1 }: { x: number; y: number; o?: number }) {
  return (
    <g opacity={o}>
      <rect x={x} y={y} width={144} height={24} className="dd-ramka" />
      <path d={`M${x + 24} ${y}v24M${x + 78} ${y}v24M${x + 100} ${y}v24M${x + 122} ${y}v24`} className="dd-l" />
      <circle cx={x + 12} cy={y + 12} r={4.5} className="dd-l" /><path d={`M${x + 3.5} ${y + 12}h17M${x + 12} ${y + 3.5}v17`} className="dd-l" />
      <text x={x + 51} y={y + 16.5} textAnchor="middle" className="dd-mono">⌀0,2</text>
      {["A", "B", "C"].map((l, i) => <text key={l} x={x + 89 + i * 22} y={y + 16.5} textAnchor="middle" className="dd-mono">{l}</text>)}
    </g>
  );
}
function Obrys({ u, dim }: { u: number; dim?: boolean }) {
  return (
    <g className={dim ? "dd-czesc" : undefined}>
      <rect x={X(0)} y={Y(P.h)} width={P.w * K} height={P.h * K} rx={P.r * K} className="dd-obrys" {...draw(seg(u, 0, 0.35))} />
      <circle cx={X(P.kieszen.x)} cy={Y(P.kieszen.y)} r={(P.kieszen.d / 2) * K} className="dd-k" {...draw(seg(u, 0.2, 0.45))} />
      {P.rowki.map(([x, y, w, h]) => <rect key={x} x={X(x)} y={Y(y + h)} width={w * K} height={h * K} rx={(h / 2) * K} className="dd-k" {...draw(seg(u, 0.28, 0.5))} />)}
      {P.otwory.map(([x, y]) => <circle key={`${x}${y}`} cx={X(x)} cy={Y(y)} r={(P.dOtw / 2) * K} className="dd-k" {...draw(seg(u, 0.35, 0.55))} />)}
    </g>
  );
}

/* ---------- 1. rysunek ---------- */
function Rysunek({ t }: { t: number }) {
  const w = seg(t, 0.5, 0.7), f = seg(t, 0.7, 0.85);
  const [hx, hy] = P.otwory[2];
  return (
    <g>
      <Obrys u={t} />
      <path d={`M${X(40) - 70} ${Y(25)}h140M${X(40)} ${Y(25) - 70}v140`} className="dd-os" opacity={w} />
      <g opacity={w}>
        <path d={`M${X(0)} ${Y(10)}V${Y(0) + 34}M${X(80)} ${Y(10)}V${Y(0) + 34}`} className="dd-pom" />
        <path d={`M${X(0)} ${Y(0) + 26}H${X(80)}`} className="dd-l" /><path d={`M${X(0)} ${Y(0) + 26}l9-3.4v6.8zM${X(80)} ${Y(0) + 26}l-9-3.4v6.8z`} className="dd-f" />
        <text x={X(40)} y={Y(0) + 20} textAnchor="middle" className="dd-mono">80</text>
        <path d={`M${X(10)} ${Y(0)}H${X(0) - 34}M${X(10)} ${Y(50)}H${X(0) - 34}`} className="dd-pom" />
        <path d={`M${X(0) - 26} ${Y(0)}V${Y(50)}`} className="dd-l" /><path d={`M${X(0) - 26} ${Y(0)}l-3.4-9h6.8zM${X(0) - 26} ${Y(50)}l-3.4 9h6.8z`} className="dd-f" />
        <text x={X(0) - 34} y={Y(25) + 4} textAnchor="end" className="dd-mono">50</text>
        <text x={X(40)} y={Y(25) + 34} textAnchor="middle" className="dd-mono">⌀30</text>
      </g>
      <g opacity={f}>
        <path d={`M${X(hx) - 5} ${Y(hy) - 11}L${X(hx) - 26} 24H298`} className="dd-a" />
        <text x={146} y={28} textAnchor="end" className="dd-mono">4× ⌀6</text>
      </g>
      <Ramka x={154} y={r1(12 - 10 * (1 - f))} o={f} />
    </g>
  );
}

/* ---------- 2. narzędzie: frez przy krawędzi, widok wzdłuż posuwu ---------- */
function Narzedzie({ t, s }: { t: number; s: number }) {
  const m = 13, top = 196, edge = 250, ap = SKRAWANIE.ap * m, ae = SKRAWANIE.ae * m, R = (SKRAWANIE.d / 2) * m;
  const cx = edge + R, zj = r1(-70 * (1 - seg(t, 0, 0.3))), run = (s * 46) % 43.33;
  const d = seg(t, 0.35, 0.55);
  return (
    <g>
      <path d={`M30 ${top}H${edge}V${top + ap}H${edge + ae}V300H30Z`} className="dd-mat" />
      <rect x={edge} y={top} width={ae} height={ap} className="dd-nadd" opacity={1 - 0.75 * seg(t, 0.3, 0.6)} />
      <g transform={`translate(0 ${zj})`}>
        <path d={`M${cx - 44} 12h88v52l-14 16h-60l-14-16z`} className="dd-opr" />
        <clipPath id="dd-frez"><rect x={cx - R} y={80} width={2 * R} height={top + ap - 80} /></clipPath>
        <rect x={cx - R} y={80} width={2 * R} height={top + ap - 80} className="dd-frez" />
        <g clipPath="url(#dd-frez)">
          {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${cx - R} ${r1(60 + i * 43.33 - run)}l${2 * R} -75`} className="dd-rowek" />)}
        </g>
        <path d={`M${cx - R} ${top + ap}h${2 * R}`} className="dd-ostrze" />
        {t > 0.35 && [0, 1, 2].map((i) => { const q = ((s * 1.3 + i / 3) % 1); return <path key={i} d="M0 0c-9-3-12-13-3-16s14 8 5 11" className="dd-wior" opacity={1 - q} transform={`translate(${r1(edge - 4 - q * 96)} ${r1(top - 4 - 70 * q + 88 * q * q)}) rotate(${r1(-200 * q)})`} />; })}
      </g>
      <g opacity={d}>
        <path d={`M${edge - 6} ${top}H208M${edge - 6} ${top + ap}H208`} className="dd-pom" /><path d={`M216 ${top}v${ap}`} className="dd-a" />
        <text x={206} y={top + ap / 2 + 4} textAnchor="end" className="dd-mono dd-acc">ap 3</text>
        <path d={`M${edge} ${top + ap + 6}v26M${edge + ae} ${top + ap + 6}v26`} className="dd-pom" /><path d={`M${edge} ${top + ap + 24}h${ae}`} className="dd-a" />
        <text x={edge + ae / 2} y={top + ap + 42} textAnchor="middle" className="dd-mono dd-acc">ae 5</text>
      </g>
    </g>
  );
}

/* ---------- 3. mocowanie: imadło w przekroju ---------- */
function Mocowanie({ t }: { t: number }) {
  // w imadle jest półfabrykat 90 × 60; gotowy kontur (przerywany) ma z każdej strony 5 mm naddatku i głębokość ap
  const m = 200 / POLF.h, x0 = 132, w = POLF.h * m, g = POLF.g * m, yTop = 112, yJ = yTop + 5 * m, yB = yTop + g, xz = r1(x0 + POLF.nadd * m);
  const op = r1(46 * (1 - seg(t, 0.28, 0.6))), wl = r1(-64 * (1 - seg(t, 0, 0.26)));
  const f = seg(t, 0.6, 0.72), z = seg(t, 0.75, 0.9);
  return (
    <g>
      <path d="M20 292h440" className="dd-l" /><text x={24} y={309} className="dd-mut">stół frezarki</text>
      <path d="M48 224h384v68H48z" className="dd-opr" />
      <path d={`M62 ${yJ}h62v${224 - yJ}h-62z`} className="dd-opr" />
      <rect x={124} y={yJ} width={8} height={224 - yJ} className="dd-szcz" />
      <g transform={`translate(${op} 0)`}>
        <path d={`M340 ${yJ}h58v${224 - yJ}h-58z`} className="dd-opr" />
        <rect x={332} y={yJ} width={8} height={224 - yJ} className="dd-szcz" />
        <path d="M398 190h46v14h-46z" className="dd-frez" />
        <g opacity={f}><path d="M392 172h-42" className="dd-a" /><path d="M344 172l11-4.4v8.8z" className="dd-fa" /><text x={372} y={161} textAnchor="middle" className="dd-mono dd-acc">Fsp</text></g>
      </g>
      <rect x={136} y={yB} width={14} height={224 - yB} className="dd-frez" /><rect x={314} y={yB} width={14} height={224 - yB} className="dd-frez" />
      <g transform={`translate(0 ${wl})`}>
        <rect x={x0} y={yTop} width={w} height={g} className="dd-mat dd-detal" />
      </g>
      <g opacity={f}>
        <text x={232} y={yB + 30} textAnchor="middle" className="dd-lit">A</text>
        <path d={`M${xz} ${yTop}v${r1(SKRAWANIE.ap * m)}M${r1(x0 + w - POLF.nadd * m)} ${yTop}v${r1(SKRAWANIE.ap * m)}`} className="dd-pom" /><path d={`M${xz} ${r1(yTop + SKRAWANIE.ap * m)}H${r1(x0 + w - POLF.nadd * m)}`} className="dd-pom" />
        <text x={232} y={yTop + g - 9} textAnchor="middle" className="dd-mut">opór przy krótszym boku</text>
        <path d={`M${x0} ${yB}h${w}`} className="dd-baza" /><path d={`M${x0} ${yJ}V${yB}`} className="dd-baza" />
        <text x={232} y={yB + 48} textAnchor="middle" className="dd-mut">podkładki równoległe</text>
        <text x={93} y={yJ + 46} textAnchor="middle" className="dd-mut">szczęka</text><text x={93} y={yJ + 62} textAnchor="middle" className="dd-mut">stała</text>
      </g>
      <g opacity={z}>
        <circle cx={xz} cy={yTop} r={5} className="dd-fa" /><path d={`M${xz} ${yTop}h54M${xz} ${yTop}v-54`} className="dd-a" />
        <text x={xz + 60} y={yTop - 8} className="dd-mono dd-acc">Y</text><text x={xz + 8} y={yTop - 48} className="dd-mono dd-acc">Z</text>
        <text x={xz - 10} y={yTop - 14} textAnchor="end" className="dd-mono dd-acc">G54</text>
      </g>
    </g>
  );
}

/* ---------- 4. program: tor w rzucie izometrycznym ---------- */
const ring = (x0: number, y0: number, w: number, h: number, r: number, z: number) => {
  const pts: string[] = [];
  for (const [cx, cy, a0] of [[x0 + w - r, y0 + h - r, 0], [x0 + r, y0 + h - r, 90], [x0 + r, y0 + r, 180], [x0 + w - r, y0 + r, 270]]) {
    for (let i = 0; i <= 8; i++) { const a = ((a0 + (i * 90) / 8) * Math.PI) / 180; pts.push(iso(cx + r * Math.cos(a), cy + r * Math.sin(a), z).join(" ")); }
  }
  return `M${pts.join("L")}Z`;
};
const BRYLA = { warstwy: Array.from({ length: 13 }, (_, i) => ring(0, 0, P.w, P.h, P.r, i - P.g)), kieszen: ring(25, 10, 30, 30, 15, 0), rowki: P.rowki.map(([x, y, w, h]) => ring(x, y, w, h, h / 2, 0)), otwory: P.otwory.map(([x, y]) => ring(x - 3, y - 3, 6, 6, 3, 0)) };
function pozycja(tor: IsoSeg[], t: number) {
  const suma = tor.reduce((a, s) => a + s.w, 0);
  let left = t * suma, i = 0;
  while (i < tor.length - 1 && left > tor[i].w) { left -= tor[i].w; i++; }
  return { i, f: clamp(left / tor[i].w) };
}
const DRO: Record<IsoSeg["kind"], string> = { rapid: "var(--pv-g0)", linear: "var(--pv-g1)", arc: "var(--pv-g2)" };
function Program({ t, tor }: { t: number; tor: IsoSeg[] }) {
  const { i, f } = pozycja(tor, clamp(t / 0.94));
  const s = tor[i], q = f * (s.pts.length - 1), j = Math.min(s.pts.length - 2, Math.floor(q)), a = s.pts[j], b = s.pts[j + 1];
  const x = r1(a[0] + (b[0] - a[0]) * (q - j)), y = r1(a[1] + (b[1] - a[1]) * (q - j));
  return (
    <g>
      {BRYLA.warstwy.map((d, k) => <path key={k} d={d} className={k === 12 ? "dd-gora" : k === 0 ? "dd-dol" : "dd-sciana"} />)}
      <path d={BRYLA.kieszen} className="dd-wneka" />{BRYLA.rowki.map((d) => <path key={d} d={d} className="dd-wneka" />)}{BRYLA.otwory.map((d) => <path key={d} d={d} className="dd-wneka" />)}
      {tor.slice(0, i + 1).map((w, k) => (
        <path key={k} d={w.d} stroke={DRO[w.kind]} className="dd-tor" {...(w.kind === "rapid" ? { strokeDasharray: "4 4", opacity: k === i ? 0.4 : 0.7 } : draw(k < i ? 1 : f))} />
      ))}
      <g transform={`translate(${x} ${y})`}>
        <path d="M-13-62v60a13 6.5 0 0 0 26 0v-60z" className="dd-frez3" /><ellipse cy={-62} rx={13} ry={6.5} className="dd-frez3" />
        <path d="M-13-2a13 6.5 0 0 0 26 0" className="dd-ostrze" />
      </g>
    </g>
  );
}

/* ---------- 5. pomiar: sonda przy czterech otworach ---------- */
const ZMIERZONE = (t: number) => POMIAR.filter((_, i) => t >= 0.12 + (i + 1) * 0.19);
function Pomiar({ t }: { t: number }) {
  const i = Math.min(3, Math.max(0, Math.floor((t - 0.12) / 0.19))), u = clamp((t - 0.12 - i * 0.19) / 0.19);
  const [x, y] = P.otwory[i], [xp, yp] = i ? P.otwory[i - 1] : [40, 58];
  const go = seg(u, 0, 0.35), R = (P.dOtw / 2) * K - 4;
  const faza = clamp((u - 0.35) / 0.6) * 4, kat = Math.floor(faza) * 90, dot = Math.sin((faza % 1) * Math.PI) * R;
  const koniec = t > 0.9, out = seg(t, 0.9, 1);
  const sx = koniec ? X(12) + out * 60 : X(xp + (x - xp) * go) + (u > 0.35 ? Math.cos((kat * Math.PI) / 180) * dot : 0);
  const sy = koniec ? Y(40) - out * 60 : Y(yp + (y - yp) * go) + (u > 0.35 ? Math.sin((kat * Math.PI) / 180) * dot : 0);
  const zm = ZMIERZONE(t);
  return (
    <g>
      <Obrys u={1} dim />
      {P.otwory.map(([a, b], k) => {
        const z = zm.find((p) => p.nr === k + 1), gora = b > 25;
        return (
          <g key={k}>
            <circle cx={X(a)} cy={Y(b)} r={20} className={z ? "dd-strefa is-ok" : "dd-strefa"} />
            {z && <text x={X(a) + (a > 40 ? -26 : 26)} y={Y(b) + (gora ? -6 : 14)} textAnchor={a > 40 ? "end" : "start"} className="dd-mono dd-ok">⌀{pl(z.poz)}</text>}
          </g>
        );
      })}
      <g transform={`translate(${r1(sx)} ${r1(sy)})`}>
        <path d="M0 0L26-74" className="dd-trzpien" /><path d="M20-70l14 5 10-30-14-5z" className="dd-opr" /><circle r={5.5} className="dd-rubin" />
      </g>
      <Ramka x={X(40) - 72} y={12} />
      <text x={X(40)} y={278} textAnchor="middle" className="dd-mut">pola tolerancji powiększone, wyniki przykładowe</text>
    </g>
  );
}

/* ---------- etapy ---------- */
interface Etap { k: string; tyt: string; h: string; opis: string; href: string; link: string; obszar: string }
const ETAPY: Etap[] = [
  { k: "rysunek", tyt: "Rysunek", h: "Rysunek mówi, co ma wyjść", opis: "Płytka 80 × 50 z kieszenią, dwoma rowkami i czterema otworami. Ramka tolerancji określa, gdzie mogą leżeć osie otworów.", href: "/pomiar/tolerancje-geometryczne/ramka-tolerancji-i-bazy", link: "Jak czytać ramkę tolerancji", obszar: "Pomiar i jakość" },
  { k: "narzedzie", tyt: "Narzędzie", h: "Frez i parametry do tego konturu", opis: "Z każdej strony zostało 5 mm naddatku i tyle frez zbiera w bok. Odsunięcie toru o promień freza tego nie zmienia. Wartości są przykładowe.", href: "/technologia/obliczenia", link: "Wzory i przykłady", obszar: "Technologia" },
  { k: "mocowanie", tyt: "Mocowanie", h: "Jak ustalić i zamocować przedmiot w imadle?", opis: "Trzy powierzchnie półfabrykatu ustalają jego położenie. Kontur z bazami B i C oraz otwory powstają w tym samym zamocowaniu, od jednego zera.", href: "/technologia/mocowanie/imadlo-maszynowe", link: "Imadło krok po kroku", obszar: "Technologia" },
  { k: "program", tyt: "Program", h: "G-kod prowadzi narzędzie", opis: "Tor z gotowego programu tej płytki. Ten sam kod otworzysz w symulatorze i zmienisz po swojemu.", href: "/symulator", link: "Otwórz w symulatorze", obszar: "Programowanie CNC" },
  { k: "pomiar", tyt: "Pomiar", h: "Pomiar pokazuje, czy się udało", opis: "Sonda wyznacza środek otworu w jednym przekroju. To położenie w 2D, a nie przebieg osi na całej głębokości. Odchyłkę porównuje się z wartością z ramki.", href: "/pomiar", link: "Pomiar i jakość", obszar: "Pomiar i jakość" },
];

export default function DrogaDetalu({ tor, code, simHref }: { tor: IsoSeg[]; code: CodeLine[]; simHref: string }) {
  const [ref, inView] = useLive<HTMLDivElement>();
  const reduce = useMedia("(prefers-reduced-motion: reduce)");
  const [e, setE] = useState(0);
  const [t, setT] = useState<number | null>(null); // s od początku etapu; null = stan końcowy
  const [gra, setGra] = useState(true);
  const [dalej, setDalej] = useState(true); // po etapie przejdź do następnego (do pierwszego wyboru)
  const run = inView && gra && !reduce;

  useEffect(() => {
    if (!run) return;
    let raf = 0, last = performance.now(), cur = t ?? 0, acc = 0;
    const step = (now: number) => {
      const dt = Math.min(0.1, (now - last) / 1000); last = now;
      if (!document.hidden) { cur += dt; acc += dt; }
      if (acc >= 1 / 32) {
        acc = 0;
        if (cur >= CZAS[e] + 1.6) {
          if (dalej) { setE((x) => (x + 1) % ETAPY.length); setT(0); return; }
          cur = 0;
        }
        setT(cur);
      }
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [run, e, dalej]); // eslint-disable-line react-hooks/exhaustive-deps

  const u = t === null ? 1 : clamp(t / CZAS[e]);
  const et = ETAPY[e];
  const wybierz = (i: number) => { setDalej(false); setE(i); setT(reduce ? null : 0); setGra(true); };
  const line = useMemo(() => (e === 3 ? tor[pozycja(tor, clamp(u / 0.94)).i].line : 0), [e, u, tor]);
  const od = Math.max(0, Math.min(code.length - 5, line - 2));
  const zm = e === 4 ? ZMIERZONE(u) : [];

  const dane: ReactNode = [
    <dl key="r" className="dd-dl"><div><dt>Naroża</dt><dd>R10</dd></div><div><dt>Otwory</dt><dd>4× ⌀6</dd></div><div><dt>Pozycja otworów</dt><dd>⌀0,2 od baz A, B, C</dd></div></dl>,
    <dl key="n" className="dd-dl"><div><dt>Półfabrykat</dt><dd>{POLF.w} × {POLF.h} × {POLF.g}, {POLF.mat}</dd></div><div><dt>Frez</dt><dd>⌀{SKRAWANIE.d}, {SKRAWANIE.z} ostrza, węglik</dd></div><div><dt>Głębokość ap, szerokość ae</dt><dd>{SKRAWANIE.ap} mm, {SKRAWANIE.ae} mm</dd></div><div><dt>Prędkość vc, obroty n</dt><dd>{SKRAWANIE.vc} m/min, {SKRAWANIE.n}</dd></div><div><dt>Na ostrze fz, posuw vf</dt><dd>{pl(SKRAWANIE.fz, 3)} mm, {SKRAWANIE.vf}</dd></div></dl>,
    <dl key="m" className="dd-dl"><div><dt>Spód, baza A</dt><dd>podkładki</dd></div><div><dt>Dłuższy bok</dt><dd>szczęka stała</dd></div><div><dt>Krótszy bok</dt><dd>opór, ten sam dla serii</dd></div><div><dt>Nad szczękami, kontur</dt><dd>5 mm, 3 mm</dd></div><div><dt>Zero G54</dt><dd>naroże gotowej płytki</dd></div></dl>,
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
          <svg viewBox="0 0 480 320" role="img" aria-label={`Etap ${e + 1}: ${et.tyt.toLowerCase()}. ${et.opis}`}>
            {e === 0 && <Rysunek t={u} />}
            {e === 1 && <Narzedzie t={u} s={t ?? 1.2} />}
            {e === 2 && <Mocowanie t={u} />}
            {e === 3 && <Program t={u} tor={tor} />}
            {e === 4 && <Pomiar t={u} />}
          </svg>
          {!reduce && <button type="button" className="hw-play dd-play" onClick={() => setGra(!gra)} aria-label={gra ? "Wstrzymaj pokaz" : "Odtwórz pokaz"}>{gra ? <Pause aria-hidden /> : <Play aria-hidden />}</button>}
        </div>
        <div className="dd-panel">
          {ETAPY.map((x, i) => (
            <div key={x.k} hidden={i !== e} className="dd-txt">
              <p className="dd-ob">{x.obszar}</p>
              <h3>{x.h}</h3>
              <p>{x.opis}</p>
            </div>
          ))}
          <div className="dd-dane">{dane}</div>
          <Link href={et.k === "program" ? simHref : et.href} className="h3-link dd-link">{et.link} <ArrowRight aria-hidden /></Link>
        </div>
      </div>
    </div>
  );
}
