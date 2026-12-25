import type { ReactNode } from "react";
import { Dim, Fig, T, type Ctx } from "@/components/fig";
import { FrezPion } from "@/components/fig-narzedzia";

/*
  Rysunki działu Proces technologiczny (paczka PT-1): struktura procesu, baza zastępcza i sprzężona, błąd ustalenia
  w pryzmie, łańcuch wymiarowy. Styl jak figs-mocowanie.tsx: szerokość 360, materiał kreskowany, podpory jako trójkąty,
  wymiar trzymany przez obrabiarkę kolorem parametru. Proporcje poglądowe.
*/

type Pt = [number, number];
const P = (pts: Pt[]) => pts.map(([x, y], i) => `${i ? "L" : "M"} ${x.toFixed(1)} ${y.toFixed(1)}`).join(" ") + " Z";
const podpora = (x: number, y: number, k: string | number) => <path key={k} d={P([[x, y], [x - 7, y + 10], [x + 7, y + 10]])} className="cutter" />;

/* ================= struktura procesu: operacja → ustawienie → zabieg → przejście ================= */
export function ProcessTree() {
  // [poziom, nazwa poziomu, opis, wyróżnienie]
  const rows: [number, string, string, boolean?][] = [
    [0, "proces", "wałek ze stopniem i rowkiem", true],
    [1, "operacja 10", "cięcie pręta — piła"],
    [1, "operacja 20", "toczenie — tokarka CNC", true],
    [2, "ustawienie 1", "strona A w uchwycie", true],
    [3, "zabieg", "planowanie czoła"],
    [3, "zabieg", "toczenie ⌀40", true],
    [4, "przejście 1 i 2", "po jednej warstwie", true],
    [3, "zabieg", "fazowanie"],
    [2, "ustawienie 2", "strona B po przełożeniu"],
    [1, "operacja 30", "frezowanie rowka — frezarka"],
    [1, "operacja 40", "kontrola"],
  ];
  const y0 = 22, dy = 19.5, xl = (l: number) => 14 + l * 18;
  const parent = (i: number) => { for (let j = i - 1; j >= 0; j--) if (rows[j][0] < rows[i][0]) return j; return -1; };
  return (
    <Fig id="tps" title="Struktura procesu technologicznego" h={240}
      legend={[["acc", "gałąź opisana w przykładzie"], ["cons", "zależność: część składa się z…"]]}
      caption={<>Proces wałka rozpisany od operacji do przejść; jedna gałąź rozwinięta do końca, pozostałe skrócone.</>}>
      {() => (
        <g>
          {rows.map(([l], i) => {
            const p = parent(i);
            if (p < 0) return null;
            const x = xl(rows[p][0]) + 4, ya = y0 + p * dy + 4, yb = y0 + i * dy - 4;
            const acc = rows[i][3] && rows[p][3];
            return <path key={`l${i}`} d={`M ${x} ${ya} V ${yb} H ${xl(l) - 3}`} className={acc ? "p-acc" : "p-cons"} fill="none" />;
          })}
          {rows.map(([l, n, t, a], i) => (
            <g key={i}>
              <T x={xl(l)} y={y0 + i * dy} cls={`t-sm t-b${a ? " t-acc" : ""}`}>{n}</T>
              <T x={182} y={y0 + i * dy} cls="t-sm t-mut">{t}</T>
            </g>
          ))}
        </g>
      )}
    </Fig>
  );
}

/* ================= baza zastępcza i sprzężona: stopień 20 od powierzchni A ================= */
function Klocek({ x0, c }: { x0: number; c: Ctx }) {
  // klocek 60 mm (120 px), stopień 20 mm (40 px) od góry; skala 2 px/mm
  const L = x0 + 22, R = x0 + 150, S = x0 + 96, top = 62, step = 102, bot = 182;
  return (
    <g>
      <path d={P([[L, top], [S, top], [S, step], [R, step], [R, bot], [L, bot]])} fill={c.hatch} className="p-con" />
      <T x={L + 6} y={top - 6} cls="t-sm t-b">A</T>
      <T x={L + 40} y={bot + 15} cls="t-sm t-b">C</T>
      {[L + 18, R - 18].map((x, i) => podpora(x, bot, i))}
    </g>
  );
}

export function SubstituteBase() {
  return (
    <Fig id="tbw" title="Stopień 20 mm od powierzchni A — dwie bazy" h={236}
      legend={[["acc", "wymiar, który trzyma obrabiarka"], ["dim", "pozostałe wymiary"], "stock"]}
      caption={<>Konstruktor wymiaruje stopień od górnej powierzchni A; przedmiot leży na powierzchni C, proporcje poglądowe.</>}>
      {(c) => (
        <g>
          <line x1={180} y1={8} x2={180} y2={228} className="p-cons" />
          <T x={90} y={40} anchor="middle" cls="t-b">Baza zastępcza C</T>
          <T x={262} y={40} anchor="middle" cls="t-b">Baza sprzężona A</T>
          {/* baza zastępcza: A obrobiona wcześniej, narzędzie nastawione od C */}
          <Klocek x0={0} c={c} />
          <Dim c={c} x1={14} y1={182} x2={14} y2={62} label="60" lside={1} />
          <line x1={150} y1={102} x2={170} y2={102} className="p-ext" />
          <line x1={150} y1={182} x2={170} y2={182} className="p-ext" />
          <Dim c={c} x1={157} y1={182} x2={157} y2={102} label="40" cls="t-mono t-acc t-b" lside={1} />
          <line x1={96} y1={62} x2={140} y2={62} className="p-ext" />
          <Dim c={c} x1={124} y1={62} x2={124} y2={102} label="20" cls="t-mono t-mut" lside={1} />
          <T x={90} y={216} anchor="middle" cls="t-sm t-mut">20 = 60 − 40</T>
          {/* baza sprzężona: A i stopień w jednym ustawieniu */}
          <Klocek x0={180} c={c} />
          <FrezPion id="tbwf" x={300} yTip={102} d={18} lc={34} ch={16} />
          <line x1={276} y1={102} x2={309} y2={102} className="p-acc thick" />
          <line x1={312} y1={62} x2={346} y2={62} className="p-ext" />
          <line x1={330} y1={102} x2={346} y2={102} className="p-ext" />
          <Dim c={c} x1={340} y1={62} x2={340} y2={102} label="20" cls="t-mono t-acc t-b" lside={-1} />
          <T x={270} y={216} anchor="middle" cls="t-sm t-mut">A i stopień w jednym ustawieniu</T>
        </g>
      )}
    </Fig>
  );
}

/* ================= błąd ustalenia wałka w pryzmie ================= */
export function VBlockError() {
  const ax = 150, ay = 214, s = Math.SQRT1_2; // pryzma 90°
  const r1 = 62, r2 = 44;
  const c1 = ay - r1 / s, c2 = ay - r2 / s;
  return (
    <Fig id="tbp" title="Wałek w pryzmie 90° — przesunięcie osi" h={252}
      legend={[["acc", "przesunięcie osi ΔY"], "stock"]}
      caption={<>Największy i najmniejszy wałek z tolerancji średnicy oparte na tej samej pryzmie; różnicę średnic powiększono.</>}>
      {(c) => (
        <g>
          <path d={P([[ax - 110, ay - 110], [ax, ay], [ax + 110, ay - 110], [ax + 130, ay - 110], [ax + 130, ay + 14], [ax - 130, ay + 14], [ax - 130, ay - 110]])}
            fill={c.hatch} className="p-con" />
          <circle cx={ax} cy={c1} r={r1} className="holder" />
          <circle cx={ax} cy={c2} r={r2} className="p-con" fill="none" strokeDasharray="4 3" />
          <circle cx={ax} cy={c1} r={2.5} className="pt" />
          <circle cx={ax} cy={c2} r={2.5} className="pt" />
          <line x1={ax} y1={c1} x2={312} y2={c1} className="p-ext" />
          <line x1={ax} y1={c2} x2={312} y2={c2} className="p-ext" />
          <Dim c={c} x1={304} y1={c2} x2={304} y2={c1} label="ΔY" cls="t-mono t-acc t-b" lside={-1} />
          <T x={ax - r1 - 6} y={c1 - r1 + 18} anchor="end" cls="t-sm">d max</T>
          <T x={ax + 6} y={c2 + 14} cls="t-sm t-mut">d min</T>
          <T x={ax} y={ay + 30} anchor="middle" cls="t-sm t-mut">α = 90°</T>
        </g>
      )}
    </Fig>
  );
}

/* ================= łańcuch wymiarowy: A1 − A2 = X ================= */
export function DimChain() {
  const L = 60, R = 186, S = 128, top = 56, step = 96, bot = 176;
  return (
    <Fig id="tlw" title="Łańcuch wymiarowy stopnia" h={214}
      legend={[["acc", "ogniwo szukane — wymiar operacyjny"], ["dim", "ogniwa znane: A₁ i X z rysunku"], "stock"]}
      caption={<>Trzy wymiary tworzą zamknięty łańcuch; X powstaje sam, gdy obrabiarka trzyma A₁ i A₂.</>}>
      {(c) => (
        <g>
          <path d={P([[L, top], [S, top], [S, step], [R, step], [R, bot], [L, bot]])} fill={c.hatch} className="p-con" />
          {[L + 18, R - 18].map((x, i) => podpora(x, bot, i))}
          <T x={L + 6} y={top - 6} cls="t-sm t-b">A</T>
          <T x={L + 40} y={bot + 15} cls="t-sm t-b">C</T>
          <Dim c={c} x1={42} y1={bot} x2={42} y2={top} label="A₁" lside={1} />
          <line x1={R} y1={bot} x2={262} y2={bot} className="p-ext" />
          <line x1={R} y1={step} x2={262} y2={step} className="p-ext" />
          <Dim c={c} x1={250} y1={bot} x2={250} y2={step} label="A₂" cls="t-mono t-acc t-b" lside={-1} />
          <line x1={S} y1={top} x2={226} y2={top} className="p-ext" />
          <Dim c={c} x1={214} y1={top} x2={214} y2={step} label="X" cls="t-mono t-mut t-b" lside={-1} />
          <T x={300} y={110} anchor="middle" cls="t-mono t-b">X = A₁ − A₂</T>
          <T x={300} y={130} anchor="middle" cls="t-sm t-mut">A₁ zwiększa X</T>
          <T x={300} y={146} anchor="middle" cls="t-sm t-mut">A₂ zmniejsza X</T>
        </g>
      )}
    </Fig>
  );
}

export const procesTechFigs: Record<string, () => ReactNode> = {
  "tech-struktura-procesu": () => <ProcessTree />,
  "tech-baza-zastepcza": () => <SubstituteBase />,
  "tech-blad-pryzmy": () => <VBlockError />,
  "tech-lancuch-wymiarowy": () => <DimChain />,
};
