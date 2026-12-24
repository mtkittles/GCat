// @vitest-environment happy-dom
import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
vi.mock("next/link", () => ({ default: ({ href, children }: { href: string; children: React.ReactNode }) => createElement("a", { href }, children) }));
vi.mock("@number-flow/react", () => ({ default: ({ value }: { value: number }) => createElement("span", null, String(value)) }));
import Ciecz from "@/app/kalkulator/ciecz/Ciecz";
import Karta from "@/app/kalkulator/ciecz/karta/Karta";
import { koszty, kosztMieszaniny, PRZYKLAD_KOSZTOW } from "@/lib/ciecz-koszty";
import { czyscKarte, dataOk, dniOd, doCsv, ocena, przyklad, PUSTA, stezenie, wZakresie, zCsv, type Karta as K, type Wpis, type Zbiornik } from "@/lib/karta-cieczy";
import { zapiszKarte } from "@/lib/karta-cieczy-store";

/* E2d: roczny koszt cieczy i karta kontroli (raport 01–09, 07.L06B, moduły 4 i 5). */
let nr = 0; const id = () => `t${nr++}`;
const Z: Zbiornik = { id: "z", maszyna: "Tokarka 1", produkt: "Emulsja", V: 200, wsp: 1.5, cMin: 5, cMax: 7, phMin: 8.8, phMax: 9.4 };
const W: Wpis = { id: "w", zb: "z", data: "2026-12-21", poziom: 160, brix: 3.1, wsp: 1.5, ph: 9, temp: 21.5, olej: 1, cfu: "b", uwagi: "", dzialania: "" };
const kk = (...w: Partial<Wpis>[]): K => ({ zbiorniki: [Z], wpisy: w.map((x, i) => ({ ...W, id: `w${i}`, ...x })) });
const bezId = (k: K) => k.wpisy.map((w) => ({ ...w, id: "", zb: k.zbiorniki.find((z) => z.id === w.zb)!.maszyna }));

describe("koszt roczny", () => {
  const x = PRZYKLAD_KOSZTOW, k = koszty(x);
  it("pierwsze napełnienie wchodzi tylko do pierwszego roku", () => {
    expect(k.napelnienie).toBeCloseTo(12 * 25 + 0.188 * 15, 9);
    expect(k.pierwszy - k.kolejny).toBeCloseTo(k.napelnienie, 9);
    expect(koszty({ ...x, n: 0 }).kolejny).toBeCloseTo(k.dolewki + k.obsluga, 9); // bez wymian nie ma napełnienia w kolejnym roku
  });
  it("składniki z rachunku lekcji", () => {
    expect(k.dolewki).toBeCloseTo(1467.94, 2); expect(k.wymiana).toBeCloseTo(842.82, 2); expect(k.obsluga).toBe(1440); expect(k.kolejny).toBeCloseTo(4593.58, 2);
    expect(koszty({ ...x, n: 1 }).kolejny).toBeCloseTo(k.kolejny - k.wymiana, 9);
    expect(kosztMieszaniny(100, 0, 25, 15)).toBeCloseTo(1.5, 9);
  });
});

describe("ocena wpisu", () => {
  it("zakres użytkownika: granica należy do zakresu, brak wyniku albo zakresu to brak oceny", () => {
    expect([wZakresie(5, 5, 7), wZakresie(4.99, 5, 7), wZakresie(7.01, 5, 7), wZakresie(null, 5, 7), wZakresie(5, null, null), wZakresie(9, null, 7), wZakresie(1, null, 7)]).toEqual(["ok", "nisko", "wysoko", "bez", "bez", "wysoko", "ok"]);
  });
  it("stężenie ze współczynnika wpisu, olej poniżej 2%, bakterie według progów HSE", () => {
    expect(stezenie(W)).toBe(4.65);
    expect(ocena(W, Z)).toEqual({ c: "nisko", ph: "ok", olej: "ok", cfu: "wysoko", uwaga: true });
    expect(ocena({ ...W, brix: 4, cfu: "a", olej: 2 }, Z)).toMatchObject({ c: "ok", olej: "wysoko", cfu: "ok" });
    expect(ocena({ ...W, wsp: 2 }, { ...Z, wsp: 1 }).c).toBe("ok"); // późniejsza zmiana współczynnika zbiornika nie rusza starych wyników
  });
  it("daty: 29 lutego tylko w roku przestępnym, różnica dni przez zmianę czasu", () => {
    expect([dataOk("2028-02-29"), dataOk("2026-02-29"), dataOk("2026-13-01"), dataOk("24.12.2026")]).toEqual([true, false, false, false]);
    expect(dniOd("2026-03-25", "2026-04-01")).toBe(7);
  });
});

describe("CSV", () => {
  it("tam i z powrotem bez strat, także ze średnikiem, cudzysłowem i pustymi polami", () => {
    const k = kk({ uwagi: 'piana; "duża"', dzialania: "-20 l wody" }, { data: "2026-12-14", brix: null, ph: null, temp: null, olej: null, cfu: null, poziom: 0, uwagi: "'ok" }), r = zCsv(doCsv(k), PUSTA, id);
    if (!r.ok) throw new Error(r.powod);
    expect([r.dodane, r.powtorzone, r.bledne]).toEqual([2, 0, []]);
    expect(bezId(r.karta)).toEqual(expect.arrayContaining(bezId(k)));
    expect({ ...r.karta.zbiorniki[0], id: "z" }).toEqual(Z);
  });
  it("arkusz nie uruchomi wpisu jako formuły", () => {
    expect(doCsv(kk({ uwagi: '=HYPERLINK("http://x")' }))).toContain(`"'=HYPERLINK(""http://x"")"`);
    expect(doCsv({ zbiorniki: [{ ...Z, maszyna: "@SUM(A1)" }], wypisy: undefined, wpisy: [W] } as unknown as K)).toContain(";'@SUM(A1);");
  });
  it("ponowne wczytanie tego samego pliku niczego nie dubluje", () => {
    const k = kk({}, { data: "2026-12-14" }), r = zCsv(doCsv(k), k, id);
    expect(r).toMatchObject({ ok: true, dodane: 0, powtorzone: 2 }); if (r.ok) expect(r.karta.zbiorniki).toHaveLength(1);
  });
  it("plik zapisany w Excelu: inna data, przecinek jako separator, kropka dziesiętna", () => {
    const r = zCsv('Data,Maszyna,Odczyt [°Bx],Współczynnik,Obserwacje\r\n21.12.2026,Tokarka 1,3.1,1.5,"zapach, piana"\r\n', PUSTA, id);
    if (!r.ok) throw new Error(r.powod);
    expect(r.karta.wpisy[0]).toMatchObject({ data: "2026-12-21", brix: 3.1, wsp: 1.5, uwagi: "zapach, piana", ph: null });
  });
  it("błędne wiersze są wymienione, a reszta się wczytuje; obcy plik jest odrzucony", () => {
    const r = zCsv("Data;Maszyna;pH;Współczynnik\n2026-12-21;A;9;1\n2026-12-99;A;9;1\n2026-12-22;A;15;1\n2026-12-23;;9;1\n2026-12-24;A;dziewięć;1\n2026-12-24;A;9;0\n", PUSTA, id);
    expect(r).toMatchObject({ ok: true, dodane: 1, bledne: [3, 4, 5, 6, 7] });
    expect(zCsv("a;b\n1;2", PUSTA, id).ok).toBe(false); expect(zCsv("", PUSTA, id).ok).toBe(false);
  });
});

it("uszkodzona pamięć przeglądarki: złe wpisy odpadają, reszta zostaje", () => {
  expect(czyscKarte(null)).toEqual(PUSTA); expect(czyscKarte({ zbiorniki: 1 })).toEqual(PUSTA);
  const k = czyscKarte({ zbiorniki: [Z, null, { id: "y" }], wpisy: [W, { ...W, zb: "nie ma" }, { ...W, data: "x" }, { ...W, ph: 99, cfu: "q" }] });
  expect([k.zbiorniki.length, k.wpisy.length, k.wpisy[1].ph, k.wpisy[1].cfu]).toEqual([1, 2, null, null]);
});

describe("strona karty", () => {
  (globalThis as Record<string, unknown>).IS_REACT_ACT_ENVIRONMENT = true;
  (globalThis as Record<string, unknown>).IntersectionObserver = class { observe() {} disconnect() {} unobserve() {} };
  const korz: Root[] = [];
  beforeEach(() => { localStorage.clear(); act(() => zapiszKarte(() => PUSTA)); });
  afterEach(() => { act(() => korz.splice(0).forEach((r) => r.unmount())); window.history.replaceState(null, "", "/"); });
  const pokaz = (e: React.ReactElement) => { const el = document.createElement("div"), r = createRoot(el); document.body.append(el); korz.push(r); act(() => r.render(e)); return el; };
  const klik = (el: HTMLElement, n: string) => act(() => [...el.querySelectorAll("button")].find((b) => b.textContent === n)!.click());
  const wpisz = (el: HTMLElement, l: string, v: string) => act(() => { const i = el.querySelector<HTMLInputElement>(`input[aria-label="${l}"]`)!; Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!.set!.call(i, v); i.dispatchEvent(new Event("input", { bubbles: true })); });
  const pamiec = () => czyscKarte(JSON.parse(localStorage.getItem("gcat:karta-cieczy")!));

  it("zbiornik, wpis z przecinkiem, ocena i zapis w przeglądarce", () => {
    const el = pokaz(createElement(Karta)); klik(el, "Dodaj zbiornik"); klik(el, "Zapisz zbiornik");
    expect(el.textContent).toContain("Wpisz nazwę maszyny"); // pusty formularz nie zapisuje
    for (const [l, v] of [["Maszyna albo zbiornik", "Frezarka 2"], ["Pojemność [l]", "200"], ["Współczynnik cieczy", "1,5"], ["Stężenie od [%]", "7"], ["Stężenie do [%]", "5"]]) wpisz(el, l, v);
    klik(el, "Zapisz zbiornik"); expect(el.textContent).toContain("musi być większa niż"); wpisz(el, "Stężenie od [%]", "5"); wpisz(el, "Stężenie do [%]", "7"); klik(el, "Zapisz zbiornik");
    klik(el, "Dodaj wpis"); expect(el.textContent).toContain("co najmniej jeden wynik"); expect(pamiec().wpisy).toHaveLength(0);
    wpisz(el, "Odczyt refraktometru [°Bx]", "3,1"); wpisz(el, "Poziom cieczy [l]", "160"); klik(el, "Dodaj wpis");
    expect(pamiec().wpisy).toMatchObject([{ brix: 3.1, wsp: 1.5, poziom: 160 }]);
    expect(el.querySelector(".kkc-ost li.is-zle")!.textContent).toContain("4,65%poniżej zakresu");
    expect(el.querySelector<HTMLAnchorElement>(".kkc-ost a")!.getAttribute("href")).toBe("/kalkulator/ciecz?V0=160&b0=3.1&w0=1.5&V1=200&c1=6");
  });
  it("usunięcie wpisu wymaga potwierdzenia", () => {
    act(() => zapiszKarte(() => kk({}, { data: "2026-12-14" }))); const el = pokaz(createElement(Karta));
    const u = () => el.querySelector<HTMLButtonElement>('button[aria-label="Usuń wpis z 21.12.2026"]')!; act(() => u().click()); expect(pamiec().wpisy).toHaveLength(2);
    klik(el, "Zostaw"); expect(pamiec().wpisy).toHaveLength(2); act(() => u().click()); act(() => el.querySelector<HTMLButtonElement>(".kkc-tab .kkc-btn.is-zle")!.click()); expect(pamiec().wpisy.map((w) => w.data)).toEqual(["2026-12-14"]);
  });
  it("gdy przeglądarka nie zapisuje, strona o tym mówi", () => {
    const el = pokaz(createElement(Karta)), s = vi.spyOn(window, "localStorage", "get").mockImplementation(() => { throw new Error("zablokowana"); });
    act(() => zapiszKarte(() => kk({}))); expect(el.textContent).toContain("Przeglądarka nie zapisała danych"); s.mockRestore();
  });
  it("przykład: osiem tygodni, kończy się dzisiaj, zawiera wyniki poza zakresem", () => {
    const p = przyklad("2026-12-24", id); expect(p.wpisy.map((w) => w.data).at(-1)).toBe("2026-12-24"); expect(p.wpisy).toHaveLength(8);
    expect(czyscKarte(p)).toEqual(p); expect(p.wpisy.filter((w) => ocena(w, p.zbiorniki[0]).uwaga).length).toBeGreaterThan(1);
  });
  it("kalkulator: odnośnik z karty otwiera dolewkę z danymi, zakładka kosztu ma własny adres", () => {
    window.history.replaceState(null, "", "/kalkulator/ciecz?V0=160&b0=3.1&w0=1.5&V1=200&c1=6");
    let el = pokaz(createElement(Ciecz)); expect([...el.querySelectorAll<HTMLInputElement>(".calc-inp input")].map((i) => i.value)).toEqual(["160", "3,1", "1,5", "200", "6"]);
    window.history.replaceState(null, "", "/kalkulator/ciecz?V0=160&b0=x&w0=1.5&V1=200&c1=6"); el = pokaz(createElement(Ciecz)); expect(el.textContent).toContain("Objętość mieszaniny");
    window.history.replaceState(null, "", "/kalkulator/ciecz?tryb=koszty"); el = pokaz(createElement(Ciecz)); expect(el.textContent).toContain("Kolejny rok"); expect(el.textContent!.replace(/\s/g, "")).toContain("4594zł");
  });
});
