"use client";
import { useEffect, useRef, useState } from "react";

/** Pole wzoru: gdy wzór jest szerszy niż ekran, dostaje fokus, żeby dało się go przewinąć z klawiatury (raport 01–09, próba T21). */
export default function WzorPrzewijany({ html }: { html: string }) {
  const ref = useRef<HTMLDivElement>(null), [szeroki, setSzeroki] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const licz = () => setSzeroki(el.scrollWidth > el.clientWidth + 1);
    const o = new ResizeObserver(licz); o.observe(el); licz();
    return () => o.disconnect();
  }, [html]);
  return <div ref={ref} className="wzor-f" {...(szeroki ? { tabIndex: 0, role: "group", "aria-label": "Wzór, przewiń w bok" } : {})} dangerouslySetInnerHTML={{ __html: html }} />;
}
