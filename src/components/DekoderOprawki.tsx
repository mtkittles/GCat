"use client";

import { useId, useState } from "react";
import { KSZTALTY, PRZYLOZENIA } from "@/lib/iso1832";
import { obrysPlytki, srodekPlytki, type KsztaltP } from "@/lib/plytka2d";
import { DLUGOSCI, dekodujOprawke, ODMIANY, pozycjaOpr, type PozOprId } from "@/lib/iso5608";

/*
  Dekoder oprawki tokarskiej wg ISO 5608 (wywoływany z <DekoderISO>, gdy kod ma postać PCLNR 2525M12).
  Klik w znak → nazwa pozycji, odczyt i rysunek: widok z góry (płytka pod kątem przystawienia κr, posuw, l₁)
  i czoło trzonka (h × b, kąt przyłożenia). Proporcje poglądowe. Dane: src/lib/iso5608.ts.
*/

type Pt = [number, number];
const rad = (d: number) => (d * Math.PI) / 180;
const P = (pts: Pt[]) => pts.map(([x, y], i) => `${i ? "L" : "M"} ${x.toFixed(1)} ${y.toFixed(1)}`).join(" ") + " Z";
const add = (a: Pt, b: Pt, k = 1): Pt => [a[0] + b[0] * k, a[1] + b[1] * k];
/** Otoczka wypukła (monotone chain). */
function otoczka(pts: Pt[]): Pt[] {
  const p = [...pts].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cr = (o: Pt, a: Pt, b: Pt) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lo: Pt[] = [], up: Pt[] = [];
  for (const q of p) { while (lo.length > 1 && cr(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop(); lo.push(q); }
  for (const q of [...p].reverse()) { while (up.length > 1 && cr(up[up.length - 2], up[up.length - 1], q) <= 0) up.pop(); up.push(q); }
  return [...lo.slice(0, -1), ...up.slice(0, -1)];
}

function Rysunek({ z, poz, idp }: { z: Record<PozOprId, string | undefined>; poz: PozOprId; idp: string }) {
  const lewa = z.kierunek === "L";
  const odm = ODMIANY[z.odmiana ?? "L"] ?? ODMIANY.L;
  const kr = odm[0];
  const ksz = KSZTALTY[z.ksztalt ?? "C"] ?? KSZTALTY.C;
  const eps = ksz[1] || 80;
  const okragla = z.ksztalt === "R";
  const alfa = PRZYLOZENIA[z.przylozenie ?? "N"] ?? 0;
  const h = Number(z.wysokosc ?? 25), b = Number(z.szerokosc ?? 25);
  const on = (p: PozOprId | PozOprId[]) => ((Array.isArray(p) ? p : [p]).includes(poz) ? "p-acc thick" : "p-con");
  const acc = (p: PozOprId | PozOprId[]) => (Array.isArray(p) ? p : [p]).includes(poz);

  // widok z góry: przedmiot u góry, posuw w lewo (oprawka prawa); dla lewej — lustro w osi x = 120
  const N: Pt = [86, 66];                                   // naroże płytki
  const L = 40;                                             // długość krawędzi na rysunku
  const kMain: Pt = [-Math.cos(rad(kr)), Math.sin(rad(kr))]; // krawędź główna od naroża (w głąb materiału)
  const a1 = Math.atan2(kMain[1], kMain[0]) - rad(eps);    // krawędź pomocnicza: krawędź główna obrócona o ε
  const kS: Pt = [Math.cos(a1), Math.sin(a1)];
  const A = add(N, kMain, L);                                // koniec krawędzi głównej na rysunku
  // obrys z geometrii modelu 3D (lib/plytka2d.ts, kąty naroży ISO 1832); dwusieczna naroża między krawędziami (kąty jak w rysunkach: y w górę)
  const kier = (-Math.atan2(kMain[1], kMain[0]) * 180) / Math.PI + eps / 2;
  const ksztP = (z.ksztalt && "CDSTVW".includes(z.ksztalt) ? z.ksztalt : "C") as KsztaltP;
  const plytka: Pt[] = okragla ? [N, add(N, [32, 0]), add(N, [32, 32]), add(N, [0, 32])] : obrysPlytki(ksztP, { tip: N, kier, s: 3, re: 0.8 });
  const srodek: Pt = okragla ? [N[0] + 16, N[1] + 16] : srodekPlytki(ksztP, N, kier, 3);
  // trzonek: odsadzony — naroże nad lewą krawędzią trzonka, prosty — bliżej osi trzonka
  const bw = Math.max(30, Math.min(46, b * 1.5));
  const dol = Math.max(...plytka.map((q) => q[1]));
  const sx = odm[1] === "odsadzony" ? Math.min(...plytka.map((q) => q[0])) + 2 : srodek[0] - bw / 2;
  const top = dol + 16, bot = 186;
  // głowica: otoczka wypukła płytki (odsuniętej o 4 px) i górnych naroży trzonka
  const glowa = otoczka([...plytka.map((q) => add(srodek, [q[0] - srodek[0], q[1] - srodek[1]], 1.12)), [sx, top], [sx + bw, top], [sx + bw, bot], [sx, bot]]);
  const flip = (x: number) => (lewa ? 240 - x : x);
  const tr = lewa ? "matrix(-1 0 0 1 240 0)" : undefined;

  // czoło trzonka (h × b), z płytką pod kątem przyłożenia
  const ex = 290, ey = 70, sw = Math.max(26, Math.min(44, b * 1.5)), sh = Math.max(26, Math.min(44, h * 1.5));
  const t = 7, off = Math.tan(rad(alfa)) * t * 1.6;
  const plE: Pt[] = [[ex - 4, ey - t], [ex + sw * 0.55, ey - t], [ex + sw * 0.55 - off, ey], [ex - 4 + off, ey]];

  return (
    <svg viewBox="0 0 360 200" role="img" aria-labelledby={`${idp}-t`}>
      <title id={`${idp}-t`}>{`Oprawka ${odm[1] === "odsadzony" ? "odsadzona" : "prosta"}, κr ${kr}°, ${lewa ? "lewa" : "prawa"}: widok z góry i czoło trzonka; zaznaczona pozycja: ${pozycjaOpr(poz).nazwa.toLowerCase()}.`}</title>
      <text x={12} y={14} className="t-sm t-mut">widok z góry</text>
      {/* przedmiot (obrabiana powierzchnia) */}
      <line x1={8} y1={N[1]} x2={232} y2={N[1]} className="p-cons" />
      <text x={flip(226)} y={N[1] - 6} className="t-sm t-mut" textAnchor={lewa ? "start" : "end"}>przedmiot</text>
      <g transform={tr}>
        <path d={P(glowa)} className="cutter" />
        <path d={P(glowa)} fill="none" className={on("dlugosc")} />
        {okragla ? <circle cx={srodek[0]} cy={srodek[1]} r={16} className="cutter is-acc" /> : <path d={P(plytka)} className="cutter is-acc" />}
        {okragla ? <circle cx={srodek[0]} cy={srodek[1]} r={16} fill="none" className={on(["ksztalt", "wielkosc"])} /> : <path d={P(plytka)} fill="none" className={on("ksztalt")} />}
        {/* mocowanie */}
        {(z.mocowanie === "P" || z.mocowanie === "M" || z.mocowanie === "D") && <circle cx={srodek[0]} cy={srodek[1]} r={4.5} className={on("mocowanie")} fill="var(--paper)" />}
        {z.mocowanie === "S" && <><circle cx={srodek[0]} cy={srodek[1]} r={5} className={on("mocowanie")} fill="var(--paper)" /><path d={`M ${srodek[0] - 3} ${srodek[1]} L ${srodek[0] + 3} ${srodek[1]} M ${srodek[0]} ${srodek[1] - 3} L ${srodek[0]} ${srodek[1] + 3}`} className={on("mocowanie")} /></>}
        {(z.mocowanie === "C" || z.mocowanie === "M" || z.mocowanie === "D") && <path d={P([[srodek[0] - 4, srodek[1] + 6], [srodek[0] + 18, srodek[1] + 2], [srodek[0] + 22, srodek[1] + 12], [srodek[0], srodek[1] + 16]])} className={on("mocowanie")} fill="var(--surface-2)" />}
        {/* krawędź główna (wielkość płytki) */}
        {!okragla && <line x1={N[0]} y1={N[1]} x2={A[0]} y2={A[1]} className={acc("wielkosc") ? "p-acc thick" : "p-con"} />}
        {/* kąt przystawienia: łuk od kierunku posuwu do krawędzi głównej */}
        {acc("odmiana") && (() => {
          const R = 22, s: Pt = [N[0] - R, N[1]], e = add(N, kMain, R);
          return <path d={`M ${s[0].toFixed(1)} ${s[1].toFixed(1)} A ${R} ${R} 0 ${kr > 180 ? 1 : 0} 0 ${e[0].toFixed(1)} ${e[1].toFixed(1)}`} className="p-acc" fill="none" />;
        })()}
        {acc("ksztalt") && !okragla && (() => {
          const R = 13, s = add(N, kMain, R), e = add(N, kS, R);
          return <path d={`M ${s[0].toFixed(1)} ${s[1].toFixed(1)} A ${R} ${R} 0 0 0 ${e[0].toFixed(1)} ${e[1].toFixed(1)}`} className="p-acc" fill="none" />;
        })()}
        {/* posuw */}
        <line x1={N[0] - 6} y1={N[1] - 16} x2={N[0] - 56} y2={N[1] - 16} className={acc("kierunek") ? "p-acc" : "p-cons"} markerEnd={`url(#${idp}-a)`} />
        {/* długość l₁ */}
        {acc("dlugosc") && <><line x1={sx + bw + 8} y1={N[1]} x2={sx + bw + 8} y2={bot} className="p-acc" /></>}
      </g>
      {/* etykiety poza lustrem */}
      {acc("odmiana") && <text x={flip(N[0] - 34)} y={N[1] + 26} className="t-acc t-b" textAnchor="middle">κr {kr.toLocaleString("pl-PL")}°</text>}
      {acc("ksztalt") && !okragla && <text x={flip(srodek[0])} y={srodek[1] + 18} className="t-acc t-b" textAnchor="middle">ε {eps}°</text>}
      {acc("wielkosc") && <text x={flip((N[0] + A[0]) / 2 - 10)} y={(N[1] + A[1]) / 2 + 4} className="t-acc t-b" textAnchor="middle">l</text>}
      <text x={flip(N[0] - 31)} y={N[1] - 22} className={`t-sm ${acc("kierunek") ? "t-acc t-b" : "t-mut"}`} textAnchor="middle">posuw{acc("kierunek") ? ` (${lewa ? "L" : z.kierunek === "N" ? "N" : "R"})` : ""}</text>
      {acc("dlugosc") && <text x={flip(sx + bw + 12)} y={(N[1] + bot) / 2} className="t-acc t-b" textAnchor={lewa ? "end" : "start"}>l₁ {DLUGOSCI[z.dlugosc ?? ""] ?? "?"}</text>}

      {/* czoło trzonka */}
      <text x={ex - 4} y={14} className="t-sm t-mut">czoło trzonka</text>
      <rect x={ex} y={ey} width={sw} height={sh} className="cutter" />
      <rect x={ex} y={ey} width={sw} height={sh} fill="none" className="p-con" />
      <path d={P(plE)} className="cutter is-acc" />
      <line x1={ex - 4} y1={ey - t} x2={ex - 4 + off} y2={ey} className={on("przylozenie")} />
      {acc("przylozenie") && <><line x1={ex - 4} y1={ey - t} x2={ex - 4} y2={ey + 12} className="p-cons" /><text x={ex - 8} y={ey + 24} className="t-acc t-b" textAnchor="end">α {alfa ?? "—"}°</text></>}
      <line x1={ex + sw + 8} y1={ey} x2={ex + sw + 8} y2={ey + sh} className={acc("wysokosc") ? "p-acc thick" : "p-cons"} />
      <text x={ex + sw + 12} y={ey + sh / 2 + 4} className={acc("wysokosc") ? "t-acc t-b" : "t-sm t-mut"}>h {h}</text>
      <line x1={ex} y1={ey + sh + 10} x2={ex + sw} y2={ey + sh + 10} className={acc("szerokosc") ? "p-acc thick" : "p-cons"} />
      <text x={ex + sw / 2} y={ey + sh + 24} textAnchor="middle" className={acc("szerokosc") ? "t-acc t-b" : "t-sm t-mut"}>b {b}</text>
      <defs><marker id={`${idp}-a`} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L8 4 L0 8 Z" style={{ fill: acc("kierunek") ? "var(--accent)" : "var(--muted)" }} /></marker></defs>
    </svg>
  );
}

export default function DekoderOprawki({ kod }: { kod: string }) {
  const d = dekodujOprawke(kod);
  const [sel, setSel] = useState(0);
  const idp = useId().replace(/:/g, "");
  if (d.blad || !d.znaki.length) return <div className="note note-warn" role="note">{d.blad}</div>;
  const z = d.znaki[Math.min(sel, d.znaki.length - 1)];
  const p = pozycjaOpr(z.poz);
  const map = Object.fromEntries(d.znaki.map((x) => [x.poz, x.s])) as Record<PozOprId, string | undefined>;
  const odstep = new Set<PozOprId>(["wysokosc", "opcja"]);
  return (
    <figure className="fig dekoder">
      <div className="dek-kod" role="group" aria-label={`Oznaczenie oprawki ${d.kod} — wybierz pole`}>
        {d.znaki.map((x, i) => {
          const q = pozycjaOpr(x.poz);
          return (
            <button key={x.poz} type="button" aria-pressed={i === sel} onClick={() => setSel(i)}
              className={`${odstep.has(x.poz) && x.poz !== "opcja" ? "is-gap" : ""}${x.poz === "producent" ? " is-dash" : ""}`}
              aria-label={`${x.s} — ${q.nr ? `pozycja ${q.nr}` : "znaki producenta"}, ${q.nazwa.toLowerCase()}`}>
              <span className="dek-s">{x.s}</span>
              <span className="dek-nr" aria-hidden>{q.nr || "+"}</span>
            </button>
          );
        })}
      </div>
      <Rysunek z={map} poz={z.poz} idp={idp} />
      <div className="dek-opis" aria-live="polite">
        <p className="dek-poz">{p.nr ? `${p.nr}. ` : ""}{p.nazwa}{p.obowiazkowa ? "" : " — opcjonalnie"}</p>
        <p className="dek-odczyt"><b>{z.s}</b> — {z.odczyt ?? "znak spoza zestawienia; znaczenie podaje katalog producenta"}</p>
        <p className="dek-help">{p.opis}</p>
        <p className="dek-help">Szukaj płytki <b className="font-mono">{d.plytka}</b>. Grubość, otwór, sposób mocowania i dopuszczone wykonania sprawdź w katalogu oprawki.</p>
      </div>
      <figcaption className="cap">Wybierz pole kodu, żeby zobaczyć jego znaczenie; rysunek poglądowy.</figcaption>
    </figure>
  );
}
