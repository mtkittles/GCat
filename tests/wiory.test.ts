// @vitest-environment happy-dom
import { act, createElement, type ReactElement } from "react";
import { createRoot } from "react-dom/client";
import { describe, expect, it } from "vitest";
import Atlas from "@/components/wiory/Atlas";
import Quiz from "@/components/wiory/Quiz";
import { ChipGrid } from "@/components/technologia/interaktywne-wior";
import { katMerchanta, katScinania, siatka, speczenie, speczeniePrzekroju, type Pt } from "@/lib/wior-model";
import { ATLAS, filtruj, KSZTALTY_W, QUIZ, rzutWstegi, type KsztaltW } from "@/lib/wiory";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
(globalThis as { IntersectionObserver?: unknown }).IntersectionObserver ??= class { observe() {} disconnect() {} unobserve() {} };

/* Raport 01–09, paczka E1a (07.L01, L02): rachunki spęczenia, siatka, atlas wiórów i ćwiczenie „Rozpoznaj wiór” (próba T11). */
const render = (el: ReactElement) => { const box = document.createElement("div"); document.body.append(box); const root = createRoot(box); act(() => root.render(el)); return box; };
const guzik = (b: HTMLElement, t: string) => [...b.querySelectorAll<HTMLButtonElement>("button")].find((x) => x.textContent?.startsWith(t))!;
const klik = (b: HTMLElement, t: string) => act(() => guzik(b, t).click());
const pole = (p: Pt[]) => Math.abs(p.reduce((s, [x, y], i) => { const [u, v] = p[(i + 1) % p.length]; return s + x * v - u * y; }, 0)) / 2;

describe("model powstawania wióra", () => {
  it("wartości z raportu: Λh 2,50, φ 22,94°, ΛA 2,75, Merchant 35°", () => {
    expect(speczenie(0.2, 0.5)).toBeCloseTo(2.5, 10);
    expect(katScinania(0.2, 0.5, 10)).toBeCloseTo(22.94, 2);
    expect(speczeniePrzekroju(2.5, 1.1)).toBeCloseTo(2.75, 10);
    expect(1 / speczeniePrzekroju(2, 1.1)).toBeCloseTo(0.4545, 4);
    expect(katMerchanta(10, 30)).toBe(35);
  });
  it("siatka: kąt linii = φ, grubość wióra = T, pole oczka się nie zmienia", () => {
    for (const [h, t, g] of [[0.2, 0.5, 10], [0.12, 0.65, -8], [0.3, 0.32, 18], [0.2, 0.4, 0]]) {
      const H = h * 100, T = t * 100, A: Pt = [0, 0], m = siatka(A, H, T, g);
      expect((Math.atan2(-m.B[1], -m.B[0]) * 180) / Math.PI).toBeCloseTo(katScinania(h, t, g), 8);
      expect(Math.abs(m.B[0] * m.C + m.B[1] * m.S)).toBeCloseTo(T, 8);                    // odległość B od powierzchni natarcia
      const oczko = (q: number) => pole([m.punkt(0, q), m.punkt(0, q + 5), m.punkt(H, q + 5), m.punkt(H, q)]);
      expect(oczko(400)).toBeCloseTo(oczko(-900), 6);
    }
  });
  it("rysunek: suwak i powrót do przykładu", () => {
    const b = render(createElement(ChipGrid));
    expect(b.textContent).toContain("2,50"); expect(b.textContent).toContain("23°");
    expect(guzik(b, "Przywróć").getAttribute("aria-disabled")).toBe("true");
    klik(b, "II:"); expect(b.textContent).toContain("płynie po powierzchni natarcia");
  });
});

describe("atlas wiórów", () => {
  it("każdy kształt daje skończone ściany i mieści się w polu rysunku", () => {
    for (const k of Object.keys(KSZTALTY_W) as KsztaltW[]) {
      const s = rzutWstegi(k, 72, 120); expect(s.length, k).toBeGreaterThan(5);
      const l = s.flatMap((q) => q.d.match(/-?\d+(\.\d+)?/g)!.map(Number)); expect(l.every(Number.isFinite), k).toBe(true);
      for (let i = 0; i < l.length; i += 2) { expect(l[i]).toBeGreaterThanOrEqual(0); expect(l[i]).toBeLessThanOrEqual(120); expect(l[i + 1]).toBeLessThanOrEqual(72); }
    }
  });
  it("filtr: wpis bez grupy zostaje, obcy znika; typy A–E tylko przy toczeniu stali", () => {
    expect(filtruj({ oper: "toczenie", grupa: "K", postac: null }).map((x) => x.id)).toEqual(["k"]);
    expect(filtruj({ oper: "wiercenie", grupa: "N", postac: null })).toHaveLength(6);
    expect(ATLAS.filter((x) => /typ [A-E]/.test(x.nazwa)).every((x) => x.oper === "toczenie" && x.grupy.join() === "P")).toBe(true);
  });
  it("filtry w widoku: licznik, pusty wynik i powrót", () => {
    const b = render(createElement(Atlas)), sel = [...b.querySelectorAll("select")];
    const ustaw = (i: number, v: string) => act(() => { sel[i].value = v; sel[i].dispatchEvent(new Event("change", { bubbles: true })); });
    expect(b.textContent).toContain("Wyświetlono 14 z 14");
    ustaw(0, "toczenie"); ustaw(1, "M"); expect(b.textContent).toContain("Żaden wpis nie pasuje");
    klik(b, "Wyczyść"); klik(b, "Zygzak"); expect(b.querySelector(".wa-tyt")!.textContent).toBe("Zygzak");
    ustaw(0, "wiercenie"); ustaw(1, "N"); expect(b.textContent).toContain("Dla grupy N nie ma jeszcze osobnego przykładu");
  });
});

describe("ćwiczenie „Rozpoznaj wiór”", () => {
  it("dane: trzy różne odpowiedzi, poprawna istnieje, „za mało danych” ma listę braków", () => {
    for (const q of QUIZ) {
      expect(new Set(q.odp).size, q.id).toBe(3); expect(q.odp[q.ok], q.id).toBeTruthy();
      if (q.odp[q.ok] === "Za mało danych") expect(q.brak, q.id).toBeTruthy();
    }
    for (const o of ["toczenie", "frezowanie", "wiercenie"]) expect(QUIZ.filter((q) => q.oper === o).length).toBeGreaterThan(1);
  });
  it("odpowiedź pokazuje wyjaśnienie i wynik, następne pytania nie powtarzają się w rundzie", () => {
    const b = render(createElement(Quiz)), pyt = () => b.querySelector(".wq-pyt p")!.textContent!;
    const widziane = new Set<string>();
    for (let i = 0; i < QUIZ.length; i++) {
      widziane.add(pyt());
      const q = QUIZ.find((x) => pyt().includes(x.pyt))!;
      act(() => b.querySelectorAll<HTMLButtonElement>(".wq-odp button")[q.ok].click());
      expect(b.querySelector(".wq-wyj")!.textContent).toContain("Dobrze.");
      klik(b, "Następne");
    }
    expect(widziane.size).toBe(QUIZ.length);
    expect(b.textContent).toContain(`Wynik: ${QUIZ.length} z ${QUIZ.length}`);
  });
});
