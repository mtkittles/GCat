"use client";

import { useState } from "react";
import { Fig, T } from "@/components/fig";
import { MATERIALY, STATUS_OPIS, vcOf, vcStatus } from "@/lib/materialy";
import { Odtworz, Przyciski, useClock } from "./interaktywne-obliczenia";
import { Pytanie } from "./interaktywne-przedmiot";

/*
  Dział Materiały, raport 01–09 (E5): 09.01 — od oznaczenia na rysunku do wiersza tabeli i ćwiczenie z Inconelem 718,
  09.02 — ćwiczenie z twardością wałka 42CrMo4. Liczby z `src/lib/materialy.ts` (te same co panel i kalkulator).
*/

type Stan = "wyz" | "ulep" | "nie";
const STANY: [Stan, string][] = [["wyz", "Wyżarzona, ok. 200 HB"], ["ulep", "Ulepszona, ok. 300 HB"], ["nie", "Nie znam stanu"]];
const WIERSZ: Record<Stan, { stan: string; grupa: string; ok: boolean }> = {
  wyz: { stan: "wyżarzona, ok. 200 HB", grupa: "grupa 6", ok: true },
  ulep: { stan: "ulepszona, ok. 300 HB", grupa: "grupa 8", ok: true },
  nie: { stan: "nie wiadomo", grupa: "brakuje danych", ok: false },
};

/** 09.01: rysunek → stan i twardość → litera ISO 513 → wiersz tabeli ISCAR; podświetlenie przechodzi po łańcuchu. */
export function MaterialWiersz() {
  const [s, setS] = useState<Stan>("ulep");
  const [ref, t, play, setPlay] = useClock(true, true);
  const w = WIERSZ[s];
  const krok = play ? Math.floor(t / 1.1) % 5 : 4;
  const box = (i: number, x: number, h1: string, h2: string, zly = false) => {
    const on = krok >= i + 1 || !play;
    return (
      <g key={i}>
        <rect x={x} y={56} width={78} height={70} rx={6} className={zly ? "mz-on" : on ? "p-fill-acc" : "holder"} opacity={on ? 1 : 0.5} />
        <rect x={x} y={56} width={78} height={70} rx={6} className={on ? "p-acc" : "p-con"} fill="none" />
        <T x={x + 39} y={78} anchor="middle" cls="t-sm t-mut">{h1}</T>
        <T x={x + 39} y={100} anchor="middle" cls="t-b">{h2}</T>
      </g>
    );
  };
  const xs = [6, 94, 182, 270];
  return (
    <Fig id="tmw" title="Od oznaczenia do wiersza w tabeli" h={176}
      legend={[["acc", "krok, który już masz"], ["stock", "krok przed Tobą"]]}
      caption={<>Przykład 42CrMo4. Grupy ISCAR według VDI 3323 dla stali niskostopowej: wyżarzonej ok. 200 HB i ulepszonej ok. 300 HB, jak w panelu niżej.</>}
      notes={<div className="wzor-suwaki fig-ws fig-obok">
        <Przyciski label="Stan półfabrykatu" radio v={s} set={(v) => setS(v as Stan)} items={STANY} />
        <Odtworz play={play} set={setPlay} />
        <p className="t83-dna" aria-live="polite">{w.ok ? <>Stan {w.stan} prowadzi do wiersza: {w.grupa} w tabeli ISCAR. Teraz wybierz operację i narzędzie.</> : <>Bez stanu i twardości nie wybierzesz wiersza. Sprawdź świadectwo partii albo kartę operacji poprzedzającej.</>}</p>
      </div>}>
      {(c) => (
        <g ref={ref}>
          {box(0, xs[0], "rysunek", "42CrMo4")}
          {box(1, xs[1], "stan", s === "nie" ? "?" : s === "wyz" ? "200 HB" : "300 HB", s === "nie")}
          {box(2, xs[2], "ISO 513", "P")}
          {box(3, xs[3], "ISCAR", w.ok ? w.grupa.replace("grupa ", "gr. ") : "?", !w.ok)}
          {[0, 1, 2].map((i) => <line key={i} x1={xs[i] + 80} y1={91} x2={xs[i + 1] - 2} y2={91} className="p-con" markerEnd={c.a("dim")} />)}
          <T x={45} y={146} anchor="middle" cls="t-sm t-mut">gatunek</T>
          <T x={133} y={146} anchor="middle" cls="t-sm t-mut">świadectwo</T>
          <T x={221} y={146} anchor="middle" cls="t-sm t-mut">litera grupy</T>
          <T x={309} y={146} anchor="middle" cls="t-sm t-mut">numer wiersza</T>
        </g>
      )}
    </Fig>
  );
}

/** 09.01: Inconel 718 — toczenie ma zakres, wiercenie nie; skąd wziąć Vc. */
export function CwInconel() {
  const m = MATERIALY.find((x) => x.id === "inconel")!;
  const tz = vcOf(m, "tocz")!, sw = vcStatus(m, "wierc");
  const X = (v: number) => 110 + (Math.log10(v) - 1) / 2 * 230;
  return (
    <Fig id="tci" title="Inconel 718: toczenie i wiercenie" h={150}
      legend={[["acc", "zakres z tabeli"]]}
      caption={<>Dane z panelu: toczenie według tabeli {m.vc.tocz.narz}, wiercenie według tabeli IC908. Skala logarytmiczna, <i>v</i><sub>c</sub> [m/min].</>}
      notes={<div className="wzor-suwaki fig-ws fig-obok">
        <Pytanie q="Skąd weźmiesz prędkość do obliczenia obrotów wiertła?" dobra={1}
          odp={[`Z zakresu toczenia ${tz[0]}–${tz[1]} m/min`, "Z danych producenta dla konkretnego wiertła, materiału i warunków", "Ze środka zakresu innego materiału grupy S"]}
          wyj={(i) => i === 1 ? <>Zakres toczenia dotyczy innej operacji i innego narzędzia. Twardość 350 HB opisuje wybrany przykład. Gdy nie masz karty wiertła, zapisz brak danych zamiast liczby.</>
            : <>Zakres z tabeli dotyczy jednej operacji, jednego narzędzia i jednego materiału. Szukaj danych producenta dla konkretnego wiertła i warunków.</>} />
      </div>}>
      {() => (
        <g>
          {[10, 30, 100].map((v) => <g key={v}><line x1={X(v)} y1={36} x2={X(v)} y2={112} className="gr-min" /><T x={X(v)} y={128} anchor="middle" cls="t-tick">{v}</T></g>)}
          <T x={10} y={62} cls="t-b">toczenie</T>
          <rect x={X(tz[0])} y={54} width={X(tz[1]) - X(tz[0])} height={12} rx={6} className="mht-on" />
          <T x={X(tz[0]) - 4} y={64} anchor="end" cls="t-sm t-mono">{tz[0]}</T>
          <T x={X(tz[1]) + 4} y={64} cls="t-sm t-mono">{tz[1]}</T>
          <T x={10} y={98} cls="t-b">wiercenie</T>
          <T x={110} y={98} cls="t-sm t-b">{STATUS_OPIS[sw]}</T>
          <T x={340} y={144} anchor="end" cls="t-sm t-mut">vc [m/min]</T>
        </g>
      )}
    </Fig>
  );
}

/** 09.02: wałek 42CrMo4 — której twardości szukasz w katalogu przed toczeniem zgrubnym. */
export function CwTwardosc() {
  return (
    <Fig id="tct" title="Wałek 42CrMo4: której twardości szukasz?" h={160}
      legend={[["acc", "stan w chwili toczenia"], ["stock", "stan po obróbce cieplnej"]]}
      caption={<>Kolejność operacji w przykładzie: dostawa, toczenie zgrubne, obróbka cieplna, operacje wykańczające. Twardości przyjęte do ćwiczenia.</>}
      notes={<div className="wzor-suwaki fig-ws fig-obok">
        <Pytanie q="Rysunek podaje 50 HRC po końcowej obróbce cieplnej. Z której wartości skorzystasz przy toczeniu zgrubnym?" dobra={1}
          odp={["50 HRC z rysunku", "Twardość materiału w chwili skrawania, ze świadectwa i kart operacji", "Brakuje danych, więc biorę najtwardszy wiersz"]}
          wyj={(i) => i === 1 ? <>Toczysz przed obróbką cieplną, więc szukasz wiersza dla stanu dostawy, o ile nic go po drodze nie zmieniło. Jeśli go nie znasz, wskaż brakującą informację.</>
            : i === 0 ? <>50 HRC dotyczy części po późniejszej obróbce cieplnej, nie materiału pod nożem przy toczeniu zgrubnym.</>
            : <>Nie zgaduj wiersza. Gdy nie znasz stanu, zapisz, czego brakuje, i sprawdź świadectwo oraz karty operacji poprzedzających.</>} />
      </div>}>
      {(c) => {
        const kroki: [string, string, string, boolean][] = [["dostawa", "", "świadectwo", true], ["toczenie", "zgrubne", "wybór wiersza", true], ["obróbka", "cieplna", "", false], ["gotowa", "część", "rysunek: 50 HRC", false]];
        return (
          <g>
            {kroki.map(([a, a2, b, on], i) => {
              const x = 8 + i * 88;
              return (
                <g key={a}>
                  <rect x={x} y={50} width={80} height={44} rx={6} className={on ? "p-fill-acc" : "holder"} />
                  <rect x={x} y={50} width={80} height={44} rx={6} className={on ? "p-acc" : "p-con"} fill="none" />
                  <T x={x + 40} y={a2 ? 69 : 76} anchor="middle" cls="t-sm t-b">{a}</T>
                  {a2 && <T x={x + 40} y={83} anchor="middle" cls="t-sm t-b">{a2}</T>}
                  {b && <T x={x + 40} y={112} anchor="middle" cls={i === 1 ? "t-sm t-acc" : "t-sm t-mut"}>{b}</T>}
                  {i < 3 && <line x1={x + 81} y1={72} x2={x + 87} y2={72} className="p-con" markerEnd={c.a("dim")} />}
                </g>
              );
            })}
          </g>
        );
      }}
    </Fig>
  );
}
