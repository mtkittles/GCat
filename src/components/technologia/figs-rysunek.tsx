import type { ReactNode } from "react";
import { Fig, T } from "@/components/fig";
import { RzutSvg, SymbolMetody } from "@/components/rzuty/Arkusz";
import Rzuty3D from "@/components/rzuty/Rzuty3D";
import Zagadka from "@/components/rzuty/Zagadka";
import Bicie3D from "@/components/tolerancje3d/Bicie3D";
import Profil3D from "@/components/tolerancje3d/Profil3D";
import Relacja3D from "@/components/tolerancje3d/Relacja3D";
import Tolerancja3D from "@/components/tolerancje3d/Tolerancja3D";
import { KLOCEK, miejsce, type Metoda, type Strona } from "@/lib/rzuty";
import { RoundnessTrap } from "./interaktywne-ksztalt";
import { ShortDatum } from "./interaktywne-polozenie";

/* Rysunki działu Czytanie rysunku i artykułu o tolerancjach kształtu (2026-12-16). Rzuty liczone z bryły w lib/rzuty.ts. */

/** Ta sama część i trzy rzuty w obu metodach, z symbolem pod spodem. */
function TwoMethods() {
  const k = 0.98, g = 11, [W, H, D] = KLOCEK.w.map((v) => v * k);
  const polowa = (m: Metoda, x0: number) => {
    const ox = x0 + (m === "pierwszy" ? D + g : 0), oy = 46 + (m === "trzeci" ? D + g : 0);
    return (
      <g>
        <T x={x0} y={30} cls="t-b">{m === "pierwszy" ? "Pierwszy kąt" : "Trzeci kąt"}</T>
        {(["przod", "prawo", "gora"] as Strona[]).map((s) => {
          const [c, w] = miejsce(m, s);
          return <g key={s} transform={`translate(${Math.round(c === 0 ? ox : c < 0 ? ox - g - D : ox + W + g)} ${Math.round(w === 0 ? oy : w > 0 ? oy - g - D : oy + H + g)})`}><RzutSvg b={KLOCEK} s={s} k={k} /></g>;
        })}
        <SymbolMetody m={m} x={x0 + 24} y={156} k={1.1} />
      </g>
    );
  };
  return (
    <Fig id="rzm" title="Dwa układy tych samych rzutów" h={186}
      caption={<>Rzut główny, rzut od prawej i rzut z góry tej samej części. Symbol z tabliczki zmienia się razem z układem.</>}>
      {() => <g>{polowa("pierwszy", 26)}<line x1={186} y1={22} x2={186} y2={176} className="p-ext" />{polowa("trzeci", 212)}</g>}
    </Fig>
  );
}

export const rysunekFigs: Record<string, () => ReactNode> = {
  "tech-rzut-miska": () => <Rzuty3D />,
  "tech-rzut-metody": () => <TwoMethods />,
  "tech-rzut-zagadka": () => <Zagadka />,
  "tech-tol-prostoliniowosc": () => <Tolerancja3D rodzaj="prostoliniowosc" />,
  "tech-tol-plaskosc": () => <Tolerancja3D rodzaj="plaskosc" />,
  "tech-tol-okraglosc": () => <Tolerancja3D rodzaj="okraglosc" />,
  "tech-tol-walcowosc": () => <Tolerancja3D rodzaj="walcowosc" />,
  "tech-tol-rownoleglosc": () => <Relacja3D rodzaj="rownoleglosc" />,
  "tech-tol-prostopadlosc": () => <Relacja3D rodzaj="prostopadlosc" />,
  "tech-tol-nachylenie": () => <Relacja3D rodzaj="nachylenie" />,
  "tech-tol-pozycja": () => <Relacja3D rodzaj="pozycja" />,
  "tech-tol-wspolosiowosc": () => <Relacja3D rodzaj="wspolosiowosc" />,
  "tech-tol-symetria": () => <Relacja3D rodzaj="symetria" />,
  "tech-tol-bicie-promieniowe": () => <Bicie3D rodzaj="promieniowe" />,
  "tech-tol-bicie-osiowe": () => <Bicie3D rodzaj="osiowe" />,
  "tech-tol-profil-linii": () => <Profil3D rodzaj="linia" />,
  "tech-tol-profil-powierzchni": () => <Profil3D rodzaj="powierzchnia" />,
  "tech-tol-krotka-baza": () => <ShortDatum />,
  "tech-tol-trojkat": () => <RoundnessTrap />,
};
