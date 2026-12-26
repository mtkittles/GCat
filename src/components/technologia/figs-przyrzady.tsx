import type { ReactNode } from "react";
import { Fig, Step, T } from "@/components/fig";
import { Mikrometr, SkalaMik, Suwmiarka, X_TULEI } from "@/components/fig-przyrzady";
import { MalyOtwor, MikrometrOdczyt, SuwmiarkaAbbe, SuwmiarkaOdczyt } from "@/components/figs-lazy";
import { SUWMIARKA } from "@/lib/przyrzady";

/*
  Rysunki działu Przyrządy pomiarowe (audyt, paczka 5a, 2026-12-26). Przyrządy w skali z fig-przyrzady.tsx,
  wymiary i źródła w lib/przyrzady.ts; kształt kabłąka, głowicy i suwaka uproszczony.
*/
/** Numer z odnośnikiem do części. */
const Nr = ({ n, x, y, do: d }: { n: number; x: number; y: number; do: [number, number] }) => <g><line x1={x} y1={y} x2={d[0]} y2={d[1]} className="p-ext" /><Step x={x} y={y} n={n} /></g>;

function BudowaSuwmiarki() {
  const s = 1.32, x = 22, y = 58, v = 24;
  return (
    <Fig id="psb" title="Suwmiarka uniwersalna" h={166}
      marks={[<>Prowadnica z podziałką milimetrową</>, <>Szczęki zewnętrzne: stała i ruchoma</>, <>Szczęki wewnętrzne, do otworów i rowków</>, <>Suwak</>, <>Noniusz</>, <>Śruba blokująca suwak</>, <>Głębokościomierz, wysuwa się razem z suwakiem</>]}
      caption={<>Suwmiarka 0–150 mm w skali: długość 229 mm, szczęki zewnętrzne 40 mm, wewnętrzne 17 mm, prowadnica 16 mm.</>}>
      {() => (
        <g>
          <Suwmiarka x={x} y={y} s={s} v={v} kreski={5} />
          <Nr n={1} x={236} y={100} do={[236, y + 14 * s]} />
          <Nr n={2} x={82} y={138} do={[x + (v + 4) * s, y + 48 * s]} />
          <Nr n={3} x={42} y={16} do={[x + v * s - 3, y - 15 * s]} />
          <Nr n={4} x={150} y={26} do={[x + (v + 56) * s, y - 1]} />
          <Nr n={5} x={112} y={118} do={[x + (v + 40) * s, y + 20 * s]} />
          <Nr n={6} x={100} y={26} do={[x + (v + 36) * s, y - 7 * s]} />
          <Nr n={7} x={330} y={30} do={[x + (216 + 14) * s, y + 7 * s]} />
        </g>
      )}
    </Fig>
  );
}

/** Trzy sposoby pomiaru jedną suwmiarką: zewnętrzny, wewnętrzny i głębokość. */
function SposobySuwmiarki() {
  const s = 1.35, v = 28, y1 = 62, y2 = 222, sk = 1.16, x2 = 24, konc = x2 + (SUWMIARKA.L - SUWMIARKA.glowica) * sk, g = 26;
  return (
    <Fig id="psw" title="Trzy pomiary jedną suwmiarką" h={290}
      legend={[["acc", "powierzchnie pomiarowe"], ["stock", "przedmiot w przekroju"], "plyta"]}
      caption={<>W otworze szuka się największego wskazania, przy głębokości najmniejszego.</>}>
      {(c) => (
        <g>
          <defs><clipPath id="psw-a"><rect x={4} y={22} width={170} height={124} /></clipPath><clipPath id="psw-b"><rect x={184} y={22} width={172} height={124} /></clipPath></defs>
          <T x={8} y={16} cls="t-b">Wymiar zewnętrzny</T><T x={188} y={16} cls="t-b">Otwór</T>
          <g clipPath="url(#psw-a)"><rect x={26} y={y1 + 25 * s} width={v * s} height={26 * s} className="p-con plyta" /><Suwmiarka x={26} y={y1} s={s} v={v} on="zewn" /></g>
          <g clipPath="url(#psw-b)">
            <path d={`M190 ${y1 - 34}H${206}V${y1 - 9}H190ZM${206 + v * s} ${y1 - 34}H${206 + v * s + 16}V${y1 - 9}H${206 + v * s}Z`} fill={c.hatch} className="p-con" />
            <path d={`M206 ${y1 - 34}H${206 + v * s}M206 ${y1 - 9}H${206 + v * s}`} className="p-ext" />
            <Suwmiarka x={206} y={y1} s={s} v={v} on="wewn" /></g>
          <T x={8} y={176} cls="t-b">Głębokość</T>
          <path d={`M${konc} ${y2 - 24}H352V${y2 + 42}H${konc}V${y2 + 9 * sk + 5}H${konc + g * sk}V${y2 + 6 * sk - 5}H${konc}Z`} fill={c.hatch} className="p-con" />
          <Suwmiarka x={x2} y={y2} s={sk} v={g} on="gleb" />
          <path d={`M${konc} ${y2}V${y2 + 16 * sk}`} className="prz-kraw" />
        </g>
      )}
    </Fig>
  );
}

function BudowaMikrometru() {
  const s = 2.36, x = 40, y = 56, v = 14;
  return (
    <Fig id="pmb" title="Mikrometr zewnętrzny" h={164}
      marks={[<>Kabłąk</>, <>Kowadełko, nieruchome</>, <>Wrzeciono ze śrubą o skoku 0,5 mm</>, <>Zacisk wrzeciona</>, <>Tuleja z podziałką milimetrową</>, <>Bęben, 50 działek na obrót</>, <>Sprzęgło (grzechotka)</>, <>Nakładka izolacyjna</>]}
      caption={<>Mikrometr 0–25 mm w skali: wrzeciono ⌀6,35, bęben ⌀18, głębokość kabłąka 26 mm. Kształt kabłąka uproszczony.</>}>
      {() => (
        <g>
          <Mikrometr x={x} y={y} s={s} v={v} />
          <Nr n={1} x={14} y={134} do={[x - 5, y + 24 * s]} />
          <Nr n={2} x={52} y={20} do={[x - 3, y - 6]} />
          <Nr n={3} x={92} y={20} do={[x + 20 * s, y - 6]} />
          <Nr n={4} x={150} y={16} do={[x + 41 * s, y - 27]} />
          <Nr n={5} x={176} y={112} do={[x + (X_TULEI + 5) * s, y + 12]} />
          <Nr n={6} x={236} y={112} do={[x + (X_TULEI + v + 12) * s, y + 12]} />
          <Nr n={7} x={318} y={112} do={[x + (X_TULEI + v + 56) * s, y + 9]} />
          <Nr n={8} x={118} y={150} do={[x + 18 * s, y + 31.5 * s]} />
        </g>
      )}
    </Fig>
  );
}

/** Błąd zera do 0,01 mm: tuleja obrócona kluczykiem, bęben stoi. */
function ZeroMikrometru() {
  const s = 12, y = 108, dz = 7.8 * s * Math.sin((7.2 * Math.PI) / 180), W = 158;
  const Pole = ({ x, t, v, yy, p }: { x: number; t: string; v: number; yy: number; p: string }) => (
    <g><T x={x} y={18} cls="t-b">{t}</T>
      <SkalaMik id={`pmz${x}`} x={x} w={W} xe={x + 70} y={yy} s={s} v={v} dz={0.01} okno={[38, 146]} wyroznij />
      <T x={x} y={204} cls="t-sm">{p}</T></g>
  );
  return (
    <Fig id="pmz" title="Zerowanie obrotem tulei" h={216}
      legend={[["acc", "kreska bębna przy linii tulei"]]}
      marks={[<>Kluczyk wkłada się w otwór z tyłu tulei i obraca tuleję, aż jej linia stanie na zerze bębna.</>]}
      caption={<>Powierzchnie pomiarowe zamknięte sprzęgłem, błąd zera +0,01 mm. Bęben stoi, przesuwa się tylko linia tulei.</>}>
      {(c) => (
        <g>
          <Pole x={12} t="Przed" v={0.01} yy={y} p="wskazuje 0,01 mm" />
          <Pole x={190} t="Po" v={0} yy={y + dz} p="wskazuje 0,00 mm" />
          <path d={`M212 ${y - 34}V${r1(y + dz - 6)}`} className="p-acc" markerEnd={c.a("acc")} /><Step x={212} y={y - 44} n={1} />
        </g>
      )}
    </Fig>
  );
}
const r1 = (v: number) => Math.round(v * 10) / 10;

/** Zasada Abbego: gdzie leży podziałka, a gdzie mierzony wymiar. */
function PorownanieAbbe() {
  const ss = 1.5, sx = 30, sy = 60, d = 24, ms = 2.36, mx = 40, my = 212, ys = sy + 16 * ss, yp = sy + 44 * ss;
  return (
    <Fig id="pao" title="Podziałka obok wymiaru i na jego osi" h={312}
      legend={[["s2", "oś podziałki"], ["acc", "oś pomiaru"], "plyta"]}
      caption={<>W suwmiarce podziałka leży w odległości S od mierzonego wymiaru. W mikrometrze śruba i wymiar są na jednej osi.</>}>
      {(c) => (
        <g>
          <T x={8} y={16} cls="t-b">Suwmiarka</T>
          <defs><clipPath id="pao-k"><rect x={4} y={20} width={352} height={130} /></clipPath></defs>
          <g clipPath="url(#pao-k)"><circle cx={sx + (d / 2) * ss} cy={yp} r={(d / 2) * ss} className="p-con plyta" /><Suwmiarka x={sx} y={sy} s={ss} v={d} /></g>
          <line x1={6} x2={352} y1={ys} y2={ys} className="p-s2" strokeDasharray="7 4" /><line x1={6} x2={250} y1={yp} y2={yp} className="p-acc" strokeDasharray="7 4" />
          <line x1={228} x2={228} y1={ys} y2={yp} className="p-dim" markerStart={c.a("dim")} markerEnd={c.a("dim")} /><T x={236} y={r1((ys + yp) / 2 + 4)} cls="t-b">S</T>
          <T x={8} y={174} cls="t-b">Mikrometr</T>
          <circle cx={mx + (d / 2) * ms * 0.7} cy={my} r={(d / 2) * ms * 0.7} className="p-con plyta" /><Mikrometr x={mx} y={my} s={ms} v={d * 0.7} />
          <line x1={6} x2={352} y1={my - 1.2} y2={my - 1.2} className="p-s2" strokeDasharray="7 4" /><line x1={6} x2={352} y1={my + 1.2} y2={my + 1.2} className="p-acc" strokeDasharray="7 4" />
          <T x={352} y={252} anchor="end" cls="t-sm">S = 0</T>
        </g>
      )}
    </Fig>
  );
}

export const przyrzadyFigs: Record<string, () => ReactNode> = {
  "tech-prz-suwmiarka": () => <BudowaSuwmiarki />, "tech-prz-suw-odczyt": () => <SuwmiarkaOdczyt />, "tech-prz-suw-sposoby": () => <SposobySuwmiarki />,
  "tech-prz-suw-abbe": () => <SuwmiarkaAbbe />, "tech-prz-suw-otwor": () => <MalyOtwor />,
  "tech-prz-mikrometr": () => <BudowaMikrometru />, "tech-prz-mik-odczyt": () => <MikrometrOdczyt />, "tech-prz-mik-zero": () => <ZeroMikrometru />, "tech-prz-abbe": () => <PorownanieAbbe />,
};
