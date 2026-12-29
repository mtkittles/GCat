import type { ReactNode } from "react";
import { WiertloPion } from "@/components/fig-narzedzia";

/*
  Widżet „Co robi ten kod?”: rysunek ruchu dla kodów, które prowadzą albo ustawiają narzędzie (320 × 118). Kolory jak
  w symulatorze: G00 bursztyn, G01 zieleń, G02 i G03 błękit. Pozostałe kody pokazują fragment programu z karty (`Zapis`).
*/
const grot = (x: number, y: number, a: number) => <path d="M0 0l-9-4v8z" transform={`translate(${x} ${y}) rotate(${a})`} />;
const T = ({ x, y, k, a = "middle", children }: { x: number; y: number; k?: string; a?: "start" | "middle" | "end"; children: ReactNode }) => <text x={x} y={y} textAnchor={a} className={k}>{children}</text>;
const Frez = ({ x, y, r = 13 }: { x: number; y: number; r?: number }) => <g><circle cx={x} cy={y} r={r} className="pg-frez" /><circle cx={x} cy={y} r="2" className="pg-pkt" /></g>;
const Uklad = ({ x, y, l, k }: { x: number; y: number; l: string; k?: string }) => <g><path d={`M${x} ${y}h34M${x} ${y}v-34`} className={k ?? "kr-l"} /><g className={k ? "kr-fa" : "kr-f"}>{grot(x + 40, y, 0)}{grot(x, y - 40, -90)}</g><T x={x - 7} y={y + 5} a="end" k={k ? "kr-acc" : undefined}>{l}</T></g>;

const luki = (
  <>
    {([[40, true, "G02"], [186, false, "G03"]] as const).map(([x, cw, t]) => (
      <g key={t}>
        <path d={cw ? `M${x - 24} 88H${x}` : `M${x + 80} 88H${x + 56}`} className="pv-g1" /><path d={cw ? `M${x} 88A56 56 0 0 1 ${x + 56} 32` : `M${x + 56} 88A56 56 0 0 0 ${x} 32`} className="kr-g2" />
        <g className="kr-f2">{cw ? grot(x + 19.5, 45.4, -42) : grot(x + 36.5, 45.4, -138)}</g>
        <path d={cw ? `M${x + 56} 88V32M${x + 56} 88H${x}` : `M${x} 88V32M${x} 88H${x + 56}`} className="pg-os" /><circle cx={cw ? x + 56 : x} cy={88} r="3" className="pg-pkt" />
        <Frez x={cw ? x + 56 : x} y={32} r={12} /><T x={x + 28} y={114} k="kr-kod">{t}</T>
      </g>
    ))}
  </>
);
const wiercenie = (kroki: number[]) => {
  const xs = kroki.length > 1 ? 150 : 160, pow = 50, dno = 112;
  return (
    <>
      <path d={`M40 ${pow}H280V130H40Z`} className="pg-mat" /><path d={`M${xs - 13} ${pow}h26V${dno}l-13 8-13-8z`} className="pg-wol" />
      <path d={`M40 34H280`} className="pg-os" /><T x={284} y={39} a="start">R</T><T x={284} y={124} a="start">Z</T><path d={`M${xs + 18} 120H280`} className="pg-os" />
      <WiertloPion x={xs} yTip={30} d={26} lc={60} />
      <path d={`M${xs - 34} 10V34`} className="pv-g0 pv-dash" /><g className="kr-f0">{grot(xs - 34, 34, 90)}</g>
      <path d={`M${xs - 34} 36V118`} className="pv-g1" /><g className="kr-f1">{grot(xs - 34, 120, 90)}</g>
      <path d={`M${xs + 34} 118V20`} className="pv-g0 pv-dash" /><g className="kr-f0">{grot(xs + 34, 14, -90)}</g>
      {kroki.length > 1 && kroki.map((k) => <path key={k} d={`M${xs - 40} ${k}h12`} className="kr-l" />)}
    </>
  );
};
const kompensacja = (
  <>
    <path d="M96 118V46H262V118" className="pg-mat" /><path d="M96 118V46H262V118" className="kr-kont" />
    <path d="M36 118H75" className="pv-g1 pg-tlo" /><path d="M75 118V25H283V118" className="pv-g1" /><g className="kr-f1">{grot(75, 62, -90)}{grot(196, 25, 0)}</g>
    <Frez x={75} y={90} r={21} /><path d="M75 90H96" className="kr-a" /><T x={104} y={95} a="start" k="kr-acc">D1</T><T x={192} y={74}>kontur z rysunku</T>
  </>
);
const wrzeciono = (
  <>
    {([[86, true, "M03"], [234, false, "M04"]] as const).map(([x, cw, t]) => (
      <g key={t}><Frez x={x} y={58} r={26} /><path d={cw ? `M${x - 38} 58A38 38 0 1 1 ${x + 27} 85` : `M${x + 38} 58A38 38 0 1 0 ${x - 27} 85`} className="kr-a" /><g className="kr-fa">{grot(cw ? x + 25 : x - 25, 87, cw ? 135 : 45)}</g><T x={x} y={122} k="kr-kod">{t}</T></g>
    ))}
    <T x={160} y={122}>od wrzeciona</T>
  </>
);
const wymiary = (
  <>
    <Uklad x={34} y={118} l="W" k="kr-a" /><path d="M96 96H176V40" className="pv-g1" /><circle cx={96} cy={96} r={3.5} className="pg-pkt" /><circle cx={176} cy={96} r={3.5} className="pg-pkt" /><circle cx={176} cy={40} r={3.5} className="pg-pkt" />
    <T x={188} y={54} a="start" k="kr-kod">G90 od zera W</T><T x={188} y={80} a="start" k="kr-kod">G91 od punktu</T><T x={188} y={101} a="start">poprzedniego</T>
  </>
);
const uklady = (
  <>
    <path d="M20 14H300V122H20Z" className="kr-stol" /><Uklad x={50} y={108} l="M" />
    <rect x={122} y={54} width={62} height={40} className="pg-mat" /><rect x={222} y={54} width={62} height={40} className="pg-mat" />
    <path d="M50 108L122 94M50 108L222 94" className="pg-os" /><circle cx={122} cy={94} r={4} className="kr-pa" /><circle cx={222} cy={94} r={4} className="kr-pa" /><T x={153} y={79} k="kr-kod">G54</T><T x={253} y={79} k="kr-kod">G55</T>
  </>
);

const RYS: Record<string, { r: ReactNode; opis: string }> = {
  g00: { r: <><path d="M20 74H300V126H20Z" className="pg-mat" /><path d="M60 26H250V56" className="pv-g0 pv-dash" /><g className="kr-f0">{grot(165, 26, 0)}{grot(250, 58, 90)}</g><circle cx={60} cy={26} r={3.5} className="pg-pkt" /><T x={155} y={106}>ruch nad materiałem</T></>, opis: "Szybki dojazd nad materiałem" },
  g01: { r: <><path d="M20 20H300V112H20Z" className="pg-mat" /><path d="M62 66H226" className="kr-rowek" /><path d="M62 66H226" className="pv-g1" /><g className="kr-f1">{grot(152, 66, 0)}</g><Frez x={226} y={66} /></>, opis: "Frez jedzie po prostej z posuwem roboczym" },
  g02: { r: luki, opis: "G02: łuk zgodnie z ruchem wskazówek zegara, G03: łuk przeciwnie" },
  "g40-g42": { r: kompensacja, opis: "Środek freza odsunięty od konturu o promień z rejestru D1" },
  "g54-g59": { r: uklady, opis: "Dwa zera detali na stole maszyny" },
  "g81-g83": { r: wiercenie([]), opis: "Cykl wiercenia: dojazd do R, posuw do Z, wycofanie" },
  g73: { r: wiercenie([66, 84, 102]), opis: "Wiercenie z łamaniem wióra" },
  "g90-g91": { r: wymiary, opis: "Współrzędne od zera albo od poprzedniego punktu" },
  "m03-m05": { r: wrzeciono, opis: "Kierunki obrotów wrzeciona patrząc od wrzeciona" },
};
export const KODY_Z_RYSUNKIEM = Object.keys(RYS);
export default function KodRys({ slug, zapis }: { slug: string; zapis: string[] }) {
  const f = RYS[slug];
  if (f) return <div className="kr"><svg viewBox="0 8 320 118" role="img" aria-label={f.opis} className="rys-narz pg">{f.r}</svg></div>;
  return zapis.length ? <div className="kr is-zapis"><p>W programie</p><pre>{zapis.map((l, i) => <code key={i}>{l}</code>)}</pre></div> : null;
}
