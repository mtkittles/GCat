import type { ReactNode } from "react";
import { SprawdzPodstawy, ToczenieWalka } from "./interaktywne-podstawy";

/* Rysunki działu Podstawy obróbki skrawaniem (raport 01–09, F2a). */
export const podstawyFigs: Record<string, () => ReactNode> = {
  "tech-walek-z-preta": () => <ToczenieWalka />,
  "tech-sprawdz-podstawy": () => <SprawdzPodstawy />,
};
