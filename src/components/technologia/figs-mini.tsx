import type { ReactNode } from "react";
import { Fig, T, type Ctx } from "@/components/fig";
import { FrezPion, Gwintownik, Plytka, Wiertlo } from "@/components/fig-narzedzia";
import type { Pkt } from "@/lib/metody";
import { Glowny, n2, P, Posuw } from "./schematy-metod";

/*
  Miniatury list działów Narzędzia i Obliczenia (raport 01–09, G2: karty 04 i 06): sylwetka z wyróżnioną krawędzią
  roboczą albo jeden związek między wielkościami. Pole 320 × 180, bez numerów i wymiarów; pełne oznaczenia są w artykule.
  Artykuł wskazuje miniaturę polem `miniatura`. Kolory jak w rysunkach: akcent = krawędź albo wielkość, o której mówi karta.
*/
const Mini = ({ id, title, children }: { id: string; title: string; children: (c: Ctx) => ReactNode }) => <Fig bezOpisow id={`mn-${id}`} title={title} w={320} h={180}>{children}</Fig>;
const L = (pts: Pkt[]) => pts.map(([x, y], i) => `${i ? "L" : "M"}${n2(x)} ${n2(y)}`).join("");
/** materiał kreskowany z obrysem */
const Mat = ({ c, d }: { c: Ctx; d: string }) => <path d={d} fill={c.hatch} className="p-con" />;
/** krawędź robocza */
const Kr = ({ d }: { d: string }) => <path d={d} className="p-acc thick" fill="none" />;
const luk = (cx: number, cy: number, r: number, a0: number, a1: number): Pkt[] => Array.from({ length: 41 }, (_, i) => { const a = ((a0 + ((a1 - a0) * i) / 40) * Math.PI) / 180; return [cx + r * Math.cos(a), cy - r * Math.sin(a)]; });
/** strzałka obrotu narzędzia nad pionową osią */
const Obrot = ({ c, x, y, r = 26 }: { c: Ctx; x: number; y: number; r?: number }) => <Glowny c={c} d={`M${x + r} ${y}A${r} ${n2(r * 0.34)} 0 0 1 ${x - r} ${y}`} />;
/** obrót przedmiotu na tokarce: łuk przy czole */
const ObrotP = ({ c, x, y, r }: { c: Ctx; x: number; y: number; r: number }) => <Glowny c={c} d={`M${x} ${y - r}A${n2(r * 0.34)} ${r} 0 0 1 ${x} ${y + r}`} />;
const Os = ({ d }: { d: string }) => <path d={d} className="axis-c" />;
/** ściany otworu w płycie: [y0, y1], promień r */
const Otwor = ({ c, x, r, y0 = 74, y1 = 160, dno }: { c: Ctx; x: number; r: number; y0?: number; y1?: number; dno?: Pkt[] }) => dno
  ? <Mat c={c} d={P([[40, y0], [x - r, y0], ...dno, [x + r, y0], [280, y0], [280, y1], [40, y1]])} />
  : <g><Mat c={c} d={P([[40, y0], [x - r, y0], [x - r, y1], [40, y1]])} /><Mat c={c} d={P([[x + r, y0], [280, y0], [280, y1], [x + r, y1]])} /></g>;

/* ================= Narzędzia ================= */
const Geometria = () => (
  <Mini id="geo" title="Klin ostrza: kąty natarcia, ostrza i przyłożenia">{(c) => {
    const t: Pkt = [150, 132];
    return <g>
      <Mat c={c} d={P([[24, 96], [128, 96], [150, 132], [296, 132], [296, 168], [24, 168]])} />
      <path d={P([t, [186, 24], [262, 24], [262, 112]])} className="cutter" />
      <Kr d={L([t, [173, 64]])} /><Kr d={L([t, [218, 120]])} />
      <path d={L([[150, 132], [150, 26]])} className="p-cons" />
      <path d={L(luk(150, 132, 84, 72, 90))} className="p-acc" /><path d={L(luk(150, 132, 46, 10, 71))} className="p-acc" />
      <T x={158} y={40} cls="t-b t-acc">γ</T><T x={188} y={100} cls="t-b t-acc">β</T><T x={236} y={128} cls="t-b t-acc">α</T>
    </g>;
  }}</Mini>
);
const Rodzaje = () => (
  <Mini id="rod" title="Cztery sylwetki frezów">{() => <g>
    <FrezPion id="mnr1" x={48} yTip={150} d={46} lc={78} ch={46} dCh={30} /><Kr d="M25 150H71" />
    <FrezPion id="mnr2" x={122} yTip={150} d={46} lc={78} ch={46} dCh={30} k="kulisty" /><Kr d="M99 127A23 23 0 0 0 145 127" />
    <FrezPion id="mnr3" x={196} yTip={150} d={50} lc={62} ch={62} dCh={30} k="fazowy" dt={8} kat={90} /><Kr d="M171 129L192 150" /><Kr d="M221 129L200 150" />
    <rect x={260} y={26} width={26} height={64} className="holder" /><rect x={266} y={90} width={14} height={36} className="cutter" /><rect x={242} y={126} width={62} height={24} rx={2} className="cutter" /><Kr d="M242 126V150" /><Kr d="M304 126V150" />
  </g>}</Mini>
);
const Palcowy = () => (
  <Mini id="pal" title="Frez palcowy walcowo-czołowy w stopniu">{(c) => <g>
    <Mat c={c} d={P([[24, 132], [180, 132], [180, 84], [296, 84], [296, 168], [24, 168]])} />
    <FrezPion id="mnp" x={146} yTip={132} d={68} lc={86} ch={34} dCh={46} /><Kr d="M112 132H180V84" /><Obrot c={c} x={146} y={20} r={30} />
  </g>}</Mini>
);
const Kulisty = () => (
  <Mini id="kul" title="Frez kulisty i frez z promieniem naroża">{(c) => <g>
    <Mat c={c} d={`${L([[20, 104], [58, 104]])}V112A32 32 0 0 0 122 112V104H198V124A20 20 0 0 0 218 144H242A20 20 0 0 0 262 124V104H300V168H20Z`} />
    <FrezPion id="mnk1" x={90} yTip={144} d={64} lc={88} ch={36} dCh={44} k="kulisty" /><Kr d="M58 112A32 32 0 0 0 122 112" />
    <FrezPion id="mnk2" x={230} yTip={144} d={64} lc={88} ch={36} dCh={44} k="naroze" re={20} /><Kr d="M198 124A20 20 0 0 0 218 144" /><Kr d="M242 144A20 20 0 0 0 262 124" />
  </g>}</Mini>
);
const Glowica = () => (
  <Mini id="glo" title="Głowica frezowa planuje płytę">{(c) => <g>
    <Mat c={c} d={P([[20, 128], [246, 128], [262, 112], [300, 112], [300, 168], [20, 168]])} />
    {/* z lewej płytkę zasłania korpus, z prawej widać powierzchnię natarcia (obrót w prawo) */}
    <Plytka k="S" tip={[74, 128]} kier={90} s={2.6} cls="met-plytka" otwor={false} />
    <rect x={134} y={14} width={52} height={36} className="holder" /><path d={P([[84, 50], [236, 50], [256, 100], [234, 122], [86, 122], [64, 100]])} style={{ fill: "var(--paper)" }} /><path d={P([[84, 50], [236, 50], [256, 100], [234, 122], [86, 122], [64, 100]])} className="cutter" />
    <Plytka k="S" tip={[246, 128]} kier={90} s={2.6} cls="met-plytka" /><Kr d="M246 128L262 112" />
    <Obrot c={c} x={160} y={34} r={50} />
  </g>}</Mini>
);
const Teowy = () => (
  <Mini id="teo" title="Frez do rowków teowych w rowku">{(c) => <g>
    <Mat c={c} d={P([[40, 62], [140, 62], [140, 112], [104, 112], [104, 148], [216, 148], [216, 112], [180, 112], [180, 62], [280, 62], [280, 170], [40, 170]])} />
    <rect x={136} y={10} width={48} height={26} className="holder" /><rect x={148} y={36} width={24} height={78} className="cutter" /><rect x={104} y={112} width={112} height={36} className="cutter" />
    <Kr d="M104 112V148" /><Kr d="M216 112V148" /><Kr d="M104 112H140" /><Kr d="M180 112H216" />
  </g>}</Mini>
);
const Fazowy = () => (
  <Mini id="faz" title="Frez do fazowania na krawędzi">{(c) => <g>
    <Mat c={c} d={P([[24, 92], [128, 92], [158, 122], [158, 168], [24, 168]])} />
    <FrezPion id="mnf" x={178} yTip={142} d={100} lc={76} ch={44} dCh={52} k="fazowy" dt={0.01} kat={90} /><Kr d="M128 92L158 122" /><Obrot c={c} x={178} y={36} r={34} />
  </g>}</Mini>
);
const WiertloKrete = () => (
  <Mini id="wie" title="Wiertło kręte w pełnym materiale">{(c) => <g>
    <Otwor c={c} x={160} r={27} dno={[[133, 128], [160, 143], [187, 128]]} y1={170} />
    <g transform="rotate(90 160 0) translate(0 0)"><Wiertlo id="mnw" x0={170} xTip={303} y={0} d={54} lc={104} phi={122} dCh={40} /></g>
    <Kr d="M133 128L160 143L187 128" />
  </g>}</Mini>
);
const WiertloPlytki = () => (
  <Mini id="wpl" title="Wiertło z płytką środkową i obwodową">{(c) => <g>
    <Otwor c={c} x={160} r={42} dno={[[118, 142], [202, 142]]} y1={170} />
    <rect x={106} y={8} width={108} height={26} className="holder" /><path d={P([[122, 34], [198, 34], [198, 124], [180, 136], [140, 136], [122, 124]])} className="cutter" />
    <path d={P([[156, 142], [158, 120], [202, 120], [202, 142]])} className="holder" />
    <path d={P([[118, 142], [118, 122], [146, 118], [148, 142]])} className="met-plytka" /><path d={P([[168, 142], [170, 120], [202, 122], [202, 142]])} className="met-plytka" />
    <Os d="M160 4V166" />
  </g>}</Mini>
);
const Nawiertak = () => (
  <Mini id="naw" title="Nawiertak NC nad wgłębieniem">{(c) => <g>
    <Mat c={c} d={P([[24, 96], [118, 96], [160, 138], [202, 96], [296, 96], [296, 168], [24, 168]])} />
    <rect x={126} y={6} width={68} height={76} className="cutter" /><path d={P([[126, 82], [194, 82], [160, 116]])} className="cutter" /><path d="M160 12V108" className="met-rowek" />
    <Kr d="M126 82L160 116L194 82" /><Kr d="M118 96L160 138L202 96" /><Posuw c={c} d="M222 40V78" />
  </g>}</Mini>
);
const zygzak = (x: number, y0: number, y1: number, s: number, p = 9): Pkt[] => { const o: Pkt[] = []; for (let y = y0; y < y1; y += p) o.push([x, y], [x + s * 7, Math.min(y1, y + p / 2)]); o.push([x, y1]); return o; };
const GwintownikMini = () => (
  <Mini id="gwt" title="Gwintownik w otworze">{(c) => <g>
    <Mat c={c} d={P([[40, 84], ...zygzak(139, 84, 138, -1), [139, 170], [40, 170]])} /><Mat c={c} d={P([[280, 84], ...zygzak(181, 84, 138, 1), [181, 170], [280, 170]])} />
    <Gwintownik id="mngw" x={160} yTip={156} d={56} p={9} gw={108} nakroj={22} l={150} rowki="proste" />
    <Kr d={L(zygzak(139, 84, 138, -1))} /><Kr d={L(zygzak(181, 84, 138, 1))} />
  </g>}</Mini>
);
const FrezGwint = () => (
  <Mini id="fgw" title="Frez do gwintów obiega otwór">{(c) => <g>
    <path d={`M30 14H290V166H30ZM${160 + 68} 90A68 68 0 1 0 ${160 - 68} 90A68 68 0 1 0 ${160 + 68} 90Z`} fillRule="evenodd" fill={c.hatch} className="p-con" />
    <circle cx={160} cy={90} r={61} className="p-acc" fill="none" strokeDasharray="4 3" />
    <circle cx={196} cy={90} r={32} className="cutter" /><circle cx={196} cy={90} r={17} className="holder" /><Kr d={L(luk(196, 90, 32, -42, 42))} />
    <Posuw c={c} d={L(luk(160, 90, 36, 62, 205))} /><circle cx={160} cy={90} r={2.5} className="pt" />
  </g>}</Mini>
);
const RozwiertakMini = () => (
  <Mini id="roz" title="Rozwiertak zdejmuje cienki naddatek">{(c) => <g>
    <Otwor c={c} x={160} r={32} y0={70} y1={168} />
    <path d={P([[128, 122], [135, 130], [135, 168], [128, 168]])} className="met-wior-f" /><path d={P([[192, 122], [185, 130], [185, 168], [192, 168]])} className="met-wior-f" />
    <rect x={142} y={6} width={36} height={34} className="holder" /><path d={P([[128, 40], [192, 40], [192, 122], [184, 132], [136, 132], [128, 122]])} className="cutter" />
    {[143, 160, 177].map((x) => <path key={x} d={`M${x} 46V128`} className="met-rowek" />)}<Kr d="M128 122L136 132" /><Kr d="M192 122L184 132" />
  </g>}</Mini>
);
const WytaczadloG = ({ c }: { c: Ctx }) => (
  <g>
    <Mat c={c} d={P([[40, 82], [104, 82], [104, 136], [114, 136], [114, 170], [40, 170]])} /><Mat c={c} d={P([[216, 82], [280, 82], [280, 170], [206, 170], [206, 136], [216, 136]])} />
    <rect x={136} y={6} width={48} height={34} className="holder" /><rect x={124} y={40} width={72} height={56} className="cutter" /><rect x={132} y={96} width={64} height={26} className="holder" />
    <path d={P([[190, 100], [216, 134], [206, 140], [186, 124]])} className="met-plytka" /><Kr d="M216 134L206 140" /><Obrot c={c} x={160} y={26} r={46} /><Os d="M160 4V172" />
  </g>
);
const Wytaczadlo = () => <Mini id="wyt" title="Wytaczadło: obraca się narzędzie">{(c) => <WytaczadloG c={c} />}</Mini>;
const NozZewn = () => (
  <Mini id="nzw" title="Nóż zewnętrzny toczy czop">{(c) => <g>
    <Mat c={c} d={P([[20, 22], [144, 22], [144, 40], [286, 40], [286, 108], [144, 108], [144, 126], [20, 126]])} /><Os d="M8 74H312" />
    <path d={P([[158, 132], [206, 124], [262, 150], [262, 178], [150, 178]])} className="holder" /><Plytka k="C" tip={[144, 108]} kier={-45} s={3.6} />
    <Kr d={L([[144, 108], [148, 130]])} /><Posuw c={c} d="M128 146H84" /><ObrotP c={c} x={296} y={74} r={24} />
  </g>}</Mini>
);
const WytaczakG = ({ c }: { c: Ctx }) => (
  <g>
    <Mat c={c} d={P([[30, 18], [208, 18], [208, 46], [92, 46], [92, 56], [30, 56]])} /><Mat c={c} d={P([[30, 162], [208, 162], [208, 134], [92, 134], [92, 124], [30, 124]])} /><Os d="M10 90H312" />
    <rect x={104} y={62} width={150} height={34} className="cutter" /><rect x={254} y={48} width={48} height={62} className="holder" /><path d={P([[92, 46], [116, 50], [122, 72], [100, 72]])} className="met-plytka" />
    <Kr d="M92 46L100 72" /><ObrotP c={c} x={222} y={90} r={58} />
  </g>
);
const Wytaczak = () => <Mini id="wtk" title="Wytaczak: obraca się przedmiot">{(c) => <WytaczakG c={c} />}</Mini>;
const PrzecinakMini = () => (
  <Mini id="prz" title="Przecinak wchodzi w obwód pręta">{(c) => <g>
    <Mat c={c} d={P([[20, 26], [286, 26], [286, 110], [172, 110], [172, 84], [142, 84], [142, 110], [20, 110]])} /><Os d="M8 68H312" />
    <rect x={148} y={96} width={18} height={56} className="cutter" /><rect x={126} y={146} width={62} height={32} className="holder" /><path d={P([[142, 84], [172, 84], [169, 100], [145, 100]])} className="met-plytka" />
    <Kr d="M142 84H172" /><Posuw c={c} d="M210 164V124" /><ObrotP c={c} x={296} y={68} r={24} />
  </g>}</Mini>
);
const NozGwint = () => {
  const z: Pkt[] = []; for (let x = 110; x < 286; x += 22) z.push([x, 112], [x + 11, 94]); z.push([286, 112]);
  return <Mini id="ngw" title="Nóż do gwintów w zarysie gwintu">{(c) => <g>
    <Mat c={c} d={P([[20, 26], [286, 26], [286, 112], ...[...z].reverse().slice(1), [20, 112]])} /><Os d="M8 62H312" />
    <path d={P([[187, 94], [170, 124], [204, 124]])} className="met-plytka" /><path d={P([[160, 122], [214, 122], [214, 178], [160, 178]])} className="holder" />
    <Kr d="M176 112L187 94L198 112" /><Posuw c={c} d="M146 146H102" /><ObrotP c={c} x={296} y={62} r={24} />
  </g>}</Mini>;
};

/** Porównanie w karcie wytaczadła (uwaga N03 raportu 04): te same sylwetki, co na kartach listy. */
const DwaUstawienia = () => (
  <Fig id="mn-dwa" title="Wytaczadło i wytaczak" h={306} legend={[["acc", "ostrze i ruch obrotowy"], "stock"]}
    caption={<>U góry frezarka z pionową osią wrzeciona, na dole tokarka z osią poziomą. Proporcje poglądowe.</>}>
    {(c) => <g>
      <g transform="translate(0 6) scale(.78)"><WytaczadloG c={c} /></g><T x={250} y={52} cls="t-b">Wytaczadło</T><T x={250} y={72} cls="t-sm">obraca się</T><T x={250} y={88} cls="t-sm">narzędzie</T>
      <path d="M12 153H348" className="p-ext" />
      <g transform="translate(0 162) scale(.78)"><WytaczakG c={c} /></g><T x={250} y={208} cls="t-b">Wytaczak</T><T x={250} y={228} cls="t-sm">obraca się</T><T x={250} y={244} cls="t-sm">przedmiot</T>
    </g>}
  </Fig>
);

/* ================= Obliczenia ================= */
const Napis = ({ x, y, children, acc = false, a = "middle" }: { x: number; y: number; children: string; acc?: boolean; a?: "middle" | "start" | "end" }) => <T x={x} y={y} anchor={a} cls={`t-b${acc ? " t-acc" : ""}`}>{children}</T>;
const Obroty = () => (
  <Mini id="ovc" title="Te same obroty, większa średnica: większa prędkość na obwodzie">{(c) => <g>
    {([[92, 34, 40], [220, 60, 72]] as const).map(([x, r, l]) => <g key={x}><circle cx={x} cy={102} r={r} fill={c.hatch} className="p-con" /><circle cx={x} cy={102} r={2.5} className="pt" /><Glowny c={c} d={`M${x} ${102 - r}H${x + l}`} /><Napis x={x + l / 2} y={102 - r - 8} acc>Vc</Napis><path d={L(luk(x, 102, 16, 150, -40))} className="p-dim" markerEnd={c.a("dim")} /></g>)}
    <Napis x={92} y={130}>n</Napis><Napis x={220} y={134}>n</Napis>
  </g>}</Mini>
);
const PosuwMini = () => (
  <Mini id="ofz" title="Cztery kolejne ślady ostrzy w odstępie fz">{(c) => <g>
    <Mat c={c} d={`M40 40H296V140H40Z`} /><path d="M40 41H196A49 49 0 0 1 196 139H40Z" className="panel-bg" /><path d="M40 40H196M40 140H196" className="p-con" />
    {[0, 1, 2, 3].map((i) => <path key={i} d={`M${120 + i * 26} 42A48 48 0 0 1 ${120 + i * 26} 138`} className={i === 3 ? "p-acc thick" : "p-acc"} fill="none" opacity={0.45 + i * 0.18} />)}
    <path d="M194 90H220" className="p-dim" markerStart={c.a("dim")} markerEnd={c.a("dim")} /><Napis x={208} y={80} acc>fz</Napis><Posuw c={c} d="M60 90H104" /><Napis x={82} y={78}>vf</Napis>
  </g>}</Mini>
);
const Grubosc = () => {
  const R = 92, f = 26, A = 62, w = (a: number): Pkt => [150 + R * Math.sin((a * Math.PI) / 180), 164 - R * Math.cos((a * Math.PI) / 180)];
  const zew = Array.from({ length: 31 }, (_, i) => w((A * i) / 30)), wew = zew.map(([x, y]) => [x - f, y] as Pkt);
  return <Mini id="ohx" title="Warstwa cieńsza niż posuw na ostrze">{(c) => <g>
    <Mat c={c} d={P([[24, 24], [296, 24], [296, zew[30][1]], ...[...zew].reverse(), [124, 72], [24, 72]])} />
    <path d={P([...zew, ...[...wew].reverse()])} className="met-wior-f" />
    <path d={`M${n2(wew[30][0])} ${n2(zew[30][1] + 12)}H${n2(zew[30][0])}`} className="p-dim" markerStart={c.a("dim")} markerEnd={c.a("dim")} /><Napis x={zew[30][0] - f / 2} y={zew[30][1] + 30}>fz</Napis>
    {(() => { const p = w(38), q: Pkt = [p[0] - f * 0.6 * Math.sin((38 * Math.PI) / 180), p[1] + f * 0.6 * Math.cos((38 * Math.PI) / 180)]; return <g><path d={L([q, p])} className="p-acc thick" /><Napis x={q[0] - 12} y={q[1] + 14} acc>h</Napis></g>; })()}
    <Napis x={62} y={120}>{"h < fz"}</Napis>
  </g>}</Mini>;
};
const Czas = () => (
  <Mini id="ocz" title="Czas to droga podzielona przez posuw">{(c) => <g>
    <Mat c={c} d="M64 84H222V130H64Z" /><rect x={246} y={56} width={34} height={28} rx={2} className="cutter" /><Kr d="M246 56V84" />
    <Posuw c={c} d="M246 70H50" /><path d="M50 150H246" className="p-dim" markerStart={c.a("dim")} markerEnd={c.a("dim")} /><path d="M50 60V156M246 88V156" className="p-ext" /><Napis x={148} y={170} acc>droga</Napis><Napis x={148} y={60}>vf</Napis>
    <circle cx={56} cy={32} r={18} className="p-con" fill="none" /><path d="M56 20V32L65 38" className="p-acc thick" fill="none" />
  </g>}</Mini>
);
const Wydajnosc = () => (
  <Mini id="oq" title="Objętość usuwana w ciągu minuty">{(c) => <g>
    <path d={P([[50, 70], [104, 34], [282, 34], [228, 70]])} className="p-fill-acc" /><path d={P([[50, 70], [228, 70], [228, 118], [50, 118]])} className="p-fill-acc" /><path d={P([[228, 70], [282, 34], [282, 82], [228, 118]])} className="p-fill-acc" />
    <path d={`${P([[50, 70], [104, 34], [282, 34], [228, 70]])}M50 70V118H228V70M228 118L282 82V34`} className="p-acc thick" fill="none" />
    <path d="M50 136H228" className="p-dim" markerStart={c.a("dim")} markerEnd={c.a("dim")} /><Napis x={139} y={156}>vf</Napis><Napis x={36} y={99}>ap</Napis><Napis x={66} y={46}>ae</Napis><Napis x={139} y={100} acc>Q</Napis>
  </g>}</Mini>
);
const Moc = () => (
  <Mini id="omc" title="Potrzeba i możliwości wrzeciona przy tych samych obrotach">{(c) => <g>
    <path d="M48 150H300" className="p-dim" markerEnd={c.a("dim")} /><path d="M48 150V20" className="p-dim" markerEnd={c.a("dim")} /><path d="M48 150L150 62H286" className="p-con" fill="none" /><path d={P([[48, 150], [150, 62], [286, 62], [286, 150]])} className="p-fill-s2" />
    <path d="M92 150V46" className="p-cons" /><circle cx={92} cy={112} r={4} className="pt" /><circle cx={92} cy={46} r={6} className="mz-on" /><Napis x={106} y={42} acc a="start">potrzeba</Napis><Napis x={224} y={52}>wrzeciono</Napis><Napis x={292} y={170}>n</Napis><Napis x={34} y={32}>P</Napis>
  </g>}</Mini>
);
const Strz2 = ({ c, y, z, na }: { c: Ctx; y: number; z: string; na: string }) => <g><Napis x={206} y={y} a="start">{z}</Napis><path d={`M236 ${y - 4}H262`} className="p-dim" markerEnd={c.a("dim")} /><Napis x={270} y={y} acc a="start">{na}</Napis></g>;
const DoborWier = () => (
  <Mini id="odw" title="Z katalogu do programu: wiercenie">{(c) => <g>
    <Mat c={c} d={P([[24, 78], [77, 78], [77, 134], [100, 147], [123, 134], [123, 78], [176, 78], [176, 168], [24, 168]])} />
    <g transform="rotate(90 100 0)"><Wiertlo id="mnod" x0={106} xTip={247} y={0} d={46} lc={104} phi={122} dCh={34} /></g><Kr d="M77 134L100 147L123 134" />
    <Strz2 c={c} y={72} z="Vc" na="S" /><Strz2 c={c} y={118} z="fn" na="F" />
  </g>}</Mini>
);
const DoborTocz = () => (
  <Mini id="odt" title="Z katalogu do programu: toczenie">{(c) => <g>
    <Mat c={c} d={P([[16, 34], [104, 34], [104, 52], [180, 52], [180, 92], [104, 92], [104, 110], [16, 110]])} /><Os d="M8 72H190" />
    <Plytka k="C" tip={[104, 92]} kier={-45} s={3} /><path d={P([[118, 118], [160, 112], [176, 160], [124, 160]])} className="holder" /><Plytka k="C" tip={[104, 92]} kier={-45} s={3} /><Kr d="M104 92L107 110" /><Posuw c={c} d="M90 128H52" />
    <Strz2 c={c} y={72} z="Vc" na="S" /><Strz2 c={c} y={118} z="fn" na="F" />
  </g>}</Mini>
);
const DoborFrez = () => (
  <Mini id="odf" title="Z katalogu do programu: frezowanie">{(c) => <g>
    <Mat c={c} d={P([[16, 134], [118, 134], [118, 92], [184, 92], [184, 168], [16, 168]])} /><FrezPion id="mnof" x={90} yTip={134} d={56} lc={74} ch={34} dCh={40} /><Kr d="M62 134H118V92" /><Obrot c={c} x={90} y={22} r={26} />
    <Strz2 c={c} y={72} z="Vc" na="S" /><Strz2 c={c} y={118} z="fz" na="F" />
  </g>}</Mini>
);

export const miniFigs: Record<string, () => ReactNode> = {
  "tech-mini-geometria": () => <Geometria />, "tech-mini-rodzaje-frezow": () => <Rodzaje />, "tech-mini-frez-palcowy": () => <Palcowy />, "tech-mini-frez-kulisty": () => <Kulisty />,
  "tech-mini-glowica": () => <Glowica />, "tech-mini-frez-teowy": () => <Teowy />, "tech-mini-frez-fazowy": () => <Fazowy />, "tech-mini-wiertlo": () => <WiertloKrete />,
  "tech-mini-wiertlo-plytki": () => <WiertloPlytki />, "tech-mini-nawiertak": () => <Nawiertak />, "tech-mini-gwintownik": () => <GwintownikMini />, "tech-mini-frez-gwint": () => <FrezGwint />,
  "tech-mini-rozwiertak": () => <RozwiertakMini />, "tech-mini-wytaczadlo": () => <Wytaczadlo />, "tech-mini-noz-zewnetrzny": () => <NozZewn />, "tech-mini-wytaczak": () => <Wytaczak />,
  "tech-wytaczadlo-a-wytaczak": () => <DwaUstawienia />, "tech-mini-przecinak": () => <PrzecinakMini />, "tech-mini-noz-gwint": () => <NozGwint />,
  "tech-mini-obroty": () => <Obroty />, "tech-mini-posuw": () => <PosuwMini />, "tech-mini-grubosc": () => <Grubosc />, "tech-mini-czas": () => <Czas />, "tech-mini-wydajnosc": () => <Wydajnosc />,
  "tech-mini-moc": () => <Moc />, "tech-mini-dobor-wiercenia": () => <DoborWier />, "tech-mini-dobor-toczenia": () => <DoborTocz />, "tech-mini-dobor-frezowania": () => <DoborFrez />,
};
