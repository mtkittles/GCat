"use client";
import Link from "next/link";
import { memo, useCallback, useEffect, useMemo, useRef, useState, type PointerEvent as RPointer } from "react";
import { ArrowUpRight, Pause, Play, RotateCcw } from "lucide-react";
import Kroki, { type StanKroku } from "@/components/Kroki";
import { useWidok } from "@/components/obszary/live";
import { useRuch, useTheme } from "@/lib/ui/prefs";
import type { HDetal } from "./heroData";
import { Plytka3D, odcinek, type Kolory, type Widok } from "./plytka3d";
import { BLOK, klatka, kursor, osPokazu, T, widokPokazu, type Cel } from "./pokazScenariusz";

/*
  Pokaz na pierwszym ekranie (uwagi Łukasza z 2026-12-29): kursor wpisuje brakujący blok, uruchamia program i obraca gotową płytkę.
  Scenariusz jest funkcją czasu (pokazScenariusz.ts), model rysuje plytka3d.ts z toru policzonego parserem.
  Gra tylko na ekranie i tylko przy włączonym „Ruch”; płytkę można w każdej chwili złapać i obrócić samemu.
*/
const ZADANIA = [<>Wpisz blok <code>G02</code></>, "Uruchom program", "Obróć gotową płytkę"];

const Kod = memo(function Kod({ code, linia, teraz, znaki, dalej }: { code: HDetal["code"]; linia: number; teraz: number; znaki: number; dalej: boolean }) {
  return code.map((c, i) => (
    <li key={i} className={`${i === teraz ? "is-on" : ""}${i > teraz ? " is-next" : ""}`} data-linia={i === linia || undefined}>
      <em>{i + 1}</em>
      <span className={c.k ? `k-${c.k}` : /^\s*[(;]/.test(c.t) ? "k-cm" : undefined}>{i === linia && !dalej ? <>{BLOK.slice(0, Math.max(0, znaki))}{znaki >= 0 && <i className="pk-kar" />}</> : c.t}</span>
    </li>
  ));
});

export default function Pokaz({ d }: { d: HDetal }) {
  const [ref, naEkranie] = useWidok<HTMLDivElement>(), ruch = useRuch(), motyw = useTheme();
  const os = useMemo(() => osPokazu(d), [d]);
  const [graj, setGraj] = useState(true), [recznie, setRecznie] = useState(false), [wlasny, setWlasny] = useState(false);
  const [w, setW] = useState({ znaki: BLOK.length, linia: d.code.length - 1, krok: 3, op: 0, faza: 4, gra: false });
  const idzie = graj && (ruch || recznie), run = naEkranie && idzie;
  const plotno = useRef<HTMLCanvasElement>(null), kodRef = useRef<HTMLOListElement>(null), start = useRef<HTMLButtonElement>(null), dro = useRef<HTMLParagraphElement>(null), kur = useRef<HTMLDivElement>(null);
  const s = useRef({ t: T.koniec as number, obrot: 0, az: 0, el: 0, v: 0, wlasny: false, trzyma: false, W: 0, H: 0, para: "", pkt: [[0, 0], [0, 0]] as [number, number][], ost: "" });
  const bryla = useRef<Plytka3D | null>(null), kolory = useRef<Kolory | null>(null);

  const miejsce = useCallback((c: Cel): [number, number] => {
    const b = ref.current!.getBoundingClientRect(), m = plotno.current!.getBoundingClientRect(), wzgl = (r: DOMRect, fx: number, fy: number): [number, number] => [r.left - b.left + r.width * fx, r.top - b.top + r.height * fy];
    if (c === "linia") { const li = kodRef.current!.querySelector<HTMLElement>("[data-linia]")!.getBoundingClientRect(); return [li.left - b.left + Math.min(150, li.width * 0.62), li.top - b.top + li.height * 0.95]; }
    if (c === "start") return wzgl(start.current!.getBoundingClientRect(), 0.55, 0.6);
    if (c === "model") return wzgl(m, 0.68, 0.7);
    if (c === "modelKoniec") return wzgl(m, 0.24, 0.62);
    return wzgl(m, 0.86, 0.94);
  }, [ref]);

  const rysuj = useCallback((dt: number) => {
    const st = s.current, c = plotno.current, ctx = c?.getContext("2d"); if (!c || !ctx || !st.W || !kolory.current) return;
    bryla.current ??= new Plytka3D(d.segs);
    const k = klatka(st.t, d, os), seg = d.segs[k.seg], pos = odcinek(seg.pts, 0, k.f).at(-1)!;
    if (k.gra || (st.t < T.poProgramie && dt)) st.obrot -= dt * (k.gra ? 15 : 9);
    if (!st.wlasny) { const v = widokPokazu(st.t); st.az = v.az; st.el = v.el; } else if (!st.trzyma && Math.abs(st.v) > 0.001) { st.az += st.v * dt; st.v *= Math.exp(-3.2 * dt); }
    bryla.current.wytnij(k.seg, k.f);
    const czekaZbloku = st.t > T.pisze && st.t < T.luk + 0.05 ? { pts: d.segs[os.luk].pts, f: Math.max(0, (k.znaki - 4) / (BLOK.length - 4)) } : null;
    bryla.current.rysuj(ctx, st.W, st.H, c.width / st.W, st as Widok, { seg: k.seg, f: k.f, pos, dia: seg.dia, wiertlo: seg.op === 3, skrawa: k.gra && (seg.cut || !!seg.hole) && pos[2] <= 0, obrot: st.obrot, narzedzie: k.narzedzie }, kolory.current, czekaZbloku, k.tor);
    // zmiana samej treści węzła: nowy węzeł tekstu kazałby przeglądarce przeliczyć style całej strony (reguły z :has() na <body>)
    if (dro.current?.firstChild) dro.current.firstChild.nodeValue = `X${pos[0].toFixed(3)}  Y${pos[1].toFixed(3)}  Z${pos[2].toFixed(3)}`;
    ref.current?.querySelector<HTMLElement>(".kk-os")?.style.setProperty("--p", String(k.os));
    // kursor
    const q = kursor(st.t), el = kur.current;
    if (el) {
      // cele mierzone raz na przejazd: w czasie przebiegu programu kursor stoi i niczego nie liczy
      if (q.a + q.b !== st.para) { st.para = q.a + q.b; st.pkt = [miejsce(q.a), miejsce(q.b)]; }
      const [[ax, ay], [bx, by]] = st.pkt, luk = Math.sin(Math.PI * q.u) * Math.min(26, Math.hypot(bx - ax, by - ay) * 0.12);
      const n = Math.hypot(bx - ax, by - ay) || 1, x = ax + (bx - ax) * q.u + ((by - ay) / n) * luk, y = ay + (by - ay) * q.u - ((bx - ax) / n) * luk;
      el.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0)`; el.style.opacity = String(st.wlasny ? 0 : q.widac); const reka = q.reka ? "1" : "0"; if (el.dataset.reka !== reka) el.dataset.reka = reka;
      el.style.setProperty("--k", String(q.klik));
    }
    const faza = st.t < T.luk ? 0 : st.t < T.poLuku ? 1 : st.t < T.poProgramie ? 2 : st.t < T.puszcza ? 3 : 4;
    const klucz = `${k.znaki}|${k.linia}|${k.krok}|${seg.op}|${faza}`;
    if (klucz !== st.ost) { st.ost = klucz; setW({ znaki: k.znaki, linia: k.linia, krok: k.krok, op: seg.op, faza, gra: k.gra }); }
  }, [d, os, miejsce, ref]);

  // wymiary płótna i kolory z motywu
  useEffect(() => {
    const c = plotno.current; if (!c) return;
    const cs = getComputedStyle(c), v = (n: string) => cs.getPropertyValue(n).trim();
    kolory.current = { g0: v("--pv-g0") || v("--path-g00"), g1: v("--pv-g1") || v("--path-g01"), g2: v("--pv-g2") || v("--path-g02"), akcent: v("--accent"), jasny: motyw === "light" };
    const mierz = () => { const r = c.getBoundingClientRect(), dpr = Math.min(2, window.devicePixelRatio || 1); if (!r.width) return; s.current.W = r.width; s.current.H = r.height; s.current.para = ""; c.width = Math.round(r.width * dpr); c.height = Math.round(r.height * dpr); rysuj(0); };
    mierz(); const ro = new ResizeObserver(mierz); ro.observe(c); return () => ro.disconnect();
  }, [motyw, rysuj]);

  // pierwszy przebieg rusza od początku, gdy ruch jest dozwolony
  const ruszyl = useRef(false);
  useEffect(() => { if (idzie && !ruszyl.current) { ruszyl.current = true; s.current.t = 0; } }, [idzie]);

  useEffect(() => {
    if (!run) return;
    let raf = 0, last = performance.now(), gasnie = 0;
    const krok = (now: number) => {
      const st = s.current, dt = Math.min(0.05, (now - last) / 1000); last = now;
      if (!document.hidden) {
        if (gasnie) { if (now > gasnie) { gasnie = 0; st.t = 0; ref.current?.removeAttribute("data-gasnie"); } }
        else if (st.t < T.koniec) st.t = Math.min(T.koniec, st.t + dt);
        else if (!st.wlasny && !recznie) { gasnie = now + T.reset * 1000; ref.current?.setAttribute("data-gasnie", ""); }
        rysuj(dt);
      }
      raf = requestAnimationFrame(krok);
    };
    raf = requestAnimationFrame(krok);
    const el = ref.current; return () => { cancelAnimationFrame(raf); el?.removeAttribute("data-gasnie"); };
  }, [run, rysuj, recznie, ref]);

  // kod: bieżąca linia w środku listy, bez przewijania strony
  useEffect(() => {
    const ol = kodRef.current, li = ol?.children[w.linia] as HTMLElement | undefined; if (!ol || !li) return;
    ol.scrollTo({ top: li.offsetTop - ol.clientHeight / 2 + li.clientHeight / 2, behavior: w.faza === 2 && ruch ? "smooth" : "auto" }); if (w.faza === 0) s.current.para = "";
  }, [w.linia, w.faza, ruch]);

  const odnowa = () => { const st = s.current; st.wlasny = false; st.v = 0; st.t = 0; setWlasny(false); setRecznie(true); setGraj(true); };
  const uruchom = () => { const st = s.current; st.t = st.t < T.klikStart || st.t >= T.poProgramie ? T.program : st.t; setRecznie(true); setGraj(true); };
  // obrót palcem albo myszą: w bok obraca, myszą także pochyla
  const chwyc = (e: RPointer<HTMLCanvasElement>) => { const st = s.current; st.trzyma = true; st.wlasny = true; st.v = 0; setWlasny(true); e.currentTarget.setPointerCapture(e.pointerId); poprz.current = [e.clientX, e.clientY, e.timeStamp]; };
  const poprz = useRef([0, 0, 0]);
  const ciagnij = (e: RPointer<HTMLCanvasElement>) => {
    const st = s.current; if (!st.trzyma) return; const [x, y, t] = poprz.current, dx = e.clientX - x, dy = e.clientY - y; poprz.current = [e.clientX, e.clientY, e.timeStamp];
    const da = dx * 0.0085; st.az += da; st.v = st.v * 0.6 + 0.4 * (da / Math.max(0.008, (e.timeStamp - t) / 1000)); if (e.pointerType === "mouse") st.el = Math.min(1.35, Math.max(0.3, st.el + dy * 0.006)); if (!run) rysuj(0);
  };
  const pusc = () => { s.current.trzyma = false; };
  const klawisz = (e: React.KeyboardEvent) => { const da = e.key === "ArrowLeft" ? -0.2 : e.key === "ArrowRight" ? 0.2 : 0; if (!da) return; e.preventDefault(); const st = s.current; st.wlasny = true; setWlasny(true); st.az += da; rysuj(0); };

  const stany: StanKroku[] = ZADANIA.map((_, i) => (i < w.krok ? "zrobiony" : i === w.krok ? "teraz" : "dalej"));
  const op = d.ops[w.op], [tytul, opis] = w.faza === 0 ? ["Brakuje jednego bloku", "Naroże R6 i frez ⌀10, więc środek freza idzie po łuku R11."]
    : w.faza === 1 ? ["Frez jedzie po łuku", "G02 to łuk zgodnie z ruchem wskazówek zegara."]
      : w.faza === 2 ? [op.name, `Program pracuje, narzędzie: ${op.tool}.`]
        : w.faza === 3 ? ["Program skończony", "Płytkę można obrócić palcem albo myszą."] : ["Gotowe, teraz Ty", "Zmień liczby w programie i zobacz, co zrobi frez."];

  return (
    <div ref={ref} className="pk" data-bez-ruchu>
      <section className="pk-okno" aria-label="Pokaz: program i obróbka płytki">
        <div className="pk-bar">
          <span className="pk-plik">Płytka 90 × 60 × 12</span>
          <button type="button" className="pk-pauza" onClick={() => { if (idzie) setGraj(false); else if (s.current.t >= T.koniec) odnowa(); else { setRecznie(true); setGraj(true); } }} aria-label={idzie ? "Zatrzymaj pokaz" : "Odtwórz pokaz"}>{idzie ? <Pause aria-hidden /> : <Play aria-hidden />}</button>
        </div>
        <div className="pk-srodek">
          <div className="pk-lewa">
            <ol ref={kodRef} className="pk-kod hw-code" aria-label="Program płytki, zapis Fanuc" tabIndex={-1}><Kod code={d.code} linia={os.linia} teraz={w.linia} znaki={w.znaki} dalej={w.faza > 0} /></ol>
            <button ref={start} type="button" className="pk-start" data-praca={w.faza === 2 || undefined} onClick={uruchom}><Play aria-hidden />Uruchom</button>
          </div>
          <div className="pk-model">
            <canvas ref={plotno} role="img" tabIndex={0} aria-label="Model płytki ze stopniem, kieszenią, dwoma rowkami i czterema otworami. Strzałki w lewo i w prawo obracają." onPointerDown={chwyc} onPointerMove={ciagnij} onPointerUp={pusc} onPointerCancel={pusc} onKeyDown={klawisz} data-trzyma={undefined} />
            <p ref={dro} className="pk-dro" aria-hidden>{" "}</p>
          </div>
        </div>
        <Kroki className="pk-kroki" ton={w.krok === 3 ? "gotowe" : "praca"} tytul={wlasny && w.faza >= 3 ? "Obracasz sam" : tytul} opis={opis} kroki={ZADANIA.map((t, i) => ({ t, stan: stany[i] }))}
          przyciski={<><Link href={d.simHref} className="kk-b">Otwórz w symulatorze<ArrowUpRight aria-hidden /></Link><button type="button" className="kk-c" onClick={odnowa}><RotateCcw aria-hidden />Jeszcze raz</button></>} />
      </section>
      <div ref={kur} className="pk-kursor" aria-hidden><i />
        <svg viewBox="0 0 28 28" className="pk-strz"><path d="M4 2.5l18.2 11.2-8 1.6 4.9 8.6-3.9 2.2-4.8-8.6-5.6 5.8z" /></svg>
        <svg viewBox="0 0 28 28" className="pk-reka"><path d="M8.2 13.2V8.4a1.9 1.9 0 0 1 3.8 0V7a1.9 1.9 0 0 1 3.8 0v1a1.9 1.9 0 0 1 3.8 0v1.6a1.8 1.8 0 0 1 3.6 0v7.2c0 4.8-3 8.2-7.8 8.2-4 0-5.8-1.6-7.6-4.8l-2.9-5.1a1.9 1.9 0 0 1 3.3-1.9z" /></svg>
      </div>
    </div>
  );
}
