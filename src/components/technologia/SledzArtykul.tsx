"use client";
import { useEffect } from "react";
import { ostatni, zapiszOstatni } from "@/lib/ostatni-artykul";

/** Czytanie zaczyna się po 15 s albo po przewinięciu o ekran; samo wejście (także na kotwicę) i wyjście nie zapisuje artykułu. */
const PO_CZASIE = 15000, ROZRUCH = 1000;
/**
 * Zapamiętuje artykuł i ostatnią miniętą sekcję (SG-16: „Wróć do…” na stronie głównej). Gdy czytelnik dojdzie do źródeł,
 * artykuł uznajemy za przeczytany i wpis znika. Nic nie rysuje.
 */
export default function SledzArtykul({ href, title, sekcje }: { href: string; title: string; sekcje: { id: string; label: string }[] }) {
  useEffect(() => {
    let czyta = false, koniec = false, raf = 0, start = window.scrollY; const od = Date.now();
    const zapis = () => {
      raf = 0; if (!czyta || koniec) return;
      const zr = document.getElementById("zrodla");
      if (zr && zr.getBoundingClientRect().top < window.innerHeight) { koniec = true; if (ostatni()?.href === href) zapiszOstatni(null); return; }
      const s = sekcje.filter((x) => { const e = document.getElementById(x.id); return e && e.getBoundingClientRect().top < window.innerHeight * 0.4; }).at(-1), o = ostatni();
      if (o?.href !== href || o.hash !== (s?.id ?? "")) zapiszOstatni({ href, title, hash: s?.id ?? "", sekcja: s?.label ?? "", t: Date.now() });
    };
    const ruch = () => { if (Date.now() - od < ROZRUCH) start = window.scrollY; else if (Math.abs(window.scrollY - start) > window.innerHeight) czyta = true; if (!raf) raf = requestAnimationFrame(zapis); };
    const czas = window.setTimeout(() => { czyta = true; zapis(); }, PO_CZASIE);
    window.addEventListener("scroll", ruch, { passive: true });
    return () => { window.clearTimeout(czas); window.removeEventListener("scroll", ruch); if (raf) cancelAnimationFrame(raf); };
  }, [href, title, sekcje]);
  return null;
}
