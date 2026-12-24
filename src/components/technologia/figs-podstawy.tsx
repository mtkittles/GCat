import type { ReactNode } from "react";
import { AtlasMetod, CoUsuwaMaterial, SprawdzMetody } from "./interaktywne-atlas";
import { PODSTAWY_TOCZENIE } from "@/content/programy/podstawy";
import type { LibProgram } from "@/lib/programLibrary";
import { ProgramyDemo, SprawdzToczenie, TrzyRuchy, type DemoProgram } from "./interaktywne-programy";
import { RozpoznajZabieg, TrzyWskazowki, WiercenieNaTokarce } from "./interaktywne-rozpoznaj";
import { SprawdzPodstawy, ToczenieWalka } from "./interaktywne-podstawy";

/* Rysunki działu Podstawy obróbki skrawaniem (raport 01–09, F2a i F2b). */
const demo = (l: LibProgram[]): DemoProgram[] => l.map((p) => ({ slug: p.slug, title: p.title, mode: p.mode, src: p.src, stock: p.stock as Record<string, number> | undefined, patrz: p.summary }));

export const podstawyFigs: Record<string, () => ReactNode> = {
  "tech-walek-z-preta": () => <ToczenieWalka />,
  "tech-sprawdz-podstawy": () => <SprawdzPodstawy />,
  "tech-atlas-metod": () => <AtlasMetod />,
  "tech-co-usuwa-material": () => <CoUsuwaMaterial />,
  "tech-rozpoznaj-zabieg": () => <RozpoznajZabieg />,
  "tech-wiercenie-tokarka": () => <WiercenieNaTokarce />,
  "tech-trzy-wskazowki": () => <TrzyWskazowki />,
  "tech-trzy-ruchy": () => <TrzyRuchy />,
  "tech-programy-toczenie": () => <ProgramyDemo programy={demo(PODSTAWY_TOCZENIE)} tytul="Osiem zabiegów na pręcie ⌀32" />,
  "tech-sprawdz-toczenie": () => <SprawdzToczenie />,
  "tech-sprawdz-metody": () => <SprawdzMetody />,
};
