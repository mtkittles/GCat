import type { ReactNode } from "react";
import { dlTloczkowego, doKoncowki, Srednicowka, Tloczkowy, Zegarowy } from "@/components/fig-czujniki";
import { Plytka } from "@/components/fig-narzedzia";
import { Mikrometr, Suwmiarka } from "@/components/fig-przyrzady";
import { SymbolMetody } from "@/components/rzuty/Arkusz";
import { naPrzechyle } from "@/lib/czujniki";
import type { Pkt } from "@/lib/metody";
import { Kr, krzywa, L, Mat, Mini, Napis, ObrotP, Os, Pl, Wal, Wym } from "./mini-wspolne";
import { Glowny, n2, P, Posuw } from "./schematy-metod";

/* Miniatury działów Materiały, Płytki ISO, Czytanie rysunku, Tolerancje geometryczne, Chropowatość i Przyrządy pomiarowe (audyt 2026-12-25, paczka 3b). Zasady w mini-wspolne.tsx. */

/* ================= Materiały ================= */
const Oznaczenie = () => (
  <Mini id="m-oznaczenie" title="Od oznaczenia na rysunku do wiersza w katalogu">{(c) => <g>
    <path d="M12 62H132V118H12Z" className="p-con" style={{ fill: "var(--paper)" }} /><Napis x={72} y={97} px={21}>42CrMo4</Napis><Posuw c={c} d="M140 90H176" />
    <path d="M188 18H306V162H188Z" className="p-con" style={{ fill: "var(--paper)" }} /><path d="M188 18H306V42H188Z" className="holder" /><path d="M188 72H306V102H188Z" className="p-fill-acc" /><path d="M188 72H306M188 102H306M188 132H306M220 18V162" className="p-dim" /><Kr d="M188 72H306V102H188Z" />
    <Napis x={204} y={94} px={20} acc>P</Napis>{[57, 117, 147].map((y) => <path key={y} d={`M232 ${y}H290M198 ${y}H210`} className="p-ext" />)}<path d="M232 87H292" className="p-acc thick" />
  </g>}</Mini>
);
/** dwie struktury w szkle mikroskopu: komórki Woronoja policzone raz (ziarno 7), płatki grafitu rozłożone losowo (ziarno 3) */
const JASNE = "M18 84L6 75L6 37L33 62L33 70ZM33 62L6 37L6 25L44 32L49 50ZM47 76L33 70L33 62L49 50L59 55L62 72ZM44 127L31 114L31 103L44 98L64 100L62 123ZM6 163L6 133L31 114L44 127L39 148ZM59 55L49 50L44 32L53 26L73 33L71 48ZM71 79L62 72L59 55L71 48L90 58L84 72ZM71 130L62 123L64 100L71 94L90 104L92 123ZM56 156L39 148L44 127L62 123L71 130L70 144ZM86 10L112 10L112 31L100 38L86 25ZM90 58L71 48L73 33L86 25L100 38L100 52ZM90 104L71 94L71 79L84 72L103 85L102 95ZM102 130L92 123L90 104L102 95L118 104L114 126ZM110 170L82 170L84 155L101 146L111 159ZM114 61L100 52L100 38L112 31L132 34L128 50ZM118 104L102 95L103 85L117 74L128 80L127 100ZM120 128L114 126L118 104L127 100L137 105L137 121ZM154 51L145 62L128 50L132 34L152 19ZM166 57L166 78L154 82L145 76L145 62L154 51ZM166 115L166 117L151 129L137 121L137 105L153 99ZM147 153L134 149L120 128L137 121L151 129Z";
const CIEMNE = "M6 133L6 101L20 93L31 103L31 114ZM31 103L20 93L18 84L33 70L47 76L44 98ZM55 10L86 10L86 25L73 33L53 26ZM64 100L44 98L47 76L62 72L71 79L71 94ZM82 170L59 170L56 156L70 144L84 155ZM103 85L84 72L90 58L100 52L114 61L117 74ZM84 155L70 144L71 130L92 123L102 130L101 146ZM128 80L117 74L114 61L128 50L145 62L145 76ZM111 159L101 146L102 130L114 126L120 128L134 149ZM153 99L137 105L127 100L128 80L145 76L154 82Z";
const GRAFIT = "M244 117Q231 126 230 141M198 113Q201 125 213 127M213 75Q227 74 235 85M292 91Q285 101 273 97M247 49Q259 55 259 68M191 49Q199 59 211 57M177 82Q188 90 200 85M213 41Q224 48 235 41M182 99Q179 110 189 116M242 67Q253 76 250 90M259 105Q248 102 242 112M262 111Q272 122 287 120M203 97Q214 108 230 105M275 67Q263 72 264 85";
const Struktury = () => (
  <Mini id="m-struktura" title="Struktura stali i żeliwa z grafitem">{(c) => <g>
    <defs><clipPath id="mn-m-str-k"><circle cx={86} cy={90} r={66} /></clipPath></defs>
    <g clipPath="url(#mn-m-str-k)"><path d={JASNE} className="p-dim" style={{ fill: "var(--paper)" }} /><path d={CIEMNE} style={{ fill: "color-mix(in srgb, var(--accent) 45%, var(--paper))" }} /><path d={CIEMNE} className="p-dim" fill={c.hatch} /></g>
    <circle cx={86} cy={90} r={66} className="p-con thick" fill="none" /><circle cx={234} cy={90} r={66} className="p-con thick" style={{ fill: "var(--paper)" }} /><path d={GRAFIT} className="p-acc" fill="none" style={{ strokeWidth: 5, strokeLinecap: "round" }} />
  </g>}</Mini>
);
const Narzedziowe = () => (
  <Mini id="m-narzedziowe" title="Twardość maleje, ciągliwość rośnie">{(c) => <g>
    <path d="M42 156H312" className="p-dim" markerEnd={c.a("dim")} /><path d="M42 156V10" className="p-dim" markerEnd={c.a("dim")} /><Napis x={20} y={26} px={17}>HV</Napis><Napis x={312} y={175} px={16} a="end">ciągliwość</Napis>
    {([[84, 32, "PCD"], [140, 62, "CBN"], [204, 92, "WC"], [272, 126, "HSS"]] as const).map(([x, y, t]) => <g key={t}><ellipse cx={x} cy={y} rx={34} ry={20} className={t === "WC" ? "mz-on" : "holder"} />{t === "WC" ? <text x={x} y={y + 6} textAnchor="middle" className="t-b" style={{ fontSize: "17px", fill: "#fff", stroke: "none" }}>{t}</text> : <text x={x} y={y + 6} textAnchor="middle" className="t-b" style={{ fontSize: "17px", stroke: "none" }}>{t}</text>}</g>)}
  </g>}</Mini>
);
const OdRysunku = () => (
  <Mini id="m-od-rysunku" title="Rysunek części prowadzi do kształtu ostrza">{(c) => <g>
    <path d="M14 24H158V156H14Z" className="p-con" style={{ fill: "var(--paper)" }} /><path d="M98 134H158M98 134V156" className="p-con" /><Wal d={P([[32, 66], [82, 66], [82, 54], [140, 54], [140, 98], [82, 98], [82, 86], [32, 86]])} /><Os d="M24 76H150" /><Wym c={c} d="M32 116H82" /><path d="M32 90V120M82 102V120" className="p-ext" />
    <Posuw c={c} d="M168 90H202" /><Plytka k="C" tip={[216, 46]} kier={-45} s={6} cls="met-plytka" />
  </g>}</Mini>
);

/* ================= Płytki ISO ================= */
const KodPlytki = () => (
  <Mini id="i-kod" title="Pierwsza litera oznacza kształt płytki">{() => <g>
    <Plytka k="C" tip={[120, 14]} kier={-45} s={6.4} /><Kr d="M122.4 41.9L120 14L147.9 16.4" />
    <g style={{ fontFamily: "var(--font-mono)" }}><text x={78} y={160} textAnchor="end" className="t-b t-mono t-acc" style={{ fontSize: "28px" }}>C</text><text x={79} y={160} className="t-b t-mono" style={{ fontSize: "28px" }}>NMG 1204</text></g>
  </g>}</Mini>
);
const KATY = { S: 90, C: 80, D: 55, V: 35 } as const;
const Ksztalty = () => (
  <Mini id="i-ksztalty" title="Im mniejszy kąt naroża, tym smuklejsza płytka">{() => <g>
    {([["S", 48, 4.1], ["C", 128, 4.1], ["D", 206, 4], ["V", 274, 3.3]] as const).map(([k, x, s]) => { const h = (KATY[k] / 2) * (Math.PI / 180), l = 22; return <g key={k}><Plytka k={k} tip={[x, 16]} kier={-90} s={s} /><Kr d={L([[x - l * Math.sin(h), 16 + l * Math.cos(h)], [x, 17], [x + l * Math.sin(h), 16 + l * Math.cos(h)]])} /><Napis x={x} y={164} px={22} acc>{k}</Napis></g>; })}
  </g>}</Mini>
);
const Lamacz = () => (
  <Mini id="i-lamacz" title="Rowek łamacza zwija wiór">{(c) => <g>
    <Mat c={c} d={P([[14, 12], [128, 12], [128, 66], [104, 98], [104, 168], [14, 168]])} /><path d="M104 98C124 116 176 116 188 84C196 52 168 28 138 36L142 52C162 48 174 62 168 78C160 92 140 88 128 66Z" className="met-wior-f" />
    <path d="M104 98H116C130 122 178 124 194 84H304V168H122Z" className="cutter" /><Kr d="M104 98H116C130 122 178 124 194 84H214" /><Posuw c={c} d="M44 60V112" />
  </g>}</Mini>
);
const GRUPY6: [string, string][] = [["P", "#2563eb"], ["M", "#eab308"], ["K", "#dc2626"], ["N", "#16a34a"], ["S", "#92400e"], ["H", "#6b7280"]];
const Grupy = () => (
  <Mini id="i-grupy" title="Sześć grup materiałów ISO 513">{() => <g>
    {GRUPY6.map(([l, k], i) => { const x = 46 + (i % 3) * 80, y = 18 + Math.floor(i / 3) * 76; return <g key={l}><rect x={x} y={y} width={68} height={66} rx={10} fill={k} /><text x={x + 34} y={y + 45} textAnchor="middle" className="t-b" style={{ fontSize: "34px", fill: l === "M" ? "#111827" : "#fff", stroke: "none" }}>{l}</text></g>; })}
  </g>}</Mini>
);
const Powloka = () => {
  const w = (d: number) => `M300 ${74 - d}H${106}A${26 + d} ${26 + d} 0 0 0 ${80 - d} 100V168`, pas = (a: number, b: number) => `${w(b)}H${80 - a}V100A${26 + a} ${26 + a} 0 0 1 106 ${74 - a}H300Z`;
  return <Mini id="i-powloka" title="Warstwy powłoki na podłożu z węglika">{() => <g>
    <path d={`${w(0)}H300Z`} className="cutter" /><path d={pas(0, 16)} className="p-fill-s2" /><path d={pas(16, 34)} className="met-plytka" /><path d={pas(34, 46)} className="holder" /><path d={w(0)} className="p-con" fill="none" /><path d={w(46)} className="p-con" fill="none" />
  </g>}</Mini>;
};
const Oprawka = () => (
  <Mini id="i-oprawka" title="Kod oprawki: litera kształtu płytki na drugim miejscu">{() => <g>
    <path d={P([[60, 34], [114, 26], [128, 52], [128, 172], [68, 172], [68, 92]])} className="holder" /><Plytka k="C" tip={[50, 14]} kier={-45} s={4.4} cls="met-plytka" />
    <text x={156} y={102} className="t-b t-mono" style={{ fontSize: "30px" }}>P</text><text x={174} y={102} className="t-b t-mono t-acc" style={{ fontSize: "30px" }}>C</text><text x={192} y={102} className="t-b t-mono" style={{ fontSize: "30px" }}>LNR</text>
  </g>}</Mini>
);

/* ================= Czytanie rysunku i tolerancje geometryczne ================= */
const Rzuty = () => (
  <Mini id="g-rzuty" title="Trzy rzuty w metodzie pierwszego kąta">{() => <g>
    <path d={P([[34, 14], [66, 14], [66, 48], [130, 48], [130, 82], [34, 82]])} className="holder" /><path d={P([[34, 14], [66, 14], [66, 48], [130, 48], [130, 82], [34, 82]])} className="p-con thick" fill="none" />
    <path d="M176 14H228V82H176Z" className="p-con thick" fill="none" /><path d="M176 48H228" className="p-con" strokeDasharray="6 4" /><path d="M34 118H130V170H34ZM66 118V170" className="p-con thick" fill="none" />
    <path d="M134 14H172M134 82H172M34 86V114M130 86V114M66 86V114" className="p-ext" /><g className="rz-ark" style={{ background: "none" }}><SymbolMetody m="pierwszy" x={196} y={142} k={1.7} /></g>
  </g>}</Mini>
);
const Ramka = () => (
  <Mini id="g-ramka" title="Ramka: symbol, tolerancja i bazy">{() => <g>
    <path d="M66 58H156V122H66Z" className="p-fill-acc" /><path d="M10 58H310V122H10ZM66 58V122M156 58V122M207 58V122M258 58V122" className="p-con thick" fill="none" /><circle cx={38} cy={90} r={14} className="p-con thick" fill="none" /><path d="M16 90H60M38 68V112" className="p-con thick" />
    <Napis x={111} y={99} px={26} acc>⌀0,2</Napis><Napis x={181} y={100} px={28}>A</Napis><Napis x={232} y={100} px={28}>B</Napis><Napis x={284} y={100} px={28}>C</Napis>
  </g>}</Mini>
);
const biegun = (cx: number, cy: number, f: (a: number) => number): Pkt[] => Array.from({ length: 121 }, (_, i) => { const a = (i / 120) * Math.PI * 2, r = f(a); return [cx + r * Math.cos(a), cy - r * Math.sin(a)]; });
const Ksztalt = () => (
  <Mini id="g-ksztalt" title="Okrągłość: zarys między dwoma okręgami">{() => <g>
    <path d="M238 90A78 78 0 1 0 82 90A78 78 0 1 0 238 90ZM216 90A56 56 0 1 0 104 90A56 56 0 1 0 216 90Z" fillRule="evenodd" className="p-fill-s2" /><path d={P(biegun(160, 90, (a) => 67 + 7 * Math.sin(3 * a + 0.4) + 3 * Math.sin(7 * a)))} className="p-acc thick" fill="none" /><path d="M150 90H170M160 80V100" className="p-con" />
  </g>}</Mini>
);
const DatumA = ({ x, y }: { x: number; y: number }) => <g><path d={`M${x - 9} ${y}L${x} ${y + 14}L${x + 9} ${y}Z`} className="mz-on" /><path d={`M${x} ${y + 14}V${y + 20}`} className="p-con" /><rect x={x - 13} y={y + 20} width={26} height={24} className="p-con" style={{ fill: "var(--paper)" }} /><Napis x={x} y={y + 38} px={17}>A</Napis></g>;
const Kierunek = () => {
  const s = krzywa((y) => 176 + (y - 10) * 0.12 + 1.6 * Math.sin(y * 0.16), 10, 106).map(([y, x]) => [x, y] as Pkt);
  return <Mini id="g-kierunek" title="Prostopadłość: ścianka między dwiema płaszczyznami prostopadłymi do bazy">{(c) => <g>
    <path d="M172 6H194V106H172Z" className="p-fill-s2" /><Pl d={P([[96, 10], ...s, [280, 106], [280, 132], [40, 132], [40, 106], [96, 106]])} /><Kr d={L(s)} /><path d="M172 4V106M194 4V106" className="p-s2" /><DatumA x={84} y={132} />
  </g>}</Mini>;
};
const Polozenie = () => (
  <Mini id="g-polozenie" title="Pozycja: oś otworu w polu wokół położenia teoretycznego">{(c) => <g>
    <path d="M20 8H300V172H20ZM240 78A67 67 0 1 0 106 78A67 67 0 1 0 240 78Z" fillRule="evenodd" className="p-con plyta" /><circle cx={160} cy={91} r={34} className="p-fill-s2" /><path d="M160 32V152M100 91H222" className="axis-c" /><path d="M160 91L173 78" className="p-acc" /><circle cx={173} cy={78} r={7} className="mz-on" />
  </g>}</Mini>
);
const Bicie = () => (
  <Mini id="g-bicie" title="Czujnik na obracającym się wałku">{(c) => <g>
    <Wal d="M62 98H258V158H62Z" /><Os d="M12 128H308" /><path d="M66 128L30 112H12V144H30ZM254 128L290 112H308V144H290Z" className="holder" />
    <Zegarowy x={160} y={43} s={0.86} v={0.12} />
    <ObrotP c={c} x={84} y={128} r={22} />
  </g>}</Mini>
);
const Profil = () => {
  const f = (x: number) => 96 - 40 * Math.sin(((x - 24) / 272) * Math.PI * 1.5), n = krzywa(f, 24, 296, 4);
  const od = (d: number | ((x: number) => number)) => n.map(([x, y]) => { const k = (f(x + 1) - f(x - 1)) / 2, l = Math.hypot(1, k), v = typeof d === "number" ? d : d(x); return [x + (k / l) * v, y - v / l] as Pkt; });
  return <Mini id="g-profil" title="Profil linii: zarys w paśmie wokół kształtu teoretycznego">{(c) => <g>
    <Pl d={P([...od((x) => 5 * Math.sin(x * 0.07) + 2 * Math.sin(x * 0.19)), [296, 172], [24, 172]])} /><path d={P([...od(12), ...od(-12).reverse()])} className="p-fill-s2" /><path d={L(n)} className="p-cons" fill="none" /><path d={L(od((x) => 5 * Math.sin(x * 0.07) + 2 * Math.sin(x * 0.19)))} className="p-acc thick" fill="none" />
  </g>}</Mini>;
};

/* ================= Chropowatość ================= */
const fala = (x: number) => 11 * Math.sin((x / 122) * Math.PI * 2 + 0.6), szorst = (x: number) => 6 * Math.sin(x * 0.52) + 3.4 * Math.sin(x * 1.21 + 1);
const Filtr = () => (
  <Mini id="c-filtr" title="Profil rozdzielony na falistość i chropowatość">{() => <g>
    <path d={L(krzywa((x) => 34 - fala(x) - szorst(x), 52, 304))} className="p-con" fill="none" /><path d={L(krzywa((x) => 92 - fala(x), 52, 304, 4))} className="p-s2 thick" /><path d={L(krzywa((x) => 146 - szorst(x), 52, 304))} className="p-acc thick" fill="none" />
    <Napis x={26} y={100} px={28}>=</Napis><Napis x={26} y={155} px={28}>+</Napis>
  </g>}</Mini>
);
const PR = (() => { const s = krzywa((x) => 26 * Math.sin(x * 0.083) + 15 * Math.sin(x * 0.21 + 1) + 9 * Math.sin(x * 0.47 + 2), 24, 262), sr = s.reduce((a, [, y]) => a + y, 0) / s.length; return s.map(([x, y]) => [x, y - sr] as Pkt); })();
const Parametry = () => {
  const y = PR.map(([, v]) => 90 - v), g = Math.min(...y), d = Math.max(...y), xg = PR[y.indexOf(g)][0], xd = PR[y.indexOf(d)][0];
  return <Mini id="c-parametry" title="Od najwyższego wzniesienia do najniższego wgłębienia">{(c) => <g>
    <path d={P([[24, 90], ...PR.map(([x], i) => [x, y[i]] as Pkt), [262, 90]])} className="p-fill-acc" /><path d="M14 90H272" className="axis-c" /><path d={L(PR.map(([x], i) => [x, y[i]] as Pkt))} className="p-con thick" fill="none" /><path d={`M${n2(xg)} ${n2(g)}H296M${n2(xd)} ${n2(d)}H296`} className="p-ext" /><Wym c={c} d={`M284 ${n2(g)}V${n2(d)}`} acc /><Napis x={300} y={74} px={18} acc>Rz</Napis>
  </g>}</Mini>;
};
const Abbott = () => {
  const y = PR.map(([, v]) => 90 - v * 1.2), s = [...y].sort((a, b) => a - b), X = (x: number) => 14 + ((x - 24) / 238) * 140;
  return <Mini id="c-krzywa" title="Krzywa materiałowa liczona z profilu">{(c) => <g>
    <Mat c={c} d={P([[14, 168], ...PR.map(([x], i) => [X(x), y[i]] as Pkt), [154, 168]])} /><path d="M186 14V168H306" className="p-con" fill="none" /><path d={P([[186, 168], ...s.map((v, i) => [186 + (i / (s.length - 1)) * 116, v] as Pkt), [302, 168]])} className="p-fill-acc" /><Kr d={L(s.map((v, i) => [186 + (i / (s.length - 1)) * 116, v] as Pkt))} />
    <path d="M14 74H306" className="p-cons" />
  </g>}</Mini>;
};
const pik = (x: number) => { const t = ((x - 20) % 47) / 47; return 34 * Math.exp(-(((t - 0.5) / 0.1) ** 2)) + 1.6 * Math.sin(x * 0.9); };
const Funkcja = () => (
  <Mini id="c-funkcja" title="Ta sama wysokość nierówności: ostre wzniesienia albo wąskie wgłębienia">{(c) => <g>
    <Mat c={c} d={P([...krzywa((x) => 58 - pik(x), 20, 302, 1), [302, 84], [20, 84]])} /><Kr d={L(krzywa((x) => 58 - pik(x), 20, 302, 1))} />
    <Mat c={c} d={P([...krzywa((x) => 116 + pik(x), 20, 302, 1), [302, 170], [20, 170]])} /><path d={L(krzywa((x) => 116 + pik(x), 20, 302, 1))} className="p-s2 thick" />
  </g>}</Mini>
);

/* ================= Przyrządy pomiarowe (paczki 5a i 5b) ================= */
const MiniSuwmiarka = () => (
  <Mini id="m-suwmiarka" title="Wałek między szczękami suwmiarki">{() => <g>
    <circle cx={42 + 13 * 2.25} cy={52 + 31 * 2.25} r={13 * 2.25} className="p-con plyta" /><Suwmiarka x={42} y={52} s={2.25} v={26} kreski={1} on="zewn" />
  </g>}</Mini>
);
const MiniMikrometr = () => (
  <Mini id="m-mikrometr" title="Wałek w mikrometrze">{() => <g>
    <circle cx={36 + 9 * 2.12} cy={70} r={9 * 2.12} className="p-con plyta" /><Mikrometr x={36} y={70} s={2.12} v={18} on="beben" />
  </g>}</Mini>
);
const MiniCzujnik = () => (
  <Mini id="m-czujnik" title="Czujnik zegarowy na powierzchni części">{() => <g>
    <path d="M24 152H296V172H24Z" className="p-con plyta" /><Zegarowy x={160} y={76} s={76 / doKoncowki(1.23)} v={0.23} on="trzpien" />
  </g>}</Mini>
);
const MiniSrednicowka = () => (
  <Mini id="m-srednicowka" title="Średnicówka przechylona w otworze">{(c) => <g>
    <Mat c={c} d="M56 76H92V172H56ZM196 76H232V172H196Z" /><Os d="M144 8V176" /><g transform="rotate(12 144 124)"><Srednicowka x={144} y={124} s={4} Dm={naPrzechyle(26, 12)} rura={40} on="ruchoma" /></g>
    <Glowny c={c} d="M196 22A110 110 0 0 0 92 22" />
  </g>}</Mini>
);
const MiniSprawdzian = () => (
  <Mini id="m-sprawdzian" title="Sprawdzian tłoczkowy: strona przechodnia i nieprzechodnia">{() => <Tloczkowy x={14} y={88} s={292 / dlTloczkowego()} d={26} />}</Mini>
);

export const miniPomiar: Record<string, () => ReactNode> = {
  "tech-mini-oznaczenie-materialu": () => <Oznaczenie />, "tech-mini-struktury": () => <Struktury />, "tech-mini-materialy-narzedziowe": () => <Narzedziowe />, "tech-mini-od-rysunku": () => <OdRysunku />,
  "tech-mini-kod-plytki": () => <KodPlytki />, "tech-mini-ksztalty-plytek": () => <Ksztalty />, "tech-mini-lamacz": () => <Lamacz />, "tech-mini-grupy-iso": () => <Grupy />, "tech-mini-powloka": () => <Powloka />, "tech-mini-oprawka": () => <Oprawka />,
  "tech-mini-rzuty": () => <Rzuty />, "tech-mini-ramka": () => <Ramka />, "tech-mini-ksztalt": () => <Ksztalt />, "tech-mini-kierunek": () => <Kierunek />, "tech-mini-polozenie": () => <Polozenie />, "tech-mini-bicie-walka": () => <Bicie />, "tech-mini-profil": () => <Profil />,
  "tech-mini-suwmiarka": () => <MiniSuwmiarka />, "tech-mini-mikrometr": () => <MiniMikrometr />, "tech-mini-czujnik": () => <MiniCzujnik />, "tech-mini-srednicowka": () => <MiniSrednicowka />, "tech-mini-sprawdziany": () => <MiniSprawdzian />,
  "tech-mini-filtr": () => <Filtr />, "tech-mini-parametry": () => <Parametry />, "tech-mini-krzywa-materialowa": () => <Abbott />, "tech-mini-funkcja-powierzchni": () => <Funkcja />,
};
