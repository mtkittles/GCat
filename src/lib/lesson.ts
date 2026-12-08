import type { Block } from "@/lib/article";

/*
  Stały szablon lekcji. Każda lekcja ma te same sekcje w tej samej kolejności:
  cel → teoria → przykład → spróbuj sam → typowe błędy → Fanuc/Sinumerik
  → test → program detalu → podsumowanie → źródła.
  Tekst obsługuje **pogrubienie**, `kod` i [[pojęcie]] / [[klucz|tekst]] (dymek).
*/

export type Question =
  /** Wybór jednej odpowiedzi. `code` — fragment programu pokazany nad pytaniem (np. „gdzie skończy narzędzie?”). */
  | { kind: "choice"; q: string; options: string[]; answer: number; why: string; fig?: string; review?: string; code?: string }
  /** Uzupełnij luki. W `template` luki to {0}, {1}…; `answers[i]` to akceptowane wartości luki i. */
  | { kind: "gap"; q: string; template: string; answers: string[][]; why: string; review?: string; code?: string }
  /** Znajdź błędny blok: `program` wielowierszowy, `answer` = indeks linii (od 0). */
  | { kind: "bughunt"; q: string; program: string; answer: number; why: string; review?: string }
  /** Zaznacz punkt na siatce (widok z góry, X w prawo, Y w górę). */
  | { kind: "point"; q: string; target: [number, number]; why: string; review?: string }
  /** Wskaż właściwe słowo w bloku. `block` dzielony po spacjach, `answer` = indeks słowa. */
  | { kind: "token"; q: string; block: string; answer: number; why: string; review?: string }
  /** Ułóż elementy w kolejności. `items` w kolejności wyświetlania, `answer` = indeksy items w poprawnej kolejności. */
  | { kind: "order"; q: string; items: string[]; answer: number[]; why: string; review?: string };

export interface JogGoal { x: number; y: number; z: number; label: string }
export interface PointTask { target: [number, number]; prompt: string; guides?: boolean }

export interface OffsetPart { reg: "G54" | "G55"; x: number; y: number; label: string }
export type OffsetGoal =
  | { kind: "move"; frame: "M" | "G54" | "G55"; x: number; y: number; label: string }
  | { kind: "set"; reg: "G54" | "G55"; x: number; y: number; label: string };

export type TaskCheck =
  | { t: "end"; x?: number; y?: number; z?: number; label: string }
  /**
   * Najazd: ruch szybki nad punkt (x, y) na wyższym Z, potem osobny ruch szybki w dół do z.
   * Dodatkowo żaden ruch szybki przed tym zjazdem nie może łączyć zmiany XY ze zmianą Z.
   */
  | { t: "approach"; x: number; y: number; z: number; label: string }
  /** Tor roboczy zgodny z wzorcem (bez ruchów szybkich). */
  | { t: "cut"; reference: string; tolerance?: number }
  /** `before: "move"` — kody muszą stać w blokach przed pierwszym ruchem programu. */
  | { t: "require"; codes: string[]; before?: "move" }
  | { t: "forbid"; codes: string[] }
  /**
   * Aktywny posuw F na ruchach roboczych danego rodzaju (sprawdzany stan wykonania, nie tekst):
   * "plunge" — G01 tylko w osi Z w dół, "xy" — ruchy robocze ze zmianą X/Y (G01/G02/G03).
   */
  | { t: "feed"; on: "plunge" | "xy"; f: number; label: string; /** dopuszczalna różnica F, domyślnie 0,001 */ tol?: number }
  /**
   * Stan w chwili ruchu roboczego (nie tekst programu): narzędzie we wrzecionie (po M06), rejestr H
   * aktywnej korekcji G43, obroty, kierunek, tryb wymiarów. `at` — tylko ruchy kończące się nad
   * punktem X Y; `on: "xy"` — tylko ruchy ze zmianą X/Y.
   */
  | {
      t: "state"; label: string; at?: { x: number; y: number }; on?: "cut" | "xy";
      /**
       * Filtry: `inLine` — tylko ruchy z bloków zawierających te słowa (np. "G74", "G76"); `nRange` — tylko bloki konturu N od–do
       * (cykle G70/G71 wykonują je ponownie, stan bloku to stan z ostatniego wykonania, np. z G70); `forTool` — tylko ruchy danego
       * narzędzia (tokarka: T0202 → 202).
       */
      inLine?: string; nRange?: [number, number]; forTool?: number;
      tool?: number; h?: number; s?: number; dir?: "cw" | "ccw"; abs?: boolean;
      /** Tokarka: true — aktywne G96 (stała prędkość skrawania), false — G97 (stałe obroty). */
      css?: boolean;
      /** Aktywna korekcja promienia: 40, 41 albo 42. */
      comp?: 40 | 41 | 42;
    }
  /** Kolejność: pierwszy blok ze słowami `first` (np. "G50", "G28 U") stoi przed pierwszym blokiem ze słowami `then`. */
  | { t: "order"; first: string; then: string; label: string }
  /** Tokarka: przed każdą zmianą noża po skrawaniu odjazd G28 U… (X), potem G28 W… (Z). */
  | { t: "retract"; label: string }
  /** Każda wymiana M06 przy zatrzymanym wrzecionie (M05 wcześniej). */
  | { t: "stopBeforeChange"; label: string }
  /** Postój G04 w punkcie (x, y, z) trwający co najmniej `min` sekund. */
  | { t: "dwell"; x: number; y: number; z: number; min: number; label: string }
  /** Zapis łuków: każdy blok z G02/G03 przez R albo przez I/J. */
  | { t: "arcFormat"; fmt: "R" | "IJ"; label: string }
  /** Kierunek obiegu konturu w XY (ruchy robocze ze zmianą X/Y): cw — zgodnie z ruchem wskazówek zegara. */
  | { t: "winding"; dir: "cw" | "ccw"; label: string }
  /** Chłodziwo aktywne na każdym ruchu roboczym; opcjonalnie wyłączone (M09) przed M05. */
  | { t: "coolant"; label: string; offBeforeStop?: boolean }
  /** G84: posuw zgodny ze skokiem — G94: F = S·P, G95: F = P — na każdym ruchu cyklu. */
  | { t: "tapFeed"; pitch: number; label: string }
  /** Ruchy szybkie przecinające pas X0–X1 (np. nad dociskiem) muszą przebiegać wyżej niż z. */
  | { t: "rapidAbove"; x0: number; x1: number; z: number; label: string };

export type LatheGoal =
  | { kind: "move"; x: number; z: number; label: string }
  | { kind: "setz"; label: string };

export type Practice =
  | { kind: "jog"; intro: string; goals: JogGoal[] }
  | { kind: "offset"; intro: string; parts: OffsetPart[]; goals: OffsetGoal[]; set?: boolean }
  /** Seria krótkich zadań w formacie testu, bez punktacji końcowej. */
  | { kind: "drill"; intro: string; questions: Question[] }
  /** Program z podglądem stanu modalnego w wybranej linii. */
  | { kind: "state"; intro: string; program: string }
  /** Dopisz do programu — edytor z symulatorem i sprawdzaniem. */
  /** Tokarka: ręczny przesuw X/Z z odczytem średnicy, opcjonalnie pomiar Z0. */
  | { kind: "lathejog"; intro: string; goals: LatheGoal[]; setZ?: boolean }
  /** G96: wykres obrotów w funkcji średnicy z limitem G50. */
  | { kind: "css"; intro: string; vc?: number; limit?: number }
  /** brief — dane i kroki zadania nad edytorem (zamiast długiego komentarza w kodzie). */
  | { kind: "task"; intro: string; brief?: string[]; /** Dodatkowy widok nad edytorem: przekrój Z dla G43. */ view?: "g43"; starter: string; checks: TaskCheck[]; hints?: string[]; solution: string; mode?: "mill" | "lathe" }
  | { kind: "points"; intro: string; tasks: PointTask[] };

export interface WorkedStep {
  x: string; code?: string;
  /** Lekcja przewijana (`worked.story`): linia programu przykładu (od 1), którą krok opisuje. Bez `line` — krok bez ruchu (np. rachunek), podgląd zostaje na poprzedniej linii. */
  line?: number;
  /** Krok obejmuje linie `line`…`lineTo` (np. trzy otwory cyklu, koniec programu) — podświetlone wszystkie, podgląd do `lineTo`. */
  lineTo?: number;
}

/**
 * Przykład sterowany przewijaniem (Etap 12, B3): program przyklejony obok kroków, krok ↔ linia,
 * podgląd toru w XY do tej linii. Program musi przechodzić walidator (audit:programy).
 */
export interface WorkedStory {
  program: string;
  /** Linia (od 1), do której program jest już wykonany przed pierwszym krokiem — stan z „Dane przykładu”. */
  from?: number;
  /** Półfabrykat w XY: [x0, y0, x1, y1]. */
  stock?: [number, number, number, number];
  /** Kontur gotowy w XY: prostokąt z promieniem naroży albo okrąg (kieszeń okrągła). */
  part?: { x: [number, number]; y: [number, number]; r?: number } | { cx: number; cy: number; d: number };
  /** Toczenie: pręt Ø`d` od Z `z[0]` do `z[1]` — widok Z w prawo, X w górę (górna połowa). */
  bar?: { d: number; z: [number, number] };
  /** Średnica freza — okrąg na końcu bieżącej linii (frezowanie). */
  tool?: number;
}

export interface LessonDoc {
  id: string; slug: string; title: string; minutes: number;
  /** Jedno zdanie: co uczeń umie po lekcji. */
  goal: string;
  /** Opis w Google, gdy `goal` nie wystarcza (np. lekcje P.1–P.3 wspólne dla obu ścieżek — B4 w SEO-01). Do 160 znaków. */
  seoOpis?: string;
  theory: Block[];
  /**
   * `data` — ramka „Dane przykładu”: pary [nazwa, wartość] — maszyna, jednostki, zero W, półfabrykat,
   * narzędzie, stan początkowy. Jedno miejsce na założenia zamiast rozrzucenia po tekście (#80 §5).
   */
  worked: { title: string; intro: string; data?: [string, string][]; fig?: string; steps: WorkedStep[]; result: string; story?: WorkedStory };
  practice: Practice[];
  /** danger: kolizja, uszkodzenie narzędzia albo zagrożenie dla operatora — czerwona karta; reszta neutralna. */
  pitfalls: { title: string; x: string; fig?: string; danger?: boolean }[];
  controllers?: { rows: [string, string, string][]; note?: string };
  /** Lekcja z własnym detalem (zadanie końcowe): program detalu przewodniego ścieżki pokazany jako zwinięty „Wcześniejszy projekt kursowy”, żeby nie mieszał się z nowym rysunkiem (audyt 12.2026, F8.1). */
  programArchive?: boolean;
  quiz: Question[];
  summary: string[];
  /** where — co źródło potwierdza; loc — rozdział i strona; url — odnośnik do konkretnej strony. */
  sources: { id: string; where: string; loc?: string; url?: string }[];
  /** Lekcja uczy natywnego języka Siemensa — profil i sekcja porównania zamiast domyślnego zapisu Fanuc. */
  dialect?: "sinumerik";
}
