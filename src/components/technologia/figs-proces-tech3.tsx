import type { ReactNode } from "react";
import { Dim, Fig, T } from "@/components/fig";

/*
  Rysunki działu Proces technologiczny, część 3 (PT-2): półfabrykat, naddatki, tolerancje ISO 286, dokładność obróbki.
  Styl jak figs-proces-tech2.tsx: szerokość 360, tytuły paneli na y ≥ 40 (prawy górny róg zasłaniają przyciski rysunku).
  Proporcje poglądowe.
*/

type Pt = [number, number];
const P = (pts: Pt[], close = true) => pts.map(([x, y], i) => `${i ? "L" : "M"} ${x.toFixed(1)} ${y.toFixed(1)}`).join(" ") + (close ? " Z" : "");

/** Obrys wałka stopniowanego (rzut z boku) z odcinków [x0, x1, połowa wysokości], oś na cy. */
function walek(cy: number, seg: [number, number, number][]) {
  const top: Pt[] = [], bot: Pt[] = [];
  seg.forEach(([x0, x1, h]) => { top.push([x0, cy - h], [x1, cy - h]); bot.unshift([x1, cy + h], [x0, cy + h]); });
  return P([...top, ...bot]);
}

/* ================= wałek z pręta i z odkuwki ================= */
export function BarVsForging() {
  const seg: [number, number, number][] = [[40, 110, 16], [110, 200, 28], [200, 320, 20]];
  const forge: [number, number, number][] = [[34, 110, 20], [110, 200, 32], [200, 326, 24]];
  return (
    <Fig id="pwo" title="Ten sam wałek z pręta i z odkuwki" h={262}
      legend={[["cut", "materiał zamieniony w wióry"], ["cons", "obrys półfabrykatu"], "stock"]}
      caption={<>Gotowy wałek jest taki sam; z pręta trzeba zdjąć dużo więcej materiału niż z odkuwki o kształcie zbliżonym do gotowego.</>}>
      {(c) => (
        <g>
          <T x={34} y={48} cls="t-sm t-b">z pręta</T>
          <rect x={34} y={58} width={292} height={64} className="p-fill-cut" />
          <path d={walek(90, seg)} fill={c.hatch} className="p-con" />
          <rect x={34} y={58} width={292} height={64} className="p-con" fill="none" strokeDasharray="5 3" />
          <line x1={20} y1={90} x2={340} y2={90} className="axis-c" />
          <T x={34} y={166} cls="t-sm t-b">z odkuwki matrycowej</T>
          <path d={walek(212, forge)} className="p-fill-cut" />
          <path d={walek(212, seg)} fill={c.hatch} className="p-con" />
          <path d={walek(212, forge)} className="p-con" fill="none" strokeDasharray="5 3" />
          <line x1={20} y1={212} x2={340} y2={212} className="axis-c" />
        </g>
      )}
    </Fig>
  );
}

/* ================= dobór półfabrykatu: seria a kształt ================= */
export function BlankChoice() {
  const x0 = 70, x1 = 340, y0 = 196, y1 = 54;
  const zone = (x: number, y: number, w: number, h: number, t: string, t2?: string, cls = "panel-bg") => (
    <g key={t}>
      <rect x={x} y={y} width={w} height={h} rx={4} className={cls} />
      <T x={x + w / 2} y={y + h / 2 + (t2 ? -2 : 4)} anchor="middle" cls="t-sm t-b">{t}</T>
      {t2 && <T x={x + w / 2} y={y + h / 2 + 13} anchor="middle" cls="t-sm t-mut">{t2}</T>}
    </g>
  );
  return (
    <Fig id="pdo" title="Który półfabrykat — seria i kształt" h={236}
            caption={<>Schemat orientacyjny według PRz i Gila, granice pól nie pochodzą z normy: im większa seria i bardziej złożony kształt, tym bardziej opłaca się półfabrykat bliski gotowej części.</>}>
      {() => (
        <g>
          <line x1={x0} y1={y0} x2={x1} y2={y0} className="p-con" />
          <line x1={x0} y1={y0} x2={x0} y2={y1 - 8} className="p-con" />
          <T x={(x0 + x1) / 2} y={y0 + 30} anchor="middle" cls="t-sm t-mut">wielkość produkcji →</T>
          <T x={x0 - 8} y={y0 + 14} anchor="end" cls="t-sm t-mut">jedn.</T>
          <T x={x1} y={y0 + 14} anchor="end" cls="t-sm t-mut">masowa</T>
          <T x={14} y={y1 + 4} cls="t-sm t-mut">złożony</T>
          <T x={14} y={y0 - 6} cls="t-sm t-mut">prosty</T>
          <T x={14} y={(y0 + y1) / 2} cls="t-sm t-mut">kształt</T>
          {zone(x0 + 6, 142, 120, 48, "pręt, płyta", "wyroby hutnicze")}
          {zone(x0 + 132, 142, 132, 48, "odkuwka matrycowa", "wały, dźwignie")}
          {zone(x0 + 6, 60, 120, 76, "spawany", "odkuwka swobodna")}
          {zone(x0 + 132, 60, 132, 76, "odlew", "korpusy, kształt złożony")}
        </g>
      )}
    </Fig>
  );
}

/* ================= buy-to-fly ================= */
export function BuyToFly() {
  const x0 = 40, k = 26; // px na kg
  return (
    <Fig id="pbf" title="Stosunek buy-to-fly 10:1" h={186}
      legend={[["cut", "wióry"], ["acc", "gotowa część"]]}
      caption={<>Przykład z ASM: z płyty 10 kg powstaje część 1 kg; 9 kg, czyli 90% kupionego metalu, trafia do wiórów.</>}>
      {() => (
        <g>
          <T x={x0} y={48} cls="t-sm t-b">kupiony materiał: 10 kg</T>
          <rect x={x0} y={58} width={10 * k} height={26} className="p-fill-cut" />
          <rect x={x0} y={58} width={10 * k} height={26} className="p-con" fill="none" />
          {Array.from({ length: 9 }, (_, i) => <line key={i} x1={x0 + (i + 1) * k} y1={58} x2={x0 + (i + 1) * k} y2={84} className="p-cons" />)}
          <T x={x0} y={118} cls="t-sm t-b">gotowa część: 1 kg</T>
          <rect x={x0} y={128} width={k} height={26} className="p-fill-acc" />
          <rect x={x0} y={128} width={k} height={26} className="p-con" fill="none" />
          <T x={x0 + k + 10} y={146} cls="t-sm t-mut">reszta: 9 kg wiórów</T>
          <T x={x0 + 10 * k} y={176} anchor="end" cls="t-mono t-b">10 : 1</T>
        </g>
      )}
    </Fig>
  );
}

/* ================= odlew: naddatki RMA i otwory ================= */
export function CastingAllowance() {
  // przekrój korpusu: kołnierz u dołu, piasta z otworem, otwór mały wiercony
  const fin: Pt[] = [[60, 180], [300, 180], [300, 160], [220, 160], [220, 84], [140, 84], [140, 160], [60, 160]];
  const cast: Pt[] = [[60, 186], [300, 186], [300, 160], [220, 160], [220, 76], [140, 76], [140, 160], [60, 160]];
  return (
    <Fig id="pod" title="Odlew: naddatki i otwory" h={248}
      legend={[["cut", "naddatek RMA na powierzchniach obrabianych"], ["acc", "otwór wiercony po odlaniu"], "stock"]}
      caption={<>Przekrój korpusu: naddatek tylko tam, gdzie powierzchnia będzie obrabiana; górna powierzchnia dostaje go więcej, mały otwór wierci się później.</>}>
      {(c) => (
        <g>
          <path d={P(cast)} className="p-fill-cut" />
          <path d={P(fin)} fill={c.hatch} className="p-con" />
          <path d={P(cast)} className="p-con" fill="none" strokeDasharray="5 3" />
          {/* duży otwór odlany rdzeniem */}
          <rect x={164} y={76} width={32} height={110} className="hole" />
          <T x={180} y={60} anchor="middle" cls="t-sm">otwór z rdzenia</T>
          {/* mały otwór wiercony */}
          <rect x={86} y={160} width={10} height={26} fill="none" className="p-acc thick" />
          <T x={92} y={212} anchor="middle" cls="t-sm t-acc">wiercony</T>
          <T x={246} y={72} cls="t-sm t-mut">górna powierzchnia:</T>
          <T x={246} y={88} cls="t-sm t-mut">naddatek większy</T>
          <T x={246} y={208} cls="t-sm t-mut">dół: obrabiany</T>
          <T x={60} y={146} cls="t-sm t-mut">bok surowy</T>
        </g>
      )}
    </Fig>
  );
}

/* ================= naddatek całkowity i operacyjne ================= */
export function AllowanceLayers() {
  const ax = 196, x0 = 60, x1 = 310;
  const r = [128, 98, 76, 58]; // półfabrykat, po zgrubnej, po kształtującej, gotowy (px, promień)
  const yy = (v: number) => ax - v;
  return (
    <Fig id="pnc" title="Naddatek całkowity jako suma operacyjnych" h={232}
      legend={[["cut", "naddatki operacyjne"], ["acc", "wymiar gotowy"], "stock"]}
      caption={<>Połowa przekroju wałka: warstwy zdejmowane w kolejnych stopniach obróbki składają się na naddatek całkowity.</>}>
      {(c) => (
        <g>
          <rect x={x0} y={yy(r[3])} width={x1 - x0} height={r[3]} fill={c.hatch} className="p-con" />
          <rect x={x0} y={yy(r[0])} width={x1 - x0} height={r[0] - r[1]} className="p-fill-cut" />
          <rect x={x0} y={yy(r[1])} width={x1 - x0} height={r[1] - r[2]} className="p-fill-cut" opacity={0.7} />
          <rect x={x0} y={yy(r[2])} width={x1 - x0} height={r[2] - r[3]} className="p-fill-acc" />
          {r.slice(1, 3).map((v, i) => <line key={i} x1={x0} y1={yy(v)} x2={x1} y2={yy(v)} className="p-cons" />)}
          <line x1={x0} y1={yy(r[3])} x2={x1} y2={yy(r[3])} className="p-acc thick" />
          <line x1={x0} y1={yy(r[0])} x2={x1} y2={yy(r[0])} className="p-con" strokeDasharray="5 3" />
          <line x1={30} y1={ax} x2={340} y2={ax} className="axis-c" />
          <T x={170} y={yy(r[0]) + 19} anchor="middle" cls="t-sm">q zgrubna</T>
          <T x={170} y={yy(r[1]) + 15} anchor="middle" cls="t-sm">q kształtująca</T>
          <T x={170} y={yy(r[2]) + 13} anchor="middle" cls="t-sm t-b">q wykańczająca</T>
          <Dim c={c} x1={326} y1={yy(r[0])} x2={326} y2={yy(r[3])} label="qc" cls="t-mono t-b" lside={1} />
          <T x={46} y={yy(r[0]) + 4} anchor="end" cls="t-sm t-mut">PF</T>
          <T x={46} y={yy(r[3]) + 4} anchor="end" cls="t-sm t-mut">gotowy</T>
          <T x={180} y={ax + 18} anchor="middle" cls="t-sm t-mut">oś wałka</T>
        </g>
      )}
    </Fig>
  );
}

/* ================= składniki naddatku operacyjnego ================= */
export function AllowanceParts() {
  const x0 = 40, x1 = 270;
  const yTop = 70; // powierzchnia po poprzedniej operacji (wierzchołki)
  const zig = Array.from({ length: 24 }, (_, i) => [x0 + i * ((x1 - x0) / 23), yTop + (i % 2 ? 14 : 0)] as Pt);
  return (
    <Fig id="psk" title="Z czego składa się naddatek operacyjny" h={250}
      legend={[["cut", "warstwy, które musi usunąć naddatek"], ["acc", "powierzchnia po operacji"], "stock"]}
      caption={<>Naddatek pokrywa nierówności, warstwę wadliwą i odchyłki kształtu z poprzedniej operacji oraz błąd ustawienia w bieżącej; skala bardzo powiększona.</>}>
      {(c) => (
        <g>
          <path d={P([[x0, 200], ...zig, [x1, 200]])} fill={c.hatch} className="p-con" />
          <rect x={x0} y={yTop} width={x1 - x0} height={14} className="p-fill-cut" />
          <rect x={x0} y={yTop + 14} width={x1 - x0} height={18} className="p-fill-cut" opacity={0.7} />
          <path d={P([[x0, yTop + 32], [x1, yTop + 44], [x1, yTop + 56], [x0, yTop + 44]])} className="p-fill-cut" opacity={0.45} />
          <rect x={x0} y={yTop + 56} width={x1 - x0} height={12} className="p-fill-cut" opacity={0.3} />
          <line x1={x0} y1={yTop + 68} x2={x1} y2={yTop + 68} className="p-acc thick" />
          {[
            [yTop, yTop + 14, "Rz", "nierówności"],
            [yTop + 14, yTop + 32, "W", "warstwa wadliwa"],
            [yTop + 32, yTop + 56, "S", "odchyłki kształtu i położenia"],
            [yTop + 56, yTop + 68, "ε", "błąd ustawienia"],
          ].map(([a, b, s, t]) => (
            <g key={s as string}>
              <line x1={x1 + 4} y1={a as number} x2={x1 + 12} y2={a as number} className="p-ext" />
              <T x={x1 + 16} y={((a as number) + (b as number)) / 2 + 4} cls="t-sm t-mono t-b">{s as string}</T>
              <T x={x1 + 34} y={((a as number) + (b as number)) / 2 + 4} cls="t-sm t-mut">{(t as string).split(" ")[0]}</T>
            </g>
          ))}
          <T x={x0} y={yTop - 14} cls="t-sm t-mut">powierzchnia po poprzedniej operacji</T>
          <T x={x0} y={226} cls="t-sm t-mut">Rz — nierówności · W — warstwa wadliwa</T>
          <T x={x0} y={242} cls="t-sm t-mut">S — odchyłki przestrzenne · ε — błąd ustawienia</T>
        </g>
      )}
    </Fig>
  );
}

/* ================= naddatek minimalny, obliczeniowy, maksymalny ================= */
export function AllowanceMinMax() {
  // wałek: wymiar poprzedni Np (z tolerancją Tp w dół), bieżący Nb (z Tb w dół); skala pionowa
  const yNp = 70, Tp = 40, yNb = 160, Tb = 20;
  return (
    <Fig id="pmm" title="Naddatek minimalny i maksymalny" h={250}
      legend={[["cut", "pole tolerancji operacji poprzedniej"], ["acc", "pole tolerancji operacji bieżącej"], "dim"]}
      caption={<>Wymiary zewnętrzne wałka: odchyłki w głąb materiału; naddatek zmienia się w granicach wyznaczonych przez obie tolerancje.</>}>
      {(c) => (
        <g>
          <rect x={60} y={yNp} width={90} height={Tp} className="p-fill-cut" />
          <rect x={60} y={yNb} width={90} height={Tb} className="p-fill-acc" />
          <line x1={40} y1={yNp} x2={330} y2={yNp} className="p-con" />
          <line x1={40} y1={yNb} x2={330} y2={yNb} className="p-con" />
          <T x={54} y={yNp - 6} anchor="end" cls="t-sm t-b">Np</T>
          <T x={54} y={yNb - 6} anchor="end" cls="t-sm t-b">Nb</T>
          <T x={105} y={yNp + Tp / 2 + 4} anchor="middle" cls="t-sm">Tp</T>
          <T x={105} y={yNb + Tb / 2 + 4} anchor="middle" cls="t-sm">Tb</T>
          <line x1={150} y1={yNp + Tp} x2={330} y2={yNp + Tp} className="p-ext" />
          <line x1={150} y1={yNb + Tb} x2={330} y2={yNb + Tb} className="p-ext" />
          <Dim c={c} x1={190} y1={yNp + Tp} x2={190} y2={yNb} label="qmin" cls="t-mono" lside={1} />
          <Dim c={c} x1={250} y1={yNp} x2={250} y2={yNb} label="qobl" cls="t-mono t-b" lside={1} />
          <Dim c={c} x1={310} y1={yNp} x2={310} y2={yNb + Tb} label="qmax" cls="t-mono" lside={1} />
          <T x={40} y={226} cls="t-sm t-mono">qmin = Np − Nb − Tp</T>
          <T x={40} y={244} cls="t-sm t-mono">qmax = Np − Nb + Tb</T>
          <T x={220} y={226} cls="t-sm t-mono">qobl = Np − Nb</T>
        </g>
      )}
    </Fig>
  );
}

/* ================= wskaźnik Ko i liczba stopni obróbki ================= */
export function KoScale() {
  const x0 = 30, x1 = 340, lg = (v: number) => x0 + (Math.log10(v) / Math.log10(200)) * (x1 - x0);
  return (
    <Fig id="pks" title="Ile stopni obróbki — wskaźnik Ko" h={180}
      legend={[["acc", "przykłady: wałek ⌀22 (Gil), wałek ⌀50 (PRz)"]]}
      caption={<>Skala logarytmiczna wskaźnika Ko = Tpf / Tp; progi 10 i 50 wyznaczają jedną, dwie albo trzy operacje.</>}>
      {() => (
        <g>
          <rect x={lg(1)} y={70} width={lg(10) - lg(1)} height={34} className="panel-bg" />
          <rect x={lg(10)} y={70} width={lg(50) - lg(10)} height={34} className="panel-bg" />
          <line x1={lg(10)} y1={70} x2={lg(10)} y2={104} className="p-con" />
          <line x1={lg(50)} y1={70} x2={lg(50)} y2={104} className="p-con" />
          <rect x={lg(50)} y={70} width={lg(200) - lg(50)} height={34} className="p-fill-cut" />
          <T x={(lg(1) + lg(10)) / 2} y={92} anchor="middle" cls="t-sm t-b">1 stopień</T>
          <T x={(lg(10) + lg(50)) / 2} y={92} anchor="middle" cls="t-sm t-b">2 stopnie</T>
          <T x={(lg(50) + lg(200)) / 2} y={92} anchor="middle" cls="t-sm t-b">3 stopnie</T>
          {[1, 10, 50, 200].map((v) => (
            <g key={v}>
              <line x1={lg(v)} y1={104} x2={lg(v)} y2={112} className="p-con" />
              <T x={lg(v)} y={126} anchor="middle" cls="t-sm t-mono">{v}</T>
            </g>
          ))}
          {[[60, "60"], [133, "133"]].map(([v, t]) => (
            <g key={t as string}>
              <path d={P([[lg(v as number), 66], [lg(v as number) - 5, 56], [lg(v as number) + 5, 56]])} className="p-acc" fill="none" />
              <T x={lg(v as number)} y={50} anchor="middle" cls="t-sm t-acc t-b">{t as string}</T>
            </g>
          ))}
          <T x={x0} y={160} cls="t-sm t-mono">Ko = Tpf / Tp</T>
        </g>
      )}
    </Fig>
  );
}

/* ================= pole tolerancji otworu i wałka ================= */
export function ToleranceZones() {
  const y0 = 128; // linia zerowa
  const k = 2.6; // px na µm
  return (
    <Fig id="ppl" title="Pole tolerancji otworu i wałka" h={236}
      legend={[["acc", "otwór H7"], ["cut", "wałek g6"], "dim"]}
      caption={<>Linia zerowa to wymiar nominalny; odchyłki odkłada się od niej w mikrometrach, tu dla ⌀40 H7 i ⌀40 g6.</>}>
      {(c) => (
        <g>
          <line x1={30} y1={y0} x2={340} y2={y0} className="p-con" />
          <T x={340} y={y0 - 6} anchor="end" cls="t-sm t-b">linia zerowa ⌀40</T>
          <rect x={90} y={y0 - 25 * k} width={70} height={25 * k} className="p-fill-acc" />
          <rect x={90} y={y0 - 25 * k} width={70} height={25 * k} className="p-con" fill="none" />
          <T x={125} y={y0 - 25 * k / 2 + 4} anchor="middle" cls="t-sm t-b">H7</T>
          <rect x={200} y={y0 + 9 * k} width={70} height={16 * k} className="p-fill-cut" />
          <rect x={200} y={y0 + 9 * k} width={70} height={16 * k} className="p-con" fill="none" />
          <T x={235} y={y0 + 17 * k + 4} anchor="middle" cls="t-sm t-b">g6</T>
          <T x={84} y={y0 - 25 * k + 4} anchor="end" cls="t-sm t-mono">ES +25</T>
          <T x={84} y={y0 + 14} anchor="end" cls="t-sm t-mono">EI 0</T>
          <T x={276} y={y0 + 9 * k + 4} cls="t-sm t-mono">es −9</T>
          <T x={276} y={y0 + 25 * k + 4} cls="t-sm t-mono">ei −25</T>
          <Dim c={c} x1={172} y1={y0} x2={172} y2={y0 - 25 * k} label="IT7" cls="t-mono" lside={1} />
          <T x={30} y={226} cls="t-sm t-mut">wartości w µm · otwór: wielkie litery, wałek: małe</T>
        </g>
      )}
    </Fig>
  );
}

/* ================= klasy IT dla 30–50 mm ================= */
export function ItBars() {
  const rows: [string, number][] = [["IT5", 11], ["IT6", 16], ["IT7", 25], ["IT8", 39], ["IT9", 62], ["IT10", 100], ["IT11", 160]];
  const k = 1.5;
  return (
    <Fig id="pit" title="Szerokość tolerancji w klasach IT (30–50 mm)" h={244}
      legend={[["acc", "klasy typowe dla pasowań"], "dim"]}
      caption={<>Tolerancja wymiaru z przedziału 30–50 mm w kolejnych klasach; co pięć klas rośnie dziesięciokrotnie.</>}>
      {() => (
        <g>
          {rows.map(([t, v], i) => (
            <g key={t}>
              <T x={50} y={50 + i * 26 + 4} anchor="end" cls="t-sm t-mono t-b">{t}</T>
              <rect x={58} y={50 + i * 26 - 8} width={v * k} height={16} className={t === "IT6" || t === "IT7" ? "p-fill-acc" : "panel-bg"} />
              <rect x={58} y={50 + i * 26 - 8} width={v * k} height={16} className="p-con" fill="none" />
              <T x={58 + v * k + 6} y={50 + i * 26 + 4} cls="t-sm t-mono">{v} µm</T>
            </g>
          ))}
          <T x={58} y={236} cls="t-sm t-mut">IT6 → IT11: 16 → 160 µm</T>
        </g>
      )}
    </Fig>
  );
}

/* ================= rodzaje pasowań ================= */
export function FitTypes() {
  const y0 = 128, H = 40;
  const col = (x: number, t: string, sy: number, sh: number) => (
    <g key={t}>
      <rect x={x} y={y0 - H} width={34} height={H} className="p-fill-acc" />
      <rect x={x} y={y0 - H} width={34} height={H} className="p-con" fill="none" />
      <rect x={x + 40} y={sy} width={34} height={sh} className="p-fill-cut" />
      <rect x={x + 40} y={sy} width={34} height={sh} className="p-con" fill="none" />
      <T x={x + 37} y={204} anchor="middle" cls="t-sm t-b">{t}</T>
    </g>
  );
  return (
    <Fig id="ppa" title="Rodzaje pasowań (stały otwór)" h={232}
      legend={[["acc", "otwór H"], ["cut", "wałek"]]}
      caption={<>Otwór H ma dolną odchyłkę równą zero; rodzaj pasowania wybiera się położeniem pola wałka.</>}>
      {() => (
        <g>
          <line x1={20} y1={y0} x2={340} y2={y0} className="p-con" />
          <T x={20} y={y0 + 16} cls="t-sm t-mut">0</T>
          {col(36, "luźne", y0 + 12, 30)}
          {col(140, "mieszane", y0 - 24, 34)}
          {col(244, "ciasne", y0 - 84, 32)}
          <T x={73} y={222} anchor="middle" cls="t-sm t-mut">zawsze luz</T>
          <T x={177} y={222} anchor="middle" cls="t-sm t-mut">luz albo wcisk</T>
          <T x={281} y={222} anchor="middle" cls="t-sm t-mut">zawsze wcisk</T>
        </g>
      )}
    </Fig>
  );
}

/* ================= luz w pasowaniu 40 H7/g6 ================= */
export function FitClearance() {
  const x0 = 60, k = 4; // px na µm, oś pozioma od −25 do +25
  const X = (v: number) => x0 + (v + 25) * k;
  return (
    <Fig id="pgr" title="Luz w pasowaniu ⌀40 H7/g6" h={210}
      legend={[["acc", "otwór 40,000–40,025"], ["cut", "wałek 39,975–39,991"], "dim"]}
      caption={<>Luz minimalny przy otworze dolnym i wałku górnym, maksymalny odwrotnie; wartości w mikrometrach.</>}>
      {(c) => (
        <g>
          <line x1={X(0)} y1={44} x2={X(0)} y2={170} className="p-cons" />
          <T x={X(0)} y={186} anchor="middle" cls="t-sm t-mono">0</T>
          <T x={X(-25)} y={186} anchor="middle" cls="t-sm t-mono">−25</T>
          <T x={X(25)} y={186} anchor="middle" cls="t-sm t-mono">+25</T>
          <rect x={X(0)} y={64} width={25 * k} height={22} className="p-fill-acc" />
          <rect x={X(0)} y={64} width={25 * k} height={22} className="p-con" fill="none" />
          <T x={X(12.5)} y={80} anchor="middle" cls="t-sm t-b">H7</T>
          <rect x={X(-25)} y={100} width={16 * k} height={22} className="p-fill-cut" />
          <rect x={X(-25)} y={100} width={16 * k} height={22} className="p-con" fill="none" />
          <T x={X(-17)} y={116} anchor="middle" cls="t-sm t-b">g6</T>
          <Dim c={c} x1={X(-9)} y1={140} x2={X(0)} y2={140} label="9" cls="t-mono t-b" />
          <Dim c={c} x1={X(-25)} y1={160} x2={X(25)} y2={160} label="50" cls="t-mono t-b" lpos={0.7} />
          <T x={X(25) + 8} y={144} cls="t-sm t-mut">luz min</T>
          <T x={X(25) + 8} y={164} cls="t-sm t-mut">luz max</T>
        </g>
      )}
    </Fig>
  );
}

/* ================= klasy IT osiągalne w procesach ================= */
export function ProcessIt() {
  const rows: [string, number, number][] = [
    ["docieranie, honowanie", 4, 5], ["szlifowanie wałków", 5, 7], ["szlifowanie płaszczyzn", 5, 6], ["przeciąganie", 5, 7],
    ["rozwiercanie", 6, 10], ["toczenie", 7, 13], ["wytaczanie", 8, 13], ["frezowanie", 10, 13], ["wiercenie", 10, 13],
  ];
  const x0 = 150, k = 20; // IT4 → x0
  const X = (it: number) => x0 + (it - 4) * k;
  return (
    <Fig id="pip" title="Klasy IT osiągalne w typowych procesach" h={306}
      legend={[["acc", "zakres typowy"]]}
      caption={<>Zakresy według zestawienia Xometry opartego na ISO 286; rzeczywisty wynik zależy od maszyny, mocowania, narzędzia i materiału.</>}>
      {() => (
        <g>
          {[4, 5, 6, 7, 8, 9, 10, 11, 12, 13].map((it) => (
            <g key={it}>
              <line x1={X(it) + k / 2} y1={44} x2={X(it) + k / 2} y2={276} className="p-cons" />
              <T x={X(it) + k / 2} y={292} anchor="middle" cls="t-sm t-mono">{it}</T>
            </g>
          ))}
          {rows.map(([t, a, b], i) => (
            <g key={t}>
              <T x={x0 - 6} y={60 + i * 25 + 4} anchor="end" cls="t-sm">{t}</T>
              <rect x={X(a) + 2} y={60 + i * 25 - 8} width={(b - a + 1) * k - 4} height={16} rx={4} className="p-fill-acc" />
            </g>
          ))}
          <T x={x0 - 6} y={292} anchor="end" cls="t-sm t-mut">klasa IT</T>
        </g>
      )}
    </Fig>
  );
}

/* ================= stopnie obróbki: IT i Ra ================= */
export function StagesItRa() {
  const st: [string, string, string][] = [["zgrubna", "warsztatowa", "Ra ≤ 20"], ["kształtująca", "IT 9–11", "Ra 5–2,5"], ["wykańczająca", "IT 5–8", "Ra 1,25–0,16"], ["gładkościowa", "lepiej niż IT5", "Ra < 0,16"]];
  return (
    <Fig id="pst" title="Stopnie obróbki: dokładność i chropowatość" h={240}
      caption={<>Każdy kolejny stopień zawęża tolerancję i zmniejsza chropowatość; Ra w µm, wartości według Gila.</>}>
      {() => (
        <g>
          {st.map(([n, it, ra], i) => {
            const x = 6 + i * 88, y = 146 - i * 30;
            return (
              <g key={n}>
                <rect x={x} y={y} width={84} height={214 - y} rx={4} className="panel-bg" />
                <rect x={x} y={y} width={84} height={214 - y} rx={4} className="p-con" fill="none" />
                <T x={x + 42} y={y + 18} anchor="middle" cls="t-sm t-b">{n}</T>
                <T x={x + 42} y={y + 36} anchor="middle" cls="t-sm t-mono">{it}</T>
                <T x={x + 42} y={y + 54} anchor="middle" cls="t-sm t-mono t-mut">{ra}</T>
              </g>
            );
          })}
          <line x1={6} y1={214} x2={354} y2={214} className="p-con" />
        </g>
      )}
    </Fig>
  );
}

/* ================= droga wałka do IT6: tolerancja po kolejnych operacjach ================= */
export function ToleranceFunnel() {
  const ops: [string, number, string][] = [["pręt ⌀45", 0, ""], ["toczenie zgrubne", 250, "IT12"], ["toczenie kształtujące", 62, "IT9"], ["szlifowanie", 16, "IT6"]];
  const kx = 0.38;
  return (
    <Fig id="plj" title="Tolerancja średnicy po kolejnych operacjach" h={214}
      legend={[["acc", "tolerancja po operacji (30–50 mm)"]]}
      caption={<>Przykład trasy wałka ⌀40 g6, klasy przyjęte do przykładu: każda operacja zawęża pole tolerancji, aż do klasy z rysunku.</>}>
      {() => (
        <g>
          {ops.map(([n, v, it], i) => (
            <g key={n}>
              <T x={150} y={56 + i * 40 + 4} anchor="end" cls="t-sm">{n}</T>
              <rect x={160} y={56 + i * 40 - 9} width={v > 0 ? Math.max(v * kx, 4) : 95} height={18} className={v > 0 ? "p-fill-acc" : "panel-bg"} />
              <T x={160 + (v > 0 ? Math.max(v * kx, 4) : 95) + 6} y={56 + i * 40 + 4} cls={`t-sm${v > 0 ? " t-mono" : " t-mut"}${v > 0 && v < 30 ? " t-b" : ""}`}>{v > 0 ? `${it} · ${v} µm` : "hutnicza"}</T>
            </g>
          ))}
        </g>
      )}
    </Fig>
  );
}

export const procesTechFigs3: Record<string, () => ReactNode> = {
  "tech-pret-odkuwka": () => <BarVsForging />,
  "tech-dobor-polfabrykatu": () => <BlankChoice />,
  "tech-buy-to-fly": () => <BuyToFly />,
  "tech-odlew-naddatki": () => <CastingAllowance />,
  "tech-naddatek-calkowity": () => <AllowanceLayers />,
  "tech-skladniki-naddatku": () => <AllowanceParts />,
  "tech-naddatek-min-max": () => <AllowanceMinMax />,
  "tech-wskaznik-ko": () => <KoScale />,
  "tech-pole-tolerancji": () => <ToleranceZones />,
  "tech-klasy-it": () => <ItBars />,
  "tech-rodzaje-pasowan": () => <FitTypes />,
  "tech-luz-h7g6": () => <FitClearance />,
  "tech-it-procesy": () => <ProcessIt />,
  "tech-stopnie-obrobki": () => <StagesItRa />,
  "tech-tolerancja-trasa": () => <ToleranceFunnel />,
};
