import { describe, expect, it } from "vitest";
import { powrotDoLekcji } from "@/lib/powrot";

/* Powrót do nauki: ostatnio otwarta albo następna po ukończonej, nigdy pierwsza z listy (audyt 2026-12-25). */
const L = [..."FP.1 F0.1 F0.2 F0.3 F1.1".split(" ").map((id) => ({ track: "frezowanie", id })), { track: "toczenie", id: "T0.1" }, { track: "toczenie", id: "T0.2" }];
const w = (s: Record<string, object>) => { const r = powrotDoLekcji(L, s); return r && [r.lekcja.id, r.otwarta]; };

describe("powrót do lekcji", () => {
  it("bez historii nie ma wiersza", () => expect(w({})).toBeNull());
  it("po F0.1–F0.3 następna jest F1.1, nie FP.1", () => expect(w({ "frezowanie/F0.1": { visited: 1, read: true }, "frezowanie/F0.2": { visited: 2, read: true }, "frezowanie/F0.3": { visited: 3, read: true } })).toEqual(["F1.1", false]));
  it("nieskończona, ostatnio otwarta lekcja wraca sama", () => expect(w({ "frezowanie/F1.1": { visited: 1, read: true }, "toczenie/T0.1": { visited: 5 } })).toEqual(["T0.1", true]));
  it("ukończona bez daty: liczy się najdalsza na liście", () => expect(w({ "frezowanie/F0.1": { done: true }, "frezowanie/F0.2": { quiz: { score: 5, total: 5, at: 0 } } })).toEqual(["F0.3", false]));
  it("po ostatniej lekcji wraca do pominiętej, a ukończona ścieżka nie podsuwa drugiej", () => {
    const kon = (ids: string) => Object.fromEntries(ids.split(" ").map((id, i) => [`frezowanie/${id}`, { visited: i + 1, read: true }]));
    expect(w(kon("F0.1 F0.2 F0.3 F1.1"))).toEqual(["FP.1", false]); expect(w(kon("FP.1 F0.1 F0.2 F0.3 F1.1"))).toBeNull();
  });
});
