import type { CSSProperties, ReactNode } from "react";

/*
  Karta kroków (2026-12-29): wspólny wygląd zadań, ćwiczeń i próśb o zrobienie czegoś. Kropka stanu z krótkim zdaniem, oś z kółkiem,
  numerowane kroki, które się odhaczają, i na dole jeden mocny przycisk obok cichych. Style: src/app/kroki.css.
  Zielony znaczy „zrobione”, czerwony „do poprawy”, pomarańczowy ma tylko bieżący krok i oś.
*/
export type StanKroku = "zrobiony" | "teraz" | "dalej" | "blad";
export interface KrokKarty { t: ReactNode; stan: StanKroku; uwaga?: ReactNode }
export type TonKarty = "czeka" | "praca" | "gotowe" | "blad";

const SLOWO: Record<StanKroku, string> = { zrobiony: "zrobione", teraz: "teraz", dalej: "", blad: "do poprawy" };

export function ZnakKroku({ stan }: { stan: StanKroku }) {
  return (
    <svg viewBox="0 0 20 20" className="kk-zn" data-stan={stan} aria-hidden>
      <circle cx="10" cy="10" r="8" className="kk-zn-o" />
      <path d="M5.9 10.4l2.8 2.8 5.5-6" pathLength={1} className="kk-zn-ok" />
      <path d="M4.6 4.6l10.8 10.8" pathLength={1} className="kk-zn-zle" />
      <circle cx="10" cy="10" r="3.2" className="kk-zn-t" />
    </svg>
  );
}

/** Oś z podziałką co krok i kółkiem w miejscu, do którego doszła praca (`p` od 0 do 1). */
export function OsKrokow({ n, p, ton = "praca", mala = false }: { n: number; p: number; ton?: TonKarty; mala?: boolean }) {
  return (
    <div className={`kk-os${mala ? " is-mala" : ""}`} data-ton={ton} style={{ "--p": Math.min(1, Math.max(0, p)) } as CSSProperties} aria-hidden>
      <i className="kk-os-t" />{n <= 16 && Array.from({ length: n + 1 }, (_, i) => <i key={i} className="kk-os-k" style={{ "--i": i / n } as CSSProperties} />)}<i className="kk-os-p" /><i className="kk-os-g" />
    </div>
  );
}

export function GlowaKarty({ ton, tytul, opis, zywa = false }: { ton: TonKarty; tytul: ReactNode; opis?: ReactNode; zywa?: boolean }) {
  return (
    <div className="kk-g" data-ton={ton} role={zywa ? "status" : undefined}>
      <i className="kk-kr" aria-hidden /><div><p className="kk-tyt">{tytul}</p>{opis && <p className="kk-op">{opis}</p>}</div>
    </div>
  );
}

/** Lista kroków; `onKrok`: krok można odhaczyć samemu. */
export function ListaKrokow({ kroki, onKrok, label }: { kroki: readonly KrokKarty[]; onKrok?: (i: number) => void; label?: string }) {
  return (
    <ol className="kk-l" aria-label={label}>
      {kroki.map((k, i) => {
        const znak = <><span className="kk-n" aria-hidden>{i + 1}</span><ZnakKroku stan={k.stan} /></>;
        // treść kroku może mieć odnośniki, więc przyciskiem jest numer ze znakiem; dotknięcie reszty wiersza działa tak samo
        return (
          <li key={i} data-stan={k.stan} data-klik={onKrok ? "" : undefined} onClick={onKrok && ((e) => { if (!(e.target as Element).closest("a, button")) onKrok(i); })}>
            {onKrok ? <button type="button" className="kk-zk" aria-pressed={k.stan === "zrobiony"} aria-label={`Krok ${i + 1} zrobiony`} onClick={() => onKrok(i)}>{znak}</button> : <span className="kk-zk">{znak}</span>}
            <div className="kk-t">{k.t}{k.uwaga && <span className="kk-uw">{k.uwaga}</span>}{!onKrok && SLOWO[k.stan] && <span className="sr-only"> ({SLOWO[k.stan]})</span>}</div>
          </li>
        );
      })}
    </ol>
  );
}

export default function Kroki({ ton, tytul, opis, kroki, onKrok, p, zywa, przyciski, children, label, className = "" }: {
  ton: TonKarty; tytul: ReactNode; opis?: ReactNode; kroki: readonly KrokKarty[]; onKrok?: (i: number) => void; p?: number; zywa?: boolean; przyciski?: ReactNode; children?: ReactNode; label?: string; className?: string;
}) {
  const zrobione = kroki.filter((k) => k.stan === "zrobiony").length;
  return (
    <section className={`kk ${className}`} data-ton={ton} aria-label={label}>
      <GlowaKarty ton={ton} tytul={tytul} opis={opis} zywa={zywa} />
      {kroki.length > 1 && <OsKrokow n={kroki.length} p={p ?? zrobione / kroki.length} ton={ton} />}
      {kroki.length > 0 && <ListaKrokow kroki={kroki} onKrok={onKrok} />}
      {children}
      {przyciski && <div className="kk-prz">{przyciski}</div>}
    </section>
  );
}
