import type { ReactNode } from "react";
import { Fig, Step, T, type Ctx } from "@/components/fig";
import { dlTloczkowego, doKoncowki, Dzwigniowy, GlowicaSr, Pierscien, plytkaOdOsi, Srednicowka, StronaSzczek, Tloczkowy, Zegarowy } from "@/components/fig-czujniki";
import { CzujnikKat, CzujnikOdczyt, SprawdzianDecyzja, SrednicowkaPomiar } from "@/components/figs-lazy";
import { cieciwa } from "@/lib/czujniki";
import { lamanaGwintu, M10, OTWOR, STALE_IT7, szczekowy, tloczkowy, WALEK } from "@/lib/sprawdziany";

/*
  Rysunki artykułów Czujnik zegarowy, Średnicówka i Sprawdziany (audyt, paczka 5b, 2026-12-26).
  Przyrządy w skali z fig-czujniki.tsx; wymiary i źródła w lib/czujniki.ts i lib/sprawdziany.ts.
*/
const r1 = (v: number) => Math.round(v * 10) / 10;
const pl = (v: number, d: number) => v.toFixed(d).replace(".", ",").replace("-", "−");
const Nr = ({ n, x, y, do: d }: { n: number; x: number; y: number; do: [number, number] }) => <g><line x1={x} y1={y} x2={d[0]} y2={d[1]} className="p-ext" /><Step x={x} y={y} n={n} /></g>;

/* ================= czujniki ================= */
function BudowaCzujnika() {
  const s = 2.05, x = 180, y = 104;
  return (
    <Fig id="czb" title="Czujnik zegarowy" h={246}
      marks={[<>Tarcza z podziałką, obracana razem z pierścieniem, żeby ustawić zero</>, <>Duża wskazówka, 1 mm na obrót</>, <>Mała wskazówka, liczy pełne obroty</>, <>Tuleja mocująca ⌀8</>, <>Trzpień pomiarowy</>, <>Końcówka wymienna</>, <>Kapturek, pod nim górny koniec trzpienia</>]}
      caption={<>Czujnik 0,01 mm o zakresie 10 mm w skali: obudowa ⌀57, długość 114 mm.</>}>
      {() => (
        <g>
          <Zegarowy x={x} y={y} s={s} v={0.12} n0={1} napisy />
          <Nr n={1} x={262} y={48} do={[x + 38, y - 30]} />
          <Nr n={2} x={272} y={92} do={[x + 25, y - 26]} />
          <Nr n={3} x={92} y={140} do={[x - 8, y + 24]} />
          <Nr n={4} x={250} y={180} do={[x + 8, y + 74]} />
          <Nr n={5} x={106} y={206} do={[x - 5, y + 104]} />
          <Nr n={6} x={250} y={222} do={[x + 4, y + 126]} />
          <Nr n={7} x={118} y={22} do={[x - 6, y - 78]} />
        </g>
      )}
    </Fig>
  );
}

/** Pomiar porównawczy: zero na płytkach wzorcowych, potem część pod tym samym czujnikiem. */
function Porownanie() {
  const s = 1.2, stol = 218;
  const Stan = ({ x, wys, v, t, p, cz }: { x: number; wys: number; v: number; t: string; p: string; cz: boolean }) => {
    const y = stol - 25 * s - doKoncowki(1) * s, k = x + 62;
    return <g>
      <T x={x - 62} y={16} cls="t-b">{t}</T>
      <rect x={k} y={30} width={11} height={stol - 30} className="prz-staly" /><rect x={x - 9} y={r1(y + 34 * s)} width={k - x + 14} height={11} rx={2} className="prz-ciemny" />
      <Zegarowy x={x} y={r1(y)} s={s} v={v} />
      {cz ? <rect x={x - 34} y={r1(stol - wys * s)} width={68} height={r1(wys * s)} className="p-con plyta" /> : [[0, 10], [10, 10], [20, 5]].map(([a, h]) => <rect key={a} x={x - 20} y={r1(stol - (a + h) * s)} width={40} height={h * s} className="prz-suwak" />)}
      <rect x={x - 62} y={stol} width={140} height={14} className="prz-staly" />
      <T x={x - 62} y={stol + 31} cls="t-sm">{p}</T></g>;
  };
  return (
    <Fig id="czw" title="Zero na wzorcu, potem część" h={258}
      legend={["plyta", ["frez", "płytki wzorcowe i statyw"]]}
      caption={<>Czujnik pokazuje różnicę względem wzorca. Tu część ma 25,00 − 0,03 = 24,97 mm (wartości przyjęte).</>}>
      {() => (
        <g>
          <Stan x={74} wys={25} v={0} t="1. Wzorzec 25,00" p="tarcza obrócona na 0" cz={false} />
          <Stan x={258} wys={24.97} v={-0.03} t="2. Część" p="wskazanie −0,03 mm" cz />
        </g>
      )}
    </Fig>
  );
}

function BudowaDzwigniowego() {
  const s = 2.7, x = 92, y = 124, otw = 26 * s, gora = y - otw, L = 40 * s, x0 = 26;
  const px = x + 20.9 * Math.cos((10 * Math.PI) / 180) * s, py = y - (1 + 20.9 * Math.sin((10 * Math.PI) / 180)) * s;
  return (
    <Fig id="czd" title="Czujnik dźwigniowy w otworze" h={168}
      legend={["stock"]}
      marks={[<>Końcówka z kulką ⌀2, wychyla się na boki</>, <>Oś obrotu końcówki</>, <>Korpus</>, <>Tarcza, tu widziana z krawędzi</>]}
      caption={<>Tuleja z otworem ⌀26 w przekroju. Końcówka o długości 20,9 mm w skali, kształt korpusu uproszczony.</>}>
      {(c) => (
        <g>
          <rect x={x0} y={r1(gora - 6 * s)} width={L} height={6 * s} fill={c.hatch} className="p-con" /><rect x={x0} y={y} width={L} height={6 * s} fill={c.hatch} className="p-con" />
          <path d={`M${x0} ${r1(gora)}V${y}M${x0 + L} ${r1(gora)}V${y}`} className="p-ext" /><line x1={14} x2={x0 + L + 12} y1={r1(y - otw / 2)} y2={r1(y - otw / 2)} className="axis-c" />
          <Dzwigniowy x={x} y={y} s={s} th={10} />
          <Nr n={1} x={54} y={92} do={[x - 1, y - 5]} />
          <Nr n={2} x={r1(px + 8)} y={154} do={[r1(px), r1(py + 4)]} />
          <Nr n={3} x={230} y={154} do={[218, r1(py + 8)]} />
          <Nr n={4} x={262} y={26} do={[236, r1(py - 38)]} />
        </g>
      )}
    </Fig>
  );
}

/* ================= średnicówka ================= */
function BudowaSrednicowki() {
  const s = 1.12, x = 18, y = 74;
  return (
    <Fig id="sra" title="Średnicówka czujnikowa dwupunktowa" h={156}
      marks={[<>Końcówka ruchoma, jej ruch przechodzi rurą na czujnik</>, <>Płytka centrująca, ustawia końcówki na średnicy</>, <>Kowadełko wymienne, dobrane do zakresu</>, <>Rura, głębokość pomiaru do 100 mm</>, <>Uchwyt izolujący od ciepła dłoni</>, <>Czujnik 0,001 mm</>]}
      caption={<>Średnicówka o zakresie 18–35 mm w skali, rozstaw końcówek 26 mm. Kształt głowicy i uchwytu uproszczony.</>}>
      {() => (
        <g>
          <g transform={`rotate(90 ${x} ${y})`}><Srednicowka x={x} y={y} s={s} Dm={26} cala v={0} /></g>
          <Nr n={1} x={44} y={28} do={[x + 1, y - 12]} />
          <Nr n={2} x={72} y={44} do={[x + 6, y - 12]} />
          <Nr n={3} x={44} y={122} do={[x + 2, y + 11]} />
          <Nr n={4} x={96} y={112} do={[90, y + 5]} />
          <Nr n={5} x={174} y={112} do={[170, y + 9]} />
          <Nr n={6} x={236} y={128} do={[258, y + 26]} />
        </g>
      )}
    </Fig>
  );
}

/** Po co płytka centrująca: końcówki na średnicy albo na cięciwie. */
function PlytkaCentrujaca() {
  const s = 4.7, D = 26, e = 1, L = cieciwa(D, e), y = 104;
  const Otwor = ({ x, t, off, dl, p, plytka, c }: { x: number; t: string; off: number; dl: number; p: string; plytka: number | null; c: Ctx }) => (
    <g><T x={x - 82} y={16} cls="t-b">{t}</T>
      <path d={`M${x - 80} 28H${x + 80}V180H${x - 80}ZM${x - 13 * s} ${y}a${13 * s} ${13 * s} 0 1 0 ${26 * s} 0a${13 * s} ${13 * s} 0 1 0 ${-26 * s} 0Z`} fillRule="evenodd" className="p-con plyta" />
      <line x1={x - 13 * s - 6} x2={x + 13 * s + 6} y1={y} y2={y} className="axis-c" /><line x1={x} x2={x} y1={y - 13 * s - 6} y2={y + 13 * s + 6} className="axis-c" />
      <GlowicaSr x={x} y={y + off * s} s={s} L={dl} plytka={plytka} />
      <line x1={r1(x - (dl / 2) * s)} x2={r1(x + (dl / 2) * s)} y1={y + off * s} y2={y + off * s} className="p-acc" markerStart={c.a("acc")} markerEnd={c.a("acc")} />
      <T x={x - 82} y={198} cls="t-sm">{p}</T></g>
  );
  return (
    <Fig id="srm" title="Płytka ustawia końcówki na średnicy" h={208}
      legend={["plyta", ["frez", "głowica średnicówki"], ["acc", "linia pomiaru"]]}
      caption={<>Widok wzdłuż osi otworu ⌀26. Przesunięcie 1 mm przyjęte do rachunku: końcówki mierzą cięciwę krótszą o {pl(D - L, 3)} mm.</>}>
      {(c) => <g>
        <Otwor c={c} x={90} t="Z płytką" off={0} dl={D} plytka={plytkaOdOsi(D)} p={`między końcówkami ${pl(D, 3)}`} />
        <Otwor c={c} x={272} t="Bez płytki" off={e} dl={L} plytka={null} p={`między końcówkami ${pl(L, 3)}`} />
      </g>}
    </Fig>
  );
}

function MiejscaPomiaru() {
  const s = 3.6, x = 30, y = 36, L = 30, R = 13, Z = [5, 15, 25], cx = 272, cy = 92, u = 2.7;
  return (
    <Fig id="srp" title="Trzy przekroje, dwa kierunki" h={184}
      legend={["stock", ["acc", "miejsca pomiaru"]]}
      caption={<>Otwór ⌀26 na długości 30 mm: przekroje I, II i III po 5 mm od krawędzi i w środku, w każdym kierunki A i B.</>}>
      {(c) => (
        <g>
          <T x={x - 22} y={16} cls="t-b">Przekrój wzdłuż osi</T><T x={cx - 62} y={16} cls="t-b">Widok wzdłuż osi</T>
          <rect x={x} y={y} width={6 * s} height={L * s} fill={c.hatch} className="p-con" /><rect x={x + (6 + 2 * R) * s} y={y} width={6 * s} height={L * s} fill={c.hatch} className="p-con" />
          <path d={`M${x + 6 * s} ${y}h${2 * R * s}M${x + 6 * s} ${y + L * s}h${2 * R * s}`} className="p-ext" /><line x1={x + (6 + R) * s} x2={x + (6 + R) * s} y1={y - 8} y2={y + L * s + 8} className="axis-c" />
          {Z.map((z, i) => <g key={z}><line x1={x + 6 * s} x2={x + (6 + 2 * R) * s} y1={y + z * s} y2={y + z * s} className="p-acc" markerStart={c.a("acc")} markerEnd={c.a("acc")} /><T x={x - 8} y={y + z * s + 4} anchor="end" cls="t-sm t-b">{["I", "II", "III"][i]}</T></g>)}
          <circle cx={cx} cy={cy} r={19 * u} fill={c.hatch} className="p-con" /><circle cx={cx} cy={cy} r={13 * u} className="p-con" style={{ fill: "var(--paper)" }} />
          <line x1={cx - 13 * u} x2={cx + 13 * u} y1={cy} y2={cy} className="p-acc" markerStart={c.a("acc")} markerEnd={c.a("acc")} /><line x1={cx} x2={cx} y1={cy - 13 * u} y2={cy + 13 * u} className="p-acc" markerStart={c.a("acc")} markerEnd={c.a("acc")} />
          <T x={cx + 19 * u + 8} y={cy + 4} cls="t-sm t-b">A</T><T x={cx} y={cy + 19 * u + 16} anchor="middle" cls="t-sm t-b">B</T>
        </g>
      )}
    </Fig>
  );
}

/* ================= sprawdziany ================= */
function BudowaSprawdzianow() {
  const s = 2.5, x = 12, y = 46, k = dlTloczkowego() * s, sy = 206, ss = 1.75;
  return (
    <Fig id="sdb" title="Sprawdzian tłoczkowy i szczękowy" h={262}
      legend={[["bad", "oznaczenie strony nieprzechodniej"]]}
      marks={[<>Strona przechodnia (GO), dłuższa</>, <>Strona nieprzechodnia (NO-GO), krótsza</>]}
      caption={<>Sprawdziany do otworu ⌀26 H7 i wałka ⌀26 h7. Średnice w skali, długości i kształt uchwytów przyjęte.</>}>
      {() => (
        <g>
          <T x={12} y={102} cls="t-b">Do otworu</T><Tloczkowy x={x} y={y} s={s} d={26} />
          <Nr n={1} x={118} y={80} do={[x + 28 * s, y + 10]} /><Nr n={2} x={r1(k - 48)} y={80} do={[r1(x + k - 6 * s), y + 10]} />
          <T x={12} y={252} cls="t-b">Do wałka</T>
          <StronaSzczek x={110} y={sy} s={ss} d={26} no={false} /><StronaSzczek x={250} y={sy} s={ss} d={26} no />
          <Nr n={1} x={110} y={226} do={[r1(110 + 20 * ss), sy - 4]} /><Nr n={2} x={250} y={226} do={[r1(250 + 20 * ss), sy - 4]} />
        </g>
      )}
    </Fig>
  );
}

/** Zasada Taylora na dwóch błędach kształtu: owal i wygięta oś; odchyłki powiększone. */
function ZasadaTaylora() {
  const R = 44, e = 9, A = 92, B = 268, y1 = 84, h = 92, y2 = 178, w = 10;
  const os = (t: number) => w * Math.sin(Math.PI * t), wall = (x: number, z: number) => Array.from({ length: 13 }, (_, i) => `${i ? "L" : ""}${r1(x + z * 24 + os(i / 12))} ${r1(y2 + (i / 12) * h)}`).join("");
  const Krzywy = ({ x, c }: { x: number; c: Ctx }) => <g><path d={`M${x - 56} ${y2}L${wall(x, -1)}L${x - 56} ${y2 + h}Z`} fill={c.hatch} className="p-con" /><path d={`M${x + 62} ${y2}L${wall(x, 1)}L${x + 62} ${y2 + h}Z`} fill={c.hatch} className="p-con" /></g>;
  return (
    <Fig id="sdy" title="Dlaczego przechodnia jest pełna, a nieprzechodnia dwupunktowa" h={300}
      legend={[["frez", "sprawdzian"], "stock", ["acc", "wymiar powyżej granicy"]]}
      caption={<>Odchyłki kształtu powiększone. U góry strona nieprzechodnia w owalnym otworze, na dole przechodnia w otworze o wygiętej osi.</>}>
      {(c) => (
        <g>
          <T x={A - 84} y={16} cls="t-b">Pełny NO-GO</T><T x={B - 84} y={16} cls="t-b">Dwupunktowy NO-GO</T>
          {[A, B].map((x) => <path key={x} d={`M${x - 78} 26H${x + 78}V142H${x - 78}ZM${x - R - e} ${y1}a${R + e} ${R} 0 1 0 ${2 * (R + e)} 0a${R + e} ${R} 0 1 0 ${-2 * (R + e)} 0Z`} fillRule="evenodd" className="p-con plyta" />)}
          <circle cx={A} cy={y1} r={R + 3} className="prz-szkic" />
          <path d={`M${B - R - 3} ${y1 - 7}H${B + R + 3}V${y1 + 7}H${B - R - 3}Z`} className="prz-szkic" />
          <line x1={B - R - e} x2={B + R + e} y1={y1 + 18} y2={y1 + 18} className="p-acc" markerStart={c.a("acc")} markerEnd={c.a("acc")} />
          <T x={A - 84} y={157} cls="t-sm">nie wchodzi, owal przeszedł</T><T x={B - 84} y={157} cls="t-sm">wchodzi, owal wykryty</T>
          <Krzywy x={A} c={c} /><Krzywy x={B} c={c} />
          <rect x={A - 22 + 7} y={y2 + 30} width={44} height={26} className="prz-szkic" /><rect x={A - 6 + 7} y={y2 - 10} width={12} height={40} className="prz-szkic" />
          <rect x={B - 22} y={y2 - 10} width={44} height={22} className="prz-szkic" />
          <path d={`M${B - 22} ${y2 + 12}V${y2 + h}M${B + 22} ${y2 + 12}V${y2 + h}`} className="p-cons" />
          <T x={A - 84} y={288} cls="t-sm">krótki GO przechodzi</T><T x={B - 84} y={288} cls="t-sm">GO na całą długość staje</T>
        </g>
      )}
    </Fig>
  );
}

function SprawdzianyGwintowe() {
  const s = 3, x = r1((360 - dlTloczkowego(M10.P) * 3) / 2), y = 26, k = 60, P = M10.P, y0 = 178, d2 = (M10.D - M10.D2[0]) / 2;
  const profil = (sc: number, dno: number) => lamanaGwintu(P, 4 * P, sc).map(([a, g]) => [a - P / 2, g > 0.7 ? dno : g] as const);
  const Zblizenie = ({ xx, no, c }: { xx: number; no: boolean; c: Ctx }) => {
    const X = (a: number) => r1(xx + a * k), Y = (g: number) => r1(y0 + g * k), n = lamanaGwintu(P, 5 * P).map(([a, g]) => [a - P / 2 - P / 8, g] as const);
    const sc = no ? 0.24 : 0.02, dno = no ? 0.76 : 0.92, tl = profil(sc, dno), t = Math.tan(Math.PI / 6), wsp = Math.max(sc, 0), sr = [0, P, 2 * P];
    const id = no ? "sdg-n" : "sdg-g";
    return <g>
      <defs><clipPath id={id}><rect x={xx} y={y0 - 26} width={2 * P * k - 14} height={100} /></clipPath></defs>
      <g clipPath={`url(#${id})`}>
        <path d={`M${X(-1)} ${Y(-1)}L${n.map(([a, g]) => `${X(a + P / 8)} ${Y(g)}`).join("L")}L${X(9)} ${Y(-1)}Z`} fill={c.hatch} className="p-con" />
        <path d={`M${X(-1)} ${Y(3)}L${tl.map(([a, g]) => `${X(a)} ${Y(g)}`).join("L")}L${X(9)} ${Y(3)}Z`} className="prz-szkic" />
        {sr.map((o) => { const g0 = wsp, g1 = Math.min(0.541266 * P, dno); return <path key={o} d={`M${X(o - P / 16 - g0 * t)} ${Y(g0)}L${X(o - P / 16 - g1 * t)} ${Y(g1)}M${X(o + P / 16 + g0 * t)} ${Y(g0)}L${X(o + P / 16 + g1 * t)} ${Y(g1)}`} className="prz-kraw" />; })}
        <line x1={xx} x2={xx + 2 * P * k} y1={Y(d2)} y2={Y(d2)} className="axis-c" />
      </g></g>;
  };
  return (
    <Fig id="sdg" title="Sprawdziany gwintu M10" h={270}
      legend={[["bad", "oznaczenie strony nieprzechodniej"], ["acc", "styk sprawdzianu z gwintem"], ["frez", "sprawdzian"], "stock"]}
      caption={<>U góry trzpień do gwintu wewnętrznego i pierścienie do śruby. Na dole zarys trzpienia w gwincie, linia osiowa to średnica podziałowa.</>}>
      {(c) => (
        <g>
          <Tloczkowy x={x} y={y} s={s} d={10} P={P} />
          <T x={8} y={62} cls="t-sm">GO, pełny zarys</T><T x={352} y={62} anchor="end" cls="t-sm">NO-GO, krótki</T>
          <Pierscien x={92} y={128} s={2.8} d={10} P={P} no={false} hatch={c.hatch} /><Pierscien x={268} y={128} s={2.8} d={10} P={P} no hatch={c.hatch} />
          <T x={92} y={143} anchor="middle" cls="t-sm">pierścień GO</T><T x={268} y={143} anchor="middle" cls="t-sm">pierścień NO-GO</T>
          <Zblizenie xx={8} no={false} c={c} /><Zblizenie xx={186} no c={c} />
          <T x={8} y={266} cls="t-sm">GO: boki na całej wysokości</T><T x={352} y={266} anchor="end" cls="t-sm">NO-GO: tylko środek boku</T>
        </g>
      )}
    </Fig>
  );
}

/** Położenie pól sprawdzianu względem pola H7 i h7, w µm od wymiaru 26. */
function PolaSprawdzianu() {
  const u = 6.4, um = (v: number) => (v - 26) * 1000, t = tloczkowy(OTWOR), w = szczekowy(WALEK);
  const Wykres = ({ x, y0, naz, pole, go, zuz, no }: { x: number; y0: number; naz: string; pole: readonly [number, number]; go: readonly [number, number]; zuz: number; no: readonly [number, number] }) => {
    const Y = (v: number) => r1(y0 - v * u), prost = (a: number, b: number, xx: number, sz: number, cls: string) => <rect x={xx} y={Y(b)} width={sz} height={r1((b - a) * u)} className={cls} />, z = (v: number) => (v > 0 ? "+" : "") + pl(v, 0);
    return <g>
      <T x={x} y={16} cls="t-b">{naz}</T>
      {prost(pole[0], pole[1], x + 24, 40, "p-con plyta")}{prost(go[0], go[1], x + 74, 40, "prz-suwak")}{prost(no[0], no[1], x + 74, 40, "spr-czerw")}
      <line x1={x + 20} x2={x + 118} y1={Y(0)} y2={Y(0)} className="p-ext" />
      <line x1={x + 74} x2={x + 114} y1={Y(zuz)} y2={Y(zuz)} className="p-acc thick" />
      {[pole[0], pole[1]].map((v) => <T key={v} x={x + 20} y={r1(Y(v) + 4)} anchor="end" cls="t-sm t-mono">{z(v)}</T>)}
      {[go[0], go[1], no[0], no[1], zuz].map((v) => <T key={v} x={x + 119} y={r1(Y(v) + 4)} cls="t-sm t-mono">{z(v)}</T>)}
    </g>;
  };
  return (
    <Fig id="sdp" title="Pola sprawdzianów przy ⌀26 H7 i h7" h={212}
      legend={[["plyta", "pole części"], ["frez", "strona przechodnia, nowa"], ["acc", "granica zużycia"], ["bad", "strona nieprzechodnia"]]}
      caption={<>Odchyłki od 26 mm w mikrometrach, stałe z ISO 1938-1 dla IT7 i wymiarów 18–30 mm: z = {STALE_IT7.z}, y = {STALE_IT7.y}, H = {STALE_IT7.H}.</>}>
      {() => <g>
        <Wykres x={10} y0={178} naz="Otwór ⌀26 H7" pole={[0, um(OTWOR.max)]} go={[um(t.goMin), um(t.goMax)]} zuz={um(t.zuzycie)} no={[um(t.noMin), um(t.noMax)]} />
        <Wykres x={196} y0={50} naz="Wałek ⌀26 h7" pole={[um(WALEK.min), 0]} go={[um(w.goMin), um(w.goMax)]} zuz={um(w.zuzycie)} no={[um(w.noMin), um(w.noMax)]} />
      </g>}
    </Fig>
  );
}

export const czujnikiFigs: Record<string, () => ReactNode> = {
  "tech-prz-czujnik": () => <BudowaCzujnika />, "tech-prz-czujnik-odczyt": () => <CzujnikOdczyt />, "tech-prz-czujnik-wzorzec": () => <Porownanie />, "tech-prz-czujnik-kat": () => <CzujnikKat />, "tech-prz-czujnik-dzwigniowy": () => <BudowaDzwigniowego />,
  "tech-prz-srednicowka": () => <BudowaSrednicowki />, "tech-prz-srednicowka-pomiar": () => <SrednicowkaPomiar />, "tech-prz-srednicowka-plytka": () => <PlytkaCentrujaca />, "tech-prz-srednicowka-miejsca": () => <MiejscaPomiaru />,
  "tech-prz-sprawdziany": () => <BudowaSprawdzianow />, "tech-prz-sprawdzian-decyzja": () => <SprawdzianDecyzja />, "tech-prz-sprawdzian-taylor": () => <ZasadaTaylora />, "tech-prz-sprawdzian-gwint": () => <SprawdzianyGwintowe />, "tech-prz-sprawdzian-pola": () => <PolaSprawdzianu />,
};
