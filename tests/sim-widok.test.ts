// @vitest-environment happy-dom
import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import SimClient from "@/components/simulator/SimClient";

/* Widok startowy pokazu (<Sim widok="3d"> w treściach, wzór 2026-12-07): wiercenie i gwintowanie w 3D. */
const PROG = "G21 G90 G94 G17\nT2 M06\nG00 G43 H2 Z50.\nS1400 M03\nG00 X30. Y20.\nG99 G81 Z-5. R2. F140\nG80\nM30\n";
const render = (view?: "2d" | "3d") => renderToStaticMarkup(h(SimClient, { initial: PROG, mode: "mill", showcase: true, controls: true, editable: false, view }));

describe("Simulator: widok startowy", () => {
  it("domyślnie 2D — bez podglądu 3D", () => {
    expect(render()).not.toContain("Wczytywanie podglądu 3D");
  });
  it("view=3d — od razu podgląd 3D", () => {
    expect(render("3d")).toContain("Wczytywanie podglądu 3D");
  });
});
