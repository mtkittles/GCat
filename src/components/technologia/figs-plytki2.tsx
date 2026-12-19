import type { ReactNode } from "react";
import { Fig, T } from "@/components/fig";
import { Plytka } from "@/components/fig-narzedzia";
import { katyNaroza } from "@/lib/plytka2d";
import { BreakerMap, CoatingLayers, GradeChooser, GroupNumbers } from "./interaktywne-gatunki";
import { BreakerFlow, HolderBuilder, InsertBuilder, InsertDims, PocketCheck, ProfileAccess } from "./interaktywne-plytki";

/* Płytki ISO — rysunki statyczne paczki 2026-12-15 i rejestr grafik interaktywnych działu. */

type Pt = [number, number];
const r1 = (x: number) => Math.round(x * 10) / 10;
const rad = (d: number) => (d * Math.PI) / 180;

/* ================= suma kątów: κr + ε + κr′ = 180° (płytka D w oprawce J) ================= */
export function AngleSum() {
  const tip: Pt = [150, 180], kr = 93, eps = katyNaroza("D")[0], krP = 180 - kr - eps;
  const a1 = 180 - kr, a2 = a1 - eps;
  const P = (r: number, a: number): Pt => [r1(tip[0] + r * Math.cos(rad(a))), r1(tip[1] - r * Math.sin(rad(a)))];
  const arc = (r: number, from: number, to: number) => { const p0 = P(r, from), p1 = P(r, to); return `M ${p0[0]} ${p0[1]} A ${r} ${r} 0 0 ${to > from ? 0 : 1} ${p1[0]} ${p1[1]}`; };
  const lab = (r: number, a: number, t: string, cls: string) => { const p = P(r, a); return <T x={p[0]} y={p[1] + 4} anchor="middle" cls={cls}>{t}</T>; };
  return (
    <Fig id="tks" code="κr + ε + κr′" title="Kąty przy narożu: suma 180°" h={230}
      legend={[["tool", "płytka D w oprawce J"], ["acc", "kąty przy narożu"], ["cut", "posuw"], "stock"]}
      caption={<>Kąty leżą na jednej prostej (kierunek posuwu i powierzchnia obrobiona), więc sumują się do 180°; κr = 93° (odmiana J, ISO 5608), ε = 55° (płytka D, ISO 1832).</>}>
      {(c) => (
        <g>
          <path d={`M 20 ${tip[1] - 14} H ${tip[0]} V ${tip[1]} H 340 V 222 H 20 Z`} className="p-con" fill={c.hatch} />
          <Plytka k="D" tip={tip} kier={a1 - eps / 2} s={2} cls="ins" otwor={false} />
          <line x1={tip[0]} y1={tip[1]} x2={40} y2={tip[1]} className="p-cut" markerEnd={c.a("cut")} />
          <T x={40} y={tip[1] - 22} cls="t-sm t-mut">posuw</T>
          <line x1={tip[0]} y1={tip[1]} x2={P(116, a1)[0]} y2={P(116, a1)[1]} className="p-acc" />
          <line x1={tip[0]} y1={tip[1]} x2={P(126, a2)[0]} y2={P(126, a2)[1]} className="p-acc" />
          <path d={arc(42, 180, a1)} className="p-acc thick" fill="none" />
          <path d={arc(26, a1, a2)} className="p-acc thick" fill="none" />
          <path d={arc(64, a2, 0)} className="p-acc thick" fill="none" />
          {lab(60, (180 + a1) / 2, `κr ${kr}°`, "t-sm t-mono t-b t-acc")}
          {lab(74, (a1 + a2) / 2, `ε ${eps}°`, "t-sm t-mono t-b t-acc")}
          {lab(84, a2 / 2, `κr′ ${krP}°`, "t-sm t-mono t-b t-acc")}
          <T x={P(116, a1)[0] + 6} y={P(116, a1)[1] + 4} cls="t-sm">krawędź główna</T>
          <T x={P(126, a2)[0] + 6} y={P(126, a2)[1] + 4} cls="t-sm">krawędź</T>
          <T x={P(126, a2)[0] + 6} y={P(126, a2)[1] + 18} cls="t-sm">pomocnicza</T>
        </g>
      )}
    </Fig>
  );
}

export const plytki2Figs: Record<string, () => ReactNode> = {
  "tech-lamacz-obszar": () => <BreakerMap />,
  "tech-powloka-warstwy": () => <CoatingLayers />,
  "tech-plytka-wymiary": () => <InsertDims />,
  "tech-gniazdo-plytka": () => <PocketCheck />,
  "tech-plytka-kod-budowa": () => <InsertBuilder />,
  "tech-oprawka-odmiana": () => <HolderBuilder />,
  "tech-kopiowanie-konturu": () => <ProfileAccess />,
  "tech-lamacz-praca": () => <BreakerFlow />,
  "tech-gatunek-dobor": () => <GradeChooser />,
  "tech-grupa-numer": () => <GroupNumbers />,
  "tech-katy-naroza-suma": () => <AngleSum />,
};
