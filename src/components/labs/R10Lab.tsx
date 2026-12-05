"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { Check, Play, X } from "lucide-react";
import TactileSegmentedControl from "@/components/tactile/TactileSegmentedControl";
import CodeBlock from "@/components/CodeBlock";
import { simHref } from "@/lib/simLink";
import { PART, TOOLS, pathRadius, programG40, programG41, wrongPart, type ToolD } from "@/lib/labs/r10";

/*
  GCat Labs · R10 (pakiet I, audyt 12.2026). Jedno doświadczenie: obrys detalu a tor środka freza.
  Rysunek w milimetrach (oś Y w górę), kolory ruchu jak w symulatorze: G01 zieleń, G02/G03 błękit.
*/
type Layer = "oba" | "obrys" | "tor";
const pl = (v: number) => String(v).replace(".", ",");

/** Zaokrąglony prostokąt jako ścieżka z osobnymi odcinkami prostymi i łukami (do kolorowania wg ruchu). */
function rrect(x0: number, y0: number, x1: number, y1: number, r: number) {
  const lines = [
    `M${x0 + r} ${y0}H${x1 - r}`, `M${x1} ${y0 + r}V${y1 - r}`, `M${x1 - r} ${y1}H${x0 + r}`, `M${x0} ${y1 - r}V${y0 + r}`,
  ];
  const arcs = [
    `M${x1 - r} ${y0}A${r} ${r} 0 0 1 ${x1} ${y0 + r}`, `M${x1} ${y1 - r}A${r} ${r} 0 0 1 ${x1 - r} ${y1}`,
    `M${x0 + r} ${y1}A${r} ${r} 0 0 1 ${x0} ${y1 - r}`, `M${x0} ${y0 + r}A${r} ${r} 0 0 1 ${x0 + r} ${y0}`,
  ];
  return { lines: lines.join(""), arcs: arcs.join(""), full: `M${x0 + r} ${y0}H${x1 - r}A${r} ${r} 0 0 1 ${x1} ${y0 + r}V${y1 - r}A${r} ${r} 0 0 1 ${x1 - r} ${y1}H${x0 + r}A${r} ${r} 0 0 1 ${x0} ${y1 - r}V${y0 + r}A${r} ${r} 0 0 1 ${x0 + r} ${y0}Z` };
}

export default function R10Lab() {
  const [d, setD] = useState<ToolD>(10);
  const [layer, setLayer] = useState<Layer>("oba");
  const [prog, setProg] = useState<"g40" | "g41">("g40");
  const [pick, setPick] = useState<number | null>(null);

  const r = d / 2, R = pathRadius(d), wp = wrongPart(d);
  const part = rrect(0, 0, PART.w, PART.h, PART.r);
  const path = rrect(-r, -r, PART.w + r, PART.h + r, R);
  // narzędzie w połowie łuku prawego górnego naroża; środek naroża (70, 40)
  const cx = PART.w - PART.r, cy = PART.h - PART.r, a = Math.PI / 4;
  const tx = cx + R * Math.cos(a), ty = cy + R * Math.sin(a);
  const px = cx + PART.r * Math.cos(a), py = cy + PART.r * Math.sin(a);
  const options = useMemo(() => [PART.r, ...TOOLS.map((t) => pathRadius(t))], []);
  const src = prog === "g40" ? programG40(d) : programG41(d);
  const showPart = layer !== "tor", showPath = layer !== "obrys";

  return (
    <div className="lab">
      <div className="lab-ctl">
        <TactileSegmentedControl<string> label="Średnica freza" value={String(d)} size="sm"
          onChange={(v) => { setD(Number(v) as ToolD); setPick(null); }}
          options={TOOLS.map((t) => ({ value: String(t), label: `Frez Ø${t}` }))} />
        <TactileSegmentedControl<Layer> label="Warstwy rysunku" value={layer} onChange={setLayer} size="sm"
          options={[{ value: "oba", label: "Obrys i tor" }, { value: "obrys", label: "Obrys detalu" }, { value: "tor", label: "Tor środka" }]} />
      </div>

      <figure className="lab-fig">
        <svg viewBox="-22 -22 124 94" fontSize={3.4} role="img" aria-label={`Płytka 80 × 50 z narożami R10 i tor środka freza Ø${d}: łuki R${R}`}>
          <g transform="translate(0 50) scale(1 -1)">
            {showPart && <path d={part.full} className="lab-part" />}
            {showPath && <>
              <path d={path.lines} className="lab-g01" />
              <path d={path.arcs} className="lab-g02" />
            </>}
            {/* środek naroża i promienie */}
            <circle cx={cx} cy={cy} r={0.8} className="lab-dot" />
            {showPart && <line x1={cx} y1={cy} x2={px} y2={py} className="lab-dim" />}
            {showPath && <line x1={px} y1={py} x2={tx} y2={ty} className="lab-dim is-path" />}
            {/* frez stykający się z krawędzią */}
            <circle cx={tx} cy={ty} r={r} className="lab-tool" />
            <circle cx={tx} cy={ty} r={0.8} className="lab-tool-c" />
          </g>
          {/* opisy (układ ekranu: y w dół) */}
          {showPart && <text x={cx - 3} y={50 - cy + 9} className="lab-t">R{PART.r}</text>}
          {showPath && <text x={tx + r + 1.5} y={50 - ty - r - 1} className="lab-t is-path">R{R}</text>}
          <text x={tx + r + 1.5} y={50 - ty + 3} className="lab-t is-tool">Ø{d}</text>
          <text x={0} y={50 + 9 + r} className="lab-t is-muted">X0 Y0</text>
        </svg>
        <figcaption>
          <span><i className="lab-k is-part" aria-hidden />obrys detalu R{PART.r}</span>
          <span><i className="lab-k is-path" aria-hidden />tor środka (G01 zieleń, G02 błękit) R{R}</span>
          <span><i className="lab-k is-tool" aria-hidden />frez Ø{d}, r = {pl(r)} mm</span>
        </figcaption>
      </figure>

      <section className="lab-q" aria-labelledby="lab-q">
        <h2 id="lab-q" className="lab-h">Program bez korekcji (G40), frez Ø{d}. Jaki promień wpiszesz w bloku łuku naroża?</h2>
        <div className="lab-opts" role="radiogroup" aria-labelledby="lab-q">
          {options.map((o) => (
            <button key={o} type="button" role="radio" aria-checked={pick === o}
              className={`lab-opt${pick === o ? (o === R ? " is-ok" : " is-bad") : ""}`} onClick={() => setPick(o)}>
              R{o}{pick === o && (o === R ? <Check aria-hidden /> : <X aria-hidden />)}
            </button>
          ))}
        </div>
        {pick != null && (
          <p className={`lab-fb${pick === R ? " is-ok" : " is-bad"}`} role="status">
            {pick === R
              ? <>Tak. Przy G40 współrzędne opisują tor środka freza: naroże R{PART.r} + promień freza {pl(r)} mm = <b>R{R}</b>, a proste biegną {pl(r)} mm od krawędzi.</>
              : pick === PART.r
                ? <>R{PART.r} to promień naroża detalu. Gdyby środek freza poszedł po obrysie z rysunku, frez zebrałby {pl(r)} mm z każdej strony i zostałaby płytka <b>{wp.w} × {wp.h} z narożami R{pl(wp.r)}</b>. Tor środka ma łuk R{PART.r} + {pl(r)} = R{R}.</>
                : <>R{pick} to tor środka dla innego freza (Ø{(pick - PART.r) * 2}). Dla Ø{d} odsunięcie wynosi {pl(r)} mm, więc łuk ma R{R}.</>}
          </p>
        )}
      </section>

      <section className="lab-code" aria-labelledby="lab-code">
        <div className="lab-code-head">
          <h2 id="lab-code" className="lab-h">Ten sam kontur, dwa zapisy</h2>
          <TactileSegmentedControl<"g40" | "g41"> label="Zapis programu" value={prog} onChange={setProg} size="sm"
            options={[{ value: "g40", label: "G40 — tor środka" }, { value: "g41", label: "G41 — obrys" }]} />
        </div>
        <p className="lab-p">
          {prog === "g40"
            ? <>Bez korekcji liczysz tor sam: proste w X{pl(-r)} i X{pl(PART.w + r)}, Y{pl(-r)} i Y{pl(PART.h + r)}, łuki R{R}. Zmiana freza oznacza nowe współrzędne.</>
            : <>Z korekcją G41 piszesz obrys z rysunku (łuki R{PART.r}), a sterowanie odsuwa środek freza o wartość D1 z tabeli korekcji ({pl(r)} mm). Zmiana freza to zmiana jednej liczby w tabeli.</>}
        </p>
        <CodeBlock src={src} mode="mill" dialect="fanuc" />
        <Link className="btn ghost w-fit" href={simHref({ src, mode: "mill", name: `Labs R10 — ${prog.toUpperCase()}, Ø${d}` })}><Play aria-hidden /> Otwórz w symulatorze</Link>
      </section>
    </div>
  );
}
