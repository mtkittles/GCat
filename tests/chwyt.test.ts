// @vitest-environment happy-dom
import { readdirSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { chwyt, chwytPionowy, chwytPoziomy } from "@/lib/ui/chwyt";

const dotyk = (el: Element, typ: string, x: number, y: number) => { const e = new Event(typ, { cancelable: true, bubbles: true }); Object.assign(e, { touches: [{ clientX: x, clientY: y }] }); el.dispatchEvent(e); return e.defaultPrevented; };
const nowy = (r: typeof chwyt) => { const el = document.createElement("div"), koniec = r(el) as () => void; return { el, koniec }; };

describe("przeciąganie palcem w rysunku", () => {
  it("chwyt: strona stoi od pierwszego dotyku, po odmontowaniu znów się przewija", () => {
    const { el, koniec } = nowy(chwyt); expect(dotyk(el, "touchstart", 0, 0)).toBe(true); koniec(); expect(dotyk(el, "touchstart", 0, 0)).toBe(false);
  });
  it("chwyt w jednym kierunku: drugi przewija stronę", () => {
    const { el } = nowy(chwytPoziomy);
    expect(dotyk(el, "touchstart", 0, 0)).toBe(false); expect(dotyk(el, "touchmove", 9, 2)).toBe(true); expect(dotyk(el, "touchmove", 20, 40)).toBe(true); // decyzja zapada raz
    dotyk(el, "touchstart", 0, 0); expect(dotyk(el, "touchmove", 1, 9)).toBe(false); expect(dotyk(el, "touchmove", 40, 12)).toBe(false);
    const p = nowy(chwytPionowy).el; dotyk(p, "touchstart", 0, 0); expect(dotyk(p, "touchmove", 1, 9)).toBe(true); dotyk(p, "touchstart", 0, 0); expect(dotyk(p, "touchmove", 9, 1)).toBe(false);
  });
  it("każda grafika z ciągnięciem w SVG używa chwytu, a nie samego touch-action", () => {
    for (const d of ["src/components/technologia", "src/components/chropowatosc"]) for (const f of readdirSync(d).filter((x) => x.endsWith(".tsx"))) {
      const s = readFileSync(`${d}/${f}`, "utf8");
      if (/setPointerCapture/.test(s)) expect(s, f).toMatch(/ref=\{chwyt/);
      expect(s, f).not.toMatch(/touchAction/);
    }
  });
});
