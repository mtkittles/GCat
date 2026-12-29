"use client";
import { useEffect, useRef, useState, type RefObject } from "react";
import type { EtykietaR } from "./scena-relacje";

/* Życie modelu 3D w artykule: three.js po wejściu w widok, motyw, etykiety w DOM po każdej klatce, sprzątanie; przejazd po „Odtwórz”. */
export interface ScenaM { reset(): void; motyw(): void; etykiety(): EtykietaR[]; zwolnij(): void }
export type StanM = "czeka" | "laduje" | "gotowa" | "brak";

/** `laduj` musi być stałą spoza komponentu albo z useCallback. `opis` — napis wartości tolerancji przy polu. */
export function useModel3D<S extends ScenaM>(laduj: (w: HTMLElement, po: () => void) => Promise<S | null>, opis: string): { box: RefObject<HTMLDivElement | null>; et: RefObject<HTMLDivElement | null>; scena: RefObject<S | null>; stan: StanM } {
  const box = useRef<HTMLDivElement>(null), et = useRef<HTMLDivElement>(null), scena = useRef<S | null>(null), napis = useRef(opis);
  const [stan, setStan] = useState<StanM>("czeka");
  useEffect(() => { napis.current = opis; }, [opis]);
  useEffect(() => {
    const w = box.current; if (!w) return;
    let zywy = true;
    const ustaw = (l: EtykietaR[]) => {
      const h = et.current; if (!h) return;
      while (h.children.length < l.length) h.appendChild(document.createElement("span"));
      [...h.children].forEach((n, i) => {
        const e = l[i], x = n as HTMLElement; x.hidden = !e; if (!e) return;
        x.className = `t3d-e-${e.k}`; x.textContent = e.k === "t" ? napis.current : e.t;
        const p = Math.max(16, x.offsetWidth / 2 + 4);
        x.style.left = `${Math.min(w.clientWidth - p, Math.max(p, e.x))}px`; x.style.top = `${Math.min(w.clientHeight - 14, Math.max(14, e.y - (e.k === "t" ? 14 : 0)))}px`;
      });
    };
    const io = new IntersectionObserver(([x]) => {
      if (!x?.isIntersecting) return;
      io.disconnect(); setStan("laduje");
      laduj(w, () => { if (scena.current) ustaw(scena.current.etykiety()); }).then((n) => {
        if (!zywy) { n?.zwolnij(); return; }
        if (!n) { setStan("brak"); return; }
        scena.current = n; setStan("gotowa");
      }).catch(() => zywy && setStan("brak"));
    }, { rootMargin: "200px" });
    io.observe(w);
    const mo = new MutationObserver(() => scena.current?.motyw());
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => { zywy = false; io.disconnect(); mo.disconnect(); 
      // po wyjściu ze strony zwalnianie WebGL czeka, aż nowa treść wejdzie; przy podmianie modelu w miejscu od razu
      const s = scena.current; scena.current = null; if (!s) return; if (w.isConnected) s.zwolnij(); else window.setTimeout(() => s.zwolnij(), 700);
    };
  }, [laduj]);
  return { box, et, scena, stan };
}

/** Jeden przejazd pomiaru: s od 0 do 1, potem null. Przy ograniczonym ruchu od razu wynik. */
export function usePrzejazd(ms: number) {
  const [s, setS] = useState<number | null>(null), [mierzy, setMierzy] = useState(false);
  useEffect(() => {
    if (!mierzy) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { const k = requestAnimationFrame(() => { setS(null); setMierzy(false); }); return () => cancelAnimationFrame(k); }
    let t0 = 0, raf = 0;
    const k = (x: number) => { t0 ||= x; const u = Math.min(1, (x - t0) / ms); setS(u); if (u < 1) raf = requestAnimationFrame(k); else { setS(null); setMierzy(false); } };
    raf = requestAnimationFrame(k);
    return () => cancelAnimationFrame(raf);
  }, [mierzy, ms]);
  return { s, mierzy, przelacz: () => { setMierzy(!mierzy); if (mierzy) setS(null); } };
}
