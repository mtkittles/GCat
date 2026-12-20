// @vitest-environment happy-dom
/* Pola kalkulatorów: powrót do przykładu i zmiana trybu po błędnym wpisie (uwagi z przeglądu PR #300). */
import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, describe, expect, it, vi } from "vitest";
vi.mock("next/link", () => ({ default: ({ href, children }: { href: string; children: React.ReactNode }) => createElement("a", { href }, children) }));
vi.mock("@number-flow/react", () => ({ default: ({ value }: { value: number }) => createElement("span", null, String(value)) }));
import Ciecz from "@/app/kalkulator/ciecz/Ciecz";
import Rozszerzalnosc from "@/app/kalkulator/rozszerzalnosc/Rozszerzalnosc";
import Ugiecie from "@/app/kalkulator/ugiecie/Ugiecie";

(globalThis as Record<string, unknown>).IS_REACT_ACT_ENVIRONMENT = true;
(globalThis as Record<string, unknown>).IntersectionObserver = class { observe() {} disconnect() {} unobserve() {} };
const korzenie: Root[] = [];
afterEach(() => act(() => korzenie.splice(0).forEach((r) => r.unmount())));
const pokaz = (e: React.ReactElement) => { const el = document.createElement("div"), r = createRoot(el); document.body.append(el); korzenie.push(r); act(() => r.render(e)); return el; };
const klik = (el: HTMLElement, n: string) => act(() => [...el.querySelectorAll("button")].find((b) => b.textContent === n)!.click());
const pola = (el: HTMLElement) => [...el.querySelectorAll<HTMLInputElement>(".calc-inp input")];
/** Czyści pierwsze pole i opuszcza je, jak użytkownik. */
const wyczysc = (el: HTMLElement) => act(() => { const i = pola(el)[0]; i.dispatchEvent(new FocusEvent("focusin", { bubbles: true })); Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!.set!.call(i, ""); i.dispatchEvent(new Event("input", { bubbles: true })); });
const opusc = (el: HTMLElement) => act(() => { pola(el)[0].dispatchEvent(new FocusEvent("focusout", { bubbles: true })); });
const zepsuj = (el: HTMLElement) => { wyczysc(el); opusc(el); expect(el.querySelector(".calc-stale")).not.toBeNull(); expect(pola(el)[0].value).toBe(""); };
const zdrowy = (el: HTMLElement, v: string) => { expect(pola(el)[0].value).toBe(v); expect(el.querySelector(".calc-stale")).toBeNull(); expect(el.querySelector(".is-invalid")).toBeNull(); };

describe("błędny wpis w polu kalkulatora", () => {
  for (const [n, K] of [["ciecz", Ciecz], ["rozszerzalność", Rozszerzalnosc], ["ugięcie", Ugiecie]] as const)
    it(`${n}: powrót do przykładu przywraca też tekst w polu`, () => { const el = pokaz(createElement(K)), v = pola(el)[0].value; zepsuj(el); klik(el, "Wróć do przykładu"); zdrowy(el, v); });
  it("ciecz: zmiana trybu tam i z powrotem usuwa ostrzeżenie razem z błędnym wpisem", () => { const el = pokaz(createElement(Ciecz)), v = pola(el)[0].value; zepsuj(el); klik(el, "dolewka"); expect(el.querySelector(".calc-stale")).toBeNull(); klik(el, "nowa mieszanina"); zdrowy(el, v); });
  it("ugięcie: zmiana mocowania tam i z powrotem usuwa ostrzeżenie", () => {
    const el = pokaz(createElement(Ugiecie)), v = pola(el)[0].value, g = [...el.querySelectorAll<HTMLButtonElement>('[role="radiogroup"]')][0].querySelectorAll<HTMLButtonElement>("button");
    zepsuj(el); act(() => g[1].click()); expect(el.querySelector(".calc-stale")).toBeNull(); act(() => g[0].click()); zdrowy(el, v);
  });
});
