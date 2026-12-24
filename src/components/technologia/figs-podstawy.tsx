import type { ReactNode } from "react";
import { AtlasMetod, CoUsuwaMaterial, SprawdzMetody } from "./interaktywne-atlas";
import { PODSTAWY_FREZOWANIE, PODSTAWY_TOCZENIE } from "@/content/programy/podstawy";
import type { LibProgram } from "@/lib/programLibrary";
import { KierunekFrezowania, KtoreKrawedzie, SprawdzFrezowanie } from "./interaktywne-frezowanie";
import { ProgramyDemo, SprawdzToczenie, TrzyRuchy, type DemoProgram } from "./interaktywne-programy";
import { RozpoznajZabieg, TrzyWskazowki, WiercenieNaTokarce } from "./interaktywne-rozpoznaj";
import { SprawdzPodstawy, ToczenieWalka } from "./interaktywne-podstawy";

/* Rysunki działu Podstawy obróbki skrawaniem (raport 01–09, F2a–F2c). */
/** krótsze nazwy na przyciskach listy: „Frezowanie czołowe” → „Czołowe” */
const krotko = (t: string) => t.replace(/^Frezowanie gwintu$/, "Gwint").replace(/^Frezowanie (\p{L})/u, (_, x: string) => x.toUpperCase());
const demo = (l: LibProgram[]): DemoProgram[] => l.map((p) => ({ slug: p.slug, title: krotko(p.title), mode: p.mode, src: p.src, stock: p.stock as Record<string, number> | undefined, patrz: p.summary }));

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
  "tech-krawedzie-freza": () => <KtoreKrawedzie />,
  "tech-kierunek-frezowania": () => <KierunekFrezowania />,
  "tech-programy-frezowanie": () => <ProgramyDemo programy={demo(PODSTAWY_FREZOWANIE)} tytul="Dwanaście zabiegów na płycie 80 × 50 × 12" />,
  "tech-sprawdz-frezowanie": () => <SprawdzFrezowanie />,
  "tech-sprawdz-metody": () => <SprawdzMetody />,
};
