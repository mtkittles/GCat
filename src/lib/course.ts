import type { LessonDoc } from "@/lib/lesson";
import { f0_1 } from "@/content/nauka/f0-1";
import { f0_2 } from "@/content/nauka/f0-2";
import { f0_3 } from "@/content/nauka/f0-3";
import { f1_1 } from "@/content/nauka/f1-1";
import { f1_2 } from "@/content/nauka/f1-2";
import { f1_3 } from "@/content/nauka/f1-3";
import { f1_4 } from "@/content/nauka/f1-4";
import { f1_5 } from "@/content/nauka/f1-5";
import { f2_1 } from "@/content/nauka/f2-1";
import { f2_2 } from "@/content/nauka/f2-2";
import { f2_3 } from "@/content/nauka/f2-3";
import { f2_4 } from "@/content/nauka/f2-4";
import { f3_1 } from "@/content/nauka/f3-1";
import { f3_2 } from "@/content/nauka/f3-2";
import { f3_3 } from "@/content/nauka/f3-3";
import { f3_4 } from "@/content/nauka/f3-4";
import { f3_5 } from "@/content/nauka/f3-5";
import { f4_1 } from "@/content/nauka/f4-1";
import { f4_2 } from "@/content/nauka/f4-2";
import { f4_3 } from "@/content/nauka/f4-3";
import { f5_1 } from "@/content/nauka/f5-1";
import { f5_2 } from "@/content/nauka/f5-2";
import { f5_3 } from "@/content/nauka/f5-3";
import { f5_4 } from "@/content/nauka/f5-4";
import { f6_1 } from "@/content/nauka/f6-1";
import { f6_2 } from "@/content/nauka/f6-2";
import { f6_3 } from "@/content/nauka/f6-3";
import { f7_1 } from "@/content/nauka/f7-1";
import { f7_2 } from "@/content/nauka/f7-2";
import { f8_1 } from "@/content/nauka/f8-1";
import { t0_1 } from "@/content/nauka/t0-1";
import { t0_2 } from "@/content/nauka/t0-2";
import { t0_3 } from "@/content/nauka/t0-3";
import { t1_1 } from "@/content/nauka/t1-1";
import { t1_2 } from "@/content/nauka/t1-2";
import { t1_3 } from "@/content/nauka/t1-3";
import { t2_1 } from "@/content/nauka/t2-1";
import { t2_2 } from "@/content/nauka/t2-2";
import { t2_3 } from "@/content/nauka/t2-3";
import { t3_1 } from "@/content/nauka/t3-1";
import { t3_2 } from "@/content/nauka/t3-2";
import { t3_3 } from "@/content/nauka/t3-3";
import { t4_1 } from "@/content/nauka/t4-1";
import { t4_2 } from "@/content/nauka/t4-2";
import { t5_1 } from "@/content/nauka/t5-1";
import { t5_2 } from "@/content/nauka/t5-2";
import { t5_3 } from "@/content/nauka/t5-3";
import { t6_1 } from "@/content/nauka/t6-1";
import { t6_2 } from "@/content/nauka/t6-2";
import { t7_1 } from "@/content/nauka/t7-1";
import { t7_2 } from "@/content/nauka/t7-2";
import { t8_1 } from "@/content/nauka/t8-1";
import { t9_1 } from "@/content/nauka/t9-1";
import { podstawy } from "@/content/nauka/podstawy";

/*
  Plan kursu: dwie niezależne ścieżki (frezowanie, toczenie), każda z modułów i lekcji.
  Lekcja bez treści (`doc`) jest widoczna w planie jako „w przygotowaniu”.
  Kolejność w tablicach = kolejność nauki; na niej opiera się też program narastający.
*/

export type Track = "frezowanie" | "toczenie";

export interface PlanLesson { id: string; title: string; slug?: string; doc?: LessonDoc }
export interface Module {
  id: string; title: string;
  /** Umiejętność końcowa: co uczeń zrobi po module (pokazywane w planie ścieżki). */
  skill: string;
  lessons: PlanLesson[];
}
export interface TrackDef {
  key: Track; mode: "mill" | "lathe"; title: string; blurb: string; part: string;
  /** Profil zapisu przykładów — pokazywany nad treścią każdej lekcji ścieżki. */
  profile: string;
  banner: string; modules: Module[];
}

const L = (id: string, title: string, doc?: LessonDoc): PlanLesson => ({ id, title, doc, slug: doc?.slug });

export const tracks: Record<Track, TrackDef> = {
  frezowanie: {
    key: "frezowanie", mode: "mill", title: "Frezowanie",
    blurb: "Od osi XYZ do kieszeni, cykli wiercenia i podprogramów.",
    part: "Płytka 80 × 50 z zaokrąglonymi narożami",
    profile: "Przykłady są zapisane w języku Fanuc (ISO) dla trzyosiowej frezarki pionowej: milimetry, posuw na minutę (G94).",
    banner: "/img/banner-mill.jpg",
    modules: [
      { id: "P", title: "Podstawy", skill: "Rozpoznasz ruchy obrabiarki, nazwiesz elementy zespołu narzędziowego i wymienisz czynności przed pierwszym uruchomieniem programu.", lessons: podstawy("F").map((d) => L(d.id, d.title, d)) },
      { id: "F0", title: "Maszyna", skill: "Wskażesz osie frezarki, wyznaczysz punkt zerowy przedmiotu i zapiszesz go w rejestrze G54.", lessons: [
        L("F0.1", "Układ współrzędnych frezarki", f0_1),
        L("F0.2", "Punkty charakterystyczne: M, R i W", f0_2),
        L("F0.3", "G54–G59: przesunięcie punktu zerowego", f0_3),
      ] },
      { id: "F1", title: "Struktura programu", skill: "Odczytasz blok i określisz, które funkcje są aktywne. Napiszesz blok startowy i zakończenie programu.", lessons: [
        L("F1.1", "Blok, słowo i adres", f1_1),
        L("F1.2", "Modalność", f1_2),
        L("F1.3", "G90, G91: wymiary absolutne i przyrostowe", f1_3),
        L("F1.4", "G21, G17: jednostki i płaszczyzna pracy", f1_4),
        L("F1.5", "Blok startowy i koniec programu", f1_5),
      ] },
      { id: "F2", title: "Wrzeciono i narzędzie", skill: "Zapiszesz wymianę narzędzia, obroty, posuw i chłodziwo. Obliczysz S i F z parametrów skrawania.", lessons: [
        L("F2.1", "T, M06: wymiana narzędzia", f2_1),
        L("F2.2", "S, M03, M04, M05: obroty wrzeciona", f2_2),
        L("F2.3", "F, G94: posuw", f2_3),
        L("F2.4", "M08, M09: chłodziwo", f2_4),
      ] },
      { id: "F3", title: "Ruchy", skill: "Zaprogramujesz kontur z odcinków i łuków (R albo I, J) oraz postój G04.", lessons: [
        L("F3.1", "G00: ruch szybki", f3_1),
        L("F3.2", "G01: interpolacja liniowa", f3_2),
        L("F3.3", "G02, G03: łuk z promieniem R", f3_3),
        L("F3.4", "G02, G03: łuk ze środkiem I, J", f3_4),
        L("F3.5", "G04: postój", f3_5),
      ] },
      { id: "F4", title: "Korekcje", skill: "Włączysz korekcję długości i obejdziesz kontur z korekcją promienia, z bezpiecznym najazdem i odjazdem.", lessons: [
        L("F4.1", "G43: korekcja długości", f4_1),
        L("F4.2", "G41, G42, G40: korekcja promienia", f4_2),
        L("F4.3", "Najazd i odjazd od konturu", f4_3),
      ] },
      { id: "F5", title: "Cykle wiercenia", skill: "Wywiercisz i nagwintujesz układ otworów cyklami G81–G84, dobierając G98 albo G99.", lessons: [
        L("F5.1", "G81, G82: wiercenie i nawiercanie", f5_1),
        L("F5.2", "G83, G73: wiercenie z wycofaniem", f5_2),
        L("F5.3", "G84: gwintowanie", f5_3),
        L("F5.4", "G98, G99, G80: powrót i koniec cyklu", f5_4),
      ] },
      { id: "F6", title: "Planowanie i kieszenie", skill: "Splanujesz powierzchnię głowicą i obrobisz kieszeń prostokątną oraz okrągłą.", lessons: [
        L("F6.1", "Planowanie głowicą", f6_1),
        L("F6.2", "Kieszeń prostokątna", f6_2),
        L("F6.3", "Kieszeń okrągła", f6_3),
      ] },
      { id: "F7", title: "Podprogramy", skill: "Zapiszesz powtarzalny fragment jako podprogram na sterowaniu Fanuc i SINUMERIK.", lessons: [
        L("F7.1", "M98, M99: podprogram", f7_1),
        L("F7.2", "SINUMERIK: podprogramy i parametry", f7_2),
      ] },
      { id: "F8", title: "Zadanie końcowe", skill: "Napiszesz samodzielnie program konturu nowego przedmiotu, z innymi wymiarami, punktem zerowym i narzędziem.", lessons: [
        L("F8.1", "Zadanie końcowe: nowa płytka", f8_1),
      ] },
    ],
  },
  toczenie: {
    key: "toczenie", mode: "lathe", title: "Toczenie",
    blurb: "Od osi X i Z do cykli zgrubnych, rowków i gwintów.",
    part: "Wałek stopniowany z fazą, rowkiem i gwintem",
    profile: "Przykłady są zapisane w języku Fanuc (system A) dla tokarki dwuosiowej: X w średnicy, milimetry, posuw na obrót (G99).",
    banner: "/img/banner-turn.jpg",
    modules: [
      { id: "P", title: "Podstawy", skill: "Rozpoznasz ruchy obrabiarki, nazwiesz elementy zespołu narzędziowego i wymienisz czynności przed pierwszym uruchomieniem programu.", lessons: podstawy("T").map((d) => L(d.id, d.title, d)) },
      { id: "T0", title: "Maszyna", skill: "Odczytasz X jako średnicę, wyznaczysz punkt zerowy na splanowanym czole i zmierzysz nóż.", lessons: [
        L("T0.1", "Układ współrzędnych tokarki", t0_1),
        L("T0.2", "Programowanie średnicowe", t0_2),
        L("T0.3", "Punkt zerowy przedmiotu i położenie głowicy", t0_3),
      ] },
      { id: "T1", title: "Struktura programu", skill: "Odczytasz blok programu, użyjesz przyrostów U i W oraz napiszesz początek i koniec programu.", lessons: [
        L("T1.1", "Blok, adres i modalność", t1_1),
        L("T1.2", "X, Z, U, W: wymiary absolutne i przyrostowe", t1_2),
        L("T1.3", "Blok startowy tokarki i koniec programu", t1_3),
      ] },
      { id: "T2", title: "Wrzeciono i narzędzie", skill: "Wywołasz nóż z korekcją, ustawisz prędkość skrawania z ograniczeniem obrotów i posuw na obrót.", lessons: [
        L("T2.1", "T0101: nóż i jego korekcja", t2_1),
        L("T2.2", "G96, G97, G50: obroty wrzeciona", t2_2),
        L("T2.3", "G99, G95: posuw na obrót", t2_3),
      ] },
      { id: "T3", title: "Ruchy", skill: "Zaprogramujesz przejścia zgrubne i kontur wałka z fazami oraz łukami.", lessons: [
        L("T3.1", "G00: ruch szybki na tokarce", t3_1),
        L("T3.2", "G01: przejścia zgrubne i kontur z fazami", t3_2),
        L("T3.3", "G02, G03: łuki na tokarce", t3_3),
      ] },
      { id: "T4", title: "Korekcja promienia ostrza", skill: "Włączysz korekcję promienia ostrza i ustalisz kierunek ostrza w tabeli.", lessons: [
        L("T4.1", "G41, G42, G40: korekcja promienia ostrza", t4_1),
        L("T4.2", "Kierunek ostrza: R i T w tabeli korekcji", t4_2),
      ] },
      { id: "T5", title: "Cykle zgrubne", skill: "Zaprogramujesz obróbkę zgrubną i wykańczającą cyklami G71, G72 i G70 albo CYCLE95.", lessons: [
        L("T5.1", "G71, G70: cykl zgrubny i wykańczający", t5_1),
        L("T5.2", "G72: przejścia poprzeczne", t5_2),
        L("T5.3", "CYCLE95: obróbka konturu na SINUMERIK", t5_3),
      ] },
      { id: "T6", title: "Rowki i wiercenie osiowe", skill: "Zaprogramujesz rowek cyklem G75 i otwór w osi przedmiotu cyklem G74.", lessons: [
        L("T6.1", "G75: toczenie rowków", t6_1),
        L("T6.2", "G74: wiercenie w osi", t6_2),
      ] },
      { id: "T7", title: "Toczenie gwintu", skill: "Wykonasz gwint zewnętrzny cyklem G76 albo przejściami G32.", lessons: [
        L("T7.1", "G76: cykl toczenia gwintu", t7_1),
        L("T7.2", "G32, G33: jedno przejście gwintu", t7_2),
      ] },
      { id: "T8", title: "Podprogramy", skill: "Przeniesiesz powtarzalny fragment programu tokarskiego do podprogramu.", lessons: [
        L("T8.1", "M98, M99: podprogram na tokarce", t8_1),
      ] },
      { id: "T9", title: "Zadanie końcowe", skill: "Napiszesz cały program toczenia wałka o nowych średnicach, z nożami o innym promieniu naroża.", lessons: [
        L("T9.1", "Zadanie końcowe: nowy wałek", t9_1),
      ] },
    ],
  },
};

export const trackList = [tracks.frezowanie, tracks.toczenie];

export const flat = (t: Track) => tracks[t].modules.flatMap((m) => m.lessons.map((l) => ({ ...l, module: m })));

/** Pozycja lekcji w ścieżce (0, 1, 2…) — do porównań „wcześniej / później”. */
export const orderOf = (t: Track, id: string) => flat(t).findIndex((l) => l.id === id);

export const readyLessons = (t: Track) => flat(t).filter((l) => l.doc);
export const lessonDoc = (t: Track, slug: string) => flat(t).find((l) => l.slug === slug);
export const trackStats = (t: Track) => { const all = flat(t); return { ready: all.filter((l) => l.doc).length, total: all.length }; };

export const lessonHref = (t: Track, slug: string) => `/nauka/${t}/${slug}`;
