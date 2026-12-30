"use client";
import Link from "next/link";
import { useEffect, useId, useRef, useState, useLayoutEffect } from "react";
import type { Found } from "./Term";

/*
  Dymek pojęcia (część kliencka). Dane hasła (`found`) wyszukuje `Term.tsx` — na stronie renderowanej
  na serwerze słownik i karty kodów nie trafiają do JS przeglądarki (SEO-08).
  Pojęcie z podpowiedzią. Kliknięcie odsłania krótkie wyjaśnienie
  bez opuszczania artykułu, a odnośnik prowadzi do pełnego hasła
  w słowniku albo do karty kodu.
  `span` z rolą przycisku, a nie `button`: przycisk jest dla przeglądarki jednym klockiem, więc wiersz łamał się tuż przy
  nim mimo twardej spacji („Kod | G42”), a dłuższe hasło przechodziło w całości do następnego wiersza.
*/

export default function TermPop({ found, children }: { found: Found; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLSpanElement>(null);
  const pop = useRef<HTMLSpanElement>(null);
  const id = useId();

  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => { if (box.current && !box.current.contains(e.target as Node)) setOpen(false); };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("mousedown", onDoc); document.removeEventListener("keydown", onKey); };
  }, [open]);

  // dymek nie wychodzi poza ekran: przy prawej krawędzi przesuwa się w lewo
  useLayoutEffect(() => {
    const el = pop.current;
    if (!open || !el) return;
    el.style.removeProperty("left");
    const r = el.getBoundingClientRect();
    const over = r.right - (document.documentElement.clientWidth - 8);
    if (over > 0) el.style.left = `${-Math.min(over, r.left - 8)}px`;
  }, [open]);

  return (
    <span className="term-wrap" ref={box}>
      <span role="button" tabIndex={0} className="term" aria-expanded={open} aria-controls={id} onClick={() => setOpen((v) => !v)}
        onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setOpen((v) => !v); } }}>
        {children}
      </span>
      {open && (
        <span className="term-pop" id={id} role="tooltip" ref={pop}>
          <span className="term-kind">{found.kind}</span>
          <strong>{found.title}</strong>
          <span className="term-def">{found.text}</span>
          {/* „Code Peek”: skrócona składnia obu sterowań bez opuszczania lekcji (pierwsze linie z karty kodu) */}
          {found.syntax && (
            <span className="term-syn">
              <span><small>Fanuc</small><code>{found.syntax.fanuc}</code></span>
              <span><small>Sinumerik</small><code>{found.syntax.sinumerik}</code></span>
            </span>
          )}
          <Link href={found.href} className="term-link" onClick={() => setOpen(false)}>
            {found.kind === "kod" ? "Otwórz kartę kodu" : "Otwórz w słowniku"} ›
          </Link>
        </span>
      )}
    </span>
  );
}
