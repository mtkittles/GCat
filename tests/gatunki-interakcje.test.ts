// @vitest-environment happy-dom
import { act, createElement, type ReactElement } from "react";
import { createRoot } from "react-dom/client";
import { describe, expect, it } from "vitest";
import { BreakerMap, CoatingLayers, GradeChooser, GroupNumbers, KIERUNEK, polozenieWObszarze, strefaGatunku, warstwaNaDnie } from "@/components/technologia/interaktywne-gatunki";
import TechDzialList from "@/components/technologia/TechDzialList";
import { doListy, artsOf, dzialBySlug } from "@/lib/technologia";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

/* Raport 01–09, paczka D2 (próba T08): dobór gatunku bez numeru P55, grupy ISO 513, mapa łamaczy, strona katalogu. */
const render = (el: ReactElement) => { const box = document.createElement("div"); document.body.append(box); const root = createRoot(box); act(() => root.render(el)); return box; };
const radio = (b: HTMLElement, t: string) => [...b.querySelectorAll<HTMLElement>("[role=radio],button")].find((x) => x.textContent?.startsWith(t))!;
const klik = (b: HTMLElement, t: string) => act(() => radio(b, t).click());
const dd = (b: HTMLElement) => [...b.querySelectorAll("dd")].map((x) => x.textContent ?? "");
const O = ["wykańczająca", "średnia", "zgrubna"], W = ["warunki dobre", "warunki średnie", "warunki trudne"];

describe("dobór gatunku", () => {
  it("dziewięć pól w obu kolejnościach: opis zamiast numeru, jeden wybór nie kasuje drugiego", () => {
    const b = render(createElement(GradeChooser));
    for (const kolejnosc of [0, 1]) for (let o = 0; o < 3; o++) for (let w = 0; w < 3; w++) {
      if (kolejnosc) { klik(b, W[w]); klik(b, O[o]); } else { klik(b, O[o]); klik(b, W[w]); }
      expect(dd(b)[1]).toBe(KIERUNEK[o][w]);
      expect(b.querySelectorAll("[aria-checked=true]")).toHaveLength(2);
      expect(b.textContent).not.toMatch(/P5[1-9]|ok\. P/);
      expect(strefaGatunku(o, w)).toBeLessThanOrEqual(4);
    }
    expect(new Set(KIERUNEK.flat()).size).toBe(9);
  });
  it("grupa radiowa: strzałka zmienia wybór i przenosi fokus", () => {
    const b = render(createElement(GradeChooser));
    act(() => { radio(b, "średnia").dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true })); });
    expect(radio(b, "zgrubna").getAttribute("aria-checked")).toBe("true");
    expect(document.activeElement).toBe(radio(b, "zgrubna"));
  });
});

describe("numer grupy ISO 513", () => {
  it("P25 → H → następny → poprzedni aż do H01; numer nie wychodzi poza skalę grupy", () => {
    const b = render(createElement(GroupNumbers)), lab = () => b.querySelectorAll("dt")[1].textContent;
    expect(lab()).toBe("P25");
    klik(b, "H:"); expect(lab()).toBe("H25");
    klik(b, "Następny"); expect(lab()).toBe("H30");
    expect((radio(b, "Następny") as HTMLButtonElement).disabled).toBe(true);
    for (let i = 0; i < 6; i++) klik(b, "Poprzedni");
    expect(lab()).toBe("H01");
    expect((radio(b, "Poprzedni") as HTMLButtonElement).disabled).toBe(true);
  });
});

describe("mapa łamaczy i warstwy powłoki", () => {
  it("położenie punktu względem obszaru", () => {
    expect([["sr", 40, 40], ["sr", 10, 40], ["sr", 40, 10], ["sr", 80, 40], ["sr", 40, 80]].map(([g, f, a]) => polozenieWObszarze(g as string, f as number, a as number))).toEqual(["w", "f-", "a-", "f+", "a+"]);
    const b = render(createElement(BreakerMap));
    expect(dd(b)[1]).toMatch(/wykańczający/);               // punkt startowy w części wspólnej
    klik(b, "zgrubny"); expect(dd(b)[0]).toMatch(/Posuw za mały/);
  });
  it("warstwy od powierzchni do podłoża", () => {
    expect([0, 20, 60, 100].map((g) => warstwaNaDnie("CVD", g)?.n ?? null)).toEqual(["TiN", "Al₂O₃", "MT-TiCN", null]);
    expect(warstwaNaDnie("PVD", 60)).toBeNull();
    const b = render(createElement(CoatingLayers));
    klik(b, "PVD"); expect(dd(b)[0]).toMatch(/Podłoże/);
  });
});

describe("strona katalogu Płytki ISO", () => {
  it("dwa wejścia, komunikat z liczbą kart przy filtrach i po wyczyszczeniu", () => {
    const d = dzialBySlug("plytki-iso")!;
    expect(d.wejscia.map((w) => [w.napis, w.artykul.split("/")[1], w.potem.split("/")[1]])).toEqual([
      ["Mam kod płytki", "oznaczenie-plytek-tokarskich", "oznaczenie-oprawek-iso-5608"], ["Znam materiał części", "grupy-materialowe-iso-513", "gatunki-i-powloki"],
    ]);
    const b = render(createElement(TechDzialList, { arts: artsOf("plytki-iso").map(doListy), thumbs: {} })), ile = () => b.querySelector("[role=status]")!.textContent;
    const ustaw = (i: number, v: string) => act(() => { const s = b.querySelectorAll("select")[i]; s.value = v; s.dispatchEvent(new Event("change", { bubbles: true })); });
    expect(ile()).toBe("Wyświetlono 6 z 6");
    ustaw(0, "frezowanie"); expect(ile()).toBe("Wyświetlono 2 z 6");
    ustaw(1, "2"); expect(ile()).toBe("Wyświetlono 1 z 6");
    klik(b, "Wyczyść"); expect(ile()).toBe("Wyświetlono 6 z 6");
    expect(b.querySelector(".tech-row")!.getAttribute("aria-labelledby")).toBe("t-oznaczenie-plytek-tokarskich");
  });
});
