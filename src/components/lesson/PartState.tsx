import { Walek } from "@/components/fig-narzedzia";
import { Urwanie } from "@/components/fig-tokarka";
import { Code, Fig, mapper, T } from "@/components/fig";
import { orderOf, type Track } from "@/lib/course";
import { partFeatures } from "@/content/nauka/partstate";

/*
  Mały rysunek stanu detalu przewodniego po lekcji: co program już obrabia,
  a co dochodzi w tej lekcji (pomarańczowo). Geometria zgodna z buildup.ts.
*/

type M = ReturnType<typeof mapper>;

function reached(track: Track, lessonId: string) {
  const here = orderOf(track, lessonId);
  const feats = partFeatures[track].map((f) => ({ ...f, at: orderOf(track, f.since) }));
  const done = feats.filter((f) => f.at <= here);
  const has = (id: string) => done.some((f) => f.id === id);
  const isNew = (id: string) => done.some((f) => f.id === id && f.since === lessonId);
  const next = feats.find((f) => f.at > here);
  return { done, has, isNew, next };
}

function Notes({ done, lessonId }: { done: { label: string; since: string }[]; lessonId: string }) {
  return <>{done.map((f) => <Code key={f.label} k={f.since === lessonId ? "acc" : "con"}>{f.label}</Code>)}</>;
}

/* ---------- frezowanie: płytka 80 × 50 z góry ---------- */
function rrect(m: M, x0: number, y0: number, x1: number, y1: number, r: number) {
  return { x: m.X(x0), y: m.Y(y1), width: (x1 - x0) * m.u, height: (y1 - y0) * m.u, rx: r * m.u };
}

function MillState({ lessonId }: { lessonId: string }) {
  const { done, has, isNew, next } = reached("frezowanie", lessonId);
  const R: [number, number, number, number] = [-6, 86, -6, 56];
  const m = mapper(R, [12, 8, 336, 204]);
  const holes: [number, number][] = [[10, 10], [70, 10], [70, 40], [10, 40]];
  const cls = (id: string, base = "p-con") => (isNew(id) ? "p-acc thick" : base);
  const hole = { fill: "var(--paper)" };
  const arc = (x: number, y: number, r: number) => {
    const p = (a: number) => `${m.X(x + r * Math.cos(a))} ${m.Y(y + r * Math.sin(a))}`;
    return `M ${p(0)} A ${r * m.u} ${r * m.u} 0 1 0 ${p(-Math.PI / 2)}`;
  };
  return (
    <Fig bezOpisow id={`ps-${lessonId}`} code="XY" title={`Stan płytki po lekcji ${lessonId} — widok z góry`} h={224}
      notes={<Notes done={done} lessonId={lessonId} />}
      caption={<>Pomarańczowo — to, co program obrabia od tej lekcji. {next ? <>Następny element: {next.label} (lekcja {next.since}).</> : "Program obrabia już cały detal."}</>}>
      {(c) => (
        <g>
          {has("contour")
            ? <rect {...rrect(m, 0, 0, 80, 50, has("corners") ? 10 : 0)} style={{ fill: c.hatch }} className={isNew("contour") || isNew("corners") ? "p-acc thick" : "p-con"} />
            : <rect {...rrect(m, 0, 0, 80, 50, 0)} className="stock-out" />}
          {isNew("face") && <rect {...rrect(m, 0, 0, 80, 50, 10)} className="p-fill-acc" />}
          {has("pocket") && <rect {...rrect(m, 17, 15, 43, 35, 6)} className={`${cls("pocket")}`} style={hole} />}
          {has("circle") && <circle cx={m.X(60)} cy={m.Y(25)} r={10 * m.u} className={`${cls("circle")}`} style={hole} />}
          {holes.map(([x, y]) => (
            <g key={`${x}-${y}`}>
              {has("spot") && !has("drill") && <circle cx={m.X(x)} cy={m.Y(y)} r={3 * m.u} className={`${cls("spot")}`} style={hole} />}
              {has("drill") && <circle cx={m.X(x)} cy={m.Y(y)} r={2.5 * m.u} className={`${cls("drill")}`} style={hole} />}
              {has("tap") && <path d={arc(x, y, 3)} fill="none" className={isNew("tap") ? "p-acc" : "p-dim"} />}
            </g>
          ))}
          {has("pocket") && <T x={m.X(30)} y={m.Y(25) + 4} anchor="middle" cls="t-mut t-sm">gł. 4</T>}
          {has("circle") && <T x={m.X(60)} y={m.Y(25) + 4} anchor="middle" cls="t-mut t-sm">Ø20</T>}
          {has("drill") && <T x={m.X(14)} y={m.Y(10) + 4} cls="t-mut t-sm">{has("tap") ? "4× M6" : "4× Ø5"}</T>}
          <T x={m.X(0) - 2} y={m.Y(0) + 14} anchor="end" cls="t-acc t-b t-sm">W</T>
        </g>
      )}
    </Fig>
  );
}

/* ---------- toczenie: wałek z boku w widoku, otwór w przekroju cząstkowym ---------- */
function LatheState({ lessonId }: { lessonId: string }) {
  const { done, has, isNew, next } = reached("toczenie", lessonId);
  const R: [number, number, number, number] = [-66, 6, -24, 24];
  const m = mapper(R, [10, 8, 340, 208]);
  /* profil [z, r] od osi na czole do osi przy uchwycie */
  let prof: [number, number][];
  if (has("steps")) {
    const neck: [number, number][] = has("groove") ? [[-16, 10], [-16, 8.5], [-20, 8.5]] : [[-20, 10]];
    // po T3.3: promień R1 w narożu i zaokrąglenie R0,5 na krawędzi stopnia (jak kontur programu)
    const luk = (cz: number, cr: number, r: number, a0: number, a1: number) => Array.from({ length: 6 }, (_, i): [number, number] => { const a = ((a0 + ((a1 - a0) * i) / 5) * Math.PI) / 180; return [cz + r * Math.cos(a), cr + r * Math.sin(a)]; });
    const stopien: [number, number][] = has("radii") ? [...luk(-39, 16, 1, 270, 180), ...luk(-40.5, 17.5, 0.5, 0, 90)] : [[-40, 15], [-40, 18]];
    prof = [[0, 9], [-1, 10], ...neck, [-20, 14], [-21, 15], ...stopien, [-55, 18], [-55, 20], [-62, 20]];
  } else if (has("rough")) {
    prof = [[0, 18.2], [-54.8, 18.2], [-54.8, 20], [-62, 20]];
  } else {
    prof = [[0, 20], [-62, 20]];
  }
  /* wałek pełny w widoku; otwór osiowy w przekroju cząstkowym, urwanym w podcięciu (Z−17,5) */
  const zw = -17.5, wyr = [...prof.filter(([z]) => z > zw), [zw, 8.5]] as [number, number][];
  const otw = (s: number) => ([[-12.6, 4], [0, 4]] as [number, number][]).map(([z, r]) => `${m.X(z)} ${m.Y(s * r)}`);
  const fresh = ["rough", "steps", "radii", "groove", "hole", "face"].some(isNew);
  return (
    <Fig bezOpisow id={`ps-${lessonId}`} code="Ø" title={`Stan wałka po lekcji ${lessonId} — widok z boku`} h={224}
      notes={<Notes done={done} lessonId={lessonId} />}
      caption={<>{has("hole") ? "Wałek w widoku, przy otworze przekrój cząstkowy. " : "Wałek w widoku. "}Linia przerywana to pręt Ø40, pomarańczowa to kontur po tej lekcji. {next ? <>Następny element: {next.label} (lekcja {next.since}).</> : "Program obrabia już cały detal."}</>}>
      {(c) => (
        <g>
          <rect x={m.X(-62)} y={m.Y(20)} width={62 * m.u} height={40 * m.u} className="stock-out" />
          <Walek m={m} pts={prof} krawedzie={has("radii") ? [-1, ...(has("groove") ? [-16] : []), -20, -21, -40, -55] : undefined} cls={fresh && !isNew("hole") ? "p-acc thick" : "p-con"} />
          {has("hole") && <>
            <path d={`M ${wyr.map(([z, r]) => `${m.X(z)} ${m.Y(r)}`).join(" L ")} L ${[...wyr].reverse().map(([z, r]) => `${m.X(z)} ${m.Y(-r)}`).join(" L ")} Z`} style={{ fill: "var(--paper)", stroke: "none" }} />
            <path d={`M ${wyr.map(([z, r]) => `${m.X(z)} ${m.Y(r)}`).join(" L ")} L ${[...wyr].reverse().map(([z, r]) => `${m.X(z)} ${m.Y(-r)}`).join(" L ")} Z`} fill={c.hatch} className="p-con" style={{ stroke: "none" }} />
            <path d={`M ${wyr.map(([z, r]) => `${m.X(z)} ${m.Y(r)}`).join(" L ")} M ${wyr.map(([z, r]) => `${m.X(z)} ${m.Y(-r)}`).join(" L ")} M ${m.X(0)} ${m.Y(9)} V ${m.Y(-9)}`} className="p-con" fill="none" />
            <path d={`M ${otw(1)[1]} L ${otw(1)[0]} L ${m.X(-15)} ${m.Y(0)} L ${otw(-1)[0]} L ${otw(-1)[1]} Z`} className={isNew("hole") ? "p-acc thick" : "p-con"} style={{ fill: "var(--paper)" }} />
            <line x1={m.X(-12.6)} y1={m.Y(4)} x2={m.X(-12.6)} y2={m.Y(-4)} className="walek-kr" />
            <Urwanie x1={m.X(zw)} y1={m.Y(8.5)} x2={m.X(zw)} y2={m.Y(-8.5)} k={3} />
          </>}
          {has("thread") && [1, -1].map((s) => <line key={s} x1={m.X(-0.1)} y1={m.Y(s * 9.08)} x2={m.X(-16)} y2={m.Y(s * 9.08)} className={isNew("thread") ? "p-acc" : "p-dim"} />)}
          <line x1={m.X(-66)} y1={m.Y(0)} x2={m.X(6)} y2={m.Y(0)} className="axis-c" />
          {!has("face") && <T x={m.X(-2)} y={m.Y(22) - 2} anchor="end" cls="t-mut t-sm">czoło surowe</T>}
          {has("thread") && <T x={m.X(-8)} y={m.Y(-10) + 14} anchor="middle" cls="t-mut t-sm">M20 × 1,5</T>}
          <T x={m.X(0) + 4} y={m.Y(0) + 14} cls="t-acc t-b t-sm">W</T>
        </g>
      )}
    </Fig>
  );
}

/** Rysunek pokazuje tylko lekcja, która dodaje coś do detalu (decyzja Łukasza 2026-12-25); `zawsze` — gotowy detal w lekcji końcowej. */
export const zmieniaDetal = (track: Track, lessonId: string) => partFeatures[track].some((f) => f.since === lessonId);

export default function PartState({ track, lessonId, zawsze = false }: { track: Track; lessonId: string; zawsze?: boolean }) {
  if (!zawsze && !zmieniaDetal(track, lessonId)) return null;
  return track === "frezowanie" ? <MillState lessonId={lessonId} /> : <LatheState lessonId={lessonId} />;
}
