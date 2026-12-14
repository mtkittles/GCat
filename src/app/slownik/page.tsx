import Glossary from "./Glossary";
import { daneHasel } from "./dane";
import { glossary } from "@/lib/content";
import { lessonsForGlossary } from "@/lib/lessonRefs";
import { meta } from "@/lib/seo";
export const metadata = meta({
  tytul: "Słownik pojęć obróbki i programowania — GCat",
  opis: "Słownik obróbki skrawaniem i programowania CNC po polsku: krótkie definicje haseł z odnośnikami do lekcji, w których pojęcie się pojawia.",
  sciezka: "/slownik",
});
export default function Page() {
  const refs = lessonsForGlossary(glossary);
  const lessons = Object.fromEntries(Object.entries(refs).map(([a, ls]) => [a, ls.map((l) => ({ id: l.id, title: l.title, href: l.href }))]));
  return <Glossary entries={glossary} lessons={lessons} dane={daneHasel(glossary)} />;
}
