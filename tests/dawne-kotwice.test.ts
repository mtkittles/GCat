// @vitest-environment happy-dom
/* Raport 01–09, paczka G: dawne odnośniki do sekcji (T22), filtry w adresie (T21). */
import { readFileSync } from "node:fs";
import { act, createElement, type ReactElement } from "react";
import { createRoot } from "react-dom/client";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it } from "vitest";
import TechDzialList from "@/components/technologia/TechDzialList";
import { DAWNE_KOTWICE, kotwiceGdzieIndziej, kotwiceTutaj } from "@/lib/dawne-kotwice";
import { artykulMdx } from "@/lib/mdx/technologia";
import { doListy, artsOf } from "@/lib/technologia";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
const historia: Record<string, string[]> = JSON.parse(readFileSync("tests/fixtures/kotwice-technologia.json", "utf8"));
const teraz = (k: string) => new Set([...readFileSync(`content/technologia/${k}.mdx`, "utf8").matchAll(/^#{2,4} .*?\\?\{#([^}]+)\}\s*$/gm)].map((m) => m[1]));

describe("T22: dawne kotwice", () => {
  it("każda kotwica z historii istnieje albo ma cel (brak: dopisz w src/lib/dawne-kotwice.ts)", () => {
    const brak = Object.entries(historia).flatMap(([k, xs]) => { const t = teraz(k); return xs.filter((x) => !t.has(x) && !DAWNE_KOTWICE[k]?.[x]).map((x) => `${k}#${x}`); });
    expect(brak).toEqual([]);
  });
  it("cel istnieje, a dawna nazwa nie powtarza obecnej", () => {
    for (const [k, m] of Object.entries(DAWNE_KOTWICE)) for (const [stara, cel] of Object.entries(m)) {
      expect(teraz(k).has(stara), `${k}#${stara}`).toBe(false);
      const [adres, kotwica] = cel.startsWith("/") ? cel.split("#") : [k, cel];
      expect(teraz(adres.replace(/^\/(technologia|pomiar)\//, "")).has(kotwica), `${k}#${stara} → ${cel}`).toBe(true);
    }
  });
  it("artykuł ma ukryty cel w nagłówku, a spis treści i tekst bez zmian", async () => {
    const html = renderToStaticMarkup(await (await artykulMdx("narzedzia", "gwintownik"))!.render());
    const h = html.match(/<h2 id="dane-przykladu">.*?<\/h2>/)?.[0] ?? "";
    expect(h).toMatch(/<span[^>]* id="parametry-startowe"[^>]*><\/span>|<span id="parametry-startowe"[^>]*><\/span>/); expect(h.replace(/<[^>]+>/g, "")).toBe("Dane przykładu");
    expect(kotwiceTutaj("narzedzia/nawiertak")["dobór"].sort()).toEqual(["rodzaje", "zastosowanie"]);
    expect(kotwiceGdzieIndziej("proces/chlodzenie")).toEqual({ utrzymanie: "/technologia/proces/kontrola-cieczy#kontrola" });
  });
});

describe("T21: filtry działu w adresie", () => {
  const render = (el: ReactElement) => { const box = document.createElement("div"); document.body.append(box); const root = createRoot(box); act(() => root.render(el)); return { box, koniec: () => act(() => root.unmount()) }; };
  const wybierz = (b: HTMLElement, i: number, v: string) => act(() => { const s = b.querySelectorAll("select")[i]; Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, "value")!.set!.call(s, v); s.dispatchEvent(new Event("change", { bubbles: true })); });
  const lista = () => render(createElement(TechDzialList, { arts: artsOf("narzedzia").map(doListy), thumbs: {} }));
  afterEach(() => window.history.replaceState(null, "", "/"));
  it("wybór trafia do adresu, przeżywa ponowne otwarcie listy, „Wyczyść” zdejmuje oba", () => {
    const a = lista(), wszystkie = a.box.querySelectorAll("li").length;
    wybierz(a.box, 0, "toczenie"); wybierz(a.box, 1, "1");
    expect(window.location.search).toBe("?obrobka=toczenie&poziom=1");
    const ile = a.box.querySelectorAll("li").length; expect(ile).toBeLessThan(wszystkie); a.koniec();
    const b = lista(); expect(b.box.querySelectorAll("li").length).toBe(ile);
    act(() => b.box.querySelector<HTMLElement>(".tech-sel-clear")!.click());
    expect(window.location.search).toBe(""); expect(b.box.querySelectorAll("li").length).toBe(wszystkie); b.koniec();
  });
  it("nieznana wartość w adresie nie filtruje", () => {
    window.history.replaceState(null, "", "/?obrobka=cos&poziom=9");
    const a = lista(); expect(a.box.querySelectorAll("li").length).toBe(artsOf("narzedzia").length); a.koniec();
  });
});
