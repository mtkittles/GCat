// @vitest-environment happy-dom
/* Diagnostyka (raport 01–09, 07.L10): każda ścieżka kończy się kontrolą, „Nie wiem” wszędzie, zmiana odpowiedzi czyści wnioski, cofnięcie je zachowuje. */
import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
vi.mock("next/link", () => ({ default: ({ href, children }: { href: string; children: React.ReactNode }) => createElement("a", { href }, children) }));
import { Diagnoza, KieszenCwiczenie, WalekCwiczenie } from "@/components/technologia/interaktywne-diagnostyka";
import { kieszen, KONTROLE, OBJAWY, odpowiedz, PUSTY, sciezka, walek, wybierz, wynik, type Obrobka, type Stan } from "@/lib/diagnostyka";
import { readFileSync } from "node:fs";

/** Wszystkie ścieżki odpowiedzi dla objawu i obróbki. */
function sciezki(s: Stan): Stan[] {
  const sc = sciezka(s); if (sc.kontrole) return [s];
  const p = sc.pytania[sc.pytania.length - 1];
  return p.opcje.flatMap((o) => sciezki(odpowiedz(s, p.id, o.id)));
}

describe("dane diagnostyki", () => {
  it("osiem objawów; każde pytanie ma „Nie wiem” i opis brakujących danych", () => {
    expect(OBJAWY).toHaveLength(8);
    for (const o of OBJAWY) for (const p of o.pytania) { expect(p.opcje.at(-1)).toMatchObject({ id: "nw", t: "Nie wiem" }); expect(p.brak.length).toBeGreaterThan(5); }
  });
  it("każda ścieżka w toczeniu i frezowaniu kończy się istniejącą kontrolą z odnośnikiem do istniejącego artykułu", () => {
    const art = (href: string) => { const [p, kot] = href.replace("/technologia/", "").split("#"); const f = readFileSync(`content/technologia/${p}.mdx`, "utf8"); if (kot) expect(f, href).toContain(`{#${kot}}`); };
    let n = 0;
    for (const o of OBJAWY) for (const ob of ["t", "f"] as Obrobka[]) for (const s of sciezki(wybierz(PUSTY, { o: ob, objaw: o.id }))) {
      const k = sciezka(s).kontrole!; expect(k.length).toBeGreaterThan(0); n++;
      for (const id of k) { expect(KONTROLE[id], id).toBeDefined(); if (KONTROLE[id].link[0].startsWith("/technologia/")) art(KONTROLE[id].link[0]); }
    }
    expect(n).toBeGreaterThan(40);
  });
  it("droga „Nie wiem” prowadzi do kontroli i wpisuje brakujące dane", () => {
    const s = odpowiedz(wybierz(PUSTY, { o: "t", objaw: "powierzchnia" }), "regularne", "nw"), w = wynik(s);
    expect(w.biez?.id).toBe("ostrze"); expect(w.braki).toEqual(["wygląd śladów w świetle skośnym i pod lupą"]);
  });
  it("zmiana odpowiedzi usuwa niepasujące odpowiedzi i wyniki kontroli", () => {
    let s = odpowiedz(wybierz(PUSTY, { o: "f", objaw: "powierzchnia" }), "regularne", "reg");
    s = odpowiedz(s, "rozstaw", "nie"); s = { ...s, wyniki: { drgania: "wykluczone" } };
    expect(wynik(s).biez?.id).toBe("wysieg");
    s = odpowiedz(s, "regularne", "poj");
    expect(s.odp).toEqual({ regularne: "poj" }); expect(s.wyniki).toEqual({}); expect(wynik(s).biez?.id).toBe("wior");
  });
  it("wykluczenie przechodzi do następnej kontroli, potwierdzenie kończy, wszystkie bez rozstrzygnięcia dają podsumowanie", () => {
    const s = odpowiedz(odpowiedz(wybierz(PUSTY, { o: "t", objaw: "wymiar" }), "przebieg", "trend"), "porownywalne", "tak");
    expect(wynik({ ...s, wyniki: { korekcje: "wykluczone" } }).biez?.id).toBe("trend");
    expect(wynik({ ...s, wyniki: { korekcje: "wykluczone", trend: "potwierdzone" } }).potw?.id).toBe("trend");
    const r = wynik({ ...s, wyniki: { korekcje: "wykluczone", trend: "brak", temperatura: "wykluczone" } });
    expect(r.nierozstrzygniete).toBe(true); expect(r.braki).toContain("porównaj stan krawędzi ze zdjęciem odniesienia i z czasem skrawania");
  });
  it("wióry: inne pierwsze pytanie w toczeniu i frezowaniu", () => {
    expect(sciezka(wybierz(PUSTY, { o: "t", objaw: "wiory" })).pytania[0].id).toBe("dlugi");
    expect(sciezka(wybierz(PUSTY, { o: "f", objaw: "wiory" })).pytania[0].id).toBe("zalega");
  });
});

describe("ćwiczenia", () => {
  it("wałek: przyrost 5 µm, do górnej granicy 1 µm", () => {
    const r = walek(); expect(r.przyrost).toBeCloseTo(0.005, 9); expect(r.doGranicy).toBeCloseTo(0.001, 9); expect(r.rosnie).toBe(true);
  });
  it("kieszeń: tylko cienka, wszystkie, część", () => {
    expect(kieszen(["a"])).toBe("cienka"); expect(kieszen(["a", "b", "c", "d"])).toBe("wszystkie"); expect(kieszen(["b"])).toBe("czesc"); expect(kieszen([])).toBeNull();
  });
});

describe("interfejs", () => {
  (globalThis as Record<string, unknown>).IS_REACT_ACT_ENVIRONMENT = true;
  const korzenie: Root[] = [];
  beforeEach(() => sessionStorage.clear());
  afterEach(() => act(() => korzenie.splice(0).forEach((r) => r.unmount())));
  const pokaz = (e: React.ReactElement) => { const el = document.createElement("div"), r = createRoot(el); document.body.append(el); korzenie.push(r); act(() => r.render(e)); return { el, r }; };
  const klik = (el: HTMLElement, n: string) => act(() => [...el.querySelectorAll("button")].find((b) => b.textContent === n)!.click());
  it("pytania pojedynczo, Wstecz zachowuje odpowiedź, zmiana objawu czyści, stan wraca z sesji", () => {
    const { el } = pokaz(createElement(Diagnoza));
    klik(el, "Toczenie"); klik(el, "Wymiar zmienia się w serii"); expect(el.textContent).toContain("skokiem czy narasta");
    klik(el, "Stopniowo"); klik(el, "Tak"); expect(el.textContent).toContain("Najbliższa kontrola: sprawdź historię korekcji");
    klik(el, "Wykluczone"); expect(el.textContent).toContain("Najbliższa kontrola: porównaj stan krawędzi");
    klik(el, "Wstecz"); expect(el.querySelector('[aria-checked="true"]')?.textContent).toBe("Tak");
    const drugi = pokaz(createElement(Diagnoza)).el; expect(drugi.textContent).toContain("w tym samym przekroju");
    klik(el, "Zmień objaw"); klik(el, "Ostrze szybko się zużywa"); expect(el.textContent).toContain("Na której powierzchni");
  });
  it("przy objawie z ryzykiem można przerwać i nie widać propozycji prób", () => {
    const { el } = pokaz(createElement(Diagnoza));
    klik(el, "Frezowanie"); klik(el, "Krawędź się wykrusza"); klik(el, "Przerwij i zobacz, co zrobić");
    expect(el.textContent).toContain("nie wykonuj prób"); expect(el.textContent).not.toContain("Najbliższa kontrola");
  });
  it("ćwiczenia: tabela wałka, komunikat i zaznaczanie ścianek", () => {
    const w = pokaz(createElement(WalekCwiczenie)).el; expect(w.textContent).toContain("o 0,001 mm poniżej górnej granicy"); klik(w, "Pokaż jako tabelę"); expect(w.querySelectorAll("tbody tr")).toHaveLength(4);
    klik(w, "Nie wiem"); expect(w.textContent).toContain("powtórz pomiar");
    const k = pokaz(createElement(KieszenCwiczenie)).el; klik(k, "Nie wiem");
    act(() => (k.querySelector('input[type="checkbox"]') as HTMLInputElement).click()); expect(k.textContent).toContain("Sam rozstaw śladów nie wystarcza");
  });
});
