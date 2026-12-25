"use client";
import type { ReactNode } from "react";
import { diagrams } from "@/components/diagrams";
import CssWidget from "@/components/lesson/CssWidget";
import Narzedzie3D, { MODELE } from "@/components/narzedzie3d/Narzedzie3D";

/** Grafiki, których opisy zmienia edytor: rejestr rysunków, modele narzędzi z artykułów i wykres G96 z lekcji. */
export const grafiki: Record<string, () => ReactNode> = {
  ...diagrams,
  ...Object.fromEntries(MODELE.map((id) => [`model-${id}`, () => <Narzedzie3D id={id} />])),
  "lekcja-css": () => <CssWidget />,
};
