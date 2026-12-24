// @vitest-environment happy-dom
/* Raport 01–09, paczka E5: grafiki 09.01–09.04 i rachunki lekcji „Od rysunku do doboru ostrza”. */
import { act, createElement, type ReactElement } from "react";
import { createRoot } from "react-dom/client";
import { describe, expect, it, vi } from "vitest";
vi.mock("next/link", () => ({ default: ({ href, children }: { href: string; children: React.ReactNode }) => createElement("a", { href }, children) }));
import { CwInconel, CwTwardosc, MaterialWiersz } from "@/components/technologia/interaktywne-materialy-katalog";
import { PrzekrojPlytki, TemperaturaHH, WalekRowek } from "@/components/technologia/interaktywne-materialy-narzedziowe";
import { OdRysunku, OdRysunkuSprawdz } from "@/components/technologia/interaktywne-od-rysunku";
import { apToczenia, dMaxZalecenie, naroze, promienToru, zaangazowanie } from "@/lib/od-rysunku";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
(globalThis as Record<string, unknown>).IntersectionObserver = class { observe() {} disconnect() {} unobserve() {} };
const render = (el: ReactElement) => { const box = document.createElement("div"); document.body.append(box); act(() => createRoot(box).render(el)); return box; };
const klik = (b: HTMLElement, t: string) => act(() => [...b.querySelectorAll<HTMLElement>("button")].find((x) => x.textContent?.startsWith(t))!.click());

describe("09.04: rachunki", () => {
  it("wałek: aₚ po promieniu", () => expect(apToczenia(42, 40)).toBe(1));
  it("kieszeń R6: ⌀16 brak toru, ⌀12 punkt, ⌀8 łuk R2; R4: ⌀8 punkt", () => {
    expect(naroze(6, 16)).toBe("brak");
    expect(naroze(6, 12)).toBe("punkt");
    expect(naroze(6, 8)).toBe("luk");
    expect(promienToru(6, 8)).toBe(2);
    expect(naroze(4, 8)).toBe("punkt");
    expect(dMaxZalecenie(6)).toBe(9);
  });
  it("⌀8: aₚ/D = 1,5, aₑ/D = 0,0375, kolumna 0,1D = 0,8 mm", () => {
    const z = zaangazowanie(8);
    expect(z.apD).toBe(1.5);
    expect(z.aeD).toBeCloseTo(0.0375, 6);
    expect(z.ae01D).toBeCloseTo(0.8, 6);
  });
});

describe("09.04: zakładki i kroki (testy odbioru z raportu)", () => {
  it("wałek: A → B zmienia opis; 220 HBW → brakuje danych zmienia wynik; reset czyści", () => {
    const b = render(createElement(OdRysunku));
    expect(b.textContent).toContain("GC4425");
    klik(b, "B: przez odcinek");
    expect(b.textContent).toContain("przerwania skrawania");
    klik(b, "220 HBW");
    expect(b.querySelector(".od-wynik")!.textContent).toContain("220 HBW");
    act(() => [...b.querySelectorAll<HTMLElement>(".od-krok")][0].querySelectorAll("button")[2].click());
    expect(b.querySelector(".od-wynik")!.textContent).toContain("brakuje danych");
    klik(b, "1 mm");
    expect(b.textContent).toContain("X40");
    klik(b, "Zacznij od nowa");
    expect(b.querySelector(".od-wynik")!.textContent).toContain("wybierz w kroku 1");
    expect(b.textContent).toContain("GC4425");
  });
  it("kieszeń: ⌀8 → ⌀12 → ⌀16 → ⌀8 i R6 → R4", () => {
    const b = render(createElement(OdRysunku));
    klik(b, "Kieszeń");
    const opis = () => b.querySelector("figcaption")?.textContent ?? b.textContent!;
    expect(opis()).toContain("promień toru środka 2 mm (łuk)");
    act(() => [...b.querySelectorAll<HTMLElement>(".od-ster button")].find((x) => x.textContent === "⌀12")!.click());
    expect(opis()).toContain("0 mm (punkt)");
    act(() => [...b.querySelectorAll<HTMLElement>(".od-ster button")].find((x) => x.textContent === "⌀16")!.click());
    expect(opis()).toContain("brak toru środka, frez za duży");
    expect(b.textContent).not.toMatch(/-2 mm|−2 mm/);
    act(() => [...b.querySelectorAll<HTMLElement>(".od-ster button")].find((x) => x.textContent === "⌀8")!.click());
    act(() => [...b.querySelectorAll<HTMLElement>(".od-ster button")].find((x) => x.textContent === "R4")!.click());
    expect(opis()).toContain("0 mm (punkt)");
    // krok 1 przy R4: ⌀8 już nie daje łuku
    act(() => [...b.querySelectorAll<HTMLElement>(".od-krok")][0].querySelectorAll("button")[0].click());
    expect(b.textContent).toContain("R4 − 4 = 0 mm");
  });
  it("kieszeń: kolumna tabeli dla ⌀8 — zgadza się tylko aₚ", () => {
    const b = render(createElement(OdRysunku));
    klik(b, "Kieszeń");
    klik(b, "Zgadza się tylko");
    expect(b.textContent).toContain("12/8 = 1,5");
    expect(b.textContent).toContain("3,75%");
  });
  it("sprawdź się: trzy pytania", () => {
    const b = render(createElement(OdRysunkuSprawdz));
    expect(b.querySelectorAll(".mz-pyt")).toHaveLength(3);
    klik(b, "Nie, promień toru");
    expect(b.textContent).toContain("R4 − 4 = 0 mm");
  });
});

describe("09.01–09.03: grafiki", () => {
  it("09.01: bez stanu nie ma wiersza", () => {
    const b = render(createElement(MaterialWiersz));
    expect(b.textContent).toContain("grupa 8");
    klik(b, "Nie znam stanu");
    expect(b.textContent).toContain("Bez stanu i twardości nie wybierzesz wiersza");
  });
  it("09.01: Inconel — toczenie 30–40, wiercenie bez danych", () => {
    const b = render(createElement(CwInconel));
    expect(b.textContent).toContain("Brak danych w tej tabeli");
    klik(b, "Z zakresu toczenia 30–40");
    expect(b.textContent).toContain("jednej operacji");
  });
  it("09.02: twardość w chwili skrawania", () => {
    const b = render(createElement(CwTwardosc));
    klik(b, "50 HRC z rysunku");
    expect(b.textContent).toContain("późniejszej obróbce cieplnej");
  });
  it("09.03: przekrój płytki rozróżnia materiał powłoki i metodę", () => {
    const b = render(createElement(PrzekrojPlytki));
    klik(b, "Metoda nanoszenia");
    expect(b.textContent).toContain("PVD to metoda nanoszenia powłoki, nie jej materiał");
  });
  it("09.03: temperatura HH — dwa punkty, +44 °C", () => {
    const b = render(createElement(TemperaturaHH));
    expect(b.textContent).toContain("671 °C");
    expect(b.textContent).toContain("715 °C");
    expect(b.textContent).toContain("+44 °C");
  });
  it("09.03: wałek z rowkiem — skrawanie przerywane i pytania o katalog", () => {
    const b = render(createElement(WalekRowek));
    expect(b.textContent).toContain("skrawanie przerywane");
    klik(b, "Gładki");
    expect(b.textContent).toContain("skrawanie ciągłe");
    klik(b, "Nie, sprawdź dane");
    expect(b.textContent).toContain("EXOCARB WXS");
  });
});
