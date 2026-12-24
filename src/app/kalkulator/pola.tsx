"use client";
/* Wspólne pola i wyniki kalkulatorów (/kalkulator, /kalkulator/ugiecie, /kalkulator/rozszerzalnosc): walidacja wpisu, pole z jednostką, wynik, wzór z podstawieniem. */
import WzorPrzewijany from "@/components/WzorPrzewijany";
import { useEffect, useEffectEvent, useState } from "react";
import NumberFlow from "@number-flow/react";

export const pl = (v: number | string) => String(v).replace(".", ",");

export type Rule = { min: number; max: number; int?: boolean; minIncl?: boolean };

/** Sprawdza wpis: null = poprawny, tekst = komunikat do pokazania przy polu. */
export function check(raw: string, r: Rule): string | null {
  const t = raw.trim();
  if (t === "") return "Wpisz wartość.";
  if (!/^[0-9]*[.,]?[0-9]*$/.test(t) || t === "." || t === ",") return "To nie jest liczba.";
  const n = Number(t.replace(",", "."));
  if (!Number.isFinite(n)) return "To nie jest liczba.";
  if (r.int && !Number.isInteger(n)) return "Wpisz liczbę całkowitą.";
  if (r.minIncl ? n < r.min : n <= r.min) return r.min === 0 ? "Wartość musi być większa od zera." : `Najmniej ${String(r.min).replace(".", ",")}.`;
  if (n > r.max) return `Najwięcej ${String(r.max).replace(".", ",")}.`;
  return null;
}

/**
 * Pole liczbowe kalkulatora. Błędny wpis zostaje w polu (nie wraca do poprzedniej
 * wartości), komunikat pojawia się przy polu po opuszczeniu go, a wynik jest
 * oznaczany jako nieaktualny. Przecinek działa jak kropka. Podczas pisania
 * dozwolony jest wpis niekompletny („1,”), bez komunikatu.
 */
export function Field({ id, label, unit, value, onChange, rule, preset, onValid, table, pusty }: {
  id: string; label: string; unit?: string; value: number; onChange: (v: number) => void;
  rule: Rule; preset?: boolean; onValid: (id: string, ok: boolean) => void;
  /** wartość 0 pokazuj jako puste pole (brak wartości z tabeli) */
  pusty?: boolean;
  /** wartość z tabeli materiału; gdy pole ją nadpisuje, obok etykiety jest przycisk powrotu (onChange(0) = „weź z tabeli”) */
  table?: number;
}) {
  const show = (v: number) => (pusty && v === 0 ? "" : String(v).replace(".", ","));
  const [text, setText] = useState(show(value));
  const [focused, setFocused] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  // wartość zmieniona z zewnątrz (preset, zmiana materiału) — pole przyjmuje ją, o ile nie ma w nim błędu w trakcie edycji
  const [prev, setPrev] = useState(value);
  if (prev !== value) {
    setPrev(value);
    if (!focused && !err) setText(show(value));
  }
  // pole znika (zmiana trybu, powrót do przykładu) razem z błędnym wpisem, więc zabiera też swoje ostrzeżenie
  const zwolnij = useEffectEvent(() => onValid(id, true));
  useEffect(() => () => zwolnij(), []);
  const msgId = `${id}-msg`;
  return (
    <label className={`calc-field${err ? " is-invalid" : ""}`}>
      <span>{label}{preset && <em className="calc-preset" title="Wartość z tabeli dla wybranego materiału — orientacyjna">tabela</em>}
        {!preset && table !== undefined && (
          <button type="button" className="calc-preset is-back" title={`Wróć do wartości z tabeli: ${String(table).replace(".", ",")}`}
            aria-label={`${label}: wróć do wartości z tabeli`}
            onClick={(e) => { e.preventDefault(); setText(String(table).replace(".", ",")); setErr(null); onValid(id, true); onChange(0); }}>
            ↺ tabela
          </button>
        )}</span>
      <span className="calc-inp"><input
        type="text" inputMode="decimal" value={text} aria-label={unit ? `${label} [${unit}]` : label}
        aria-invalid={!!err} aria-describedby={err ? msgId : undefined}
        onFocus={(e) => { setFocused(true); e.currentTarget.select(); }}
        onBlur={() => {
          setFocused(false);
          const e = check(text, rule);
          setErr(e); onValid(id, !e);
          if (!e) onChange(Number(text.replace(",", ".")));
        }}
        onChange={(e) => {
          const raw = e.target.value;
          if (!/^[0-9]*[.,]?[0-9]*$/.test(raw)) return;
          setText(raw);
          const bad = check(raw, rule);
          onValid(id, !bad);
          if (!bad) { setErr(null); onChange(Number(raw.replace(",", "."))); }
        }} />{unit && <i aria-hidden="true">{unit}</i>}</span>
      {err && <small id={msgId} className="calc-err" role="alert">{err}</small>}
    </label>
  );
}

/* Wynik jak wyświetlacz DRO: cyfry stałej szerokości, zmiana wartości animowana (NumberFlow), przecinek dziesiętny. */
const NF = { useGrouping: false, maximumFractionDigits: 3 } as const;
export function Out({ label, value, unit, big, stale }: { label: string; value: string | number; unit: string; big?: boolean; stale?: boolean }) {
  return (
    <div className={`calc-out ${big ? "big" : ""}${stale ? " is-stale" : ""}`}>
      <div className="calc-out-l">{label}</div>
      <div className="calc-out-v">{stale ? "—" : typeof value === "number" ? <NumberFlow value={value} format={NF} locales="pl-PL" /> : value} <span>{unit}</span></div>
    </div>
  );
}
/* KaTeX (~270 KiB) ładowany osobno, dopiero w przeglądarce (SEO-08 cz. 3) — liczby i wyniki są od razu, wzory chwilę później. */
type TexFn = (typeof import("@/components/Wzor"))["tex"];
let texFn: TexFn | null = null;
let texP: Promise<void> | null = null;
const ladujTex = () => (texP ??= import("@/components/Wzor").then((m) => { texFn = m.tex; }));
function useTex(): TexFn | null {
  const [fn, setFn] = useState<TexFn | null>(null);
  useEffect(() => { let on = true; ladujTex().then(() => { if (on) setFn(() => texFn); }); return () => { on = false; }; }, []);
  return fn;
}

/** Wzór z podstawieniem (standard treści): pierwszy wiersz — wzór, drugi — liczby i wynik; skład KaTeX jak w ramce <Wzor>. */
export function Wz({ label, f, sub }: { label: string; f: string; sub: string }) {
  const tex = useTex();
  return (
    <div className="calc-wz">
      <div className="wzor-lab">{label}</div>
      {tex
        ? <WzorPrzewijany html={tex(`\\begin{aligned}${f} \\\\[0.4em] ${sub}\\end{aligned}`, true)} />
        : <div className="wzor-f is-wait" aria-busy="true" />}
    </div>
  );
}

/** Komunikat nad wynikami, gdy któreś pole ma błędny wpis. */
export function StaleNote({ show }: { show: boolean }) {
  return show ? <p className="calc-stale" role="status">Wynik nie jest aktualny — popraw pola zaznaczone na czerwono.</p> : null;
}
