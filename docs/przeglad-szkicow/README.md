# Przegląd szkiców Technologii

Plik generowany: `npm run przeglad:szkice` (skrypt `scripts/przeglad-szkicow.ts`). Artykułów do przeglądu: **71**.

Każdy artykuł ma plakietkę „do weryfikacji”, dopóki ma `stan: szkic`. Przegląd robi osoba znająca obróbkę (redakcja), dział po dziale.

## Jak przejrzeć artykuł

1. Otwórz plik działu poniżej (na telefonie: GitHub → ten katalog).
2. Przy artykule kliknij **Strona** — czytasz artykuł tak, jak widzi go czytelnik.
3. Idź po liście „Do sprawdzenia”. Wartości liczbowe porównaj ze źródłem (link **otwórz** przy źródle; strony Sandvik otwierają się w przeglądarce).
4. Wszystko się zgadza → kliknij **Edytor** (logowanie kontem GitHub), w panelu po prawej pole **Stan** → **Sprawdzony**, potem **Opublikuj**. Edytor sam zakłada PR i go scala.
5. Coś nie gra → zapisz uwagę (numer działu, artykuł, zdanie) i przekaż w czacie — poprawię w osobnej paczce.

Audyty sprawdzają automatycznie: źródła z rejestru, programy (parser i walidator), odnośniki, dymki, sekcje szablonu. Przegląd dotyczy tego, czego automat nie oceni: czy liczba i zdanie zgadzają się ze źródłem i z praktyką.

## Działy

| Dział | Szkice | Artykuły |
|---|---|---|
| [Narzędzia](narzedzia.md) | 18 | Geometria ostrza, Rodzaje frezów, Frez trzpieniowy walcowy, Frez kulisty i frez z promieniem naroża, Głowica frezowa, Frez tarczowy i frez teowy, Frez fazowy, Wiertło kręte, Wiertło z płytkami, Nawiertak, Gwintownik, Frez do gwintów, Rozwiertak, Wytaczadło, Nóż tokarski zewnętrzny, Nóż tokarski wewnętrzny (wytaczak), Przecinak i nóż do rowków, Nóż do gwintów |
| [Płytki ISO](plytki-iso.md) | 6 | Oznaczenie płytek tokarskich (ISO 1832), Kształt płytki i promień naroża, Łamacze wióra, Grupy materiałowe P, M, K, N, S, H, Gatunki i powłoki płytek, Oznaczenie oprawek tokarskich (ISO 5608) |
| [Obliczenia](obliczenia.md) | 8 | Prędkość skrawania i obroty wrzeciona, Posuw na ostrze, na obrót i minutowy, Grubość wióra i pocienienie, Czas maszynowy, Wydajność skrawania Q, Moc i moment skrawania, Dobór parametrów wiercenia, Dobór parametrów toczenia i wytaczania |
| [Proces skrawania](proces.md) | 5 | Wiór i jego rodzaje, Zużycie ostrza, Trwałość ostrza, Drgania przy skrawaniu, Chłodzenie i obróbka na sucho |
| [Mocowanie](mocowanie.md) | 6 | Oprawki do narzędzi z chwytem walcowym, Złącza oprawki z wrzecionem, Bicie i wysięg narzędzia, Uchwyty tokarskie, tuleje zaciskowe i kieł, Imadło maszynowe, Bazowanie i mocowanie przedmiotu |
| [Materiały](materialy.md) | 2 | Materiały narzędziowe — od HSS do PCD, Materiały obrabiane — grupy ISO, dobór narzędzia i Vc na start |
| [Strategie obróbki](strategie.md) | 4 | Obróbka zgrubna i wykańczająca, Wejście w materiał — rampa i helisa, Frezowanie trochoidalne, Kolejność operacji i karta technologiczna |
| [Proces technologiczny](proces-technologiczny.md) | 11 | Struktura procesu technologicznego, Bazy i ich dobór, Ustalanie przedmiotu i błąd ustalenia, Łańcuch wymiarowy i przeliczanie wymiarów, Dobór półfabrykatu, Naddatki na obróbkę, Tolerancje i pasowania ISO 286, Dokładność osiągalna w obróbce, Obróbka cieplna w procesie, Dokumentacja technologiczna, Projektowanie procesu krok po kroku |
| [Czytanie rysunku](czytanie-rysunku.md) | 1 | Rzutowanie: pierwszy i trzeci kąt |
| [Tolerancje geometryczne](tolerancje-geometryczne.md) | 6 | Ramka tolerancji, bazy i pole tolerancji, Tolerancje kształtu, Tolerancje kierunku, Tolerancje położenia, Bicie promieniowe, osiowe i całkowite, Profil linii i profil powierzchni |
| [Chropowatość powierzchni](chropowatosc.md) | 4 | Profil powierzchni: kształt, falistość, chropowatość, Parametry chropowatości: Ra, Rz, Rsk i inne, Krzywa materiałowa: Rmr, Rk, Rpk, Rvk, Dobór parametru chropowatości do funkcji |
