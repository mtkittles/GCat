// @vitest-environment happy-dom
/* Animacja próby zużycia: pauza zostaje w swojej minucie (uwaga z przeglądu PR #302). */
import { act, createElement } from "react";
import { createRoot } from "react-dom/client";
import { expect, it } from "vitest";
import { WearTest } from "@/components/technologia/interaktywne-zuzycie";

(globalThis as Record<string, unknown>).IS_REACT_ACT_ENVIRONMENT = true;
// rysunek „w widoku”, żeby zegar ruszył
(globalThis as Record<string, unknown>).IntersectionObserver = class { constructor(private f: (e: { isIntersecting: boolean }[]) => void) {} observe() { this.f([{ isIntersecting: true }]); } disconnect() {} unobserve() {} };

it("próba: pauza nie pokazuje przyszłych pomiarów, ruch rusza dalej od tej samej minuty", async () => {
  const el = document.createElement("div"), r = createRoot(el); document.body.append(el); act(() => r.render(createElement(WearTest)));
  const klik = (n: string) => act(() => [...el.querySelectorAll("button")].find((b) => b.textContent === n)!.click()), pkt = () => el.querySelectorAll(".zpk").length, czekaj = (ms: number) => act(() => new Promise<void>((ok) => { setTimeout(ok, ms); }));
  expect(pkt()).toBe(5); klik("Odtwórz ruch"); expect(pkt()).toBe(0);
  for (let i = 0; i < 40 && pkt() < 2; i++) await czekaj(60);
  klik("Zatrzymaj ruch"); const n = pkt(); expect(n).toBeGreaterThanOrEqual(2); expect(n).toBeLessThan(5); expect(el.querySelector(".ws-wynik")!.textContent).toBe("Nie zarejestrowano osiągnięcia progu.");
  act(() => el.querySelector<HTMLButtonElement>('[aria-label="pomiar po 2 min"]')!.click()); expect(pkt()).toBe(n - 1);
  klik("Odtwórz ruch"); expect(pkt()).toBe(n - 1); klik("Od początku"); expect(pkt()).toBe(5);
  act(() => r.unmount());
});
