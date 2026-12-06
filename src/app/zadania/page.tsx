import ExerciseList from "./ExerciseList";
import ProgramPreview from "@/components/ProgramPreview";
import { exercises } from "@/lib/content";
import type { LibProgram } from "@/lib/programLibrary";
import { meta } from "@/lib/seo";

export const metadata = meta({
  tytul: "Zadania z G-kodu — GCat",
  opis: "Zadania z G-kodu ze sprawdzaniem toru: piszesz program, symulator porównuje go z wzorcem i pokazuje protokół odchyłki OK albo NOK.",
  sciezka: "/zadania",
});

/* Miniatury liczone przy budowie strony: detal z rozwiązania wzorcowego. */
export default function Page() {
  const previews = Object.fromEntries(exercises.map((e) => [e.slug,
    <ProgramPreview key={e.slug} id={`zx-${e.slug}`} p={{ slug: e.slug, title: e.title, mode: e.mode, category: "", level: "średni", summary: "", features: [], tools: (e.tools ?? {}) as LibProgram["tools"], stock: e.stock, src: e.reference }} />]));
  return <ExerciseList previews={previews} />;
}
