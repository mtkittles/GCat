// @vitest-environment happy-dom
import { act } from "react";
import { createRoot } from "react-dom/client";
import { createElement } from "react";
import { describe, expect, it } from "vitest";
import { czasObrotu, MAX_ODN, ODNIESIENIE, odczyt, poleCiepla, PUNKTY, skok, strefa, temperaturaToczenia, temperaturaZeba, wymiar20, wymiarW } from "@/lib/cieplo";
import { dyfuzyjnosc, MAT_CIEPLNE, matCieplny } from "@/lib/materialy-cieplne";
import { sources } from "@/content/nauka/sources";
import { PASMA, pasmo } from "@/components/cieplo/skala";
import { ShaftCooling, TempMeasure, ThermalProps, TurnVsMill } from "@/components/technologia/interaktywne-cieplo";

(globalThis as Record<string, unknown>).IS_REACT_ACT_ENVIRONMENT = true;
(globalThis as Record<string, unknown>).IntersectionObserver = class { observe() {} disconnect() {} unobserve() {} };
const pokaz = (C: React.ComponentType) => { const el = document.createElement("div"); document.body.append(el); act(() => createRoot(el).render(createElement(C))); return el; };
const klik = (el: HTMLElement, n: string) => act(() => [...el.querySelectorAll("button")].find((b) => b.textContent === n)!.click());

describe("rozszerzalność", () => {
  it("przykład z raportu w obie strony", () => {
    expect((wymiarW(100, 45, 11.5) - 100) * 1000).toBeCloseTo(28.75, 6);
    expect(wymiar20(100.02875, 45, 11.5)).toBeCloseTo(100, 8);
    expect(wymiarW(100, 20, 11.5)).toBe(100);
    expect(wymiar20(99.9, 20, 23.1)).toBe(99.9);
  });
  it("odczyt 100,010 mm w 45 °C jest w polu ±0,015, a w 20 °C poniżej", () => {
    expect(100.01).toBeLessThan(100.015); expect(wymiar20(100.01, 45, 11.5)).toBeLessThan(99.985);
  });
  it("rysunek: ostudzenie przywraca odczyt", () => {
    const el = pokaz(ShaftCooling); expect(el.textContent).toContain("28,74 µm"); klik(el, "Ostudź do 20 °C"); expect(el.textContent).toContain("różnica: 0,00 µm");
  });
});

describe("materiały", () => {
  it("sześć materiałów, każdy ze źródłem, stanem i dodatnimi danymi", () => {
    expect(MAT_CIEPLNE.map((m) => m.grupa).join("")).toBe("PMKNSH");
    for (const m of MAT_CIEPLNE) { expect(sources[m.src], m.src).toBeTruthy(); expect(m.stan).toBeTruthy(); for (const v of [m.lam, m.cp, m.ro, m.alfa]) expect(v).toBeGreaterThan(0); }
  });
  it("dyfuzyjność zgadza się z kartą C45, kolejność z przewodnością może być inna", () => {
    expect(dyfuzyjnosc(matCieplny("c45"))).toBeCloseTo(11.6, 1);
    expect(dyfuzyjnosc(matCieplny("6082"))).toBeCloseTo(70.8, 1);
  });
  it("brak stanu zahartowanego przy 100Cr6 jest podany na rysunku", () => {
    const el = pokaz(ThermalProps); klik(el, "100Cr6"); expect(el.textContent).toContain("brak danych dla stanu zahartowanego");
  });
});

describe("mapa nagrzania", () => {
  const licz = (p = {}, i = 1500) => { const P = poleCiepla({ ...ODNIESIENIE, ...p }); P.licz(i); return P; }, o = licz(), n = (P: typeof o, h = 0.2) => odczyt(P.T, PUNKTY.natarcie(h));
  it("100% to maksimum przypadku odniesienia", () => expect(Math.abs(Math.max(...o.T) / MAX_ODN - 1)).toBeLessThan(0.01));
  it("najgoręcej jest na styku natarcia z wiórem, nie na krawędzi i nie w przedmiocie", () => {
    expect(n(o)).toBeGreaterThan(odczyt(o.T, PUNKTY.krawedz())); expect(odczyt(o.T, PUNKTY.krawedz())).toBeGreaterThan(5 * odczyt(o.T, PUNKTY.przedmiot()));
  });
  it("prędkość działa silniej niż grubość warstwy, gorszy przewodnik daje cieplejsze ostrze", () => {
    const v = n(licz({ vc: 300 })) - n(licz({ vc: 100 })), h = n(licz({ h: 0.3 }), 0.3) - n(licz({ h: 0.1 }), 0.1);
    expect(v).toBeGreaterThan(h); expect(h).toBeGreaterThan(0);
    const s = matCieplny("718"); expect(n(licz({ lam: s.lam, cp: s.cp, ro: s.ro }))).toBeGreaterThan(n(o));
  });
  it("odpływ ciepła sumuje się do całości, największą część bierze wiór", () => {
    const u = o.udzialy(); expect(u.wior + u.przedmiot + u.ostrze).toBeCloseTo(1, 6); expect(u.wior).toBeGreaterThan(u.ostrze); expect(u.ostrze).toBeGreaterThan(0);
  });
  it("strefy: przedmiot pod ostrzem, wiór przed natarciem, powietrze za wiórem", () => {
    expect([strefa(0.3, -0.1, 0.2), strefa(-0.1, 0.6, 0.2), strefa(0.3, 0.5, 0.2), strefa(-0.9, 0.6, 0.2)]).toEqual([1, 2, 3, 0]);
  });
  it("skala bez barw: jasność pasm rośnie", () => {
    const L = PASMA.map(({ rgb: [r, g, b] }) => 0.2126 * r + 0.7152 * g + 0.0722 * b); for (let i = 1; i < L.length; i++) expect(L[i]).toBeGreaterThan(L[i - 1]);
    expect([0, 9, 10, 99, 100, 130].map(pasmo)).toEqual([0, 0, 1, 6, 7, 7]);
  });
});

describe("toczenie i frezowanie", () => {
  it("1200 obr/min to 50 ms na obrót, niezależnie od liczby zębów", () => {
    expect(czasObrotu(1200)).toBe(50);
    const el = pokaz(TurnVsMill); klik(el, "4 zęby"); expect(el.textContent).toContain("Obrót trwa 50,0 ms"); expect(el.textContent).toContain("co 12,5 ms");
  });
  it("skok dąży do stanu ustalonego, po wyjściu ostrze stygnie", () => {
    expect(skok(0)).toBe(0); expect(skok(60)).toBeGreaterThan(skok(5)); expect(skok(1e6)).toBeCloseTo(1, 2);
    expect(temperaturaToczenia(160, 130)).toBeLessThan(temperaturaToczenia(129, 130) / 2);
  });
  it("ząb jest najcieplejszy na końcu kontaktu i chłodniejszy niż ostrze tokarskie", () => {
    expect(temperaturaZeba(62, 1200, 90)).toBeGreaterThan(temperaturaZeba(52, 1200, 90)); expect(temperaturaZeba(62, 1200, 90)).toBeGreaterThan(temperaturaZeba(90, 1200, 90));
    expect(temperaturaZeba(62, 1200, 90)).toBeLessThan(temperaturaToczenia(62, 130));
  });
  it("metody pomiaru mają ograniczenia", () => { const el = pokaz(TempMeasure); klik(el, "termowizja, pirometr"); expect(el.textContent).toContain("emisyjności"); });
});
