"use client";
/*
  „Docieranie” (2026-12-16): cztery powierzchnie o tym samym Sa ścinane od szczytów. Widać, jak szybko rośnie styk i ile miejsca
  zostaje na olej. Wykres pod modelem to krzywa materiałowa powierzchni. Rachunki: lib/chropowatosc.ts (mapa, starcie).
*/
import { useEffect, useId, useMemo, useState } from "react";
import PasekRysunku from "@/components/PasekRysunku";
import { Odtworz, Przelaczniki, Przyciski, Przywroc, Suwak, WidokPoczatkowy } from "@/components/sterowanie";
import { useModel3D, usePrzejazd } from "@/components/tolerancje3d/hak-sceny";
import { krzywa, mapa, NAZWY, starcie, type RodzajPow } from "@/lib/chropowatosc";
import { zOpisami } from "@/lib/opisy";

const laduj = (w: HTMLElement, po: () => void) => import("./scena-docieranie").then(({ utworz }) => utworz(w, po));
const pl = (v: number, d = 1) => v.toFixed(d).replace(".", ","), RODZ = Object.keys(NAZWY) as RodzajPow[], MAX = 5, r1 = (v: number) => Math.round(v * 10) / 10;
function Docieranie3D() {
  const id = useId(), [r, setR] = useState<RodzajPow>("gladzona"), [g, setG] = useState(2), [olej, setOlej] = useState(true);
  const { box, et, scena, stan } = useModel3D(laduj, ""), { s, mierzy, przelacz } = usePrzejazd(5000), gl = g * (s ?? 1);
  const kr = useMemo(() => RODZ.map((k) => { const K = krzywa(mapa(k)), n = K.length - 1; return { k, top: K[0], d: Array.from({ length: 101 }, (_, i) => [30 + 3.2 * i, (K[0] - K[Math.round((i / 100) * n)]) as number] as const).filter(([, h]) => h <= MAX).map(([x, h], i) => `${i ? "L" : "M"}${r1(x)} ${r1(10 + h * 18)}`).join("") }; }), []);
  const a = kr.find((q) => q.k === r)!, poz = a.top - gl, w = starcie(mapa(r), poz);
  useEffect(() => { if (stan === "gotowa") scena.current?.ustaw({ r, poziom: poz, olej }); }, [stan, scena, r, poz, olej]);
  return (
    <figure className="n3d t3d" aria-label="Model 3D: docieranie powierzchni, pole styku i miejsce na olej">
      <PasekRysunku title="Docieranie: styk i miejsce na olej" skala={false} />
      <div className="n3d-view" ref={box}>
        <div className="t3d-ety" ref={et} aria-hidden />
        {stan !== "gotowa" && <p className="n3d-msg">{stan === "brak" ? "Ta przeglądarka nie wyświetla grafiki 3D (WebGL). Wykres pod spodem działa bez niej." : "Model 3D ładuje się po przewinięciu do niego."}</p>}
      </div>
      <div className="ster">
        <Przyciski label="Powierzchnia" v={r} set={(x) => setR(x as RodzajPow)} items={RODZ.map((k) => [k, NAZWY[k]])} />
        <Przelaczniki label="Pokaż" items={[{ n: "Olej", on: olej, set: setOlej }]} />
      </div>
      <div className="ws-rows"><Suwak id={`${id}g`} n="Starta warstwa" min={0} max={MAX} step={0.1} v={g} set={setG} txt={`${pl(gl)} µm`} /></div>
      <div className="ia-akcje">
        <Odtworz play={mierzy} set={przelacz} />
        <Przywroc zmienione={g !== 2 || r !== "gladzona"} onClick={() => { setG(2); setR("gladzona"); }} />
        <WidokPoczatkowy disabled={stan !== "gotowa"} onClick={() => scena.current?.reset()} />
      </div>
      <dl className="t3d-trzy" aria-live={mierzy ? "off" : "polite"}>
        <div className="is-on"><dt>Pole styku</dt><dd>{Math.round(w.styk * 100)}%</dd></div>
        <div><dt>Miejsce na olej</dt><dd>{pl(w.pustki, 2)} cm³/m²</dd></div>
      </dl>
      <svg viewBox="0 0 360 128" className="t3d-wyk" role="img" aria-label={`Krzywe materiałowe czterech powierzchni. ${NAZWY[r]}: po starciu ${pl(gl)} µm styk ${Math.round(w.styk * 100)}%.`}>
        <path d="M30 6V100H350" className="t3d-os" />
        {kr.filter((q) => q.k !== r).map((q) => <path key={q.k} d={q.d} className="chr-krz is-tlo" />)}
        <path d={a.d} className="t3d-lin" /><path d={`M30 ${r1(10 + gl * 18)}H${r1(30 + 320 * w.styk)}V100`} className="t3d-zero" /><circle cx={r1(30 + 320 * w.styk)} cy={r1(10 + gl * 18)} r="4" className="t3d-pkt" />
        {[0, 2, 4].map((v) => <text key={v} x="24" y={13 + v * 18} textAnchor="end">{v}</text>)}
        {[0, 50, 100].map((v) => <text key={v} x={30 + 3.2 * v} y="114" textAnchor={v === 100 ? "end" : "middle"}>{v}%</text>)}
        <text x="110" y="124" textAnchor="middle">pole styku</text>
      </svg>
      <p className="n3d-help">Pomarańczowe pole to starte szczyty, na których leży druga część. Wykres: głębokość starcia w µm i pole styku, szare linie to pozostałe powierzchnie. Wszystkie mają tę samą średnią wysokość nierówności 0,80 µm. Model uproszczony: szczyty są ścinane na równo, bez odkształcenia. Wysokości powiększone ok. 50 razy.</p>
    </figure>
  );
}

export default zOpisami("docieranie-3d", Docieranie3D);
