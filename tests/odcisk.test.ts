import { readdirSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { joinFile, splitFile } from "@/lib/edytor/plik";
import { sprawdzArtykul, sprawdzOtwarte, sprawdzWpis } from "@/lib/edytor/walidacja";
import { cofnijSprawdzenie, dataKrotka, dzis, odcisk, poSprawdzeniu, stanSprawdzenia, trescSprawdzana } from "@/lib/odcisk";
import { artykuly } from "@/lib/technologia";

/* Data sprawdzenia artykułu (audyt, paczka 7b): poprawka języka ją zostawia, zmiana liczby, wzoru, programu albo źródła przywraca szkic. */
const Z = [{ id: "iso513", loc: "tab. 1" }, { id: "fanuc" }];
const T = `Frez ma średnicę 10 mm i cztery ostrza. Obroty wynoszą 3180 obr/min.

## Przykład {#przyklad-2}

<Wzor f="n = \\frac{1000 \\cdot v_c}{\\pi \\cdot D}" legend="D — średnica [mm]" caption="Obroty" />

1. Ustaw Z0 na górze.
2. Zobacz [[posuw|posuw]] i [lekcję](/nauka/frezowanie/f2-2).

<Sim>
\`\`\`
G00 X10. Y5.
G01 Z-2. F200
\`\`\`
</Sim>
`;
const o = odcisk(T, Z);

describe("odcisk artykułu", () => {
  it("poprawka języka, kolejność zdań, numery listy, adresy i kotwice go nie zmieniają", () => {
    expect(odcisk(T.replace("Frez ma średnicę 10 mm i cztery ostrza. Obroty wynoszą 3180 obr/min.", "Ustaw 3180 obr/min. Frez jest czteroostrzowy, o średnicy 10 mm."), Z)).toBe(o);
    expect(odcisk(T.replace("{#przyklad-2}", "{#przyklad-3}").replace("/f2-2", "/f2-3").replace("2. Zobacz", "- Zobacz"), Z)).toBe(o);
    expect(odcisk(T.replace("{1000 \\cdot v_c}", "{1000\\cdot v_c}"), [...Z].reverse())).toBe(o);
  });
  it.each([
    ["liczba", T.replace("3180", "3200"), Z], ["wzór", T.replace("\\pi \\cdot D", "\\pi \\cdot d"), Z], ["program", T.replace("Z-2.", "Z-3."), Z],
    ["kolejność bloków programu", T.replace("G00 X10. Y5.\nG01 Z-2. F200", "G01 Z-2. F200\nG00 X10. Y5."), Z],
    ["nowe źródło", T, [...Z, { id: "iso1832" }]], ["inna strona źródła", T, [{ id: "iso513", loc: "tab. 2" }, Z[1]]],
  ])("%s zmienia odcisk", (_n, t, z) => { expect(odcisk(t as string, z as typeof Z)).not.toBe(o); });
  it("rozkłada treść: program i wzór poza zwykłymi liczbami", () => {
    const t = trescSprawdzana(T, Z);
    expect(t.programy).toEqual(["G00 X10. Y5.\nG01 Z-2. F200"]); expect(t.wzory).toHaveLength(1); expect(t.liczby).toEqual(["0", "10", "3180"]);
  });
  it("stan: bez daty szkic, zgodny odcisk sprawdzony, inny odcisk wraca do szkicu z datą poprzedniego sprawdzenia", () => {
    const d = { sources: Z, sprawdzono: "2026-12-30", odcisk: o };
    expect(stanSprawdzenia({ sources: Z }, T)).toEqual({ dane: o, stan: "szkic" });
    expect(stanSprawdzenia(d, T)).toEqual({ dane: o, stan: "sprawdzony", sprawdzono: "2026-12-30" });
    expect(stanSprawdzenia(d, T.replace("10 mm", "12 mm"))).toMatchObject({ stan: "szkic", zmienionyPo: "2026-12-30" });
    expect(dataKrotka("2027-01-05")).toBe("5.01.2027"); expect(dzis(new Date("2026-12-31T23:30:00Z"))).toBe("2027-01-01");
  });
});

describe("zapis sprawdzenia", () => {
  it("dopisuje dwa pola, treść zostaje bajt w bajt, cofnięcie wraca do pierwotnego pliku, kontrola edytora przechodzi", async () => {
    for (const [plik, spr] of [["content/technologia/podstawy/toczenie.mdx", sprawdzArtykul], [`content/labs/${readdirSync("content/labs").find((f) => f.endsWith(".mdx"))}`, sprawdzWpis]] as const) {
      const bez = (() => { const x = splitFile(readFileSync(plik, "utf8")); return joinFile(x, cofnijSprawdzenie(x.data)); })(), p = splitFile(bez);
      const po = joinFile(p, poSprawdzeniu(p.data, p.body, "2026-12-30")), q = splitFile(po);
      expect(q.body).toBe(p.body); expect(po.split("\n").filter((l) => !bez.split("\n").includes(l)).map((l) => l.split(":")[0])).toEqual(["sprawdzono", "odcisk"]);
      expect(stanSprawdzenia(q.data as never, q.body).stan).toBe("sprawdzony");
      expect((await spr(plik, po, { publicFile: () => true })).problems).toEqual([]);
      expect(joinFile(q, cofnijSprawdzenie(q.data))).toBe(bez);
    }
  }, 30000);
  it("dane strony mają odcisk zgodny z plikiem, więc przycisk rozpozna tę samą treść", () => {
    for (const a of artykuly) { const p = splitFile(readFileSync(`content/technologia/${a.key}.mdx`, "utf8")); expect(odcisk(p.body, p.data.sources as typeof Z), a.key).toBe(a.dane); }
  });
  it("lista otwartych źródeł: tylko id z rejestru i data", () => {
    expect(sprawdzOtwarte(readFileSync("content/zrodla-otwarte.yaml", "utf8"))).toEqual([]);
    expect(sprawdzOtwarte("fanuc: 2026-12-30\n")).toEqual([]); expect(sprawdzOtwarte("nie-ma-takiego: 2026-12-30\nfanuc: wczoraj\n")).toHaveLength(2);
  });
});
