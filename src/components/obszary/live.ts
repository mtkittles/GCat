"use client";
import { useEffect, useRef, useState, type RefObject } from "react";
import { useRuch } from "@/lib/ui/prefs";
import { stoi } from "@/lib/ui/wyjscie";

/*
  „Żywe” podglądy kart: ruch tylko gdy karta jest w widoku i strona widoczna, nigdy przy „ogranicz ruch” ani przy wyłączonym „Ruch”.
  CSS animuje elementy pod [data-live] (obszary.css), liczniki w JS dostają `live` z tego hooka.
*/
/** Czy element jest w widoku, bez względu na „ogranicz ruch”: dla ruchu, który użytkownik włącza sam przyciskiem. */
export function useWidok<T extends Element>(): [RefObject<T | null>, boolean] {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { rootMargin: "40px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, inView];
}
export function useLive<T extends Element>(): [RefObject<T | null>, boolean] {
  const [ref, inView] = useWidok<T>(), ruch = useRuch();
  return [ref, inView && ruch];
}

/** Licznik kroków co `ms`, tylko gdy `live`; zatrzymany zostaje na ostatnim kroku. */
export function useTicker(live: boolean, ms: number, n: number) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (!live) return;
    const t = setInterval(() => { if (!document.hidden) setI((x) => (x + 1) % n); }, ms);
    return () => clearInterval(t);
  }, [live, ms, n]);
  return i;
}

/** Zegar w sekundach dla podglądu sterowanego czasem: idzie tylko, gdy `live`, po powrocie na ekran rusza od miejsca, w którym stanął. */
export function useCzas(live: boolean): number {
  const [t, setT] = useState(0);
  useEffect(() => {
    if (!live) return;
    let raf = 0, last = performance.now();
    const krok = (now: number) => { const dt = Math.min(0.05, (now - last) / 1000); last = now; if (!stoi()) setT((x) => x + dt); raf = requestAnimationFrame(krok); };
    raf = requestAnimationFrame(krok);
    return () => cancelAnimationFrame(raf);
  }, [live]);
  return t;
}
