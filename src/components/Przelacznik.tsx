import type { InputHTMLAttributes, ReactNode } from "react";

/*
  Przełącznik włącz/wyłącz (2026-12-29), jeden wygląd w całym serwisie: pigułka z gałką, która przeskakuje na sprężynie.
  Pole formularza zostaje prawdziwym <input>, więc działa z klawiatury i z czytnikiem. Style: src/app/kroki.css (.prz).
  Do wyboru kilku pozycji z listy (filtry, uprawnienia) służy zwykłe pole wyboru, nie przełącznik.
*/
export default function Przelacznik({ children, className = "", ...p }: { children?: ReactNode } & Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "role">) {
  const pole = <input type="checkbox" role="switch" className="prz" {...p} />;
  return children === undefined ? pole : <label className={`prz-w ${className}`}><span>{children}</span>{pole}</label>;
}
/** Sama grafika przełącznika do przycisku z role="switch". */
export const PrzelacznikZnak = ({ on, maly = false }: { on: boolean; maly?: boolean }) => <span className={`prz${maly ? " prz-m" : ""}`} data-on={on || undefined} aria-hidden />;
