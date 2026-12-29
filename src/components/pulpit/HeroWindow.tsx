"use client";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight, Pause, Play } from "lucide-react";
import { useWidok } from "@/components/obszary/live";
import { useRuch } from "@/lib/ui/prefs";
import { stoi } from "@/lib/ui/wyjscie";
import { obrotyG96 } from "@/lib/parser/wrzeciono";
import BrylaPlotno from "./BrylaPlotno";
import { odcinek } from "./bryla3d";
import type { HDetal, HSeg } from "./heroData";

/*
  Strona startowa: okno programu. Dwa detale na zmianę (wałek i korpus) na tym samym modelu co pokaz u góry (BrylaPlotno.tsx):
  narzędzie zbiera materiał, model można obrócić, bieżąca linia kodu podświetla się, na żywo X/Y/Z, numer linii z aktywną funkcją G, S i F (SG-14).
  Kod w zapisie Fanuc (ISO); najechanie na linię podświetla jej ruch. Zapis Sinumerik — w nauce, nie na stronie głównej.
  Ruch tylko na ekranie; po programie okno przenika do następnego detalu. Przy „ogranicz ruch” i wyłączonym „Ruch” widać
  gotowy detal, a program rusza po ▶.
*/
const DUR = 11; // s na program
const HOLD = 1.8; // s pauzy po programie
function timeline(segs: HSeg[]) {
  const total = segs.reduce((a, s) => a + s.w, 0);
  let acc = 0;
  return { total, start: segs.map((s) => { const a = acc; acc += s.w; return a; }) };
}

export default function HeroWindow({ detale }: { detale: HDetal[] }) {
  const [ref, inView] = useWidok<HTMLDivElement>();
  const ruch = useRuch();
  const [di, setDi] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [recznie, setRecznie] = useState(false); // odtworzone przyciskiem: gra też przy wyłączonym ruchu
  const [t, setT] = useState<number | null>(null); // s od startu programu; null = gotowy detal
  const [fade, setFade] = useState(false);
  const [hover, setHover] = useState<number | null>(null);
  const codeRef = useRef<HTMLOListElement>(null);

  const d = detale[di];
  const tl = useMemo(() => timeline(d.segs), [d]);
  const gra = playing && (ruch || recznie), run = inView && gra;

  // pętla odtwarzania (requestAnimationFrame); zmiana detalu z przenikaniem
  useEffect(() => {
    if (!run) return;
    let raf = 0, last = performance.now(), cur = t ?? 0, zmiana = false;
    const step = (now: number) => {
      const dt = Math.min(0.1, (now - last) / 1000); last = now;
      if (!stoi() && !zmiana) {
        cur += dt;
        if (cur >= DUR + HOLD) {
          zmiana = true;
          setFade(true);
          window.setTimeout(() => { setDi((x) => (x + 1) % detale.length); setT(0); setFade(false); }, 380);
        } else setT(cur);
      }
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [run, di]); // eslint-disable-line react-hooks/exhaustive-deps

  // pozycja w programie
  const at = t === null ? tl.total : (Math.min(t, DUR) / DUR) * tl.total;
  let si = d.segs.length - 1;
  for (let i = 0; i < d.segs.length; i++) if (tl.start[i] + d.segs[i].w > at) { si = i; break; }
  const sf = t === null ? 1 : Math.max(0, Math.min(1, (at - tl.start[si]) / d.segs[si].w));
  const curSeg = d.segs[si];
  const curPts = odcinek(curSeg.pts, 0, sf);
  const pos = curPts.at(-1)!;
  const line = t === null ? d.code.length - 1 : curSeg.line;
  const op = t === null ? d.ops.length - 1 : curSeg.op;

  // kod: bieżąca linia w polu widzenia listy (bez przewijania strony)
  useEffect(() => {
    const ol = codeRef.current, li = ol?.children[line] as HTMLElement | undefined;
    if (!ol || !li) return;
    const top = li.offsetTop - ol.clientHeight / 2 + li.clientHeight / 2;
    ol.scrollTo({ top, behavior: ruch ? "smooth" : "auto" });
  }, [line, di, ruch]);

  const lathe = d.mode === "lathe";
  const fmt = (v: number) => v.toFixed(3);
  const dro = lathe ? [["X", fmt(pos[1] * 2)], ["Z", fmt(pos[0])]] : [["X", fmt(pos[0])], ["Y", fmt(pos[1])], ["Z", fmt(pos[2])]];
  // S i F z tego samego stanu parsera co w symulatorze; w G00 obroty G96 liczą się dla końca ruchu
  const s = curSeg.s, koniecRuchu = curSeg.pts.at(-1)!, n = s && "vc" in s ? obrotyG96({ css: s.vc, maxRpm: s.max, units: "mm" }, curSeg.kind === "rapid" ? koniecRuchu[1] : pos[1]) : null;
  const tech = t === null ? [["Linia", `${line + 1}, koniec programu`]] : [["Linia", `${line + 1} ${curSeg.g}`],
    ...(!s ? [] : "vc" in s ? [["vc", `${s.vc}`, "m/min"], ...(n === null ? [] : [["n", `${Math.round(n)}`, "obr/min"]])] : [["S", `${s.n}`, "obr/min"]]),
    ["F", curSeg.f ? `${curSeg.f.v}` : "szybki", curSeg.f ? (curSeg.f.obr ? "mm/obr" : "mm/min") : ""]];
  const code = d.code;

  const pick = (k: number) => { if (k === di) return; setFade(true); window.setTimeout(() => { setDi(k); setT(gra ? 0 : null); setFade(false); }, 300); };
  const toggle = () => {
    if (gra) { setPlaying(false); return; }
    if (t === null || t >= DUR) setT(0);
    setRecznie(true); setPlaying(true);
  };

  return (
    <div ref={ref} className="hw">
      <div className="hw-glow" aria-hidden />
      <section className="hw-win" aria-label="Podgląd programu CNC">
        <header className="hw-bar">
          <span className="hw-dots" aria-hidden><i /><i /><i /></span>
          <div className="hw-tabs" role="group" aria-label="Detal">
            {detale.map((x, k) => (
              <button key={x.key} type="button" aria-pressed={k === di} onClick={() => pick(k)}>{x.name.split(" ")[0]}</button>
            ))}
          </div>
          <button type="button" className="hw-play" onClick={toggle} aria-label={gra ? "Zatrzymaj" : "Odtwórz"} title={gra ? "Zatrzymaj" : "Odtwórz"}>
            {gra ? <Pause aria-hidden /> : <Play aria-hidden />}
          </button>
        </header>

        <div className={`hw-body${fade ? " is-fade" : ""}`}>
          <ol ref={codeRef} className="hw-code" aria-label={`Program — ${d.name}, Fanuc`}>
            {code.map((c, i) => {
              const fi = i;
              return (
                <li key={i} className={`${i === line ? "is-on" : ""}${i > line ? " is-next" : ""}`}
                  onPointerEnter={(e) => { if (e.pointerType === "mouse" && fi >= 0) setHover(fi); }} onPointerLeave={() => setHover(null)}>
                  <em>{i + 1}</em><span className={c.k ? `k-${c.k}` : /^\s*[(;]/.test(c.t) ? "k-cm" : undefined}>{c.t}</span>
                </li>
              );
            })}
          </ol>

          <div className="hw-view">
            <BrylaPlotno key={d.key} d={d} seg={si} f={sf} gra={run && t !== null && t < DUR} goraca={hover} label={`${d.name} w trakcie obróbki, z torem narzędzia z programu.`} />
            <div className="hw-dro" aria-hidden><p>{tech.map(([a, v, j]) => <span key={a} data-k={a}><b>{a}</b>{v}{j && <i> {j}</i>}</span>)}</p><p>{dro.map(([a, v]) => <span key={a}><b>{a}</b>{v}</span>)}</p></div>
            <p className="hw-name"><b>{d.name}</b><span>{d.sub}</span></p>
          </div>
        </div>

        <footer className="hw-foot">
          <ol className="hw-ops" aria-label="Operacje">
            {d.ops.map((o, k) => (
              <li key={k} className={k === op ? "is-on" : k < op ? "is-done" : undefined}><b>{String(k + 1).padStart(2, "0")}</b>{o.name}<span>{o.tool}</span></li>
            ))}
          </ol>
          <Link href={d.simHref} className="hw-open">Otwórz w symulatorze<ArrowUpRight aria-hidden /></Link>
        </footer>
      </section>
    </div>
  );
}
