import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { createElement } from "react";
import { heroDetale } from "@/components/pulpit/heroData";
import { poziomy, rzut } from "@/components/pulpit/bryla3d";
import { Walek3D } from "@/components/pulpit/walek3d";
import { celPrzejscia } from "@/lib/ui/wyjscie";
import { czyjGest } from "@/lib/ui/chwyt";
import { BLOK, klatka, kursor, osPokazu, T, WIDOK0, widokPokazu } from "@/components/pulpit/pokazScenariusz";
import Kroki from "@/components/Kroki";

/* Pokaz na pierwszym ekranie: scenariusz zgodny z programem płytki, karta kroków, przełączniki. */
const plik = (p: string) => readFileSync(`src/${p}`, "utf8");
describe("pokaz na pierwszym ekranie", () => {
  const [d] = heroDetale(), os = osPokazu(d);
  it("wpisywany blok jest blokiem programu, a frez rusza dopiero po jego wpisaniu", () => {
    expect(d.code[os.linia].t).toBe(BLOK); expect(d.segs[os.luk].kind).toBe("arc"); expect(d.segs[os.luk].g).toBe("G02");
    expect(klatka(0, d, os).znaki).toBe(-1); expect(klatka(T.napisane, d, os).znaki).toBe(BLOK.length); expect(T.luk).toBeGreaterThan(T.napisane);
    const przed = klatka(T.luk - 0.01, d, os); expect([przed.seg, przed.f]).toEqual([os.luk - 1, 1]);
  });
  it("czas idzie tylko w przód: ruch po ruchu, na końcu cały program i trzy odhaczone kroki", () => {
    let poprz = -1; for (let t = 0; t <= T.koniec; t += 0.05) { const k = klatka(t, d, os), x = k.seg + k.f; expect(x).toBeGreaterThanOrEqual(poprz - 1e-9); poprz = x; expect(k.os).toBeGreaterThanOrEqual(0); expect(k.os).toBeLessThanOrEqual(1); }
    const k = klatka(T.koniec, d, os); expect([k.seg, k.f, k.krok, k.os]).toEqual([d.segs.length - 1, 1, 3, 1]); expect(k.linia).toBe(d.code.length - 1);
  });
  it("kursor klika w linię, w „Uruchom” i chwyta model; obrót ciągnie płytkę w stronę ruchu dłoni", () => {
    expect([kursor(T.klikLinia).b, kursor(T.klikStart).b, kursor(T.chwyt).b]).toEqual(["linia", "start", "model"]); expect(kursor((T.chwyt + T.puszcza) / 2).reka).toBe(true);
    for (const [t, u] of [[T.klikLinia, 1], [T.klikStart, 1], [T.chwyt, 1]]) expect(kursor(t).u).toBeCloseTo(u, 3);
    // dłoń jedzie w lewo, więc punkt płytki najbliższy patrzącemu też
    const p = (az: number) => rzut([40 + 30 * Math.sin(-WIDOK0.az), 25 - 30 * Math.cos(WIDOK0.az), 0], { az, el: WIDOK0.el }, 1, 0, 0, [40, 25, -6])[0]; expect(widokPokazu(T.chwyt + 0.8).az).toBeLessThan(WIDOK0.az); expect(p(WIDOK0.az - 0.2)).toBeLessThan(p(WIDOK0.az));
  });
  it("gra tylko na ekranie, da się zatrzymać i obrócić samemu", () => { const s = plik("components/pulpit/Pokaz.tsx"); for (const x of ["naEkranie && idzie", "ruch || recznie", "Zatrzymaj pokaz", "onPointerDown={chwyc}", "ArrowLeft"]) expect(s).toContain(x); expect(plik("app/pulpit.css")).toMatch(/\.pk-model canvas \{[^}]*touch-action: pan-y/); });
});
describe("jeden wygląd modeli obróbki", () => {
  const [plytka, walek, korpus] = heroDetale();
  it("pokaz, etap „Program” i okno programu rysuje ten sam moduł", () => {
    for (const n of ["DrogaDetalu", "HeroWindow"]) expect(plik(`components/pulpit/${n}.tsx`), n).toContain("<BrylaPlotno"); expect(plik("components/pulpit/Pokaz.tsx")).toContain("nowyModel(d)"); expect(plik("components/pulpit/BrylaPlotno.tsx")).toContain("nowyModel(d)");
    expect(plik("app/page.tsx")).toContain("<DrogaDetalu d={DETALE[0]} />");
  });
  it("warstwy materiału to głębokości z programu", () => { expect(poziomy(plytka.segs)).toEqual([-2, -3]); expect(poziomy(korpus.segs)).toEqual([-5]); expect(korpus.bryla!.spod).toBeLessThan(-12); });
  it("wałek po programie: ⌀30 do Z−30, ⌀40 do Z−55, dalej surowy pręt ⌀50 i faza na czole", () => {
    const w = new Walek3D(walek), r = (z: number) => w.odcinki().find((o) => z > o.z0 && z < o.z1)!.r;
    expect(r(-10)).toBe(25); w.wytnij(walek.segs.length - 1, 1);
    expect([r(-15), r(-45), r(-60)].map((x) => Math.round(x * 100) / 100)).toEqual([15, 20, 25]); expect(r(-0.1)).toBeLessThan(14.3); expect(r(-0.1)).toBeGreaterThan(13.9);
    w.wytnij(0, 0); expect(r(-10)).toBe(25);
  });
});
describe("palec na modelu i przejście między stronami", () => {
  it("jeden gest robi jedną rzecz: w bok i na ukos obrót, w pionie przewijanie", () => {
    expect(czyjGest(3, 4)).toBeNull(); expect(czyjGest(12, 2)).toBe("obrot"); expect(czyjGest(-8, 10)).toBe("obrot"); expect(czyjGest(2, -14)).toBe("strona"); expect(czyjGest(-5, 12)).toBe("strona");
    for (const p of ["components/pulpit/Pokaz.tsx", "components/pulpit/BrylaPlotno.tsx", "components/tolerancje3d/scena-wspolna.ts"]) expect(plik(p), p).toContain("chwytModelu(");
  });
  it("przygasanie rusza tylko przy zwykłym kliknięciu odnośnika do innej strony serwisu", () => {
    const tu = { origin: "https://gcat.pl", pathname: "/" }, a = (x: object) => ({ button: 0, metaKey: false, ctrlKey: false, shiftKey: false, altKey: false, target: { closest: () => ({ target: "", origin: "https://gcat.pl", pathname: "/nauka", hasAttribute: () => false, ...x }) } }) as unknown as MouseEvent;
    expect(celPrzejscia(a({}), tu)).toBe("/nauka"); expect(celPrzejscia(a({ pathname: "/" }), tu)).toBeNull(); expect(celPrzejscia(a({ origin: "https://iso.org" }), tu)).toBeNull(); expect(celPrzejscia(a({ target: "_blank" }), tu)).toBeNull(); expect(celPrzejscia({ ...a({}), ctrlKey: true } as MouseEvent, tu)).toBeNull();
  });
  it("na telefonie bez obrazu całej strony: View Transitions wyłączone, pętle ruchu stają od dotknięcia", () => {
    expect(plik("lib/ui/prefs.ts")).toContain("document.startViewTransition=void 0"); for (const p of ["components/pulpit/Pokaz.tsx", "components/pulpit/DrogaDetalu.tsx", "components/pulpit/HeroWindow.tsx", "components/obszary/live.ts"]) expect(plik(p), p).toContain("!stoi()");
  });
});
describe("karta kroków i przełączniki", () => {
  it("stan kroku ma słowo dla czytnika, a krok do odhaczenia jest przyciskiem", () => {
    const h = renderToStaticMarkup(createElement(Kroki, { ton: "blad", tytul: "Do poprawy", kroki: [{ t: "A", stan: "zrobiony" }, { t: "B", stan: "blad", uwaga: "opis" }] })); expect(h).toContain("(zrobione)"); expect(h).toContain("(do poprawy)"); expect(h).toContain("kk-uw");
    expect(renderToStaticMarkup(createElement(Kroki, { ton: "czeka", tytul: "T", onKrok: () => {}, kroki: [{ t: "A", stan: "zrobiony" }, { t: "B", stan: "dalej" }] }))).toMatch(/aria-pressed="true"[\s\S]*aria-pressed="false"/);
  });
});
