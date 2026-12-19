// @vitest-environment happy-dom
import { act, createElement, type ReactElement } from "react";
import { createRoot } from "react-dom/client";
import { describe, expect, it } from "vitest";
import { HolderBuilder, InsertBuilder, PocketCheck } from "@/components/technologia/interaktywne-plytki";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

/* Raport 05.01/05.06, test T08: zmiana wyboru zmienia kod, opis i wyjaśnienie; błąd TNMG 210408 nie wraca. */
describe("konfiguratory płytki i oprawki (klikanie)", () => {
  const klik = (box: HTMLElement, t: string) => act(() => { [...box.querySelectorAll("button")].find((b) => b.textContent?.startsWith(t))!.click(); });
  const render = (el: ReactElement) => { const box = document.createElement("div"); document.body.append(box); const root = createRoot(box); act(() => root.render(el)); return box; };
  it("płytka: C → T → C, W, T3, R", () => {
    const b = render(createElement(InsertBuilder)), kod = () => b.querySelector("dd")!.textContent;
    expect(kod()).toBe("CNMG 120408");
    klik(b, "T — "); expect(kod()).toBe("TNMG 220408");
    klik(b, "C — romb"); expect(kod()).toBe("CNMG 120408");
    klik(b, "W — "); expect(kod()).toBe("WNMG 080408");
    klik(b, "T3 — "); expect(kod()).toBe("WNMG 08T308");
    klik(b, "R — "); expect(kod()).toMatch(/^RNMG 12T300$/);
  });
  it("oprawka: kod tylko przy dodatnim κr′, osobny opis dla zera i wartości ujemnej", () => {
    const b = render(createElement(HolderBuilder)), kod = () => b.querySelector("dd")!.textContent;
    expect(kod()).toMatch(/^PCLNR 2525M12/);
    klik(b, "D — 55"); expect(kod()).toMatch(/^PDLNR 2525M15/);
    klik(b, "S — 90"); klik(b, "F — "); expect(kod()).toBe("kombinacja teoretyczna");
    expect(b.textContent).toMatch(/Brak dodatniego kąta/);
    klik(b, "P — "); expect(b.textContent).toMatch(/wchodzi w zarys/);
    klik(b, "H — "); expect(b.textContent).toMatch(/107,5°/);
  });
  it("gniazdo: niezgodne pole opisane słowami", () => {
    const b = render(createElement(PocketCheck));
    expect(b.textContent).not.toMatch(/niezgodne\b.*Wniosek/);
    klik(b, "CCMT"); expect(b.textContent).toMatch(/kąt przyłożenia.*niezgodne/);
  });
});
