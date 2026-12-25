import { readdirSync, readFileSync, statSync } from "node:fs";
import katex from "katex";
import { describe, expect, it } from "vitest";
import { doTex, skladWz } from "@/app/kalkulator/wz";

const pliki = (d: string): string[] => readdirSync(d).flatMap((f) => (statSync(`${d}/${f}`).isDirectory() ? pliki(`${d}/${f}`) : f.endsWith(".tsx") ? [`${d}/${f}`] : []));

describe("wzory w kalkulatorach", () => {
  it("po wzorze są podstawione liczby, a nie sam wynik (standard treści)", () => {
    const bez: string[] = []; let n = 0;
    for (const p of pliki("src/app/kalkulator")) for (const m of readFileSync(p, "utf8").matchAll(/<Wz label=(?:"([^"]+)"|\{)[\s\S]*?sub=\{([\s\S]*?)\} \/>/g)) { n++; if (/String\.raw`&= \\mathbf\{/.test(m[2])) bez.push(`${p}: ${m[1] ?? "?"}`); }
    expect(n).toBeGreaterThan(35); expect(bez).toEqual([]);
  });

  it("odstęp między wierszami zależy od wysokości wiersza", () => {
    expect(skladWz(String.raw`I &= \frac{a}{b}`, String.raw`&= \frac{1}{2} \\ &= 0{,}5`)).toBe(String.raw`\begin{aligned}I &= \frac{a}{b} \\[0.75em] &= \frac{1}{2} \\[0.75em] &= 0{,}5\end{aligned}`);
    expect(skladWz(String.raw`v &= n \cdot p`, "&= 2")).toContain(String.raw`\\[0.1em]`);
    expect(() => katex.renderToString(skladWz(String.raw`x &= \sqrt{a}`, String.raw`&= 1 \\[0.4em] &= 2`), { throwOnError: true })).not.toThrow();
  });

  it("liczby: przecinek, odstęp co trzy cyfry, potęga dziesięciu dla skrajnych", () => {
    expect([doTex(0.02021, 4), doTex(7853.98, 4), doTex(210000), doTex(-0.021, 4), doTex(0), doTex(12345678, 4)]).toEqual(["0{,}02021", "7854", String.raw`210\,000`, "-0{,}021", "0", String.raw`12\,345\,678`]);
    expect(doTex(0.0000123)).toBe(String.raw`1{,}23 \cdot 10^{-5}`);
  });
});
