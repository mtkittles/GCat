"use client";

import { useId, useState } from "react";
import { Fig, T } from "@/components/fig";
import { Odtworz, Przyciski, Przywroc, Suwak, useClock, zPrzykladem } from "@/components/sterowanie";
import { granice, IT, liczbaZ, losujZadanie286, ocenGranice, ocenWalek, odchylki, paraZ, pasowanie, powloka, PRZEDZIALY, rozbij, zapis, type Pomylka286, type Zadanie286 } from "@/lib/pasowania";
import { Lapka } from "./cwiczenie-odczytu";

/*
  Artykuł Tolerancje i pasowania ISO 286 (audyt, paczka 6b, 2026-12-27): para otwór i wałek z wymiarami do ustawienia,
  wygięty wałek przy pomiarze dwupunktowym i ze znakiem Ⓔ, ćwiczenie z tablicą. Rachunki: lib/pasowania.ts.
*/
const pl = (v: number, d = 3) => v.toFixed(d).replace(".", ",").replace("-", "−");
const zn = (v: number, d = 0) => (v > 0 ? "+" : "") + pl(v, d);
const r1 = (v: number) => Math.round(v * 10) / 10;
const lim = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

/* ================= para otwór i wałek ================= */
const D = 40, KP = 2.3, Y0 = 122, PARY = ["H7/g6", "H7/k6", "H7/p6"] as const;
const KS = 0.42, SX = 282, SZER = 64; // przekrój po prawej: odchyłki powiększone tak samo dla otworu i wałka
export const PasowaniePara = zPrzykladem(function PasowaniePara() {
  const id = useId(), [t, setT] = useState<string>("H7/g6"), [o, setO] = useState(12), [w, setW] = useState(-17);
  const [ref, czas, play, setPlay] = useClock(), [t0, setT0] = useState(0), [stoi, setStoi] = useState(1);
  const [so, sw] = paraZ(t)!, p = pasowanie(D, so, sw), S = o - w, luz = S > 0;
  const post = play ? Math.min(1, ((czas - t0) / 2.4) % 1.5) : stoi, wjazd = post * post * (3 - 2 * post);
  const wybierz = (k: string) => { const [, b] = paraZ(k)!, x = odchylki(D, b); setT(k); setW(Math.round((x.g + x.d) / 2)); setPlay(false); setStoi(1); };
  const los = (g: number, d: number) => d + Math.round(Math.random() * (g - d));
  const Y = (v: number) => r1(Y0 - v * KP), ro = r1((SZER + o * KS) / 2), rw = r1((SZER + w * KS) / 2), yb = r1(24 + 88 * wjazd), gl = 112, dno = 196;
  const slup = (x: number, g: number, d: number, v: number, cls: string, set: (v: number) => void, kr: string) => <g>
    <rect x={x} y={Y(g)} width={44} height={r1((g - d) * KP)} className={cls} />
    <line x1={x - 4} x2={x + 48} y1={Y(v)} y2={Y(v)} className={`${kr} thick`} /><circle cx={x + 22} cy={Y(v)} r={5} className={`${kr} zn-kol`} />
    <Lapka pion x={x - 6} y={r1(Y(g) - 14)} w={56} h={r1((g - d) * KP + 28)} start={v} rusz={(_, dy, v0) => { setPlay(false); set(Math.round(lim(v0 - dy / KP, d, g))); }} />
  </g>;
  return (
    <Fig id="pas-para" title="Otwór i wałek ⌀40 w pasowaniu" h={214}
      legend={[["s2", "otwór"], ["s3", "wałek"], ["dim", "luz"], ["acc", "wcisk"]]}
      caption={<>Słupki to przedziały tolerancji, odchyłki w µm od 40 mm. W przekroju odchyłki są powiększone około {Math.round((KS * 1000 * D) / SZER / 10) * 10} razy bardziej niż średnica.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <Przyciski radio label="Pasowanie" v={t} set={wybierz} items={PARY.map((x) => [x, x] as const)} />
        <div className="ws-rows">
          <Suwak id={`${id}o`} n="Zmierzony otwór" min={p.otw.d} max={p.otw.g} step={1} v={o} set={(v) => { setPlay(false); setO(v); }} txt={`${pl(D + o / 1000)} mm`} />
          <Suwak id={`${id}w`} n="Zmierzony wałek" min={p.wal.d} max={p.wal.g} step={1} v={w} set={(v) => { setPlay(false); setW(v); }} txt={`${pl(D + w / 1000)} mm`} />
        </div>
        <dl className="mht-dl" aria-live="polite">
          <div><dt>Ta para</dt><dd><b>{S === 0 ? "wymiary równe, bez luzu i wcisku" : `${luz ? "luz" : "wcisk"} ${pl(Math.abs(S) / 1000)} mm`}</b></dd></div>
          <div><dt>Wszystkie pary</dt><dd>{p.rodzaj === "luźne" ? `luz od ${pl(p.Lmin / 1000)} do ${pl(p.Lmax / 1000)} mm` : p.rodzaj === "ciasne" ? `wcisk od ${pl(-p.Lmax / 1000)} do ${pl(-p.Lmin / 1000)} mm` : `od luzu ${pl(p.Lmax / 1000)} do wcisku ${pl(-p.Lmin / 1000)} mm`}, pasowanie {p.rodzaj}</dd></div>
        </dl>
        <div className="ia-akcje"><Odtworz play={play} set={(v) => { if (v) setT0(czas); else setStoi(1); setPlay(v); }} />
          <button type="button" className="ia-play" onClick={() => { setPlay(false); setStoi(1); setO(los(p.otw.g, p.otw.d)); setW(los(p.wal.g, p.wal.d)); }}>Losuj parę</button><Przywroc /></div>
      </div>}>
      {(c) => (
        <g ref={ref}>
          <line x1={34} x2={196} y1={Y0} y2={Y0} className="p-ext" /><T x={30} y={Y0 + 4} anchor="end" cls="t-sm t-mono">0</T>
          {[40, 20, -20].map((v) => <g key={v}><line x1={34} x2={40} y1={Y(v)} y2={Y(v)} className="p-ext" /><T x={30} y={r1(Y(v) + 4)} anchor="end" cls="t-sm t-mono">{zn(v)}</T></g>)}
          {slup(54, p.otw.g, p.otw.d, o, "p-fill-s2", setO, "p-s2")}{slup(134, p.wal.g, p.wal.d, w, "p-fill-s3", setW, "p-s3")}
          <T x={76} y={206} anchor="middle" cls="t-b">{zapis(so)}</T><T x={156} y={206} anchor="middle" cls="t-b">{zapis(sw)}</T>
          {Math.abs(S) > 1 && <><line x1={112} x2={112} y1={Y(w)} y2={Y(o)} className={luz ? "p-dim" : "p-acc thick"} /><T x={116} y={r1((Y(w) + Y(o)) / 2 + 4)} cls="t-sm t-mono t-b">{Math.abs(S)}</T></>}
          {/* przekrój: otwór w tulei, wałek wchodzi od góry */}
          <path d={`M${SX - 66} ${gl}H${SX - ro}V${dno}H${SX - 66}Z M${SX + 66} ${gl}H${SX + ro}V${dno}H${SX + 66}Z`} fill={c.hatch} className="p-con" />
          <rect x={r1(SX - rw)} y={r1(yb - 84)} width={2 * rw} height={r1(Math.min(dno, yb + 84) - (yb - 84))} className="p-con walek-kon" />
          {S < 0 && yb + 84 > gl && [-1, 1].map((z) => <rect key={z} x={r1(z < 0 ? SX - rw : SX + ro)} y={gl} width={r1(rw - ro)} height={r1(Math.min(dno, yb + 84) - gl)} className="p-fill-acc pas-wcisk" />)}
          <line x1={SX} x2={SX} y1={8} y2={204} className="axis-c" />
          {S < 0 && post < 1 && <line x1={SX + rw + 14} x2={SX + rw + 14} y1={r1(yb - 60)} y2={r1(yb - 24)} className="p-acc thick" markerEnd={c.a("acc")} />}
        </g>
      )}
    </Fig>
  );
});

/* ================= dwa punkty a powłoka ================= */
const H6 = granice(20, odchylki(20, rozbij("h6")!)), DX = 40, DL = 280, DY = 96, DP = 30, DK = 1.05; // px na µm
export const DwaPunkty = zPrzykladem(function DwaPunkty() {
  const id = useId(), [d, setD] = useState(19.995), [f, setF] = useState(0.03), [m, setM] = useState(70), [e, setE] = useState("bez");
  const [ref, czas, play, setPlay] = useClock(), [t0, setT0] = useState({ t: 0, m: 0 });
  const mm = play ? Math.round(140 - 140 * Math.cos(((czas - t0.t) / 5) * 2 * Math.PI + Math.acos(1 - t0.m / 140))) : m;
  const oc = ocenWalek(d, f, H6), W = powloka(d, f), zE = e === "e", ok = zE ? oc.zE : oc.bezE;
  const rs = DP + ((d - 20) * 1000 * DK) / 2, B = f * 1000 * DK, os = (x: number) => DY + B / 2 - B * (1 - (2 * x / DL - 1) ** 2), nach = (x: number) => (4 * B * (2 * x / DL - 1)) / DL;
  const krz = (zz: number) => Array.from({ length: 41 }, (_, i) => { const x = (DL * i) / 40, k = Math.atan(nach(x)); return `${r1(DX + x - Math.sin(k) * zz * rs)} ${r1(os(x) + Math.cos(k) * zz * rs)}`; }); // odsunięcie prostopadle do osi: średnica taka sama w każdym przekroju
  const wal = `M${krz(-1).join("L")}L${krz(1).reverse().join("L")}Z`;
  const kat = Math.atan(nach(mm)), px = DX + mm, py = os(mm), nx = -Math.sin(kat), ny = Math.cos(kat), pkt = (r: number) => [r1(px + nx * r), r1(py + ny * r)] as const;
  const [ax, ay] = pkt(-rs), [bx, by] = pkt(rs), [cx, cy] = pkt(-rs - 22), [ex, ey] = pkt(rs + 22);
  return (
    <Fig id="pas-e" title="Wałek ⌀20 h6: pomiar w dwóch punktach i znak Ⓔ" h={186}
      legend={["walek", ["s2", "walec idealny ⌀20,000"], ["acc", "wystaje poza walec"]]}
      caption={<>Wygięcie i odchyłki powiększone względem średnicy. Wymiary i wygięcie przyjęte do przykładu, granice h6 z tablic: 19,987–20,000 mm.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <Przyciski radio label="Zapis na rysunku" v={e} set={setE} items={[["bez", "⌀20 h6"], ["e", "⌀20 h6 Ⓔ"]]} />
        <div className="ws-rows">
          <Suwak id={`${id}m`} n="Miejsce pomiaru" min={0} max={DL} step={5} v={mm} set={(v) => { setPlay(false); setM(v); }} txt={`${Math.round((mm / DL) * 100)}% długości`} />
          <Suwak id={`${id}f`} n="Wygięcie osi" min={0} max={0.04} step={0.001} v={f} set={setF} txt={`${pl(f)} mm`} />
          <Suwak id={`${id}d`} n="Średnica przekroju" min={19.98} max={20.005} step={0.001} v={d} set={setD} txt={`${pl(d)} mm`} />
        </div>
        <dl className="mht-dl" aria-live={play ? "off" : "polite"}>
          <div><dt>Mikrometr</dt><dd>{pl(d)} mm w każdym miejscu, {oc.dwaPunkty ? "w granicach h6" : <b>poza granicami h6</b>}</dd></div>
          <div><dt>Najmniejszy walec</dt><dd>⌀{pl(W)} mm, {oc.powloka ? "mieści się w ⌀20,000" : <>o {pl(W - 20)} mm za duży na otwór ⌀20,000</>}</dd></div>
          <div><dt>Zapis {zE ? "z Ⓔ" : "bez Ⓔ"}</dt><dd><b>{ok ? "część zgodna" : "część niezgodna"}</b>{ok && !oc.powloka ? ", choć w idealny otwór ⌀20,000 nie wejdzie" : ""}</dd></div>
        </dl>
        <div className="ia-akcje"><Odtworz play={play} set={(v) => { if (v) setT0({ t: czas, m }); else setM(mm); setPlay(v); }} /><Przywroc /></div>
      </div>}>
      {(c) => (
        <g ref={ref}>
          <clipPath id={`${id}poza`}><rect x={0} y={0} width={360} height={DY - DP} /><rect x={0} y={DY + DP} width={360} height={90} /></clipPath>
          <path d={wal} className="p-con walek-kon" />
          <path d={wal} className="p-fill-acc pas-poza" clipPath={`url(#${id}poza)`} />
          <path d={`M${krz(0).join("L")}`} className="axis-c" fill="none" />
          <path d={`M${DX - 14} ${DY - DP}H${DX + DL + 14}M${DX - 14} ${DY + DP}H${DX + DL + 14}`} className={zE ? "p-s2 thick" : "p-s2 pas-kr"} />
          <line x1={cx} y1={cy} x2={ax} y2={ay} className="p-con" markerEnd={c.a("con")} /><line x1={ex} y1={ey} x2={bx} y2={by} className="p-con" markerEnd={c.a("con")} />
          <T x={lim(px, 60, 300)} y={16} anchor="middle" cls="t-b t-mono">{pl(d)}</T>
          <Lapka x={r1(px - 26)} y={24} w={52} h={150} start={mm} rusz={(dx, _, v0) => { setPlay(false); setM(Math.round(lim(v0 + dx, 0, DL) / 5) * 5); }} />
          <T x={DX - 14} y={180} cls="t-sm">oś wygięta o {pl(f)} mm</T>
        </g>
      )}
    </Fig>
  );
});

/* ================= ćwiczenie z tablicą ================= */
const WIERSZE = [2, 3, 4, 5, 6]; // przedziały 6–10 … 50–80
const KOL = { otwor: { kl: [7, 8], lit: ["F", "G", "H"], naz: "EI" }, walek: { kl: [6, 7], lit: ["f", "g", "h", "k", "n", "p"], naz: "" } } as const;
interface CwG { z: Zadanie286; g: string; d: string; ocena: Pomylka286 | "ok" | null; pokaz: boolean; dobrze: number; razem: number }
const nowe = (z: Zadanie286, dobrze = 0, razem = 0): CwG => ({ z, g: "", d: "", ocena: null, pokaz: false, dobrze, razem });
const RADA: Record<Pomylka286, string> = {
  puste: "Wpisz oba wymiary w milimetrach, np. 25,021 i 25,000.",
  zamiana: "Liczby dobre, pola zamienione. Górny jest większy.",
  strona: "Tolerancja odłożona w złą stronę od odchyłki podstawowej.",
  znak: "Odchyłki dobre, znaki odwrotnie. Sprawdź, po której stronie wymiaru nominalnego leży ta litera.",
  przecinek: "Pomyłka o jedno miejsce po przecinku: 1 µm to 0,001 mm.",
  przedzial: "Odczyt z niewłaściwego wiersza. Wymiar graniczny, np. 50, należy do niższego przedziału.",
  gorny: "Dolny dobry. Policz jeszcze raz górny.", dolny: "Górny dobry. Policz jeszcze raz dolny.",
  inne: "Znajdź wiersz wymiaru, odczytaj odchyłkę z kolumny litery, a potem dodaj albo odejmij tolerancję z kolumny IT.",
};
export const OdchylkiCwiczenie = zPrzykladem(function OdchylkiCwiczenie() {
  const id = useId(), [c, setC] = useState<CwG>(() => nowe({ D: 25, s: rozbij("g6")! }));
  const { D: Dn, s } = c.z, o = odchylki(Dn, s), g = granice(Dn, o), po = c.ocena === "ok" || c.pokaz, co = s.co === "otwor" ? "otwór" : "wałek", k = KOL[s.co];
  const wg = liczbaZ(c.g), wd = liczbaZ(c.d), um = (v: number | null) => (v === null ? null : lim((v - Dn) * 1000, -100, 100)), ug = um(wg), ud = um(wd);
  const X = (v: number) => r1(180 + v * 1.55), i = PRZEDZIALY.findIndex((x) => Dn <= x), wpis = (x: Partial<CwG>) => setC({ ...c, ...x, ocena: null });
  const dalej = () => setC(nowe(losujZadanie286(c.z), c.dobrze, c.razem + 1));
  const sprawdz = () => { const w = ocenGranice(c.g, c.d, c.z); setC({ ...c, ocena: w, dobrze: c.dobrze + (w === "ok" ? 1 : 0) }); };
  const podst = (l: string, x: number) => { const q = odchylki(x, { co: s.co, lit: l, kl: s.co === "otwor" ? 7 : 6 }); return q.podst === "g" ? q.g : q.d; };
  return (
    <Fig id="pas-cw" title="Ćwiczenie: z tablicy do wymiarów granicznych" h={108}
      legend={[["acc", "przedział według Twoich liczb"], ["s2", "przedział z normy"]]}
      caption={<>Oś w mikrometrach od wymiaru nominalnego. Tablica pod rysunkiem to wycinek z ISO 286.</>}
      notes={<form className="wzor-suwaki fig-ws" onSubmit={(e) => { e.preventDefault(); if (po) dalej(); else sprawdz(); }}>
        <table className="pas-tab"><caption>Tolerancje i odchyłki podstawowe {s.co === "otwor" ? "otworów (dolna, EI)" : "wałków"}, µm</caption>
          <thead><tr><th scope="col">mm</th>{k.kl.map((x) => <th key={x} scope="col">IT{x}</th>)}{k.lit.map((l) => <th key={l} scope="col">{l}{s.co === "walek" && <small>{"fgh".includes(l) ? "es" : "ei"}</small>}</th>)}</tr></thead>
          <tbody>{WIERSZE.map((n) => <tr key={n} className={po && n === i ? "is-on" : undefined}><th scope="row">{PRZEDZIALY[n - 1]}–{PRZEDZIALY[n]}</th>
            {k.kl.map((x) => <td key={x} className={po && n === i && x === s.kl ? "is-on" : undefined}>{IT[x][n]}</td>)}
            {k.lit.map((l) => <td key={l} className={po && n === i && l === s.lit ? "is-on" : undefined}>{zn(podst(l, PRZEDZIALY[n]))}</td>)}</tr>)}</tbody></table>
        <div className="pas-pola">
          <div className="rz-pole"><label htmlFor={`${id}g`}>Górny wymiar [mm]</label><input id={`${id}g`} inputMode="decimal" autoComplete="off" value={c.g} readOnly={po} aria-invalid={!po && c.ocena !== null} aria-describedby={`${id}w`} onChange={(e) => wpis({ g: e.target.value })} /></div>
          <div className="rz-pole"><label htmlFor={`${id}d`}>Dolny wymiar [mm]</label><input id={`${id}d`} inputMode="decimal" autoComplete="off" value={c.d} readOnly={po} aria-invalid={!po && c.ocena !== null} aria-describedby={`${id}w`} onChange={(e) => wpis({ d: e.target.value })} /></div>
        </div>
        <p id={`${id}w`} className="mz-wyj" aria-live="polite">{po ? <><b>{c.ocena === "ok" ? "Dobrze. " : `Wynik: ${pl(g.max)} i ${pl(g.min)} mm. `}</b>
          {o.podst === "g" ? <>Górna odchyłka {zn(o.g)}, dolna {pl(o.g, 0)} − {o.T} = {zn(o.d)} µm.</> : <>Dolna odchyłka {zn(o.d)}, górna {pl(o.d, 0)} + {o.T} = {zn(o.g)} µm.</>}</> : c.ocena ? <><b>Jeszcze nie. </b>{RADA[c.ocena as Pomylka286]}</> : `Podaj wymiary graniczne: ${co} ⌀${Dn} ${zapis(s)}.`}</p>
        <div className="ia-akcje">{po ? <button key="n" type="submit" className="ia-play">Następny symbol</button> : <><button key="s" type="submit" className="ia-play" disabled={!c.g.trim() || !c.d.trim()}>Sprawdź</button>
          <button key="p" type="button" className="ia-play" onClick={() => setC({ ...c, pokaz: true })}>Pokaż wynik</button></>}</div>
        {c.razem > 0 && <p className="rz-pomoc">Dobre odpowiedzi: {c.dobrze} z {c.razem + (po ? 1 : 0)}</p>}
      </form>}>
      {() => (
        <g>
          <T x={180} y={20} anchor="middle" cls="t-b pas-sym">{co} ⌀{Dn} {zapis(s)}</T>
          <line x1={20} x2={340} y1={84} y2={84} className="ax" /><line x1={180} x2={180} y1={34} y2={90} className="p-ext" />
          {[-80, -40, 0, 40, 80].map((v) => <g key={v}><line x1={X(v)} x2={X(v)} y1={81} y2={87} className="p-ext" /><T x={X(v)} y={102} anchor="middle" cls="t-sm t-mono">{zn(v)}</T></g>)}
          {po && <rect x={X(o.d)} y={38} width={r1(o.T * 1.55)} height={18} className="p-fill-s2" />}
          {ug !== null && ud !== null && ug !== ud && <rect x={X(Math.min(ug, ud))} y={60} width={r1(Math.abs(ug - ud) * 1.55)} height={18} className="p-fill-acc" />}
        </g>
      )}
    </Fig>
  );
});
