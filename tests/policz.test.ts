// @vitest-environment happy-dom
/* Widżety „Policz i sprawdź od razu”: liczby kontrolne z raportu 01, wyjaśnienie błędnego wpisu, obliczenia. */
import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, expect, it, vi } from "vitest";
vi.mock("next/link", () => ({ default: ({ href, children }: { href: string; children: React.ReactNode }) => createElement("a", { href }, children) }));
vi.mock("@number-flow/react", () => ({ default: ({ value }: { value: number }) => createElement("span", null, String(value)) }));
import Policz from "@/components/pulpit/Policz";

(globalThis as Record<string, unknown>).IS_REACT_ACT_ENVIRONMENT = true;
(globalThis as Record<string, unknown>).IntersectionObserver = class { observe() {} disconnect() {} unobserve() {} };
const korzenie: Root[] = [];
afterEach(() => act(() => korzenie.splice(0).forEach((r) => r.unmount())));
const pokaz = (e: React.ReactElement) => { const el = document.createElement("div"), r = createRoot(el); document.body.append(el); korzenie.push(r); act(() => r.render(e)); return [...el.querySelectorAll<HTMLElement>(".pl-k")]; };
const wpisz = (k: HTMLElement, nr: number, v: string) => act(() => { const i = k.querySelectorAll<HTMLInputElement>(".pl-pole input")[nr]; Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!.set!.call(i, v); i.dispatchEvent(new Event("input", { bubbles: true })); });
const karty = () => pokaz(createElement(Policz, { kody: [] }));
it("obroty: ⌀20 daje 1910 i 382, zero wyłącza wynik i wyjaśnia przyczynę", () => {
  const k = karty()[1];
  wpisz(k, 1, "20"); expect(k.querySelector(".pl-obl")!.textContent).toMatch(/1910.*382/);
  wpisz(k, 1, "0"); expect(k.querySelector(".pl-blad")!.textContent).toBe("Musi być większe od zera."); expect(k.querySelector(".pl-obl")).toBeNull();
  wpisz(k, 1, ""); expect(k.querySelector(".pl-blad")!.textContent).toBe("Wpisz liczbę.");
});
it("otwór: ⌀0,100 zgodny przy 0,100 i niezgodny przy 0,099; bez tolerancji nie ma punktu ani oceny", () => {
  const k = karty()[2];
  expect(k.querySelector(".pl-obl")!.textContent).toContain("⌀0,100");
  wpisz(k, 2, "0,1"); expect(k.textContent).toMatch(/Ocena\s*zgodny/);
  wpisz(k, 2, "0,099"); expect(k.textContent).toContain("niezgodny");
  wpisz(k, 2, "0"); expect(k.querySelector(".pl-pkt")).toBeNull(); expect(k.textContent).not.toContain("zgodny");
});
