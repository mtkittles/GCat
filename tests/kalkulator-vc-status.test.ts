// @vitest-environment happy-dom
/* Raport 01–09, 09.01 (E5): kalkulator nie wstawia Vc bez danych w tabeli; pole i obroty czyszczą się przy zmianie operacji i materiału. */
import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, describe, expect, it, vi } from "vitest";
vi.mock("next/link", () => ({ default: ({ href, children }: { href: string; children: React.ReactNode }) => createElement("a", { href }, children) }));
vi.mock("@number-flow/react", () => ({ default: ({ value }: { value: number }) => createElement("span", null, String(value)) }));
import Calc from "@/app/kalkulator/Calc";

(globalThis as Record<string, unknown>).IS_REACT_ACT_ENVIRONMENT = true;
(globalThis as Record<string, unknown>).IntersectionObserver = class { observe() {} disconnect() {} unobserve() {} };
const korzenie: Root[] = [];
afterEach(() => { act(() => korzenie.splice(0).forEach((r) => r.unmount())); window.history.replaceState(null, "", "/"); });
const pokaz = () => { const el = document.createElement("div"), r = createRoot(el); document.body.append(el); korzenie.push(r); act(() => r.render(createElement(Calc))); return el; };
const zakladka = (el: HTMLElement, n: string) => act(() => [...el.querySelectorAll<HTMLElement>("button, [role=radio]")].find((b) => b.textContent === n)!.click());
const material = (el: HTMLElement, id: string) => act(() => { const s = el.querySelector<HTMLSelectElement>(".calc-presets select")!; Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, "value")!.set!.call(s, id); s.dispatchEvent(new Event("change", { bubbles: true })); });
const vc = (el: HTMLElement) => el.querySelector<HTMLInputElement>(".calc-inp input")!.value;
const obroty = (el: HTMLElement) => el.querySelector(".calc-out.big .calc-out-v")!.textContent!;

describe("kalkulator: Vc według statusu zakresu", () => {
  it("Inconel 718: toczenie ma Vc i obroty, wiercenie czyści pole i obroty", () => {
    const el = pokaz();
    material(el, "inconel");
    zakladka(el, "Toczenie");
    expect(vc(el)).toBe("35");
    expect(obroty(el)).not.toContain("—");
    zakladka(el, "Wiercenie");
    expect(vc(el)).toBe("");
    expect(obroty(el)).toContain("—");
    expect(el.textContent).toContain("Brak danych w tej tabeli");
  });
  it("miedź i mosiądz przy wierceniu: to samo; powrót do stali przywraca wartość z tabeli", () => {
    const el = pokaz();
    zakladka(el, "Wiercenie");
    for (const id of ["copper", "brass"]) {
      material(el, id);
      expect(vc(el)).toBe("");
      expect(obroty(el)).toContain("—");
    }
    material(el, "c45");
    expect(vc(el)).toBe("95");
    expect(obroty(el)).not.toContain("—");
  });
  it("wejście z panelu ?mat=inconel&op=drill: pole puste od razu", () => {
    window.history.replaceState(null, "", "/kalkulator?mat=inconel&op=drill");
    const el = pokaz();
    expect(vc(el)).toBe("");
    expect(el.textContent).toContain("Brak danych w tej tabeli");
  });
  it("odczyt niepewny (GJS-500, wiercenie): bez automatycznego podstawienia", () => {
    const el = pokaz();
    zakladka(el, "Wiercenie");
    material(el, "ggg50");
    expect(vc(el)).toBe("");
    expect(el.textContent).toContain("Odczyt niepewny");
  });
});
