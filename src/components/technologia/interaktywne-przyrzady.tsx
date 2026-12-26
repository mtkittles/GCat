"use client";

import { useId, useRef, useState, type PointerEvent as RPE, type ReactNode } from "react";
import { Fig, T } from "@/components/fig";
import { LupaMik, Mikrometr, SkalaMik, SkalaSuw, Suwmiarka } from "@/components/fig-przyrzady";
import { Przyciski, Przywroc, Suwak, zPrzykladem } from "@/components/sterowanie";
import { BLAD_SUW, bladAbbego, doDzialki, kreskaNoniusza, losujOdczyt, MIKROMETR, NONIUSZ, ocenOdczyt, odczytMik, odczytSuw, srednicaSzczekami, SUWMIARKA, type DzialkaM, type DzialkaS, type Pomylka } from "@/lib/przyrzady";

/*
  Dział Przyrządy pomiarowe (audyt, paczka 5a, 2026-12-26): odczyt suwmiarki i mikrometru z ćwiczeniem,
  błąd Abbego i pomiar małego otworu suwmiarką. Rachunki w lib/przyrzady.ts, rysunek przyrządów w fig-przyrzady.tsx.
*/
const pl = (v: number, d: number) => v.toFixed(d).replace(".", ",").replace("-", "−");
const r1 = (v: number) => Math.round(v * 10) / 10;
const lim = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

/** Położenie wskaźnika w jednostkach rysunku. */
function wRys(e: RPE<Element>): [number, number] {
  const svg = (e.target as SVGElement).ownerSVGElement!, p = svg.createSVGPoint();
  p.x = e.clientX; p.y = e.clientY;
  const q = p.matrixTransform(svg.getScreenCTM()!.inverse());
  return [q.x, q.y];
}
/** Pole do przeciągania: `rusz` dostaje przesunięcie od chwycenia i wartość z chwili chwycenia. */
function Lapka({ x, y, w, h, start, rusz, pion }: { x: number; y: number; w: number; h: number; start: number; rusz: (dx: number, dy: number, v0: number) => void; pion?: boolean }) {
  const d = useRef<[number, number, number] | null>(null);
  return <rect x={x} y={y} width={w} height={h} className={pion ? "prz-lapka is-pion" : "prz-lapka"}
    onPointerDown={(e) => { (e.target as Element).setPointerCapture(e.pointerId); d.current = [...wRys(e), start]; }}
    onPointerMove={(e) => { if (!d.current) return; const [px, py] = wRys(e); rusz(px - d.current[0], py - d.current[1], d.current[2]); }}
    onPointerUp={() => { d.current = null; }} onPointerCancel={() => { d.current = null; }} />;
}

/* ── ćwiczenie odczytu wspólne dla obu przyrządów ── */
interface Cwicz { v: number; txt: string; ocena: Pomylka | null; pokaz: boolean; dobrze: number; razem: number }
const NOWE = (v: number, dobrze = 0, razem = 0): Cwicz => ({ v, txt: "", ocena: null, pokaz: false, dobrze, razem });

function PoleCwiczenia({ id, c, set, d, miejsca, nastepny, koniec, opis, rada }: { id: string; c: Cwicz; set: (c: Cwicz) => void; d: number; miejsca: number; nastepny: () => void; koniec: () => void; opis: ReactNode; rada: Record<Exclude<Pomylka, "ok">, string> }) {
  const po = c.ocena === "ok" || c.pokaz;
  const sprawdz = () => { const o = ocenOdczyt(c.txt, c.v, d); set({ ...c, ocena: o, ...(o === "ok" ? { dobrze: c.dobrze + 1 } : {}) }); };
  return (
    <form className="prz-cw" onSubmit={(e) => { e.preventDefault(); if (po) nastepny(); else sprawdz(); }}>
      <div className="ws-row rz-pole"><label htmlFor={`${id}o`}>Twój odczyt [mm]</label>
        <input id={`${id}o`} inputMode="decimal" autoComplete="off" value={c.txt} readOnly={po} aria-invalid={!po && c.ocena !== null} aria-describedby={`${id}w`} onChange={(e) => set({ ...c, txt: e.target.value, ocena: null })} /></div>
      <p id={`${id}w`} className="mz-wyj" aria-live="polite">{po ? <><b>{c.ocena === "ok" ? "Dobrze. " : `Odczyt: ${pl(c.v, miejsca)} mm. `}</b>{opis}</> : c.ocena ? <><b>Jeszcze nie. </b>{rada[c.ocena as Exclude<Pomylka, "ok">]}</> : ""}</p>
      <div className="ia-akcje">
        {po ? <button key="n" type="submit" className="ia-play">Następny odczyt</button> : <><button key="s" type="submit" className="ia-play" disabled={!c.txt.trim()}>Sprawdź</button>
          <button key="p" type="button" className="ia-play" onClick={() => set({ ...c, pokaz: true })}>Pokaż wynik</button></>}
        <button key="k" type="button" className="ia-play" onClick={koniec}>Zakończ ćwiczenie</button>
      </div>
      {c.razem > 0 && <p className="rz-pomoc">Dobre odczyty: {c.dobrze} z {c.razem + (po ? 1 : 0)}</p>}
    </form>
  );
}

/* ================= suwmiarka: odczyt ================= */
const SS = 1.18, SX = 23.4, SY = 34, SU = 6.2, LU = 56, PX = 12, PW = 336;
export const SuwmiarkaOdczyt = zPrzykladem(function SuwmiarkaOdczyt() {
  const id = useId();
  const [dt, setDt] = useState("0.05"), dz = Number(dt) as DzialkaS, N = NONIUSZ[dz];
  const [w, setW] = useState(23.45), [lupa, setLupa] = useState<number | null>(null), [cw, setCw] = useState<Cwicz | null>(null);
  const v = cw ? cw.v : w, o = odczytSuw(v, dz), jawne = !cw || cw.ocena === "ok" || cw.pokaz;
  const kr = lupa ?? (cw ? 0 : o.kreska), srodek = kreskaNoniusza(v, dz, kr), od = v - 2.5, lw = PW / LU, m = 2;
  const zmien = (x: number) => { setW(doDzialki(lim(x, 0, 60), dz)); setLupa(null); };
  const nowy = (c?: Cwicz) => { setCw(NOWE(losujOdczyt(5, 58, dz, v), c?.dobrze ?? 0, c ? c.razem + 1 : 0)); setLupa(0); };
  const lx = PX + (srodek - lw / 2 - od) * SU, okno = lim(lx, PX, PX + PW - lw * SU);
  return (
    <Fig id="psu" title="Odczyt suwmiarki" h={292}
      legend={["plyta", ...(jawne ? [["acc", "zgodna kreska"] as [string, string]] : [])]}
      caption={<>U góry suwmiarka 0–150 mm w skali, w środku podziałka z noniuszem, na dole lupa. Przeciągnij suwak albo ramkę lupy.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <Przyciski radio label="Noniusz" v={dt} set={(x) => { setDt(x); const d = Number(x) as DzialkaS; setW(d === 0.02 ? 23.46 : 23.45); setLupa(null); if (cw) { setCw(NOWE(losujOdczyt(5, 58, d, v))); setLupa(0); } }} items={[["0.05", "0,05 mm"], ["0.02", "0,02 mm"]]} />
        <div className="ws-rows">
          {!cw && <Suwak id={`${id}v`} n="Rozwarcie szczęk" min={0} max={60} step={dz} v={w} set={zmien} txt={`${pl(w, m)} mm`} />}
          <Suwak id={`${id}l`} n="Lupa nad kreską noniusza" min={0} max={N.n} step={1} v={kr} set={setLupa} txt={`${kr}`} />
        </div>
        {!cw ? <>
          <dl className="mht-dl" aria-live="polite">
            <div><dt>Na lewo od zera noniusza</dt><dd>{o.mm} mm</dd></div>
            <div><dt>Zgodna kreska noniusza</dt><dd>{o.kreska} × {pl(dz, 2)} = {pl(o.ulamek, 2)} mm</dd></div>
            <div><dt>Odczyt</dt><dd><b>{pl(o.suma, 2)} mm</b></dd></div>
          </dl>
          <div className="ia-akcje"><button type="button" className="ia-play" onClick={() => nowy()}>Ćwicz odczyt</button><Przywroc /></div>
        </> : <PoleCwiczenia id={id} c={cw} set={(c) => { setCw(c); if (c.pokaz || c.ocena === "ok") setLupa(o.kreska); }} d={dz} miejsca={2} nastepny={() => nowy(cw)} koniec={() => { setCw(null); setLupa(null); }}
          opis={<>{o.mm} mm na lewo od zera i kreska {o.kreska}, czyli {o.kreska} × {pl(dz, 2)} = {pl(o.ulamek, 2)} mm.</>}
          rada={{
            puste: `Wpisz liczbę w milimetrach, np. ${dz === 0.02 ? "23,46" : "23,45"}.`,
            sasiad: "Pomyłka o jedną działkę. Przy właściwej kresce sąsiednie uciekają po równo w obie strony.",
            milimetr: "Ułamek się zgadza, milimetry nie. Liczy się ostatnia kreska na lewo od zera noniusza.",
            polowka: "Różnica 0,5 mm. Policz jeszcze raz kreski noniusza od cyfry do zgodnej kreski.",
            inne: "Najpierw pełne milimetry na lewo od zera noniusza, potem zgodna kreska pod lupą.",
          }} />}
      </div>}>
      {() => (
        <g>
          <path d={`M${r1(SX + (v + 7) * SS)} ${r1(SY + 26 * SS)}L${PX} 118M${r1(SX + (v + 62) * SS)} ${r1(SY + 26 * SS)}L${PX + PW} 118`} className="prz-lacznik" />
          <rect x={SX} y={r1(SY + 29 * SS)} width={r1(v * SS)} height={r1(20 * SS)} className="p-con plyta" />
          <Suwmiarka x={SX} y={SY} s={SS} v={v} dz={dz} />
          <SkalaSuw id={`${id}s`} x={PX} y={118} w={PW} hg={32} hd={30} s={SU} od={od} v={v} dz={dz} zgodna={jawne ? o.kreska : null} />
          <path d={`M${r1(okno)} 180L${PX} 204M${r1(okno + lw * SU)} 180L${PX + PW} 204`} className="prz-lacznik" />
          <rect x={r1(okno)} y={117} width={r1(lw * SU)} height={64} rx={3} className="prz-celownik" />
          <SkalaSuw id={`${id}p`} lupa x={PX} y={204} w={PW} hg={42} hd={42} s={LU} od={srodek - lw / 2} v={v} dz={dz} zgodna={jawne ? o.kreska : null} />
          <Lapka x={PX} y={116} w={PW} h={66} start={srodek} rusz={(dx, _dy, s0) => setLupa(lim(Math.round((s0 + dx / SU - v) / (N.dl / N.n)), 0, N.n))} />
          {!cw && <Lapka x={r1(SX + (v - 9) * SS)} y={4} w={r1(78 * SS)} h={100} start={v} rusz={(dx, _dy, s0) => zmien(s0 + dx / SS)} />}
        </g>
      )}
    </Fig>
  );
});

/* ================= mikrometr: odczyt ================= */
const MS = 2.3, MX = 38.5, MY = 40, MU = 8, DZ_PX = 7.8 * 8 * Math.sin((7.2 * Math.PI) / 180);
export const MikrometrOdczyt = zPrzykladem(function MikrometrOdczyt() {
  const id = useId();
  const [dt, setDt] = useState("0.01"), dz = Number(dt) as DzialkaM, non = dz === 0.001, mj = non ? 3 : 2;
  const [w, setW] = useState(12.87), [cw, setCw] = useState<Cwicz | null>(null);
  const v = cw ? cw.v : w, o = odczytMik(v, dz), jawne = !cw || cw.ocena === "ok" || cw.pokaz;
  const zmien = (x: number) => setW(doDzialki(lim(x, 0, MIKROMETR.zakres), dz));
  const nowy = (c?: Cwicz, d: DzialkaM = dz) => setCw(NOWE(losujOdczyt(1, 24, d, v), c?.dobrze ?? 0, c ? c.razem + 1 : 0));
  const xe = non ? 140 : 214, pw = non ? 200 : PW, skladniki = <>{o.mm} mm{o.pol ? " i połówka 0,5 mm" : ""}, bęben {o.beben} × 0,01{non ? `, noniusz ${o.tys} × 0,001` : ""}</>;
  return (
    <Fig id="pmi" title="Odczyt mikrometru" h={non ? 326 : 310}
      legend={["plyta", ...(jawne ? [["acc", non ? "zgodna kreska noniusza" : "kreska bębna"] as [string, string]] : [])]}
      caption={<>U góry mikrometr 0–25 mm w skali, niżej tuleja i bęben{non ? " oraz noniusz tulei rozwinięty na płasko" : ""}. Przeciągnij bęben w górę albo w dół.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <Przyciski radio label="Działka" v={dt} set={(x) => { setDt(x); const d = Number(x) as DzialkaM; setW(d === 0.001 ? 12.873 : 12.87); if (cw) nowy(undefined, d); }} items={[["0.01", "0,01 mm"], ["0.001", "noniusz 0,001 mm"]]} />
        {!cw ? <>
          <div className="ws-rows"><Suwak id={`${id}v`} n="Rozwarcie" min={0} max={25} step={dz} v={w} set={zmien} txt={`${pl(w, mj)} mm`} /></div>
          <dl className="mht-dl" aria-live="polite">
            <div><dt>Tuleja, pełne milimetry</dt><dd>{o.mm} mm</dd></div>
            <div><dt>Tuleja, kreska połówki</dt><dd>{o.pol ? "widać, + 0,5 mm" : "nie widać"}</dd></div>
            <div><dt>Bęben</dt><dd>{o.beben} × 0,01 = {pl(o.beben / 100, 2)} mm</dd></div>
            {non && <div><dt>Noniusz tulei</dt><dd>{o.tys} × 0,001 = {pl(o.tys / 1000, 3)} mm</dd></div>}
            <div><dt>Odczyt</dt><dd><b>{pl(o.suma, mj)} mm</b></dd></div>
          </dl>
          <div className="ia-akcje"><button type="button" className="ia-play" onClick={() => nowy()}>Ćwicz odczyt</button><Przywroc /></div>
        </> : <PoleCwiczenia id={id} c={cw} set={setCw} d={dz} miejsca={mj} nastepny={() => nowy(cw)} koniec={() => setCw(null)}
          opis={<>{skladniki}.</>}
          rada={{
            puste: `Wpisz liczbę w milimetrach, np. ${non ? "12,873" : "12,87"}.`,
            sasiad: non ? "Pomyłka o jedną działkę noniusza. Porównaj kreski sąsiednie, mają uciekać po równo." : "Pomyłka o jedną działkę bębna. Czytasz kreskę na linii wskaźnikowej.",
            milimetr: "Bęben odczytany dobrze, milimetry nie. Policz kreski tulei od ostatniej cyfry.",
            polowka: "Różnica równo 0,5 mm. Sprawdź, czy przed bębnem widać kreskę połówki.",
            inne: "Dodaj po kolei: milimetry z tulei, połówkę, jeśli ją widać, i setne z bębna.",
          }} />}
      </div>}>
      {() => (
        <g>
          <circle cx={r1(MX + (v / 2) * MS)} cy={MY} r={r1((v / 2) * MS)} className="p-con plyta" />
          <Mikrometr x={MX} y={MY} s={MS} v={v} />
          <SkalaMik id={`${id}s`} x={PX} w={pw} xe={xe} y={222} s={MU} v={v} dz={dz} wyroznij={jawne} zgodna={non && jawne ? o.tys : null} />
          {non && <><LupaMik id={`${id}l`} x={222} w={126} xe={288} y={296} u={17} v={v} zgodna={jawne ? o.tys : null} /><T x={285} y={122} anchor="middle" cls="t-sm">noniusz z bliska</T></>}
          {!cw && <><Lapka pion x={xe} y={142} w={PX + pw - xe} h={160} start={v} rusz={(_dx, dy, s0) => zmien(s0 + (dy / DZ_PX) * 0.01)} />
            <Lapka x={r1(MX + (47 + v) * MS)} y={14} w={r1(64 * MS)} h={52} start={v} rusz={(dx, _dy, s0) => zmien(s0 + dx / MS)} /></>}
        </g>
      )}
    </Fig>
  );
});

/* ================= błąd Abbego w suwmiarce ================= */
const AS = 2.5, AX = 46, AY = 64, AV = 34, POW = 130;
export const SuwmiarkaAbbe = zPrzykladem(function SuwmiarkaAbbe() {
  const id = useId(), [S, setS] = useState(34), [p, setP] = useState(0.03);
  const f = bladAbbego(S, p, 50), kat = (p / 50) * POW, H = SUWMIARKA.prowadnica;
  // suwak przechylony: szczęka dotyka przedmiotu w odległości S, a podziałka stoi bliżej zera (przesada POW razy)
  const q = (S + H / 2 - 33 * Math.sin(kat)) / Math.cos(kat), vr = AV - 33 + 33 * Math.cos(kat) - q * Math.sin(kat), yp = AY + (H + S) * AS;
  return (
    <Fig id="pab" title="Im dalej od prowadnicy, tym większy błąd" h={226}
      legend={["plyta", ["s2", "odległość S"]]}
      caption={<>Przechył suwaka powiększony {POW} razy. Rozstaw prowadzenia 50 mm i przechył przyjęte do rachunku.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <div className="ws-rows">
          <Suwak id={`${id}s`} n="Odległość od prowadnicy" sym="S" min={12} max={38} step={1} v={S} set={setS} txt={`${S} mm`} />
          <Suwak id={`${id}p`} n="Przechył suwaka na 50 mm" min={0} max={0.05} step={0.01} v={p} set={setP} txt={`${pl(p, 2)} mm`} />
        </div>
        <dl className="mht-dl" aria-live="polite">
          <div><dt>Wynik zaniżony o</dt><dd><b>{pl(f, 3)} mm</b></dd></div>
          <div><dt>Błąd graniczny suwmiarki</dt><dd>±{pl(BLAD_SUW[0.02].E, 2)} mm (działka 0,02)</dd></div>
        </dl>
        <div className="ia-akcje"><Przywroc /></div>
      </div>}>
      {(c) => (
        <g>
          <defs><clipPath id={`${id}k`}><rect x={4} y={4} width={352} height={218} /></clipPath></defs>
          <g clipPath={`url(#${id}k)`}>
            <rect x={AX} y={r1(yp - 10)} width={AV * AS} height={20} className="p-con plyta" />
            <Suwmiarka x={AX} y={AY} s={AS} v={vr} kreski={1} przechyl={(-kat * 180) / Math.PI} />
          </g>
          <line x1={22} x2={22} y1={AY + H * AS} y2={r1(yp)} className="p-s2" markerStart={c.a("s2")} markerEnd={c.a("s2")} />
          <line x1={14} x2={AX} y1={r1(yp)} y2={r1(yp)} className="p-cons" />
          <T x={26} y={r1(AY + H * AS + (S * AS) / 2 + 4)} cls="t-sm t-b">S</T>
          <T x={r1(AX + (AV * AS) / 2)} y={r1(yp + 4)} anchor="middle" cls="t-sm">przedmiot</T>
          <T x={352} y={216} anchor="end" cls="t-sm">przeciągnij przedmiot</T>
          <Lapka pion x={AX - 34} y={AY + H * AS} w={AV * AS + 60} h={S * AS + 26} start={S} rusz={(_dx, dy, s0) => setS(lim(Math.round(s0 + dy / AS), 12, 38))} />
        </g>
      )}
    </Fig>
  );
});

/* ================= mały otwór suwmiarką ================= */
export const MalyOtwor = zPrzykladem(function MalyOtwor() {
  const id = useId(), [D, setD] = useState(5), [h, setH] = useState(0.5);
  const d = srednicaSzczekami(D, h), R = 84, u = (2 * R) / D, cx = 180, cy = 104, hh = (h / 2) * u, dd = (d / 2) * u;
  return (
    <Fig id="pmo" title="Mały otwór: suwmiarka mierzy cięciwę" h={224}
      legend={[["noz", "szczęki wewnętrzne"], "plyta", ["acc", "wymiar na suwmiarce"], "dim"]}
      caption={<>Widok wzdłuż osi otworu, średnica zawsze tej samej wielkości na rysunku. Grubość szczęk przyjęta do rachunku.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <div className="ws-rows">
          <Suwak id={`${id}d`} n="Średnica otworu" sym="D" min={3} max={20} step={0.5} v={D} set={setD} txt={`${pl(D, 1)} mm`} />
          <Suwak id={`${id}h`} n="Grubość szczęk ze szczeliną" sym="H" min={0.3} max={0.7} step={0.1} v={h} set={setH} txt={`${pl(h, 1)} mm`} />
        </div>
        <dl className="mht-dl" aria-live="polite">
          <div><dt>Suwmiarka pokaże</dt><dd>{pl(d, 3)} mm</dd></div>
          <div><dt>Wynik zaniżony o</dt><dd><b>{pl(D - d, 3)} mm</b></dd></div>
        </dl>
        <div className="ia-akcje"><Przywroc /></div>
      </div>}>
      {(c) => (
        <g>
          <path fillRule="evenodd" d={`M60 8H300V197H60ZM${cx - R} ${cy}a${R} ${R} 0 1 0 ${2 * R} 0a${R} ${R} 0 1 0 ${-2 * R} 0Z`} className="p-con plyta" />
          <rect x={r1(cx - dd)} y={r1(cy - hh)} width={r1(dd + R * 0.42)} height={r1(hh * 0.92)} className="noz-pl" />
          <rect x={r1(cx - R * 0.42)} y={r1(cy + hh * 0.08)} width={r1(dd + R * 0.42)} height={r1(hh * 0.92)} className="noz-pl" />
          <line x1={r1(cx - dd)} x2={r1(cx + dd)} y1={r1(cy - hh - 14)} y2={r1(cy - hh - 14)} className="p-acc" markerStart={c.a("acc")} markerEnd={c.a("acc")} />
          <line x1={r1(cx - dd)} x2={r1(cx - dd)} y1={r1(cy - hh)} y2={r1(cy - hh - 18)} className="p-ext" /><line x1={r1(cx + dd)} x2={r1(cx + dd)} y1={r1(cy + hh)} y2={r1(cy - hh - 18)} className="p-ext" />
          <T x={cx} y={r1(cy - hh - 20)} anchor="middle" cls="t-sm t-mono t-b">{pl(d, 3)}</T>
          <line x1={cx - R} x2={cx + R} y1={212} y2={212} className="p-dim" markerStart={c.a("dim")} markerEnd={c.a("dim")} />
          <line x1={cx - R} x2={cx - R} y1={cy} y2={216} className="p-ext" /><line x1={cx + R} x2={cx + R} y1={cy} y2={216} className="p-ext" />
          <T x={cx + R + 8} y={216} cls="t-sm t-mono">D = {pl(D, 1)}</T>
          <T x={308} y={r1(cy + 4)} cls="t-sm t-mono">H = {pl(h, 1)}</T>
        </g>
      )}
    </Fig>
  );
});
