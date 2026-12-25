"use client";
/*
  „Co liczy parametr” (2026-12-16): igła przejeżdża odcinek pomiarowy, wybrany parametr rysuje się na profilu. Suwak dodaje
  jedną rysę — widać, które parametry ją zauważą. Po prawej rozkład wysokości. Rachunki: lib/chropowatosc.ts.
*/
import { useId, useMemo, useState, type ReactNode } from "react";
import { Fig, T } from "@/components/fig";
import { DX, elementy, NAZWY, odcinki, parametry, profil, rozklad, zRysa, type Param, type RodzajPow } from "@/lib/chropowatosc";
import { Odtworz, Przyciski, Przywroc, Suwak, useClock, zPrzykladem } from "@/components/sterowanie";

type Kl = "Ra" | "Rq" | "Rz" | "Rt" | "Rp" | "RSm" | "Rsk";
const r1 = (v: number) => Math.round(v * 10) / 10, pl = (v: number, d = 2) => (Math.abs(v) < 0.005 ? 0 : v).toFixed(d).replace("-", "−").replace(".", ",");
const OPIS: Record<Kl, ReactNode> = {
  Ra: <>Wgłębienia odbijają się w górę, a z całego pola powstaje równa warstwa. Jej wysokość to Ra.</>,
  Rq: <>Jak Ra, ale wysokości są podniesione do kwadratu. Duże odchylenia ważą więcej, więc Rq jest większe od Ra.</>,
  Rz: <>W każdym z pięciu odcinków liczy się wysokość od najgłębszego dna do najwyższego szczytu. Rz to średnia z pięciu.</>,
  Rt: <>Od najgłębszego dna do najwyższego szczytu na całym odcinku pomiarowym. Jedna rysa wystarcza, żeby urosło.</>,
  Rp: <>Rp to średnia wysokość szczytów nad linią średnią, Rv średnia głębokość wgłębień. Razem dają Rz.</>,
  RSm: <>Średnia szerokość elementu: jedno wzniesienie z sąsiednim wgłębieniem. Po toczeniu jest równa posuwowi.</>,
  Rsk: <>Skośność rozkładu wysokości. Ujemna: gładki wierzch i głębokie rowki. Dodatnia: ostre szczyty. Rku mówi, jak bardzo rozkład jest skupiony w skrajnych punktach.</>,
};
const X0 = 16, W = 270, Y0 = 108, X = (i: number, n: number) => r1(X0 + (W * i) / n);
export default zPrzykladem(function Parametry() {
  const id = useId(), [pow, setPow] = useState<RodzajPow>("szlifowana"), [kl, setKl] = useState<Kl>("Ra"), [rysa, setRysa] = useState(0), [ref, t, play, setPlay] = useClock(true, 10.4);
  const o = useMemo(() => {
    const z0 = zRysa(profil(pow), rysa), m = z0.reduce((s, v) => s + v, 0) / z0.length, z = z0.map((v) => v - m), n = z.length - 1;
    // do rysowania: skrajne wartości w grupach po 4 punkty, żeby nie zgubić szczytów
    const pk: [number, number][] = []; for (let i = 0; i <= n; i += 4) { const g = z.slice(i, i + 4); let j = 0; g.forEach((v, q) => { if (Math.abs(v) > Math.abs(g[j])) j = q; }); pk.push([i + j, g[j]]); }
    const p = parametry(z, DX), od = odcinki(z.length).map(([a, b]) => { const c = z.slice(a, b + 1), hi = Math.max(...c), lo = Math.min(...c); return { a, b, hi, lo, ih: a + c.indexOf(hi), il: a + c.indexOf(lo) }; });
    return { z, n, p, pk, od, el: elementy(z, p.Rz), h: rozklad(z, -7.5, 7.5, 30) };
  }, [pow, rysa]);
  // skala pionowa: profil wypełnia pole, ale nie więcej niż 14 px na µm
  const { p, n, pk, od } = o, KY = Math.min(14, Math.floor(70 / Math.max(...od.map((q) => Math.max(q.hi, -q.lo))))), Y = (z: number) => r1(Math.min(186, Math.max(40, Y0 - z * KY)));
  const f = t % 11, s = Math.min(1, f / 4.5), zl = Math.min(1, Math.max(0, (f - 4.7) / 0.9)), kon = Math.max(1, Math.round(s * n)), got = s >= 1, ost = pk.filter(([i], k) => k === 0 || i <= kon), kz = ost[ost.length - 1];
  const linia = (g: (v: number) => number) => ost.map(([i, v], k) => `${k ? "L" : "M"}${X(i, n)} ${Y(g(v))}`).join("");
  const zm = (v: number) => (v < 0 ? v + 2 * -v * zl : v), maxO = od.reduce((a, b) => (b.hi > a.hi ? b : a)), minO = od.reduce((a, b) => (b.lo < a.lo ? b : a)), hm = Math.max(...o.h);
  const poz = (z: number, cls = "p-acc") => <line x1={X0} y1={Y(z)} x2={X0 + W} y2={Y(z)} className={cls} />;
  const Lp: [keyof Param, number][] = [["Ra", 2], ["Rq", 2], ["Rz", 2], ["Rt", 2], ["Rp", 2], ["Rv", 2], ["RSm", 3], ["Rsk", 2], ["Rku", 1]], zazn = (k: keyof Param) => k === kl || (kl === "Rp" && k === "Rv") || (kl === "Rsk" && k === "Rku");
  return (
    <Fig id="cpa" title="Co liczy parametr" h={214}
      legend={[["con", "profil chropowatości"], ["acc", "wybrany parametr"]]}
      caption={<>Odcinek pomiarowy 4 mm, pięć odcinków po 0,8 mm. Każda powierzchnia bez rysy ma Ra 0,80 µm; profile przykładowe, wysokości powiększone.</>}
      notes={<div className="mht-panel fig-ws">
        <Przyciski label="Parametr" v={kl} set={(x) => setKl(x as Kl)} items={[["Ra", "Ra"], ["Rq", "Rq"], ["Rz", "Rz"], ["Rt", "Rt"], ["Rp", "Rp i Rv"], ["RSm", "RSm"], ["Rsk", "Rsk i Rku"]]} />
        <Przyciski label="Powierzchnia" v={pow} set={(x) => setPow(x as RodzajPow)} items={(Object.keys(NAZWY) as RodzajPow[]).map((k) => [k, NAZWY[k]])} />
        <div className="ws-rows"><Suwak id={`${id}r`} n="Głębokość rysy" min={0} max={8} step={1} v={rysa} set={setRysa} txt={`${rysa} µm`} /></div>
        <div className="ia-akcje"><Odtworz play={play} set={setPlay} /><Przywroc /></div>
        <p className="chr-opis">{OPIS[kl]}</p>
        <dl className="chr-par" aria-live={play ? "off" : "polite"}>{Lp.map(([k, d]) => <div key={k} className={zazn(k) ? "is-on" : undefined}><dt>{k}</dt><dd>{pl(p[k], d)}{k === "RSm" ? " mm" : k === "Rsk" || k === "Rku" ? "" : " µm"}</dd></div>)}</dl>
      </div>}>
      {() => (
        <g ref={ref}>
          {od.map((q, i) => <g key={i}>{i > 0 && <line x1={X(q.a, n)} y1={40} x2={X(q.a, n)} y2={186} className="p-ext" />}<T x={(X(q.a, n) + X(q.b, n)) / 2} y={200} anchor="middle" cls="t-sm">{i + 1}</T></g>)}
          {kl === "Ra" && <path d={`M${X0} ${Y0}${ost.map(([i, v]) => `L${X(i, n)} ${Y(zm(v))}`).join("")}L${X(kz[0], n)} ${Y0}Z`} className="p-fill-acc" opacity={1 - 0.6 * zl} />}
          {kl === "Rq" && got && <rect x={X0} y={Y(p.Rq)} width={W} height={r1(2 * p.Rq * KY)} className="p-fill-acc" />}
          {kl === "RSm" && o.el.slice(0, -1).map((a, i) => (o.el[i + 1] <= kon ? <rect key={a} x={X(a, n)} y={44} width={r1(X(o.el[i + 1], n) - X(a, n))} height={138} className={i % 2 ? "chr-el" : "p-fill-acc"} /> : null))}
          <line x1={X0} y1={Y0} x2={X0 + W} y2={Y0} className="axis-c" />
          <path d={linia(kl === "Ra" ? zm : (v) => v)} className="chr-profil" />
          {kl === "Ra" && got && zl === 1 && <><rect x={X0} y={Y(p.Ra)} width={W} height={r1(p.Ra * KY)} className="p-fill-acc" />{poz(p.Ra)}<T x={X0 + W - 4} y={Y(p.Ra) - 5} anchor="end" cls="t-b t-acc">Ra</T></>}
          {kl === "Rq" && got && <>{poz(p.Rq)}{poz(-p.Rq)}{poz(p.Ra, "p-cons")}<T x={X0 + W - 4} y={Y(p.Rq) - 5} anchor="end" cls="t-b t-acc">Rq</T></>}
          {(kl === "Rz" || kl === "Rp") && od.filter((q) => q.b <= kon).map((q, i) => <g key={i}>
            {(kl === "Rz" ? [q.hi, q.lo] : [q.hi, q.lo, 0]).map((h) => <line key={h} x1={X(q.a, n)} y1={Y(h)} x2={X(q.b, n)} y2={Y(h)} className="p-acc" />)}
            <circle cx={X(q.ih, n)} cy={Y(q.hi)} r={3} className="pt-acc" /><circle cx={X(q.il, n)} cy={Y(q.lo)} r={3} className="pt-acc" />
            <line x1={X(q.a, n) + 8} y1={Y(q.hi)} x2={X(q.a, n) + 8} y2={Y(q.lo)} className="p-acc" /></g>)}
          {kl === "Rt" && got && <>{poz(maxO.hi)}{poz(minO.lo)}<circle cx={X(maxO.ih, n)} cy={Y(maxO.hi)} r={3.5} className="pt-acc" /><circle cx={X(minO.il, n)} cy={Y(minO.lo)} r={3.5} className="pt-acc" /><line x1={X0 + W - 8} y1={Y(maxO.hi)} x2={X0 + W - 8} y2={Y(minO.lo)} className="p-acc" /></>}
          {!got && <path d={`M${X(kz[0], n)} ${Y(kz[1])}l-5-13h10z`} className="ruby" />}
          <line x1={300} y1={40} x2={300} y2={186} className="p-ext" />
          {o.h.map((v, i) => { const z = -7.5 + (i + 0.5) * 0.5; return Y(z) > 40 && Y(z) < 186 ? <rect key={i} x={300} y={r1(Y0 - (z + 0.25) * KY)} width={r1((v / hm) * 46)} height={r1(KY * 0.5 - 0.6)} className={kl === "Rsk" ? "p-fill-acc chr-his" : "chr-his"} /> : null; })}
          <T x={323} y={200} anchor="middle" cls="t-sm">rozkład</T>
        </g>
      )}
    </Fig>
  );
});
