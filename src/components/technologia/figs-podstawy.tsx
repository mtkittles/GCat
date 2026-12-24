import type { ReactNode } from "react";
import { AtlasMetod, CoUsuwaMaterial, SprawdzMetody } from "./interaktywne-atlas";
import { RozpoznajZabieg, TrzyWskazowki, WiercenieNaTokarce } from "./interaktywne-rozpoznaj";
import { SprawdzPodstawy, ToczenieWalka } from "./interaktywne-podstawy";

/* Rysunki działu Podstawy obróbki skrawaniem (raport 01–09, F2a i F2b). */
export const podstawyFigs: Record<string, () => ReactNode> = {
  "tech-walek-z-preta": () => <ToczenieWalka />,
  "tech-sprawdz-podstawy": () => <SprawdzPodstawy />,
  "tech-atlas-metod": () => <AtlasMetod />,
  "tech-co-usuwa-material": () => <CoUsuwaMaterial />,
  "tech-rozpoznaj-zabieg": () => <RozpoznajZabieg />,
  "tech-wiercenie-tokarka": () => <WiercenieNaTokarce />,
  "tech-trzy-wskazowki": () => <TrzyWskazowki />,
  "tech-sprawdz-metody": () => <SprawdzMetody />,
};
