"use client";

import { useId, useRef, useState, type PointerEvent as RPointerEvent } from "react";
import { Fig, T } from "@/components/fig";
import { Plytka } from "@/components/fig-narzedzia";
import { dlugoscKrawedzi, GRUBOSCI, KSZTALTY, PRZYLOZENIA, symbolWielkosci, TYPY } from "@/lib/iso1832";
import { ODMIANY, porownajPlytke } from "@/lib/iso5608";
import { katyNaroza, obrysPlytki, okragWpisany, sciezka, srodekPlytki, type KsztaltP } from "@/lib/plytka2d";
import { Chip, chipGeo, dp, Noz, nozGeo } from "./fig-skrawanie";
import { Odtworz, Przyciski, Suwak, useClock } from "./interaktywne-obliczenia";

/*
  Grafiki interaktywne działu Płytki ISO (paczka 2026-12-15): budowa kodu płytki i oprawki, dostęp do konturu,
  praca łamacza, dobór gatunku i numer grupy zastosowania ISO 513. Dane z lib/iso1832, lib/iso5608, lib/plytka2d.
*/

type Pt = [number, number];
const pl = (x: number, d = 0) => x.toFixed(d).replace(".", ",");
const r1 = (x: number) => Math.round(x * 10) / 10;
const rad = (d: number) => (d * Math.PI) / 180;

/* ================= kod płytki ↔ rysunek (ISO 1832) ================= */
const PROMIENIE: [string, number][] = [["02", 0.2], ["04", 0.4], ["08", 0.8], ["12", 1.2], ["16", 1.6]];
const IC: [string, number][] = [["6,35", 6.35], ["9,525", 9.525], ["12,7", 12.7], ["15,875", 15.875], ["19,05", 19.05]];

/** otoczka wypukła (monotone chain) — głowica oprawki za płytką */
function otoczka(p: Pt[]): Pt[] {
  const q = [...p].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cr = (o: Pt, a: Pt, b: Pt) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lo: Pt[] = [], up: Pt[] = [];
  for (const x of q) { while (lo.length > 1 && cr(lo[lo.length - 2], lo[lo.length - 1], x) <= 0) lo.pop(); lo.push(x); }
  for (const x of q.slice().reverse()) { while (up.length > 1 && cr(up[up.length - 2], up[up.length - 1], x) <= 0) up.pop(); up.push(x); }
  return [...lo.slice(0, -1), ...up.slice(0, -1)];
}
const pathR = (pts: Pt[]) => pts.map(([x, y], i) => `${i ? "L" : "M"} ${r1(x)} ${r1(y)}`).join(" ") + " Z";

export function InsertBuilder() {
  const [k, setK] = useState<KsztaltP>("C");
  const [cl, setCl] = useState("N");
  const [tt, setTt] = useState("MG");
  const [ic, setIc] = useState(12.7);
  const [th, setTh] = useState("04");
  const [re, setRe] = useState("08");
  const tol = tt[0], typ = tt[1];
  const edge = dlugoscKrawedzi(k, ic);
  const sizeCode = symbolWielkosci(k, ic);           // z tabeli kształt × d, nie z obcięcia długości
  const reCode = k === "R" ? "00" : re;
  const reMm = k === "R" ? ic / 2 : PROMIENIE.find((q) => q[0] === re)![1];
  const kod = sizeCode && `${k}${cl}${tol}${typ} ${sizeCode}${th}${reCode}`;
  const alpha = PRZYLOZENIA[cl] ?? 0;
  const [otwor, lamacz] = TYPY[typ];
  const reR = Math.min(reMm, ic / 2 - 0.01);
  // widok z góry: skala dopasowana do pola 170 × 140
  const one = obrysPlytki(k, { tip: [0, 0], kier: 0, s: 1, d: ic, re: reR });
  const bx = [Math.min(...one.map((q) => q[0])), Math.max(...one.map((q) => q[0]))], by = [Math.min(...one.map((q) => q[1])), Math.max(...one.map((q) => q[1]))];
  const s = Math.min(170 / (bx[1] - bx[0]), 140 / (by[1] - by[0]));
  const ox = 104 - ((bx[0] + bx[1]) / 2) * s, oy = 132 - ((by[0] + by[1]) / 2) * s;
  const pts = one.map(([x, y]): Pt => [ox + x * s, oy + y * s]);
  const [c0x, c0y] = srodekPlytki(k, [0, 0], 0, 1, ic);
  const cc: Pt = [ox + c0x * s, oy + c0y * s];
  const inner = pts.map(([x, y]): Pt => [cc[0] + (x - cc[0]) * 0.8, cc[1] + (y - cc[1]) * 0.8]);
  // widok z boku
  const T_ = GRUBOSCI[th] ?? 4.76, sideW = 100, sideH = Math.min(46, T_ * 7);
  const sx0 = 240, sy0 = 104, dx = Math.tan(rad(alpha)) * sideH;
  const otworJest = !otwor.startsWith("bez");
  const lamaczJest = !lamacz.startsWith("bez");
  return (
    <Fig id="tpb" title="Złóż kod płytki" h={250}
      legend={[["tool", "płytka"], ["cons", "okrąg wpisany, łamacz"], "dim"]}
      caption={<>Symbol wielkości pochodzi z tabeli dla danego kształtu i okręgu wpisanego, jak w katalogach. Kod jest złożony według ISO 1832, a dostępność wykonania sprawdzasz u producenta.</>}
      notes={<div className="mht-panel fig-ws">
        <Przyciski label="Kształt" v={k} set={(x) => setK(x as KsztaltP)} items={(["C", "D", "S", "T", "V", "W", "R"] as KsztaltP[]).map((q) => [q, `${q} — ${KSZTALTY[q][0]}`])} />
        <Przyciski label="Kąt przyłożenia" v={cl} set={setCl} items={["N", "B", "C", "P"].map((q) => [q, `${q} — ${PRZYLOZENIA[q]}°`])} />
        <Przyciski label="Tolerancja i mocowanie" v={tt} set={setTt} items={[["MG", "M + G"], ["MT", "M + T"], ["MM", "M + M"], ["GN", "G + N"], ["MW", "M + W"]]} />
        <Przyciski label="Okrąg wpisany" v={String(ic)} set={(x) => setIc(Number(x))} items={IC.map(([n, v]) => [String(v), `⌀${n}`])} />
        <Przyciski label="Grubość" v={th} set={setTh} items={["03", "T3", "04", "05", "06"].map((q) => [q, `${q} — ${pl(GRUBOSCI[q], 2)} mm`])} />
        {k !== "R" && <Przyciski label="Promień naroża" v={re} set={setRe} items={PROMIENIE.map(([c, v]) => [c, `${c} — ${pl(v, 1)} mm`])} />}
        <dl className="mht-dl" aria-live="polite">
          <div><dt>Kod</dt><dd className="t-mono">{kod ? <b>{kod}</b> : "Sprawdź wymiar w katalogu"}</dd></div>
          <div><dt>Wielkość</dt><dd>{k === "R" ? `średnica ${pl(ic, 3).replace(/,?0+$/, "")} mm` : `krawędź około ${pl(edge, 1)} mm`}{sizeCode ? `, symbol ${sizeCode}` : ": tej pary kształtu i okręgu nie ma w zestawieniu"}</dd></div>
          <div><dt>Płytka</dt><dd>{KSZTALTY[k][0]}, kąt przyłożenia {alpha}°{alpha === 0 ? " (negatywowa)" : " (pozytywowa)"}; {otwor}, {lamacz}</dd></div>
        </dl>
      </div>}>
      {(c) => (
        <g>
          <T x={20} y={48} cls="t-sm t-b">widok z góry</T>
          <T x={240} y={48} cls="t-sm t-b">widok z boku</T>
          <path d={pathR(pts)} className="ins" />
          {lamaczJest && <path d={pathR(inner)} className="p-cons" fill="none" />}
          <circle cx={r1(cc[0])} cy={r1(cc[1])} r={r1((ic / 2) * s)} className="p-cons" fill="none" />
          {otworJest && <circle cx={r1(cc[0])} cy={r1(cc[1])} r={r1(ic * 0.2 * s)} className="p-con" fill="none" />}
          <T x={104} y={226} anchor="middle" cls="t-sm t-mono">d {pl(ic, 3).replace(/,?0+$/, "")} · l {pl(edge, 1)}{k === "R" ? "" : ` · rε ${pl(reMm, 1)}`}</T>
          <path d={dp([[sx0, sy0], [sx0 + sideW, sy0], [sx0 + sideW - dx, sy0 + sideH], [sx0 + dx, sy0 + sideH]])} className="ins" />
          <line x1={sx0 + sideW} y1={sy0} x2={sx0 + sideW} y2={sy0 + sideH + 10} className="p-ext" />
          {alpha > 0 && <T x={sx0 + sideW - 2} y={sy0 + sideH + 22} anchor="end" cls="t-sm t-mono t-acc">α {alpha}°</T>}
          <line x1={sx0 - 8} y1={sy0} x2={sx0 - 8} y2={sy0 + sideH} className="p-dim" markerStart={c.a("dim")} markerEnd={c.a("dim")} />
          <T x={sx0} y={sy0 + sideH + 40} cls="t-sm t-mono">s {pl(T_, 2)} mm</T>
          <T x={240} y={226} cls="t-mono t-b t-acc">{kod ?? "sprawdź katalog"}</T>
        </g>
      )}
    </Fig>
  );
}

/* ================= wymiary w oznaczeniu: płytka negatywowa i pozytywowa ================= */
export function InsertDims() {
  const [v, setV] = useState<"N" | "C">("N");
  const al = v === "N" ? 0 : 7, kod = v === "N" ? "CNMG 120408" : "CCMT 120408";
  const s = 7, tip: Pt = [22, 124], d = 12.7, pts = obrysPlytki("C", { tip, kier: 0, s, d, re: 0.8 });
  const [cx, cy] = srodekPlytki("C", tip, 0, s, d), r = (d / 2) * s, L = dlugoscKrawedzi("C", d) * s;
  const U: Pt = [tip[0] + L * Math.cos(rad(40)), tip[1] - L * Math.sin(rad(40))];
  const x0 = 232, x1 = 332, y0 = 72, h = 4.76 * 7.87, off = Math.tan(rad(al)) * h;
  // powiększone naroże: łuk 0,8 mm styczny do obu krawędzi
  const zs = 26, re = 0.8 * zs, zt: Pt = [238, 186], zc: Pt = [zt[0] + re / Math.sin(rad(40)), zt[1]];
  const zp = (sg: 1 | -1): Pt => [zc[0] - re * Math.sin(rad(40)), zc[1] - sg * re * Math.cos(rad(40))];
  const far = (sg: 1 | -1): Pt => [zt[0] + 62, zt[1] - sg * 62 * Math.tan(rad(40))];
  return (
    <Fig id="tpw" code="ISO 1832" title="Wymiary płytki w oznaczeniu" h={264}
      legend={[["acc", "wymiar i jego miejsce w kodzie"], ["cons", "okrąg wpisany"]]}
      caption={<>Płytka 80° z okręgiem wpisanym 12,7 mm, wymiary w skali. Naroże po prawej jest powiększone.</>}
      notes={<div className="mht-panel fig-ws">
        <Przyciski label="Druga litera kodu" v={v} set={(x) => setV(x as "N" | "C")} items={[["N", "N: negatywowa, 0°"], ["C", "C: pozytywowa, 7°"]]} />
        <p className="t83-dna" aria-live="polite">{kod}: {al === 0 ? "boki są prostopadłe do powierzchni natarcia, więc krawędzie mogą pracować z obu stron płytki." : "boki są pochylone o 7°, więc krawędzie skrawające są tylko na górze."}</p>
      </div>}>
      {(c) => (
        <g>
          <T x={12} y={46} cls="t-sm t-b">widok z góry</T>
          <path d={sciezka(pts)} className="ins" />
          <circle cx={r1(cx)} cy={r1(cy)} r={r1(r)} className="p-cons" fill="none" />
          <line x1={r1(tip[0] + 8)} y1={r1(tip[1] - 8 * Math.tan(rad(40)))} x2={r1(U[0] - 4)} y2={r1(U[1] + 4 * Math.tan(rad(40)))} className="p-acc thick" />
          <T x={r1((tip[0] + U[0]) / 2 - 10)} y={r1((tip[1] + U[1]) / 2 - 8)} anchor="middle" cls="t-sm t-mono t-b t-acc">l → 12</T>
          <line x1={r1(cx)} y1={r1(cy - r)} x2={r1(cx)} y2={r1(cy + r)} className="p-dim" markerStart={c.a("dim")} markerEnd={c.a("dim")} />
          <T x={r1(cx + 6)} y={r1(cy + 4)} cls="t-sm t-mono">d 12,7</T>
          <line x1={r1(tip[0] + 0.8 * s * (1 / Math.sin(rad(40)) - 1))} y1={tip[1]} x2={r1(cx - r)} y2={tip[1]} className="p-dim" markerStart={c.a("dim")} markerEnd={c.a("dim")} />
          <T x={r1(tip[0] + 2)} y={tip[1] + 28} cls="t-sm t-mono">m</T>
          <T x={12} y={222} cls="t-mono t-b">{kod}</T>
          <T x={x0 - 8} y={46} cls="t-sm t-b">przekrój</T>
          <path d={dp([[x0, y0], [x1, y0], [x1 - off, y0 + h], [x0 + off, y0 + h]])} className="ins" />
          <line x1={x0} y1={y0} x2={r1(x0 + off)} y2={r1(y0 + h)} className="p-acc thick" />
          {al > 0 && <line x1={x0} y1={y0} x2={x0} y2={r1(y0 + h + 10)} className="p-ext" />}
          <T x={x0 - 4} y={r1(y0 + h + 22)} cls="t-sm t-mono t-b t-acc">α {al}° → {v}</T>
          <line x1={x1 + 7} y1={y0} x2={x1 + 7} y2={r1(y0 + h)} className="p-dim" markerStart={c.a("dim")} markerEnd={c.a("dim")} />
          <T x={x1 + 12} y={r1(y0 + h + 22)} anchor="end" cls="t-sm t-mono t-b t-acc">s → 04</T>
          <path d={`M ${far(1).map(r1).join(" ")} L ${zp(1).map(r1).join(" ")} A ${r1(re)} ${r1(re)} 0 0 0 ${zp(-1).map(r1).join(" ")} L ${far(-1).map(r1).join(" ")} Z`} className="ins" />
          <path d={`M ${zp(1).map(r1).join(" ")} A ${r1(re)} ${r1(re)} 0 0 0 ${zp(-1).map(r1).join(" ")}`} className="p-acc thick" fill="none" />
          <line x1={r1(zc[0])} y1={zc[1]} x2={r1(zc[0] - re)} y2={zc[1]} className="p-acc" markerEnd={c.a("acc")} />
          <circle cx={r1(zc[0])} cy={zc[1]} r={2} className="pt" />
          <T x={306} y={182} cls="t-sm t-mono t-b t-acc">rε</T>
          <T x={306} y={198} cls="t-sm t-mono t-b t-acc">→ 08</T>
          <circle cx={tip[0] + 6} cy={tip[1]} r={13} className="p-ext" fill="none" />
          <T x={346} y={254} anchor="end" cls="t-sm t-mut">naroże, powiększone</T>
        </g>
      )}
    </Fig>
  );
}

/* ================= płytka i gniazdo: co sprawdza kod, a czego nie ================= */
const DO_GNIAZDA: Record<string, [k: KsztaltP, d: number, al: number, uwaga: string]> = {
  "CNMG 120408": ["C", 12.7, 0, "Trzy pola się zgadzają. Grubość 04, otwór i listę płytek sprawdź jeszcze w katalogu oprawki."],
  "CCMT 120408": ["C", 12.7, 7, "Z góry wygląda tak samo. Druga litera C oznacza kąt 7°, więc boki nie przylegają do gniazda płytki negatywowej."],
  "DNMG 150608": ["D", 12.7, 0, "Romb 55° nie wypełnia gniazda dla rombu 80°."],
  "CNMG 160608": ["C", 15.875, 0, "Kształt i kąt są dobre, ale płytka jest za duża. Różni się też grubością."],
};
export function PocketCheck() {
  const [kod, setKod] = useState("CNMG 120408");
  const [ref, t, play, setPlay] = useClock(true);
  const [k, d, al, uwaga] = DO_GNIAZDA[kod], w = porownajPlytke("PCLNR 2525M12", kod), ok = w.every((x) => x.ok);
  const s = 6, kier = 0, tip: Pt = [34, 140];
  // cykl: wsuwanie, postój, odsunięcie; przy zatrzymanym ruchu płytka leży w gnieździe
  const f = play ? (t % 5) / 5 : 0.5, q = f < 0.25 ? 1 - f / 0.25 : f > 0.85 ? (f - 0.85) / 0.15 : 0, dy = -46 * q;
  const gn = obrysPlytki("C", { tip, kier, s, d: 12.7, re: 0.8 });
  const [gx, gy] = srodekPlytki("C", tip, kier, s, 12.7), u0 = srodekPlytki(k, [0, 0], kier, s, d)[0];
  const pts = obrysPlytki(k, { tip: [gx - u0, gy + dy], kier, s, d, re: 0.8 });
  const px0 = 226, pw = 12.7 * 8, py = 150, h = (kod.includes("1506") || kod.includes("1606") ? 6.35 : 4.76) * 8, iw = d * 8, off = Math.tan(rad(al)) * h, ix = px0 + pw / 2 - iw / 2;
  return (
    <Fig id="tgn" title="Płytka do gniazda oprawki PCLNR 2525M12" h={250}
      legend={[["cons", "gniazdo dla CN·· 12"], ["bad", "płytka niezgodna"]]}
      caption={<>Widok z góry i przekrój w skali płytki, gniazdo poglądowe. Zgodność trzech pól zawęża wybór, ale nie zastępuje listy płytek z katalogu oprawki.</>}
      notes={<div className="mht-panel fig-ws">
        <Przyciski label="Płytka" v={kod} set={setKod} items={Object.keys(DO_GNIAZDA).map((x) => [x, x])} />
        <div className="ia-akcje"><Odtworz play={play} set={setPlay} /></div>
        <dl className="mht-dl" aria-live="polite">
          {w.map((x) => <div key={x.pole}><dt>{x.pole}</dt><dd><span className="t-mono">{x.oprawka}</span> w oprawce, <span className="t-mono">{x.plytka}</span> na płytce: {x.ok ? "zgodne" : <b className="t-bad">niezgodne</b>}</dd></div>)}
          <div><dt>Wniosek</dt><dd>{uwaga}</dd></div>
        </dl>
      </div>}>
      {(c) => (
        <g ref={ref}>
          <T x={14} y={46} cls="t-sm t-b">widok z góry</T>
          <T x={218} y={46} cls="t-sm t-b">przekrój gniazda</T>
          <path d={`${sciezka(gn)}`} className="p-cons" fill={c.hatch} />
          <path d={sciezka(pts)} className={ok ? "ins" : "p-fill-bad"} opacity={0.85} />
          <circle cx={r1(gx)} cy={r1(gy + dy)} r={r1(d * 0.2 * s)} className="p-con" fill="none" />
          <path d={`M ${px0 - 22} ${py - 30} H ${px0 - 2} V ${py} H ${px0 + pw + 2} V ${py - 30} H ${px0 + pw + 22} V ${py + 34} H ${px0 - 22} Z`} className="holder" />
          <path d={dp([[ix, py - h + dy], [ix + iw, py - h + dy], [ix + iw - off, py + dy], [ix + off, py + dy]])} className={ok ? "ins" : "p-fill-bad"} opacity={0.9} />
          <T x={px0 + pw / 2} y={py + 22} anchor="middle" cls="t-sm">gniazdo</T>
          <T x={14} y={232} cls="t-mono t-b">{kod}</T>
        </g>
      )}
    </Fig>
  );
}

/* ================= oprawka: odmiana (kąt przystawienia) i kierunek ================= */
const ODM_KEYS = ["A", "B", "D", "E", "G", "H", "J", "L", "N", "P", "V", "F", "K"];
export function HolderBuilder() {
  const [odm, setOdm] = useState("L");
  const [k, setK] = useState<KsztaltP>("C");
  const [dir, setDir] = useState<"R" | "L">("R");
  const [kr, trz, praca] = ODMIANY[odm];
  const eps = katyNaroza(k)[0];
  const face = praca === "planowanie";
  const krP = 180 - kr - eps;
  // prawa (R): toczenie wzdłużne — posuw w lewo, planowanie — posuw w dół; lewa (L) to odbicie
  const phiF = face ? 270 : 180;
  const a1 = face ? phiF + kr : phiF - kr;
  const kierR = face ? a1 + eps / 2 : a1 - eps / 2;
  const tip: Pt = face ? [180, 150] : [180, 150];
  const mx = (x: number) => (dir === "R" ? x : 2 * tip[0] - x);
  const kier = dir === "R" ? kierR : 180 - kierR;
  const fd = dir === "R" ? phiF : 180 - phiF;
  const a1d = dir === "R" ? a1 : 180 - a1;
  const ins = obrysPlytki(k, { tip, kier, s: 2.6, re: 0.8 });
  const far = Math.max(...ins.map(([x, y]) => Math.hypot(x - tip[0], y - tip[1])));
  const back = ins.filter(([x, y]) => Math.hypot(x - tip[0], y - tip[1]) > far * 0.5);
  const [ccx] = srodekPlytki(k, tip, kier, 2.6);
  const shankX = trz === "prosty" ? ccx : mx(tip[0] + 46);
  const head = otoczka([...back, [shankX - 24, 56], [shankX + 24, 56]]);
  const ap = 12;
  const stock = face
    ? (dir === "R" ? `M 20 60 H ${tip[0]} V ${tip[1]} H ${tip[0] + ap} V 236 H 20 Z` : `M 340 60 H ${tip[0]} V ${tip[1]} H ${tip[0] - ap} V 236 H 340 Z`)
    : (dir === "R" ? `M 20 ${tip[1] - ap} H ${tip[0]} V ${tip[1]} H 340 V 236 H 20 Z` : `M 340 ${tip[1] - ap} H ${tip[0]} V ${tip[1]} H 20 V 236 H 340 Z`);
  const P = (r: number, a: number): Pt => [tip[0] + r * Math.cos(rad(a)), tip[1] - r * Math.sin(rad(a))];
  const dA = ((a1d - fd + 540) % 360) - 180;
  const arcD = (r: number) => { const p0 = P(r, fd), p1 = P(r, a1d); return `M ${r1(p0[0])} ${r1(p0[1])} A ${r} ${r} 0 0 ${dA > 0 ? 0 : 1} ${r1(p1[0])} ${r1(p1[1])}`; };
  const mid = fd + dA / 2;
  const lab = P(52, mid), fe = P(44, fd);
  const kod = `P${k}${odm}N${dir} 2525M${symbolWielkosci(k, okragWpisany(k)) ?? "··"}`;
  return (
    <Fig id="tob" title="Odmiana oprawki: kąt przystawienia" h={250}
      legend={[["tool", "płytka"], ["acc", "kąt przystawienia κr"], ["cut", "kierunek posuwu"], "stock"]}
      caption={<>Kąty odmian według ISO 5608 i katalogu Tungaloy, widok z góry, rysunek poglądowy. Wielkość w kodzie zmienia się z kształtem, bo każdy kształt ma własne symbole.</>}
      notes={<div className="mht-panel fig-ws">
        <Przyciski label="Odmiana oprawki" v={odm} set={setOdm} items={ODM_KEYS.map((q) => [q, `${q} — ${pl(ODMIANY[q][0], ODMIANY[q][0] % 1 ? 1 : 0)}°`])} />
        <Przyciski label="Kształt płytki" v={k} set={(x) => setK(x as KsztaltP)} items={[["C", "C — 80°"], ["D", "D — 55°"], ["V", "V — 35°"], ["T", "T — 60°"], ["S", "S — 90°"], ["W", "W — 80°"]]} />
        <Przyciski label="Kierunek" v={dir} set={(x) => setDir(x as "R" | "L")} items={[["R", "R — prawa"], ["L", "L — lewa"]]} />
        <dl className="mht-dl" aria-live="polite">
          <div><dt>Kod</dt><dd>{krP > 0 ? <><b className="t-mono">{kod}</b> (zapis według normy, dostępność podaje katalog)</> : "kombinacja teoretyczna"}</dd></div>
          <div><dt>Odmiana {odm}</dt><dd>κr = {pl(kr, kr % 1 ? 1 : 0)}°, trzonek {trz}, {praca}</dd></div>
          <div><dt>Krawędź pomocnicza</dt><dd>{krP > 0 ? <>κr′ = 180° − κr − ε = {pl(krP, krP % 1 ? 1 : 0)}°</> : krP === 0 ? "Brak dodatniego kąta pomocniczego. W tym modelu krawędź jest równoległa do powierzchni." : `κr′ = ${pl(krP, krP % 1 ? 1 : 0).replace("-", "−")}°. Krawędź wchodzi w zarys materiału.`}</dd></div>
        </dl>
      </div>}>
      {(c) => (
        <g>
          <path d={stock} className="p-con" fill={c.hatch} />
          <path d={pathR(head)} className="holder" />
          <rect x={r1(shankX - 24)} y={14} width={48} height={42} className="holder" />
          <path d={sciezka(ins)} className={krP > 0 ? "ins" : "p-fill-bad"} />
          <path d={arcD(34)} className="p-acc thick" fill="none" />
          <line x1={tip[0]} y1={tip[1]} x2={r1(P(60, a1d)[0])} y2={r1(P(60, a1d)[1])} className="p-acc" />
          <line x1={tip[0]} y1={tip[1]} x2={r1(fe[0])} y2={r1(fe[1])} className="p-cut" markerEnd={c.a("cut")} />
          <T x={r1(fe[0] + (dir === "R" ? -8 : 8))} y={r1(fe[1] + 4)} anchor={dir === "R" ? "end" : "start"} cls="t-sm t-cut">posuw</T>
          <T x={r1(lab[0])} y={r1(lab[1] + 4)} anchor="middle" cls="t-sm t-mono t-b t-acc">κr {pl(kr, kr % 1 ? 1 : 0)}°</T>
        </g>
      )}
    </Fig>
  );
}

/* ================= kopiowanie konturu: kąt krawędzi pomocniczej a pochylenie konturu ================= */
const KOP: Record<"C" | "D" | "V", string> = { C: "L", D: "J", V: "J" };
export function ProfileAccess() {
  const id = useId();
  const [k, setK] = useState<"C" | "D" | "V">("D");
  const [beta, setBeta] = useState(30);
  const [ref, t, play, setPlay] = useClock(true);
  const kr = ODMIANY[KOP[k]][0], eps = katyNaroza(k)[0], krP = 180 - kr - eps;
  const ok = beta <= krP, styk = beta === krP;
  // kontur: od prawej poziomo, potem w dół pod kątem β, potem poziomo w lewo
  const yA = 96, yB = 176, xA = 250, dxs = (yB - yA) / Math.tan(rad(Math.max(beta, 1))), xB = xA - dxs;
  const L1 = 340 - xA, L2 = Math.hypot(xA - xB, yB - yA), L3 = Math.max(0, xB - 30), Ltot = L1 + L2 + L3;
  const u = (L1 + L2 * 0.6 + t * 40) % Ltot;
  let tip: Pt, onSlope = false;
  if (u < L1) tip = [340 - u, yA];
  else if (u < L1 + L2) { const q = (u - L1) / L2; tip = [xA - q * (xA - xB), yA + q * (yB - yA)]; onSlope = true; }
  else tip = [Math.max(30, xB - (u - L1 - L2)), yB];
  const kier = 180 - kr - eps / 2;
  const bad = onSlope && !ok;
  const a2 = 180 - kr - eps;
  const te: Pt = [tip[0] + 60 * Math.cos(rad(a2)), tip[1] - 60 * Math.sin(rad(a2))];
  return (
    <Fig id="tpa" title="Kopiowanie konturu: czy płytka zejdzie po stoku" h={250}
      legend={[["tool", "płytka"], ["bad", "krawędź pomocnicza wchodzi w kontur"], "stock"]}
      caption={<>Kąt krawędzi pomocniczej κr′ = 180° − κr − ε wynika z sumy kątów; oprawki L (95°) i J (93°) według ISO 5608, kontur poglądowy.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <Przyciski label="Płytka i oprawka" v={k} set={(x) => setK(x as "C" | "D" | "V")} items={[["C", "C 80° w oprawce L"], ["D", "D 55° w oprawce J"], ["V", "V 35° w oprawce J"]]} />
        <div className="ws-rows"><Suwak id={`${id}-b`} sym="β" min={0} max={60} step={1} v={beta} set={setBeta} txt={`${beta}°`} /></div>
        <div className="ia-akcje"><Odtworz play={play} set={setPlay} /></div>
        <div className="ws-wynik" aria-live="polite">
          <span>κr′ = <b>{pl(krP)}°</b></span><span>{styk ? <b>brak luzu</b> : ok ? <>zapas Δ = κr′ − β = <b>{pl(krP - beta)}°</b></> : <b className="t-bad">krawędź wcina się o {pl(beta - krP)}°</b>}</span>
        </div>
        <p className="t83-dna">{styk ? "Krawędź pomocnicza przylega do stoku. To granica geometryczna, w programie potrzebny jest zapas." : ok ? "β mniejsze od κr′: między krawędzią pomocniczą a stokiem zostaje zapas kątowy." : "β większe od κr′: krawędź pomocnicza wchodzi w materiał."}</p>
      </div>}>
      {(c) => (
        <g ref={ref}>
          <T x={20} y={48} cls="t-sm t-b">kontur wałka schodzący pod kątem β</T>
          <line x1={r1(xB)} y1={yB} x2={332} y2={yB} className="p-cons" />
          <T x={332} y={yB + 16} anchor="end" cls="t-sm t-mut">kierunek osi wałka</T>
          <path d={`M 340 ${yA} H ${r1(xA)} L ${r1(xB)} ${yB} H 20 V 236 H 340 Z`} className="p-con" fill={c.hatch} />
          <T x={r1(xB - 8)} y={yB - 10} anchor="end" cls="t-sm t-mono t-acc">β = {beta}°</T>
          <path d={`M ${r1(xB + 30)} ${yB} A 30 30 0 0 0 ${r1(xB + 30 * Math.cos(rad(beta)))} ${r1(yB - 30 * Math.sin(rad(beta)))}`} className="p-acc thick" fill="none" />
          <Plytka k={k} tip={[r1(tip[0]), r1(tip[1])]} kier={kier} s={3.4} cls={bad ? "p-fill-bad" : "ins"} />
          <line x1={r1(tip[0])} y1={r1(tip[1])} x2={r1(te[0])} y2={r1(te[1])} className={bad ? "p-bad thick" : "p-cons"} />
        </g>
      )}
    </Fig>
  );
}

/* ================= łamacz wióra w przekroju: rowek, posuw i postać wióra ================= */
const LAMACZE: Record<"wyk" | "sr" | "zgr", { n: string; r0: number; lo: number; hi: number; groove: number }> = {
  wyk: { n: "wykańczający: wąski rowek", r0: 18, lo: 1, hi: 4, groove: 0.7 },
  sr: { n: "średni", r0: 28, lo: 3, hi: 7, groove: 1 },
  zgr: { n: "zgrubny: szeroki rowek, fazka ujemna", r0: 40, lo: 6, hi: 10, groove: 1.4 },
};
export function BreakerFlow() {
  const id = useId();
  const [typ, setTyp] = useState<"wyk" | "sr" | "zgr">("sr");
  const [f, setF] = useState(5);
  const [ref, t, play, setPlay] = useClock(true);
  const L = LAMACZE[typ];
  const stan = f < L.lo ? "dlugi" : f > L.hi ? "krotki" : "dobry";
  const h = 5 + f * 1.3;
  const per = 2.4, ph = ((t + per * 0.7) % per) / per;
  const g = nozGeo(206, 142, 0.95, typ === "zgr" ? -6 : 6, 0);
  const r0 = stan === "dlugi" ? L.r0 * 2.2 : stan === "krotki" ? L.r0 * 0.6 : L.r0;
  const sweepMax = stan === "dlugi" ? 420 : stan === "krotki" ? 120 : 260;
  const breakAt = stan === "dlugi" ? 2 : 0.8;
  const grow = stan === "dlugi" ? ph : Math.min(1, ph / breakAt);
  const ch = chipGeo({ tip: g.tip, d: g.d, n: g.n, h, phi: 24, lc: 12 * L.groove, r0, sweep: Math.max(10, sweepMax * grow) });
  const broke = ph > breakAt;
  const fall = broke ? (ph - breakAt) / (1 - breakAt) : 0;
  const S = ch.S;
  const OPIS = { dlugi: "Wiór za cienki dla rowka: zwija się na dużym promieniu i nie pęka (typ A–B).", dobry: "Rowek zwija wiór, wiór uderza w przedmiot albo w powierzchnię przyłożenia i pęka (typ C–D).", krotki: "Wiór za gruby dla rowka: rozpada się na bardzo krótkie odcinki (typ E)." };
  return (
    <Fig id="tlf" title="Łamacz wióra w przekroju: zmień posuw" h={240}
      legend={[["acc", "wiór"], ["tool", "płytka z rowkiem łamacza"], "stock"]}
      caption={<>Mechanizm łamania według Mitsubishi Materials, typy wióra A–E według tego samego źródła; scenariusz dydaktyczny, nie przewiduje wióra z konkretnej płytki.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <Przyciski label="Łamacz" v={typ} set={(x) => setTyp(x as "wyk" | "sr" | "zgr")} items={[["wyk", "wykańczający"], ["sr", "średni"], ["zgr", "zgrubny"]]} />
        <div className="ws-rows"><Suwak id={`${id}-f`} sym="f" min={1} max={10} step={1} v={f} set={setF} txt={f <= 3 ? "mały" : f <= 7 ? "średni" : "duży"} /></div>
        <p className="ws-uwaga">Skala posuwu poglądowa: mały, średni, duży.</p>
        <div className="ia-akcje"><Odtworz play={play} set={setPlay} /></div>
        <dl className="mht-dl" aria-live="polite"><div><dt>Łamacz</dt><dd>{L.n}</dd></div><div><dt>Wiór</dt><dd>{OPIS[stan]}{stan === "dlugi" && <> Na maszynie: <a href="#bezpieczenstwo">najpierw ją zatrzymaj</a>.</>}</dd></div></dl>
      </div>}>
      {(c) => (
        <g ref={ref}>
          <path d={dp([[8, S[1]], S, g.tip, [352, g.tip[1]], [352, 228], [8, 228]])} fill={c.hatch} className="p-con" />
          {!broke && <Chip g={ch} />}
          {broke && <g transform={`translate(${r1(-20 * fall)} ${r1(60 * fall * fall)}) rotate(${r1(-30 * fall)} ${r1(S[0])} ${r1(S[1])})`} opacity={1 - 0.5 * fall}><Chip g={ch} /></g>}
          <Noz g={g} />
          <T x={20} y={48} cls="t-sm t-b">{stan === "dobry" ? "wiór pęka" : stan === "dlugi" ? "wiór się nie łamie" : "bardzo krótkie odcinki"}</T>
        </g>
      )}
    </Fig>
  );
}

/* ================= dobór gatunku: obróbka i warunki → położenie na skali ================= */
const OBR = [["wyk", "wykańczająca"], ["sr", "średnia"], ["zgr", "zgrubna"]] as const;
const WAR = [["dobre", "dobre"], ["srednie", "średnie"], ["trudne", "trudne"]] as const;
export function GradeChooser() {
  const [o, setO] = useState(1);
  const [w, setW] = useState(0);
  const num = 5 + o * 15 + w * 10;                    // od P05 do P45
  const x0 = 30, x1 = 330, X = (n: number) => x0 + ((n - 1) / 49) * (x1 - x0), y = 120;
  return (
    <Fig id="tgp" title="Dobór gatunku: obróbka i warunki" h={220}
      legend={[["acc", "położenie gatunku na skali"]]}
      caption={<>Kierunki według ISO 513: niższy numer to większa prędkość i odporność na ścieranie, wyższy to większy posuw i ciągliwość; położenie poglądowe.</>}
      notes={<div className="mht-panel fig-ws">
        <Przyciski label="Rodzaj obróbki" v={String(o)} set={(x) => setO(Number(x))} items={OBR.map(([, n], i) => [String(i), n])} />
        <Przyciski label="Warunki skrawania" v={String(w)} set={(x) => setW(Number(x))} items={WAR.map(([, n], i) => [String(i), n])} />
        <dl className="mht-dl" aria-live="polite">
          <div><dt>Obszar</dt><dd>ok. P{String(num).padStart(2, "0")}</dd></div>
          <div><dt>Gatunek</dt><dd>{num < 20 ? "twardszy: odporny na ścieranie i ciepło, do większych prędkości" : num < 35 ? "środek skali: kompromis twardości i ciągliwości" : "ciągliwszy: znosi uderzenia i większy posuw, szybciej się zużywa"}</dd></div>
        </dl>
      </div>}>
      {(c) => (
        <g>
          <defs><linearGradient id="tgp-gr" x1="0" x2="1"><stop offset="0" stopColor="var(--accent)" stopOpacity="0.55" /><stop offset="1" stopColor="var(--green)" stopOpacity="0.55" /></linearGradient></defs>
          <rect x={x0} y={y - 10} width={x1 - x0} height={20} rx={10} fill="url(#tgp-gr)" />
          {[1, 10, 20, 30, 40, 50].map((n) => <g key={n}>
            <line x1={X(n)} y1={y + 12} x2={X(n)} y2={y + 18} className="p-con" />
            <T x={X(n)} y={y + 32} anchor="middle" cls="t-tick">P{String(n).padStart(2, "0")}</T>
          </g>)}
          <line x1={170} y1={64} x2={x0} y2={64} className="p-acc" markerEnd={c.a("acc")} />
          <T x={x0} y={56} cls="t-sm t-acc t-b">twardszy, większa Vc</T>
          <line x1={190} y1={64} x2={x1} y2={64} className="p-cut" markerEnd={c.a("cut")} />
          <T x={x1} y={56} anchor="end" cls="t-sm t-b">ciągliwszy, większy posuw</T>
          <g className="tgp-mark" style={{ transform: `translateX(${r1(X(num) - x0)}px)` }}>
            <path d={`M ${x0} ${y - 14} l -8 -14 h 16 z`} className="p-fill-acc" />
            <circle cx={x0} cy={y} r={9} className="mht-on" />
            <T x={x0} y={y + 58} anchor="middle" cls="t-sm t-mono t-b">P{String(num).padStart(2, "0")}</T>
          </g>
        </g>
      )}
    </Fig>
  );
}

/* ================= grupy ISO 513: kolor i numer grupy zastosowania ================= */
const GR: { k: string; n: string; max: number; col: string; mat: string }[] = [
  { k: "P", n: "stal", max: 50, col: "#2563eb", mat: "stal i staliwo, bez austenitycznych stali nierdzewnych" },
  { k: "M", n: "stal nierdzewna", max: 40, col: "#eab308", mat: "stal nierdzewna austenityczna i austenityczno-ferrytyczna" },
  { k: "K", n: "żeliwo", max: 40, col: "#dc2626", mat: "żeliwo szare, sferoidalne i ciągliwe" },
  { k: "N", n: "nieżelazne", max: 30, col: "#16a34a", mat: "aluminium i inne metale nieżelazne, materiały niemetalowe" },
  { k: "S", n: "żaroodporne", max: 30, col: "#92400e", mat: "stopy żaroodporne na bazie żelaza, niklu i kobaltu, tytan" },
  { k: "H", n: "twarde", max: 30, col: "#6b7280", mat: "stal hartowana, żeliwo hartowane i zabielone" },
];
export function GroupNumbers() {
  const [gi, setGi] = useState(0);
  const [num, setNum] = useState(25);
  const [drag, setDrag] = useState(false);
  const gRef = useRef<SVGGElement>(null);
  const g = GR[gi];
  const n = Math.min(num, g.max);
  const x0 = 40, x1 = 320, X = (v: number) => x0 + ((v - 1) / 49) * (x1 - x0), y = 150;
  const setFrom = (e: RPointerEvent<SVGRectElement>) => {
    const svg = gRef.current?.ownerSVGElement; if (!svg) return;
    const pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY;
    const m = svg.getScreenCTM(); if (!m) return;
    const q = pt.matrixTransform(m.inverse());
    const v = Math.round((1 + ((q.x - x0) / (x1 - x0)) * 49) / 5) * 5;
    setNum(Math.max(1, Math.min(g.max, v || 1)));
  };
  const lab = `${g.k}${String(n).padStart(2, "0")}`;
  return (
    <Fig id="tgn" title="Grupa ISO 513: przeciągnij numer" h={232}
      legend={[["acc", "numer grupy zastosowania"]]}
      caption={<>Grupy, kolory i zakresy numerów według ISO 513 (tab. 5): P do 50, M i K do 40, N, S i H do 30.</>}
      notes={<div className="mht-panel fig-ws">
        <Przyciski label="Grupa" v={String(gi)} set={(x) => setGi(Number(x))} items={GR.map((q, i) => [String(i), `${q.k} — ${q.n}`])} />
        <div className="ia-akcje">
          <button type="button" className="ia-play" onClick={() => setNum(Math.max(1, n === 5 ? 1 : n - 5))}>− 5</button>
          <button type="button" className="ia-play" onClick={() => setNum(Math.min(g.max, n === 1 ? 5 : n + 5))}>+ 5</button>
        </div>
        <dl className="mht-dl" aria-live="polite">
          <div><dt>Grupa {g.k}</dt><dd>{g.mat}</dd></div>
          <div><dt>{lab}</dt><dd>{n <= g.max * 0.35 ? "niski numer: większa prędkość, większa odporność na ścieranie" : n >= g.max * 0.7 ? "wysoki numer: większy posuw, większa ciągliwość" : "środek skali grupy"}</dd></div>
        </dl>
      </div>}>
      {(c) => (
        <g ref={gRef}>
          <rect x={20} y={46} width={64} height={40} rx={6} fill={g.col} />
          <T x={52} y={73} anchor="middle" cls="t-b tgn-lit">{g.k}</T>
          <T x={96} y={62} cls="t-sm t-b">grupa {g.k}: {g.n}</T>
          <T x={96} y={78} cls="t-sm t-mut">kolor grupy według ISO 513</T>
          <rect x={x0} y={y - 9} width={X(g.max) - x0} height={18} rx={9} fill={g.col} opacity={0.35} />
          <rect x={X(g.max)} y={y - 9} width={x1 - X(g.max)} height={18} rx={9} className="matryca" opacity={0.5} />
          {[1, 10, 20, 30, 40, 50].map((v) => <g key={v} opacity={v > g.max ? 0.35 : 1}>
            <line x1={X(v)} y1={y + 11} x2={X(v)} y2={y + 17} className="p-con" />
            <T x={X(v)} y={y + 31} anchor="middle" cls="t-tick">{String(v).padStart(2, "0")}</T>
          </g>)}
          <line x1={X(Math.min(25, g.max / 2))} y1={112} x2={x0} y2={112} className="p-acc" markerEnd={c.a("acc")} />
          <T x={x0} y={104} cls="t-sm t-acc">prędkość, odporność na ścieranie</T>
          <line x1={X(Math.max(26, g.max / 2 + 1))} y1={112} x2={X(g.max)} y2={112} className="p-cut" markerEnd={c.a("cut")} />
          <T x={x1} y={104} anchor="end" cls="t-sm">posuw, ciągliwość</T>
          <circle cx={r1(X(n))} cy={y} r={drag ? 12 : 11} fill={g.col} stroke="var(--ink)" strokeWidth={1.5} />
          <T x={r1(X(n))} y={y + 52} anchor="middle" cls="t-mono t-b">{lab}</T>
          <rect x={x0 - 10} y={y - 20} width={x1 - x0 + 20} height={40} fill="transparent" style={{ cursor: "ew-resize", touchAction: "pan-y" }}
            onPointerDown={(e) => { (e.target as Element).setPointerCapture(e.pointerId); setDrag(true); setFrom(e); }}
            onPointerMove={(e) => { if (drag) setFrom(e); }} onPointerUp={() => setDrag(false)} onPointerCancel={() => setDrag(false)} />
        </g>
      )}
    </Fig>
  );
}
