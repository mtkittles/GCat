"use client";

import Link from "next/link";
import { useId, useRef, useState } from "react";
import { Dim, Fig, Step, T, type Ctx } from "@/components/fig";
import { StronaTloczka } from "@/components/fig-czujniki";
import { Plytka, RozwiertakPion, WytaczadloPion, WiertloPion } from "@/components/fig-narzedzia";
import { stozek } from "@/lib/otwory";
import { czasPosuwu, etapyG76, granicaH7, naddatek, naddatekHartner, nastawa, ruchyWytaczania, sprawdzian, warstwa, warstwaZakres, wzgledemGranic } from "@/lib/rozwiercanie";
import { useMedia } from "@/lib/ui/prefs";
import { Odtworz, Przyciski, Przywroc, Suwak, useClock, zPrzykladem } from "@/components/sterowanie";
import { chwyt } from "@/lib/ui/chwyt";

/* Rozwiertak i wytaczadło (raport 01–09, E7c: karty 04.13–04.14). Rachunki: lib/rozwiercanie.ts. Proporcje poglądowe, warstwy przesadzone. */
const r1 = (x: number) => Math.round(x * 10) / 10;
const pl = (x: number, d = 2) => x.toFixed(d).replace(".", ",").replace("-", "−");
const P = (p: [number, number][], z = true) => p.map(([x, y], i) => `${i ? "L" : "M"}${r1(x)} ${r1(y)}`).join("") + (z ? "Z" : "");
const kolo = (cx: number, cy: number, r: number) => `M${r1(cx - r)} ${r1(cy)}a${r1(r)} ${r1(r)} 0 1 0 ${r1(2 * r)} 0a${r1(r)} ${r1(r)} 0 1 0 ${r1(-2 * r)} 0Z`;

/* ================= naddatek i przesunięta oś: rozwiertak (04.13) i wytaczadło (04.14) ================= */
export const WarstwaNaddatku = zPrzykladem(function WarstwaNaddatku({ wariant }: { wariant: "rozwiertak" | "wytaczadlo" }) {
  const roz = wariant === "rozwiertak", D = roz ? 10 : 30, id = useId().replace(/:/g, "");
  const [dTxt, setDTxt] = useState("9.80"), [eR, setER] = useState(0), [eW, setEW] = useState("0");
  const dRoz = Number(dTxt.replace(",", ".")), dOk = Number.isFinite(dRoz) && dRoz >= 9.6 && dRoz < 10;
  const d = roz ? (dOk ? dRoz : 9.8) : 29.6, e = roz ? eR : Number(eW);
  const { a, a2 } = naddatek(D, d), w = warstwaZakres(D, d, e), k = roz ? 200 : 150;
  const [ref, t, play, setPlay] = useClock();
  const cx = 128, cy = 116, R = 88, r = R - a2 * k, ex = e * k, fi = (t * 0.9) % (2 * Math.PI);
  const pod = warstwa(D, d, e, fi), tip: [number, number] = [cx + R * Math.cos(fi), cy - R * Math.sin(fi)];
  const hart = roz ? naddatekHartner(D) : null;
  return (
    <Fig id={`wn${wariant}`} title={roz ? "Naddatek przy otworze wstępnym przesuniętym względem osi" : "Czy wytaczanie skoryguje położenie otworu?"} h={236}
      legend={[["allow", "warstwa do zebrania"], ["bad", "brak materiału"], ["acc", "ostrze"], "stock"]}
      caption={roz
        ? <>Okrąg D leży na osi z programu. Warstwa przesadzona {k} razy. Rozwiertak prowadzi się w otworze wstępnym, więc nie zakładaj, że przesunie oś.</>
        : <>Okrąg ⌀30 leży na osi z programu, okrąg ⌀29,6 — na osi otworu wstępnego. Warstwa przesadzona {k} razy, przekrój dwóch idealnych równoległych walców.</>}
      notes={<div className="wzor-suwaki fig-ws">
        {roz ? <>
          <div className="ws-row rz-pole"><label htmlFor={`${id}d`}>Zmierzona średnica przed obróbką [mm]</label>
            <input id={`${id}d`} inputMode="decimal" value={dTxt} onChange={(ev) => setDTxt(ev.target.value)} aria-invalid={!dOk} aria-describedby={`${id}dp`} />
            <span id={`${id}dp`} className="rz-pomoc">{dOk ? "Od 9,6 do 9,99 mm." : "Wpisz liczbę od 9,6 do 9,99 mm; rachunek używa 9,8."}</span></div>
          <Suwak id={`${id}e`} n="Przesunięcie osi otworu" sym="e" min={0} max={0.15} step={0.01} v={eR} set={setER} txt={`${pl(eR)} mm`} />
        </> : <Przyciski label="Oś otworu wstępnego" radio v={eW} set={setEW} items={[["0", "Oś zgodna"], ["0.15", "Przesunięta o 0,15"], ["0.25", "Przesunięta o 0,25"]]} />}
        <dl className="mht-dl" aria-live="polite">
          <div><dt>a (na ⌀)</dt><dd>{pl(a, 3)} mm</dd></div>
          <div><dt>a/2</dt><dd>{pl(a2, 3)} mm na stronę</dd></div>
          {e > 0 && <div><dt>Warstwa</dt><dd>od <b className={w.min < 0 ? "t-bad" : undefined}>{pl(w.min, 3)}</b> do {pl(w.max, 3)} mm</dd></div>}
          <div><dt>Pod ostrzem</dt><dd>{pod > 0 ? `${pl(pod, 3)} mm` : "ostrze nie skrawa"}</dd></div>
          {hart && <div><dt>Hartner</dt><dd>{pl(hart.od, 1)}{hart.od !== hart.dla ? `–${pl(hart.dla, 1)}` : ""} mm na ⌀ do ⌀{hart.do}</dd></div>}
        </dl>
        <p className="t83-dna">{w.min < 0
          ? `Po jednej stronie brakuje ${pl(-w.min, 3)} mm materiału: ${roz ? "rozwiertak nie zbierze tam warstwy, a otwór zostaje przesunięty" : "ostrze nie dotknie tam ścianki i położenia nie poprawi"}.`
          : e > 0 ? `Warstwa jest dodatnia na całym obwodzie, ale nierówna. ${roz ? "Sprawdź położenie otworu przed rozwiercaniem." : "Sprawdź jeszcze minimalną głębokość skrawania płytki w katalogu."}`
          : `Przy wspólnej osi zostaje ${pl(a2, 3)} mm na stronę.`}</p>
        <div className="ia-akcje"><Odtworz play={play} set={setPlay} /><Przywroc /></div>
      </div>}>
      {(c) => <g ref={ref}>
        <defs>
          <mask id={`${id}poza`}><rect width={360} height={236} fill="white" /><circle cx={cx} cy={cy} r={R} fill="black" /></mask>
          <mask id={`${id}war`}><circle cx={cx} cy={cy} r={R} fill="white" /><circle cx={cx + ex} cy={cy} r={r} fill="black" /></mask>
        </defs>
        <path d={`${kolo(cx, cy, R + 22)}${kolo(cx, cy, R)}`} fillRule="evenodd" fill={c.hatch} className="p-con" />
        <rect x={0} y={0} width={360} height={236} className="allow" mask={`url(#${id}war)`} />
        <circle cx={cx + ex} cy={cy} r={r} className="p-fill-bad" mask={`url(#${id}poza)`} />
        <circle cx={cx} cy={cy} r={R} fill="none" className="p-con" />
        <circle cx={cx + ex} cy={cy} r={r} fill="none" className="p-cons" />
        <line x1={cx - R - 30} x2={cx + R + 30} y1={cy} y2={cy} className="axis-c" /><line x1={cx} x2={cx} y1={cy - R - 26} y2={cy + R + 26} className="axis-c" />
        {e > 0 && <><line x1={cx + ex} x2={cx + ex} y1={cy - 16} y2={cy + 16} className="p-cons" /><Dim c={c} x1={cx} y1={cy + 34} x2={cx + ex} y2={cy + 34} label="e" lside={1} /></>}
        <path d={P([tip, [tip[0] - 14 * Math.cos(fi - 0.35), tip[1] + 14 * Math.sin(fi - 0.35)], [tip[0] - 14 * Math.cos(fi + 0.35), tip[1] + 14 * Math.sin(fi + 0.35)]])} className="cutter" />
        <circle cx={tip[0]} cy={tip[1]} r={2.6} className={pod > 0 ? "pt-acc" : "pt"} />
        <T x={352} y={30} anchor="end" cls="t-sm">{roz ? `D = ${pl(D, 0)}: oś z programu` : "⌀30: oś z programu"}</T>
        <T x={352} y={46} anchor="end" cls="t-sm">{roz ? `d = ${pl(d)}: otwór wstępny` : "⌀29,6: otwór wstępny"}</T>
        <T x={352} y={210} anchor="end" cls="t-sm t-dim">warstwa ×{k}</T>
      </g>}
    </Fig>
  );
});

/* ================= 04.13: dwa warunki przejścia przez płytę ================= */
export function PrzejscieRozwiercania() {
  const Y = (z: number) => r1(30 - z * 6.4), wl = 6.4 * 4.9, cxW = 92, cxR = 250;
  const L140 = stozek(9.8, 140), L118 = stozek(9.8, 118), zW = -23, zR = -22;
  return (
    <Fig id="rzp" code="G81 G85" title="Dwa warunki przejścia przez płytę 20 mm" h={232}
      legend={[["acc", "krawędź skrawająca"], ["cons", "koniec pełnej średnicy"], "stock"]}
      caption={<>Wiertło ⌀9,8 do Z−23 i rozwiertak ⌀10 do Z−22. Idealny stożek wiertła: rzeczywisty wierzchołek zależy od szlifu. Długość nakroju podaje rysunek rozwiertaka.</>}>
      {(c) => <g>
        {[[18, cxW - wl - 2], [cxW + wl + 2, cxR - wl - 2], [cxR + wl + 2, 342]].map(([x0, x1]) => <rect key={x0} x={x0} y={Y(0)} width={x1 - x0} height={Y(-20) - Y(0)} fill={c.hatch} className="p-con" />)}
        <T x={18} y={Y(0) - 4} cls="t-sm t-mono">Z0</T><T x={18} y={Y(-20) + 13} cls="t-sm t-mono">Z−20</T>
        <line x1={18} x2={342} y1={Y(-20)} y2={Y(-20)} className="p-con" />
        <T x={180} y={Y(-26.6) + 8} anchor="middle" cls="t-sm t-dim">pod płytą: podkładki, stół — sprawdź miejsce</T>
        {/* wiertło 140° */}
        <WiertloPion x={cxW} yTip={r1(Y(zW))} d={2 * wl} lc={r1(Y(zW)) - 14} ch={10} phi={140} />
        <path d={P([[cxW - wl, Y(zW + L140)], [cxW, Y(zW)], [cxW + wl, Y(zW + L140)]], false)} className="p-acc thick" fill="none" />
        <path d={P([[cxW - wl, Y(zW + L118 - 0.3)], [cxW, Y(zW - 0.3) + 6], [cxW + wl, Y(zW + L118 - 0.3)]], false)} className="p-ext" fill="none" strokeDasharray="3 3" />
        <line x1={cxW - wl - 6} x2={cxW + wl + 44} y1={Y(zW + L140)} y2={Y(zW + L140)} className="p-cons" />
        <T x={cxW + wl + 6} y={Y(zW + L140) + 13} cls="t-sm">pełna ⌀: Z{pl(zW + L140)}</T>
        <T x={cxW} y={Y(zW) + 14} anchor="middle" cls="t-sm t-mono">Z−23</T>
        <Step x={cxW - wl - 12} y={18} n={1} />
        {/* rozwiertak, nakrój 45° */}
        <RozwiertakPion x={cxR} yTip={Y(zR)} d={2 * wl + 2} lc={Y(zR) - 4} nakroj={9} />
        <path d={`M${r1(cxR - wl - 1)} ${r1(Y(zR) - 9)}L${r1(cxR - wl + 8)} ${Y(zR)}M${r1(cxR + wl + 1)} ${r1(Y(zR) - 9)}L${r1(cxR + wl - 8)} ${Y(zR)}`} className="p-acc thick" />
                <T x={cxR + wl + 6} y={Y(zR) + 4} cls="t-sm t-mono">Z−22</T>
        <Step x={cxR + wl + 12} y={18} n={2} />
      </g>}
    </Fig>
  );
}

/* ================= 04.13: G85 a G86, powrót G98 i G99 ================= */
export function CyklRozwiercania() {
  const [kod, setKod] = useState("85"), [pow, setPow] = useState("99"), [t0, setT0] = useState(0), [ref, t, play, setPlay] = useClock();
  const START = 10, R = 2, Z = -22, F = 100, g98 = pow === "98", ruchy = ruchyWytaczania(kod === "85" ? 85 : 86, START, R, Z, g98);
  const czas = czasPosuwu(ruchy, F), Y = (z: number) => r1(22 + (12 - z) * 6), X0 = 186;
  const dl = ruchy.map((m) => (m.typ === "stop" ? 0.8 : m.typ === "szybko" ? Math.abs(m.z1 - m.z0) / 40 : (Math.abs(m.z1 - m.z0) / F) * 15)), suma = dl.reduce((s, x) => s + x, 0);
  let u = play ? ((t - t0) % (suma + 1)) : suma, i = 0;
  while (i < ruchy.length - 1 && u > dl[i]) { u -= dl[i]; i++; }
  const m = ruchy[i], z = m.z0 + (m.z1 - m.z0) * Math.min(1, dl[i] ? u / dl[i] : 1), stoi = !play ? false : m.typ === "stop" || (kod === "86" && i >= 2);
  return (
    <Fig id="rzc" code="G85 G86" title="Wyjście z otworu: G85 i G86, powrót G99 i G98" h={262}
      legend={[["cut", "posuw"], ["rap", "szybko"], ["bad", "ryzyko zarysowania"], "stock"]}
      caption={<>Płyta 20 mm, otwór przelotowy, stała skala w Z. Strzałki rozsunięto dla czytelności, X i Y są stałe. Czas tylko ruchów na posuwie, bez przyspieszeń.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <Przyciski label="Cykl" radio v={kod} set={setKod} items={[["85", "G85"], ["86", "G86"]]} />
        <Przyciski label="Powrót" radio v={pow} set={setPow} items={[["99", "G99 do R2"], ["98", "G98 do Z10"]]} />
        <dl className="mht-dl" aria-live="polite">
          <div><dt>Na posuwie</dt><dd>{ruchy.filter((x) => x.typ === "posuw").map((x) => pl(Math.abs(x.z1 - x.z0), 0)).join(" + ")} mm przy F100</dd></div>
          <div><dt>Czas posuwu</dt><dd><b>{pl(czas, 1)} s</b></dd></div>
          <div><dt>Koniec</dt><dd>Z{pl(ruchy.at(-1)!.z1, 0)}</dd></div>
        </dl>
        <p className="t83-dna">{kod === "85" ? "W tym przykładzie rozwiertak zagłębia się i wycofuje z posuwem roboczym, przy obracającym się wrzecionie." : "G86 zatrzymuje wrzeciono na dnie i wycofuje szybko. To porównanie cykli wytaczania, nie sposób na rozwiertak."}</p>
        <div className="ia-akcje"><Odtworz play={play} set={(v) => { if (v) setT0(t); setPlay(v); }} /></div>
      </div>}>
      {(c) => <g ref={ref}>
        <rect x={20} y={Y(0)} width={56} height={Y(-20) - Y(0)} fill={c.hatch} className="p-con" />
        <rect x={124} y={Y(0)} width={18} height={Y(-20) - Y(0)} fill={c.hatch} className="p-con" />
        <line x1={20} x2={142} y1={Y(-20)} y2={Y(-20)} className="p-con" strokeDasharray="4 3" />
        <RozwiertakPion x={100} yTip={Y(z)} d={40} lc={Y(z) - 6} nakroj={7} />
        <line x1={80} x2={87} y1={Y(z) - 7} y2={Y(z)} className="p-acc thick" /><line x1={120} x2={113} y1={Y(z) - 7} y2={Y(z)} className="p-acc thick" />
        {stoi && <T x={100} y={Y(z) + 16} anchor="middle" cls="t-sm t-acc t-b">stop wrzeciona</T>}
        {([[START, "Z10"], [R, "R2"], [-20, "Z−20"], [Z, "Z−22"]] as const).map(([zz, s]) => <g key={s}><line x1={X0 - 4} x2={346} y1={Y(zz)} y2={Y(zz)} className="p-ext" /><T x={X0 - 8} y={Y(zz) + 4} anchor="end" cls="t-sm t-mono">{s}</T></g>)}
        {ruchy.filter((x) => x.typ !== "stop").map((x, j) => {
          const xx = X0 + 8 + j * 40, aktywny = play && ruchy.indexOf(x) === i;
          return <g key={j}><line x1={xx} x2={xx} y1={Y(x.z0)} y2={Y(x.z1) + (x.z1 > x.z0 ? 5 : -5)} className={`${x.typ === "posuw" ? "p-cut" : "p-rap"}${aktywny ? " thick" : ""}`} markerEnd={c.a(x.typ === "posuw" ? "cut" : "rap")} />
            <T x={xx + 4} y={r1((Y(x.z0) + Y(x.z1)) / 2) + 4} cls="t-sm">{x.typ === "posuw" ? "posuw" : "szybko"}</T></g>;
        })}
        {kod === "86" && <><line x1={121} x2={121} y1={Y(-20)} y2={Y(0)} className="p-bad thick" /><T x={20} y={Y(-25.2)} cls="t-sm t-bad">ryzyko zarysowania ściany</T></>}
      </g>}
    </Fig>
  );
}

/* ================= 04.13: kontrola ⌀10 H7 — średnicówka i sprawdzian ================= */
const ODCZYTY = [10.006, 10.012, 10.018];
export function PomiarH7() {
  const [tryb, setTryb] = useState("s"), [t0, setT0] = useState(0), [ref, t, play, setPlay] = useClock(), g = granicaH7(10);
  const X = (d: number) => r1(40 + (d - 9.995) * 9333), u = play ? ((t - t0) / 5) % 1 : 0.75; // bez ruchu: nieprzechodnia dosunięta do otworu
  return (
    <Fig id="rzh" title="⌀10 H7: odczyty średnicówki i sprawdzian graniczny" h={tryb === "s" ? 150 : 214}
      legend={tryb === "s" ? [["acc", "granice 10,000–10,015"], ["bad", "poza granicą"]] : [["frez", "sprawdzian"], ["bad", "oznaczenie strony nieprzechodniej"], "stock"]}
      caption={tryb === "s"
        ? <>Największy odczyt z kilku przekrojów i dwóch kierunków dla trzech otworów. To odczyt granic, nie pełna ocena zgodności: potrzebna jeszcze niepewność i reguła decyzyjna.</>
        : <>Idealne sprawdziany: przechodni 10,000, nieprzechodni 10,015. Prawdziwe mają własne tolerancje i naddatek na zużycie strony przechodniej. Sprawdzian nie podaje wartości.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <Przyciski label="Metoda" radio v={tryb} set={setTryb} items={[["s", "Średnicówka"], ["g", "Sprawdzian"]]} />
        <ul className="rz-lista" aria-live="polite">
          {ODCZYTY.map((d, i) => {
            const w = wzgledemGranic(d, g), s = sprawdzian(d, g);
            return <li key={d}><b>Otwór {i + 1}:</b> {tryb === "s"
              ? <>{pl(d, 3)} mm — {w.stan === "w" ? "w granicach liczbowych" : <span className="t-bad">ponad górną granicą o {pl(w.um, 0)} µm</span>}</>
              : <>przechodni {s.przechodni ? "wchodzi" : "nie wchodzi"}, nieprzechodni {s.nieprzechodni ? <span className="t-bad">wchodzi — otwór za duży</span> : "nie wchodzi"}</>}</li>;
          })}
        </ul>
        <p className="t83-dna">Nie uśredniaj odczytów, żeby zaliczyć otwór. Walcowość, położenie osi i chropowatość sprawdza się osobno według rysunku.</p>
        {tryb === "g" && <div className="ia-akcje"><Odtworz play={play} set={(v) => { if (v) setT0(t); setPlay(v); }} /></div>}
      </div>}>
      {(c) => <g ref={ref}>
        {tryb === "s" ? <>
          <rect x={X(10)} y={44} width={X(10.015) - X(10)} height={36} className="allow" />
          <line x1={X(9.995)} x2={X(10.025)} y1={80} y2={80} className="ax" />
          {[9.995, 10, 10.005, 10.01, 10.015, 10.02, 10.025].map((d) => <g key={d}><line x1={X(d)} x2={X(d)} y1={80} y2={86} className="ax" /><T x={X(d)} y={100} anchor="middle" cls="t-sm t-mono">{pl(d, 3)}</T></g>)}
          {[10, 10.015].map((d) => <line key={d} x1={X(d)} x2={X(d)} y1={36} y2={86} className="p-acc thick" />)}
          {ODCZYTY.map((d, i) => <g key={d}><path d={P([[X(d), 78], [X(d) - 6, 66], [X(d) + 6, 66]])} className={d > g.max ? "p-fill-bad" : "cutter"} /><T x={X(d)} y={60} anchor="middle" cls={`t-sm t-b${d > g.max ? " t-bad" : ""}`}>{i + 1}</T></g>)}
          <T x={X(10.0075)} y={28} anchor="middle" cls="t-sm">H7: 15 µm</T>
          <T x={40} y={130} cls="t-sm t-dim">mm, skala przesadzona</T>
        </> : <>
          {ODCZYTY.map((d, i) => {
            const cx = 66 + i * 114, s = sprawdzian(d, g), go = u < 0.5, f = go ? u / 0.5 : (u - 0.5) / 0.5, gl = Math.sin(Math.PI * Math.min(1, f)) * 60;
            const wchodzi = go ? s.przechodni : s.nieprzechodni, dz = wchodzi ? gl : Math.min(gl, 2);
            return <g key={d}>
              <rect x={cx - 46} y={110} width={31} height={76} fill={c.hatch} className="p-con" /><rect x={cx + 15} y={110} width={31} height={76} fill={c.hatch} className="p-con" />
              <path d={`M${cx - 15} 110H${cx + 15}M${cx - 15} 186H${cx + 15}`} className="p-ext" />
              <StronaTloczka x={cx} y={r1(108 + dz)} s={3} d={10} no={!go} kat={-90} dl={go ? 14 : 8} uchwyt={6} />
              <T x={cx} y={202} anchor="middle" cls={`t-sm t-b${s.wynik === "dobry" ? "" : " t-bad"}`}>{`${i + 1}: ${pl(d, 3)}`}</T>
              {!go && !wchodzi && <T x={cx + 22} y={100} cls="t-sm t-b">opór</T>}
            </g>;
          })}
          <T x={180} y={16} anchor="middle" cls="t-sm t-b">{u < 0.5 ? "strona przechodnia 10,000" : "strona nieprzechodnia 10,015"}</T>
        </>}
      </g>}
    </Fig>
  );
}

/* ================= 04.14: G76 — orientacja, odsunięcie Q, powrót G98 ================= */
export function EtapyG76() {
  const [kier, setKier] = useState("od"), [t0, setT0] = useState(0), [ref, t, play, setPlay] = useClock();
  const etapy = etapyG76(20, 2, -25, 0.2, true), dl = [0.9, 2.6, 0.9, 0.9, 1.2, 0.9], suma = dl.reduce((s, x) => s + x, 0);
  let u = play ? (t - t0) % (suma + 1) : dl[0] + dl[1] + dl[2] + dl[3], i = 0;
  while (i < etapy.length - 1 && u > dl[i]) { u -= dl[i]; i++; }
  const e = etapy[i], f = Math.min(1, u / dl[i]), sgn = kier === "od" ? -1 : 1, K = 30;
  const qx = (e.x0 + (e.x1 - e.x0) * f) * sgn * K, z = e.z0 + (e.z1 - e.z0) * f, Y = (zz: number) => r1(22 + (22 - zz) * 4.1);
  const cx = 104, Rw = 46, kol = kier === "do" && i >= 3 && !(i === 5 && f >= 1);
  const tipX = cx + Rw + qx, wb = kier === "do" && i >= 4;
  return (
    <Fig id="g76e" code="G76" title="G76 na frezarce: orientacja, odsunięcie Q, powrót G98" h={240}
      legend={[["cut", "posuw"], ["rap", "szybko"], ["acc", "odsunięcie Q (przesadzone)"], ["bad", "kolizja"], "stock"]}
      caption={<>Przykład do odczytu: G98 G76 Z−25 R2 Q0,2 F127 od Z20. Kierunek odsunięcia ustala parametr maszyny, ostrze ustawia się przy orientacji wrzeciona. Q przesadzone.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <Przyciski label="Ostrze po orientacji" radio v={kier} set={setKier} items={[["od", "Q od ścianki"], ["do", "Q w ściankę"]]} />
        <ol className="rz-etapy">{etapy.map((x) => <li key={x.n} aria-current={play && x.n === e.n ? "step" : undefined}>{x.opis}</li>)}</ol>
        <p className="t83-dna" aria-live="polite">{kier === "od" ? "Płytka odchodzi od ścianki o 0,2 mm. Po przeciwnej stronie korpus też potrzebuje luzu, a powrót na oś odbywa się nad detalem." : "Odsunięcie w stronę płytki wbija ostrze w ściankę o 0,2 mm, a wyjazd szybki ciągnie je po gotowej powierzchni."}</p>
        <div className="ia-akcje"><Odtworz play={play} set={(v) => { if (v) setT0(t); setPlay(v); }} /></div>
      </div>}>
      {(c) => <g ref={ref}>
        <rect x={20} y={Y(0)} width={cx - Rw - 20} height={Y(-20) - Y(0)} fill={c.hatch} className="p-con" />
        <rect x={cx + Rw} y={Y(0)} width={196 - cx - Rw} height={Y(-20) - Y(0)} fill={c.hatch} className="p-con" />
        {([[20, "Z20 (G98)"], [2, "R2"], [-20, "Z−20"], [-25, "Z−25"]] as const).map(([zz, s]) => <g key={s}><line x1={200} x2={232} y1={Y(zz)} y2={Y(zz)} className="p-ext" /><T x={236} y={Y(zz) + 4} cls="t-sm t-mono">{s}</T></g>)}
        <line x1={cx} x2={cx} y1={4} y2={Y(-27)} className="axis-c" />
        <WytaczadloPion x={cx + qx} yTip={Y(z)} r={Rw} s={3.07} h={Y(z) - 4} kraw={false} />
        <circle cx={tipX} cy={Y(z) - 1} r={2.4} className={kol ? "pt" : "pt-acc"} />
        {wb && <line x1={cx + Rw - 1} x2={cx + Rw - 1} y1={Y(z) + 2} y2={Y(-20)} className="p-bad thick" />}
        {i === 2 && play && <T x={cx} y={Y(-25) + 20} anchor="middle" cls="t-sm t-acc t-b">orientacja w cyklu</T>}
        {/* widok z góry: płytka, ścianka, luz */}
        <circle cx={300} cy={190} r={36} fill="none" className="p-con" />
        <circle cx={300 + (i >= 3 && i < 5 || (i === 5 && f < 1) ? sgn * 9 : 0)} cy={190} r={20} className="holder" />
        <path d={P([[300 + 26 + (i >= 3 && i < 5 || (i === 5 && f < 1) ? sgn * 9 : 0), 186], [300 + 36 + (i >= 3 && i < 5 || (i === 5 && f < 1) ? sgn * 9 : 0), 190], [300 + 26 + (i >= 3 && i < 5 || (i === 5 && f < 1) ? sgn * 9 : 0), 194]])} className={kol ? "p-fill-bad" : "cutter"} />
        <line x1={300} x2={300 + sgn * 22} y1={142} y2={142} className="p-acc thick" markerEnd={c.a("acc")} /><T x={300} y={136} anchor="middle" cls="t-sm">Q</T>
        <T x={300} y={236} anchor="middle" cls="t-sm">{kier === "od" ? "luz po odsunięciu" : "ostrze w ściance"}</T>
      </g>}
    </Fig>
  );
}

/* ================= 04.14: nastawa średnicy na skali głowicy ================= */
export function NastawaSkali() {
  const [dz, setDz] = useState(0), drag = useRef<number | null>(null), id = useId(), n = nastawa(dz), cel = 2;
  const kat = (ev: React.PointerEvent<SVGElement>) => { const b = (ev.currentTarget.ownerSVGElement ?? (ev.currentTarget as unknown as SVGSVGElement)).getBoundingClientRect(); return Math.atan2(ev.clientY - (b.top + b.height * 0.5), ev.clientX - (b.left + b.width * (120 / 360))); };
  return (
    <Fig id="g76n" title="Nastawa średnicy: skala z 50 działkami" h={210}
      legend={[["acc", "kreska odniesienia"], ["s2", "ruch suwaka z płytką"]]}
      caption={<>Skala głowicy CoroBore 825: pełny obrót przesuwa płytkę o 0,25 mm promieniowo, więc średnica rośnie o 0,50 mm. Inna głowica — instrukcja jej producenta.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <p className="mz-q">Zadanie: po próbie otwór ma ⌀29,980, cel ⌀30,000. Ile działek?</p>
        <div className="ia-akcje" role="group" aria-label="Obrót skali">
          <button type="button" className="ia-play" onClick={() => setDz(dz - 1)}>−1 działka</button>
          <button type="button" className="ia-play" onClick={() => setDz(dz + 1)}>+1 działka</button>
          <button type="button" className="ia-play" onClick={() => setDz(dz + 50)}>+1 obrót</button>
          <button type="button" className="ia-play" onClick={() => setDz(0)}>Zeruj</button>
        </div>
        <dl className="mht-dl" aria-live="polite" id={`${id}w`}>
          <div><dt>Działki</dt><dd>{dz}</dd></div>
          <div><dt>Promień</dt><dd>{dz >= 0 ? "+" : ""}{pl(n.dr, 3)} mm</dd></div>
          <div><dt>Średnica</dt><dd><b>{dz >= 0 ? "+" : ""}{pl(n.dD, 3)} mm</b></dd></div>
        </dl>
        <p className="t83-dna">{dz === cel ? "Tak: 2 działki to +0,020 mm na średnicy. Po przejściu zmierz otwór, bo ugięcie zmienia wynik." : "Rozdzielczość odczytu (0,010 mm, z noniuszem 0,002 mm) to nie tolerancja otworu."}</p>
      </div>}>
      {(c) => <g>
        <g transform={`rotate(${dz * 7.2} 120 100)`} ref={chwyt} style={{ cursor: "grab" }}
          onPointerDown={(ev) => { (ev.target as Element).setPointerCapture?.(ev.pointerId); drag.current = kat(ev); }}
          onPointerMove={(ev) => { if (drag.current === null) return; const a = kat(ev), d = Math.round(((a - drag.current) * 180) / Math.PI / 7.2); if (d) { setDz((x) => x + d); drag.current = a; } }}
          onPointerUp={() => { drag.current = null; }} aria-hidden>
          <circle cx={120} cy={100} r={72} className="panel-bg" />
          {Array.from({ length: 50 }, (_, k) => { const a = (k * 7.2 * Math.PI) / 180, l = k % 5 ? 8 : 15; return <line key={k} x1={120 + 72 * Math.sin(a)} y1={100 - 72 * Math.cos(a)} x2={120 + (72 - l) * Math.sin(a)} y2={100 - (72 - l) * Math.cos(a)} className="p-con" />; })}
          {Array.from({ length: 10 }, (_, k) => { const a = (k * 36 * Math.PI) / 180; return <T key={k} x={120 + 44 * Math.sin(a)} y={104 - 44 * Math.cos(a)} anchor="middle" cls="t-sm t-mono">{k * 5}</T>; })}
        </g>
        <path d="M120 22l-6-12h12z" className="pt-acc" />
        <rect x={232} y={92} width={92} height={20} className="nt-chwyt" />
        <path d={P([[324 + Math.max(-14, Math.min(14, n.dr * 300)), 96], [338 + Math.max(-14, Math.min(14, n.dr * 300)), 102], [324 + Math.max(-14, Math.min(14, n.dr * 300)), 108]])} className="cutter" />
        {dz !== 0 && <line x1={280} x2={280 + Math.sign(dz) * Math.max(10, Math.min(60, Math.abs(n.dr) * 300))} y1={128} y2={128} className="p-s2 thick" markerEnd={c.a("s2")} />}
        <T x={280} y={148} anchor="middle" cls="t-sm">suwak: {dz >= 0 ? "+" : ""}{pl(n.dr, 3)} mm</T>
        <T x={280} y={162} anchor="middle" cls="t-sm t-dim">promieniowo</T>
        <T x={120} y={198} anchor="middle" cls="t-sm t-dim">przeciągnij skalę albo użyj przycisków</T>
      </g>}
    </Fig>
  );
}

/* ================= 04.14: głowice zgrubna i dokładna — na telefonie zakładki ================= */
export function GlowiceWytaczarskie() {
  const waski = useMedia("(max-width: 639px)"), [g, setG] = useState("z");
  const yt = 78, yb = 214, Rb = 52, ap = 11, yc = 150;
  const panel = (cx: number, kind: "z" | "d", c: Ctx) => {
    const wall = (sgn: number) => { const xin = cx + sgn * Rb, xpre = cx + sgn * (Rb - ap), xo = cx + sgn * (Rb + 22); return <path d={P([[xo, yt], [xin, yt], [xin, yc], [xpre, yc], [xpre, yb], [xo, yb]])} fill={c.hatch} className="p-con" />; };
    // zgrubna: dwie kasety z płytkami C (κr 90°), po lewej widać płytkę od tyłu; dokładna: jedna płytka trójkątna w kasecie
    const kaseta = (sgn: number) => <g transform={sgn < 0 ? `translate(${2 * cx} 0) scale(-1 1)` : undefined}>
      <path d={P([[cx + 4, yc - 34], [cx + Rb - 16, yc - 34], [cx + Rb - 5, yc - 24], [cx + Rb - 5, yc - 3], [cx + 4, yc - 3]])} className="nt-chwyt" />
      <Plytka k="C" tip={[cx + Rb, yc]} kier={140} s={2.3} d={9.525} re={0.8} otwor={sgn > 0} cls="nt-plytka" />
      <line x1={cx + Rb} y1={yc} x2={cx + Rb - 12} y2={yc} className="p-acc thick" />
    </g>;
    return <g key={kind}>
      {wall(-1)}{wall(1)}
      <rect x={cx - 15} y={8} width={30} height={30} className="nt-chwyt" />
      {kind === "z" ? <><path d={P([[cx - 34, 38], [cx + 34, 38], [cx + 34, yc - 6], [cx - 34, yc - 6]])} className="opr" />{kaseta(-1)}{kaseta(1)}</> : <WytaczadloPion x={cx} yTip={yc} r={Rb} s={3.05} h={yc - 38} />}
      {kind === "d" && <g>
        <circle cx={cx - 8} cy={64} r={13} className="panel-bg" />
        {Array.from({ length: 12 }, (_, k) => { const a = (k * 30 * Math.PI) / 180; return <line key={k} x1={cx - 8 + 13 * Math.cos(a)} y1={64 - 13 * Math.sin(a)} x2={cx - 8 + (k % 3 ? 10 : 8) * Math.cos(a)} y2={64 - (k % 3 ? 10 : 8) * Math.sin(a)} className="p-acc" />; })}
        <line x1={cx + 14} x2={cx + Rb - 14} y1={yc - 30} y2={yc - 30} className="p-s2" markerEnd={c.a("s2")} />
      </g>}
      <line x1={cx} y1={4} x2={cx} y2={yb + 4} className="axis-c" />
    </g>;
  };
  const tylko = waski ? g : null;
  return (
    <Fig id="g76hz" code="wytaczadło" title="Głowica wytaczarska zgrubna i dokładna w otworze" w={tylko ? 200 : 360} h={260} tel="200 / 260"
      legend={[["acc", "krawędź skrawająca i skala"], ["s2", "ruch suwaka"], "stock", "dim"]}
      caption={<>Nad ostrzami otwór wytoczony, pod nimi wstępny, mniejszy o ap. Głowica zgrubna z dwoma ostrzami, dokładna z jednym, suwakiem i skalą nastawy. Proporcje poglądowe.</>}
      notes={waski ? <Przyciski label="Głowica" radio v={g} set={setG} items={[["z", "Zgrubna"], ["d", "Dokładna"]]} /> : undefined}>
      {(c) => {
        const cz = tylko ? 100 : 90, cd = tylko ? 100 : 270;
        return <g>
          {(!tylko || tylko === "z") && panel(cz, "z", c)}
          {(!tylko || tylko === "d") && panel(cd, "d", c)}
          {!tylko && <line x1={180} y1={10} x2={180} y2={238} className="p-cons" />}
          {(!tylko || tylko === "z") && <>
            <line x1={cz - 32} y1={24} x2={cz - 16} y2={24} className="p-ext" /><Step x={cz - 40} y={24} n={1} />
            <line x1={cz - 70} y1={yc + 22} x2={cz - Rb + 4} y2={yc - 2} className="p-ext" /><Step x={cz - 74} y={yc + 28} n={2} />
            <Dim c={c} x1={cz - Rb} y1={yb + 22} x2={cz + Rb} y2={yb + 22} label="⌀" lside={-1} />
          </>}
          {(!tylko || tylko === "d") && <>
            <line x1={cd + Rb - ap} y1={yc + 2} x2={cd + Rb - ap} y2={yc - 42} className="p-ext" />
            <Dim c={c} x1={cd + Rb - ap} y1={yc - 46} x2={cd + Rb} y2={yc - 46} label="ap" lside={-1} />
            <line x1={cd + 74} y1={yc + 22} x2={cd + Rb - 2} y2={yc - 2} className="p-ext" /><Step x={cd + 76} y={yc + 28} n={3} />
            <line x1={cd - 44} y1={44} x2={cd - 18} y2={58} className="p-ext" /><Step x={cd - 50} y={40} n={4} />
            <T x={cd - 8} y={92} anchor="middle" cls="t-sm">odczyt</T>
            <Dim c={c} x1={cd - Rb} y1={yb + 22} x2={cd + Rb} y2={yb + 22} label="⌀" lside={-1} />
          </>}
          {!tylko && <><T x={90} y={254} anchor="middle" cls="t-sm">zgrubna</T><T x={270} y={254} anchor="middle" cls="t-sm">dokładna</T></>}
        </g>;
      }}
    </Fig>
  );
}

/* ================= po wiertle krętym: co dalej z otworem ================= */
export function DalejOtwor() {
  return (
    <ul className="tech-wej" aria-label="Co dalej z otworem">
      <li><Link href="/technologia/narzedzia/rozwiertak">Potrzebuję dokładnej średnicy</Link><span>Rozwiertak wykańcza średnicę i powierzchnię. Położenia osi nie poprawia.</span></li>
      <li><Link href="/technologia/narzedzia/wytaczadlo">Muszę poprawić położenie osi</Link><span>Wytaczadło, jeśli na całym obwodzie został materiał do zebrania. Najpierw zmierz otwór.</span></li>
    </ul>
  );
}
