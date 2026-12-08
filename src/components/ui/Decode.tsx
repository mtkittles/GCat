"use client";
import { useEffect, useRef } from "react";

/*
  Tekst „dekodujący się” (B2) — jak wyświetlacz sterowania przy starcie: przez ~0,35 s znaki przewijają się,
  a potem od lewej stają na swoich miejscach. Tylko przy pojawieniu się na ekranie (i przy zmianie tekstu),
  wyłączone przy „ogranicz ruch”. Do czcionki o stałej szerokości (kody, odczyty) — szerokość się nie zmienia.
  Jeden węzeł tekstu (SEO-01: wcześniej warstwa aria-hidden + sr-only dawały w nagłówku „G00G00”); na czas animacji
  tekst jest aria-hidden, potem czytnik ekranu i robot widzą gotowy kod.
*/
const POOL = "0123456789GMXYZ";

export default function Decode({ text, className, ms = 360 }: { text: string; className?: string; ms?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.textContent = text;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const run = () => {
      const t0 = performance.now();
      el.setAttribute("aria-hidden", "true");
      const step = (now: number) => {
        const p = (now - t0) / ms;
        if (p >= 1) { el.textContent = text; el.removeAttribute("aria-hidden"); return; }
        const fixed = Math.floor(p * p * text.length);
        let out = "";
        for (let i = 0; i < text.length; i++) {
          const c = text[i];
          out += i < fixed || c === " " || c === "\n" ? c : POOL[(Math.random() * POOL.length) | 0];
        }
        el.textContent = out;
        raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    };
    const io = new IntersectionObserver(([en]) => { if (en?.isIntersecting) { io.disconnect(); run(); } }, { threshold: 0.5 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); el.textContent = text; el.removeAttribute("aria-hidden"); };
  }, [text, ms]);
  return <span ref={ref} className={className}>{text}</span>;
}
