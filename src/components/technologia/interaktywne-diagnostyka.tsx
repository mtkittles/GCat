"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import PasekRysunku from "@/components/PasekRysunku";
import { Fig, T } from "@/components/fig";
import { kieszen, objaw, OBJAWY, odpowiedz, PUSTY, sciezka, SCIANKI, tekst, walek, WALEK, wybierz, wynik, type Obrobka, type Stan, type Wynik } from "@/lib/diagnostyka";
import { Przyciski } from "@/components/sterowanie";
import { zOpisami } from "@/lib/opisy";

/* Diagnostyka (raport 01–09, 07.L10): pytania pojedynczo, „Nie wiem” w każdym, kontrola z wynikiem; dwa ćwiczenia. Logika: lib/diagnostyka.ts. */
const KEY = "gcat:diagnostyka:v1";
const pl = (x: number, d = 3) => x.toFixed(d).replace(".", ",");
const OBR: [Obrobka, string][] = [["t", "Toczenie"], ["f", "Frezowanie"]];
const WYN: [Wynik, string][] = [["potwierdzone", "Potwierdzone"], ["wykluczone", "Wykluczone"], ["brak", "Brak danych"]];

function Stop({ wroc }: { wroc: () => void }) {
  return (
    <div className="dg-krok" role="alert">
      <p className="dg-h">Przerwij obróbkę</p>
      <p>Postępuj zgodnie z procedurą stanowiska. Oględziny rób dopiero po bezpiecznym zatrzymaniu i zabezpieczeniu maszyny przed uruchomieniem.</p>
      <p>Do czasu wyjaśnienia nie wykonuj prób z innymi parametrami. Przekaż sprawę osobie odpowiedzialnej za stanowisko.</p>
      <div className="dg-nav"><button type="button" onClick={wroc}>Wróć do pytań</button></div>
    </div>
  );
}

export const Diagnoza = zOpisami("diagnoza", function Diagnoza() {
  const [s, setS] = useState<Stan>(PUSTY), [krok, setKrok] = useState(0), [stop, setStop] = useState(false), h = useRef<HTMLParagraphElement>(null), start = useRef(true);
  useEffect(() => {
    try { const v = JSON.parse(sessionStorage.getItem(KEY) || "null"); if (v?.s) { setS(v.s); setKrok(v.krok ?? 0); } } catch { /* bez zapisu */ }  
  }, []);
  useEffect(() => { try { sessionStorage.setItem(KEY, JSON.stringify({ s, krok })); } catch { /* bez zapisu */ } }, [s, krok]);
  useEffect(() => { if (start.current) { start.current = false; return; } h.current?.focus(); }, [krok, stop]);
  const ob = objaw(s.objaw), sc = sciezka(s), w = wynik(s), kroki = 2 + sc.pytania.length + (sc.kontrole ? 1 : 0), k = Math.min(krok, kroki - 1);
  const dalej = (n: Stan) => { setS(n); setKrok(k + 1); };
  const nav = (<div className="dg-nav">
    {k > 0 && <button type="button" onClick={() => setKrok(k - 1)}>Wstecz</button>}
    {k > 1 && <button type="button" onClick={() => setKrok(1)}>Zmień objaw</button>}
    {k > 0 && <button type="button" onClick={() => { setS(PUSTY); setKrok(0); }}>Zacznij od nowa</button>}
  </div>);
  let tresc;
  if (stop) tresc = <Stop wroc={() => setStop(false)} />;
  else if (k === 0) tresc = (<div className="dg-krok">
    <p className="dg-h" ref={h} tabIndex={-1}>Co zauważasz podczas obróbki?</p>
    <p>Wybierz rodzaj obróbki i zaznacz objaw. Kilka pytań pomoże Ci ustalić, co sprawdzić w pierwszej kolejności. Jeśli brakuje pomiaru, wybierz „Nie wiem”.</p>
    <Przyciski label="Rodzaj obróbki" radio v={s.o ?? ""} set={(o) => dalej(wybierz(s, { o: o as Obrobka }))} items={OBR} />
    <p className="dg-pomoc">Toczenie obejmuje też wytaczanie, a frezowanie powierzchnie płaskie, ścianki i kieszenie.</p>
  </div>);
  else if (k === 1) tresc = (<div className="dg-krok">
    <p className="dg-h" ref={h} tabIndex={-1}>Co widzisz? <span className="dg-o">{tekst({ t: "Toczenie", f: "Frezowanie" }, s.o!)}</span></p>
    <div className="dg-objawy" role="radiogroup" aria-label="Objaw">{OBJAWY.map((x) => <button key={x.id} type="button" role="radio" aria-checked={s.objaw === x.id} onClick={() => dalej(s.objaw === x.id ? s : wybierz(s, { objaw: x.id }))}>{x.t}</button>)}</div>
    {nav}
  </div>);
  else if (k < 2 + sc.pytania.length) {
    const p = sc.pytania[k - 2];
    tresc = (<div className="dg-krok">
      <p className="dg-licznik">{ob!.t} · pytanie {k - 1}</p>
      <p className="dg-h" ref={h} tabIndex={-1}>{tekst(p.t, s.o!)}</p>
      {p.pomoc && <p className="dg-pomoc">{tekst(p.pomoc, s.o!)}</p>}
      <Przyciski label={tekst(p.t, s.o!)} radio v={s.odp[p.id] ?? ""} set={(o) => dalej(odpowiedz(s, p.id, o))} items={p.opcje.map((o) => [o.id, o.t])} />
      {ob!.ryzyko && <p className="dg-ryzyko">Podejrzewasz poluzowanie albo pęknięcie narzędzia? <button type="button" onClick={() => setStop(true)}>Przerwij i zobacz, co zrobić</button></p>}
      {nav}
    </div>);
  } else {
    const reszta = w.lista.filter((x) => x !== w.biez && !s.wyniki[x.id]);
    tresc = (<div className="dg-krok" aria-live="polite">
      <p className="dg-licznik">{ob!.t}</p>
      {w.biez && <>
        <p className="dg-h" ref={h} tabIndex={-1}>Najbliższa kontrola: {w.biez.co.charAt(0).toLowerCase() + w.biez.co.slice(1)}</p>
        <p>{w.biez.dlaczego} Więcej: <Link href={w.biez.link[0]}>{w.biez.link[1]}</Link>.</p>
        <Przyciski label="Wynik kontroli" v="" set={(x) => setS({ ...s, wyniki: { ...s.wyniki, [w.biez!.id]: x as Wynik } })} items={WYN} />
        {reszta.length > 0 && <><p className="dg-k">Inne możliwe przyczyny</p><ul className="dg-lista">{reszta.map((x) => <li key={x.id}>{x.co}</li>)}</ul></>}
      </>}
      {w.potw && <>
        <p className="dg-h" ref={h} tabIndex={-1}>Potwierdzone: {w.potw.co.charAt(0).toLowerCase() + w.potw.co.slice(1)}</p>
        <p>Szczegóły i możliwe działania są w lekcji <Link href={w.potw.link[0]}>{w.potw.link[1]}</Link>. Zmieniaj jedną rzecz naraz i porównuj wynik w tym samym miejscu.</p>
      </>}
      {w.nierozstrzygniete && <>
        <p className="dg-h" ref={h} tabIndex={-1}>Nic nie zostało rozstrzygnięte</p>
        <p>Przekaż podsumowanie technologowi:</p>
        <ul className="dg-lista dg-pods">
          <li>Obróbka: {tekst({ t: "toczenie", f: "frezowanie" }, s.o!)}. Objaw: {ob!.t.toLowerCase()}.</li>
          {sc.pytania.map((p) => <li key={p.id}>{tekst(p.t, s.o!)} {p.opcje.find((o) => o.id === s.odp[p.id])?.t}.</li>)}
          {w.lista.map((x) => <li key={x.id}>{x.co}: {WYN.find(([v]) => v === s.wyniki[x.id])?.[1].toLowerCase()}.</li>)}
        </ul>
      </>}
      {w.lista.some((x) => s.wyniki[x.id]) && <><p className="dg-k">Sprawdzone</p><ul className="dg-lista">{w.lista.filter((x) => s.wyniki[x.id]).map((x) => <li key={x.id}>{x.co}: <b>{WYN.find(([v]) => v === s.wyniki[x.id])?.[1].toLowerCase()}</b> <button type="button" className="dg-cofnij" onClick={() => { const n = { ...s.wyniki }; delete n[x.id]; setS({ ...s, wyniki: n }); }}>zmień</button></li>)}</ul></>}
      {w.braki.length > 0 && <><p className="dg-k">Brakujące dane</p><ul className="dg-lista">{w.braki.map((b) => <li key={b}>{b}</li>)}</ul></>}
      {nav}
    </div>);
  }
  return (
    <figure className="fig dg" aria-label="Rozpoznaj problem">
      <PasekRysunku title="Rozpoznaj problem" skala={false} />
      <div className="dg-body">{tresc}{!stop && k === 0 && <p className="dg-ryzyko">Grozi niebezpieczeństwo, coś się poluzowało albo pękło narzędzie? <button type="button" onClick={() => setStop(true)}>Przerwij i zobacz, co zrobić</button></p>}</div>
      <figcaption>Narzędzie podpowiada kolejność kontroli. Nie zastępuje procedury stanowiska ani decyzji technologa. Odpowiedzi zostają do zamknięcia karty przeglądarki.</figcaption>
    </figure>
  );
});

/* ================= ćwiczenie 1: średnica wałka ================= */
const YW = (d: number) => Math.round((196 - (d - 29.97) * 2800) * 10) / 10, XW = (i: number) => 92 + i * 70;
export function WalekCwiczenie() {
  const [tab, setTab] = useState(false), [q1, setQ1] = useState(""), [q2, setQ2] = useState(""), [q3, setQ3] = useState(""), r = walek();
  return (
    <Fig id="dgw" title="Ćwiczenie: średnica rośnie w serii" h={232}
      legend={[["s2", "wynik pomiaru"], ["bad", "granice tolerancji"]]}
      caption={<>Przypadek szkoleniowy. Średnica ⌀30,000 ± 0,020 mm, dane dydaktyczne. Rysunek nie przedłuża trendu poza ostatni pomiar.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <p className="mz-q">Średnica rośnie. Ostatni pomiar jest o {pl(r.doGranicy)} mm poniżej górnej granicy. Sprawdź wynik według planu kontroli przed decyzją o kontynuacji serii.</p>
        <div className="ia-akcje"><button type="button" className="ia-play" aria-pressed={tab} onClick={() => setTab(!tab)}>{tab ? "Ukryj tabelę" : "Pokaż jako tabelę"}</button></div>
        {tab && <table className="dg-tab"><caption>Wyniki pomiaru średnicy</caption><thead><tr><th scope="col">Część</th><th scope="col">Średnica, mm</th><th scope="col">Do górnej granicy, mm</th></tr></thead><tbody>{WALEK.wyniki.map((x, i) => <tr key={i}><td>{i + 1}</td><td>{pl(x)}</td><td>{pl(r.gorna - x)}</td></tr>)}</tbody></table>}
        <p className="dg-k">1. Czy pomiary wykonano tą samą metodą, w tym samym przekroju i w porównywalnych warunkach cieplnych?</p>
        <Przyciski label="Pytanie 1" radio v={q1} set={(v) => { setQ1(v); setQ2(""); setQ3(""); }} items={[["tak", "Tak"], ["nie", "Nie"], ["nw", "Nie wiem"]]} />
        {(q1 === "nie" || q1 === "nw") && <p className="t83-dna">Ustal warunki i powtórz pomiar zgodnie z planem kontroli. Dalsze pytania mają sens dla porównywalnych wyników. <button type="button" className="dg-cofnij" onClick={() => setQ1("tak")}>Pomiar powtórzony, wyniki te same</button></p>}
        {q1 === "tak" && <>
          <p className="dg-k">2. Czy w tym czasie wprowadzono korekcję albo zmieniono zamocowanie?</p>
          <Przyciski label="Pytanie 2" radio v={q2} set={(v) => { setQ2(v); setQ3(""); }} items={[["tak", "Tak"], ["nie", "Nie"], ["nw", "Nie wiem"]]} />
          {q2 === "tak" && <p className="t83-dna">Powiąż zmianę z numerami części i sprawdź, czy przebieg zmienił się po niej.</p>}
          {q2 === "nw" && <p className="t83-dna">Sprawdź historię zmian na stanowisku. <button type="button" className="dg-cofnij" onClick={() => setQ2("nie")}>Historia sprawdzona, bez zmian</button></p>}
        </>}
        {q1 === "tak" && q2 === "nie" && <>
          <p className="dg-k">3. Trend się potwierdza. Co pokazuje porównanie ostrza ze zdjęciem odniesienia i z czasem skrawania?</p>
          <Przyciski label="Pytanie 3" radio v={q3} set={setQ3} items={[["wiecej", "Zużycie większe"], ["jak", "Bez zmian"], ["nw", "Nie ma zdjęcia"]]} />
          {q3 && <p className="t83-dna" aria-live="polite">{q3 === "wiecej" ? "Trend może wynikać ze zużycia. O wymianie krawędzi albo korekcji decyduje procedura stanowiska, nie ten rysunek." : q3 === "jak" ? "Sprawdź wpływ temperatury układu, na przykład porównaj wyniki po przerwie i po rozgrzaniu." : "Zrób zdjęcie krawędzi ze skalą przy następnej kontroli i sprawdź wpływ temperatury."}</p>}
        </>}
      </div>}>
      {(c) => <g>
        {[r.gorna, r.dolna].map((g) => <g key={g}><line x1={60} x2={340} y1={YW(g)} y2={YW(g)} className="p-bad" strokeDasharray="6 4" /><T x={66} y={YW(g) - 6} cls="t-sm t-mono">{pl(g)}</T></g>)}
        <line x1={60} x2={340} y1={YW(30)} y2={YW(30)} className="p-ext" strokeDasharray="2 4" /><T x={340} y={YW(30) - 6} anchor="end" cls="t-sm t-mut">30,000</T>
        <path d={WALEK.wyniki.map((x, i) => `${i ? "L" : "M"}${XW(i)} ${YW(x)}`).join("")} className="p-s2" fill="none" />
        {WALEK.wyniki.map((x, i) => <g key={i}><circle cx={XW(i)} cy={YW(x)} r={5} className="p-fill-s2" /><T x={XW(i)} y={YW(x) + 20} anchor="middle" cls="t-sm t-mono">{pl(x)}</T></g>)}
        <line x1={XW(3) + 14} x2={XW(3) + 14} y1={YW(r.gorna)} y2={YW(r.ostatni)} className="p-con" markerStart={c.a("dim")} markerEnd={c.a("dim")} />
        <line x1={60} x2={60} y1={206} y2={34} className="ax" /><line x1={60} x2={346} y1={206} y2={206} className="ax" />
        {WALEK.wyniki.map((_, i) => <T key={i} x={XW(i)} y={222} anchor="middle" cls="t-tick">{i + 1}</T>)}<T x={346} y={222} anchor="end" cls="t-ax">część</T><T x={64} y={30} cls="t-ax">⌀, mm</T>
      </g>}
    </Fig>
  );
}

/* ================= ćwiczenie 2: ścianki kieszeni ================= */
const SC: Record<string, { x: number; y: number; w: number; h: number; tx: number; ty: number }> = {
  a: { x: 70, y: 40, w: 9, h: 160, tx: 56, ty: 124 }, b: { x: 79, y: 40, w: 202, h: 36, tx: 180, ty: 64 },
  c: { x: 281, y: 40, w: 30, h: 160, tx: 296, ty: 124 }, d: { x: 79, y: 164, w: 202, h: 36, tx: 180, ty: 188 },
};
export function KieszenCwiczenie() {
  const [q, setQ] = useState(""), [z, setZ] = useState<string[]>([]);
  const zmien = (id: string) => setZ((v) => (v.includes(id) ? v.filter((x) => x !== id) : [...v, id]));
  const wyn = q === "nw" ? kieszen(z) : q === "cienka" ? "cienka" : q === "wszystkie" ? "wszystkie" : null;
  return (
    <Fig id="dgk" title="Ćwiczenie: ślady w kieszeni po zmianie oprawki" h={236}
      legend={[["acc", "ścianka ze śladami"], "plyta"]}
      caption={<>Przypadek szkoleniowy. Widok z góry na kieszeń, grubość ścianek w milimetrach.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <p className="dg-k">Czy ślady występują na wszystkich ściankach?</p>
        <Przyciski label="Ślady na ściankach" radio v={q} set={(v) => { setQ(v); setZ([]); }} items={[["wszystkie", "Na wszystkich"], ["cienka", "Tylko na cienkiej"], ["nw", "Nie wiem"]]} />
        {q === "nw" && <fieldset className="dg-pola"><legend>Zaznacz ścianki ze śladami na gotowym przedmiocie</legend>{SCIANKI.map((s) => <label key={s.id}><input type="checkbox" checked={z.includes(s.id)} onChange={() => zmien(s.id)} />{s.t}, {s.g} mm</label>)}</fieldset>}
        {wyn && <div aria-live="polite">
          {wyn === "cienka" && <><p className="t83-dna">Sprawdź podparcie ścianki A i kierunek działania siły. Porównaj ją z grubszą ścianką obrabianą tym samym zestawem.</p><p className="t83-dna"><b>Występowanie śladów tylko na cienkiej ściance wskazuje, gdzie zacząć kontrolę. Sam rozstaw śladów nie wystarcza do rozpoznania drgań samowzbudnych.</b></p></>}
          {wyn === "wszystkie" && <p className="t83-dna">Porównaj wysięg z poprzednim ustawieniem. Skontroluj osadzenie i bicie oraz rozkład śladów zużycia na ostrzach.</p>}
          {wyn === "czesc" && <p className="t83-dna">Ślady są na części ścianek. Porównaj ich grubość, kolejność obróbki i miejsce wejścia narzędzia.</p>}
          <p className="t83-dna">Po każdej zmianie porównuj ten sam fragment ścianki i zapisz jedną zmianę naraz. Więcej: <Link href="/technologia/proces/sily-skrawania#wysieg">Siły skrawania</Link>, <Link href="/technologia/proces/drgania#kieszen">Drgania</Link>.</p>
        </div>}
      </div>}>
      {(c) => <g>
        {SCIANKI.map((s) => { const g = SC[s.id]; return <rect key={s.id} x={g.x} y={g.y} width={g.w} height={g.h} className="plyta" />; })}
        {SCIANKI.map((s) => { const g = SC[s.id], on = z.includes(s.id) || (q === "wszystkie") || (q === "cienka" && s.id === "a"); return <g key={s.id}>
          <rect x={g.x} y={g.y} width={g.w} height={g.h} className={on ? "dg-sc is-on" : "dg-sc"} onClick={() => q === "nw" && zmien(s.id)} aria-hidden />
          <T x={g.tx} y={g.ty} anchor="middle" cls="t-sm t-b">{s.id.toUpperCase()}</T>
        </g>; })}
        <T x={180} y={124} anchor="middle" cls="t-sm t-mut">kieszeń</T>
        {SCIANKI.map((s) => <T key={s.id} x={SC[s.id].tx} y={SC[s.id].ty + 14} anchor="middle" cls="t-sm t-mono">{s.g}</T>)}
        <T x={46} y={222} cls="t-sm t-mut">ścianka A ma 3 mm, pozostałe 10–12 mm</T>
      </g>}
    </Fig>
  );
}

