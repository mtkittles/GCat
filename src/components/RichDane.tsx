"use client";
import type { ReactNode } from "react";
import { ustawRich, type RichDane as Dane } from "./rich-dane";

/** Podaje dane `rich()` komponentom klienta poniżej (przed ich renderem — także przy hydracji). */
export default function RichDane({ dane, children }: { dane: Dane; children: ReactNode }) {
  ustawRich(dane);
  return <>{children}</>;
}
