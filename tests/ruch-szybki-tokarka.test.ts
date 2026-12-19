import { readdirSync, readFileSync, statSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { parseProgram, playLength } from "@/lib/parser";
import { carveLathe, initLatheProfile } from "@/components/simulator/latheStock";
import { defaultSetup, makeTool, withProgramTools, type Tool } from "@/components/simulator/setup";
import { flatBlocks } from "@/lib/article";
import { flat } from "@/lib/course";
import { exercises } from "@/lib/content";
import { gcodes } from "@/lib/gcodes";
import { mdxPrograms } from "@/lib/mdx/programs";
import { PROGRAMS } from "@/content/programy";

/*
  Raport wdrożeniowy 01–09, próba T01 (karta 04.18): ruch szybki nie może iść przez materiał.
  Model: ruch po prostej i profil detalu tuż przed tym ruchem — to kontrola geometrii demonstracji,
  nie dowód braku kolizji na maszynie (tor G00 zależy od sterowania, oprawki i szczęk tu nie ma).
*/
const CYKL = /\bG7[0-6]\b/;

/** Ruchy szybkie z przesunięciem w Z, które zagłębiają punkt narzędzia w materiał bardziej niż `tol` (mm na promieniu). */
export function szybkoPrzezMaterial(src: string, tools?: Record<string, Partial<Tool>>, tol = 0.25): string[] {
  const p = parseProgram(src, { diameterX: true });
  const notes: Record<number, string> = {}, used: number[] = [];
  for (const l of p.lines) {
    if (!/T\d+/.test(l.raw.replace(/\(.*?\)/g, "")) || !l.state.tool) continue;
    used.push(l.state.tool);
    const c = l.raw.match(/\(([^)]*)\)/)?.[1];
    if (c) notes[l.state.tool] = c;
  }
  const setup = withProgramTools(defaultSetup("lathe"), used, "lathe", notes);
  if (tools) setup.tools = { ...setup.tools, ...Object.fromEntries(Object.entries(tools).map(([n, t]) => [Number(n), { ...makeTool(t.kind!), ...t } as Tool])) };
  const L = p.segments.map(playLength), pr = initLatheProfile(p, p.segments, setup), out: string[] = [];
  if (!pr) return out;
  let acc = 0;
  p.segments.forEach((s, i) => {
    const raw = p.lines[s.line].raw.trim();
    // cykle G70–G76 liczą dosunięcia względem własnego naddatku; po G28 symulator nie pokazuje punktu
    // referencyjnego, więc pierwszy ruch rysuje z poprzedniego miejsca (ograniczenie widoku, nie programu)
    const poG28 = p.lines.slice(0, s.line).reverse().find((l) => /[XZUW]-?\d/.test(l.raw.replace(/\(.*?\)/g, "")));
    if (s.kind === "rapid" && Math.abs(s.to.z - s.from.z) > 0.01 && !CYKL.test(raw) && !/\bG28\b/.test(poG28?.raw ?? "")) {
      let worst = 0, at = "";
      for (let k = 1; k <= 400; k++) {
        const t = k / 400, x = s.from.x + (s.to.x - s.from.x) * t, z = s.from.z + (s.to.z - s.from.z) * t;
        const c = Math.round((z - pr.z0) / pr.dz);
        if (z > 0 || c < 0 || c >= pr.rout.length) continue;
        const w = Math.min(pr.rout[c] - x, x - pr.rin[c]);
        if (w > worst) { worst = w; at = `X${(x * 2).toFixed(2)} Z${z.toFixed(2)}`; }
      }
      if (worst > tol) out.push(`L${s.line + 1} ${raw}: ${worst.toFixed(2)} mm w materiale przy ${at}`);
    }
    carveLathe(pr, p, p.segments, L, acc, acc + L[i], setup);
    acc += L[i];
  });
  return out;
}

const naglowek = "G18 G21 G40 G80 G99\nG54\n(SUROWKA: PRET FI20, WYSIEG 50)\nT0404 (NOZ DO GWINTOW 60ST)\nG97 S800 M03\n";

describe("powrót po przejściu gwintu (04.18, T01)", () => {
  it("skośny powrót G00 X.. Z.. z głębi gwintu przecina materiał — tak wyglądał przykład przed poprawką", () => {
    const zle = `${naglowek}G00 X24. Z5.\nG00 X18.32 Z5.466\nG32 Z-25. F1.5\nG00 X24.\nG00 X18.12 Z5.521\nG32 Z-25. F1.5\nG00 X24.\nM30`;
    expect(szybkoPrzezMaterial(zle).join()).toContain("G00 X18.12 Z5.521");
  });
  it("rozdzielony powrót: X, potem Z przed czoło, dopiero potem dosunięcie", () => {
    const ok = `${naglowek}G00 X24. Z5.\nG00 X18.32\nG32 Z-25. F1.5\nG00 X24.\nG00 Z4.479\nG00 X18.12\nG32 Z-25. F1.5\nG00 X24.\nM30`;
    expect(szybkoPrzezMaterial(ok)).toEqual([]);
  });
});

describe("programy tokarskie w serwisie", () => {
  const items: { w: string; src: string; tools?: Record<string, Partial<Tool>> }[] = [];
  for (const g of gcodes) if (g.example && (g.exampleMode ?? (g.turning && !g.milling ? "lathe" : "mill")) === "lathe") items.push({ w: `kody/${g.slug}`, src: g.example });
  for (const e of exercises) if (e.mode === "lathe") items.push({ w: `zadania/${e.slug}`, src: e.reference });
  for (const f of readdirSync("content/kody").filter((x) => x.endsWith(".mdx")))
    mdxPrograms(readFileSync(`content/kody/${f}`, "utf8")).forEach((p, i) => { if (p.mode === "lathe") items.push({ w: `karta ${f} ${i}`, src: p.src }); });
  for (const l of flat("toczenie")) {
    const d = l.doc; if (!d) continue;
    if (d.worked.story?.program) items.push({ w: `${d.id} przykład`, src: d.worked.story.program });
    flatBlocks(d.theory).forEach((b, i) => { if ((b.t === "sim" || b.t === "demo") && (b.mode ?? "lathe") === "lathe") items.push({ w: `${d.id} blok ${i}`, src: b.src }); });
    d.practice.forEach((p, i) => { if (p.kind === "task" && (p.mode ?? "lathe") === "lathe") items.push({ w: `${d.id} zadanie ${i}`, src: p.solution }); });
  }
  for (const p of PROGRAMS) if (p.mode === "lathe") items.push({ w: `programy/${p.slug}`, src: p.src, tools: p.tools as Record<string, Partial<Tool>> });
  const T = "content/technologia";
  for (const d of readdirSync(T).filter((x) => statSync(`${T}/${x}`).isDirectory())) for (const f of readdirSync(`${T}/${d}`).filter((x) => x.endsWith(".mdx")))
    mdxPrograms(readFileSync(`${T}/${d}/${f}`, "utf8")).forEach((p, i) => { if (p.mode === "lathe") items.push({ w: `${d}/${f} ${i}`, src: p.src }); });

  it("jest co sprawdzać", () => expect(items.length).toBeGreaterThan(60));
  it("żaden ruch szybki nie przechodzi przez materiał", () => {
    expect(items.flatMap((it) => szybkoPrzezMaterial(it.src, it.tools).map((m) => `${it.w} ${m}`))).toEqual([]);
  }, 60000);
});

describe("cykl G76: tor przejść", () => {
  const g76 = `${naglowek}G00 X24. Z5.\nG76 P010060 Q50 R0.05\nG76 X18.12 Z-25. P940 Q400 F1.5\nM30`;
  const p = parseProgram(g76, { diameterX: true });
  const nitki = p.segments.filter((s) => s.kind === "linear");
  it("sześć przejść, każde kończy się dokładnie na zaprogramowanym Z-25 (punkt D, FANUC B-64604EN-1, 4.2.7)", () => {
    expect(nitki).toHaveLength(6);
    for (const s of nitki) { expect(s.to.z).toBe(-25); expect(s.from.x).toBe(s.to.x); }
    expect(nitki.at(-1)!.to.x * 2).toBeCloseTo(18.12, 6);
  });
  it("start przesuwa się w kierunku skrawania o głębokość · tg 30° — tnie krawędź prowadząca", () => {
    expect(nitki[0].from.z).toBeCloseTo(5 - 0.4 * Math.tan(Math.PI / 6), 6);
    for (let i = 1; i < nitki.length; i++) expect(nitki[i].from.z).toBeLessThanOrEqual(nitki[i - 1].from.z);
    expect(nitki.at(-1)!.from.z).toBeCloseTo(5 - 0.94 * Math.tan(Math.PI / 6), 6);
  });
  it("powrót z gwintu: najpierw X, potem Z", () => {
    const szybkie = p.segments.filter((s) => s.kind === "rapid" && s.from.z === -25);
    expect(szybkie).toHaveLength(12);
    for (const s of szybkie) expect(s.from.x === s.to.x || s.from.z === s.to.z).toBe(true);
  });
});
