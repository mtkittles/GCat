// @vitest-environment happy-dom
/* Dział Podstawy i ścieżka „Uczę się od podstaw” (raport 01–09, F2a–F2c). */
import { act, createElement, type ReactElement } from "react";
import { createRoot } from "react-dom/client";
import { describe, expect, it } from "vitest";
import { glebokosc, SprawdzPodstawy, ToczenieWalka } from "@/components/technologia/interaktywne-podstawy";
import { AtlasMetod, CoUsuwaMaterial } from "@/components/technologia/interaktywne-atlas";
import { RozpoznajZabieg, TrzyWskazowki, WiercenieNaTokarce } from "@/components/technologia/interaktywne-rozpoznaj";
import { CECHY, etapy, KORPUS, ODPOWIEDZI, R_LOZ, R_LOZ0, RYS, SEKWENCJE, stan, WSKAZOWKI, X, zawez } from "@/lib/zabiegi";
import { ProgramyDemo, SprawdzToczenie, TrzyRuchy } from "@/components/technologia/interaktywne-programy";
import { KierunekFrezowania, KtoreKrawedzie, SprawdzFrezowanie } from "@/components/technologia/interaktywne-frezowanie";
import { carve, millMeta } from "@/components/simulator/heightmap";
import { FREZ, grubosc, katOstrza, katStyku, krawedz, praca, srodekX, szerokosc } from "@/lib/frezowanie-ruchy";
import { latheProfile } from "@/components/simulator/latheStock";
import { defaultSetup, inferTool } from "@/components/simulator/setup";
import { PROGRAMS } from "@/content/programy";
import { PODSTAWY_FREZOWANIE, PODSTAWY_TOCZENIE } from "@/content/programy/podstawy";
import { parseProgram, playLength } from "@/lib/parser";
import { validate } from "@/lib/parser/validate";
import { simTools } from "@/lib/programLibrary";
import { droga, naDrodze, PRET, stozek, zarys } from "@/lib/toczenie-ruchy";
import { MECHANIZMY, SCHEMATY } from "@/components/technologia/schematy-metod";
import { figCtx } from "@/components/fig";
import { dziura, GALEZIE, GWINT, METODY, PRZECIAGACZ, rGwintu, rPrzeciagniety, rZeba, suw, wGalezi } from "@/lib/metody";
import { renderToStaticMarkup } from "react-dom/server";
import { SCIEZKA } from "@/lib/sciezka";
import { artsObszaru, dzialyObszaru } from "@/lib/technologia";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
const render = (el: ReactElement) => { const box = document.createElement("div"); document.body.append(box); const root = createRoot(box); act(() => root.render(el)); return box; };
const suwak = (b: HTMLElement, v: number, i = 0) => act(() => { const s = b.querySelectorAll<HTMLInputElement>("input[type=range]")[i]; Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!.set!.call(s, String(v)); s.dispatchEvent(new Event("input", { bubbles: true })); });
const klik = (b: HTMLElement, t: string) => act(() => [...b.querySelectorAll<HTMLElement>("button")].find((x) => x.textContent?.startsWith(t))!.click());

describe("Podstawy: dział i ścieżka", () => {
  it("Podstawy to pierwszy dział Technologii, przed Narzędziami", () => {
    const d = dzialyObszaru("tech").map((x) => x.slug);
    expect(d[0]).toBe("podstawy");
    expect(d.indexOf("podstawy")).toBeLessThan(d.indexOf("narzedzia"));
    expect(d).toHaveLength(9);
  });
  it("każdy krok ścieżki prowadzi do istniejącego, publicznego artykułu", () => {
    const keys = new Set(artsObszaru("tech").map((a) => a.key));
    expect(SCIEZKA).toHaveLength(8);
    for (const k of SCIEZKA) for (const a of k.art) expect(keys.has(a), a).toBe(true);
  });
});

describe("1.1 Czym jest obróbka skrawaniem", () => {
  it("głębokość skrawania z przykładu i pytań", () => {
    expect(glebokosc(32, 30)).toBe(1);
    expect(glebokosc(40, 37)).toBe(1.5);
    expect(glebokosc(30, 30)).toBeNull();
    expect(glebokosc(30, 32)).toBeNull();
  });
  it("model: brak naddatku i średnica większa od pręta dają komunikat zamiast wyniku", () => {
    const b = render(createElement(ToczenieWalka));
    expect(b.textContent).toContain("(32 − 30) / 2 = 1 mm");
    suwak(b, 32, 1);
    expect(b.textContent).toContain("Brak naddatku");
    suwak(b, 34, 1);
    expect(b.textContent).toContain("nie zwiększysz średnicy");
  });
  it("sprawdź się: 1,5 mm i mikroskopijne wióry", () => {
    const b = render(createElement(SprawdzPodstawy));
    klik(b, "1,5 mm");
    expect(b.textContent).toContain("(40 − 37) / 2 = 1,5 mm");
  });
});

describe("1.2 Atlas metod obróbki ubytkowej", () => {
  it("piętnaście metod skrawania oraz EDM i ECM w trzech gałęziach", () => {
    expect(GALEZIE.map((g) => wGalezi(g.id).length)).toEqual([11, 4, 2]);
    expect(new Set(METODY.map((m) => m.id)).size).toBe(17);
    expect(Object.keys(SCHEMATY).sort()).toEqual(METODY.map((m) => m.id).sort());
  });
  it("odnośnik mają tylko metody z istniejącą kartą narzędzia", () => {
    const keys = new Set(artsObszaru("tech").map((a) => a.key)), z = METODY.filter((m) => m.karta);
    expect(z.map((m) => m.id)).toEqual(["toczenie", "frezowanie", "wiercenie", "rozwiercanie", "wytaczanie", "gwintowanie"]);
    for (const m of z) expect(keys.has(m.karta!), m.karta).toBe(true);
    for (const m of METODY) if (m.lekcja) expect(keys.has(m.lekcja), m.lekcja).toBe(true);
  });
  it("każdy schemat i powiększenie rysuje się bez NaN w całym przebiegu, strefa pracy w polu rysunku", () => {
    const c = figCtx("t");
    for (const id of Object.keys(SCHEMATY)) for (let i = 0; i <= 40; i++) {
      const s = SCHEMATY[id](i / 40, c, "t");
      expect(renderToStaticMarkup(createElement("svg", null, s.g, s.l)), `${id} ${i}`).not.toMatch(/NaN|undefined|Infinity/);
      expect(s.z[0] >= 0 && s.z[0] <= 360 && s.z[1] >= 0 && s.z[1] <= 220, `${id} ${i}: ${s.z}`).toBe(true);
    }
    for (const id of Object.keys(MECHANIZMY)) for (let i = 0; i <= 40; i++) expect(renderToStaticMarkup(createElement("svg", null, MECHANIZMY[id](i / 40, c)))).not.toMatch(/NaN|undefined|Infinity/);
  });
  it("otwór: dno ślepe do przebicia, powiercanie zostawia otwór wstępny pod wiertłem", () => {
    expect(dziura(20, 12, 90, 96, 190)).toEqual([[0, 96]]);
    expect(dziura(20, 12, 150, 96, 190)).toEqual([[20, 96], [20, 138], [0, 150]]);
    expect(dziura(20, 12, 210, 96, 190)).toEqual([[20, 96], [20, 190]]);
    const p = dziura(26, 15.6, 150, 96, 190, 13);
    expect(p[p.length - 1]).toEqual([13, 190]);
    expect(p.every(([r]) => r >= 13 && r <= 26)).toBe(true);
  });
  it("przeciąganie: otwór rośnie po każdym zębie i kończy na wymiarze ostatniego", () => {
    expect(rPrzeciagniety(200, 190)).toBe(PRZECIAGACZ.r0);
    expect(rPrzeciagniety(200, 200)).toBe(rZeba(0));
    expect(rPrzeciagniety(200, 200 + PRZECIAGACZ.podzialka)).toBe(rZeba(1));
    expect(rPrzeciagniety(200, 2000)).toBe(rZeba(PRZECIAGACZ.zeby - 1));
  });
  it("gwintownik schodzi o skok na obrót: gotowy zarys nie przesuwa się względem ścianki", () => {
    for (let y = 100; y < 130; y++) { expect(rGwintu(y, 200)).toBeCloseTo(rGwintu(y + GWINT.P, 200 + GWINT.P), 9); expect(rGwintu(y, 200)).toBeCloseTo(rGwintu(y, 260), 9); }
  });
  it("suw: roboczy, powrotny, dopiero potem posuw", () => {
    expect(suw(0, 6)).toMatchObject({ nr: 0, roboczy: true, s: 0, posuw: 0 });
    for (let i = 0; i < 600; i++) { const q = suw(i / 600, 6); if (q.posuw > 0) expect([q.roboczy, q.s]).toEqual([false, 0]); }
    expect(suw(1, 6).nr).toBe(5);
  });
  it("atlas: wybór metody z innej gałęzi, odnośnik i powiększenie bez napisów", () => {
    const b = render(createElement(AtlasMetod));
    expect([...b.querySelectorAll("a.met-link")].map((x) => x.getAttribute("href"))).toEqual(["/technologia/podstawy/toczenie", "/technologia/narzedzia/noz-tokarski-zewnetrzny"]);
    klik(b, "SkrawanieObróbka ścierna");
    klik(b, "Honowanie");
    expect(b.textContent).toContain("ruch głowicy tam i z powrotem");
    expect(b.querySelector("a.met-link")).toBeNull();
    expect(b.querySelector("svg[role=img]")!.textContent).toContain("ruch główny");
    klik(b, "Powiększ strefę");
    expect(b.querySelector("svg[role=img]")!.textContent).not.toContain("ruch główny");
  });
  it("co usuwa materiał: cztery metody, suwak zatrzymuje ruch", () => {
    const b = render(createElement(CoUsuwaMaterial));
    act(() => [...b.querySelectorAll<HTMLElement>("[role=radio]")].find((x) => x.textContent === "ECM")!.click());
    expect(b.textContent).toContain("Obróbka elektrochemiczna");
    suwak(b, 20);
    expect(b.querySelector("output")!.textContent).toBe("20%");
    expect(b.textContent).toContain("Odtwórz ruch");
  });
});

describe("1.3 Jak rozpoznać sposób obróbki", () => {
  it("otwory korpusu mieszczą się w detalu i zostawiają między sobą ściankę", () => {
    const { dl, lozysko: l, kolek: k } = KORPUS;
    expect(l.x - l.d / 2).toBeGreaterThan(5);
    expect(k.x - k.d / 2 - (l.x + l.d / 2)).toBeGreaterThan(5);
    expect(dl - k.x - k.d / 2).toBeGreaterThan(5);
  });
  it("stan przed i po: wiercenie zaczyna w pełnym materiale, wytaczanie i rozwiercanie w istniejącym otworze", () => {
    expect(stan("wiercenie", 0).kolek).toBeNull();
    expect(stan("wiercenie", 1).kolek).toEqual([[RYS.rK0, RYS.yT], [RYS.rK0, RYS.yB]]);
    expect(stan("wytaczanie", 0).lozysko[0][0]).toBe(R_LOZ0);
    expect(stan("wytaczanie", 1).lozysko).toEqual([[R_LOZ, RYS.yT], [R_LOZ, RYS.yB]]);
    expect(stan("rozwiercanie", 0).kolek!.every(([r]) => r === RYS.rK0)).toBe(true);
    expect(stan("rozwiercanie", 1).kolek).toEqual([[RYS.rK, RYS.yT], [RYS.rK, RYS.yB]]);
    expect(stan("frezowanie", 0).xe).toBe(X(0));
    expect(stan("frezowanie", 1).xe).toBe(X(KORPUS.dl));
    expect(etapy(0.85)).toEqual({ praca: 1, odjazd: 0 });
    expect(etapy(1)).toEqual({ praca: 1, odjazd: 1 });
  });
  it("trzy wskazówki prowadzą do jednej metody, sprzeczne nie dają żadnej", () => {
    expect(zawez({})).toHaveLength(7);
    for (const [m, c] of Object.entries(CECHY)) { expect(zawez({ przed: c.przed[0], ostrza: c.ostrza[0], ruch: c.ruch[0] }), m).toEqual([m]); }
    for (const q of WSKAZOWKI) for (const [o] of q.opcje) expect(zawez({ [q.id]: o }).length, o).toBeGreaterThan(0);
    expect(zawez({ przed: "pelny", ostrza: "gwint" })).toEqual([]);
  });
  it("ćwiczenie: przed odpowiedzią rysunek nie nazywa ruchów ani zabiegu, po niej pokazuje uzasadnienie", () => {
    const b = render(createElement(RozpoznajZabieg)), svg = () => b.querySelector("svg[role=img]")!;
    SEKWENCJE.forEach((s, i) => {
      act(() => b.querySelectorAll<HTMLElement>("[role=radio]")[i].click());
      suwak(b, 40);
      expect(svg().textContent).not.toContain("ruch główny");
      expect(`${svg().getAttribute("aria-label")} ${s.widac}`.toLowerCase()).not.toMatch(/frezowan|wierc|wytacz|rozwier/);
      expect(b.querySelector(".rz-ostrze.is-on")).toBeNull();
      klik(b, ODPOWIEDZI.find(([z]) => z === s.id)![1]);
      expect(b.textContent).toContain(s.wniosek);
      expect(b.querySelector(".rz-ostrze.is-on")).not.toBeNull();
      expect(b.textContent).toContain(`Rozpoznane: ${i + 1} z 4`);
      for (const u of [0, 5, 20, 55, 84, 85, 92, 100]) { suwak(b, u); expect(svg().innerHTML).not.toMatch(/NaN|undefined|Infinity/); }
    });
    klik(b, "Przed"); expect(svg().textContent).toContain("⌀9,8");
    klik(b, "Po"); expect(svg().textContent).toContain("⌀10 H7");
  });
  it("wiercenie na tokarce i lista metod", () => {
    const b = render(createElement(WiercenieNaTokarce));
    for (const u of [0, 7, 50, 85, 100]) { suwak(b, u); expect(b.querySelector("svg[role=img]")!.innerHTML).not.toMatch(/NaN|undefined/); }
    klik(b, "Wiercenie"); expect(b.textContent).toContain("To wiercenie na tokarce");
    const w = render(createElement(TrzyWskazowki));
    expect(w.querySelectorAll(".rz-siatka li")).toHaveLength(7);
    klik(w, "Płytka z boku"); expect(w.querySelector("[role=status]")!.textContent).toBe("Zostaje jedna metoda: wytaczanie.");
    klik(w, "Pełny materiał"); expect(w.querySelector("[role=status]")!.textContent).toContain("Żadna");
  });
});

describe("1.3.1 Toczenie: osiem programów", () => {
  const po = (slug: string) => { // profil pręta po obróbce: promień zewnętrzny i otwór w kolumnie Z
    const p = PODSTAWY_TOCZENIE.find((x) => x.slug === slug)!, prog = parseProgram(p.src, { diameterX: true });
    const setup = { ...defaultSetup("lathe"), tools: simTools(p), stock: { ...defaultSetup("lathe").stock, ...p.stock, auto: false } };
    const L = prog.segments.map(playLength), pr = latheProfile(prog, prog.segments, L, L.reduce((a, b) => a + b, 0), setup)!;
    return (z: number) => { const k = Math.round((z - pr.z0) / pr.dz); return { rout: pr.rout[k], rin: pr.rin[k] }; };
  };
  it("bez błędów i ostrzeżeń, numery O3101–O3108, każdy w galerii i z lekcją", () => {
    PODSTAWY_TOCZENIE.forEach((p, i) => {
      const prog = parseProgram(p.src, { diameterX: true });
      expect([...prog.lines.flatMap((l) => l.errors), ...validate(prog, "fanuc").map((x) => x.msg)], p.slug).toEqual([]);
      expect(p.src.startsWith(`O${3101 + i} (`)).toBe(true);
      expect(PROGRAMS).toContain(p);
      expect(p.lesson?.href).toBe("/technologia/podstawy/toczenie");
      // lekcja przekazuje symulatorowi sam kod: narzędzie z komentarza ma być tym samym rodzajem co w galerii
      for (const m of p.src.matchAll(/T(\d{4}) \(([^)]*)\)/g)) expect(inferTool(m[2], "lathe")?.kind, m[0]).toBe(p.tools[Number(m[1])].kind);
    });
  });
  it("materiał po obróbce ma wymiary z opisu", () => {
    expect(po("toczenie-wzdluzne")(-20).rout).toBeCloseTo(15, 1);
    expect(po("toczenie-wzdluzne")(-45).rout).toBeCloseTo(16, 1);
    expect(po("toczenie-stozka")(-10).rout).toBeCloseTo(15, 1);
    expect(po("toczenie-profilowe")(-10).rout).toBeCloseTo(14, 1);
    expect(po("toczenie-rowka")(-10.5).rout).toBeCloseTo(14, 1);
    expect(po("toczenie-rowka")(-5).rout).toBeCloseTo(16, 1);
    expect(po("toczenie-wytaczanie")(-8).rin).toBeCloseTo(10, 1);
    expect(po("toczenie-wytaczanie")(-20).rin).toBeCloseTo(9, 1);
    expect(po("toczenie-wytaczanie")(-8).rout).toBeCloseTo(16, 1);
  });
  it("schemat trzech ruchów ma wymiary programów", () => {
    const src = (s: string) => PODSTAWY_TOCZENIE.find((x) => x.slug === s)!.src;
    expect(src("toczenie-wzdluzne")).toContain(`G00 X${PRET.czop.d}.\nG01 Z-${PRET.czop.l}.`);
    expect(src("toczenie-profilowe")).toContain(`G00 X${PRET.profil.d}.\nG01 Z-${PRET.profil.l}. F0.12\nG02 X32. Z-${PRET.profil.l + PRET.profil.R}. R${PRET.profil.R}.`);
    const k = droga("profil").at(-2)!; expect(k[0]).toBeCloseTo(-20, 9); expect(k[1]).toBeCloseTo(16, 9);
    expect(naDrodze(droga("czolo"), 1).p).toEqual([0, 0]);
    expect(zarys("wzdluz", 1, -58)).toEqual([[-58, 16], [-40, 16], [-40, 15], [expect.closeTo(-40, 6), 15], [0, 15], [0, 0]].filter((_, i) => i !== 3));
    expect(stozek(32, 28, 20).C).toBeCloseTo(0.2, 9);
    expect(stozek(32, 28, 20).kat).toBeCloseTo(5.71, 2);
  });
  it("schemat w całym przebiegu bez NaN; lista programów i pytania", () => {
    const b = render(createElement(TrzyRuchy));
    for (let i = 0; i < 3; i++) { act(() => b.querySelectorAll<HTMLElement>("[role=radio]")[i].click()); for (const u of [0, 1, 30, 60, 90, 99, 100]) { suwak(b, u); expect(b.querySelector("svg[role=img]")!.innerHTML).not.toMatch(/NaN|undefined/); } }
    const q = render(createElement(SprawdzToczenie)); klik(q, "Przecinanie pręta"); expect(q.textContent).toContain("kończy ruch na X0");
    expect(ProgramyDemo).toBeTypeOf("function");
  });
});

describe("1.3.2 Frezowanie: dwanaście programów", () => {
  const plyta = (slug: string) => { // wysokość materiału po obróbce w punkcie (x, y)
    const p = PODSTAWY_FREZOWANIE.find((q) => q.slug === slug)!, prog = parseProgram(p.src), L = prog.segments.map(playLength);
    const m = millMeta({ x0: 0, x1: 80, y0: 0, y1: 50, top: 0, bottom: -12 } as Parameters<typeof millMeta>[0], 1, 400);
    const h = new Float32Array((m.nx + 1) * (m.ny + 1)), setup = { ...defaultSetup("mill"), tools: simTools(p) }, S = L.reduce((a, b) => a + b, 0);
    carve(h, m, prog, L, setup, "mill", 0, S);
    return (x: number, y: number) => h[Math.round((y - m.minY) / m.cy) * (m.nx + 1) + Math.round((x - m.minX) / m.cx)];
  };
  it("bez błędów i ostrzeżeń, numery O3201–O3212, każdy w galerii i z lekcją", () => {
    expect(PODSTAWY_FREZOWANIE).toHaveLength(12);
    PODSTAWY_FREZOWANIE.forEach((p, i) => {
      const prog = parseProgram(p.src);
      expect([...prog.lines.flatMap((l) => l.errors), ...validate(prog, "fanuc").map((x) => x.msg)], p.slug).toEqual([]);
      expect(p.src.startsWith(`O${3201 + i} (`)).toBe(true);
      expect(PROGRAMS).toContain(p);
      expect(p.lesson?.href).toBe("/technologia/podstawy/frezowanie");
      for (const m of p.src.matchAll(/T0(\d) M06 \(([^)]*)\)/g)) { const t = inferTool(m[2], "mill")!, w = p.tools[Number(m[1])]; expect([t.kind, t.d], m[0]).toEqual([w.kind, w.d]); }
    });
  });
  it("materiał po obróbce ma wymiary z opisu", () => {
    const bok = plyta("frezowanie-walcowe"); expect(bok(40, 1)).toBe(-12); expect(bok(40, 3)).toBe(0);
    const st = plyta("frezowanie-walcowo-czolowe"); expect(st(40, 3.5)).toBeCloseTo(-3, 5); expect(st(40, 4.5)).toBe(0);
    for (const s of ["frezowanie-wspolbiezne", "frezowanie-przeciwbiezne"]) { const h = plyta(s); expect(h(40, 1.5)).toBeCloseTo(-3, 5); expect(h(40, 2.5)).toBe(0); }
    const r = plyta("frezowanie-rowka"); expect(r(40, 25)).toBeCloseTo(-3, 5); expect(r(40, 20.5)).toBeCloseTo(-3, 5); expect(r(40, 19.5)).toBe(0);
    const g = plyta("frezowanie-czolowe"); for (const y of [1, 25, 49]) expect(g(40, y)).toBeCloseTo(-0.5, 5);
    const k = plyta("frezowanie-kieszeni-kolowej"); expect(k(54.5, 25)).toBeCloseTo(-2, 5); expect(k(55.6, 25)).toBe(0);
    const o = plyta("frezowanie-konturu"); expect(o(40, 4.5)).toBeCloseTo(-2, 5); expect(o(40, 5.6)).toBe(0); expect(o(6, 6)).toBeCloseTo(-2, 5); expect(o(8, 8)).toBe(0);
    const s = plyta("frezowanie-srubowe"); expect(s(40, 25)).toBeCloseTo(-4, 5); expect(s(48.5, 25)).toBeCloseTo(-4, 5); expect(s(49.5, 25)).toBe(0);
    const t = plyta("frezowanie-trochoidalne-petle"); expect(t(5, 16.6)).toBeCloseTo(-2, 5); expect(t(5, 15.4)).toBe(0);
  });
  it("schemat kierunku ma dane programów O3204 i O3205; łuk styku 53°, warstwa od zera albo do zera", () => {
    const src = (s: string) => PODSTAWY_FREZOWANIE.find((x) => x.slug === s)!.src;
    expect(src("frezowanie-wspolbiezne")).toContain(`X90. Y${FREZ.Y}.\nG00 Z2.\nG01 Z-${FREZ.ap}. F100.\nG01 X-10.`);
    expect(src("frezowanie-przeciwbiezne")).toContain(`X-10. Y${FREZ.Y}.\nG00 Z2.\nG01 Z-${FREZ.ap}. F100.\nG01 X90.`);
    expect([srodekX("wsp", 0), srodekX("wsp", 1), srodekX("prz", 0), srodekX("prz", 1)]).toEqual([90, -10, -10, 90]);
    const A = katStyku(szerokosc(FREZ.Y)); expect((A * 180) / Math.PI).toBeCloseTo(53.13, 2); expect(grubosc(A, 0.05)).toBeCloseTo(0.04, 9);
    expect(katOstrza("wsp", 0)).toBeGreaterThan(A); expect(katOstrza("wsp", 1)).toBeLessThan(0);
    expect(katOstrza("prz", 0)).toBeLessThan(0); expect(katOstrza("prz", 1)).toBeGreaterThan(A);
    expect([krawedz("wsp", 60, 40), krawedz("wsp", 20, 40), krawedz("prz", 60, 40), krawedz("prz", 20, 40)]).toEqual([2, 0, 0, 2]);
  });
  it("pracujące krawędzie: bok 1, stopień 2, rowek 3 powierzchnie", () => {
    expect(praca(-3, -12.5)).toEqual({ ae: 2, sciany: 1, dno: false, ile: 1 });
    expect(praca(-1, -3)).toEqual({ ae: 4, sciany: 1, dno: true, ile: 2 });
    expect(praca(25, -3)).toEqual({ ae: 10, sciany: 2, dno: true, ile: 3 });
    expect(praca(-6, -3).ile).toBe(0);
  });
  it("grafiki w całym zakresie bez NaN; pytania", () => {
    const b = render(createElement(KierunekFrezowania));
    for (let i = 0; i < 2; i++) { act(() => b.querySelectorAll<HTMLElement>("[role=radio]")[i].click()); for (const u of [0, 1, 15, 50, 85, 99, 100]) { suwak(b, u); expect(b.querySelector("svg[role=img]")!.innerHTML).not.toMatch(/NaN|undefined/); } }
    expect(b.textContent).toContain("więc to frezowanie przeciwbieżne");
    const w = render(createElement(KtoreKrawedzie));
    for (let i = 0; i < 3; i++) { act(() => w.querySelectorAll<HTMLElement>("[role=radio]")[i].click()); for (const y of [-7, -5, -1, 5, 6, 25]) { suwak(w, y); expect(w.querySelector("svg[role=img]")!.innerHTML).not.toMatch(/NaN|undefined/); } }
    expect(w.textContent).toContain("pełne: trzy powierzchnie");
    const q = render(createElement(SprawdzFrezowanie)); klik(q, "R10"); expect(q.textContent).toContain("5 + 5 = 10 mm");
  });
});
