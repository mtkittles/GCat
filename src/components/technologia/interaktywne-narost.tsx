"use client";

import { useId, useState } from "react";
import { Fig, T } from "@/components/fig";
import { CYKLI, CZASTKI, drogaCyklu, ETAPY, etap, miSrednie, narostOdPredkosci, profil, przyleganie, sigma, tau, type Tryb, wielkosc } from "@/lib/narost";
import { add, bueGeo, Chip, chipGeo, dp, mul, Noz, nozGeo, type Pt } from "./fig-skrawanie";
import { WearPanel } from "./figs-proces";
import { Odtworz, Przyciski, Przywroc, Suwak, useClock, zPrzykladem } from "@/components/sterowanie";

/* Tarcie i narost (raport 01–09, 07.L05): cykl z profilem, atlas pięciu zjawisk, prędkość, model Zoreva. Rachunki: lib/narost.ts. */
const r1 = (x: number) => Math.round(x * 10) / 10;
const pl = (x: number, d = 0) => x.toFixed(d).replace(".", ",").replace("-", "−");

/** Przekrój z narostem o wielkości `w` (1 = typowa); powierzchnia za ostrzem z funkcji `pow(odległość w px)`. */
function Przekroj({ w, pow, hatch, y = 126 }: { w: number; pow?: (x: number) => number; hatch: string; y?: number }) {
  const g = nozGeo(176, y, 1, -6, 0), bue = bueGeo(g.tip, g.d, g.n, 26 * Math.max(w, 0.001)), jest = w > 0.04, root = jest ? bue.edge : g.tip;
  const ch = chipGeo({ tip: g.tip, d: g.d, n: g.n, h: 12 + (root[1] - g.tip[1]), phi: 22, root: jest ? root : undefined, lc: 40, r0: 40, sweep: 200 });
  const za: Pt[] = []; for (let x = 0; x <= 186; x += 2) za.push([root[0] + x, g.tip[1] + 5.2 * (pow ? pow(x) : w)]);
  return { g, ch, el: <><path d={dp([[-4, ch.S[1]], ch.S, root, ...za, [364, 200], [-4, 200]])} fill={hatch} className="p-con" /><Chip g={ch} /><Noz g={g} groove={false} />{jest && <path d={dp(bue.poly)} className="bue" />}</> };
}

/* ================= cykl narostu i profil ================= */
const OKRES = 6, PX = 150;                       // s animacji na cykl; px powierzchni na cykl
export const BueCycle = zPrzykladem(function BueCycle() {
  const id = useId(), [tryb, setTryb] = useState<Tryb>("niestabilny"), [vc, setVc] = useState(20), [f, setF] = useState("20"), [wolno, setWolno] = useState(false), [duze, setDuze] = useState(false), [c0, setC0] = useState(0.5), [t0, setT0] = useState(0);
  const [ref, t, play, setPlay] = useClock(), c = (c0 + (play ? (t - t0) / (OKRES * (wolno ? 3 : 1)) : 0)) % CYKLI;
  const zatrzymaj = (v = c) => { setC0(v); setPlay(false); }, ustaw = (v: number) => { setC0(v); setT0(t); };
  const e = etap(tryb, c), w = wielkosc(tryb, c), L = drogaCyklu(vc, Number(f)), X = (v: number) => r1(16 + (v / CYKLI) * 328);
  const krok = () => { const u = c % 1, n = ETAPY.find((x) => x.od > u + 1e-6), s = [0.06, 0.2, 0.45, 0.75, 0.905]; const i = n ? ETAPY.indexOf(n) : 0; zatrzymaj((Math.floor(c) + (n ? 0 : 1) + s[i]) % CYKLI); };
  const prof = (tr: Tryb, y: number) => Array.from({ length: 601 }, (_, i) => `${i ? "L" : "M"}${X((i / 600) * CYKLI)} ${r1(y + 9 * profil(tr, (i / 600) * CYKLI))}`).join("");
  const rows: [Tryb, string, number][] = [["brak", "bez narostu", 226], ["stabilny", "narost względnie stabilny", 260], ["niestabilny", "narost niestabilny", 298]];
  return (
    <Fig id="ncy" title="Cykl narostu i ślad na powierzchni" h={352}
      legend={[["bad", "narost"], ["acc", "wiór"], ["cons", "pierwotny zarys powierzchni"], "stock"]}
      caption={<>Schemat, nie pomiar. Wysokość profilu jest powiększona, a cykl ma przyjętą częstotliwość. Z takiego rysunku nie odczytuje się Ra ani Rz.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <p className="ncy-st" aria-live={play ? "off" : "polite"}><b>{tryb === "brak" ? "Bez narostu" : `${e + 1} z 5: ${ETAPY[e].n}`}.</b> {tryb === "stabilny" && e === 3 ? "Narost się utrzymuje. Wymiar zmienia się na początku, a potem prawie wcale." : ETAPY[e].opis}</p>
        <div className="ia-akcje">
          <Odtworz play={play} set={(v) => { if (v) { setT0(t); setPlay(true); } else zatrzymaj(); }} />
          <button type="button" className="ia-play" disabled={tryb === "brak"} onClick={krok}>Krok</button>
          <button type="button" className="ia-play" aria-pressed={wolno} onClick={() => { ustaw(c); setWolno(!wolno); }}>3× wolniej</button>
          <button type="button" className="ia-play" aria-pressed={duze} onClick={() => setDuze(!duze)}>Powiększ krawędź</button>
          <Przywroc />
        </div>
        <Przyciski radio label="Przypadek" v={tryb} set={(v) => setTryb(v as Tryb)} items={[["brak", "bez narostu"], ["stabilny", "stabilny"], ["niestabilny", "niestabilny"]]} />
        <div className="ws-rows"><Suwak id={`${id}-c`} n="Droga skrawania" min={0} max={CYKLI - 0.02} step={0.02} v={c} set={(v) => zatrzymaj(v)} txt={`${pl(c * L, 1)} mm`} /><Suwak id={`${id}-v`} n="Prędkość skrawania" sym="v_c" min={10} max={40} step={5} v={vc} set={setVc} txt={`${vc} m/min`} /></div>
        <Przyciski radio label="Oderwań na sekundę (przyjęte)" v={f} set={setF} items={[["10", "10 na sekundę"], ["20", "20 na sekundę"], ["40", "40 na sekundę"]]} />
        <p className="t83-dna">Przyjęto {f} oderwań na sekundę, więc jeden cykl zajmuje {pl(L, 1)} mm drogi i {pl(1000 / Number(f))} ms. Animacja jest około {pl(OKRES * (wolno ? 3 : 1) * Number(f))} razy wolniejsza.</p>
      </div>}>
      {(k) => {
        const P = Przekroj({ w, hatch: k.hatch, pow: (x) => (c - x / PX < 0 ? 0 : profil(tryb, c - x / PX)) }), tip = P.g.tip, u = c % 1, od = tryb === "niestabilny" && u >= 0.88 ? (u - 0.88) / 0.12 : 0, q = P.ch.mid(30 + od * 90);
        return (
          <g ref={ref}>
            <clipPath id={`${id}-k`}><rect x={0} y={0} width={360} height={184} /></clipPath>
            <g clipPath={`url(#${id}-k)`}><g transform={duze ? `translate(${r1(180 - tip[0] * 2.4)} ${r1(120 - tip[1] * 2.4)}) scale(2.4)` : undefined}>
              {P.el}
              <line x1={tip[0]} y1={tip[1]} x2={364} y2={tip[1]} className="p-cons" />
              {od > 0 && <path d={dp([[-4, 0], [-1, -5], [4, -4], [5, 1], [0, 4]].map((p) => add(add(q.c, mul(q.nn, -4)), p as Pt)))} className="bue" />}
              {tryb === "niestabilny" && CZASTKI.map(([s, h]) => [(c - s) * PX, h]).filter(([x]) => x > 4 && x < 190).map(([x, h]) => <path key={x} d={dp([[tip[0] + x - 4, tip[1] + 1], [tip[0] + x - 1, tip[1] - 5 * h], [tip[0] + x + 3, tip[1] - 4 * h], [tip[0] + x + 5, tip[1] + 1]])} className="bue" />)}
            </g></g>
            {!duze && <><T x={14} y={178} cls="t-sm">przedmiot →</T><T x={70} y={60} cls="t-sm">wiór</T><T x={286} y={60} cls="t-sm">ostrze</T></>}
            <line x1={0} x2={360} y1={186} y2={186} className="ax" />
            <line x1={X(c)} x2={X(c)} y1={200} y2={318} className="p-acc" />
            {rows.map(([tr, n, y]) => <g key={tr} opacity={tr === tryb ? 1 : 0.55}><T x={16} y={y - 12} cls={tr === tryb ? "t-sm t-b" : "t-sm"}>{n}</T><line x1={16} x2={344} y1={y} y2={y} className="p-cons" /><path d={prof(tr, y)} className="p-con" strokeWidth={tr === tryb ? 2.4 : 1.2} fill="none" /></g>)}
            <circle cx={X(c)} cy={r1(rows.find(([tr]) => tr === tryb)![2] + 9 * profil(tryb, c))} r={4} className="p-fill-acc" />
            <line x1={16} x2={350} y1={318} y2={318} className="ax" markerEnd={k.a("dim")} />
            {[0, 1, 2, 3, 4, 5].map((v) => <T key={v} x={X(v)} y={331} anchor={v === 5 ? "end" : "middle"} cls="t-tick">{pl(v * L, L < 10 ? 1 : 0)}</T>)}<T x={350} y={344} anchor="end" cls="t-ax">droga skrawania, mm</T>
          </g>
        );
      }}
    </Fig>
  );
});

/* ================= atlas pięciu zjawisk ================= */
/* Cztery osobne opisy: cecha rozpoznawcza (co się stało z materiałem), wygląd (wskazówka, nie warunek), możliwe przyczyny, działania (Łukasz, 19.12.2026). */
const ZJ: { k: string; n: string; kind: number; gdzie: string; cecha: string; jak: string; przy: string; co: string }[] = [
  { k: "bue", n: "narost (BUE)", kind: 3, gdzie: "Na natarciu przy samej krawędzi, może wystawać przed nią.", cecha: "Dodatkowy materiał obrabiany na ostrzu.", jak: "Może wyglądać jak nieregularna, lśniąca bryłka. Połysk nie jest regułą.", przy: "Za mała prędkość, materiał skłonny do adhezji, mało ostra krawędź.", co: "Obejrzyj i sfotografuj stan zastany. Potem oczyść ostrze i sprawdź, czy pod narostem nie ma ubytku." },
  { k: "bul", n: "warstwa (BUL)", kind: 9, gdzie: "Na natarciu, dalej od krawędzi, na śladzie wióra.", cecha: "Dodatkowy materiał obrabiany, ale w cienkiej warstwie.", jak: "Może wyglądać jak płaska plama. Bywa podobna do startej powłoki.", przy: "Przywieranie materiału na drodze wióra.", co: "Jeśli nie wiadomo, skąd pochodzi materiał, potrzebna jest analiza składu." },
  { k: "wyk", n: "wykruszenie", kind: 7, gdzie: "Na linii krawędzi.", cecha: "Ubytek materiału ostrza.", jak: "Może wyglądać jak ostre szczerby. Brzegi mogą też być wygładzone dalszym skrawaniem.", przy: "Drgania, uderzenia, za kruchy gatunek, za słaba geometria albo oderwany narost.", co: "Wymień krawędź. Sprawdź zamocowanie, wysięg i dobór gatunku." },
  { k: "kra", n: "krater", kind: 2, gdzie: "Na natarciu, za krawędzią.", cecha: "Ubytek materiału ostrza.", jak: "Zwykle zagłębienie w miejscu styku z wiórem. Na zdjęciu bywa podobne do przywartej warstwy.", przy: "Wysoka temperatura styku i reakcja materiału z ostrzem.", co: "Zmierz głębokość. Rozważ mniejszą prędkość albo gatunek z powłoką." },
  { k: "odk", n: "odkształcenie plastyczne", kind: 5, gdzie: "Na narożu i krawędzi.", cecha: "Zmiana kształtu ostrza. Materiału nie przybyło i nie musiało ubyć.", jak: "Naroże może być opuszczone albo wybrzuszone.", przy: "Za wysoka temperatura i obciążenie dla danego gatunku.", co: "Porównaj zarys z nową płytką. Rozważ mniejszą prędkość i posuw albo twardszy gatunek." },
];
export function AdhesionAtlas() {
  const [a, setA] = useState("bue"), [b, setB] = useState("bul"), z = [ZJ.find((x) => x.k === a)!, ZJ.find((x) => x.k === b)!];
  return (
    <Fig id="nat" title="Przybyło materiału czy ubyło ostrza?" h={186}
      legend={[["bad", "materiał przywarty"], ["acc", "ubytek albo odkształcenie"]]}
      caption={<>Schematy bez skali, widok naroża od strony natarcia (góra) i przyłożenia (boki). Wygląd jest wskazówką i nie rozstrzyga, co było przyczyną.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <Przyciski radio label="Lewa strona" v={a} set={setA} items={ZJ.map((x) => [x.k, x.n])} />
        <Przyciski radio label="Prawa strona" v={b} set={setB} items={ZJ.map((x) => [x.k, x.n])} />
        <div className="nat-op" aria-live="polite">{z.map((x, i) => <dl key={i} className="mht-dl"><div><dt>{i ? "Prawa" : "Lewa"}</dt><dd><b>{x.n}</b></dd></div><div><dt>Gdzie</dt><dd>{x.gdzie}</dd></div><div><dt>Cecha</dt><dd><b>{x.cecha}</b></dd></div><div><dt>Wygląd</dt><dd>{x.jak}</dd></div><div><dt>Możliwe przyczyny</dt><dd>{x.przy}</dd></div><div><dt>Co zrobić</dt><dd>{x.co}</dd></div></dl>)}</div>
      </div>}>
      {() => <g>{z.map((x, i) => <g key={i}><g transform={`translate(${i ? 269 : 91} 104) scale(1.42) translate(-87 -60)`}><WearPanel px={0} py={0} label="" kind={x.kind} /></g><T x={i ? 269 : 91} y={176} anchor="middle" cls="t-sm t-b">{x.n}</T></g>)}</g>}
    </Fig>
  );
}

/* ================= prędkość ================= */
export const BueSpeed = zPrzykladem(function BueSpeed() {
  const id = useId(), [v, setV] = useState(26), w = narostOdPredkosci(v / 100), X = (u: number) => r1(30 + u * 3.1), Y = (s: number) => r1(318 - s * 84);
  return (
    <Fig id="npr" title="Narost a prędkość skrawania" h={346}
      legend={[["bad", "narost"], ["acc", "wiór"], "stock"]}
      caption={<>Wykres jakościowy: ten sam materiał, posuw, głębokość, ostrze i sposób chłodzenia, zmienia się tylko prędkość. Osie celowo nie mają liczb, bo położenie szczytu zależy od warunków.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <div className="ws-rows"><Suwak id={`${id}-v`} n="Prędkość skrawania" sym="v_c" min={2} max={100} step={1} v={v} set={setV} txt={v < 14 ? "bardzo mała" : v < 45 ? "mała" : v < 70 ? "średnia" : "duża"} /></div>
        <div className="ia-akcje"><Przywroc /></div>
        <p className="t83-dna" aria-live="polite">{v < 14 ? "Bardzo mała prędkość: narost jest mały albo go nie ma." : w > 0.6 ? "Zakres sprzyjający narostowi. Materiał przywiera i zdąży się nawarstwić." : v < 45 ? "Narost maleje." : "Przy większej prędkości strefa styku jest cieplejsza, a narost zanika. Rośnie za to zużycie związane z temperaturą."}</p>
      </div>}>
      {(k) => { const P = Przekroj({ w, hatch: k.hatch }); return <g>
        <clipPath id={`${id}-k`}><rect x={0} y={0} width={360} height={184} /></clipPath><g clipPath={`url(#${id}-k)`}>{P.el}<line x1={P.g.tip[0]} y1={P.g.tip[1]} x2={364} y2={P.g.tip[1]} className="p-cons" /></g>
        <line x1={30} x2={350} y1={318} y2={318} className="ax" markerEnd={k.a("dim")} /><line x1={30} x2={30} y1={318} y2={212} className="ax" markerEnd={k.a("dim")} /><T x={38} y={214} cls="t-ax">wielkość narostu</T><T x={350} y={336} anchor="end" cls="t-ax">prędkość skrawania</T>
        <path d={Array.from({ length: 101 }, (_, i) => `${i ? "L" : "M"}${X(i)} ${Y(narostOdPredkosci(i / 100))}`).join("")} className="p-con thick" fill="none" />
        <line x1={X(v)} x2={X(v)} y1={318} y2={Y(w)} className="p-cons" /><circle cx={X(v)} cy={Y(w)} r={5} className="p-fill-acc" />
      </g>; }}
    </Fig>
  );
});

/* ================= model Zoreva ================= */
export const ZorevModel = zPrzykladem(function ZorevModel() {
  const id = useId(), [mi, setMi] = useState(0.6), [s0, setS0] = useState(4), x = przyleganie(s0, mi), X = (u: number) => r1(40 + u * 296), Y = (s: number) => r1(186 - s * 23);
  const kr = (fn: (u: number) => number) => Array.from({ length: 121 }, (_, i) => `${i ? "L" : "M"}${X(i / 120)} ${Y(fn(i / 120))}`).join("");
  return (
    <Fig id="nzo" title="Naprężenia na natarciu: model Zoreva" h={224}
      legend={[["s2", "naprężenie normalne σ"], ["acc", "naprężenie styczne τ"], ["cons", "μ · σ bez ograniczenia"]]}
      caption={<>Wartości względne: 1 to wytrzymałość na ścinanie materiału w strefie styku. Przyjęto spadek naprężenia normalnego z kwadratem odległości.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <div className="ws-rows"><Suwak id={`${id}-m`} n="Współczynnik tarcia" sym="μ" min={0.2} max={1} step={0.05} v={mi} set={setMi} txt={pl(mi, 2)} /><Suwak id={`${id}-s`} n="Nacisk przy ostrzu" sym="σ_0" min={1} max={6} step={0.5} v={s0} set={setS0} txt={pl(s0, 1)} /></div>
        <div className="ia-akcje"><Przywroc /></div>
        <div className="ws-wynik" aria-live="polite"><span>przyleganie: <b>{pl(100 * x)}%</b> styku</span><span>średni współczynnik: <b>{pl(miSrednie(s0, mi), 2)}</b></span></div>
        <p className="t83-dna">{x > 0 ? `W strefie przylegania tarcie nie rośnie już z naciskiem. Średni współczynnik wychodzi mniejszy niż μ = ${pl(mi, 2)}.` : "Nacisk jest za mały, żeby powstała strefa przylegania. Wystarcza model Coulomba."}</p>
      </div>}>
      {(c) => <g>
        {x > 0 && <rect x={40} y={44} width={r1(X(x) - 40)} height={142} className="nzo-s" />}
        {x > 0.16 && <T x={r1((40 + X(x)) / 2)} y={204} anchor="middle" cls="t-sm">przyleganie</T>}<T x={r1((X(x) + 336) / 2)} y={204} anchor="middle" cls="t-sm">poślizg</T>
        <line x1={40} x2={350} y1={186} y2={186} className="ax" markerEnd={c.a("dim")} /><line x1={40} x2={40} y1={186} y2={40} className="ax" markerEnd={c.a("dim")} />
        <T x={34} y={Y(1) + 4} anchor="end" cls="t-tick">1</T><T x={34} y={190} anchor="end" cls="t-tick">0</T><T x={350} y={219} anchor="end" cls="t-ax">odległość od krawędzi</T>
        <path d={kr((u) => sigma(u, s0))} className="p-s2 thick" fill="none" /><path d={kr((u) => mi * sigma(u, s0))} className="p-cons" fill="none" /><path d={kr((u) => tau(u, s0, mi))} className="p-acc thick" fill="none" />
      </g>}
    </Fig>
  );
});
