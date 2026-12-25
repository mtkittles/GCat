import { isFinished, progressKey, type LessonProgress, type ProgressStore } from "@/lib/progress";

/*
  Od której lekcji wrócić do nauki (audyt 2026-12-25): ostatnio otwarta, a gdy jest ukończona — następna nieukończona
  po niej w tej samej ścieżce. Wcześniej brana była pierwsza nieukończona z listy, więc po F0.1–F0.3 strona cofała do FP.1.
*/
type Lekcja = { track: string; id: string };
export type Powrot<L> = { lekcja: L; /** true — nieskończona, ostatnio otwarta; false — następna do zrobienia */ otwarta: boolean; t: number };

const czas = (p?: LessonProgress) => Math.max(p?.visited ?? 0, p?.quiz?.at ?? 0);

export function powrotDoLekcji<L extends Lekcja>(lekcje: L[], store: ProgressStore): Powrot<L> | null {
  const P = (l: L) => store[progressKey(l.track, l.id)];
  let ost = -1;
  // ukończona bez daty otwarcia (starszy zapis, dane z konta): liczy się najdalsza na liście
  lekcje.forEach((l, i) => { const p = P(l); if (p && (czas(p) || isFinished(p)) && (ost < 0 || czas(p) >= czas(P(lekcje[ost])))) ost = i; });
  if (ost < 0) return null;
  const l = lekcje[ost], t = czas(P(l));
  if (!isFinished(P(l))) return { lekcja: l, otwarta: true, t };
  const sciezka = lekcje.filter((x) => x.track === l.track), i = sciezka.indexOf(l);
  const dalej = [...sciezka.slice(i + 1), ...sciezka.slice(0, i)].find((x) => !isFinished(P(x)));
  return dalej ? { lekcja: dalej, otwarta: false, t } : null;
}
