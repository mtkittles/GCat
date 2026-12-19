import type { ReactNode } from "react";
import { Dim, Fig, Step, T } from "@/components/fig";
import { Plytka } from "@/components/fig-narzedzia";
import { obrysPlytki, type KsztaltP } from "@/lib/plytka2d";

/*
  Rysunki działu Płytki ISO (V3.2…) — styl jak figs-noze.tsx: szerokość 360, płytka w szarościach,
  wymiar z oznaczenia kolorem parametru. Proporcje poglądowe.
*/


/* ================= kształty płytek: kąt naroża od wytrzymałości do dostępu ================= */
export function InsertShapes() {
  // kształty z geometrii modelu 3D (lib/plytka2d.ts): ten sam okrąg wpisany 12,7 mm, rε 0,8 mm, naroże skrawające z lewej
  const items: { l: KsztaltP; a: number }[] = [
    { l: "R", a: 0 }, { l: "S", a: 90 }, { l: "C", a: 80 }, { l: "W", a: 80 }, { l: "T", a: 60 }, { l: "D", a: 55 }, { l: "V", a: 35 },
  ];
  const s = 1.55, d = 12.7, y = 72, gap = 9.5;
  // szerokość w poziomie: od naroża do najdalszego punktu obrysu
  const szer = (k: KsztaltP) => { const xs = obrysPlytki(k, { tip: [0, 0], kier: 0, s, d, re: 0.8 }).map((q) => q[0]); return Math.max(...xs) - Math.min(...xs); };
  const w = items.map((it) => szer(it.l));
  const x0 = (360 - (w.reduce((p, q) => p + q, 0) + gap * (items.length - 1))) / 2;
  const pos = w.map((_, i) => x0 + w.slice(0, i).reduce((p, q) => p + q, 0) + gap * i);
  return (
    <Fig id="tpk" code="kształt" title="Kształt płytki i kąt naroża" h={170}
      legend={[["acc", "kierunek zmiany cechy"]]}
      caption={<>Płytki od największego do najmniejszego kąta naroża, w jednej skali: okrąg wpisany 12,7 mm, naroże skrawające z lewej. Obrys liczony z kątów naroży ISO 1832, jak w modelu 3D.</>}>
      {(c) => (
        <g>
          {items.map((it, i) => {
            const cx = pos[i] + w[i] / 2;
            return (
              <g key={it.l}>
                <Plytka k={it.l} tip={[pos[i], y]} kier={0} s={s} d={d} otwor={false} />
                <T x={cx} y={y + 44} anchor="middle" cls="t-b">{it.l}</T>
                <T x={cx} y={y + 60} anchor="middle" cls="t-sm t-mut">{it.a ? `${it.a}°` : "okrągła"}</T>
              </g>
            );
          })}
          <line x1={170} y1={22} x2={20} y2={22} className="p-acc" markerEnd={c.a("acc")} />
          <T x={20} y={38} cls="t-sm t-acc">mocniejsze ostrze</T>
          <line x1={190} y1={22} x2={306} y2={22} className="p-acc" markerEnd={c.a("acc")} />
          <T x={340} y={38} anchor="end" cls="t-sm t-acc">łatwiejszy dostęp do profilu</T>
        </g>
      )}
    </Fig>
  );
}

/* ================= promień naroża a nierówności: ten sam posuw, dwa promienie ================= */
export function NoseScallops() {
  const f = 56, n = 6, x0 = 12;
  const row = (rr: number, yb: number, label: string) => {
    // łuki naroża co f; h = r - sqrt(r² - (f/2)²)
    const h = rr - Math.sqrt(rr * rr - (f / 2) * (f / 2));
    const d = `M ${x0} ${yb - h} ` + Array.from({ length: n }, (_, i) => `A ${rr} ${rr} 0 0 0 ${x0 + (i + 1) * f} ${yb - h}`).join(" ");
    return { h, d, yb, label };
  };
  const a = row(34, 76, "mały rε"), b = row(120, 156, "duży rε");
  const xc = x0 + 3 * f;
  return (
    <Fig id="tpn" code="rε" title="Promień naroża a wysokość nierówności" h={196}
      legend={[["acc", "teoretyczna wysokość nierówności h"], "stock", "dim"]}
      caption={<>Schemat, wysokość śladów powiększona. Przy tym samym posuwie f większy promień zostawia niższe nierówności.</>}>
      {(c) => (
        <g>
          {[a, b].map((r) => (
            <g key={r.label}>
              <T x={x0} y={r.yb - r.h - 10} cls="t-sm t-mut">{r.label}</T>
              <path d={`${r.d} L ${x0 + n * f} ${r.yb + 20} L ${x0} ${r.yb + 20} Z`} fill={c.hatch} className="p-con" />
              <line x1={xc - 18} y1={r.yb - r.h} x2={xc + 40} y2={r.yb - r.h} className="p-ext" />
              <line x1={xc - f / 2} y1={r.yb} x2={xc + 40} y2={r.yb} className="p-ext" />
              <line x1={xc + 34} y1={r.yb - r.h} x2={xc + 34} y2={r.yb} className="p-acc thick" />
              <T x={xc + 42} y={r.yb - r.h / 2 + 4} cls="t-acc t-b">h</T>
            </g>
          ))}
          <Dim c={c} x1={x0 + f} y1={a.yb - a.h - 26} x2={x0 + 2 * f} y2={a.yb - a.h - 26} label="f" lside={-1} />
        </g>
      )}
    </Fig>
  );
}

/* ================= kc1 w grupach materiałowych: zakresy z tabeli ISCAR (DIN/ISO 513, VDI 3323) ================= */
export function GroupKc() {
  const rows: { g: string; n: string; a: number; b: number }[] = [
    { g: "P", n: "stale", a: 1350, b: 2500 },
    { g: "M", n: "nierdzewna", a: 1875, b: 2150 },
    { g: "K", n: "żeliwa", a: 1150, b: 1420 },
    { g: "N", n: "nieżelazne", a: 700, b: 800 },
    { g: "S", n: "nadstopy, Ti", a: 1700, b: 3300 },
    { g: "H", n: "hartowane", a: 4500, b: 4700 },
  ];
  const x0 = 104, x1 = 344, max = 5000, sx = (v: number) => x0 + ((x1 - x0) * v) / max, y0 = 34, dy = 26;
  return (
    <Fig id="tgk" code="kc1" title="Właściwa siła skrawania w grupach materiałów" h={222}
      legend={[["acc", "zakres kc1 w grupie"]]}
      caption={<>Najmniejsza i największa wartość kc1 w grupie według wyciągu ISCAR z 2021 r. Grupa N obejmuje tu same metale.</>}>
      {() => (
        <g>
          {[0, 1000, 2000, 3000, 4000, 5000].map((v) => (
            <g key={v}>
              <line x1={sx(v)} y1={y0 - 10} x2={sx(v)} y2={y0 + dy * rows.length - 8} className="p-ext" />
              <T x={sx(v)} y={y0 + dy * rows.length + 6} anchor="middle" cls="t-sm t-mut">{v}</T>
            </g>
          ))}
          <T x={x1} y={y0 + dy * rows.length + 22} anchor="end" cls="t-sm t-mut">kc1 [N/mm²]</T>
          {rows.map((r, i) => {
            const y = y0 + i * dy;
            return (
              <g key={r.g}>
                <T x={12} y={y + 4} cls="t-b">{r.g}</T>
                <T x={28} y={y + 4} cls="t-sm t-mut">{r.n}</T>
                <rect x={sx(r.a)} y={y - 6} width={Math.max(6, sx(r.b) - sx(r.a))} height={12} className="holder" />
                <line x1={sx(r.a) + 1} y1={y} x2={sx(r.a) + Math.max(5, sx(r.b) - sx(r.a)) - 1} y2={y} className="p-acc thick" />
              </g>
            );
          })}
        </g>
      )}
    </Fig>
  );
}

/* ================= przekrój łamacza wióra: wykańczający i zgrubny (Mitsubishi: fazka, rowek, ścianka) ================= */
export function BreakerSections() {
  const sec = (x: number, y0: number, land: number, slope: number, gw: number, gd: number, wall: number) => {
    const L: [number, number] = [x + land, y0 + slope];
    const B: [number, number] = [x + land + gw * 0.55, y0 + gd];
    const W: [number, number] = [x + land + gw, y0 + wall];
    const d = `M ${x} ${y0} L ${L.join(" ")} Q ${L[0] + gw * 0.2} ${B[1]} ${B.join(" ")} Q ${W[0] - 4} ${B[1]} ${W.join(" ")} L ${x + 150} ${y0 + wall} L ${x + 150} ${y0 + 46} L ${x + 4} ${y0 + 46} Z`;
    return { d, L, B, W };
  };
  const a = sec(14, 78, 6, 2, 34, 9, -2), b = sec(194, 78, 16, -1, 58, 12, -2);
  return (
    <Fig id="tlp" code="łamacz" title="Przekrój łamacza wióra" h={190}
      legend={[["acc", "zwijanie wióra"]]}
      marks={[<>Pas przy krawędzi skrawającej (ang. land).</>, <>Rowek, w którym wiór się zwija.</>, <>Ścianka, o którą wiór się opiera.</>]}
      caption={<>Przekrój prostopadły do krawędzi skrawającej; proporcje poglądowe.</>}>
      {(c) => (
        <g>
          <T x={14} y={20} cls="t-sm t-mut">wykańczający</T>
          <T x={194} y={20} cls="t-sm t-mut">zgrubny</T>
          {[a, b].map((r, i) => (
            <g key={i}>
              <path d={r.d} className="cutter" />
              <path d={`M ${r.L[0] + 4} ${r.L[1] - 3} A ${i ? 26 : 14} ${i ? 26 : 14} 0 1 1 ${r.L[0] + (i ? 40 : 22)} ${r.L[1] - (i ? 36 : 22)}`} className="p-acc" fill="none" markerEnd={c.a("acc")} />
            </g>
          ))}
          <g className="step-l">
          <line x1={a.L[0] - 3} y1={a.L[1] + 2} x2={a.L[0] - 3} y2={150} className="p-ext" /><Step x={a.L[0] - 1} y={158} n={1} />
          <line x1={a.B[0]} y1={a.B[1] + 2} x2={a.B[0] + 5} y2={150} className="p-ext" /><Step x={a.B[0] + 6} y={158} n={2} />
          <line x1={a.W[0]} y1={a.W[1] + 2} x2={a.W[0] + 20} y2={150} className="p-ext" /><Step x={a.W[0] + 21} y={158} n={3} />
          <line x1={b.L[0] - 6} y1={b.L[1] + 2} x2={b.L[0] - 10} y2={150} className="p-ext" /><Step x={b.L[0] - 10} y={158} n={1} />
          <line x1={b.B[0]} y1={b.B[1] + 2} x2={b.B[0]} y2={150} className="p-ext" /><Step x={b.B[0]} y={158} n={2} />
          <line x1={b.W[0]} y1={b.W[1] + 2} x2={b.W[0] + 12} y2={150} className="p-ext" /><Step x={b.W[0] + 12} y={158} n={3} />
          </g>
        </g>
      )}
    </Fig>
  );
}

/* ================= typy wióra A–E przy toczeniu stali (Mitsubishi Materials) ================= */
export function ChipTypesAE() {
  const f1 = (v: number) => Math.round(v * 10) / 10;
  // zwój widziany z boku: okrąg przesuwany wzdłuż osi
  const zwoj = (x: number, y: number, r: number, skok: number, n: number) => Array.from({ length: Math.round(n * 24) + 1 }, (_, i) => {
    const a = (i / 24) * 2 * Math.PI; return `${i ? "L" : "M"} ${f1(x + (skok * i) / 24 + r * 0.45 * Math.sin(a))} ${f1(y - r * Math.cos(a))}`;
  }).join(" ");
  const splot = Array.from({ length: 150 }, (_, i) => { const a = i * 0.21; return `${i ? "L" : "M"} ${f1(104 + i * 0.25 + 34 * Math.sin(a * 1.31))} ${f1(58 + 17 * Math.sin(a * 2.07 + 1))}`; }).join(" ");
  const rows: [string, string, string, string][] = [
    ["A", "splątany, ciągły", "niekorzystny", "bad"], ["B", "ponad 50 mm", "niekorzystny", "bad"],
    ["C", "od 1 do 5 zwojów", "korzystny", "ok"], ["D", "około 1 zwoju", "korzystny", "ok"], ["E", "poniżej 1 zwoju", "sprawdź posuw", ""],
  ];
  return (
    <Fig id="tae" code="A–E" title="Wióry przy toczeniu stali" h={262}
      legend={[["acc", "sylwetka wióra"]]}
      caption={<>Przykłady wiórów ze stali według Mitsubishi Materials, sylwetki poglądowe.</>}>
      {() => (
        <g>
          {rows.map(([l, opis, ocena, k], i) => { const y = 58 + i * 46; return (
            <g key={l}>
              {i > 0 && <line x1={12} y1={y - 23} x2={348} y2={y - 23} className="p-ext" />}
              <T x={14} y={y + 5} cls="t-b">{l}</T>
              <T x={222} y={y - 2} cls="t-sm">{opis}</T>
              <T x={222} y={y + 14} cls={`t-sm t-b${k === "bad" ? " t-bad" : ""}`}>{ocena}</T>
            </g>
          ); })}
          <path d={splot} className="p-acc" fill="none" />
          <path d={zwoj(46, 104, 13, 12.5, 12.5)} className="p-acc" fill="none" />
          <path d={zwoj(66, 150, 13, 13, 4)} className="p-acc thick" fill="none" />
          {[70, 108, 146].map((x) => <path key={x} d={zwoj(x, 196, 11, 5, 1)} className="p-acc thick" fill="none" />)}
          {[62, 84, 104, 128, 150, 170].map((x, i) => <path key={x} d={`M ${x} ${246 - (i % 2) * 10} q 5 -12 13 -6`} className="p-acc thick" fill="none" />)}
        </g>
      )}
    </Fig>
  );
}

/* ================= sześć grup ISO 513: litera, kolor, przykład ================= */
export function GroupsSix() {
  const g: [string, string, string, string][] = [
    ["P", "#2563eb", "stale", ""], ["M", "#eab308", "stale", "nierdzewne"], ["K", "#dc2626", "żeliwa", ""],
    ["N", "#16a34a", "metale", "nieżelazne"], ["S", "#92400e", "nadstopy", "i tytan"], ["H", "#6b7280", "materiały", "hartowane"],
  ];
  return (
    <Fig id="tg6" code="ISO 513" title="Sześć grup materiałów" h={204}
      caption={<>Przykłady materiałów w grupach. Kolory według ISO 513.</>}>
      {() => (
        <g>
          {g.map(([l, col, a, b], i) => { const x = 14 + (i % 3) * 114, y = 34 + Math.floor(i / 3) * 84; return (
            <g key={l}>
              <rect x={x} y={y} width={104} height={74} rx={8} className="matryca" />
              <rect x={x + 8} y={y + 8} width={30} height={30} rx={6} fill={col} />
              <T x={x + 23} y={y + 30} anchor="middle" cls={`t-b tgn-lit${l === "M" ? " is-ciemna" : ""}`}>{l}</T>
              <T x={x + 8} y={y + 53} cls="t-sm t-b">{a}</T>
              {b && <T x={x + 8} y={y + 67} cls="t-sm t-b">{b}</T>}
            </g>
          ); })}
        </g>
      )}
    </Fig>
  );
}

/* ================= powłoka CVD i PVD na krawędzi płytki (Sandvik, Mitsubishi) ================= */
export function CoatingEdges() {
  // krawędź w lewym górnym rogu; warstwy rysowane od podłoża na zewnątrz
  const panel = (x: number, label: string, sub: string, r: number, warstwy: [string, string, number][], opis: string[]) => {
    const y0 = 76, w = 126, h = 78; let d = 0;
    const pas = warstwy.map(([n, col, t]) => { const o = d + t / 2, rr = r + o; d += t; return <path key={n} d={`M ${x + w} ${y0 - o} L ${x + r} ${y0 - o} A ${rr} ${rr} 0 0 0 ${x - o} ${y0 + r} L ${x - o} ${y0 + h}`} fill="none" stroke={col} strokeWidth={t} />; });
    return (
      <g key={label}>
        <T x={x - 8} y={36} cls="t-b">{label}</T>
        <T x={x - 8} y={52} cls="t-sm t-mut">{sub}</T>
        <path d={`M ${x + r} ${y0} L ${x + w} ${y0} L ${x + w} ${y0 + h} L ${x} ${y0 + h} L ${x} ${y0 + r} A ${r} ${r} 0 0 1 ${x + r} ${y0} Z`} className="holder" />
        {pas}
        <T x={x + w / 2 + 6} y={y0 + h / 2 + 6} anchor="middle" cls="t-sm">podłoże</T>
        {opis.map((o, i) => <T key={o} x={x - 8} y={y0 + h + 22 + i * 16} cls="t-sm">{o}</T>)}
      </g>
    );
  };
  return (
    <Fig id="tcv" code="CVD/PVD" title="Przykładowe powłoki na krawędzi" h={206}
      caption={<>Schemat bez skali, temperatury nanoszenia według Sandvik Coromant. Powłoka PVD też może mieć wiele warstw.</>}>
      {() => (
        <g>
          {panel(30, "CVD", "700–1050 °C", 10, [["MT-TiCN", "#9f5f6b", 5], ["Al₂O₃", "#475569", 4.5], ["TiN", "#c9a227", 3]], ["od podłoża: MT-TiCN,", "Al₂O₃ i TiN na zewnątrz"])}
          {panel(212, "PVD", "400–600 °C", 2, [["(Al,Ti)N", "#6d5fa8", 3]], ["cienka warstwa,", "np. (Al,Ti)N"])}
        </g>
      )}
    </Fig>
  );
}

export const plytkiFigs: Record<string, () => ReactNode> = {
  "tech-plytki-ksztalty": () => <InsertShapes />,
  "tech-naroze-nierownosci": () => <NoseScallops />,
  "tech-grupy-kc": () => <GroupKc />,
  "tech-grupy-szesc": () => <GroupsSix />,
  "tech-lamacz-przekroj": () => <BreakerSections />,
  "tech-wior-typy": () => <ChipTypesAE />,
  "tech-powloki-krawedz": () => <CoatingEdges />,
};
