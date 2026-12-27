import type { ReactNode } from "react";
import { Dim, Fig, T } from "@/components/fig";
import { WalekSeg } from "@/components/fig-narzedzia";

/*
  Rysunki działu Proces technologiczny, część 4 (PT-3): obróbka cieplna w procesie, dokumentacja, projektowanie procesu.
  Szerokość 360, tytuły paneli na y ≥ 40 (prawy górny róg zasłaniają przyciski rysunku). Proporcje poglądowe.
*/

type Pt = [number, number];
const P = (pts: Pt[], close = true) => pts.map(([x, y], i) => `${i ? "L" : "M"} ${x.toFixed(1)} ${y.toFixed(1)}`).join(" ") + (close ? " Z" : "");

/** Obrys wałka stopniowanego (rzut z boku) z odcinków [x0, x1, połowa wysokości], oś na cy. */
function walek(cy: number, seg: [number, number, number][]) {
  const top: Pt[] = [], bot: Pt[] = [];
  seg.forEach(([x0, x1, h]) => { top.push([x0, cy - h], [x1, cy - h]); bot.unshift([x1, cy + h], [x0, cy + h]); });
  return P([...top, ...bot]);
}

/** Prostokąt z podpisem (schematy przebiegu i dokumentów). */
function Box({ x, y, w, h, t, t2, cls = "panel-bg", tcls = "t-sm t-b", dash }: { x: number; y: number; w: number; h: number; t: string; t2?: string; cls?: string; tcls?: string; dash?: boolean }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={4} className={cls} />
      <rect x={x} y={y} width={w} height={h} rx={4} className="p-con" fill="none" strokeDasharray={dash ? "5 3" : undefined} />
      <T x={x + 10} y={y + (t2 ? h / 2 - 2 : h / 2 + 4)} cls={tcls}>{t}</T>
      {t2 && <T x={x + 10} y={y + h / 2 + 12} cls="t-sm t-mut">{t2}</T>}
    </g>
  );
}

/* ================= zakresy temperatur obróbki cieplnej ================= */
export function HeatRanges() {
  const X = (t: number) => 40 + t * 0.3; // 0–1000 °C → 40–340
  const rows: { t: string; a: number; b: number; cls: string; open?: "l" | "r"; note?: string }[] = [
    { t: "odpuszczanie niskie", a: 150, b: 250, cls: "p-fill-acc" },
    { t: "odpuszczanie średnie", a: 250, b: 500, cls: "p-fill-acc" },
    { t: "odpuszczanie wysokie", a: 500, b: 650, cls: "p-fill-acc" },
    { t: "wyżarzanie odprężające", a: 400, b: 650, cls: "p-fill-s2", open: "l", note: "poniżej Ac1, zwykle < 650" },
    { t: "azotowanie gazowe", a: 500, b: 600, cls: "p-fill-s2", open: "r", note: "zwykle > 500" },
    { t: "hartowanie", a: 830, b: 850, cls: "p-fill-bad", note: "A3 + 30…50 °C" },
  ];
  return (
    <Fig id="phc" title="Temperatury obróbki cieplnej stali" h={300}
      legend={[["acc", "odpuszczanie"], ["s2", "wyżarzanie i azotowanie"], ["bad", "hartowanie"]]}
      caption={<>Zakresy według Pancielejki i broszury voestalpine; położenie A3 jest schematyczne, bo zależy od składu stali.</>}>
      {() => (
        <g>
          {rows.map((r, i) => {
            const y = 56 + i * 34;
            return (
              <g key={r.t}>
                <T x={40} y={y} cls="t-sm t-b">{r.t}</T>
                {r.note && <T x={340} y={y} anchor="end" cls="t-sm t-mut">{r.note}</T>}
                <rect x={X(r.a)} y={y + 6} width={X(r.b) - X(r.a)} height={12} className={r.cls} />
                <rect x={X(r.a)} y={y + 6} width={X(r.b) - X(r.a)} height={12} className="p-con" fill="none" strokeDasharray={r.open ? "4 3" : undefined} />
              </g>
            );
          })}
          <line x1={X(800)} y1={234} x2={X(800)} y2={262} className="p-cons" />
          <T x={X(800) - 4} y={256} anchor="end" cls="t-sm t-mut">A3 (zależy od stali)</T>
          <line x1={40} y1={262} x2={340} y2={262} className="p-con" />
          {[0, 200, 400, 600, 800, 1000].map((t) => (
            <g key={t}>
              <line x1={X(t)} y1={262} x2={X(t)} y2={268} className="p-con" />
              <T x={X(t)} y={282} anchor="middle" cls="t-sm t-mono">{t}</T>
            </g>
          ))}
          <T x={340} y={296} anchor="end" cls="t-sm t-mut">°C</T>
        </g>
      )}
    </Fig>
  );
}

/* ================= miejsce obróbki cieplnej w marszrucie ================= */
export function HeatInRoute() {
  const steps: { t: string; t2: string; heat?: boolean; opt?: boolean; n: string }[] = [
    { t: "toczenie zgrubne", t2: "stan miękki", n: "" },
    { t: "wysokie odpuszczanie", t2: "albo odprężanie", heat: true, opt: true, n: "500–650 °C" },
    { t: "toczenie kształtujące", t2: "z naddatkiem", n: "0,3 mm na ⌀" },
    { t: "hartowanie + odpuszczanie", t2: "", heat: true, n: "od ok. 55 HRC" },
    { t: "szlifowanie", t2: "albo toczenie na twardo", n: "wymiar z rysunku" },
  ];
  return (
    <Fig id="pmr" title="Gdzie w procesie wypada obróbka cieplna" h={242}
      legend={[["s2", "obróbka skrawaniem"], ["acc", "obróbka cieplna"]]}
      caption={<>Kolejność uproszczona z marszruty wału u Świcia. Po hartowaniu zostaje tylko obróbka wykańczająca.</>}>
      {(c) => (
        <g>
          {steps.map((s, i) => {
            const y = 10 + i * 46;
            return (
              <g key={s.t}>
                <Box x={14} y={y} w={210} h={34} t={s.t} t2={s.t2 || undefined} cls={s.heat ? "p-fill-acc" : "p-fill-s2"} dash={s.opt} />
                <T x={236} y={y + 21} cls="t-sm t-mono">{s.n}</T>
                {i < steps.length - 1 && <line x1={119} y1={y + 34} x2={119} y2={y + 44} className="p-con" markerEnd={c.a("dim")} />}
              </g>
            );
          })}
        </g>
      )}
    </Fig>
  );
}

/* ================= twardość a sposób obróbki ================= */
export function HardnessLadder() {
  const rows: [string, number, number][] = [["węglik", 20, 45], ["ceramika", 45, 60], ["PCBN", 55, 70]];
  const x0 = 76, k = 5.2, X = (hrc: number) => x0 + (hrc - 20) * k, dol = 130; // HRC 20 → x0
  return (
    <Fig id="pth" title="Twardość stali a materiał ostrza" h={156}
      legend={[["s2", "ostrze do danej twardości"], ["acc", "początek stali hartowanej"]]}
      caption={<>Zakresy według przewodnika ISCAR do toczenia. Granicę ok. 55 HRC dla stali hartowanej podaje Sandvik Coromant.</>}>
      {() => (
        <g>
          {[20, 30, 40, 50, 60, 70].map((v) => (
            <g key={v}>
              <line x1={X(v)} y1={10} x2={X(v)} y2={dol} className="p-cons" />
              <T x={X(v)} y={dol + 16} anchor="middle" cls="t-sm t-mono">{v}</T>
            </g>
          ))}
          {rows.map(([n, od, do_], i) => {
            const y = 20 + i * 36;
            return (
              <g key={n}>
                <T x={x0 - 8} y={y + 16} anchor="end" cls="t-sm t-b">{n}</T>
                <rect x={X(od)} y={y} width={(do_ - od) * k} height={24} rx={4} className="p-fill-s2" />
                <T x={X(od) + 8} y={y + 16} cls="t-sm t-mono">{i ? `${od}–${do_}` : `do ${do_}`}</T>
              </g>
            );
          })}
          <line x1={X(55)} y1={6} x2={X(55)} y2={dol} className="p-acc thick" />
          <T x={x0 - 16} y={dol + 16} anchor="end" cls="t-sm t-mut">HRC</T>
        </g>
      )}
    </Fig>
  );
}

/* ================= odkształcenie po hartowaniu ================= */
export function QuenchDistortion() {
  const seg: [number, number, number][] = [[40, 110, 14], [110, 250, 20], [250, 320, 14]];
  const sag = 6;
  const bent = (cy: number, h: number) => `M 40 ${cy - h} Q 180 ${cy - h + 2 * sag} 320 ${cy - h} L 320 ${cy + h} Q 180 ${cy + h + 2 * sag} 40 ${cy + h} Z`;
  return (
    <Fig id="phd" title="Odkształcenie po hartowaniu i naddatek" h={256}
      legend={[["allow", "naddatek na obróbkę po hartowaniu"], ["acc", "wymiar gotowy"], "walek"]}
      caption={<>Długi wałek wygina się przy hartowaniu (tu przesadnie); naddatek musi pokryć ugięcie, żeby szlifowanie wyprowadziło prostą oś.</>}>
      {() => (
        <g>
          <T x={40} y={46} cls="t-sm t-b">przed hartowaniem</T>
          <rect x={40} y={55} width={280} height={60} className="allow" />
          <WalekSeg cy={85} seg={seg} />
          <line x1={24} y1={85} x2={336} y2={85} className="axis-c" />
          <T x={40} y={150} cls="t-sm t-b">po hartowaniu (ugięcie przesadzone)</T>
          <path d={bent(190, 30)} className="allow" />
          <path d={bent(190, 30)} className="p-con" fill="none" />
          <path d={walek(190, seg)} fill="none" className="p-acc thick" />
          <line x1={24} y1={190} x2={336} y2={190} className="axis-c" />
          <T x={180} y={248} anchor="middle" cls="t-sm t-mut">kontur gotowy musi zmieścić się w wygiętym półwyrobie</T>
        </g>
      )}
    </Fig>
  );
}

/* ================= warstwa utwardzona a szlifowanie ================= */
export function CaseDepth() {
  const yS = 70, g = 16, cs = 50;
  return (
    <Fig id="pwh" title="Warstwa utwardzona i naddatek na szlifowanie" h={236}
      legend={[["allow", "naddatek zdejmowany szlifowaniem"], ["acc", "warstwa utwardzona"], "stock"]}
      caption={<>Szlifowanie zdejmuje część warstwy utwardzonej; dlatego rysunek podaje głębokość warstwy przed albo po szlifowaniu (NPTEL).</>}>
      {(c) => (
        <g>
          <rect x={40} y={yS} width={200} height={g} className="allow" />
          <rect x={40} y={yS} width={200} height={g + cs} className="p-fill-acc" opacity={0.85} />
          <rect x={40} y={yS} width={200} height={g} className="allow" />
          <rect x={40} y={yS + g + cs} width={200} height={90} fill={c.hatch} className="p-con" />
          <line x1={40} y1={yS} x2={240} y2={yS} className="p-con" strokeDasharray="5 3" />
          <line x1={40} y1={yS + g} x2={240} y2={yS + g} className="p-acc thick" />
          <T x={140} y={yS + g + 30} anchor="middle" cls="t-sm t-b">warstwa twarda</T>
          <T x={140} y={yS + g + cs + 50} anchor="middle" cls="t-sm t-b">rdzeń bardziej miękki</T>
          <Dim c={c} x1={258} y1={yS} x2={258} y2={yS + g + cs} label="" />
          <T x={266} y={yS + 14} cls="t-sm">przed</T>
          <Dim c={c} x1={312} y1={yS + g} x2={312} y2={yS + g + cs} label="" />
          <T x={320} y={yS + g + 34} cls="t-sm t-b">po</T>
          <T x={40} y={yS - 8} cls="t-sm t-mut">powierzchnia po obróbce cieplnej</T>
        </g>
      )}
    </Fig>
  );
}

/* ================= zestaw dokumentów ================= */
export function DocTree() {
  const rows: [number, string, string?][] = [
    [0, "rysunek konstrukcyjny", "wymagania"],
    [0, "karta technologiczna", "cały proces"],
    [1, "karta instrukcyjna", "jedna operacja"],
    [2, "rysunek operacyjny", "stan po op."],
    [2, "karta ustawienia CNC", "+ program"],
    [1, "karta obróbki cieplnej"],
    [1, "karta kontroli", "pomiary"],
  ];
  return (
    <Fig id="pdw" title="Dokumenty procesu technologicznego" h={300}
      caption={<>Karta technologiczna opisuje cały proces; z niej wynikają dokumenty dla pojedynczych operacji (NDAP, ZPE, Politechnika Krakowska).</>}>
      {() => (
        <g>
          {rows.map(([lv, t, t2], i) => {
            const y = 50 + i * 34, x = 14 + lv * 26;
            return (
              <g key={t}>
                {lv > 0 && <path d={`M ${x - 14} ${y - 6} L ${x - 14} ${y + 13} L ${x} ${y + 13}`} className="p-cons" fill="none" />}
                <Box x={x} y={y} w={346 - x} h={27} t={t} cls={lv === 0 ? "p-fill-acc" : "panel-bg"} />
                {t2 && <T x={340} y={y + 18} anchor="end" cls="t-sm t-mut">{t2}</T>}
              </g>
            );
          })}
        </g>
      )}
    </Fig>
  );
}

/* ================= karta instrukcyjna (wzór) ================= */
export function InstructionCard() {
  const seg: [number, number, number][] = [[60, 120, 18], [120, 220, 26], [220, 260, 18]];
  return (
    <Fig id="pki" title="Karta instrukcyjna operacji — układ" h={318}
      legend={[["acc", "powierzchnie obrabiane w operacji"], "walek"]}
      caption={<>Układ według Politechniki Krakowskiej i Zycha: nagłówek z KT, szkic stanu po operacji z bazami, tabela zabiegów; treść przyjęta do przykładu.</>}>
      {() => (
        <g>
          <rect x={10} y={44} width={340} height={266} className="p-con" fill="none" />
          <line x1={10} y1={68} x2={350} y2={68} className="p-con" />
          <T x={18} y={61} cls="t-sm t-b">Op. 40 · toczenie CNC</T>
          <T x={342} y={61} anchor="end" cls="t-sm t-mut">uchwyt: kły + zabierak</T>
          <WalekSeg cy={120} seg={seg} />
          <path d={`M 60 ${120 - 18} L 120 ${120 - 18} M 120 ${120 - 26} L 220 ${120 - 26} M 220 ${120 - 18} L 260 ${120 - 18}`} className="p-acc thick" fill="none" />
          <line x1={40} y1={120} x2={280} y2={120} className="axis-c" />
          <path d={P([[60, 120], [48, 112], [48, 128]])} className="p-fill-acc" />
          <path d={P([[260, 120], [272, 112], [272, 128]])} className="p-fill-acc" />
          <T x={300} y={124} cls="t-sm t-mut">nakiełki</T>
          <line x1={10} y1={170} x2={350} y2={170} className="p-con" />
          {[["Nr", 18], ["Zabieg", 40], ["Narzędzie", 188], ["vc · f · ap", 258]].map(([t, x]) => <T key={t as string} x={x as number} y={188} cls="t-sm t-b">{t as string}</T>)}
          <line x1={10} y1={196} x2={350} y2={196} className="p-cons" />
          {[
            ["1", "toczyć ⌀50", "nóż 93°", "200·0,15·1"],
            ["2", "toczyć ⌀40 + 0,3", "nóż 93°", "200·0,15·1"],
            ["3", "fazować 1×45°", "nóż 93°", "200·0,1·—"],
          ].map((r, i) => (
            <g key={r[0]}>
              <T x={18} y={216 + i * 22} cls="t-sm t-mono">{r[0]}</T>
              <T x={40} y={216 + i * 22} cls="t-sm">{r[1]}</T>
              <T x={188} y={216 + i * 22} cls="t-sm">{r[2]}</T>
              <T x={258} y={216 + i * 22} cls="t-sm t-mono">{r[3]}</T>
            </g>
          ))}
          <T x={18} y={296} cls="t-sm t-mut">kontrola: mikrometr ⌀40, ⌀50 · czasy tj, tpz</T>
        </g>
      )}
    </Fig>
  );
}

/* ================= karta ustawienia CNC ================= */
export function SetupSheet() {
  return (
    <Fig id="pku" title="Karta ustawienia frezarki CNC — układ" h={318}
      legend={[["acc", "punkt zerowy przedmiotu"], "plyta"]}
      caption={<>Przykładowy układ na jednej stronie: uchwyt i jego miejsce, punkt zerowy z rejestrem, lista narzędzi i kontrola pierwszej sztuki.</>}>
      {(c) => (
        <g>
          <rect x={10} y={44} width={340} height={266} className="p-con" fill="none" />
          <T x={18} y={61} cls="t-sm t-b">Op. 20 · program O0020 · G54</T>
          <line x1={10} y1={68} x2={350} y2={68} className="p-con" />
          {/* imadło z góry */}
          <rect x={40} y={84} width={170} height={20} className="clamp" />
          <rect x={40} y={150} width={170} height={20} className="clamp" />
          <rect x={60} y={104} width={130} height={46} className="p-con plyta" />
          <rect x={30} y={104} width={10} height={46} className="clamp" />
          <circle cx={60} cy={150} r={7} className="p-fill-acc" />
          <path d="M 60 150 L 60 143 A 7 7 0 0 1 67 150 Z" className="p-con" fill="none" />
          <T x={68} y={166} cls="t-sm t-acc t-b">X0 Y0</T>
          <T x={220} y={110} cls="t-sm">Z0: górna</T>
          <T x={220} y={124} cls="t-sm">powierzchnia</T>
          <T x={220} y={144} cls="t-sm t-mut">zderzak z lewej</T>
          <line x1={10} y1={184} x2={350} y2={184} className="p-con" />
          {[["T", 18], ["Narzędzie", 46], ["H/D", 200], ["wysięg", 262]].map(([t, x]) => <T key={t as string} x={x as number} y={202} cls="t-sm t-b">{t as string}</T>)}
          <line x1={10} y1={210} x2={350} y2={210} className="p-cons" />
          {[
            ["1", "frez walcowy ⌀10", "1 / 1", "35 mm"],
            ["2", "nawiertak ⌀6", "2 / —", "30 mm"],
            ["3", "wiertło ⌀6,8", "3 / —", "45 mm"],
          ].map((r, i) => (
            <g key={r[0]}>
              <T x={18} y={230 + i * 22} cls="t-sm t-mono">{r[0]}</T>
              <T x={46} y={230 + i * 22} cls="t-sm">{r[1]}</T>
              <T x={200} y={230 + i * 22} cls="t-sm t-mono">{r[2]}</T>
              <T x={262} y={230 + i * 22} cls="t-sm t-mono">{r[3]}</T>
            </g>
          ))}
          <T x={18} y={300} cls="t-sm t-mut">1. sztuka: wymiary krytyczne z rysunku</T>
        </g>
      )}
    </Fig>
  );
}

/* ================= dokumentacja pełna i uproszczona ================= */
export function DocLevels() {
  const L = ["rysunek z uwagami", "karta technologiczna", "karta kalkulacyjna"];
  const R = ["rysunki części", "karta technologiczna", "karty instrukcyjne", "rysunki operacyjne", "karta kontroli", "normy czasu"];
  const col = (x: number, items: string[], cls: string) => items.map((t, i) => (
    <g key={t + x}>
      <rect x={x} y={84 + i * 30} width={160} height={24} rx={3} className={cls} />
      <rect x={x} y={84 + i * 30} width={160} height={24} rx={3} className="p-con" fill="none" />
      <T x={x + 8} y={100 + i * 30} cls="t-sm">{t}</T>
    </g>
  ));
  return (
    <Fig id="pdp" title="Dokumentacja uproszczona i pełna" h={290}
      legend={[["s2", "uproszczona"], ["acc", "pełna"]]}
      caption={<>Według e-materiału ZPE: uproszczona dla produkcji jednostkowej i małoseryjnej, pełna dla seryjnej; podobny podział miały wzory kart w dawnej normie BN-67/1063-01.</>}>
      {() => (
        <g>
          <T x={14} y={52} cls="t-sm t-b">uproszczona</T>
          <T x={14} y={70} cls="t-sm t-mut">jednostkowa, małoseryjna</T>
          <T x={186} y={52} cls="t-sm t-b">pełna</T>
          <T x={186} y={70} cls="t-sm t-mut">seryjna, wielkoseryjna</T>
          {col(14, L, "p-fill-s2")}
          {col(186, R, "p-fill-acc")}
        </g>
      )}
    </Fig>
  );
}

/* ================= etapy projektowania procesu ================= */
export function DesignSteps() {
  const ph: [string, string[]][] = [
    ["analiza", ["rysunek części i wymagania", "wielkość produkcji"]],
    ["półfabrykat", ["dobór półfabrykatu", "naddatki, rysunek półfabrykatu"]],
    ["proces", ["warianty i bazy", "operacje i ich kolejność", "obrabiarki i oprzyrządowanie"]],
    ["dokumentacja", ["karta technologiczna", "karty ustalenia i instrukcyjne"]],
  ];
  const y0s = ph.map((_, i) => 46 + ph.slice(0, i).reduce((acc, p) => acc + 30 + p[1].length * 22, 0));
  const k0s = ph.map((_, i) => ph.slice(0, i).reduce((acc, p) => acc + p[1].length, 0));
  return (
    <Fig id="pet" title="Etapy projektowania procesu" h={366}
      legend={[["acc", "faza projektu"]]}
      caption={<>Kolejność etapów według projektu Politechniki Krakowskiej, zgrupowana w cztery fazy; większość etapów ma w dziale osobny artykuł.</>}>
      {() => (
        <g>
          {ph.map(([n, items], pi) => {
            const y0 = y0s[pi];
            return (
              <g key={n}>
                <rect x={14} y={y0} width={6} height={18 + items.length * 22} className="p-fill-acc" />
                <T x={28} y={y0 + 14} cls="t-sm t-b">{n}</T>
                {items.map((t, i) => {
                  const k = k0s[pi] + i + 1;
                  return (
                    <g key={t}>
                      <circle cx={42} cy={y0 + 30 + i * 22} r={9} className="panel-bg" />
                      <circle cx={42} cy={y0 + 30 + i * 22} r={9} className="p-con" fill="none" />
                      <T x={42} y={y0 + 34 + i * 22} anchor="middle" cls="t-sm t-mono">{k}</T>
                      <T x={58} y={y0 + 34 + i * 22} cls="t-sm">{t}</T>
                    </g>
                  );
                })}
              </g>
            );
          })}
        </g>
      )}
    </Fig>
  );
}

/* ================= część do przykładu ================= */
export function ExampleShaft() {
  const cy = 120;
  const seg: [number, number, number][] = [[40, 100, 30], [100, 240, 38], [240, 300, 30]];
  return (
    <Fig id="pcz" title="Wałek do przykładu" h={262}
      legend={[["acc", "czopy ⌀40 g6: hartowane, szlifowane"], "dim"]}
      caption={<>Część przyjęta do przykładu: czopy pod łożyska, rowek wpustowy w części środkowej; wymiary w mm, proporcje poglądowe.</>}>
      {(c) => (
        <g>
          <WalekSeg cy={cy} seg={seg} />
          <path d={`M 40 ${cy - 30} L 100 ${cy - 30} M 40 ${cy + 30} L 100 ${cy + 30} M 240 ${cy - 30} L 300 ${cy - 30} M 240 ${cy + 30} L 300 ${cy + 30}`} className="p-acc thick" fill="none" />
          <rect x={140} y={cy - 38} width={60} height={9} className="hole" />
          <line x1={24} y1={cy} x2={316} y2={cy} className="axis-c" />
          <Dim c={c} x1={40} y1={cy - 30} x2={100} y2={cy - 30} off={-26} label="50" />
          <Dim c={c} x1={100} y1={cy - 38} x2={240} y2={cy - 38} off={-18} label="150" />
          <Dim c={c} x1={40} y1={cy + 30} x2={300} y2={cy + 30} off={40} label="250" />
          <T x={70} y={cy + 4} anchor="middle" cls="t-sm t-b">⌀40 g6</T>
          <T x={170} y={cy + 4} anchor="middle" cls="t-sm t-b">⌀50</T>
          <T x={270} y={cy + 4} anchor="middle" cls="t-sm t-b">⌀40 g6</T>
          <T x={170} y={cy + 22} anchor="middle" cls="t-sm t-mut">rowek 14 N9</T>
          <T x={14} y={248} cls="t-sm t-mut">materiał: 42CrMo4 ulepszony · czopy Ra 0,4</T>
        </g>
      )}
    </Fig>
  );
}

/* ================= marszruta przykładu: kształt po operacjach ================= */
export function RouteShapes() {
  const fin: [number, number, number][] = [[196, 230, 11], [230, 306, 14], [306, 340, 11]];
  const sh = (d: number): [number, number, number][] => fin.map(([a, b, h]) => [a, b, h + d]);
  const ops: { n: string; t: string; shape: [number, number, number][] | "bar"; key?: boolean; hard?: boolean }[] = [
    { n: "10", t: "cięcie pręta ⌀55", shape: "bar" },
    { n: "20", t: "toczenie zgrubne", shape: sh(4) },
    { n: "30", t: "ulepszanie cieplne", shape: sh(4) },
    { n: "40", t: "toczenie kształtujące", shape: sh(1.5) },
    { n: "50", t: "frezowanie rowka", shape: sh(1.5), key: true },
    { n: "60", t: "hartowanie czopów", shape: sh(1.5), key: true, hard: true },
    { n: "70", t: "szlifowanie czopów", shape: fin, key: true, hard: true },
  ];
  return (
    <Fig id="pfz" title="Kształt wałka po kolejnych operacjach" h={360}
      legend={[["allow", "naddatek do zdjęcia"], ["acc", "czopy hartowane"], "walek"]}
      caption={<>Marszruta przykładu: naddatek maleje z operacji na operację, a obróbka cieplna wypada między stopniami skrawania; naddatki przesadzone.</>}>
      {() => (
        <g>
          {ops.map((o, i) => {
            const cy = 62 + i * 44;
            return (
              <g key={o.n}>
                <T x={14} y={cy + 4} cls="t-sm t-mono t-b">{o.n}</T>
                <T x={36} y={cy + 4} cls="t-sm">{o.t}</T>
                {o.shape === "bar"
                  ? <>
                      <path d={`M 192 ${cy - 20} L 344 ${cy - 20} L 344 ${cy + 20} L 192 ${cy + 20} Z ${walek(cy, fin)}`} fillRule="evenodd" className="allow" />
                      <WalekSeg cy={cy} seg={fin} />
                      <rect x={192} y={cy - 20} width={152} height={40} className="p-con" fill="none" />
                    </>
                  : <>
                      {i < ops.length - 1 && <path d={`${walek(cy, o.shape)} ${walek(cy, fin)}`} fillRule="evenodd" className="allow" />}
                      <WalekSeg cy={cy} seg={fin} />
                      {o.hard && <path d={`M 196 ${cy - 11} L 230 ${cy - 11} M 196 ${cy + 11} L 230 ${cy + 11} M 306 ${cy - 11} L 340 ${cy - 11} M 306 ${cy + 11} L 340 ${cy + 11}`} className="p-acc thick" fill="none" />}
                      {o.key && <rect x={254} y={cy - 14} width={28} height={4} className="hole" />}
                    </>}
              </g>
            );
          })}
        </g>
      )}
    </Fig>
  );
}

export const procesTechFigs4: Record<string, () => ReactNode> = {
  "tech-temperatury-obrobki-cieplnej": () => <HeatRanges />,
  "tech-obrobka-cieplna-w-marszrucie": () => <HeatInRoute />,
  "tech-twardosc-a-obrobka": () => <HardnessLadder />,
  "tech-odksztalcenie-hartownicze": () => <QuenchDistortion />,
  "tech-warstwa-utwardzona": () => <CaseDepth />,
  "tech-dokumenty-procesu": () => <DocTree />,
  "tech-karta-instrukcyjna": () => <InstructionCard />,
  "tech-karta-ustawienia": () => <SetupSheet />,
  "tech-dokumentacja-pelna-uproszczona": () => <DocLevels />,
  "tech-etapy-projektowania": () => <DesignSteps />,
  "tech-walek-przyklad": () => <ExampleShaft />,
  "tech-marszruta-przyklad": () => <RouteShapes />,
};
