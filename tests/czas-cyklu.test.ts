// @vitest-environment happy-dom
/* Kalkulator „Czas obróbki” (SEO-09): rachunki zgodne z parserem, lekcją i wzorami źródeł; lista, zapis i cofanie. */
import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
vi.mock("next/link", () => ({ default: ({ href, children }: { href: string; children: React.ReactNode }) => createElement("a", { href }, children) }));
vi.mock("@number-flow/react", () => ({ default: ({ value }: { value: number }) => createElement("span", null, String(value)) }));
import CzasObrobki from "@/app/kalkulator/czas-obrobki/CzasObrobki";
import { programDo } from "@/content/otworM10";
import { blad, czas, czyscPlan, FREZARKA, type Maszyna, policz, TOKARKA, ZABIEGI, zsumuj, zyski, type Rodzaj } from "@/lib/czas-cyklu";
import { zapiszPlan } from "@/lib/czas-cyklu-store";
import { parseProgram, stateOf } from "@/lib/parser";
import { computeStats, segSeconds } from "@/lib/parser/stats";

(globalThis as Record<string, unknown>).IS_REACT_ACT_ENVIRONMENT = true;
(globalThis as Record<string, unknown>).IntersectionObserver = class { observe() {} disconnect() {} unobserve() {} };
const korzenie: Root[] = [];
beforeEach(() => act(() => zapiszPlan(() => FREZARKA)));
afterEach(() => act(() => korzenie.splice(0).forEach((r) => r.unmount())));
const M: Maszyna = { vr: 20, tw: 5, nMax: 8000 };
const p = (r: Rodzaj, x: Record<string, number> = {}) => ({ r, p: { ...ZABIEGI[r].start, ...x } });
const vcDla = (n: number, D: number) => (n * Math.PI * D) / 1000;

describe("rachunki zgodne ze źródłami i lekcją", () => {
  it("toczenie: Mitsubishi 100 mm, 1000 obr/min, 0,2 mm/obr to 30 s; przejście z lekcji Z2 do Z−60 to 12,4 s", () => {
    expect(policz(p("tocz", { D: 42, d: 40, ap: 1, l: 100, dob: 0, f: 0.2, vc: vcDla(1000, 40) }), M).tg).toBeCloseTo(30, 6);
    expect(policz(p("tocz", { D: 40, d: 36, ap: 2, l: 60, dob: 2, f: 0.25, vc: vcDla(1200, 36) }), M).tg).toBeCloseTo(12.4, 6);
  });
  it("planowanie głowicą: żeliwo 300 mm, ⌀200, 16 płytek, 200 obr/min, fz 0,25 to 37,5 s; z luzem 5 mm ok. 38 s", () => {
    const g = { l: 300, b: 100, ae: 100, nad: 2, ap: 2, D: 200, z: 16, fz: 0.25, vc: vcDla(200, 200) };
    expect(policz(p("plan", { ...g, dob: 0 }), M).tg).toBeCloseTo(37.5, 6); expect(policz(p("plan", { ...g, dob: 5 }), M).tg).toBeCloseTo(38.25, 6);
  });
  it("planowanie czoła na G96 jak w lekcji: ⌀100, 200 m/min, limit 3000, 0,2 mm/obr to ok. 12,3 s", () => expect(policz(p("czolo", { D: 100, d: 0, nad: 1, ap: 1, f: 0.2, vc: 200, dob: 0 }), { ...M, nMax: 3000 }).tg).toBeCloseTo(12.3, 1));
  it("G83 Q10 jak w lekcji o wierceniu: 39 mm z posuwem, od R2 do R2", () => {
    const w = policz(p("wierc", { D: 12, h: 34 - 2.1838, phi: 140, vc: vcDla(477 / 0.2, 12), f: 0.2, R: 2, Q: 10, i: 1, odl: 0 }), M); expect(w.k).toBe(4); expect(w.Lg).toBeCloseTo(39, 2); expect(w.Ls).toBeCloseTo(161 - 8, 2);
  });
  it("norma czasu z lekcji: 0,5 + 0,3 min, 12%, 30 min na 50 sztuk to 1,496 min", () => {
    const s = zsumuj({ zabiegi: [{ id: "a", n: "", wym: false, ...p("tocz", { D: 42, d: 40, ap: 1, l: 100, dob: 0, f: 0.2, vc: vcDla(1000, 40) }) }], maszyna: { ...M, vr: 1e9 }, sztuka: { tm: 18, ku: 12, tpz: 30, N: 50 } }); expect(s.norma.tk).toBeCloseTo(1.496, 5); expect(s.partia).toBeCloseTo(30 + 50 * 0.896, 4);
  });
});

describe("zgodność z parserem programu", () => {
  it("wspólny program M10: wiercenie i gwintowanie jednego otworu", () => {
    const pr = parseProgram(programDo("gwintowanie")), st = computeStats(pr), posuw = (t: number) => pr.segments.filter((s) => s.kind !== "rapid" && s.kind !== "dwell" && stateOf(pr, s)?.tool === t).reduce((a, s) => a + segSeconds(s, pr), 0);
    expect(st.tools.length).toBe(3);
    const w = policz(p("wierc", { D: 8.5, h: 23 - 8.5 / (2 * Math.tan((70 * Math.PI) / 180)), phi: 140, vc: vcDla(449 / 0.15, 8.5), f: 0.15, R: 2, Q: 4, i: 1, odl: 0 }), M);
    expect(w.tg).toBeCloseTo(posuw(2), 1);
    const g = policz(p("gwint", { P: 1.5, n: 400, h: 27.5, R: 5, i: 1, odl: 0 }), M); expect(g.tg).toBeCloseTo((2 * 32.5 * 60) / 600, 6); expect(g.tg).toBeCloseTo(posuw(3), 1);
  });
  it("toczenie na G96: trzy przejścia jak w programie", () => {
    const kod = ["G18 G21 G40 G80 G99", "G54", "T0101 (NOZ CNMG 120408)", "(SUROWKA: PRET FI50, WYSIEG 80)", "G50 S3000", "G96 S200 M03", ...[45, 40, 36].flatMap((d) => [`G00 X${d}. Z2.`, "G01 Z-60. F0.25", "G00 X52.", "G00 Z2."]), "M05", "M30"].join("\n");
    const pr = parseProgram(kod, { diameterX: true }), t = pr.segments.filter((s) => s.kind === "linear").reduce((a, s) => a + segSeconds(s, pr), 0);
    expect(policz(p("tocz", { D: 50, d: 36, ap: 2.5, l: 60, dob: 2, f: 0.25, vc: 200 }), { ...M, nMax: 3000 }).tg).toBeCloseTo(t, 3);
  });
});

describe("suma, błędy i odczyt zapisu", () => {
  it("ostatnie przejście bierze resztę, obroty nie przekraczają maszyny", () => { const w = policz(p("tocz", { D: 50, d: 36, ap: 2.5 }), { ...M, nMax: 1500 }); expect(w.sr).toEqual([45, 40, 36]); expect(w.limit).toBe(true); expect(w.n![1]).toBe(1500); });
  it("cykl to suma części, zyski zgadzają się z policzeniem od nowa", () => {
    for (const plan of [FREZARKA, TOKARKA]) {
      const s = zsumuj(plan), z = zyski(plan); expect(s.cykl).toBeCloseTo(s.zab.reduce((a, x) => a + x.t, 0), 9); expect(s.wymian).toBe(plan.zabiegi.filter((x) => x.wym).length);
      const tk = (q: typeof plan) => zsumuj(q).norma.tk * 60; expect(tk(plan) - tk({ ...plan, sztuka: { ...plan.sztuka, N: 2 * plan.sztuka.N } })).toBeCloseTo(z.partia, 6); expect(tk(plan) - tk({ ...plan, maszyna: { ...plan.maszyna, tw: plan.maszyna.tw - 1 } })).toBeCloseTo(z.wymiana, 6); expect(tk(plan) - tk({ ...plan, sztuka: { ...plan.sztuka, tm: plan.sztuka.tm - 10 } })).toBeCloseTo(z.mocowanie, 6);
      for (const x of plan.zabiegi) expect(blad(x), x.id).toBeNull();
    }
  });
  it("dane bez sensu dostają powód", () => { expect(blad(p("tocz", { D: 30, d: 40 }))).toBe("srednice"); expect(blad(p("plan", { ae: 80, D: 50 }))).toBe("ae"); expect(blad(p("wierc", { phi: 20 }))).toBe("kat"); });
  it("zapis: obce i uszkodzone dane nie wchodzą", () => {
    expect(czyscPlan(null)).toBeNull(); expect(czyscPlan({ zabiegi: "x" })).toBeNull();
    const q = czyscPlan({ zabiegi: [{ id: "a", r: "tocz", n: 5, wym: 1, p: { D: -3, d: "7", l: 80 } }, { id: "a", r: "obcy" }, { id: "a", r: "gwint", p: { i: 2.6 } }], sztuka: { N: 0 } })!; expect(q.zabiegi.map((x) => x.r)).toEqual(["tocz", "gwint"]); expect(q.zabiegi[0]).toMatchObject({ n: "", wym: false, p: { D: 50, d: 40, l: 80 } }); expect(q.zabiegi[1].p.i).toBe(3); expect(new Set(q.zabiegi.map((x) => x.id)).size).toBe(2); expect(q.sztuka.N).toBe(50); expect(czyscPlan(JSON.parse(JSON.stringify(TOKARKA)))).toEqual(TOKARKA);
  });
  it("zapis czasu", () => expect([4, 12.44, 59.96, 60, 84.4, 3599.4, 3600, 7500].map(czas)).toEqual(["4 s", "12,4 s", "1 min 0 s", "1 min 0 s", "1 min 24 s", "59 min 59 s", "1 h 0 min", "2 h 5 min"]));
});

describe("strona", () => {
  const pokaz = () => { const el = document.createElement("div"), r = createRoot(el); document.body.append(el); korzenie.push(r); act(() => r.render(createElement(CzasObrobki))); return el; };
  const guzik = (el: HTMLElement, n: string) => [...el.querySelectorAll("button")].find((b) => b.textContent === n || b.textContent!.startsWith(n))!, klik = (el: HTMLElement, n: string) => act(() => guzik(el, n).click());
  const wpisz = (i: HTMLInputElement, v: string) => act(() => { Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!.set!.call(i, v); i.dispatchEvent(new Event("input", { bubbles: true })); });
  const pole = (el: HTMLElement, n: string) => [...el.querySelectorAll<HTMLInputElement>(".calc-inp input")].find((i) => i.getAttribute("aria-label")?.startsWith(n))!, wynik = (el: HTMLElement, l: string) => [...el.querySelectorAll(".calc-out")].find((o) => o.querySelector(".calc-out-l")!.textContent === l)?.querySelector(".calc-out-v")?.textContent?.trim();
  it("dodanie, zmiana, usunięcie i cofnięcie zabiegu", () => {
    const el = pokaz(), t0 = wynik(el, "Czas cyklu"); expect(el.querySelectorAll(".cz-zab").length).toBe(4); expect(t0).toBe(czas(zsumuj(FREZARKA).cykl));
    klik(el, "Dodaj zabieg"); klik(el, "Inna czynność"); expect(el.querySelectorAll(".cz-zab").length).toBe(5); wpisz(pole(el, "Czas"), "30"); expect(wynik(el, "Czas cyklu")).toBe(czas(zsumuj(FREZARKA).cykl + 30));
    klik(el, "Usuń"); expect(wynik(el, "Czas cyklu")).toBe(t0); klik(el, "Cofnij"); expect(el.querySelectorAll(".cz-zab").length).toBe(5);
    klik(el, "Przykład: tokarka"); expect(wynik(el, "Czas cyklu")).toBe(czas(zsumuj(TOKARKA).cykl)); klik(el, "Wyczyść listę"); expect(el.textContent).toContain("Lista jest pusta"); expect(wynik(el, "Czas cyklu")).toBe("—");
    klik(el, "Cofnij"); expect(wynik(el, "Czas cyklu")).toBe(czas(zsumuj(TOKARKA).cykl)); klik(el, "Wyczyść listę"); wpisz(pole(el, "Ruch szybki"), "25"); expect(guzik(el, "Cofnij")).toBeUndefined();
    expect(JSON.parse(localStorage.getItem("gcat:czas-obrobki")!).zabiegi).toEqual([]);
  });
  it("błędne pole i błędne dane gaszą wynik; każdy rodzaj zabiegu pokazuje wzory", () => {
    const el = pokaz(); klik(el, "1Głowica"); const v = pole(el, "Szerokość skrawania ae"); wpisz(v, "60"); expect(el.textContent).toContain("ae nie może być większa od średnicy freza"); expect(wynik(el, "Czas cyklu")).toBe("—"); wpisz(v, "40"); expect(wynik(el, "Czas cyklu")).not.toBe("—"); wpisz(v, ""); expect(el.querySelector(".calc-stale")).not.toBeNull(); wpisz(v, "40");
    for (const r of Object.keys(ZABIEGI) as Rodzaj[]) { klik(el, "Dodaj zabieg"); act(() => [...el.querySelectorAll<HTMLButtonElement>("#cz-dodaj button")].find((b) => b.querySelector("b")!.textContent === ZABIEGI[r].n)!.click()); expect(el.querySelector(".calc-formulas h2")!.textContent, r).toContain(ZABIEGI[r].n); expect(el.querySelectorAll(".calc-formulas .calc-wz").length, r).toBeGreaterThanOrEqual(r === "inny" ? 3 : 5); expect(wynik(el, "Czas cyklu"), r).not.toMatch(/NaN|—/); }
  });
});
