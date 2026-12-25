// @vitest-environment happy-dom
import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { existsSync, readFileSync } from "node:fs";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
vi.mock("next/link", () => ({ default: ({ href, children, ...p }: { href: string; children: React.ReactNode }) => createElement("a", { href, ...p }, children) }));
import HeroCta from "@/components/pulpit/HeroCta";
import { heroDetale } from "@/components/pulpit/heroData";
import SledzArtykul from "@/components/technologia/SledzArtykul";
import { adresOstatni, czyscOstatni, ostatni, WAZNY_DNI, zapiszOstatni } from "@/lib/ostatni-artykul";
import { artByKey } from "@/lib/technologia";

/* Strona główna, SG-14 (F, S i aktywny blok), SG-16 (powrót do artykułu), SG-17 i SG-18 (skróty). */
(globalThis as Record<string, unknown>).IS_REACT_ACT_ENVIRONMENT = true;
const korz: Root[] = [];
const pokaz = (e: React.ReactElement) => { const el = document.createElement("div"), r = createRoot(el); document.body.append(el); korz.push(r); act(() => r.render(e)); return el; };
const HREF = "/technologia/proces/drgania", O = { href: HREF, title: "Drgania", hash: "na-co-uważać", sekcja: "Na co uważać", t: 1000 };

describe("okno programu: dane technologiczne", () => {
  it("F i S każdego ruchu roboczego są zapisane w programie, ruch szybki nie ma posuwu", () => {
    for (const d of heroDetale()) {
      const kod = d.code.map((c) => c.t).join("\n"), F = new Set([...kod.matchAll(/\bF([\d.]+)/g)].map((m) => Number(m[1]))), S = new Set([...kod.matchAll(/\bS(\d+)/g)].map((m) => Number(m[1])));
      for (const s of d.segs) {
        if (s.kind === "rapid") expect(s.f, d.key).toBeNull(); else { expect(F.has(s.f!.v), `${d.key} L${s.line + 1}`).toBe(true); expect(s.f!.obr).toBe(d.mode === "lathe"); }
        expect(s.s, `${d.key} L${s.line + 1}`).not.toBeNull(); expect(S.has("vc" in s.s! ? s.s.vc : s.s!.n)).toBe(true); expect("vc" in s.s!).toBe(d.mode === "lathe");
      }
    }
  });
  it("aktywna funkcja: kod z linii albo modalny, w cyklu numer cyklu", () => {
    const [p] = heroDetale(), g = (tekst: string) => p.segs.find((s) => p.code[s.line].t.trim().startsWith(tekst))?.g;
    expect(g("G01")).toBe("G01"); expect(g("G99 G81")).toBe("G81"); expect(new Set(p.segs.map((s) => s.g)).size).toBeGreaterThan(3);
    for (const s of p.segs) { const m = /\bG0([0-3])\b/.exec(p.code[s.line].t); if (m && !/G8/.test(p.code[s.line].t)) expect(s.g).toBe(`G0${m[1]}`); }
  });
});

describe("powrót do artykułu", () => {
  beforeEach(() => { localStorage.clear(); act(() => zapiszOstatni(null)); });
  afterEach(() => { act(() => korz.splice(0).forEach((r) => r.unmount())); vi.useRealTimers(); document.body.innerHTML = ""; });

  it("pamięć: obcy adres, brak tytułu i stary wpis odpadają", () => {
    expect(czyscOstatni(O, 2000)).toEqual(O);
    for (const x of [null, {}, { ...O, href: "https://x.pl/technologia/a/b" }, { ...O, href: "/konto" }, { ...O, href: "//x.pl" }, { ...O, title: "" }, { ...O, t: "1" }]) expect(czyscOstatni(x, 2000)).toBeNull();
    expect(czyscOstatni(O, 1000 + WAZNY_DNI * 864e5)).toBeNull();
    expect(decodeURIComponent(adresOstatni(O))).toBe(`${HREF}#na-co-uważać`); expect(adresOstatni({ ...O, hash: "" })).toBe(HREF);
  });

  const LEKCJE = [{ track: "frezowanie" as const, id: "F1.1", title: "Budowa programu", href: "/nauka/frezowanie/x" }];
  it("przycisk: zawsze symulator; po czytaniu jeden wiersz z artykułem i sekcją", () => {
    const el = pokaz(createElement(HeroCta, { lessons: LEKCJE })); expect(el.querySelector(".is-primary")!.getAttribute("href")).toBe("/symulator"); expect(el.querySelectorAll("a")).toHaveLength(1);
    act(() => zapiszOstatni({ ...O, t: Date.now() }));
    expect(el.querySelector(".is-primary")!.getAttribute("href")).toBe("/symulator"); expect(el.querySelectorAll("a")).toHaveLength(2); expect(el.textContent).toContain("Ostatnio:Drgania, Na co uważać");
  });

  const strona = (zr: number) => { const y: Record<string, number> = { a: 0, b: 300, zrodla: zr }; for (const id of Object.keys(y)) { const h = document.createElement("h2"); h.id = id; h.getBoundingClientRect = () => ({ top: y[id] }) as DOMRect; document.body.append(h); } return y; };
  const sledz = () => pokaz(createElement(SledzArtykul, { href: HREF, title: "Drgania", sekcje: [{ id: "a", label: "A" }, { id: "b", label: "B" }] }));
  it("samo wejście nie zapisuje; po 15 s zapis z miniętą sekcją; dojście do źródeł usuwa", async () => {
    vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout", "Date", "requestAnimationFrame", "cancelAnimationFrame"] }); const y = strona(5000); sledz();
    vi.advanceTimersByTime(5000); expect(ostatni()).toBeNull(); vi.advanceTimersByTime(11000); expect(ostatni()).toMatchObject({ href: HREF, hash: window.innerHeight * 0.4 > 300 ? "b" : "a" });
    y.zrodla = 100; window.dispatchEvent(new Event("scroll")); vi.advanceTimersByTime(50); expect(ostatni()).toBeNull();
  });
  it("dojście do źródeł nie usuwa innego, wcześniej zaczętego artykułu", () => {
    vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout", "Date", "requestAnimationFrame", "cancelAnimationFrame"] }); zapiszOstatni({ ...O, href: "/pomiar/chropowatosc/x", t: Date.now() }); strona(100); sledz(); vi.advanceTimersByTime(16000);
    expect(ostatni()!.href).toBe("/pomiar/chropowatosc/x");
  });
});

it("skróty „Od czego zacząć”: cztery karty, trzy odnośniki w każdej, wszystkie strony istnieją", () => {
  const s = readFileSync("src/app/page.tsx", "utf8"), blok = s.slice(s.indexOf("const START"), s.indexOf("const RESZTA")), h = [...blok.matchAll(/href: "([^"]+)"/g)].map((m) => m[1]);
  expect(blok.match(/tab: "/g)).toHaveLength(4); expect(h).toHaveLength(12); expect(new Set(h).size).toBe(12);
  expect(h).toEqual(expect.arrayContaining(["/technologia/narzedzia", "/technologia/proces/diagnostyka"]));
  for (const x of h) { const [, o, d, a] = x.split("/"); if (o === "technologia" || o === "pomiar") expect(a ? !!artByKey(`${d}/${a}`) : existsSync(`content/technologia/${d}`), x).toBe(true); }
});
