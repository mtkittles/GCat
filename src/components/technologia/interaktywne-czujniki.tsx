"use client";

import { useId, useState } from "react";
import { Tarcza } from "@/components/czujnik/Tarcza";
import { Fig, T } from "@/components/fig";
import { doKoncowki, Dzwigniowy, Srednicowka, Zegarowy } from "@/components/fig-czujniki";
import { Odtworz, Przyciski, Przywroc, Suwak, useClock, zPrzykladem } from "@/components/sterowanie";
import { losujOtwor, losujWskazanie, malaWskazowka, naPrzechyle, ocenSrednice, ocenWskazanie, rozklad, srednicaZeWskazania, wskSrednicowki, zKata, type PomylkaCz, type PomylkaSr } from "@/lib/czujniki";
import { Lapka, LapkaObrotu, noweCwicz, pokazane, PoleCwiczenia, type Cwicz } from "./cwiczenie-odczytu";

/*
  Dział Przyrządy pomiarowe (audyt, paczka 5b, 2026-12-26): odczyt czujnika ze znakiem, błąd kąta i pomiar otworu średnicówką.
  Rachunki w lib/czujniki.ts, rysunek przyrządów w fig-czujniki.tsx, tarcza wspólna w czujnik/Tarcza.tsx.
*/
const pl = (v: number, d: number) => v.toFixed(d).replace(".", ",").replace("-", "−");
const zn = (v: number, d: number) => (v > 0 ? "+" : "") + pl(v, d);
const r1 = (v: number) => Math.round(v * 10) / 10;
const lim = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const naDz = (v: number, d: number) => Number((Math.round(v / d) * d).toFixed(3)) + 0;

/* ================= odczyt czujnika zegarowego ================= */
const ZS = 1.75, ZX = 288, ZY = 90, CX = 110, CY = 112, CR = 102;
type ZlaCz = Exclude<PomylkaCz, "ok">;
export const CzujnikOdczyt = zPrzykladem(function CzujnikOdczyt() {
  const id = useId(), [w, setW] = useState(1.23), [cw, setCw] = useState<Cwicz<ZlaCz> | null>(null);
  const v = cw ? cw.v : w, o = rozklad(v), zmien = (x: number) => setW(naDz(lim(x, -0.9, 3), 0.01)), prawo = v >= 0;
  const nowy = (c?: Cwicz<ZlaCz>) => setCw(noweCwicz<ZlaCz>(losujWskazanie(-0.9, 2.9, v), c?.dobrze ?? 0, c ? c.razem + 1 : 0));
  const cyfra = o.dzialki > 50 ? 100 - o.dzialki : o.dzialki, dol = r1(ZY + doKoncowki(1 + v) * ZS);
  const slowa = <>{o.obroty ? <>{o.obroty} {o.obroty === 1 ? "pełny obrót" : "pełne obroty"} i </> : null}{o.dzialki} działek w {prawo ? "prawo" : "lewo"}{o.dzialki > 50 ? <> (cyfra {cyfra} po drugiej stronie, 100 − {cyfra} = {o.dzialki})</> : null}</>;
  return (
    <Fig id="czo" title="Odczyt czujnika zegarowego" h={224}
      legend={["plyta"]}
      caption={<>Działka 0,01 mm, po ustawieniu zera mała wskazówka stała na 1. Obróć dużą wskazówkę.</>}
      notes={<div className="wzor-suwaki fig-ws">
        {!cw ? <>
          <div className="ws-rows"><Suwak id={`${id}v`} n="Przesunięcie trzpienia od zera" min={-0.9} max={3} step={0.01} v={w} set={zmien} txt={`${zn(w, 2)} mm`} /></div>
          <dl className="mht-dl" aria-live="polite">
            <div><dt>Mała wskazówka</dt><dd>od 1 do {pl(malaWskazowka(v, 1), 2)}, trzpień {v === 0 ? "stoi" : prawo ? "się chowa, znak +" : "się wysuwa, znak −"}</dd></div>
            <div><dt>Duża wskazówka</dt><dd>{slowa}</dd></div>
            <div><dt>Odczyt</dt><dd><b>{zn(v, 2)} mm</b></dd></div>
          </dl>
          <div className="ia-akcje"><button type="button" className="ia-play" onClick={() => nowy()}>Ćwicz odczyt</button><Przywroc /></div>
        </> : <PoleCwiczenia id={id} c={cw} set={setCw} znak etykieta="Twój odczyt ze znakiem [mm]" ocen={(t) => ocenWskazanie(t, cw.v)} wynik={zn(cw.v, 2)} nastepny={() => nowy(cw)} koniec={() => setCw(null)}
          opis={<>Trzpień się {prawo ? "schował, znak +" : "wysunął, znak −"}. {slowa}.</>}
          rada={{
            puste: "Wpisz liczbę ze znakiem, np. −0,32.",
            znak: `Wartość dobra, znak nie. Mała wskazówka stoi ${prawo ? "za jedynką" : "przed jedynką"}, więc trzpień się ${prawo ? "schował" : "wysunął"}.`,
            obrot: "Działki dobre, pełne obroty nie. Mała wskazówka ruszała z 1.",
            lustro: "Działki policzone z drugiej strony zera. Kierunek pokazuje mała wskazówka.",
            sasiad: "Pomyłka o jedną działkę.",
            inne: "Najpierw mała wskazówka: kierunek i pełne obroty. Potem działki od zera w tę samą stronę.",
          }} />}
      </div>}>
      {() => (
        <g>
          <Tarcza cx={CX} cy={CY} r={CR} v={v} gesta mala={malaWskazowka(v, 1)} opis={null} />
          <rect x={236} y={dol} width={104} height={r1(222 - dol)} className="p-con plyta" />
          <Zegarowy x={ZX} y={ZY} s={ZS} v={v} />
          {!cw && <LapkaObrotu cx={CX} cy={CY} r={CR} start={v} rusz={(k, v0) => zmien(v0 + k / 360)} />}
        </g>
      )}
    </Fig>
  );
});

/* ================= kąt czujnika a wskazanie ================= */
const LP = 0.2, PXK = 262, PYK = 134;
export const CzujnikKat = zPrzykladem(function CzujnikKat() {
  const id = useId(), [typ, setTyp] = useState("d"), [th, setTh] = useState(30), max = typ === "d" ? 60 : 30;
  const a = (th * Math.PI) / 180, W = LP / Math.cos(a), dz = typ === "d", x = dz ? 34 : 92, y = 152, u = 50;
  const wx = r1(PXK + u * Math.tan(a)), luk = (r: number, od: number, do_: number) => { const p = (d: number) => `${r1(x + r * Math.cos((d * Math.PI) / 180))} ${r1(y - r * Math.sin((d * Math.PI) / 180))}`; return `M${p(od)}A${r} ${r} 0 0 0 ${p(do_)}`; };
  return (
    <Fig id="czk" title="Czujnik pod kątem pokazuje za dużo" h={174}
      legend={[["acc", "przesunięcie powierzchni L"], ["s2", "wskazanie W"], "plyta"]}
      caption={<>Przesunięcie 0,200 mm przyjęte do rachunku, trójkąt po prawej powiększony. {dz ? "Kąt liczy się między końcówką a powierzchnią." : "Kąt liczy się między trzpieniem a prostopadłą do powierzchni."}</>}
      notes={<div className="wzor-suwaki fig-ws">
        <Przyciski radio label="Czujnik" v={typ} set={(t) => { setTyp(t); if (t === "z") setTh(Math.min(th, 30)); }} items={[["d", "dźwigniowy"], ["z", "zegarowy"]]} />
        <div className="ws-rows"><Suwak id={`${id}t`} n="Kąt" sym="θ" min={0} max={max} step={1} v={th} set={setTh} txt={`${th}°`} /></div>
        <dl className="mht-dl" aria-live="polite">
          <div><dt>Czujnik pokaże</dt><dd>{pl(W, 3)} mm</dd></div>
          <div><dt>Mnożnik cos θ</dt><dd>{pl(Math.cos(a), 2)}</dd></div>
          <div><dt>Wynik po poprawce</dt><dd><b>{pl(zKata(W, th), 3)} mm</b></dd></div>
        </dl>
        <div className="ia-akcje"><Przywroc /></div>
      </div>}>
      {(c) => (
        <g>
          <rect x={6} y={y} width={232} height={18} className="p-con plyta" />
          {dz ? <Dzwigniowy x={x} y={y} s={2.6} th={th} /> : <g transform={`rotate(${th} ${x} ${y})`}><Zegarowy x={x} y={r1(y - doKoncowki(1) * 1.15)} s={1.15} v={0} /></g>}
          {dz ? <path d={luk(34, 0, th)} className="p-dim" /> : <><line x1={x} x2={x} y1={y} y2={18} className="p-cons" /><path d={luk(36, 90 - th, 90)} className="p-dim" /></>}
          {th > 4 && <T x={dz ? r1(x + 40 * Math.cos(a / 2)) : x - 13} y={dz ? r1(y - 40 * Math.sin(a / 2) + 1) : y - 32} cls="t-sm t-b">θ</T>}
          <line x1={PXK - 10} x2={352} y1={PYK} y2={PYK} className="p-ext" /><line x1={PXK - 10} x2={352} y1={PYK - u} y2={PYK - u} className="p-ext" />
          <line x1={PXK} x2={PXK} y1={PYK} y2={PYK - u} className="p-acc thick" markerEnd={c.a("acc")} />
          <line x1={PXK} x2={wx} y1={PYK} y2={PYK - u} className="p-s2 thick" markerEnd={c.a("s2")} />
          <T x={PXK - 6} y={PYK - 20} anchor="end" cls="t-sm t-b">L</T><T x={r1((PXK + wx) / 2 + 8)} y={PYK - 14} cls="t-sm t-b">W</T>
          <T x={PXK - 10} y={PYK - u - 10} cls="t-sm">W = L / cos θ</T>
          <LapkaObrotu cx={x} cy={y} r={dz ? 96 : 128} start={th} rusz={(k, v0) => setTh(Math.round(lim(v0 + (dz ? -k : k), 0, max)))} />
        </g>
      )}
    </Fig>
  );
});

/* ================= średnicówka: kołysanie, punkt zwrotny i wymiar otworu ================= */
const KS = 2.5, KX = 77, KY = 152, PRZES = 3, RX = 254, RY = 110, RR = 100, N = 26, H7 = [26, 26.021];
type ZlaSr = Exclude<PomylkaSr, "ok">;
interface CwSr { D: number; nastawa: number; c: Cwicz<ZlaSr> }
export const SrednicowkaPomiar = zPrzykladem(function SrednicowkaPomiar() {
  const id = useId(), [gdzie, setGdzie] = useState("t"), [fi, setFi] = useState(3), [Dw, setDw] = useState(26.012), [cw, setCw] = useState<CwSr | null>(null);
  const [ref, t, play, setPlay] = useClock(), [t0, setT0] = useState(0);
  const f = play ? Math.round(50 * 5 * Math.sin(((t - t0) / 4) * 2 * Math.PI + Math.asin(lim(fi / 5, -1, 1)))) / 50 : fi;
  const nastawa = cw ? cw.nastawa : 26.001, D = cw ? cw.D : Dw, pier = gdzie === "p", tu = pier ? nastawa : D, w = wskSrednicowki(tu, nastawa, f), zwrot = Math.abs(f) < 0.13;
  const jawne = !cw || pokazane(cw.c), wynik = srednicaZeWskazania(nastawa, wskSrednicowki(D, nastawa));
  const zmien = (x: number) => { setPlay(false); setFi(Math.round(lim(x, -5, 5) * 10) / 10 + 0); };
  const nowy = (c?: Cwicz<ZlaSr>) => { const o = losujOtwor(N); setCw({ ...o, c: noweCwicz<ZlaSr>(o.D, c?.dobrze ?? 0, c ? c.razem + 1 : 0) }); setGdzie("t"); setPlay(false); setFi(4); };
  const Rz = pier ? 27 : 19, wys = pier ? 9 : 20, R = N / 2, stan = D < H7[0] ? "za mały o " + pl(H7[0] - D, 3) + " mm" : D > H7[1] ? "za duży o " + pl(D - H7[1], 3) + " mm" : "w granicach H7";
  const bok = (z: 1 | -1, h: string) => <rect x={r1(z > 0 ? KX + R * KS : KX - Rz * KS)} y={KY - wys * KS} width={r1((Rz - R) * KS)} height={2 * wys * KS} fill={h} className="p-con" />;
  return (
    <Fig id="srk" title="Kołysanie średnicówki" h={218}
      legend={["stock"]}
      caption={<>Przechył na rysunku powiększony {PRZES} razy, działka czujnika 0,001 mm. Przeciągnij rurę średnicówki.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <Przyciski radio label="Średnicówka w" v={gdzie} set={setGdzie} items={[["p", `pierścieniu ${pl(nastawa, 3)}`], ["t", "tulei ⌀26 H7"]]} />
        <div className="ws-rows">
          <Suwak id={`${id}f`} n="Przechył" sym="φ" min={-5} max={5} step={0.1} v={Math.round(f * 10) / 10 + 0} set={zmien} txt={`${pl(f, 1)}°`} />
          {!cw && !pier && <Suwak id={`${id}d`} n="Średnica tulei" sym="D" min={25.99} max={26.035} step={0.001} v={Dw} set={setDw} txt={`${pl(Dw, 3)} mm`} />}
        </div>
        {!cw ? <>
          <dl className="mht-dl" aria-live={play ? "off" : "polite"}>
            <div><dt>Wskazanie</dt><dd>{zn(w, 3)} mm{zwrot ? ", punkt zwrotny" : ""}</dd></div>
            <div><dt>Wskazanie w punkcie zwrotnym</dt><dd>{zn(wskSrednicowki(tu, nastawa), 3)} mm</dd></div>
            {!pier && <div><dt>Średnica</dt><dd><b>{pl(nastawa, 3)} − ({zn(wskSrednicowki(D, nastawa), 3)}) = {pl(wynik, 3)} mm</b>, {stan}</dd></div>}
          </dl>
          <div className="ia-akcje"><Odtworz play={play} set={(v) => { if (v) setT0(t); else setFi(Math.round(f * 10) / 10 + 0); setPlay(v); }} /><button type="button" className="ia-play" onClick={() => nowy()}>Ćwicz pomiar</button><Przywroc /></div>
        </> : <PoleCwiczenia id={id} c={cw.c} set={(c) => { setCw({ ...cw, c }); if (pokazane(c)) { setGdzie("t"); setFi(0); } }} etykieta="Średnica tulei [mm]" dalej="Następna tuleja" licznik="Dobre pomiary" ocen={(x) => ocenSrednice(x, cw.D, cw.nastawa)} wynik={pl(cw.D, 3)} nastepny={() => nowy(cw.c)} koniec={() => setCw(null)}
          opis={<>{pl(nastawa, 3)} − ({zn(wskSrednicowki(D, nastawa), 3)}) = {pl(wynik, 3)} mm, otwór {stan}.</>}
          rada={{
            puste: "Wpisz średnicę w milimetrach, np. 26,008.",
            znak: "Znak odwrotnie. Wskazówka w prawo oznacza otwór mniejszy od pierścienia, więc wskazanie się odejmuje.",
            odchylka: "To samo wskazanie. Odejmij je od wymiaru pierścienia.",
            inne: "Kołysz, aż wskazówka zawróci. Odczytaj skrajne położenie z prawej i odejmij je od wymiaru pierścienia.",
          }} />}
      </div>}>
      {(c) => (
        <g ref={ref}>
          <defs><clipPath id={`${id}k`}><rect x={4} y={4} width={146} height={210} /></clipPath></defs>
          <g clipPath={`url(#${id}k)`}>
            {bok(-1, c.hatch)}{bok(1, c.hatch)}
            <path d={`M${KX - R * KS} ${KY - wys * KS}H${KX + R * KS}M${KX - R * KS} ${KY + wys * KS}H${KX + R * KS}`} className="p-ext" />
            <line x1={KX} x2={KX} y1={8} y2={210} className="axis-c" />
            <g transform={`rotate(${r1(f * PRZES)} ${KX} ${KY})`}><Srednicowka x={KX} y={KY} s={KS} Dm={naPrzechyle(N, f * PRZES)} rura={78} /></g>
          </g>
          <Tarcza cx={RX} cy={RY} r={RR} v={w} um gesta opis={null} />
          {jawne && zwrot && <T x={RX} y={RY + 40} anchor="middle" cls="t-sm t-b">punkt zwrotny</T>}
          <Lapka x={6} y={6} w={142} h={150} start={f} rusz={(dx, _dy, v0) => zmien(v0 + dx / 7)} />
        </g>
      )}
    </Fig>
  );
});
