"use client";

import { useState } from "react";
import { Fig, mapper, Pt, T } from "@/components/fig";
import { Noz } from "@/components/fig-narzedzia";
import { Odtworz, Przyciski, Przywroc, useClock, zPrzykladem } from "@/components/sterowanie";
import { konturStopnia, luk, poprawnyKod, punktyLuku, STOPIEN, type Kod, type Naroze, type Pkt, type Ruch } from "@/lib/kierunek-luku";

/* Lekcja T3.3: kod G02 albo G03 a naroże, kierunek ruchu i położenie głowicy. Rachunek: lib/kierunek-luku.ts. */
const R: [number, number, number, number] = [-47, -13, 9, 33], m = mapper(R, [10, 6, 340, 240]);
const r1 = (x: number) => Math.round(x * 10) / 10, ZP = -15, ZL = -45, SPOD = 10, CZAS = 3.2;
const ZGODNIE = "zgodny ze wskazówkami zegara", PRZECIWNIE = "przeciwny do wskazówek zegara";
const WYNIK = { zgodny: "łuk jak na rysunku", zostaje: "w narożu zostaje materiał", wcina: "nóż wcina się w stopień" } as const;

function Kierunek() {
  const [naroze, setNaroze] = useState<Naroze>("wklesle"), [ruch, setRuch] = useState<Ruch>("do-uchwytu"), [kod, setKod] = useState<Kod>("G02"), [glowica, setGlowica] = useState("tylna");
  const [ref, t, play, setPlay] = useClock(), [t0, setT0] = useState(0), od0 = () => setT0(t);
  const tylna = glowica === "tylna", l = luk(naroze, ruch, kod), wzor = luk(naroze, ruch, poprawnyKod(naroze, ruch)), inne: Naroze = naroze === "wklesle" ? "wypukle" : "wklesle", drugi = luk(inne, ruch, poprawnyKod(inne, ruch));
  // głowica przednia: ten sam przedmiot widziany z miejsca operatora, oś X w dół
  const Y = (r: number) => r1(tylna ? m.Y(r) : 252 - m.Y(r)), X = (z: number) => r1(m.X(z)), d = (p: Pkt[]) => p.map(([z, r], i) => `${i ? "L" : "M"}${X(z)} ${Y(r)}`).join(" ");
  const kontur = konturStopnia(ZP, ZL), a = punktyLuku(l), b = punktyLuku(drugi), start: Pkt = ruch === "do-uchwytu" ? [ZP, STOPIEN.r1] : [ZL, STOPIEN.r2], koniec: Pkt = ruch === "do-uchwytu" ? [ZL, STOPIEN.r2] : [ZP, STOPIEN.r1];
  const wPierwszym = (naroze === "wklesle") === (ruch === "do-uchwytu"), tor: Pkt[] = [start, ...(wPierwszym ? [...a, ...b] : [...b, ...a]), koniec];
  // położenie punktu P na torze, po długości; bez ruchu P jest w połowie wybranego łuku
  const L = tor.slice(1).map((q, i) => Math.hypot(q[0] - tor[i][0], q[1] - tor[i][1])), suma = L.reduce((x, y) => x + y, 0);
  const naTorze = (u: number): Pkt => { let s = u * suma; for (let i = 0; i < L.length; i++) { if (s <= L[i]) { const k = L[i] ? s / L[i] : 0; return [tor[i][0] + (tor[i + 1][0] - tor[i][0]) * k, tor[i][1] + (tor[i + 1][1] - tor[i][1]) * k]; } s -= L[i]; } return koniec; };
  const P = play ? naTorze(Math.min(1, ((t - t0) % (CZAS + 0.8)) / CZAS)) : a[12], pos = (n: "s" | "w" | "sw" | "nw") => (tylna ? n : ({ s: "n", w: "w", sw: "nw", nw: "sw" } as const)[n]);
  const op = ([z, r]: Pkt) => `X${2 * r} Z−${-z}`, zegar = (k: Kod, odwr = false) => ((k === "G02") !== odwr ? ZGODNIE : PRZECIWNIE);
  // napis stoi poza łukiem: na krawędzi po stronie materiału pod punktem i nad powierzchnią większego stopnia
  const przy = (q: Pkt) => pos(naroze === "wypukle" ? (q[0] === STOPIEN.z ? "sw" : "nw") : q[0] === STOPIEN.z ? "w" : "s");
  return (
    <Fig id="t33ki" code="G02 G03" title="Który kod daje łuk z rysunku" h={258} legend={["cut", "arc", "bad", "walek"]}
      znak="przykład" znakOpis="Stopień między ⌀30 a ⌀50 z promieniem 4 mm w narożu i na krawędzi. Większy promień niż w programie wałka ułatwia porównanie. Rysunek pokazuje tor teoretycznego wierzchołka ostrza P."
      caption={tylna ? <>Widok od strony osi Y+: Z w prawo, X w górę. Punkt P to teoretyczny wierzchołek ostrza.</> : <>Widok z miejsca operatora: głowica przed osią obrotu, X w dół. Punkt P to teoretyczny wierzchołek ostrza.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <Przyciski label="Miejsce na stopniu" v={naroze} set={(k) => { setNaroze(k as Naroze); od0(); }} items={[["wklesle", "naroże wklęsłe"], ["wypukle", "krawędź"]]} />
        <Przyciski label="Kierunek ruchu" v={ruch} set={(k) => { setRuch(k as Ruch); od0(); }} items={[["do-uchwytu", "do uchwytu"], ["od-uchwytu", "od uchwytu"]]} />
        <Przyciski label="Kod w programie" v={kod} set={(k) => { setKod(k as Kod); od0(); }} items={[["G02", "G02"], ["G03", "G03"]]} />
        <Przyciski label="Głowica" v={glowica} set={setGlowica} items={[["tylna", "tylna"], ["przednia", "przednia"]]} />
        <dl className="mht-dl">
          <div><dt>Blok</dt><dd><code>{l.blok}</code></dd></div>
          <div><dt>Łuk w układzie osi</dt><dd>{zegar(kod)}</dd></div>
          <div><dt>Łuk na tym widoku</dt><dd>{zegar(kod, !tylna)}</dd></div>
          <div><dt>Wynik</dt><dd className={l.dobrze ? undefined : "t-bad"}><b>{WYNIK[l.skutek]}</b></dd></div>
        </dl>
        <p className={`t83-dna${l.dobrze ? "" : " t-bad"}`} aria-live="polite">{l.dobrze ? (tylna ? "Kod daje łuk z rysunku. Zmień głowicę na przednią i sprawdź, że blok pozostaje taki sam." : "Kod pozostaje taki sam jak przy głowicy tylnej, chociaż z miejsca operatora łuk wygląda na odwrotny.")
          : l.skutek === "zostaje" ? "Punkty i promień są poprawne, ale łuk jest wygięty w przeciwną stronę. Nóż omija naroże i zostawia w nim materiał." : "Punkty i promień są poprawne, ale łuk jest wygięty w przeciwną stronę. Nóż usuwa materiał, który powinien pozostać na krawędzi."}</p>
        <div className="ia-akcje"><Odtworz play={play} set={(v) => { if (v) od0(); setPlay(v); }} /><Przywroc /></div>
      </div>}>
      {(c) => <g ref={ref}>
        <path d={`${d(kontur)}L${X(ZL)} ${Y(SPOD)}L${X(ZP)} ${Y(SPOD)}Z`} className="walek" />
        <path d={d(kontur)} className="p-con" fill="none" />
        {!l.dobrze && <path d={`${d(a)}${d([...punktyLuku(wzor)].reverse()).replace("M", "L")}Z`} className="p-fill-bad" />}
        {ruch === "do-uchwytu" && <g opacity={0.55}><Noz typ="wykanczajacy" tip={[X(P[0]), Y(P[1])]} s={m.u} dl={9} kraw={0} przod={!tylna} /></g>}
        <path d={d([start, wPierwszym ? a[0] : b[0]])} className="p-cut thick" />
        <path d={d(wPierwszym ? [a[24], b[0]] : [b[24], a[0]])} className="p-cut thick" />
        <path d={d([wPierwszym ? b[24] : a[24], koniec])} className="p-cut thick" markerEnd={c.a("cut")} />
        <path d={d(b)} className="p-arc" fill="none" />
        <path d={d(a)} className={l.dobrze ? "p-arc thick" : "p-bad thick"} fill="none" markerEnd={c.a(l.dobrze ? "arc" : "bad")} />
        <Pt x={X(l.a[0])} y={Y(l.a[1])} label={op(l.a)} pos={przy(l.a)} cls="t-mono t-sm" />
        <Pt x={X(l.b[0])} y={Y(l.b[1])} label={op(l.b)} pos={przy(l.b)} cls="t-mono t-sm t-b" />
        <Pt x={X(P[0])} y={Y(P[1])} dot="pt-acc" />
        <line x1={X(ZL)} x2={X(ZL)} y1={Y(28)} y2={Y(32.5)} className="p-dim" markerEnd={c.a("dim")} /><T x={X(ZL) + 7} y={Y(31.5) + 4} cls="t-sm t-b">X+</T>
        <line x1={X(ZL)} x2={X(ZL + 5)} y1={Y(28)} y2={Y(28)} className="p-dim" markerEnd={c.a("dim")} /><T x={X(ZL + 5) + 4} y={Y(28) + 4} cls="t-sm t-b">Z+</T>
        {!tylna && <T x={180} y={252} anchor="middle" cls="t-sm t-mut">strona operatora</T>}
      </g>}
    </Fig>
  );
}
export default zPrzykladem(Kierunek);
