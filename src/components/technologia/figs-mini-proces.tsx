import type { ReactNode } from "react";
import { FrezPion, Plytka } from "@/components/fig-narzedzia";
import Strz from "@/components/sily/Strz";
import type { Pkt } from "@/lib/metody";
import { Kr, krzywa, L, luk, Mat, Mini, Napis, Obrot, ObrotP, Os, Wym } from "./mini-wspolne";
import { Glowny, n2, P, Posuw } from "./schematy-metod";

/* Miniatury działów Podstawy, Proces skrawania, Proces technologiczny i Strategie (audyt 2026-12-25, paczka 3b). Zasady w mini-wspolne.tsx. */

/* ================= Podstawy ================= */
const Skrawanie = () => (
  <Mini id="p-czym" title="Ostrze zdejmuje warstwę i powstaje wiór">{(c) => <g>
    <Mat c={c} d="M20 132H300V168H20Z" /><path d="M20 96H122L150 132H20Z" className="met-wior-f" />
    <path d="M150 132L164 76C172 40 140 14 106 28L112 52C130 44 140 58 134 76L122 96Z" className="met-wior-f" />
    <path d={P([[150, 132], [176, 28], [262, 28], [262, 118]])} className="cutter" /><Kr d="M164 76L150 132L190 127" /><Posuw c={c} d="M250 72H204" />
  </g>}</Mini>
);
const ziarna = (cx: number, cy: number, r: number) => Array.from({ length: 22 }, (_, i) => { const a = (i / 22) * Math.PI * 2 + (i % 3) * 0.05; return [cx + r * Math.cos(a), cy + r * Math.sin(a)] as Pkt; });
const Metody = () => (
  <Mini id="p-metody" title="Ostrze, ziarno ścierne i wyładowanie elektryczne">{(c) => <g>
    <Mat c={c} d={P([[14, 112], [46, 112], [58, 128], [102, 128], [102, 166], [14, 166]])} /><path d={P([[58, 128], [70, 40], [102, 40], [102, 122]])} className="cutter" /><Kr d="M66 70L58 128L84 125" />
    <Mat c={c} d="M116 126H204V166H116Z" /><circle cx={160} cy={78} r={46} className="holder" /><circle cx={160} cy={78} r={10} className="hole" />{ziarna(160, 78, 43).map(([x, y], i) => <path key={i} d={`M${n2(x - 3.4)} ${n2(y + 2.6)}L${n2(x)} ${n2(y - 3.6)}L${n2(x + 3.4)} ${n2(y + 2.6)}Z`} className="met-plytka" />)}
    <Mat c={c} d={P([[218, 100], [234, 100], [234, 132], [290, 132], [290, 100], [306, 100], [306, 166], [218, 166]])} /><path d="M242 24H282V116H242Z" className="cutter" />
    {[250, 262, 274].map((x) => <path key={x} d={`M${x} 116L${x - 3} 121H${x + 3}L${x} 131`} className="met-iskra gruba" />)}
  </g>}</Mini>
);
const Rozpoznaj = () => (
  <Mini id="p-rozpoznaj" title="Jaki zabieg wykonał tę powierzchnię?">{(c) => <g>
    <Mat c={c} d="M28 92H78V166H28Z" /><Mat c={c} d="M146 92H214V166H146Z" /><Mat c={c} d="M234 92H292V166H234Z" />
    <Os d="M112 80V174" /><Os d="M224 80V174" /><Kr d="M146 92H214" /><Kr d="M78 92V166M146 92V166" /><Kr d="M214 92V166M234 92V166" />
    <Napis x={112} y={70} px={30} acc>?</Napis><Napis x={180} y={70} px={30} acc>?</Napis><Napis x={224} y={70} px={30} acc>?</Napis>
  </g>}</Mini>
);
const Toczenie = () => (
  <Mini id="p-toczenie" title="Obraca się przedmiot, nóż przesuwa się wzdłuż i w poprzek osi">{(c) => <g>
    <path d="M10 22H46V138H10Z" className="holder" /><path d="M46 28H74V48H46ZM46 112H74V132H46Z" className="cutter" /><Mat c={c} d={P([[46, 48], [170, 48], [170, 60], [276, 60], [276, 100], [170, 100], [170, 112], [46, 112]])} /><Os d="M4 80H312" />
    <path d={P([[184, 122], [232, 114], [286, 136], [286, 174], [176, 174]])} className="holder" /><Plytka k="C" tip={[170, 100]} kier={-45} s={3.2} /><Kr d="M170 100L173 120" />
    <Posuw c={c} d="M154 136H98" /><Posuw c={c} d="M302 168V122" /><ObrotP c={c} x={290} y={80} r={22} />
  </g>}</Mini>
);
const Frezowanie = () => (
  <Mini id="p-frezowanie" title="Obraca się frez, a przedmiot i narzędzie zbliżają się posuwem">{(c) => <g>
    <Mat c={c} d={`${L([[20, 112], [160, 112], ...luk(160, 68, 44, -90, -6)])}H300V168H20Z`} />
    <circle cx={160} cy={68} r={44} className="cutter" /><circle cx={160} cy={68} r={20} className="holder" />{[-20, 70, 160, 250].map((a) => <path key={a} d={L([luk(160, 68, 22, a, a)[0], luk(160, 68, 44, a - 16, a - 16)[0]])} className="met-rowek" />)}
    <Kr d={L(luk(160, 68, 44, -90, -6))} /><Glowny c={c} d={L(luk(160, 68, 32, 165, 25))} /><Posuw c={c} d="M222 40H280" />
  </g>}</Mini>
);

/* ================= Proces skrawania ================= */
const U: Pkt = [0.243, -0.97];
const Wior0 = () => {
  const w = (p: Pkt, k: number): Pkt => [p[0] + U[0] * k, p[1] + U[1] * k], a: Pkt = [150, 132], b: Pkt = [116, 102];
  return <Mini id="s-wior" title="Siatka na materiale odkształca się w wiór">{(c) => <g>
    <Mat c={c} d="M20 132H300V168H20Z" /><path d={P([[20, 102], b, a, [20, 132]])} className="p-con" style={{ fill: "var(--paper)" }} />{[36, 52, 68, 84, 100].map((x) => <path key={x} d={`M${x} 102V132`} className="p-dim" />)}<path d="M20 117H133" className="p-dim" />
    <path d={P([a, b, w(b, 92), w(a, 92)])} className="met-wior-f" />{[10, 20, 30, 40, 50, 60, 70, 80].map((k) => <path key={k} d={L([w(a, k), w(b, k)])} className="p-dim" />)}
    <path d={P([a, [176, 28], [270, 28], [270, 116]])} className="cutter" /><Kr d={L([a, b])} />
  </g>}</Mini>;
};
const wycinek = (cx: number, cy: number, r: number, g: number, a0: number, a1: number) => P([...luk(cx, cy, r, a0, a1), ...luk(cx, cy, r - g, a1, a0)]);
const Postacie = () => (
  <Mini id="s-postacie" title="Wiór śrubowy, zwarty i elementowy">{() => <g>
    {Array.from({ length: 9 }, (_, i) => <ellipse key={i} cx={32 + i * 15} cy={58} rx={11} ry={32} className="p-acc thick" fill="none" />)}
    <path d={wycinek(224, 46, 26, 11, 20, 300)} className="met-wior-f" /><path d={wycinek(284, 62, 22, 9, 120, 390)} className="met-wior-f" /><path d={wycinek(236, 104, 21, 9, -60, 210)} className="met-wior-f" />
    {([[40, 130, 0], [72, 148, 30], [104, 128, 62], [136, 150, 12], [58, 164, 75], [108, 162, 40], [166, 132, 20], [164, 164, 55]] as const).map(([x, y, a], i) => <path key={i} d="M-9 -6L7 -8L10 5L-5 8Z" transform={`translate(${x} ${y}) rotate(${a})`} className="met-wior-f" />)}
  </g>}</Mini>
);
const Sily = () => (
  <Mini id="s-sily" title="Trzy składowe siły działające na nóż">{(c) => <g>
    <Mat c={c} d={P([[16, 14], [304, 14], [304, 62], [150, 62], [150, 112], [16, 112]])} /><Os d="M6 24H314" />
    <path d={P([[150, 62], [150, 122], [222, 132], [234, 74]])} className="cutter" /><Kr d="M150 62V112" />
    <Strz od={[186, 96]} w={[82, 0]} k="f" gr={4} /><Strz od={[186, 96]} w={[0, 62]} k="p" gr={4} /><g className="sf-c"><circle cx={186} cy={96} r={11} style={{ fill: "var(--paper)" }} className="sf-l" strokeWidth={3} /><path d="M179 89L193 103M193 89L179 103" className="sf-l" strokeWidth={3} /></g>
    {([["f", 280, 101, "Ff"], ["p", 204, 162, "Fp"], ["c", 204, 84, "Fc"]] as const).map(([k, x, y, t]) => <g key={k} className={`sf-${k}`}><text x={x} y={y} textAnchor="start" className="sf-t" style={{ fontSize: "17px" }}>{t}</text></g>)}
  </g>}</Mini>
);
const Cieplo = () => (
  <Mini id="s-cieplo" title="Najcieplej jest przy styku wióra z ostrzem">{(c) => <g>
    <Mat c={c} d={P([[20, 98], [120, 98], [150, 132], [300, 132], [300, 168], [20, 168]])} /><path d={P([[150, 132], [120, 98], [142, 20], [178, 20]])} style={{ fill: "var(--paper)" }} className="p-con" /><path d={P([[150, 132], [178, 20], [270, 20], [270, 116]])} className="cutter" />
    <g transform="rotate(14 160 96)">{([[60, 66, 0.14], [42, 50, 0.22], [26, 35, 0.34], [12, 20, 0.75]] as const).map(([rx, ry, o]) => <g key={rx}><ellipse cx={160} cy={96} rx={rx} ry={ry} style={{ fill: "var(--accent)", opacity: o }} /><ellipse cx={160} cy={96} rx={rx} ry={ry} className="p-acc" fill="none" /></g>)}</g>
  </g>}</Mini>
);
const Narost = () => (
  <Mini id="s-narost" title="Narost na krawędzi ostrza">{(c) => <g>
    <Mat c={c} d={P([[16, 78], [104, 78], [126, 134], [304, 134], [304, 168], [16, 168]])} /><path d="M104 78L126 134C122 100 140 86 158 78L174 14H122C126 42 122 62 104 78Z" className="p-con" style={{ fill: "var(--paper)" }} />
    <path d={P([[146, 120], [176, 12], [286, 12], [286, 104]])} className="cutter" /><path d="M146 122H304" className="p-cons" />
    <path d="M128 136C114 126 118 104 134 92C146 83 160 72 158 78L146 120L160 119C152 130 140 142 128 136Z" className="met-plytka" />
  </g>}</Mini>
);
const Zuzycie = () => {
  const dol = krzywa((x) => 88 + 5 * Math.sin(x * 0.11) + 3 * Math.sin(x * 0.37 + 1), 30, 226, 4);
  return <Mini id="s-zuzycie" title="Pas zużycia na powierzchni przyłożenia">{(c) => <g>
    <path d={P([[30, 46], [70, 16], [266, 16], [226, 46]])} className="holder" /><path d="M30 46H226V166H30Z" className="cutter" /><path d={P([[226, 46], [266, 16], [266, 136], [226, 166]])} className="holder" />
    <path d={P([[30, 46], [226, 46], ...[...dol].reverse()])} className="met-plytka" /><path d="M226 46H296M230 88H296" className="p-ext" /><Wym c={c} d="M288 46V88" /><Napis x={286} y={112} px={17} acc>VB</Napis>
  </g>}</Mini>;
};
const Trwalosc = () => {
  const f = (x: number) => 156 - 3900 / (x - 22);
  return <Mini id="s-trwalosc" title="Większa prędkość, krótsza trwałość krawędzi">{(c) => <g>
    <path d="M44 156H304" className="p-dim" markerEnd={c.a("dim")} /><path d="M44 156V16" className="p-dim" markerEnd={c.a("dim")} /><Napis x={24} y={32} px={17}>T</Napis><Napis x={292} y={176} px={17}>vc</Napis>
    <Kr d={L(krzywa(f, 54, 290, 3))} />{[86, 186].map((x) => <g key={x}><path d={`M${x} 156V${n2(f(x))}H44`} className="p-cons" /><circle cx={x} cy={n2(f(x))} r={6} className="mz-on" /></g>)}
  </g>}</Mini>;
};
const Drgania = () => {
  const po = krzywa((x) => 122 + 8 * Math.sin((x - 154) * 0.21), 154, 300), przed = krzywa((x) => 86 + 6 * Math.sin(x * 0.21 + 2), 20, 140);
  return <Mini id="s-drgania" title="Drgające ostrze zostawia falę na powierzchni">{(c) => <g>
    <Mat c={c} d={P([...przed, [154, 122], ...po, [300, 168], [20, 168]])} /><path d={P([[154, 122], [166, 16], [222, 16], [222, 90]])} className="cutter" /><path d={P([[154, 114], [166, 8], [222, 8], [222, 82]])} className="p-cons" /><Kr d={L(po)} /><Wym c={c} d="M252 32V88" acc />
  </g>}</Mini>;
};
const Chlodzenie = () => (
  <Mini id="s-chlodzenie" title="Strumień cieczy trafia w strefę skrawania">{(c) => <g>
    <Mat c={c} d={P([[24, 142], [146, 142], [146, 100], [296, 100], [296, 170], [24, 170]])} /><path d={P([[226, 32], [240, 56], [146, 122], [146, 92]])} className="cie-k" opacity={0.75} /><path d={P([[220, 24], [262, 4], [282, 38], [240, 62]])} className="holder" />
    <FrezPion id="mnch" x={110} yTip={142} d={72} lc={86} ch={38} dCh={50} /><Kr d="M74 142H146V100" /><Obrot c={c} x={110} y={28} r={32} />
  </g>}</Mini>
);
const Refraktometr = () => (
  <Mini id="s-refraktometr" title="Granica w refraktometrze pokazuje stężenie">{() => <g>
    <path d={P(luk(112, 90, 74, -11, 191))} className="cdo-w" /><circle cx={112} cy={90} r={74} className="p-con" fill="none" />{[-54, -40, -26, -12, 2, 16, 30, 44, 58].map((d, i) => <path key={d} d={`M112 ${90 + d}H${112 + (i % 2 ? 12 : 22)}`} className="p-con" />)}
    <Kr d="M39 104H185" /><path d="M250 44C268 74 280 90 280 108A30 30 0 0 1 220 108C220 90 232 74 250 44Z" className="cdo-w" /><path d="M250 44C268 74 280 90 280 108A30 30 0 0 1 220 108C220 90 232 74 250 44Z" className="p-con" fill="none" />
  </g>}</Mini>
);
const Diagnostyka = () => (
  <Mini id="s-diagnostyka" title="Od objawu przez pytania do kontroli">{() => <g>
    <path d="M74 90L148 48M148 48L246 24M148 48L246 68M148 132L246 156" className="p-con" fill="none" /><Kr d="M74 90L148 132L246 112" />
    <circle cx={52} cy={90} r={30} className="p-con" style={{ fill: "var(--paper)" }} /><Napis x={52} y={101} px={32} acc>?</Napis>
    <circle cx={148} cy={48} r={12} className="holder" /><circle cx={148} cy={132} r={12} className="mz-on" />{[24, 68, 156].map((y) => <path key={y} d={`M246 ${y - 14}H296V${y + 14}H246Z`} className="holder" />)}
    <path d="M246 98H296V126H246Z" className="p-fill-acc" /><path d="M246 98H296V126H246Z" className="p-acc" fill="none" /><Kr d="M260 112L268 120L284 104" />
  </g>}</Mini>
);

/* ================= Proces technologiczny ================= */
const Struktura = () => (
  <Mini id="t-struktura" title="Proces, operacja, zabieg, przejście">{() => <g>
    {(["proces", "operacja", "zabieg", "przejście"] as const).map((t, i) => { const x = 22 + i * 34, y = 14 + i * 40; return <g key={t}>{i > 0 && <path d={`M${x - 20} ${y - 8}V${y + 16}H${x}`} className="p-con" fill="none" />}<path d={`M${x} ${y}H300V${y + 32}H${x}Z`} className={i === 3 ? "p-fill-acc" : "holder"} />{i === 3 && <path d={`M${x} ${y}H300V${y + 32}H${x}Z`} className="p-acc" fill="none" />}<Napis x={x + 14} y={y + 22} px={17} a="start" acc={i === 3}>{t}</Napis></g>; })}
  </g>}</Mini>
);
const Baza = ({ x, y, k, t }: { x: number; y: number; k: "lewo" | "dol"; t: string }) => { const s = k === "lewo" ? -1 : 0, q = k === "dol" ? 1 : 0; return <g><path d={k === "lewo" ? `M${x} ${y - 8}L${x - 13} ${y}L${x} ${y + 8}Z` : `M${x - 8} ${y}L${x} ${y + 13}L${x + 8} ${y}Z`} className="mz-on" /><path d={`M${x + s * 13} ${y + q * 13}L${x + s * 24} ${y + q * 22}`} className="p-con" /><rect x={k === "lewo" ? x - 50 : x - 13} y={k === "lewo" ? y - 13 : y + 20} width={26} height={24} className="p-con" style={{ fill: "var(--paper)" }} /><Napis x={k === "lewo" ? x - 37 : x} y={k === "lewo" ? y + 5 : y + 38} px={17}>{t}</Napis></g>; };
const Bazy = () => (
  <Mini id="t-bazy" title="Wymiary otworu liczone od dwóch baz">{(c) => <g>
    <Mat c={c} d="M84 14H262V122H84Z" /><circle cx={194} cy={58} r={20} className="hole" /><Os d="M194 28V88M164 58H224" /><Kr d="M84 14V122H262" />
    <Baza x={84} y={90} k="lewo" t="A" /><Baza x={232} y={122} k="dol" t="B" /><path d="M194 84V152M84 126V152M228 58H298" className="p-ext" /><Wym c={c} d="M84 146H194" /><Wym c={c} d="M290 58V122" /><path d="M266 122H298" className="p-ext" />
  </g>}</Mini>
);
const Ustalanie = () => (
  <Mini id="t-ustalanie" title="Większa średnica w pryzmie przesuwa oś przedmiotu">{(c) => <g>
    <path d={P([[56, 100], [102, 100], [160, 158], [218, 100], [264, 100], [264, 172], [56, 172]])} className="holder" /><circle cx={160} cy={102.8} r={39} fill={c.hatch} className="p-con" /><circle cx={160} cy={77.4} r={57} className="p-acc" fill="none" strokeDasharray="6 4" />
    <path d="M160 102.8H296M160 77.4H296" className="p-ext" /><circle cx={160} cy={102.8} r={4} className="pt" /><circle cx={160} cy={77.4} r={5} className="mz-on" /><path d="M286 52V74" className="p-acc" markerEnd={c.a("acc")} /><path d="M286 128V106" className="p-acc" markerEnd={c.a("acc")} />
  </g>}</Mini>
);
const Lancuch = () => (
  <Mini id="t-lancuch" title="Dwa wymiary wykonywane i wymiar wynikowy">{(c) => <g>
    <Mat c={c} d={P([[36, 14], [196, 14], [196, 46], [284, 46], [284, 88], [36, 88]])} /><path d="M36 92V166M196 50V126M284 92V166" className="p-ext" />
    <Wym c={c} d="M36 118H196" /><Napis x={116} y={112} px={16}>A1</Napis><Wym c={c} d="M36 158H284" /><Napis x={160} y={152} px={16}>A2</Napis><Wym c={c} d="M196 118H284" acc /><Napis x={240} y={112} px={16} acc>N</Napis>
  </g>}</Mini>
);
const walekSt = (y: number, d = 0): Pkt[] => [[44 - d, y - 14 - d], [118 - d, y - 14 - d], [118 - d, y - 28 - d], [204 + d, y - 28 - d], [204 + d, y - 14 - d], [276 + d, y - 14 - d], [276 + d, y + 14 + d], [204 + d, y + 14 + d], [204 + d, y + 28 + d], [118 - d, y + 28 + d], [118 - d, y + 14 + d], [44 - d, y + 14 + d]];
const Polfabrykat = () => (
  <Mini id="t-polfabrykat" title="Ten sam wałek z pręta i z odkuwki">{(c) => <g>
    <path d="M38 12H282V80H38Z" className="allow" /><path d={P(walekSt(46))} style={{ fill: "var(--paper)" }} /><Mat c={c} d={P(walekSt(46))} /><Os d="M26 46H294" />
    <path d={P(walekSt(134, 6))} className="allow" /><path d={P(walekSt(134))} style={{ fill: "var(--paper)" }} /><Mat c={c} d={P(walekSt(134))} /><Os d="M26 134H294" />
  </g>}</Mini>
);
const Naddatki = () => (
  <Mini id="t-naddatki" title="Naddatek zdejmowany w kolejnych operacjach">{(c) => <g>
    <Mat c={c} d="M20 112H300V168H20Z" /><path d={P([...krzywa((x) => 30 + 5 * Math.sin(x * 0.5) + 3 * Math.sin(x * 1.3), 20, 96, 3), [96, 72], [20, 72]])} className="allow" /><path d="M20 72H170V98H20Z" className="allow" /><path d="M20 98H240V112H20Z" className="allow" /><Kr d="M20 112H300" />
    <Posuw c={c} d="M136 32V64" /><Posuw c={c} d="M206 58V90" /><Posuw c={c} d="M270 74V106" />
  </g>}</Mini>
);
const Pasowanie = () => (
  <Mini id="t-pasowanie" title="Przedział tolerancji otworu nad linią zerową, wałka pod nią">{() => <g>
    <path d="M70 52H156V96H70Z" className="p-fill-acc" /><path d="M70 52H156V96H70Z" className="p-acc thick" fill="none" /><path d="M184 112H270V140H184Z" className="p-fill-s2" /><path d="M36 96H300" className="p-con" />
    <Napis x={24} y={102} px={18}>0</Napis><Napis x={113} y={82} px={24} acc>H7</Napis><Napis x={227} y={134} px={22}>g6</Napis>
  </g>}</Mini>
);
const Dokladnosc = () => (
  <Mini id="t-dokladnosc" title="Szerokość tolerancji IT12, IT9 i IT6 w jednej skali">{() => <g>
    {([["IT12", 210, 34], ["IT9", 52, 90], ["IT6", 13, 146]] as const).map(([t, w, y], i) => <g key={t}><path d={`M${n2(190 - w / 2)} ${y - 17}h${w}v34h${-w}Z`} className={i === 2 ? "mz-on" : "p-fill-acc"} />{i < 2 && <path d={`M${n2(190 - w / 2)} ${y - 17}h${w}v34h${-w}Z`} className="p-acc" fill="none" />}<Napis x={20} y={y + 6} px={17} a="start" acc={i === 2}>{t}</Napis></g>)}<Os d="M190 8V172" />
  </g>}</Mini>
);
const Cieplna = () => (
  <Mini id="t-cieplna" title="Hartowanie i odpuszczanie w czasie">{(c) => <g>
    <path d="M40 160H306" className="p-dim" markerEnd={c.a("dim")} /><path d="M40 160V14" className="p-dim" markerEnd={c.a("dim")} /><Napis x={22} y={30} px={17}>T</Napis><Napis x={300} y={148} px={17}>t</Napis>
    <path d="M46 154L92 38H140L152 154Z" className="p-fill-acc" /><path d="M172 154L198 104H250L284 154Z" className="p-fill-s2" /><path d="M172 154L198 104H250L284 154" className="p-s2 thick" /><Kr d="M46 154L92 38H140L152 154H172" />
  </g>}</Mini>
);
const Dokumenty = () => (
  <Mini id="t-dokumenty" title="Karta technologiczna i rysunek operacyjny">{(c) => <g>
    <path d="M136 14H290V138H136Z" className="holder" /><path d="M34 34H222V168H34Z" className="p-con" style={{ fill: "var(--paper)" }} /><path d="M34 34H222V56H34Z" className="mz-on" />
    <Mat c={c} d={P([[56, 80], [104, 80], [104, 72], [152, 72], [152, 80], [200, 80], [200, 98], [152, 98], [152, 106], [104, 106], [104, 98], [56, 98]])} /><Os d="M46 89H210" /><path d="M34 118H222M34 134H222M34 150H222M62 118V168M168 118V168" className="p-dim" />
  </g>}</Mini>
);
const Projekt = () => (
  <Mini id="t-projekt" title="Od pręta do gotowego wałka">{(c) => <g>
    <Mat c={c} d="M14 58H86V122H14Z" /><Os d="M6 90H94" /><Posuw c={c} d="M96 90H118" />
    <path d="M126 58H198V122H126Z" className="p-cons" fill="none" /><Mat c={c} d={P([[126, 74], [146, 74], [146, 62], [178, 62], [178, 74], [198, 74], [198, 106], [178, 106], [178, 118], [146, 118], [146, 106], [126, 106]])} /><Os d="M118 90H206" /><Posuw c={c} d="M208 90H230" />
    <Mat c={c} d={P([[238, 82], [242, 78], [258, 78], [258, 68], [261, 65], [287, 65], [290, 68], [290, 78], [306, 78], [310, 82], [310, 98], [306, 102], [290, 102], [290, 112], [287, 115], [261, 115], [258, 112], [258, 102], [242, 102], [238, 98]])} />
    <Kr d={`${P([[238, 82], [242, 78], [258, 78], [258, 68], [261, 65], [287, 65], [290, 68], [290, 78], [306, 78], [310, 82], [310, 98], [306, 102], [290, 102], [290, 112], [287, 115], [261, 115], [258, 112], [258, 102], [242, 102], [238, 98]])}`} /><Os d="M232 90H316" />
  </g>}</Mini>
);

/* ================= Strategie ================= */
const Zgrubna = () => (
  <Mini id="r-zgrubna" title="Zgrubnie warstwami, potem cienki naddatek na gotowo">{(c) => <g>
    <Mat c={c} d={P([[16, 34], [62, 34], [62, 140], [258, 140], [258, 34], [304, 34], [304, 170], [16, 170]])} /><path d={P([[62, 34], [76, 34], [76, 126], [244, 126], [244, 34], [258, 34], [258, 140], [62, 140]])} className="allow" /><Kr d="M62 34V140H258V34" />
    <path d="M76 65H244M76 96H244" className="p-cons" /><FrezPion id="mnzg" x={150} yTip={126} d={56} lc={82} ch={32} dCh={40} /><Posuw c={c} d="M190 110H232" /><Posuw c={c} d="M110 110H88" />
  </g>}</Mini>
);
const Wejscie = () => {
  const h: Pkt[] = Array.from({ length: 161 }, (_, i) => { const a = (i / 160) * Math.PI * 2 * 3.5; return [238 + 34 * Math.cos(a), 78 + (i / 160) * 68 + 9 * Math.sin(a)]; });
  return <Mini id="r-wejscie" title="Wejście po rampie i po linii śrubowej">{(c) => <g>
    <Mat c={c} d="M14 78H150V168H14Z" /><Mat c={c} d="M170 78H306V168H170Z" /><path d="M150 78V168" className="p-con" />
    <Kr d="M40 78L124 97L40 116L124 135L40 154" /><Kr d={L(h)} /><FrezPion id="mnw1" x={40} yTip={78} d={26} lc={38} ch={24} dCh={18} /><FrezPion id="mnw2" x={272} yTip={78} d={26} lc={38} ch={24} dCh={18} />
  </g>}</Mini>;
};
const Trochoida = () => {
  const t = (k: number): Pkt => { const a = k * Math.PI * 2; return [44 + 17 * k - 24 * Math.cos(a) + 24, 90 - 24 * Math.sin(a)]; }, tor = Array.from({ length: 281 }, (_, i) => t((i / 280) * 7.5)), e = t(7.5);
  return <Mini id="r-trochoida" title="Frez wycina rowek szerszy od siebie, idąc po pętlach">{(c) => <g>
    <Mat c={c} d={`M16 20H304V160H16ZM16 50V130H${n2(e[0] - 20)}A40 40 0 0 0 ${n2(e[0] - 20)} 50Z`} /><path d={`M16 50V130H${n2(e[0] - 20)}A40 40 0 0 0 ${n2(e[0] - 20)} 50Z`} style={{ fill: "var(--paper)" }} className="p-con" />
    <path d={L(tor)} className="p-acc thick" fill="none" /><circle cx={n2(e[0])} cy={90} r={16} className="cutter" /><circle cx={n2(e[0])} cy={90} r={3} className="pt" />
  </g>}</Mini>;
};
const Kolejnosc = () => (
  <Mini id="r-kolejnosc" title="Operacje w kolejności: baza, kieszeń, otwór">{(c) => <g>
    {([[14, "10"], [122, "20"], [230, "30"]] as const).map(([x, t], i) => <g key={t}>
      <Mat c={c} d={i === 0 ? P([[x, 84], [x + 76, 84], [x + 76, 152], [x, 152]]) : i === 1 ? P([[x, 84], [x + 16, 84], [x + 16, 112], [x + 60, 112], [x + 60, 84], [x + 76, 84], [x + 76, 152], [x, 152]]) : `${P([[x, 84], [x + 16, 84], [x + 16, 112], [x + 28, 112], [x + 28, 152], [x, 152]])}${P([[x + 48, 112], [x + 60, 112], [x + 60, 84], [x + 76, 84], [x + 76, 152], [x + 48, 152]])}`} />
      <Kr d={i === 0 ? `M${x} 84H${x + 76}` : i === 1 ? `M${x + 16} 84V112H${x + 60}V84` : `M${x + 28} 112V152M${x + 48} 112V152`} /><Napis x={x + 38} y={58} px={26} acc>{t}</Napis>
    </g>)}<Posuw c={c} d="M94 118H116" /><Posuw c={c} d="M202 118H224" />
  </g>}</Mini>
);

export const miniProces: Record<string, () => ReactNode> = {
  "tech-mini-skrawanie": () => <Skrawanie />, "tech-mini-metody": () => <Metody />, "tech-mini-rozpoznaj": () => <Rozpoznaj />, "tech-mini-toczenie": () => <Toczenie />, "tech-mini-frezowanie": () => <Frezowanie />,
  "tech-mini-powstawanie-wiora": () => <Wior0 />, "tech-mini-postacie-wiora": () => <Postacie />, "tech-mini-sily": () => <Sily />, "tech-mini-cieplo": () => <Cieplo />, "tech-mini-narost": () => <Narost />, "tech-mini-zuzycie": () => <Zuzycie />,
  "tech-mini-trwalosc": () => <Trwalosc />, "tech-mini-drgania": () => <Drgania />, "tech-mini-chlodzenie": () => <Chlodzenie />, "tech-mini-kontrola-cieczy": () => <Refraktometr />, "tech-mini-diagnostyka": () => <Diagnostyka />,
  "tech-mini-struktura": () => <Struktura />, "tech-mini-bazy": () => <Bazy />, "tech-mini-pryzma": () => <Ustalanie />, "tech-mini-lancuch": () => <Lancuch />, "tech-mini-polfabrykat": () => <Polfabrykat />, "tech-mini-naddatki": () => <Naddatki />,
  "tech-mini-pasowanie": () => <Pasowanie />, "tech-mini-dokladnosc": () => <Dokladnosc />, "tech-mini-obrobka-cieplna": () => <Cieplna />, "tech-mini-dokumentacja": () => <Dokumenty />, "tech-mini-projekt": () => <Projekt />,
  "tech-mini-zgrubna": () => <Zgrubna />, "tech-mini-wejscie": () => <Wejscie />, "tech-mini-trochoida": () => <Trochoida />, "tech-mini-kolejnosc": () => <Kolejnosc />,
};
