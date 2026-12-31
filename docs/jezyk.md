# Język lekcji, kart i podpisów (audyt 2026-12-25, paczka 8)

Styl GCat leży między podręcznikiem akademickim a instruktażem doświadczonego technologa.
Nadrzędna zasada (wytyczne Łukasza, 2026-12-30): **GCat uczy języka technicznego, a nie zastępuje go potocznym.**
Prosty język, poprawna terminologia, konkretne wyjaśnienia, bez zbędnego tekstu.

Zasady ogólne kart zostają w `docs/karty-kodow.md` §3a. Tu są zasady dla lekcji i dla podpisów w całym serwisie.
Przepisujemy moduł po module, ręcznie. Moduły gotowe są na liście `GOTOWE` w `tests/jezyk-lekcji.test.ts`.

| | Przykład |
|---|---|
| Zbyt potocznie | Frez jedzie w dół razem z oprawką i może wjechać w szczękę. |
| Zbyt akademicko | Realizacja przemieszczenia zespołu narzędziowego w kierunku ujemnym osi Z może skutkować interferencją geometryczną. |
| Styl GCat | Podczas ruchu w kierunku Z− frez i oprawka zbliżają się do przedmiotu. Jeżeli wysięg jest zbyt mały, oprawka może zderzyć się ze szczęką imadła. |

## Zdanie

1. Zdanie ma czasownik i jedną myśl, zwykle do 25 słów. Krótkie zdania łączą się w akapit, nie w serię komunikatów.
2. Czynności ucznia w drugiej osobie, gdy brzmi to naturalnie: mierzysz, wpisujesz, sprawdzasz.
   Forma bezosobowa („wyróżnia się”, „stosuje się”) jest dobra w definicjach i opisach ogólnych.
3. O maszynie piszemy technicznie: stół się przesuwa, stojak pozostaje nieruchomy, nóż jest zamocowany, sterowanie stosuje wartość.
4. Bez form, które zdradzają płeć („nauczyłeś się”).
5. Bez myślnika „ — ” w miejscu czasownika i bez średnika. Tytuły z kodem: „G00: ruch szybki”.
6. Bez metafor („program prowadzi punkt”), kalk z angielskiego i powtarzania tej samej informacji innymi słowami.

## Pojęcia

1. Nowe pojęcie dostaje definicję przy pierwszym użyciu. Definicja mówi, czym rzecz jest, a dopiero potem, do czego służy.
2. Nie zakładamy znajomości kodów G i M. Pierwsze użycie kodu ma jedno zdanie wyjaśnienia.
3. Umowę kursu nazywamy umową („w kursie przyjmujemy”), a nie zasadą ogólną. Wyjątki i zależność od maszyny zostają w tekście.
4. Kierunek lewo i prawo zawsze z układem osi i miejscem, z którego patrzymy.
5. Położenie to nie przemieszczenie: „X60” to położenie, „o 40 mm w kierunku X+” to przemieszczenie.
6. Funkcji jednego sterowania nie przypisujemy innym. Nazwy: Fanuc, SINUMERIK, Haas. „Typu Fanuc” tylko tam, gdzie to prawda.
7. Lekcja wspólna dla dwóch ścieżek ma być poprawna w obu. Różnice dostają wersję zależną od ścieżki, jak `wg()` w `podstawy.ts`.

Nie stosujemy zamiennie: ruch główny i posuwowy, prędkość obrotowa i prędkość skrawania, narzędzie i oprawka, wrzeciono
i wrzeciennik, długość i wysięg narzędzia, ustalenie i mocowanie, punkt zerowy maszyny i przedmiotu, korekcja geometrii i zużycia.

## Słownik redakcyjny

To preferencje, a nie lista zamian. „Detal”, „obroty” i „poprawka” są w porządku w kontekście praktycznym.
W definicjach, nagłówkach i opisach parametrów wybieramy pełny termin.

| Unikać lub ograniczyć | Lepiej |
|---|---|
| jedzie, rusza się | przesuwa się, przemieszcza się, porusza się |
| stoi | pozostaje nieruchomy |
| siedzi w oprawce | jest zamocowany w oprawce |
| czubek wiertła | wierzchołek wiertła |
| frez kulowy | frez kulisty (decyzja z 2026-12-30: tak piszą polskie katalogi Hoffmann, Sandvik Coromant i Mitsubishi) |
| zero detalu | punkt zerowy przedmiotu |
| detal | przedmiot obrabiany, przedmiot |
| obroty | prędkość obrotowa |
| sterowanie bierze wartość | sterowanie odczytuje albo stosuje wartość |
| program prowadzi punkt | program określa położenie punktu |
| wchodzi w szczękę | zderza się ze szczęką, dochodzi do kolizji |
| bezpieczne Z | bezpieczna wysokość przejazdu |
| program na maszynę, na sterowanie | program dostosowany do obrabiarki, do układu sterowania |
| obróbka wychodzi przesunięta | powierzchnie powstają w niewłaściwym położeniu |
| linia idzie | linia przebiega |
| narzędzie łapie drgania | narzędzie wpada w drgania |
| nawiertak (o wiertle NC) | wiertło do punktowania (nawiertak NC), osobno nawiertak do nakiełków |
| cel ruchu | położenie docelowe, współrzędna docelowa |
| kasuje korekcję, kasuje cykl | wyłącza korekcję, wyłącza cykl |
| frez prawoskrętny (o kierunku obrotów) | frez prawotnący; prawoskrętna jest linia śrubowa rowka |
| chłodziwo zalewowe | chłodzenie zalewowe; chłodziwo to potoczna nazwa cieczy chłodząco-smarującej |
| frez VHM | frez z węglika (VHM to skrót z katalogów) |
| czubek narzędzia (o korekcji długości) | punkt programowany; w opisie rysunku „koniec narzędzia” |
| środek w powietrzu, odcinek w powietrzu | ruch poza materiałem |
| punkt startu łuku | punkt początkowy łuku |
| górna, dolna krawędź (w widoku z góry) | tylna, przednia krawędź |
| góra, dół w płaszczyźnie XY | kierunek Y+, Y− |
| detal wychodzi mniejszy | przedmiot jest o 10 mm mniejszy |
| pole tolerancji (przy wymiarze) | przedział tolerancji |
| klasa IT7, tolerancja normalna IT7 (o oznaczeniu) | IT7 to stopień tolerancji normalnej, a tolerancja normalna to jego wartość w µm dla danego wymiaru |
| zero maszyny jako punkt referencyjny | punkt zerowy maszyny M i punkt referencyjny R to dwa punkty; mogą, ale nie muszą się pokrywać |
| przesunięcie na obrót L, liczba zaczynów, zaczepów | skok Ph i krotność gwintu z |
| gwint jednochodowy, jednozwojny | gwint jednokrotny, wielokrotny |
| spirala, kąt spirali, promień spirali (ruch G02/G03 z osią Z) | linia śrubowa, kąt wejścia, promień toru, zwój; „spirala” raz jako nazwa warsztatowa i w komentarzach programów |
| krawędź freza (o położeniu) | obwód freza; krawędź skrawająca i ostrza, gdy mowa o skrawaniu |
| pętla zgrubna | przejście zgrubne po obwodzie |
| przebieg podprogramu | wykonanie podprogramu |
| na Fanucu, na Sinumeriku | na sterowaniu Fanuc, na sterowaniu SINUMERIK |

## Liczby i zapis

- W tekście przecinek dziesiętny i jednostka: 85,2 mm, 2000 obr/min, 150 m/min, 0,1 mm/ostrze, 80 × 50 × 20 mm, ⌀12 mm.
- W kodzie zapis wymagany przez sterowanie: `G01 Z-5.`, `85.2`. Minus typograficzny (Z−5) tylko w zdaniach.

## Ćwiczenia i pytania

1. Pytanie podaje wszystkie założenia, zwłaszcza położenie Z0, układ osi i rodzaj zamocowania.
2. Dokładnie jedna odpowiedź jest poprawna, a błędne odpowiadają typowym pomyłkom.
3. Odpowiedź nie zdradza się długością, uzasadnieniem ani innym słownictwem.
4. Wyjaśnienie pokazuje rachunek albo zasadę i mówi, czego uproszczenie nie obejmuje.
5. Kolejność czynności musi być jednoznaczna. Gdy dwie można zamienić, łączymy je w jedną.

## Bezpieczeństwo

Brak kontaktu w uproszczonym rachunku nie oznacza bezpiecznej obróbki. Wartości takie jak Z50 podajemy jako przykład z warunkiem.
Symulacja, praca blok po bloku i ograniczenie ruchów szybkich pomagają w kontroli, ale nie gwarantują pracy bez kolizji.

## Znaczenie

Liczby, wzory, programy, warunki i ostrzeżenia zostają. Gdy krótsze zdanie zgubi warunek, wygrywa dłuższe.
Nowe twierdzenie techniczne wymaga źródła w polu `sources`.

## Podpisy i zastrzeżenia na rysunkach

- Podpis mówi, co widać i na co patrzeć, w jednym lub dwóch zdaniach. Nazwy elementów takie jak w tekście.
- „Wartości przyjęte do rachunku” i „proporcje poglądowe” schodzą z podpisu do znacznika w pasku tytułu:
  pole `znak` („przykład”, „bez skali”, „uproszczony”) i `znakOpis` ze zdaniem, co jest przyjęte albo uproszczone.
- Zastrzeżenie, od którego zależy bezpieczeństwo albo wynik, zostaje w tekście.

## Producent w tekście

Nazwa producenta zostaje w zdaniu tylko wtedy, gdy zdanie jest o jego wyrobie albo sterowaniu.
Dopisek w nawiasie po zdaniu zastępuje źródło w polu `sources`.

## Co sprawdza test, a co człowiek

`tests/jezyk-lekcji.test.ts` pilnuje interpunkcji, długości zdań, form z płcią, rachunków i założeń w pytaniach.
Nie zakazuje pojedynczych poprawnych słów, bo wymuszałoby to nienaturalną polszczyznę. Dobór słów ocenia redaktor według tego dokumentu.
