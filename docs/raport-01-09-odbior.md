# Raport 01–09: odbiór (paczka G)

Wersja: `main` po PR #323, gałąź `feat/g-odbior-raportu` (24.12.2026). Zapis według sekcji 7 raportu: wynik, dowód i to, co zostaje.
Kolejność paczek i szczegółowe dowody: `docs/raport-01-09-plan.md`.

**Zasady odbioru.** Karta jest „przyjęta”, gdy jej wymaganie z rejestru ma dowód w teście albo w treści, a strona przeszła przegląd z sekcji „Strony i urządzenia”. To nie jest weryfikacja merytoryczna: wszystkie artykuły zostają szkicami (decyzja Łukasza, 24.12.2026), a stan zmienia się po przeczytaniu. Próba na prawdziwym telefonie jest po stronie Łukasza.

## Wynik

- Prób: 22, z wynikiem 22. T09 i T21 czekają jeszcze na prawdziwy telefon i czytnik ekranu.
- Pozycji w tabeli kart: 68. Otwarte: dwa katalogi, Narzędzia (04) i Obliczenia (06), które robi G2.

## Próby T01–T22

| Próba | Wynik | Dowód |
|---|---|---|
| T01 powroty G32 | X, potem Z, potem dosunięcie; skośny powrót przecina materiał i jest wykrywany | `tests/ruch-szybki-tokarka.test.ts` |
| T02 średnica | ⌀ i R w odczytach tokarki, frezarka bez zmian | `tests/odczyt-odtwarzacza.test.ts` |
| T03 stan programu | G96, G97, limit, zmiana narzędzia, cofanie i skok z jednej funkcji | ten sam test |
| T04 cykl G83 | Q5, Q10, Q34, Q36 to 8, 4, 2 i 1 wejście | `tests/cykle-wiercenia.test.ts` |
| T05 zaokrąglenia | wszystkie bloki obliczeń przeliczone z pełnym π | `tests/rachunki.test.ts` |
| T06 granice modeli | poza zakresem „—” z powodem, powrót do przykładu, przecinek w polach | `tests/rachunki.test.ts`, `tests/kalkulator-pola.test.ts` |
| T07 napęd | 191 obr/min i 70 Nm to 1,40 kW; wymagane 186 Nm i 3,72 kW | `tests/naped.test.ts` |
| T08 ISO | TNMG 220408, dobór gatunku w dziewięciu polach bez P55 | `tests/plytki-interakcje.test.ts`, `tests/dekoder-iso.test.ts`, `tests/gatunki-interakcje.test.ts` |
| T09 urządzenia | przegląd niżej; bez WebGL 41 modeli pokazuje komunikat i odsyła do rysunku albo wykresu | sekcja „Strony i urządzenia”; zostaje telefon i czytnik |
| T10 demonstracje | 20 programów: parser i walidator bez uwag, wymiary materiału po obróbce, 2D i 3D obejrzane | `tests/podstawy.test.ts`, `tests/gwint3d.test.ts` |
| T11 wejście do ćwiczenia | ostrzeżenie przed zadaniem, gotowe dane | treść 05.03, 07.L01 i 07.L02, `tests/wiory.test.ts` |
| T12 mieszanina | 200 l i 6% to 12 l i 188 l | `tests/ciecz.test.ts` |
| T13 prognoza | podpis „Ekstrapolacja” i zakres prób | `tests/zuzycie.test.ts`, `tests/trwalosc.test.ts` |
| T14 diagnostyka | 1 µm do górnej granicy, zmiana odpowiedzi usuwa wniosek | `tests/diagnostyka.test.ts` |
| T15 mocowanie | dwa sposoby zacisku, 6 stopni swobody, bez potwierdzania mocowania | `tests/uchwyt.test.ts`, `tests/bazowanie3d.test.ts` |
| T16 zbieżność i chwyt | 7 mm na 24 mm, oprawka dobierana do chwytu | `tests/mocowanie-narzedzia.test.ts`, `tests/oprawki.test.ts` |
| T17 wysięg i TIR | przykład zmieniony decyzją Łukasza: odległość 30 zamiast 42 mm, więc L 35 mm; TIR 0,010 mm bez wniosku o przyczynie | `tests/mocowanie-tokarka.test.ts`, treść 08.08 |
| T18 brak danych Vc | wiercenie Inconelu, miedzi i mosiądzu czyści pole i obroty | `tests/kalkulator-vc-status.test.ts` |
| T19 materiały ostrza | +44 °C, przekrój płytki osobno od powłoki | `tests/materialy-e5.test.ts` |
| T20 kieszeń | R6: ⌀8 łuk R2, ⌀12 punkt, ⌀16 brak toru; zmiana na R4 liczy od nowa | `tests/materialy-e5.test.ts` |
| T21 filtry i wąskie ekrany | filtr działu w adresie: cofnięcie, odświeżenie i wklejony odnośnik; szerokie wzory przewijane z klawiatury | `tests/dawne-kotwice.test.ts`, przegląd niżej |
| T22 dawne odnośniki | 67 dawnych kotwic w 30 artykułach prowadzi do właściwej sekcji, także po odświeżeniu | `src/lib/dawne-kotwice.ts`, `tests/dawne-kotwice.test.ts` |

## Strony i urządzenia

Chromium, wersja produkcyjna. 108 stron: strona główna, Technologia i Pomiar (działy i 86 artykułów), galeria programów, symulator i kalkulatory. Każda w pięciu układach: 320 px ciemny i 360 px jasny bez WebGL, 390 px ciemny, 1366 px jasny, 683 px ciemny (odpowiada 1366 px przy powiększeniu 200%).

| Co sprawdzono | Przed G1 | Po G1 |
|---|---|---|
| axe | 34 wyniki: wzory szersze niż ekran bez dostępu z klawiatury (do 360 px) | 0 |
| przewijanie strony w bok | 1 strona: Wejście w materiał, 320 px | 0 |
| napisy poza polem rysunku | 3 rysunki: temperatura HH, rowek teowy, wałek w pryzmie | 0 |
| błędy w konsoli, odpowiedzi inne niż 200 | 0 | 0 |
| przejście do sekcji na telefonie | gwintownik i wytaczadło: nagłówek ok. 290 px za nisko | gwintownik 0 px, wytaczadło ok. 45 px |
| dawne kotwice | 67 prowadziło na górę strony | 0 |
| filtr działu po cofnięciu | tracony | zostaje |

Nie sprawdzono: prawdziwego telefonu, Safari i Firefoksa, czytnika ekranu, druku.

## Karty

| Karta | Artykuł | PR | Wynik | Co zostaje |
|---|---|---|---|---|
| 01 | / | #304 | przyjęta, z uwagą | SG-13–18: propozycje na później, bez decyzji |
| 02 | /technologia | #318 | przyjęta, z uwagą | znaczenie stanu „szkic” opisane tylko w dymku (G2) |
| 03 · 1.1 | `podstawy/czym-jest-obrobka-skrawaniem` | #318, #320 | przyjęta | – |
| 03 · 1.2 | `podstawy/metody-obrobki-ubytkowej` | #320 | przyjęta, z uwagą | kinematyka dłutowania, strugania, docierania i dogładzania do przejrzenia przez Łukasza |
| 03 · 1.3 | `podstawy/rozpoznawanie-zabiegow` | #321 | przyjęta, z uwagą | tabela metod według zadania i „Trzy wskazówki” do przejrzenia przez Łukasza |
| 03 · 1.3.1 | `podstawy/toczenie` | #322 | przyjęta, z uwagą | programów nie sprawdzono na obrabiarce |
| 03 · 1.3.2 | `podstawy/frezowanie` | #323 | przyjęta, z uwagą | programów nie sprawdzono na obrabiarce; źródła PRz i „Mechanik” znane z fragmentów wyszukiwarki |
| 04 | /technologia/narzedzia | G2 | otwarta | **otwarta:** pięć sekcji katalogu, oznaczenie „Model 3D”, uwagi N01–N06 |
| 04.01 | `narzedzia/geometria-ostrza` | #317 | przyjęta | – |
| 04.02 | `narzedzia/rodzaje-frezow` | #317 | przyjęta | – |
| 04.03 | `narzedzia/frez-trzpieniowy-walcowy` | #317 | przyjęta | – |
| 04.04 | `narzedzia/frez-kulisty-i-z-narozem` | #286, #317 | przyjęta | – |
| 04.05 | `narzedzia/glowica-frezowa` | #288, #289 | przyjęta, z uwagą | próba na obrabiarce |
| 04.06 | `narzedzia/frez-tarczowy-i-teowy` | #317, G1 | przyjęta | – |
| 04.07 | `narzedzia/frez-fazowy` | #317 | przyjęta | – |
| 04.08 | `narzedzia/wiertlo-krete` | #285, #307 | przyjęta | – |
| 04.09 | `narzedzia/wiertlo-z-plytkami` | #307 | przyjęta | – |
| 04.10 | `narzedzia/nawiertak` | #307 | przyjęta | – |
| 04.11 | `narzedzia/gwintownik` | #285, #308, G1 | przyjęta | – |
| 04.12 | `narzedzia/frez-do-gwintow` | #308, #323 | przyjęta | – |
| 04.13 | `narzedzia/rozwiertak` | #309 | przyjęta | – |
| 04.14 | `narzedzia/wytaczadlo` | #285, #309, G1 | przyjęta, z uwagą | G76 tylko do odczytu: symulator nie pokazuje uruchomienia głowicy |
| 04.15 | `narzedzia/noz-tokarski-zewnetrzny` | #282, #310 | przyjęta | – |
| 04.16 | `narzedzia/noz-tokarski-wewnetrzny` | #282, #310 | przyjęta | – |
| 04.17 | `narzedzia/przecinak` | #282, #311 | przyjęta | – |
| 04.18 | `narzedzia/noz-do-gwintow` | #281, #311 | przyjęta, z uwagą | liczba przejść i wybieg zależą od sterowania i obrabiarki |
| 05 | /technologia/plytki-iso | #291 | przyjęta | – |
| 05.01 | `plytki-iso/oznaczenie-plytek-tokarskich` | #290 | przyjęta | – |
| 05.02 | `plytki-iso/ksztalt-i-promien-naroza` | #286, #290 | przyjęta | – |
| 05.03 | `plytki-iso/lamacze-wiora` | #281, #291 | przyjęta, z uwagą | geometria wiper ‑WL bez potwierdzenia, nie wpisana |
| 05.04 | `plytki-iso/grupy-materialowe-iso-513` | #291 | przyjęta | – |
| 05.05 | `plytki-iso/gatunki-i-powloki` | #291 | przyjęta | – |
| 05.06 | `plytki-iso/oznaczenie-oprawek-iso-5608` | #290 | przyjęta | – |
| 06 | /technologia/obliczenia | G2 | otwarta | **otwarta:** ścieżki „Toczę” i „Frezuję”, przykład frezowania, opisy i miniatury kart |
| 06.01 | `obliczenia/predkosc-skrawania` | #286 | przyjęta | – |
| 06.02 | `obliczenia/posuw` | #286 | przyjęta | – |
| 06.03 | `obliczenia/grubosc-wiora` | #286 | przyjęta | – |
| 06.04 | `obliczenia/czas-maszynowy` | #287 | przyjęta | – |
| 06.05 | `obliczenia/wydajnosc-skrawania` | #287 | przyjęta | – |
| 06.06 | `obliczenia/moc-i-moment` | #287 | przyjęta | – |
| 06.07 | `obliczenia/dobor-parametrow-wiercenia` | #285, #288 | przyjęta | – |
| 06.08 | `obliczenia/dobor-parametrow-toczenia` | #288, #289 | przyjęta, z uwagą | próba na obrabiarce |
| 07 | /technologia/proces | #306 | przyjęta | – |
| 07.L01 | `proces/powstawanie-wiora` | #281, #292 | przyjęta | – |
| 07.L02 | `proces/wior` | #292, #293 | przyjęta, z uwagą | zdjęcia próbek ze skalą i warunkami |
| 07.L03 | `proces/sily-skrawania` | #294, #295 | przyjęta, z uwagą | import pomiarów (H) |
| 07.L04 | `proces/cieplo-i-temperatura` | #296 | przyjęta | – |
| 07.L05 | `proces/tarcie-i-narost` | #296, #297 | przyjęta, z uwagą | zdjęcia do atlasu |
| 07.L06A | `proces/chlodzenie` | #300 | przyjęta | – |
| 07.L06B | `proces/kontrola-cieczy` | #300 | przyjęta, z uwagą | koszty i karta kontroli z eksportem (E2d) |
| 07.L07 | `proces/zuzycie-ostrza` | #302 | przyjęta, z uwagą | zdjęcia do atlasu; strona 14 ISO 3685 znana tylko z raportu |
| 07.L08 | `proces/trwalosc-ostrza` | #303 | przyjęta | – |
| 07.L09 | `proces/drgania` | #305 | przyjęta | – |
| 07.L10 | `proces/diagnostyka` | #306 | przyjęta | – |
| 08 | /technologia/mocowanie | #312 | przyjęta | – |
| 08.01 | `mocowanie/ustalanie-mocowanie-i-podparcie` | #312 | przyjęta | – |
| 08.02 | `mocowanie/bazowanie-i-mocowanie-przedmiotu` | #281, #312 | przyjęta | – |
| 08.03 | `mocowanie/imadlo-maszynowe` | #281, #312 | przyjęta, z uwagą | tabela Kurt 3400V: moment na rękojeści a na śrubie stołu |
| 08.04 | `mocowanie/uchwyty-tokarskie-i-kiel` | #281, #313 | przyjęta | – |
| 08.05 | `mocowanie/zlacza-wrzeciona` | #314 | przyjęta | – |
| 08.06 | `mocowanie/oprawki-narzedziowe` | #315 | przyjęta | – |
| 08.07 | `mocowanie/mocowanie-noza-i-wytaczaka` | #313 | przyjęta | – |
| 08.08 | `mocowanie/bicie-i-wysieg` | #314 | przyjęta | – |
| 09 | /technologia/materialy | #316 | przyjęta | – |
| 09.01 | `materialy/materialy-obrabiane` | #316 | przyjęta, z uwagą | środek zakresu Vc w kalkulatorze przy toczeniu i frezowaniu do oceny |
| 09.02 | `materialy/skrawalnosc` | #281, #316 | przyjęta, z uwagą | granice 48 HRC (Sandvik Coromant) i 45 HRC (ISCAR) |
| 09.03 | `materialy/materialy-narzedziowe` | #316, G1 | przyjęta | – |
| 09.04 | `materialy/od-rysunku-do-doboru-ostrza` | #316 | przyjęta, z uwagą | zalecenie 1,5 × R: zdanie źródła ucięte w wyszukiwarce |

## Rozbieżności otwarte

1. **Katalog Narzędzia (04):** pięć sekcji, oznaczenie „Model 3D”, uwagi N01–N06. Paczka G2.
2. **Katalog Obliczenia (06):** ścieżki „Toczę” i „Frezuję”, przykład frezowania z limitem 2000 obr/min, opisy i miniatury. Paczka G2.
3. **Do sprawdzenia przez Łukasza:** pozycje „przyjęta, z uwagą” z tabeli kart.
4. **Prawdziwy telefon i czytnik ekranu:** lista niżej.
5. **Zdjęcia** wiórów, narostu i zużycia ze skalą i warunkami obróbki.
6. **Poza odbiorem:** E2d (koszty i karta kontroli cieczy), SG-13–18, paczka H.

## Próba na telefonie (Łukasz)

| Nr | Strona | Co zrobić |
|---|---|---|
| 1 | `/technologia/narzedzia` | wybierz Toczenie, otwórz artykuł, cofnij: filtr i miejsce na liście mają zostać |
| 2 | `/technologia/narzedzia/wytaczadlo` | obróć model palcem, potem przewiń stronę obok modelu |
| 3 | `/technologia/podstawy/frezowanie` | przesuń oś freza suwakiem, przełącz współbieżne i przeciwbieżne |
| 4 | `/symulator?program=frezowanie-gwintu` | włącz 3D, uruchom i cofnij suwakiem |
| 5 | `/technologia/podstawy/metody-obrobki-ubytkowej` | przejdź po metodach w atlasie, zatrzymaj ruch |
| 6 | `/technologia/mocowanie/bazowanie-i-mocowanie-przedmiotu` | przeciągnij oparcie B2 |
| 7 | `/technologia/proces/diagnostyka` | przejdź jeden objaw, użyj „Nie wiem” i „Wstecz” |
| 8 | `/kalkulator` | wpisz wartość z przecinkiem, zmień operację na wiercenie |
| 9 | `/technologia/narzedzia/gwintownik#parametry-startowe` | strona ma się otworzyć na „Dane przykładu” |
| 10 | dowolny artykuł | powiększ tekst w ustawieniach telefonu i sprawdź, czy nic nie wychodzi poza ekran |
