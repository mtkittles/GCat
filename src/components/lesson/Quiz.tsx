"use client";
import { useEffect, useId, useState, type ReactNode } from "react";
import { recordQuiz } from "@/lib/progress";
import type { Question } from "@/lib/lesson";
import { rich } from "@/components/RichKlient";
import { GlowaKarty, OsKrokow } from "@/components/Kroki";
import { PointGrid } from "./PointGrid";
import { optionOrder } from "@/lib/quizOrder";
import { podzielPytanie } from "@/lib/pytanie";

/*
  Test na koniec lekcji: jedno pytanie na ekranie, ocena od razu z wyjaśnieniem,
  na końcu wynik i możliwość powtórzenia błędnych. Wynik nie jest nigdzie zapisywany.
*/

const num = (s: string) => Number(s.trim().replace(",", ".").replace(/[−–]/g, "-"));
const same = (a: string, b: string) => {
  const x = num(a), y = num(b);
  if (a.trim() !== "" && !Number.isNaN(x) && !Number.isNaN(y)) return Math.abs(x - y) < 1e-9;
  return a.trim().toUpperCase() === b.trim().toUpperCase();
};

type Ans = number | number[] | string[] | [number, number] | null;

function grade(q: Question, a: Ans) {
  if (a === null) return false;
  if (q.kind === "choice") return a === q.answer;
  if (q.kind === "gap") return q.answers.every((acc, i) => acc.some((v) => same((a as string[])[i] ?? "", v)));
  if (q.kind === "token") return a === q.answer;
  if (q.kind === "bughunt") return a === q.answer;
  if (q.kind === "order") { const o = a as number[]; return o.length === q.answer.length && o.every((v, i) => v === q.answer[i]); }
  const p = a as [number, number]; return p[0] === q.target[0] && p[1] === q.target[1];
}

function GapInput({ template, values, onChange, disabled }: { template: string; values: string[]; onChange: (v: string[]) => void; disabled: boolean }) {
  const parts = template.split(/(\{\d+\})/);
  return (
    <div className="gap-line">
      {parts.map((p, i) => {
        const m = p.match(/^\{(\d+)\}$/);
        if (!m) return <span key={i}>{p}</span>;
        const k = Number(m[1]);
        return (
          <input key={i} inputMode="text" autoCapitalize="characters" spellCheck={false} autoComplete="off" aria-label={`Luka ${k + 1}`} disabled={disabled}
            value={values[k] ?? ""} onChange={(e) => { const v = [...values]; v[k] = e.target.value; onChange(v); }} />
        );
      })}
    </div>
  );
}

export default function Quiz({ questions, figs = {}, drill = false, progressKey }: { questions: Question[]; figs?: Record<string, ReactNode>; drill?: boolean; progressKey?: string }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const [order, setOrder] = useState(() => questions.map((_, i) => i));
  const [pos, setPos] = useState(0);
  const [ans, setAns] = useState<Ans>(null);
  const [checked, setChecked] = useState(false);
  const [wrong, setWrong] = useState<number[]>([]);
  const [score, setScore] = useState(0);

  const qi = order[pos];
  const q = questions[qi];

  // wynik pełnego testu trafia do postępu nauki (powtórka samych błędnych — nie)
  const finished = !q && !drill && !!progressKey && order.length === questions.length;
  useEffect(() => {
    if (finished && progressKey) recordQuiz(progressKey, score, order.length);
  }, [finished, progressKey, score, order.length]);

  const restart = (idx: number[]) => { setOrder(idx); setPos(0); setAns(null); setChecked(false); setWrong([]); setScore(0); };

  if (!q) {
    const total = order.length;
    return (
      <div className="quiz quiz-end">
        {drill ? <p className="quiz-drill-done">Zadania zakończone: {score} z {total} za pierwszym razem.</p> : <p className="quiz-score"><b>{score}</b> / {total}</p>}
        {!drill && <p>{score === total ? "Komplet. Możesz przejść dalej." : "Wróć do teorii przy pytaniach, które poszły źle, i spróbuj jeszcze raz."}</p>}
        <div className="quiz-actions">
          {wrong.length > 0 && <button type="button" className="kk-b is-glowny" onClick={() => restart(wrong)}>Powtórz błędne ({wrong.length})</button>}
          <button type="button" className="kk-c" onClick={() => restart(questions.map((_, i) => i))}>Cały test od nowa</button>
        </div>
      </div>
    );
  }

  const [opis, pytanie] = podzielPytanie(q.q);
  const ok = checked && grade(q, ans);
  const ready = q.kind === "order" ? Array.isArray(ans) && (ans as number[]).length === q.items.length : q.kind === "gap" ? Array.isArray(ans) && (ans as string[]).filter((v) => v?.trim()).length === q.answers.length : ans !== null;

  const check = () => {
    setChecked(true);
    if (grade(q, ans)) setScore((s) => s + 1); else setWrong((w) => [...w, qi]);
  };
  const next = () => { setPos(pos + 1); setAns(null); setChecked(false); };

  return (
    <div className="quiz">
      <div className="quiz-gora">
        <GlowaKarty ton={!checked ? "praca" : ok ? "gotowe" : "blad"} tytul={<>{drill ? "Zadanie" : "Pytanie"} {pos + 1} z {order.length}{q.review && <span className="chip">powtórka z {q.review}</span>}</>} />
        {order.length > 1 && <OsKrokow mala n={order.length} p={(pos + (checked ? 1 : 0)) / order.length} />}
      </div>
      <p className="quiz-q">{opis && <>{rich(opis)}{" "}</>}<span className={opis ? "quiz-pyt" : undefined}>{rich(pytanie)}</span></p>
      {(q.kind === "choice" || q.kind === "gap") && q.code && <pre tabIndex={0} className="syntax quiz-code">{q.code}</pre>}
      {q.kind === "choice" && q.fig && figs[q.fig]}
      {q.kind === "bughunt" && (
        <div className="bug-code" role="radiogroup" aria-label="Linie programu">
          {q.program.split("\n").map((line, i) => {
            const state = checked ? (i === q.answer ? "is-ok" : i === ans ? "is-bad" : "") : ans === i ? "is-sel" : "";
            return <div key={i}><button type="button" role="radio" aria-checked={ans === i} disabled={checked} className={state} onClick={() => setAns(i)}><span className="bug-n">{i + 1}</span><code>{line || " "}</code></button></div>;
          })}
        </div>
      )}

      {q.kind === "choice" && (
        <div className="quiz-opts" role="radiogroup">
          {optionOrder(q.q, q.options).map((i, pos) => {
            const o = q.options[i];
            const state = checked ? (i === q.answer ? "is-ok" : i === ans ? "is-bad" : "") : ans === i ? "is-sel" : "";
            return (
              <button key={i} type="button" role="radio" aria-checked={ans === i} disabled={checked}
                className={`quiz-opt ${state}`} onClick={() => setAns(i)}>
                <span className="quiz-letter">{"ABCDEF"[pos]}</span><span>{rich(o)}</span>
              </button>
            );
          })}
        </div>
      )}
      {q.kind === "gap" && (
        <GapInput template={q.template} values={(ans as string[]) ?? []} onChange={(v) => setAns(v)} disabled={checked} />
      )}
      {q.kind === "token" && (
        <div className="tok-line" role="radiogroup">
          {(q.block.includes("|") ? q.block.split("|").map((x) => x.trim()) : q.block.split(/\s+/)).map((w, i) => {
            const state = checked ? (i === q.answer ? "is-ok" : i === ans ? "is-bad" : "") : ans === i ? "is-sel" : "";
            return <button key={i} type="button" role="radio" aria-checked={ans === i} disabled={checked} className={`tok ${state}`} onClick={() => setAns(i)}>{w}</button>;
          })}
        </div>
      )}
      {q.kind === "order" && (() => {
        const seq = (ans as number[] | null) ?? [];
        const pool = q.items.map((_, i) => i).filter((i) => !seq.includes(i));
        return (
          <div className="ord">
            <ol className="ord-seq">
              {seq.length === 0 && <li className="ord-empty">Wybieraj elementy poniżej w kolejności wykonania.</li>}
              {seq.map((i, k) => {
                const st = checked ? (q.answer[k] === i ? "is-ok" : "is-bad") : "";
                return <li key={i}><button type="button" disabled={checked} className={`ord-item ${st}`} onClick={() => setAns(seq.filter((x) => x !== i))}>
                  <span className="ord-n">{k + 1}</span><code>{q.items[i]}</code></button></li>;
              })}
            </ol>
            {pool.length > 0 && (
              <div className="ord-pool">
                {pool.map((i) => <button key={i} type="button" className="tok" disabled={checked} onClick={() => setAns([...seq, i])}>{q.items[i]}</button>)}
              </div>
            )}
          </div>
        );
      })()}
      {q.kind === "point" && (
        <PointGrid id={`q${uid}${qi}`} title="Kliknij, aby zaznaczyć" picked={ans as [number, number] | null}
          onPick={(p) => setAns(p)} target={q.target} reveal={checked} locked={checked} />
      )}

      {checked && (
        <div role="status" className={`fb ${ok ? "is-ok" : "is-bad"}`}>
          <b>{ok ? "Dobrze." : "Nie tym razem."}</b>{" "}
          {!ok && q.kind === "order" && <>Poprawnie: {q.answer.map((i) => q.items[i]).join(" → ")}. </>}
          {!ok && q.kind === "gap" && <>Poprawnie: <code className="inline-code">{q.template.replace(/\{(\d+)\}/g, (_, k) => q.answers[+k][0])}</code>. </>}
          {rich(q.why)}
        </div>
      )}
      <div className="quiz-actions">
        {!checked
          ? <button type="button" className="kk-b is-glowny" disabled={!ready} onClick={check}>Sprawdź</button>
          : <button type="button" className="kk-b is-glowny" onClick={next}>{pos + 1 < order.length ? (drill ? "Następne zadanie" : "Następne pytanie") : (drill ? "Zakończ" : "Zobacz wynik")}</button>}
      </div>
    </div>
  );
}
