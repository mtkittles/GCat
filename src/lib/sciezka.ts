/*
  Ścieżka „Uczę się od podstaw” na /technologia (raport 01–09, F2a, raport 02): osiem kroków po istniejących artykułach.
  Kolejność ustala redakcja; adresy artykułów bez zmian, test sprawdza, że każdy istnieje.
*/
export interface Krok { t: string; opis: string; art: string[] }

export const SCIEZKA: Krok[] = [
  { t: "Czym jest skrawanie", opis: "Ostrze, materiał i wiór na jednym wałku, potem przegląd i rozpoznawanie metod.", art: ["podstawy/czym-jest-obrobka-skrawaniem", "podstawy/metody-obrobki-ubytkowej", "podstawy/rozpoznawanie-zabiegow", "podstawy/toczenie", "podstawy/frezowanie"] },
  { t: "Ostrze i wiór", opis: "Połącz geometrię ostrza z powstawaniem wióra.", art: ["narzedzia/geometria-ostrza", "proces/powstawanie-wiora"] },
  { t: "Materiał części i ostrza", opis: "Rozpoznaj materiał części i dobierz materiał narzędzia.", art: ["materialy/materialy-obrabiane", "materialy/materialy-narzedziowe"] },
  { t: "Narzędzie do operacji", opis: "Wybierz narzędzie; kod płytki to odgałęzienie dla narzędzi składanych.", art: ["narzedzia/rodzaje-frezow", "plytki-iso/oznaczenie-plytek-tokarskich"] },
  { t: "Mocowanie i wysięg", opis: "Ustal przedmiot, dobierz mocowanie i sprawdź wysięg narzędzia.", art: ["mocowanie/ustalanie-mocowanie-i-podparcie", "mocowanie/bicie-i-wysieg"] },
  { t: "Strategia i parametry", opis: "Wybierz strategię, policz obroty i posuw, sprawdź moc maszyny.", art: ["strategie/zgrubna-i-wykanczajaca", "obliczenia/predkosc-skrawania", "obliczenia/moc-i-moment"] },
  { t: "Zużycie, drgania, chłodzenie", opis: "Rozpoznaj objawy i oceń wpływ cieczy.", art: ["proces/zuzycie-ostrza", "proces/drgania", "proces/chlodzenie"] },
  { t: "Proces całej części", opis: "Zaplanuj proces i wskaż etapy kontroli.", art: ["proces-technologiczny/projektowanie-procesu"] },
];
