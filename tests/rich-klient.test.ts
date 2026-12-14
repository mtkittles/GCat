import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { createElement, Fragment } from "react";
import { rich as richSerwer } from "@/components/Rich";
import { rich as richKlient } from "@/components/RichKlient";
import { daneRich } from "@/components/rich-serwer";
import { ustawRich, zbierzRich } from "@/components/rich-dane";
import { flat } from "@/lib/course";

/* SEO-08 cz. 2: quiz, zadania i budowa programu składają wzory i dymki z danych serwera — wynik ma być ten sam co z Rich.tsx. */
const html = (n: React.ReactNode[]) => renderToStaticMarkup(createElement(Fragment, null, ...n));
const napisy = (o: unknown, out: string[] = []): string[] => {
  if (typeof o === "string") out.push(o); else if (Array.isArray(o)) o.forEach((x) => napisy(x, out)); else if (o && typeof o === "object") Object.values(o).forEach((x) => napisy(x, out));
  return out;
};

describe("RichKlient = Rich", () => {
  it("wszystkie teksty lekcji z wzorem albo dymkiem", () => {
    let n = 0;
    for (const t of ["frezowanie", "toczenie"] as const) for (const l of flat(t)) {
      if (!l.doc) continue;
      ustawRich(daneRich(l.doc));
      for (const s of napisy(l.doc)) {
        const z = zbierzRich(s); if (!z.tex.size && !z.terms.size) continue;
        expect(html(richKlient(s)), `${l.id}: ${s.slice(0, 60)}`).toBe(html(richSerwer(s))); n++;
      }
    }
    expect(n).toBeGreaterThan(50);
  });
});
