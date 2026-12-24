# Raport wdrożeniowy 01–09: plan paczek i dziennik odbioru

Źródło: „GCat · Raport wdrożeniowy 01–09”, wydanie 2 z 18.12.2026 (64 karty i 2 wcześniejsze audyty). Raport badał wersję `37c8d6e`.
Ten plik mówi, co z raportu jest zrobione, czym to sprawdzono i co zostało. Karta jest zamknięta dopiero z wynikiem i dowodem. Wszystkie zmieniane artykuły zachowują `stan: szkic`.

## Kolejność

Każda pozycja to osobna gałąź z aktualnego `main` i osobny draft PR. Decyzje Łukasza (20.12.2026): strona główna (F1) przed E3, a po E3 najpierw E7 i E8, potem E4, E5 i E6. E4 w trzech PR (22.12.2026). B, C i D można robić po A w dowolnej kolejności.

| Paczka | Zakres | Karty | Próby | Stan |
|---|---|---|---|---|
| **A** Ryzyko | powroty G32, wióry, mocowanie, chłodziwo | 04.18, 05.03, 07.L01, 07.01, 08.02–04, 09.02 | T01, T11, T15, T19 (część) | scalone, PR #281 |
| **B1** Odtwarzacz: odczyty | X jako Ø i R, S i T, G96/G97, ten sam stan po odtworzeniu, cofnięciu i skoku | 04.15–18, 06.01, 06.04, 06.08 | T02, T03 | scalona, #282; G97 bez S: #283, #284 |
| **B2** Odtwarzacz: cykle | liczba wejść G83, diagram a parser, nawrót G84, G76 frezarski, ruch po G28 | 04.08, 04.11, 04.14, 06.07 | T04 | scalona, #285 |
| **C1** Obliczenia: wspólne dane | jedno źródło liczb, granice modeli, reset, przecinek | 06.01–03, 05.02, 04.04 | T05, T06 | scalona, #286 |
| **C2a** Obliczenia: czas, wydajność, napęd | czas bloku i cyklu, wydajność, moc i moment na wspólnym wale | 06.04–06 | T06, T07 | scalona, #287 |
| **C2b** Obliczenia: wiercenie, toczenie, głowica | nastawy wiercenia, tabela przejść tokarskich, wytaczanie, cała karta głowicy | 06.07, 06.08, 04.05 | T07 | scalona, #288 i #289 |
| **D1** ISO: kody i geometria | symbole wielkości z tabeli, dostęp do konturu, zgodność płytki z oprawką | 05.01, 05.02, 05.06 | T08 | scalona, #290 |
| **D2** ISO: materiał i gatunek | łamacze, grupy, gatunki, strona katalogu | 05, 05.03–05 | T08, T11 | scalona, #291 |
| **E1a** Proces 1: wiór | powstawanie wióra na ruchomej siatce, atlas, ćwiczenie „Rozpoznaj wiór”, blok zwinięty | 07.L01, 07.L02 | T11 | scalona, #292 i #293 |
| **E1b** Proces 1: siły | modele sił w toczeniu i frezowaniu, ugięcie, Kienzle, koło Merchanta | 07.L03 | – | scalona, #294 i #295 |
| **E1c** Proces 1: ciepło i narost | mapa nagrzania, wykres temperatury ostrza, rozszerzalność, narost w pięciu etapach | 07.L04, 07.L05 | – | scalona, #296 i #297 |
| **E1d** Kalkulatory | pełne kalkulatory ugięcia i rozszerzalności cieplnej | 07.L03, 07.L04 | – | scalona, #298 |
| **E2a** Proces 2: ciecz | chłodzenie i smarowanie, kontrola cieczy, kalkulator (mieszanina, odczyt, dolewka) | 07.L06A, 07.L06B | T12 | scalona, #300 |
| **E2b** Proces 2: zużycie | formy zużycia, pomiar, wirtualny mikroskop na schemacie, wymiar | 07.L07 | T13 | scalona, #302 |
| **E2c** Proces 2: trwałość | Taylor, koszt i wydajność | 07.L08 | T13 | scalone (#303) |
| **E2d** Ciecz, reszta | koszt roczny w `/kalkulator/ciecz`, karta kontroli `/kalkulator/ciecz/karta` (trend, CSV w obie strony, wydruk A4), sekcje w lekcji | 07.L06B | – | scalona, #326 |
| **F1** Strona główna | podpis, zapis z kropką, dane przykładu, mocowanie, pomiar w 2D, gwint, rysunek bez WebGL, krótsza strona na telefonie | 01 (SG-01…12) | T01 | scalone (#304) |
| **E3a** Proces 3: drgania | od objawu do mapy stabilności, harmoniczne, test młotkowy, ćwiczenie | 07.L09 | T14 | scalone (#305) |
| **E3b** Proces 3: diagnostyka | osiem objawów, pytania pojedynczo, dwa ćwiczenia (średnica wałka, ścianka kieszeni) | 07.L10 | T14 | scalone (#306) |
| **E4a** Mocowanie przedmiotu | lekcja 08.01, zasada 3-2-1 z zadziorem, imadło z przejazdem czujnika, wspólna kostka, grupy w katalogu | 08, 08.01–08.03 | T16, T17 | scalone (#312) |
| **E4b** Mocowanie na tokarce | uchwyty i kieł, nowa lekcja 08.07 na wspólnej tulei | 08.04, 08.07 | T16, T17 | scalone (#313) |
| **E4c1** Złącza i bicie | złącza wrzeciona, bicie i wysięg na wspólnym zespole | 08.05, 08.08 | T16, T17 | scalone (#314) |
| **E4c2** Oprawki | pięć typów oprawek, dobór do trzech operacji, ćwiczenie z punktami pomiaru | 08.06 | T16, T17 | scalone (#315) |
| **E5** Materiały | panel i źródła do operacji, materiały narzędziowe, ćwiczenie dwóch przypadków | 09.01–09.04 | T18–T20 | scalone, #316 |
| **E6** Geometria i frezy | siedem sylwetek, pięć kart, demonstracje | 04.01–04.07 | T05, T10 | scalone, #317 |
| **E7a** Otwory: wiertła i nawiertak | wiertło kręte, wiertło z płytkami, nawiertak, wspólny program otworu pod M10 | 04.08–04.10 | T04, T10 | scalone (#307) |
| **E7b** Gwinty | gwintownik, frez do gwintów | 04.11–04.12 | T04, T10 | scalone (#308) |
| **E7c** Rozwiercanie i wytaczanie | rozwiertak, wytaczadło | 04.13–04.14 | T04, T10 | scalone (#309) |
| **E8a** Toczenie: nóż zewnętrzny i wytaczak | wspólna tuleja z pręta ⌀40, tor z G42 przed G70, przekrój otworu z Dmin | 04.15–04.16 | T02, T10 | scalone (#310) |
| **E8b** Toczenie: przecinak i nóż do gwintów | rowek i przecięcie tulei, gwint M36 × 1,5, reszta karty 04.18 | 04.17–04.18 | T02, T10 | scalone (#311) |
| **F2a** Podstawy: dział i 1.1 | dwie drogi, ścieżka, lekcja 1.1 | 02, 03 (1.1) | T22 | scalone (#318) |
| **F2b1** Podstawy: atlas | 17 metod z ruchem, „Co usuwa materiał?”, karta Podstaw nad Narzędziami | 03 (1.2) | T22 | scalone (#320) |
| **F2b2** Podstawy: rozpoznawanie zabiegów | cztery sekwencje na jednym korpusie, wiercenie na tokarce, trzy wskazówki | 03 (1.3) | T22 | scalone (#321) |
| **F2c1** Podstawy: Toczenie | lekcja 1.3.1, osiem programów O3101–O3108 w lekcji i galerii | 03 (1.3.1) | T22 | scalone (#322) |
| **F2c2** Podstawy: Frezowanie | lekcja 1.3.2, dwanaście programów O3201–O3212, gwint po frezie do gwintów w 3D | 03 (1.3.2) | T22 | scalone (#323) |
| **F** Nawigacja | dział Podstawy, dwie ścieżki, atlas, katalogi, strona główna | 01–09 (katalogi) | T09, T22 | po E |
| **G1** Odbiór | próby T01–T22, wynik każdej karty (`docs/raport-01-09-odbior.md`), dawne kotwice, filtry w adresie, wąskie ekrany | wszystkie | T09, T10, T21, T22 | scalona, #324 |
| **G2** Katalogi | pięć grup, ścieżki „Toczę” i „Frezuję”, 27 miniatur, opisy kart, artykuł „Dobór parametrów frezowania” | 02, 04, 06 | T21 | scalona, #325 |
| **F3** Strona główna, SG-13–18 | F, S i aktywna funkcja w oknie programu (SG-14), powrót do artykułu (SG-16), skróty do katalogu narzędzi i diagnostyki (SG-17, SG-18); SG-13 i SG-15 nie wybrane | 01 | T03, T21 | scalona, #327 |
| **H** Rozwój | prototypy i brakujące tematy, po jednej funkcji | sekcja 6 raportu | – | po G |

## Paczka A: odbiór

| Karta | Co było | Co jest | Dowód | Co zostaje |
|---|---|---|---|---|
| 04.18 G32 / T01 | pięć powrotów `G00 X… Z…` skosem, wejście w obrys ⌀20 od Z−0,014 do Z−4,237 | wycofanie X, powrót Z, dosunięcie X w osobnych blokach | `tests/ruch-szybki-tokarka.test.ts` (najpierw odtworzył błąd), rysunek `tech-gwint-powrot` | wybieg, szczęki i baza opisane jako nieustalone |
| 04.18 G76 | przejścia kończyły się od Z−24,77 do Z−24,46 | wszystkie kończą na Z−25 | ten sam test; FANUC B‑64604EN‑1, 4.2.7 | liczba przejść na maszynie zależy od sterowania |
| 05.03 | porady o posuwie przed bezpieczeństwem | komunikat przed teorią i tabelą, odsyłacz z animacji i porad | `#bezpieczenstwo` na stronie | geometria wiper ‑WL bez potwierdzenia, nie wpisana |
| 07.L01, 07.01 | rachunek ze „zebranym wiórem”, jedno Λ dla grubości i długości | gotowe dane, Λh i ΛA osobno, kontrprzykład 2,75 | rachunki w artykule | podział na dwie lekcje w E1 |
| 08.02 / T15 | „240 N wystarcza do lekkiego wykańczania”, 12 stopni swobody | obliczona granica z ostrzeżeniem, pole efektywne jako suwak, 6 stopni i licznik 6 → 3 → 1 → 0 | `tests/bazowanie3d.test.ts` | interaktywny zadzior w E4 |
| 08.03 / T15 | 4673 lbf, zalecenie 81 N·m | 4650 lbf i punkt 50 lbf·ft z instrukcji Kurt, bez doboru momentu | instrukcja 3400V, s. 4 | przesuwany czujnik w E4 |
| 08.04 / T15 | „siła maleje z obrotami”, próg L/D, „sprawdzony ręką” | dwa sposoby zacisku na wykresie, siła nie schodzi poniżej zera, nakiełek w wałku | `tests/uchwyt.test.ts` (42 131 N, 69 947 N, 60%) | porównanie z podtrzymką w E4 |
| 09.02 / T19 | 100–1000 bar w tabeli i animacji, „ok. 30% gorsza”, reguła 450 HB | dobór według dokumentacji, narost i strefa cieplna osobno, kv ze skalą i jednostką | wyszukanie w repo: zakresu nie ma w treści | kc1 w rozwinięciu w E5 |

Kontrola całości: `tsc`, `lint`, `vitest`, `build`, audyty (nauka, programy, technologia, język), `test:calc`, axe na 9 stronach (390 i 1366 px, oba motywy), brak przewijania w bok od 320 px.

### Znalezione poza raportem

- **Kierunek dosuwu G76.** Start przesuwał się od uchwytu, więc cięła krawędź tylna. Teraz przesuwa się w kierunku skrawania (Haas: pracuje krawędź prowadząca). To samo poprawiono w programie G32 i na rysunku dosuwu.
- **Program `walek-rowki-gwint`.** Po trzecim rowku ruch szybki wchodził 4 mm w promień R4. Podprogram odjeżdża teraz przed czwartym `W-8.`.
- **G28 w symulatorze.** Po G28 tor rysuje się z poprzedniego miejsca, a nie z punktu referencyjnego. Zrobione w B2.

### Do sprawdzenia przez Łukasza

- ~~dosuw gwintu: krawędź prowadząca od strony uchwytu, start przesuwany ku uchwytowi~~ potwierdzone przez Łukasza 19.12.2026,
- tabela Kurt 3400V: moment na rękojeści a moment na śrubie stołu,
- granica 48 HRC (Sandvik Coromant) i 45 HRC (ISCAR) w opisie twardości.

## Paczka B1: odbiór

| Próba | Co było | Co jest | Dowód |
|---|---|---|---|
| T02 średnica | pokaz w artykule: X w promieniu bez opisu, zbędne Y 0 | `X ⌀36.00 · R 18.00` we wszystkich odczytach tokarki, współrzędne toru bez zmian | `tests/odczyt-odtwarzacza.test.ts` |
| T03 obroty | przy G96 zostawało S1200 z wiercenia | osobno `G96 vc 180 m/min` i `n ≈ 2204 obr/min`, limit G50, M05 i brak danych nazwane | ten sam test, próba w przeglądarce z karty 04.16 |
| T03 stan | skok do linii konturu G70 albo podprogramu trafiał w inny blok, koniec suwaka dawał 99,99 | krok, cofnięcie, suwak i skok liczą się z jednej funkcji | ten sam test na 17 programach tokarskich |
| T03 narzędzie | T404 | T0404 | ten sam test |
| Czas przy G96 | kapsuła i podsumowanie liczyły z 1000 obr/min albo ze starego S | jeden rachunek z bieżącej średnicy i limitu: 12,31 s (06.04), 41,44 s (06.08) | ten sam test |

Znalezione poza raportem: podprogram wywołany drugim narzędziem zachowywał narzędzie i tryb z pierwszego wywołania. Dotyczyło to też zdejmowania materiału. Teraz każdy odcinek ma własny stan sterowania (`stateOf`).

Reguły obrotów według instrukcji FANUC: S z G96 wraca po G97, w bloku G00 liczy się punkt końcowy, G50 S ogranicza obroty przy G96. `G97` bez S zostawia obroty przeliczone z G96 na bieżącej średnicy, z limitem G50 (FANUC B-64304EN/03, 9.3, s. 101, źródło od Łukasza; SINUMERIK 840D sl, 2.6.3; SINUMERIK 808D, 1.5.1, s. 72). Odczyt dopisuje „z G96”. Obowiązują ostatnie obroty zadane przed ruchem w bloku G97 (FANUC B-54024E/01, 8.2.4, uwaga 10, s. 161, źródło od Łukasza; B-62564E/02, 10.2, s. 152–155). To wartość zadana, nie chwilowa prędkość wrzeciona. Kolejność poleceń w jednym bloku może zależeć od modelu sterowania i producenta obrabiarki, dlatego w przykładach dydaktycznych zalecamy jawne S przy G97. Czas bez G50 przyjmuje 4000 obr/min.

Zostaje: tabele i teksty kart 04.15–04.18 (E8), obliczenia 06.01–06.08 (C1, C2), próba na prawdziwym telefonie.

## Paczka B2: odbiór

| Próba | Co było | Co jest | Dowód |
|---|---|---|---|
| T04 liczba wejść | diagram w 06.07 dzielił 34 mm: Q5 dawał 7 wejść, Q34 jedno; parser liczył dobrze | krok od R, 36 mm: Q5, Q10, Q34, Q36 to 8, 4, 2 i 1 wejście; Q9 i Q12 bez pustego wejścia na końcu | `tests/cykle-wiercenia.test.ts`, tor rysunku porównany z parserem |
| 06.07 rachunek | 165 mm ruchów szybkich, G81 bez dojazdu i powrotu | oba cykle od Z10 do R2: G81 4,8 s, G83 5,9 s (161 mm), lista den wejść pod rysunkiem | ten sam test |
| 04.11 G84 | z G98 posuw aż do poziomu początkowego (tak samo G85 i G89) | posuw do R, dalej ruch szybki | ten sam test |
| 04.08 G82 | opis sugerował płaskie dno, symulator nie stał na dnie | kształt dna zależy od ostrza, postój P widać w odtwarzaczu (też G89) | ten sam test |
| 04.14 G76 | „M19” jak osobny blok, brak poziomu Z20 | schemat z poziomami i sześcioma etapami, kod tylko do odczytu | zrzuty 390 i 1366 px |
| G28 | osie nie ruszały się z miejsca | umowny punkt referencyjny poza detalem z dopiskiem, następny ruch zaczyna się stamtąd, G29 wraca przez punkt pośredni | ten sam test, `ruch-szybki-tokarka` bez wyjątku dla G28 |

Decyzje Łukasza (19.12.2026): punkt umowny z dopiskiem, zakres „cykle i ich opisy”. Punkt umowny: frezarka X200 Y150 Z100, tokarka ⌀200 Z200. Nie wpływa na kadr. Źródła: FANUC B-64304EN-2/01, rozdz. 5.1; B-64304EN/03, rozdz. 6.1.

Zostaje: S2387 F477 i reszta 06.07 (C), S2996, przekrój otworu przelotowego z Z−27,5, model Ø8,5, warunek naddatku przy wytaczaniu (E7).

Uzupełnienie po uwadze Łukasza (19.12.2026): G76 ma własny tor. Orientacja na dnie, odsunięcie o Q, wyjazd obok osi, powrót na oś na poziomie G98 albo G99 i start wrzeciona (EMCO WinNC Fanuc 21MB, s. D23; FANUC B-64304EN-2/01, 5.1.3). Kierunek odsunięcia X− to założenie symulatora (`KIERUNEK_Q`, opcja `kierunekQ` parsera), na maszynie ustawia go parametr 5148. Dane cyklu są modalne: Q wspólne dla G73, G83 i G76, zmiana Z, R, Q i P w kolejnym bloku działa, poziom początkowy zostaje przy zmianie cyklu, G00–G03 odwołuje cykl, w G91 Z liczy się od R. Walidator ostrzega, gdy G76 nie ma Q albo przejmuje Q z wiercenia. Uruchomienia głowicy wytaczarskiej w symulatorze nadal nie ma.

## Paczka C1: odbiór

| Próba | Co było | Co jest | Dowód |
|---|---|---|---|
| T05 rachunki | π raz 3,14, raz pełne; wyniki w tekście, tabelach i programach rozjeżdżały się o kilka obrotów | pełne π w całej Technologii, kartach kodów i słowniku; każdy wynik w bloku obliczeń jest zaokrągleniem podstawienia | `tests/rachunki.test.ts` przelicza wszystkie bloki, także w lekcjach |
| T06 granice | suwaki podawały liczbę także poza zakresem wzoru | zamiast liczby „—” i powód, przy granicy uwaga, przycisk powrotu do przykładu | ten sam test: f 0,39, 0,40 i 0,41 przy rε 0,20; ap 0 i ap > rε |
| 06.01 | program G96 bez porównania z G97 | dwa warianty tego samego czoła i tabela, limit na ⌀21, zgodność obu nastaw na ⌀64 | zrzuty 390 i 1366 px |
| 06.02 | zmiana z przy stałym fz i przy stałym F wyglądała tak samo | przełącznik „Zachowaj fz / Zachowaj vf”, tabela „co zostaje stałe” | zrzuty |
| 06.03 | ryzyko podwójnej korekty posuwu | najpierw pytanie, co podaje katalog, potem przełącznik „Mam gotowe fz / Mam docelowe hex” | próby 0,167, 0,236 i 0,212 mm w teście |
| 05.02, 04.04 | brak zakresu wzoru, „do 52°” jak kąt do programu | zakres przed suwakiem, model dwóch łuków, przy równości „brak luzu”, wspólny wzór De | test |

Decyzje Łukasza (19.12.2026): pełne π w całej Technologii od razu; 06.01–03 w całości, w 05.02 i 04.04 tylko kalkulatory i granice modeli.

W blokach `WzorSuwaki` jest nowe pole `warunek` („Granice wzoru” w panelu edytora): `lewa < prawa : komunikat` chowa wynik, `lewa <= prawa ~ uwaga` zostawia wynik z uwagą.

04.04 dokończona w E6 (#317).

## Paczka C2a: odbiór

| Próba | Co było | Co jest | Dowód |
|---|---|---|---|
| T07 ten sam punkt pracy | moment liczony z mocy wejściowej (233 Nm), wniosek „moc mieści się z zapasem” | potrzeba i możliwości na wyjściu wrzeciona przy tych samych obrotach: ⌀200 wymaga 186 Nm i 3,72 kW, a ma 70 Nm i 1,40 kW; jedno obciążenie 266% | `tests/naped.test.ts`, `src/lib/naped.ts` |
| 06.06 wykres | stałe kc 2000, punkt na brzegu poza skalą | kc z tabeli Mitsubishi dla wybranego posuwu, przyciski ⌀200 i ⌀60, poza 4500 obr/min komunikat zamiast punktu | ten sam test, zrzuty 390 i 1366 px |
| 06.04 trzy czasy | jeden wynik 12,4 s | blok 12,4 s, oba G01 13,0 s, program 13,4 s; tabela porównana z parserem | ten sam test |
| 06.04 G96 | wzór bez promienia granicznego | Rgr, start pod limitem i koniec przed osią | ten sam test |
| 06.04 norma | drzewko symboli | pasek czasu na sztukę z wielkością partii | zrzuty |
| 06.05 przykład ISCAR | suwak dawał 414 zamiast 413,1 | krok 1 i start 459 mm/min, powrót do przykładu | `tests/rachunki.test.ts` |
| 06.05 menzurka | skala zmieniała się między wariantami | wspólna skala 300 cm³, gotowe zestawy 5 × 40, 20 × 10, A i B | zrzuty |
| T06 mały wynik | 0,025 wyglądało jak 0 | dodatkowe miejsca po przecinku (`formatujWynik`) | `tests/naped.test.ts` |

Decyzje Łukasza (19.12.2026): C2 w dwóch PR, karta 04.05 w całości (C2b), długość kart obliczeń do ok. 1000 słów.

Tytuł karty 06.04 to teraz „Czas przejścia i czas cyklu”, adres bez zmian. Nie ma osobnego programu dla 06.06: sam tor w symulatorze nie mówi nic o obciążeniu wrzeciona.

## Paczka C2b: odbiór

| Próba | Co było | Co jest | Dowód |
|---|---|---|---|
| 06.07 przelot | Z−34 bez wyjaśnienia | stożek 2,18 mm, pełna średnica 1,82 mm pod płytą, wolne miejsce na wierzchołek; suwak głębokości i kąta | `tests/obrobka-geometria.test.ts`, `src/lib/obrobka-geometria.ts` |
| 06.07 czasy cykli | jeden przykład i liczby w tekście, dla Q20 podane 5,1 s | tabela G81, Q5, Q10, Q20 z drogami; Q20 to 5,2 s | ten sam test, model `cykl-g83` |
| 06.08 trzy przejścia | obroty i czas liczone dla ⌀60 (1061 obr/min, 9,4 s) | ⌀56, ⌀52 i ⌀51: 1137, 1224 i 1560 obr/min; 9,1, 8,5 i 20,0 s; tabela i sumy porównane z parserem | ten sam test |
| 06.08 wytaczanie | tabela wysięgu bez przykładu nastaw | przykład ⌀30 → ⌀32, L/BD, trzonki tłumione krótki i długi osobno | źródło Sandvik Coromant |
| 04.05 rysunek i program | posuw w lewo na rysunku, w prawo w programie | jeden kierunek +X, przesuwana oś, niepokryty pas, grubość wióra na wejściu i wyjściu | ten sam test, zrzuty 390 i 1366 px |
| 04.05 F836 | bez wyjaśnienia różnicy | kolumny „obliczono” (844) i „przyjęto” (836) | `tests/rachunki.test.ts` |

Zostaje w kartach 04.05 i 06.08: próba na obrabiarce i weryfikacja przez Łukasza (status szkic). Wyjątek od mocowania 4 × BD (570-3C w wersji krótkiej, skrócony do minimum: najwyżej 3 × BD), podział na wersję krótką i długą oraz G97 przed wymianą noża mają potwierdzenie w dokumentach Sandvik Coromant i Haas (19.12.2026).

## Paczka D1: odbiór

| Próba | Co było | Co jest | Dowód |
|---|---|---|---|
| T08 kod płytki | TNMG 210408 z obcięcia 21,997 mm | symbol z tabeli kształt × okrąg wpisany: TNMG 220408; brak wpisu to „Sprawdź wymiar w katalogu” | `tests/dekoder-iso.test.ts`, `tests/plytki-interakcje.test.ts` |
| T08 grubość i R | brak T3 | T3 i osobny zapis płytki okrągłej | ten sam test |
| 05.06 pole 9 | „płytka o krawędzi 12 mm”, „Pasuje płytka” | symbol 12, okrąg 12,7 mm, krawędź 12,9 mm; „Szukaj płytki” i lista rzeczy do sprawdzenia | ten sam test |
| 05.06 gniazdo | brak | grafika: CNMG, CCMT, DNMG i CNMG 16 w gnieździe PCLNR 2525M12, każde niezgodne pole opisane | ten sam test, zrzuty |
| 05.06 pary bez kąta pomocniczego | gotowy kod PCPNR i PSFNL | „kombinacja teoretyczna”, osobny opis dla 0° i wartości ujemnej | ten sam test |
| 05.06 odmiany | 13 liter, V jako odsadzona, brak H w wyborze | 21 liter z ISO 5608:2012, V prosta, H w wyborze | `tests/narzedzie3d.test.ts` (tabela = dane dekodera) |
| 05.01 rysunek | pochylone boki przy CNMG | przełącznik N/C i powiększone naroże z promieniem | zrzuty 390 i 1366 px |
| 05.02 | rada „do kształtu” bez warunku, animacja na końcu | wstęp od profilu, animacja po liście kształtów, zapas Δ i oś wałka | zrzuty |

Decyzje Łukasza (19.12.2026): D w dwóch PR, strona katalogu „Płytki ISO” w D2, karty do ok. 1000 słów.

## Paczka D2: odbiór

| Próba | Co było | Co jest | Dowód |
|---|---|---|---|
| T08 dobór gatunku | zgrubna i trudne: P55 poza skalą | kierunek wyboru opisany słowami, dziewięć pól w obu kolejnościach, znacznik wewnątrz osi P01–P50 | `tests/gatunki-interakcje.test.ts` |
| T08 grupy | P5 i P05 bez rozróżnienia, „ISO 513 dzieli materiały” | norma klasyfikuje zastosowania; tabela P05, P5 i 12; grupa radiowa, poprzedni i następny numer | ten sam test |
| 05.04 kc | zakresy bez wierszy, moc ze sprawnością | numery wierszy jednego wydania ISCAR, siły 1860 i 1080 N, moc na ostrzu 3,72 i 2,16 kW | `tests/rachunki.test.ts` |
| 05.05 zużycie | gotowa zmiana gatunku, „nadmuch zamiast chłodziwa” | objaw, co sprawdzić najpierw, możliwy kierunek próby | treść |
| 05.05 powłoki | PVD jedna warstwa, „brak danej” | kolejność od podłoża, PVD może mieć wiele warstw, grubości CERATIZIT, grafika z przeciąganym śladem zużycia | ten sam test |
| T11 w 05.03 | ostrzeżenie na początku od paczki A | bez zmian, przed pierwszą grafiką; sylwetki wiórów A–E; mapa z wyborem geometrii i punktem pracy | zrzuty, ten sam test |
| Katalog 05 | jeden opis, liczba kart bez komunikatu | dwa wejścia, „Wyświetlono 1 z 6”, miniatury wybrane w artykule (`miniatura`), odsyłacz do głowicy | ten sam test |

Nowe pola treści: `lead`, `wejscia` i `dalej` w `dzialy.yaml` oraz `miniatura` w artykule.

## Paczka E1a: odbiór

| Próba | Co było | Co jest | Dowód |
|---|---|---|---|
| 07.L01 osobna lekcja | teoria i rodzaje w jednym artykule | nowy `proces/powstawanie-wiora`: od pytania 0,20 → 0,50 mm, trzy strefy, h i hch, kontrprzykład 45,5% | strona, `tests/rachunki.test.ts` |
| 07.L01 grafika | suwaki bez ruchu | siatka przechodząca przez linię ścinania: ruch, krok, zbliżenie, trzy strefy, h, hch i γ jako dane | `tests/wiory.test.ts` (φ 22,94°, stałe pole oczka, grubość wióra) |
| 07.L01 Merchant | brak | w bloku zwiniętym: 35° z innych założeń niż 22,94°, β jako kąt tarcia | ten sam test |
| 07.L02 rodzaj a postać | pomieszane | osobne pojęcia, sześć przykładów materiałów bez przypisania postaci do grupy | treść |
| 07.L02 atlas | brak | 14 postaci z modelem 3D, trzy filtry, komunikat przy braku przykładu dla grupy; bez WebGL zostaje rysunek z tej samej geometrii | ten sam test, zrzuty 390 i 1366 px |
| 07.L02 ćwiczenie | brak | 10 przypadków, w czterech prawidłowe „za mało danych” z listą braków | ten sam test |
| 07.L02 barwa | „barwa jest wskazówką” bez wyjaśnienia | interferencja w tlenku, ograniczenia, porównanie tylko w tej samej obróbce | źródła: Cambridge, ETH Zürich, Kesriklioglu 2022 |
| T11 | – | wejście prosto do `#atlas` i `#quiz`, ostrzeżenie przed atlasem, gotowe dane, bez zachęty do pobierania wióra | strona |

Decyzje Łukasza (19.12.2026): E1 w trzech PR, podstawa do ok. 1000 słów i rozwinięcie w bloku „Dla zaawansowanych” (`<Rozwin tytul="…">`, w edytorze przycisk „Zwinięte”), atlas na modelach, pełne kalkulatory po E1.

Zostaje: zdjęcia próbek (każde ze skalą, materiałem i warunkami obróbki).

Zamknięte (Łukasz, 19.12.2026): rady o zmianie geometrii i barwy wióra dostały treść od Łukasza i źródła z badań. Obie to jakościowa diagnostyka powtarzalnej operacji, a nie uniwersalne kryterium zużycia. Geometria: wiór może zgrubieć (SAE 304) albo się wydłużyć (Ti6Al4V). Doszło zdanie o kontroli ostrza i pobieraniu wiórów po zatrzymaniu maszyny, nigdy gołymi rękami.

## Paczka E1b: odbiór

| Wymaganie 07.L03 | Co jest | Dowód |
|---|---|---|
| dziesięć tematów, podstawa i rozwinięcie | `proces/sily-skrawania`, ok. 930 słów; Kienzle i koło Merchanta w blokach zwiniętych | audyt języka |
| toczenie w 3D | Fc, Ff, Fp i F na nożu albo na przedmiocie, zwroty przeciwne, wartości te same; proporcje z pomiaru stali 4140, rachunek 400, 300 i 0 N → 500 N | `tests/sily.test.ts` |
| frezowanie w 3D | siły zębów i suma, 2 lub 4 ostrza, ae, ap, kierunek, kąt zsynchronizowany z widokiem z góry i wykresem Fx, Fy, Fz; niutony ze współczynników Gradišek i in. | ten sam test (zwrot Fy współbieżnie i przeciwbieżnie, suma wektorów, powtarzalność co podziałkę) |
| kąt przystawienia | osobna grafika dla toczenia i frezowania czołowego, w procentach, bo współczynniki modelu 3D dotyczą freza 90° | ten sam test |
| wiercenie | krawędzie, ścin, siła osiowa w N, moment w Nm | zrzuty |
| ugięcie | wspornik (wysięg × 2 = × 8) i wałek między podporami z baryłką | ten sam test |
| pomiary | trzy kanały, odczyt czasu i wartości, próbkowanie 10 000, 2000 i 500 Hz; dane oznaczone jako wyliczone | ten sam test |
| koło Merchanta | trzy pary składowych tej samej siły, γ i φ suwakami | ten sam test |
| bez WebGL | rysunek zastępczy z tych samych wektorów | zrzut |

Zamknięte (Łukasz, 19.12.2026): zwroty Fc, Ff i Fp na nożu oraz Fa na frezie. Każda grafika mówi, na co działają siły; siły na przedmiot mają kreskę i przeciwny zwrot. Zwrot Fa opisany tylko dla frezowania obwodowego frezem prawotnącym z prawą linią śrubową.

Zostaje: pełny kalkulator ugięcia (E1d), import CSV (H). Przyszły plik: kolumny czasu i Fx, Fy, Fz, jednostki, osie, zwroty i częstotliwość próbkowania w nagłówku.

## Materiały audytu w repo

Gałąź `docs/audyt-01-09`, katalog `docs/audyt-01-09/`: raport, cztery prototypy HTML i 20 programów. Przed E1 przejrzeć `prototypy/GCat-Powstawanie-wiora.html`, przed E4 `GCat-08-01-Zamocowania.html`, przed E6 `GCat-Geometria-ostrza.html` i `GCat-Dobor-frezu.html`, przed F `demonstracje/`.

## Paczka E1c: odbiór

| Wymaganie | Dowód |
|---|---|
| 07.L04: dziesięć tematów | `proces/cieplo-i-temperatura.mdx`; bilans i pomiar w blokach „Dla zaawansowanych” |
| Mapa względnego nagrzania, strzałki, porównanie, jedna skala | `components/cieplo/Mapa.tsx`, model w `lib/cieplo.ts`; legenda o rosnącej jasności (test) |
| Toczenie i frezowanie na wspólnej osi czasu, 1200 obr/min = 0,05 s na obrót | `tech-cieplo-cykl`, `tests/cieplo.test.ts` |
| Sześć materiałów ze stanem, temperaturą danych i źródłem | `lib/materialy-cieplne.ts`; brak stanu zahartowanego 100Cr6 opisany na rysunku |
| Rozszerzalność w obie strony: 28,75 µm, 100,02875 mm, T = 20 °C bez zmiany | `tech-cieplo-walek`, `tests/cieplo.test.ts` |
| 99,5% nie jest udziałem wióra, brak stałych procentów odbiorników | tekst lekcji, dane Akbar i in. z warunkami |
| 07.L05: dziesięć tematów, pięć etapów narostu z profilem | `proces/tarcie-i-narost.mdx`, `tech-narost-cykl`, `lib/narost.ts`, `tests/narost.test.ts` |
| Atlas BUE, BUL, wykruszenie, krater, odkształcenie | `tech-narost-atlas` (schematy; zdjęcia później) |
| Wykres prędkości bez liczb, model Zoreva | `tech-narost-predkosc`, `tech-tarcie-zorev` |
| Spójność artykułów | `wior` (kotwica `#narost` zostaje), `zuzycie-ostrza`, `chlodzenie` (rada o cieczy z wyjątkiem dla aluminium) |

Odstępstwo: mapa pokazuje stan ustalony, więc nie ma przycisku pauzy. Pauza jest przy animacji toczenia i frezowania oraz przy cyklu narostu.
Zostaje na później: import profili pomiarowych, zdjęcia do atlasu, pełny kalkulator rozszerzalności (E1d).

Zamknięte (Łukasz, 19.12.2026): dostęp cieczy pod wiór (zwykłe zalewanie a strumień precyzyjny z klinem hydraulicznym), oględziny ostrza w stanie zastanym przed czyszczeniem, brak korekcji przy niestabilnym naroście, atlas z osobną cechą rozpoznawczą, wyglądem, możliwymi przyczynami i działaniem.

## Paczka E1d: odbiór

| Wymaganie | Dowód |
|---|---|
| Osobne przypadki: wałek w uchwycie, z kłem, cienka ścianka, wytaczak, frez (dodatkowo wałek w kłach) | `/kalkulator/ugiecie`, `src/lib/ugiecie.ts` |
| Właściwe warunki brzegowe, wspornik nie stosowany do wałka z kłem | `tests/ugiecie.test.ts`: zero ugięcia na kle, zero pochylenia w uchwycie, 7FL³/768EI w środku |
| Kształt nominalny i odkształcony, mnożnik powiększenia, kierunek pomiaru | rysunek i podpis |
| Przemieszczenie narzędzia to nie odchyłka średnicy | wytaczak: osobno Fp i Fc; frez: siła prostopadła i zwrot |
| Podwojony wysięg × 8, skrajne proporcje w zapisie naukowym (4,52 · 10⁻⁹) | `liczba()`, test |
| Rozszerzalność: długość, wałek, otwór, oba kierunki, materiały, granice | `/kalkulator/rozszerzalnosc`, test 28,75 µm |
| Bez podwójnej kompensacji i bez automatycznej decyzji o zgodności | pytanie o przeliczenie w przyrządzie; bez niepewności tylko położenie względem granic |

Model nie obejmuje podatności uchwytu, oprawki i maszyny, drgań ani temperatury przyrządu. Kalkulatory piszą to przy wyniku.

Decyzja (Łukasz, 19.12.2026): przy podanej niepewności kalkulator rozszerzalności stosuje domyślną regułę ISO 14253-1:2017 (prawdopodobieństwo 95%), a nie zasadę całego przedziału wynik ± U.

## Paczka E2a: odbiór

Decyzje Łukasza (19.12.2026): E2 w trzech PR, kalkulator cieczy z trzema modułami teraz, koszty i karta kontroli po E2, wirtualny mikroskop w E2b na schemacie.

| Wymaganie | Dowód |
|---|---|
| 07.L06A: funkcje cieczy, toczenie w 3D z trzema sposobami podania i oboma strumieniami | `proces/chlodzenie.mdx` (adres bez zmian), `components/ciecz/` |
| Frezowanie: na sucho, zalewanie, przez narzędzie, MQL z cyklem cieplnym | `tech-ciecz-frezowanie` |
| Wiercenie z głębokością, ruchem wiórów i zaleganiem | `tech-ciecz-wiercenie`, granica 3 × D według Sandvik Coromant |
| Narost: bez bezwarunkowego wyłączania cieczy | tabela z wyjątkiem dla aluminium |
| Wysokie ciśnienie, MQL, LN₂, CO₂, ryzyko gazów | bloki „Dla zaawansowanych” |
| M08 to polecenie, nie potwierdzenie przepływu | sekcja „W G-kodzie” |
| 07.L06B: nowa mieszanina 12 l i 188 l (T12), odczyt 4 °Bx × 1,5 = 6% | `lib/ciecz.ts`, `tests/ciecz.test.ts` |
| Dolewka z bilansu: 160 l przy 5% do 200 l i 6% to 40 l o stężeniu 10%; blokada niemożliwych danych | ten sam test, `/kalkulator/ciecz` |
| Diagnostyka bez doboru środków chemicznych | `tech-ciecz-objawy` |

Weryfikacja Łukasza (20.12.2026): pięć wskazówek potwierdzonych i doprecyzowanych (przez narzędzie w głębokich kieszeniach, podział przepływu bez założenia 50/50, pobór próbki, mokre wióry, skutki za wysokiego stężenia). Obie lekcje mają tabelę „Na czym opierają się wskazówki”: zalecenie producenta, zasada fizyczna, dobra praktyka.

## Paczka E2b: odbiór

| Wymaganie | Dowód |
|---|---|
| T13: koniec z wynikiem 24 min z dwóch punktów | `czasDoProgu` nie ekstrapoluje; prognoza tylko na życzenie, podpisana „Ekstrapolacja, nie wynik” |
| Pięć pomiarów, 20,75 min, ukrywanie punktu, trafienie w próg, osobne krawędzie | `tech-zuzycie-proba`, `tests/zuzycie.test.ts` |
| 1A: od śladu przez pomiar do mechanizmu | kolejność sekcji w `proces/zuzycie-ostrza.mdx` |
| 2A: atlas ośmiu postaci i wirtualny mikroskop | `tech-zuzycie-atlas` (z ćwiczeniem), `tech-zuzycie-mikroskop` na schemacie ze skalą; zdjęcia później |
| VBB i VBBmax, VBC, VBN, KT, KM, KB, KF od pierwotnej krawędzi | `tech-pomiar-zuzycia` |
| 4A: wałek i otwór ⌀40 ±0,025, Δr = 0,03153 mm | `tech-zuzycie-wymiar`, bez wartości korekcji |
| Trend serii, pomiar oddzielony od prognozy | `tech-zuzycie-seria` |
| Tabela od objawu do kontroli, przykład z jednym wykruszonym zębem | sekcja „Od objawu do kontroli” |

Skrót „co zmienić” (sześć wierszy) usunięty, bo powtarzał tabelę i był z nią niezgodny.

## Paczka E2c: odbiór

| Wymaganie | Dowód |
|---|---|
| m = 0,243529, C = 414,829, Tₑ 18,64 min, vₑ 203,47, T𝑤 6,21 min, v𝑤 265,88 | `lib/trwalosc.ts`, `tests/trwalosc.test.ts` (także minimum kosztu i czasu szukane wprost) |
| Nachylenie −m, C przy T = 1 min, zakres prób i ekstrapolacja | `tech-taylor-log` |
| Koszt i czas w dwóch panelach z jedną osią prędkości | `tech-trwalosc-ekonomiczna`, ten sam wykres w `/kalkulator/trwalosc` |
| 1A: od liczby części do teorii; 12 pełnych części w 18 min | `tech-trwalosc-czesci`, kolejność sekcji |
| 3A: osobny kalkulator; blokada niedodatnich danych, równych trwałości i m poza (0, 1) | `/kalkulator/trwalosc`, ten sam test |
| 4A: ćwiczenie z rozrzutem krawędzi | `tech-trwalosc-rozrzut` |
| T na krzywej zużycia w miejscu przecięcia z kryterium | `WearCurve` liczy je z tej samej krzywej |

Weryfikacja Łukasza (20.12.2026): limit wymiany z prób na kilku krawędziach z marginesem (minimum z prób nie gwarantuje bezpiecznego limitu), czas kontaktu zęba freza z kinematyki, koszt krawędzi z liczby rzeczywiście wykorzystanych krawędzi (Boothroyd i Knight, s. 185, równanie 6.27).

## Paczka F1: odbiór

| Uwaga | Dowód |
|---|---|
| SG-01: zapis z kropką w każdym programie Fanuc na stronie głównej, zależność od 3401#0 z odnośnikiem do lekcji | `tests/strona-glowna.test.ts`, uwaga pod oknem programu |
| SG-02: gwint bez „jednej nitki na przejście”; posuw zsynchronizowany z wrzecionem, ten sam rowek śrubowy | `content/kody/g33.mdx`, test |
| SG-03: „Położenie środka otworu w przekroju 2D”, bez osi na całej głębokości, premii Ⓜ i niepewności | `Policz.tsx`, scena pomiaru |
| SG-04: półfabrykat 90 × 60 × 12, stal S235, frez węglikowy ⌀10, ap 3 mm, ae 5 mm z naddatku (wartości przyjęte do przykładu) | `drogaData.ts` (`POLF`), test zgodności z oknem programu |
| SG-05: „Jak ustalić i zamocować przedmiot w imadle?”; w imadle półfabrykat, opór przy krótszym boku, G54 w narożu gotowej płytki | scena 03 w `DrogaDetalu.tsx` |
| SG-06: podpis i przyciski mieszczą się na 390 px | zrzuty 390 i 1366 px w obu motywach |
| SG-07–09: opis Technologii przez czynności, skróty do planu na 7 dni i kalkulatorów | `obszary.ts`, `page.tsx` |
| SG-10–12: rysunek 2D bez WebGL, „Pokaż obliczenia”, wyjaśnienie przy polu | `Tolerancja3D.tsx`, `Rzuty3D.tsx`, `tests/policz.test.ts` |
| Telefon 390 px: 7417 → 6492 px | pomiar wysokości dokumentu |

Reszta F: wejścia „Uczę się od podstaw” i „Szukam konkretnego tematu” (F2a, #318), SG-14 i SG-16–18 (F3). Decyzja Łukasza z 24.12.2026: bez modelu wióra (SG-13) i pytania dnia (SG-15).

## Paczka E3a: odbiór

| Wymaganie | Dowód |
|---|---|
| 1A: od objawu i kontroli do teorii | kolejność sekcji w `proces/drgania.mdx` |
| 2A: osobne przypadki frezowania i wytaczania | sekcja „Dwa przypadki” |
| 3A: faza 0 / 1,6 rad, dwa wymiary, „poprzedni obrót” i „poprzednie ostrze” | `tech-drgania-regeneracyjne` |
| 4A: harmoniczne i limit 6000 obr/min, 83,33 / 333,33 / 1000 Hz, 4800 → 960 Hz, bez zielonego komunikatu | `tech-drgania-harmoniczne`, `tests/drgania.test.ts` |
| Mapa: dwa punkty przy tym samym ap, osie n i ap, zakres ważności | `tech-wykres-stabilnosci`; granica z modelu `lib/drgania.ts` sprawdzona równaniem i symulacją w czasie |
| Test młotkowy: oba sygnały, kierunki, przejście od FRF do modelu | `tech-test-mlotkowy` |
| Rozpoznanie: usunięte „po tym można je odróżnić”, porównanie dwóch prób | `tech-drgania-widmo` |

Decyzje Łukasza do E3 (20.12.2026): dwa PR (drgania, diagnostyka); w diagnostyce wszystkie osiem objawów i oba ćwiczenia; odpowiedzi trzymane tylko do zamknięcia karty.

## Paczka E3b: odbiór

| Wymaganie | Dowód |
|---|---|
| 1A: lekcja końcowa i skrót „Rozpoznaj problem” na karcie działu | `proces/diagnostyka.mdx` (order 60), `wejscia` działu `proces` w `dzialy.yaml` |
| 2A: osiem grup objawów, toczenie z wytaczaniem i frezowanie | `OBJAWY` w `src/lib/diagnostyka.ts` |
| 3A: pytania pojedynczo, „Nie wiem” w każdym, Wstecz i Zmień objaw | `Diagnoza`; test: każda ścieżka kończy się kontrolą z istniejącym odnośnikiem i kotwicą |
| Zmiana odpowiedzi usuwa niepasujące wnioski, cofnięcie je zachowuje | `odpowiedz()`, `tests/diagnostyka.test.ts` |
| Wynik: jedna kontrola, uzasadnienie, brakujące dane, inne przyczyny, „Potwierdzone / Wykluczone / Brak danych”, podsumowanie dla technologa, bez procentów | `wynik()` |
| Zagrożenie: przerwanie zgodnie z procedurą, bez propozycji prób | ekran „Przerwij obróbkę”, test |
| 4A: wałek 30,004…30,019, 1 µm do górnej granicy, tabela, bez linii trendu poza ostatnim pomiarem | `tech-diagnostyka-walek` |
| 4A: kieszeń z czterema ściankami, zaznaczenie obrysem i listą pól | `tech-diagnostyka-kieszen` |
| Stan do zamknięcia karty (decyzja Łukasza) | `sessionStorage`, klucz `gcat:diagnostyka:v1` |

Atlasu z L05 i L07 ani suwaka harmonicznych nie kopiujemy: wynik odsyła do nich odnośnikiem.

## Paczka E7a: odbiór

Decyzje Łukasza do E7 (21.12.2026): trzy PR (wiertła i nawiertak, gwinty, rozwiertak i wytaczadło); pełny standard w każdej karcie; jeden wspólny program w symulatorze (płyta 60 × 40 × 20, X30 Y20, nawiertak, wiertło ⌀8,5, gwintownik M10 × 1,5), każda karta pokazuje program do swojej operacji.

| Wymaganie | Dowód |
|---|---|
| 04.08: G82 bez obietnicy płaskiego dna, dwa profile dna (decyzja B) | `tech-wiertlo-cykle`, przełącznik G82 |
| 04.08: siedem den G83 od R2, ostatnie wejście 1 mm (decyzja A) | `tech-wiertlo-cykle`, `tests/otwory.test.ts` (parser) |
| 04.08: „Czy podana głębokość obejmuje stożek?” przed wzorem, 1,547 i 2,554 mm, pełna ⌀ do Z−21,453 | `tech-wiertlo-glebokosc` |
| 04.08: „Dane przykładu”, mnożniki MMC tylko przy opisanym przypadku (decyzja C) | sekcja zwinięta „Dla zaawansowanych” |
| 04.08: S2996, F449, Z0 na górze, wolne miejsce pod Z−23, model ⌀8,5 | tabela, `modele.ts`, tekst przed programem |
| 04.09: dwie osie i przełącznik „Po przesunięciu”, X0.4 = 2e (decyzja B) | `tech-wiertlo-plytki-przesuniecie` |
| 04.09: prędkość zero w osi, ok. 150 i 153 m/min, ok. 2341 obr/min dla 150 m/min na ⌀20,4 | `tech-wiertlo-plytki-predkosc` |
| 04.09: ograniczenia WDX przed wzorem, „grozi uszkodzeniem płytki”, krążek przy wyjściu, toczenie WDX w sekcji zwiniętej, bez zakresu ISCAR 0,8–3,5 mm | treść karty |
| 04.10: trzy stany kąta >, =, < (decyzja B), styk na brzegu wąskiego wgłębienia | `tech-nawiertak-katy`, `styk()` i `glebokoscStyku()` |
| 04.10: faza po wierceniu jako osobny przykład 90° (decyzja C), ⌀9,5 i Z−4,75 | `tech-nawiertak-faza` |
| 04.10: DIN 333 jako etykieta przy nakiełkach (decyzja A), G81 zamiast G82 w programie | `tech-nawiertak`, wspólny program |

## Paczka E7b: odbiór

Decyzje Łukasza do E7b (21.12.2026): G84 bez M29, z uwagą o funkcji M producenta maszyny; we frezie do gwintów oba tory w symulatorze; kwadrat napędowy podpisem na rysunku; rodzaje gwintowników 2 × 2 na telefonie.

| Wymaganie | Dowód |
|---|---|
| 04.11 P1: przekrój zgodny z kodem (przelotowy, Z−27,5, nakrój B na 5 zwojach), nieprzelotowy pod przełącznikiem (decyzja B) | `tech-gwint-przekroj`, `tests/gwinty.test.ts` |
| 04.11: rysunek G84 na karcie kodu: „22 do końca części walcowej”, Zk = −(15 + 4,5) mm, miejsce na wióry | `g84-depths` w `figs-audit.tsx` |
| 04.11: przełącznik G94/G95 z jednostkami (decyzja A), 600 mm/min, 1,5 mm/obr, 3,25 s | `tech-gwint-posuw` |
| 04.11: wspólny program z T3 i ponownym M08, parser bez ostrzeżeń | `src/content/otworM10.ts`, test |
| 04.11: ostrze śrubowe i rowki śrubowe doprecyzowane, wygniatak krótko w tabeli (decyzja C), limity długości jako przykłady serii, kompensacja osiowa i promieniowa | treść karty |
| 04.11: kwadrat podpisany, „Model C · przykład B”, telefon 2 × 2 | `RodzajeGwintownikow`, podpis modelu |
| 04.12 P1: kontakt na prostej w (30,7071; 29,2929), suwak z obwiednią i napisem „kontakt”, widoki „Z góry” i „Przekrój”, XYZ pod rysunkiem (decyzje B i C) | `tech-frez-gwint-tor`, `pierwszyKontakt()` |
| 04.12: wariant z wejściem półokręgiem od osi (Z−15,25, ΔZ 0,5 na półokręgu) jako drugi program, podpisany jako geometryczny do próby | drugi `<Sim>`, test łuków parsera |
| 04.12: cztery ostrza w modelu i komentarzu T2 (decyzja A), F133, wskazówka 70% jako powód do sprawdzenia, korekcja bez podwójnego liczenia, kierunki G03 dla M03 | treść karty, `modele.ts` |
| 04.12: rysunek budowy: ⌀14 przed obróbką osobno od ⌀16, A od osi otworu do osi freza, P między odpowiadającymi punktami | `tech-frez-gwint` |

## Paczka E7c: odbiór

Decyzje Łukasza do E7c (22.12.2026): wiertło ⌀9,8 z kątem 140°, jak w przykładzie M10; G76 jako schemat z ruchem i przełącznikiem kierunku Q; wybór „dokładna średnica / położenie osi” na końcu karty wiertła krętego; sprawdzian tłoczkowy jako druga metoda kontroli.

| Wymaganie | Dowód |
|---|---|
| 04.13 P1: wymaganie Ø10 H7 = 10,000–10,015, H jako dolna odchyłka 0, pole 15 µm, nie ±15 | wstęp karty, `granicaH7()`, test |
| 04.13: ćwiczenie kontroli (średnicówka, przekroje, kierunki, bez uśredniania, 10,018 o 3 µm ponad), sprawdzian jako druga metoda, lekcja kończy się pomiarem (decyzja B) | `tech-rozwiertak-pomiar`, sekcja „Kontrola po rozwiercaniu” |
| 04.13 P1: dwa warunki przejścia: 140° daje 1,22 mm pełnej średnicy pod płytą (118° tylko 0,06), nakrój z rysunku narzędzia | `tech-rozwiertak-przejscie`, test |
| 04.13: M09 przed wymianą, M08 po S500 M03, uwaga o M06 w symulatorze | program karty, test parsera |
| 04.13: naddatek a i a/2 (decyzja C), pole zmierzonej średnicy, przesunięta oś (warstwa znika przy 0,10), tabela Hartner z podpisem o wierszu i serii, stal hartowana bez „stałego pomniejszenia” | `tech-rozwiertak-naddatek`, tabela, test |
| 04.13: „Przykład obliczania posuwu”: F100 z dwóch par n · f, vc 30,79 i 15,71, 490 obr/min i F98, Taylor & Jones w części dla zaawansowanych | treść karty |
| 04.13: G85/G86 z przełącznikiem, stała skala, płyta z otwartym dołem, Z−22, podpisy „posuw”/„szybko”, porównanie G98/G99, 28,8 + 15 = 43,8 s | `tech-rozwiertak-cykle`, test |
| 04.13: budowa: rowki proste równolegle do osi, widok od czoła z łysinkami, odnośnik 4 do warstwy, a/2; „4 ostrza”; bez WebGL bez instrukcji obracania | `Reamer`, `modele.ts`, `ModelNarzedzia.tsx`, `Narzedzie3D.tsx` |
| 04.13: język: lewy skręt i wióry do przodu, łysinki prowadzą, nakrój 45° w modelu, bez 0,05 mm i 5° w zasadach ogólnych, „nie zakładaj, że skoryguje tor” | treść karty, `opisy.ts` |
| 04.13: schemat G85/G86 na karcie kodu: „ryzyko zarysowania”, strzałki rozsunięte | `BoreExit` w `figs3.tsx` |
| 04.14 P1: start od porównania otworów (decyzja B): 0,20 / 0,05–0,35 / brak 0,05 mm, przełącznik „Oś zgodna / przesunięta”, minimalna głębokość płytki | `tech-wytaczadlo-naddatek`, test |
| 04.14 P1: G76 do odczytu (FANUC 0i-D, frezarka), Z20, 27 mm posuwu, Z−25 punkt odniesienia, tekst o orientacji i luzie, G98, G80, sprawdzenie drogi do Z100; schemat z poziomami, ruchem i kierunkiem Q (decyzja C) | `tech-wytaczadlo-g76`, test `etapyG76()` |
| 04.14: tabela: „T10 — wybór narzędzia” i „Ø30 — nastawa głowicy”; n = 1591,55, vf = 127,36; fn = 2fz i fn = fz; IT9 jako opis producenta | sekcja „Dane przykładu”, „Rodzaje” |
| 04.14 P2: skala: śruba i suwak, CoroBore 825 0,25 / 0,50 / 0,010 mm, rozdzielczość ≠ tolerancja, pomiar przed korektą | `tech-wytaczadlo-nastawa` (przeciąganie skali), test `nastawa()` |
| 04.14: rysunek głowic: Ø, ruch suwaka, odczyt, zakładki na telefonie; model startuje od Ø30 | `GlowiceWytaczarskie`, `modele.ts` |
| 04.14: źródła: skala Sandvik, Haas G76, FANUC 0i-D zamiast niepotwierdzonej s. 73, bez ustawień Haas na FANUC | `sources.ts`, frontmatter |
| 04.13/04.14: wybór „Potrzebuję dokładnej średnicy / Muszę poprawić położenie osi” po wiertle krętym | `tech-otwor-dalej` w `wiertlo-krete.mdx` |

Kontrole: tsc, eslint, vitest (131 plików, 1805 testów), build, audyty `nauka`, `programy`, `technologia` (0 błędów), `jezyk`, `test:calc`, axe 0 (rozwiertak, wytaczadło, wiertło kręte, /kody/g85-g86, /kody/g76-g89; 390 i 1366, oba motywy), zrzuty 390 i 1366.

## Paczka E8a: odbiór

Decyzje Łukasza do E8 (22.12.2026): dwa PR (E8a: nóż zewnętrzny i wytaczak; E8b: przecinak i nóż do gwintów); jeden wspólny detal — tuleja z pręta ⌀40: korpus ⌀38, gwint M36 × 1,5 od Z0 do Z−20, rowek wybiegowy, otwór ⌀20 (wiertło 140°, Z−35) wytaczany na ⌀26 do Z−30, fazy 1 × 45°, przecięcie na 40 mm; G42 z najazdem z wolnej przestrzeni przed G70; pauza na Z0 i etap G70 jako grafika w karcie, symulator bez zmian; model wytaczaka z przyciskiem „Ustaw jak w programie”; przechwyt wrzecionem przeciwnym tylko uwagą (E8b).

| Wymaganie | Dowód |
|---|---|
| Wspólny program tulei, każda karta pokazuje program do swojej operacji, parser i walidator bez uwag | `src/content/tulejaM36.ts`, `tests/tuleja.test.ts` |
| 04.15 P1: faza z oboma wymiarami (decyzja A): start X30 Z2 na przedłużeniu, na materiale 1 × 1 mm, 45° | przebieg programu, `rKonturu()`, test |
| 04.15 P1: G42 nie na ruchu zerowym — odjazd do X50 Z5 i najazd z G42 przed G70, G40 po G70, bez G41/G42 w P–Q; korektor 01 z rε i kierunkiem ostrza; tor z CAM bez podwójnej korekcji | program, test, „Na co uważać”, część dla zaawansowanych (FANUC 0i-F i Haas porównawczo) |
| 04.15: odczyt „X ⌀ · R” (decyzja B), pauza na Z0 z pytaniem i osobny etap G70 w grafice karty | `tech-tuleja-tor` (`TorZewnetrzny`), test |
| 04.15: system A, baza czoła i naddatek 1 mm do planowania, przejazd 0,8 mm za oś zależny od narzędzia, sprawdzenie szczęk i wysięgu; U2 promieniowo, U0,4 = 0,2 na stronę, W0,1, F0,25 a F0,15; naddatek 0,2 < rε opisany jako ryzyko bez zmiany na 0,8 | treść karty |
| 04.15 rachunki: 1592/1675/1768 obr/min, limit poniżej ⌀21,22, h = 3,52 µm jako teoretyczna wysokość śladów posuwu, bez Ra i bez wiper | tabela, wzór, test |
| 04.15 P2: tekst wstępu, „toczenie do stopnia 90°”, kąt przyłożenia 0° osobno od stron roboczych i łamacza, κr bliski 90° a składowa promieniowa, bez obietnicy braku drgań | treść karty |
| 04.15: rysunek: przekrój gniazda z podkładką (4), κr′ 5° na powiększeniu | `ExternalTool` w `figs-noze.tsx` |
| 04.16 P1: tabela przejść (ap, f, n, vf, odsunięcie), 2491,12 obr/min, limit poniżej ⌀22,92, wiertło 75,4 m/min, „przesuwa się o 0,5 mm w kierunku osi”, ruch na Z−30 może obrabiać dno | tabela, test `tabelaWytaczania()` |
| 04.16 P1: „Czy narzędzie się zmieści?”: wiertło 140° (pełne ⌀20 do Z−31,36), przy 118° ⌀16,64 i ap 3,18 na Z−30; A16R-SDUCR 07 z Dmin 20 i WF 11, prześwit liczony z położenia ostrza (decyzja B przed L/D); 35/16 = 2,1875, 64 mm, 5 mm do czoła | `tech-tuleja-otwor` (`PrzekrojOtworu`), test `przeswit()`, `wiertlo()` |
| 04.16: odczyt obrotów po zmianie narzędzia (decyzja C): G97 1200, potem G96 vc 180 i n ≈ 2491/2238/2204 | `tests/odczyt-odtwarzacza.test.ts` |
| 04.16 P2: tekst wstępu, odwrotny kierunek odsunięcia, link do głowicy na frezarce, rowki jako odsyłacz, κr i promień naroża, ciśnienie chłodziwa do limitów, M08 nie gwarantuje przepływu przez trzonek, wymiana T0505 → T0202 | treść karty |
| 04.16: kanał chłodziwa błękitem ze strzałką wypływu; model z przyciskiem „Ustaw jak w programie” | `BoringBar`, `modele.ts`, `ModelNarzedzia.tsx` |

Kontrole: tsc, eslint, vitest, build, audyty `nauka`, `programy`, `technologia` (0 błędów), `jezyk`, `test:calc`, axe 0 (nóż zewnętrzny i wytaczak; 390 i 1366, oba motywy), zrzuty 390 i 1366.

## Paczka E8b: odbiór

Decyzje Łukasza do E8b (22.12.2026): rowek wybiegowy toczy przecinak T03 (kolejność T03 → T04 → T03); w programie tulei gwint cyklem G76, przejścia G32 jako osobny program do porównania; przejścia gwintu do Z−21,5, w środku rowka; przecięcie z redukcją posuwu od ⌀4 o 75%, koniec przy X1; przechwyt wrzecionem przeciwnym tylko uwagą.

| Wymaganie | Dowód |
|---|---|
| Wspólna tuleja: rowek, gwint G76 i przecięcie dopisane, karta gwintu pokazuje też program G32; parser i walidator bez uwag | `src/content/tulejaM36.ts` (`programDo("przeciecie")`, `programG32()`), `tests/tuleja.test.ts` |
| 04.17 P1: posuw zmniejszony „o 75%” wszędzie, udział odejmowany w legendzie, „Przykład obliczeniowy”, decyzja B (procent i końcowe F), źródło Sandvik przy przykładzie, bez obietnicy oddzielenia pod ciężarem, podpis o rdzeniu ⌀1, przechwyt jako osobny wariant | treść karty, `PrzecinanieTulei` |
| 04.17 rachunki: tabela X 40/4/1, pełne π (9549,3), granica ⌀15,28, 250 → 62,5 mm/min, 60 obrotów i 1,44 s | tabela, wzory, test |
| 04.17: oba naroża i linia gotowego czoła (Z−43 + 3 = Z−40), odczyt „X ⌀ · R” (decyzja B) | `tech-przecinanie-tulei`, test `zPrzecinania()` |
| 04.17: rowek jako jeden przekrój i link do T6.1 (decyzja C), oprawka do rowka czołowego/wewnętrznego i płytka do posuwu bocznego | `tech-rowek-wybiegowy`, treść |
| 04.17: rysunek — oś posuwu, R i h, „obszar redukcji”, czop przeniesiony z budowy do „Co zostaje na detalu?”; tabela „objaw / możliwa przyczyna / kontrola”; „powyżej osi” w metadanych; „może zniszczyć gotową część”; listwa w oprawce; „program używa stałej szerokości 3 mm”; bez niepotwierdzonych danych Seco 150.10, progu 1,5 i 1 mm przy przechwycie | `PartingTool`, `opisy.ts`, `modele.ts`, treść |
| 04.18 P0: powroty G32 w trzech osobnych ruchach (X40 → Z → X) na tulei; rowek wybiegowy w przekroju | program G32, `tech-gwint-powrot` (M36 × 1,5), test |
| 04.18 P1: koniec każdego przejścia G76 i G32 na zadanym Z−21,5, dno ⌀34,12; opis P010060/Q50/R0.05/P940/Q400/F1.5, różnica 0,40 a 0,23; G76 frezarki osobno | test, treść karty |
| 04.18: kolejność nauki (decyzja B): profil, skok, płytka, dosuw, pojedynczy G32, powtórzenia, G76; wstęp o synchronizacji i L = z · P | `tech-g32-synchronizacja` (vf 1200/2400, 3,33 obrotu), treść |
| 04.18: dosuw jako wspólny przekrój z wyborem przejścia i sposobu (decyzja C); na telefonie jeden przekrój z czterema przyciskami | `tech-dosuw-gwint` (`DosuwGwintu`) |
| 04.18 rachunki: φ = arctan[L/(π d₂)], M36 × 1,5: d₂ 35,026, 0,78°; ISCAR 2,48° jako odrębny przykład; X = 36 − 2a, Z = 5 − a tg 29° z tabelą przejść | wzory, tabela, test |
| 04.18: płytka pełnoprofilowa i częściowoprofilowa, kontrola zadziorów zamiast „bez gratowania”, naddatek „na średnicy”, podkładka z tabeli systemu i kierunku linii śrubowej, ryzyko zmiany obrotów; rysunek z L, „dla jednego zaczynu L = P”, „przykład metryczny 60°”, trójkąty jako uproszczenie; model liczy φ dla ⌀36 | `ThreadingTool`, `modele.ts`, treść |

Kontrole: tsc, eslint, vitest, build, audyty `nauka`, `programy`, `technologia` (0 błędów), `jezyk`, `test:calc`, axe 0 (przecinak, nóż do gwintów, nóż zewnętrzny; 390 i 1366, oba motywy), zrzuty 390 i 1366.

## Paczka E4a: odbiór

Decyzje Łukasza do E4 (22.12.2026): trzy PR (E4a przedmiot przy frezowaniu i katalog, E4b toczenie, E4c narzędzie); jedna kostka 100 × 60 × 40 mm w 08.01–08.03; w 08.04 i 08.07 tuleja z E8; wspólny czujnik zegarowy jako SVG z ruchem.

| Wymaganie | Dowód |
|---|---|
| 08: sześć wejść zachowane, dwa śródtytuły (przedmiot / narzędzie), puste grupy chowają się po filtrze, opis pod nagłówkiem z raportu, kolejność 08.01–08.08 | pole `grupy` w `dzialy.yaml` (schemat i kontrola w loaderze), `TechDzialList`, test „katalog działu Mocowanie” |
| 08 decyzja 3A: osobne uproszczone miniatury bez numerów | `tech-mini-ustalanie`, `tech-mini-321`, `tech-mini-imadlo` |
| 08: na karcie liczba norm zamiast wykazu | `TechDzialList` (`norm()`) |
| 08.01: nowa lekcja, otwarcie zagadką 20/19 mm (1A), przesunięcie −1 / 0 / +1 i osobno wariant z oporem (2A), dwa widoki każdego układu (3A), pytania przy schematach (4A); kilka funkcji jednego elementu; bez wzorów na siłę zacisku | `ustalanie-mocowanie-i-podparcie.mdx`, `tech-zamocowania`, `tech-kostka-przesuniecie`, `tech-walek-opor`, testy 21 / 20 / 19 i 80 / 86 mm |
| 08.02: powrót do kostki z 08.01, sześć stopni swobody i przypis o 12 zwrotach (1A), rzuty z osiami i grupami A, B, C podświetlanymi razem, licznik 6 → 3 → 1 → 0 (2A), zadzior z przeciąganym oparciem B2 i x od B1 (3A), inne mocowania i rachunek w rozwinięciu (4A), „Nadmiarowe ustalenie” z opisem, który styk traci kontakt | `tech-bazowanie-321`, `tech-bazowanie-zadzior`, model 3D na kostce 100 × 60 × 40 (oparcie B1 20 mm od czoła), testy 0,333 / 0,067 mm |
| 08.03: przejazd czujnikiem 100 mm, trzy przebiegi A / B / C z ekstremami w punktach z raportu, ocena dopiero po całej drodze, ruch względny opisany; widok przylegania i uniesienia z odniesieniami Y / Z / X; tabela Kurt i model tarcia w rozwinięciu; 0,0254 mm CIMCO jako wymaganie ćwiczenia | `tech-imadlo-przejazd` (wspólna tarcza `components/czujnik/Tarcza.tsx`, `lib/mocowanie.ts`), `tech-imadlo-przyleganie`, testy rozstępu 0,040 / 0,030 / 0,010 mm |

Kontrole: tsc, eslint, vitest (133 pliki, 1840 testów), build, audyty `nauka`, `programy`, `technologia` (0 błędów), `jezyk`, `test:calc`, axe 0 (trzy lekcje i katalog; 390 i 1366, oba motywy), zrzuty 390 i 1366.

## Paczka E4b: odbiór

Decyzje Łukasza do E4b (22.12.2026): ponowne zamocowanie na tulei z E8, porównanie podparcia na wałku ⌀40 × 120 z 08.01; w 08.07 model 3D z brył kart 04.15 i 04.16; ranking dokładności uchwytów w TIR (ATS) usunięty; wykres siły zacisku zostaje w lekcji, rachunek SCHUNK w rozwinięciu.

| Wymaganie | Dowód |
|---|---|
| 08.04 1A: lekcja zaczyna się od ponownego zamocowania i pomiaru bicia; powierzchnia kontrolna, przekrój, wysięg i punkt odniesienia; −0,008 / +0,012 mm, rozstęp 20 µm; pojedynczy pomiar a seria zamocowań i współosiowość | `tech-przelozenie-bicie` (wspólna tarcza czujnika, tuleja z E8 na ⌀38, otwór ⌀26), test |
| 08.04 2A: przekrój z nakiełkiem w czole, styk na stożku i luz, widok od czoła z trzema szczękami (z paczki A) | `tech-uchwyt-kiel` |
| 08.04 3A: wykres zew. / rozprężny z przyciskiem „Wczytaj przykład SCHUNK”; rachunek 42 131 N i 69 947 N w rozwinięciu | `tech-uchwyt-obroty`, `<Rozwin>` |
| 08.04 4A: uchwyt bez podparcia, z kłem i z podtrzymką na wałku z 08.01, toczenie między kłami w rozwinięciu; bez zbiorczego progu L/D; bez rankingu TIR | `tech-podparcie-walka` (model belki z `ugiecie.ts`), test zgodności z kalkulatorem ugięcia |
| 08.04: miniatura bez numerów | `tech-mini-uchwyt` |
| 08.07: nowa lekcja, otwarcie problemem po planowaniu (1A); model 3D z przełącznikiem nóż / wytaczak i widokiem od czoła, osobne nazwy głowicy, bloku, trzonka, gniazda, płytki i krawędzi (2A); ćwiczenie L i Lz z wariantami A / B, przesunięcie 12 mm zmienia oba wymiary przeciwnie, L = 34 za krótki (3A); VDI i BMT w rozwinięciu, lista kontroli w lekcji (4A) | `mocowanie-noza-i-wytaczaka.mdx`, `tech-mocowanie-noza-3d` (`components/mocowanie3d/`), `tech-wysokosc-ostrza` (bez prognozy średnicy występu), `tech-wysieg-wytaczaka`, testy |
| 08.07: dane z tulei E8: otwór ⌀26 do Z−30, trzonek ⌀16, odstęp 5 mm, więc L ≥ 35 mm (zgodne z „Ustaw jak w programie” w karcie wytaczaka) | `ZAD_WYT` w `lib/mocowanie.ts`, test |
| 08.07: Lz = 4 × D jako zalecenie Sandvik dla tulei, nie dopuszczalny wysięg; 2,5–5 × D w poradniku gwintowania | źródła `sandvik-ustawienie-toczenia`, `sandvik-ustawienie-gwintowania` |

Kontrole: tsc, eslint, vitest (134 pliki, 1853 testy), build, audyty `nauka`, `programy`, `technologia` (0 błędów), `jezyk`, `test:calc`, axe 0 (dwie lekcje i katalog; 390 i 1366, oba motywy), zrzuty 390 i 1366, model 3D w czterech widokach.

## Paczka E4c1: odbiór

Decyzje Łukasza do E4c (22.12.2026): dwa PR (E4c1: 08.05 i 08.08; E4c2: 08.06); jeden zespół w 08.05–08.08: wrzeciono 7:24 wielkości 40 → oprawka → frez ⌀10 z czterema ostrzami, trzpień kontrolny ⌀12; w 08.08 prosty porównywacz ugięcia z odnośnikiem do kalkulatora; złącza jako SVG 2D.

| Wymaganie | Dowód |
|---|---|
| 08.05 1A: otwarcie zagadką SK40 / BT40 z odpowiedzią o dokumentacji i komplecie; zespół wrzeciono → oprawka → frez, odnośniki do 08.06 i 08.08 | `zlacza-wrzeciona.mdx` |
| 08.05 2A: przełączany przekrój 7:24 / BIG-PLUS / HSK-A / Capto z funkcjami „Centrowanie”, „Zacisk”, „Przenoszenie momentu”; profile gniazda i chwytu na wspólnych punktach, osobne zbieżności w skali, szczelina albo styk kołnierza, zacisk HSK od wewnątrz, pusta przestrzeń innym wypełnieniem, Capto o wypukłych bokach; pytanie o podwójny styk | `tech-zlacza-wrzeciona` (`Zlacza`), test wszystkich 12 opisów |
| 08.05 3A: ćwiczenie zbieżności C = (D − d)/L, 7:24 to 7 mm średnicy na 24 mm, nie kąt i nie promień | `tech-zbieznosc`, test |
| 08.05 4A: historia, sztywność HSK i badanie WZL (2,29 i 1,65 jako stosunki z badania, bez przeliczania na dopuszczalne momenty) w rozwinięciu; „trzy rodziny złączy”; mechanizm chwyta trzpień; BIG-PLUS wymaga pary; HSK typy z ISO 12164-1:2023, E osobno (DIN 69893-5 w normach karty); G43 włącza kompensację, H wybiera rejestr | treść, źródło `bigdaishowa-big-plus` |
| 08.08 1A: jedna lekcja, dwie części; pytanie −0,004…+0,006 → 10 µm, e = 5 µm tylko w modelu | `bicie-i-wysieg.mdx` |
| 08.08 2A: trzpień kontrolny z tarczą, min / max, TIR, „Ustaw e = 0”, ręczny obrót; frez czteroostrzowy obracany wokół osi wrzeciona z śladem wyróżnionego ostrza i położeniem ostrzy φ₀ (skrajne promienie nie zawsze ±e); legenda „mimośród e” | `tech-bicie-ostrzy` (`BicieOstrzy`, wspólna `Tarcza`), test |
| 08.08 3A: linia ugięcia y(x) = F⊥·x²(3L − x)/(6EI), grot siły przy końcu, F⊥ i L; porównywacz z procentem, zapisem naukowym (4,52 · 10⁻⁹) i komunikatem o skrajnych proporcjach; tabela 2,3704 / 1,1431 / 0,4823 / 1,9531; 1,56 µm | `tech-ugiecie-warianty`, test zgodny z `ugiecie.ts` |
| 08.08 4A: próba BIG DAISHOWA (15,24 → 2,03 µm, ok. +30%) jako dwa punkty bez linii prognozy; reguła 10% w rozwinięciu; „sześcioostrzowy jak trzyostrzowy” usunięte; zalecenie < 0,02 mm tylko jako zalecenie Sandvik; 4 × D nie jako granica drgań | `tech-proba-bicia`, treść |
| Miniatury bez numerów | `tech-mini-zlacze`, `tech-mini-bicie` |

Kontrole: tsc, eslint, vitest (135 plików, 1862 testy), build, audyty `nauka`, `programy`, `technologia` (0 błędów), `jezyk`, `test:calc`, axe 0 (dwie lekcje i katalog; 390 i 1366, oba motywy), zrzuty 390 i 1366.

## Paczka E4c2: odbiór

Decyzje Łukasza do 08.06: 1A (pięć typów z osobnymi rysunkami, z Power Milling Chuck), 2A (osobna tabela zastosowań i osobne dane pomiarowe), 3A (interaktywny dobór do trzech operacji), 4A (ćwiczenie z punktami pomiaru bicia). 22.12.2026: rysunki jako SVG z przełącznikiem typu, dobór w lekcji, w tabeli danych „brak danych” zamiast pomijania wiersza.

| Wymaganie | Dowód |
|---|---|
| Opis karty i otwarcie: dwa frezy ⌀10 z chwytem ⌀10 gładkim i ⌀12 Weldon; odpowiedź rozdziela część skrawającą i chwyt, dopisuje zgodność ze spłaszczeniem | `oprawki-narzedziowe.mdx`, `tech-oprawki-chwyty` (`DwaChwyty`), test |
| Rysunki 1–5: ER (tulejka i gniazdo na wspólnej geometrii po zaciśnięciu, styk nakrętki, widok nacięć), Weldon (śruba w środku spłaszczenia, widok od czoła z reakcją), hydrauliczna (strefa hydrauliczna, ugięta ścianka), termokurczliwa („Po nagrzaniu”, „Po ostygnięciu”, luz), Power Milling Chuck (nakrętka, elementy igiełkowe, stożek zewnętrzny); legenda zależna od schematu; suwak zacisku z ruchem | `tech-oprawki-przekroj` (`PrzekrojeOprawek`), test pięciu stanów |
| Telefon: jeden schemat z wyborem; komputer: porównanie dwóch | `.opr-b` w `technologia.css`, zrzuty 390 i 1366 |
| ER: ⌀12,2 poza zakresem 12–11, odczyt oznaczenia tulejki, montaż w pierścieniu mimośrodowym i 2/3 tylko dla tulejek REGO-FIX | grafika ER, treść, `wZakresie` w `lib/oprawki.ts` |
| Weldon bez „niewyważona”; HAIMER wyważane; prędkość przy klasie wyważenia ≠ dopuszczalne obroty; bicie ≠ niewyważenie | treść, źródło `haimer-weldon` |
| Hydrauliczna: kontrola zdolności mocowania według instrukcji modelu (SCHUNK TENDO), bez kontroli ciśnienia oleju | treść, źródło `schunk-tendo` |
| Termokurczliwa: h6 przypisane do produktu (HAIMER, ISCAR), 3 µm bez modelu usunięte | treść, źródło `haimer-termo` |
| Tabela zastosowań bez sortowania, moment oddzielony od wysunięcia; tabela danych z wielkością mierzoną, odległością, D, długością, warunkami i „brak danych”; CoroChuck 930: 4, 7 i 10 µm przy 2,5 × DC, najwyżej 50 mm | treść, źródło `sandvik-corochuck-930-instrukcja` |
| „Kiedy sprawdzić bicie zespołu?”: 0,02 mm = 20 µm jako zalecenie Sandvik, nie tolerancja odbioru | treść |
| Ćwiczenie: trzpień ⌀12, 30 i 36 mm od czoła, przesuwany czujnik bez wskazania w µm, pytanie „Czy same liczby wystarczą…” | `tech-oprawki-punkty-bicia` (`PunktyBicia`), test |
| Dobór: operacja, średnica i wykonanie chwytu, bicie, dostęp, nagrzewnica; najwyżej dwa warianty z uzasadnieniem i listą do sprawdzenia; pytania przy brakach; bez obrotów i momentów; trzy przypadki z raportu; obrys oprawki przy kieszeni | `tech-oprawki-dobor` (`DoborOprawki`), `dobierz()`, test |
| G43 i H po ponownym zamocowaniu z odnośnikiem do 08.05 | `#po-zmianie` |
| Miniatura katalogu | `tech-mini-oprawki` |
| Przy okazji: przyciski „Odtwórz ruch” w 08.03, 08.04, 08.07 i 08.08 nie ruszały animacji (`useClock(false, …)`) | poprawione na `useClock(true, false)` |

## Paczka E5: odbiór

Jeden PR na cztery karty działu Materiały (praca nocna 23–24.12.2026, kroki rekomendowane). Kolejność w dziale: 09.01 Materiały obrabiane (order 10), 09.02 Skrawalność (nowy artykuł, 20), 09.03 Materiały narzędziowe (30), 09.04 Od rysunku do doboru ostrza (nowa lekcja, 40).

| Wymaganie | Dowód |
|---|---|
| 09.01: rekordy Vc ze statusem „Potwierdzono w tabeli”, „Odczyt niepewny”, „Brak danych w tej tabeli”; vcDrill bez źródła usunięte (CuZn39Pb3, Cu-ETP, Inconel 718); grupy 6/7 i 18/19 jako niepewne | `src/lib/machining.ts`, `src/lib/materialy.ts` (`vcStatus`, `vcStart`, `vcDoKalkulatora`), `tests/materialy.test.ts` |
| Test odbioru: toczenie Inconelu → wiercenie czyści pole Vc i obroty; wejście z panelu (`?mat=&op=`); zmiana materiału; miedź i mosiądz | `tests/kalkulator-vc-status.test.ts` |
| Znacznik startu tylko z zaleceniem producenta (IC908); przy toczeniu i frezowaniu środek zakresu podpisany jako wybór do rachunku | panel Parametry, `RangeBars` bez kreski środka, kalkulator |
| Panel: wyszukiwarka nad zakładkami, opis materiału ze stanem i twardością, porównanie dwóch materiałów przy tej samej operacji z informacją o narzędziu, oba końce paska i jednostka, komunikat bez rozwijania | `WyborMaterialu.tsx`, `TabParametry.tsx` |
| 09.01: wstęp 42CrMo4, „Jak znaleźć materiał w katalogu?”, gatunek / stan / ISO 513 / grupa ISCAR, przypis o literze M (CoroMill Dura, P5.0.Z.AN), bez rozszerzenia zalecenia środka zakresu, ćwiczenie Inconel 718 | `materialy-obrabiane.mdx`, `tech-material-wiersz`, `tech-cw-inconel` |
| 09.02: nowy artykuł z rozdziałów 09.01, kryteria i kᵥ z jednym przykładem, twardość w chwili skrawania, 48 i 45 HRC z zakresem stosowania, bez reguły 450 HB (też w panelu), stal automatowa, kc1 w rozwinięciu, ćwiczenie 42CrMo4 | `skrawalnosc.mdx`, `tech-cw-twardosc` |
| 09.03: wstęp z dwoma wałkami, przekrój płytki (podłoże, powłoka, metoda, gatunek), mapa z poziomymi skrótami, temperatura HH jako osobny rysunek (671 → 715 °C, bez 7%), WC–Co z jednym udziałem Co, ćwiczenie z rowkiem (toczenie i frezowanie), +20 HRC tylko w przypisie, bez „twardy znaczy kruchy” | `materialy-narzedziowe.mdx`, `interaktywne-materialy-narzedziowe.tsx` |
| 09.04: zakładki Wałek i Kieszeń, pytania przed wyjaśnieniem, „Brakuje danych” w każdym kroku, reset, A → B, 220 HBW → brak, R6 → R4, ⌀8 → ⌀12 → ⌀16 → ⌀8, tor środka bez ujemnego promienia | `od-rysunku-do-doboru-ostrza.mdx`, `src/lib/od-rysunku.ts`, `interaktywne-od-rysunku.tsx`, `tests/materialy-e5.test.ts` |

## Paczka E6: odbiór

Jeden PR na karty 04.01–04.04, 04.06 i 04.07 (praca nocna 23–24.12.2026, kroki rekomendowane). Karta 04.05 była zrobiona w C2b (#288). Grafiki `src/components/technologia/interaktywne-geometria.tsx` (04.01) i `interaktywne-frezy.tsx` (04.02–04.07), test `tests/geometria-e6.test.ts`.

| Wymaganie | Dowód |
|---|---|
| 04.01: klin w Po (αo, γo, βo), naroże w Pr dla płytek C/D/V/T/S (κ′r, ψr, h ≈ f · sin κr), model płaszczyzn Pr/Ps/Po/Pf z przeciąganiem i widokiem w Ps (λs); przykład 0,1992 / 0,2000 / 0,1414 mm; pytanie +6° → −6° (β 77 → 89°) | `tech-klin`, `tech-katy-rzut`, `tech-plaszczyzny-ps`, `geometria-ostrza.mdx` |
| 04.02: otwarcie z R2, „Co chcesz wykonać?” (7 cech, przekrój, wejście, link do karty, rowek teowy w dwóch etapach), tabela z raportu z `sort`, Dₑ kuli ⌀10 (6 / 10 mm) w `<Rozwin>`, pytanie R2 | `tech-dobor-frezu`, `tech-pytanie-r2`, `rodzaje-frezow.mdx` |
| 04.03: pełna nazwa, długość ostrzy / zasięg / wysięg od czoła oprawki, czoło z ostrzem do osi i rdzeń, wysięg 30 → 45 mm = × 3,375 (względnie), G41: kontur przerywany i oś na X−5 | `tech-frez-budowa`, `tech-czolo-frezu`, `tech-wysieg-frezu`, `frez-trzpieniowy-walcowy.mdx` |
| 04.04: otwarcie z grzbietami, s ≠ aₑ, wzór dokładny i tabela kontrolna (11,236; 0,2303; 0,6321), przekrój z pięcioma przejściami, osobne Dₑ na rysunku (64; 73,57), model „Dane z przykładu” (⌀12, rε 1,5) | `tech-grzbiety-przekroj`, `frez-kulisty-i-z-narozem.mdx`, `modele.ts` |
| 04.06: otwarcie 10/20 mm, przekrój YZ T1 Z−7 / Z−14 / T2 z przejazdem w XZ, wymiary b i D, model „Dane z programu” ⌀20 × 6, bez obietnicy symulacji podcięcia, uwaga o szyjce i oprawce | `tech-rowek-teowy`, `frez-tarczowy-i-teowy.mdx` |
| 04.07: otwarcie 1 × 45° vs 90°, oba kąty na przekroju, czoło ostre / ścięte, a = h + dₜ/2 − c, średnice dół/środek/góra (3/4/5 i 5/6/7), nawiercanie tylko odmianami dopuszczonymi, zakładka Y5, model z ostrym wierzchołkiem | `tech-faza-przekroj`, `frez-fazowy.mdx` |

## Paczka F2a: odbiór

Pierwszy PR paczki F (praca nocna 24.12.2026, kroki rekomendowane): dwie drogi w Technologii i nowy dział Podstawy z lekcją 1.1. Dalej F2b (atlas 15 metod 1.2, rozpoznawanie zabiegów 1.3) i F2c (programy 1.3.1 i 1.3.2).

| Wymaganie | Dowód |
|---|---|
| /technologia: opis z raportu 02, wejścia „Uczę się od podstaw” i „Szukam konkretnego tematu”, link przy wyszukiwarce, ścieżka ośmiu kroków po istniejących artykułach | `src/app/technologia/page.tsx`, `src/lib/sciezka.ts`, `tests/podstawy.test.ts` |
| Dział „Podstawy obróbki skrawaniem” przed Narzędziami | `dzialy.yaml` (`order: 5`), `schema.ts`, ikona `IcoBasics` |
| 1.1: pręt ⌀32 → wałek ⌀30, aₚ = 1 mm, komunikaty przy d = D i d > D, założenie jednego przejścia i współosiowości, szlifowanie jako skrawanie ziarnami, dwa pytania | `czym-jest-obrobka-skrawaniem.mdx`, `interaktywne-podstawy.tsx` |

## Paczka F2b1: odbiór

Decyzje Łukasza (24.12.2026): F2b w dwóch PR (F2b1: atlas 1.2, F2b2: rozpoznawanie 1.3); schemat z ruchem w każdej karcie atlasu, bez symulatora; 15 metod skrawania oraz EDM i ECM jako pełne karty; lekcje Podstaw to tekst raportu i zwinięte rozwinięcie; karta Podstaw jako pas nad Narzędziami; z atlasu tylko odnośniki do istniejących kart narzędzi, bez etykiet „W planie”. Do F2b2: jeden korpus z różnymi otworami (⌀62 wytaczany, ⌀10 H7 wiercony i rozwiercany), cztery sekwencje i wiercenie na tokarce.

| Wymaganie | Dowód |
|---|---|
| 1.2: tekst otwierający, definicja, tabela technik wytwarzania, tabela czterech metod, pytanie o CNC | `metody-obrobki-ubytkowej.mdx` |
| Atlas: gałęzie jako nawigacja, polska i angielska nazwa, ruchy, narzędzie, obrabiarka, przykład, zatrzymanie, suwak przebiegu, powiększenie strefy | `tech-atlas-metod`, `interaktywne-atlas.tsx`, `src/lib/metody.ts` |
| 17 schematów z ruchem głównym i posuwowym | `schematy-metod.tsx`, `tests/podstawy.test.ts` (cały przebieg bez NaN, strefa pracy w polu rysunku) |
| „Co usuwa materiał?”: wiercenie, honowanie, EDM, ECM w powiększeniu, bez sugerowania kolejności | `tech-co-usuwa-material` |
| Sześć odnośników do kart narzędzi, żadnych martwych | test odnośników |
| 1.1 z rozwinięciem: objętość wiórów (3896 mm³), trzy fazy pracy ziarna | `czym-jest-obrobka-skrawaniem.mdx`, `tests/rachunki.test.ts` |
| Podstawy pierwsze na /technologia, z podglądem | pole `pas` w `dzialy.yaml`, `bento()`, `BasicsPreview`, `tests/obszary.test.ts` |

Rozbieżność źródeł: przy honowaniu ZUT podaje obrót przedmiotu, Zaleski i Matuszak (s. 134) obrót głowicy. Atlas pokazuje drugi układ i mówi o tym w rozwinięciu.

Zostaje: przegląd schematów przez Łukasza (zwłaszcza dłutowanie, struganie, docieranie i dogładzanie).

## Paczka F2b2: odbiór

Zakres według decyzji z 24.12.2026 (sekcja F2b1). Wymiary korpusu 130 × 40 mm, ⌀58 → ⌀62 i ⌀9,8 → ⌀10 H7 to przykład GCat.

| Wymaganie 1.3 | Dowód |
|---|---|
| Otwarcie, definicja trzech wskazówek, pytanie kontrolne | `rozpoznawanie-zabiegow.mdx` |
| Cztery sekwencje bez nazwy metody, zatrzymanie, porównanie „Przed” i „Po” z wymiarem otworu | `tech-rozpoznaj-zabieg`, `src/lib/zabiegi.ts` |
| Po odpowiedzi wyróżnione krawędzie i uzasadnienie | `tests/podstawy.test.ts` (przed odpowiedzią rysunek i opis nie nazywają zabiegu) |
| Wytaczanie i rozwiercanie na różnych otworach, bez sugerowania kolejności | korpus z dwoma otworami, zdanie w lekcji |
| Wiercenie na tokarce z animacją | `tech-wiercenie-tokarka` |
| Grupowanie według zadania | tabela „Zadanie i przykładowe metody obróbki” |

Dodane poza raportem: zawężanie siedmiu metod po trzech wskazówkach (`tech-trzy-wskazowki`) i rozwinięcie o otworze wykonanym frezem.

Dalej: F2c (programy toczenia 1.3.1 i frezowania 1.3.2).

## Paczka F2c1: odbiór

Decyzje Łukasza (24.12.2026): F2c w dwóch PR (toczenie, frezowanie); programy w lekcji i w galerii jako grupa „Podstawy obróbki”; w O3107 najpierw wiertło ⌀18; w F2c2 poprawić rysowanie gwintu po frezie do gwintów w 3D.

Przegląd 20 programów w 2D i 3D (raport sprawdził tylko parser):

| Program | Co było | Co jest |
|---|---|---|
| O3101–O3108 | bez surówki symulator brał średnicę z toru (⌀31,6–36) | komentarz `(SUROWKA: PRET FI32, WYSIEG …)` |
| O3107 | `NOZ WEWN. CCMT` rozpoznany jako nóż zewnętrzny, pełny pręt | `WYTACZAK CCMT 060204`, przedtem wiertło ⌀18 |
| O3201–O3212 | tor i ubytek zgodne z opisem | do F2c2 |
| O3210 | w 3D dwa małe gwinty w środku otworu | do poprawy w F2c2 |

| Wymaganie 1.3.1 | Dowód |
|---|---|
| Model „ten sam wałek, trzy ruchy noża”, wymiary 40 mm i ⌀30, profil jako osobny wariant | `tech-trzy-ruchy`, `src/lib/toczenie-ruchy.ts` |
| Osiem demonstracji, ten sam przykład w lekcji, galerii i symulatorze | `src/content/programy/podstawy.ts`, `tests/podstawy.test.ts` (wymiary materiału po obróbce) |
| Trzy pary do porównania i pytanie o rowek | `tech-sprawdz-toczenie` |
| Odnośniki zamiast powtórek (nóż, parametry, ścieżka Toczenie) | koniec lekcji |

Źródło raportu (m6.pk.edu.pl) zastąpione dwoma innymi: ćwiczenie „Toczenie cz. I” Politechniki Rzeszowskiej i materiał Politechniki Krakowskiej o doborze narzędzi do toczenia.

## Paczka F2c2: odbiór

| Wymaganie 1.3.2 | Dowód |
|---|---|
| Które krawędzie pracują przy stopniu i rowku | `tech-krawedzie-freza`: oś freza przesuwana w głąb płyty, `praca()` w `src/lib/frezowanie-ruchy.ts` |
| Trzy różne pytania (część freza, kierunek, kształt) | tabela w lekcji |
| O3204 i O3205: przełącznik z tą samą orientacją i skalą, łuk styku, grubość warstwy przy jednym ostrzu | `tech-kierunek-frezowania`, test zgodności z programami |
| Dwanaście demonstracji, ten sam przykład w lekcji, galerii i symulatorze | `src/content/programy/podstawy.ts`, `tests/podstawy.test.ts` (wysokość materiału po obróbce) |
| O3210 w 3D: jeden gwint ⌀20 zamiast dwóch małych w środku otworu | `src/components/simulator/gwint3d.ts`, `tests/gwint3d.test.ts` (też karta „Frez do gwintów” i program M24 × 2) |

Kod programów zgodny z raportem, doszedł tylko komentarz `(POLFABRYKAT 80X50X12)`. Parser i tor bez zmian. Źródło m6.pk.edu.pl zastąpione materiałem Politechniki Rzeszowskiej i artykułem z „Mechanika” 10/2018.
