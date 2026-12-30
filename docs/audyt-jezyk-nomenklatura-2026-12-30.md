# GCat — audyt języka, nomenklatury branżowej i spójności technicznej

**Data:** 2026-12-30  
**Repozytorium:** mtkittles/GCat  
**Wersja odniesienia:** main, commit cd98664f6ba7c077eda62eedaf392935d42cdd1a (PR #354)  
**Przeznaczenie:** raport redakcyjno-techniczny oraz instrukcja wdrożeniowa dla Claude. Nie zmieniono kodu aplikacji.

## 1. Zakres i uczciwa ocena pokrycia

Audyt obejmuje wszystkie główne działy serwisu. Przeprowadzono inwentaryzację drzewa repozytorium, odczyt wybranych fragmentów źródeł i porównanie terminologii między działami. Nie jest to certyfikacja wszystkich programów CNC ani pełna korekta każdego zdania w serwisie.

| Obszar | Zakres inwentaryzacji | Zakres analizy treści |
|---|---|---|
| Nauka | P.1–P.3, F0–F8, T0–T9 | Fragmenty wszystkich 3 lekcji wspólnych, 30 frezarskich, 23 tokarskich; nie wszystkie quizy i programy |
| Kody G/M | 55 kart MDX | Fragmenty wszystkich kart, w tym funkcje wieloosiowe |
| Technologia i pomiar | 92 artykuły MDX w 13 działach | Przegląd reprezentatywnych fragmentów artykułów we wszystkich działach |
| Słownik | 92 pliki YAML | Szczegółowa próba definicji, nie wszystkie hasła |
| Pozostałe | Programy, zadania, symulator, kalkulatory, Labs, fiszki, wyszukiwarka, rysownik, konto, strona główna, bibliografia, dokumenty prawne | Wybrane pliki źródłowe i komunikaty; nie wszystkie stany UI |

Nie uruchomiono builda, testów ani aplikacji w przeglądarce. Nie sprawdzono fizycznej pracy obrabiarek, wszystkich rysunków, renderowania mobilnego, każdego linku źródłowego ani pełnych tekstów norm. Wnioski oznaczone **W** wymagają dodatkowej weryfikacji; oznaczenie **K** to konkretna uwaga do odczytanego zapisu. Brak uwagi do pliku nie oznacza zatwierdzenia. Rozmiar projektu nie pozwala uczciwie nazwać przeglądu wyczerpującą korektą wszystkich tekstów.

### Priorytety

- **P0:** błąd lub niejednoznaczność mogąca prowadzić do niewłaściwego programu, błędnej oceny zgodności lub niebezpiecznego wniosku.
- **P1:** terminologia, definicje, spójność dydaktyczna i interpretacja danych.
- **P2:** styl, ergonomia tekstu, formatowanie, SEO.
- **W:** przed zmianą kodu lub wartości sprawdzić źródło konkretnego producenta, modelu sterowania lub wydania normy.

## 2. Najważniejsze wnioski

1. Aktualny moduł P i frezowanie są językowo znacznie lepsze niż wersja z wcześniejszego audytu. Nie należy ponownie przepisywać poprawionych fragmentów bez powodu.
2. Kurs tokarski nadal wymaga całościowej redakcji. Liczne zapisy typu „nóż jedzie”, „korekcja wchodzi”, „surówka”, „czubek”, „bierze 3 mm”, „na Fanucu” odstają od przyjętych zasad.
3. Największe ryzyko nie tkwi w potoczności, ale w przenoszeniu znaczenia kodów i zachowania korekcji między różnymi sterowaniami oraz w przedstawianiu założeń modelu jako praw ogólnych.
4. Słownik jest źródłem definicji także dla fiszek i podpowiedzi. Ma najwyższy priorytet po poprawkach bezpieczeństwa.
5. W metrologii trzeba oddzielać pojęcia: tolerancja, odchyłka, błąd pomiaru, niepewność, rozdzielczość i decyzja o zgodności.
6. Zdecydowanie zachować bogate przykłady, interaktywne modele, lokalizatory źródeł, linkowanie oraz istniejący system progresji.

## 3. Nadrzędny standard terminologiczny

Obowiązuje aktualny docs/jezyk.md. Poniższe uzupełnienia nie są listą automatycznych zamian. Wersja z 30 grudnia przyjmuje **frez kulisty**; nie przywracać mechanicznie wcześniejszej propozycji „frez kulowy”. Obie nazwy występują w branży, preferencja GCat ma być konsekwentna.

| Pojęcie | Forma preferowana / rozróżnienie |
|---|---|
| detal, część | przedmiot obrabiany, przedmiot; część gotowa; „detal” dopuszczalny w kontekście praktycznym |
| surówka | półfabrykat, pręt wyjściowy, materiał wyjściowy; nie mylić z surówką hutniczą |
| zero detalu | punkt zerowy przedmiotu W; zachować synonimy w wyszukiwaniu |
| zero maszyny | punkt zerowy maszyny M; nie utożsamiać z punktem referencyjnym R |
| dojazd, najazd, odjazd | poprawne terminy praktyczne; rozróżniać dojazd do pozycji, najazd na kontur i wycofanie |
| jedzie / stoi | przemieszcza się, przesuwa się / pozostaje nieruchomy |
| wjazd, zejście w materiał | zagłębianie, wejście w materiał, posuw wgłębny zależnie od kontekstu |
| czubek | wierzchołek wiertła, punkt programowany, teoretyczny wierzchołek ostrza |
| obroty | prędkość obrotowa n; w opisach czynności dopuszczalne obroty |
| posuw | odróżniać prędkość posuwu vf, posuw na obrót fn, posuw na ostrze fz |
| posuw na ząb | poprawny synonim w praktyce; preferować posuw na ostrze w kursie |
| grubość wióra | w modelach fz/h: grubość warstwy skrawanej (wióra nieodkształconego); osobno grubość rzeczywistego wióra |
| głębokość skrawania ap | nie utożsamiać automatycznie z całkowitą głębokością otworu lub kieszeni |
| kąt przystawienia | κr; odróżniać od kąta uzupełniającego stosowanego przez niektóre katalogi |
| płytka | płytka skrawająca wymienna, a w innym kontekście płytka jako przedmiot; nie mieszać |
| wytaczak / wytaczadło | nóż do toczenia wewnętrznego / zespół narzędziowy do wytaczania, np. z głowicą nastawną |
| frez palcowy / trzpieniowy | dopuszczalne nazwy praktyczne; „walcowo-czołowy” opisuje część roboczą, „trzpieniowy” sposób mocowania |
| nawiertak | rozróżniać wiertło do punktowania (nawiertak NC) i nawiertak do nakiełków |
| płaszczyzna odniesienia | odniesienie długości narzędzia zgodne z systemem mocowania, nie zawsze fizyczne czoło wrzeciona |
| uchwyt / oprawka / gniazdo | uchwyt przedmiotowy, oprawka narzędziowa, gniazdo magazynu; doprecyzować funkcję |
| ustalanie / mocowanie / podparcie | położenie / utrzymanie położenia / przenoszenie obciążeń; funkcje mogą współistnieć |
| kompensacja / korekcja | preferować korekcja długości/promienia/zużycia; synonim kompensacja w aliasach |
| chłodziwo zalewowe | chłodzenie zalewowe, ciecz chłodząco-smarująca (CCS); „chłodziwo” dopuszczalne praktycznie |
| stop / start | zatrzymanie / rozpoczęcie, przyciski CYCLE START, FEED HOLD zachować zgodnie z interfejsem |
| skok gwintu P | odróżnić od posuwu śrubowego (skoku linii śrubowej) L = zP przy gwincie wielochodowym; ustalić symbole |
| pole tolerancji | przy tolerancjach geometrycznych poprawne; dla tolerancji wymiaru według przyjętej terminologii ISO 286: przedział tolerancji |
| klasa tolerancji | IT7 to klasa tolerancji normalnej, H7 to oznaczenie tolerancji; 6H to klasa tolerancji gwintu |
| bicie | nie utożsamiać z mimośrodem; rozstęp wskazań zależy również od kształtu i ustawienia |
| dokładność / rozdzielczość | nie używać zamiennie, nie nazywać wartości działki „dokładnością” |
| helisa / spirala | linia śrubowa przy interpolacji z ruchem osiowym; spirala jako alias warsztatowy, nie definicja geometryczna |

Nazwy sterowań: Fanuc, SINUMERIK, Haas. Zachować nazwy producentów, gdy wynikają z konkretnej dokumentacji. W tekście liczby z przecinkiem, odstęp przed jednostką, konsekwentny zapis obr/min, mm/obr, mm/ostrze, µm, °C; w wykonywalnym kodzie kropka dziesiętna i ASCII minus zgodnie z dialektem. Nie zmieniać adresów, kluczy, slugów ani kodu przez globalne zastępowanie.

## 4. Nauka — konkretne uwagi

Ścieżki poniżej dotyczą src/content/nauka/. Identyfikatory są stabilnymi lokalizatorami; fragmenty wyszukiwać w wersji aktualnej, nie stosować ślepego patcha.

### 4.1. Moduł P — podstawy (podstawy.ts)

- **P-01 [P1/K]** P.2: obecnie kurs rozróżnia długość i wysięg, wrzeciono i oprawkę. Zachować. Ujednolicić nazwę N: płaszczyzna odniesienia długości zespołu narzędziowego; w uproszczonym modelu przyjęto ją na czole wrzeciona. Nie wracać do definicji uniwersalnej.
- **P-02 [P1/K]** P.3: poprawione pytania o Z0, mocowanie i Z50 zachować. Dla zapisu „wpisz go do rejestru” doprecyzować, że wpisuje się wartości przesunięcia, nie punkt jako taki.
- **P-03 [P1/W]** Zweryfikować quiz o kolejności przygotowania dla obu ścieżek; dopuszczalne różne kolejności niezależnych czynności. Rysunki i quizy muszą używać tego samego N, W i Z0.

### 4.2. Frezowanie — F0–F1

| ID | Lokalizator | Uwaga i proponowana korekta |
|---|---|---|
| F01 P1/K | f0-1.ts: „Odległość jest zawsze dodatnia” | Odległość jest nieujemna, w tym zero. Jeśli W jest w narożniku, współrzędne punktów płyty X/Y są nieujemne, nie wszystkie dodatnie. |
| F02 P0/K | f0-2.ts: G28 „nie zależą od punktu W” | Cel referencyjny jest niezależny od W, lecz punkt pośredni G28 w G90 zależy od aktywnego układu. Powiązać z kartą g28. |
| F03 P1/K | f0-3.ts: rejestry G54–G59 | „W modelu kursu rejestr zawiera przesunięcie układu przedmiotu względem maszynowego”. Nie opisywać pełnych transformacji jako pojedynczego punktu W. Uwzględnić korekcję czujnika i kierunek pomiaru. |
| F04 P1/K | f1-1.ts: zapis kropki | Już podano zależność od parametru. Zachować warunek w quizach; zasada kropki dotyczy odpowiednich adresów wymiarowych, nie wszystkich słów. |
| F05 P1/W | f1-2.ts: stan modalny | Odróżnić zachowanie po bloku, po RESET, po M30 i po włączeniu. Nie twierdzić, że stan zawsze przechodzi między programami. |
| F06 P1/K | f1-3.ts: „każda wartość jest przyrostem” | W G91 przyrostowo interpretowane są odpowiednie adresy położenia osi; nie F, S, H, D i wszystkie parametry cykli. |
| F07 P1/K | f1-4.ts: cale/mm | Doprecyzować tryb posuwu G94 w przykładzie. „Wymiar wynosi 1/25,4 wartości zamierzonej” zamiast wieloznacznego „25,4 razy mniejszy”. |
| F08 P0/W | f1-5.ts: blok startowy | Zestaw poleceń definiuje stan kursu, nie gwarantuje bezpieczeństwa. Zweryfikować G49, ruch i układ współrzędnych na konkretnym profilu. |

### 4.3. Frezowanie — F2–F8

| ID | Lokalizator | Uwaga i proponowana korekta |
|---|---|---|
| F09 P0/W | f2-1.ts: M06, Z, H | Opis dotyczy frezarki i konkretnej konfiguracji zmieniacza. Nie sugerować, że M06 zawsze zatrzymuje wrzeciono, nie zmienia korekcji lub że G28 jest uniwersalną pozycją wymiany. Haas NGC ma automatyczną aktualizację korekcji w określonych wersjach (źródło A). |
| F10 P1/K | f2-2.ts: „więcej obrotów” | „Większa prędkość obrotowa”. Prędkość skrawania odnosić do rozpatrywanej średnicy, szczególnie narzędzi profilowych i wierteł. |
| F11 P1/K | f2-3.ts: definicja F, fz i h | F nie zawsze oznacza prędkość w mm/min. fz = vf/(n·zc); rozróżnić grubość warstwy skrawanej i wióra odkształconego. h = fz tylko w odpowiedniej geometrii (m.in. κr = 90° i odpowiedni kąt położenia ostrza). |
| F12 P1/K | f2-4.ts: chłodziwo | „M09 wyłącza podawanie cieczy”; „pęknięcia cieplne” nie tylko drobne rysy. Zachować zależność od materiału i narzędzia. |
| F13 P0/K | f3-1.ts: tor G00 | Zachować opis wariantów ruchu, dodać, że rozdzielenie osi ułatwia kontrolę, ale wymaga sprawdzenia obu odcinków oraz całego zespołu. Korektor 25% tylko przykład, nie procedura uniwersalna. |
| F14 P1/K | f3-2.ts: „krawędź freza” | W przekroju „obrys narzędzia”; przy skrawaniu „krawędź skrawająca”. Rozróżnić kontur gotowy i tor osi freza. |
| F15 P1/K | f3-3.ts: łuki R | „Punkt początkowy” konsekwentnie. Reguła R dodatnie/ujemne dla wskazanego dialektu; przypadki graniczne półokręgu i tolerancję promienia opisać zgodnie z dokumentacją. |
| F16 P1/K | f3-4.ts: I/J | „Przyrost współrzędnej środka względem punktu początkowego”, nie „odległość ujemna”. Pełny okrąg i zapis bez X/Y są zależne od dialektu. |
| F17 P1/K | f3-5.ts: G04 | „Wstrzymuje wykonanie kolejnego bloku na zadany czas”; wrzeciono i chłodzenie pozostają w uprzednio zadanym stanie. Czas na trzy obroty to założenie, nie zalecenie dla każdej operacji. |
| F18 P0/K+W | f4-1.ts: G43, G49, metoda pomiaru | Ujednolicić N z P.2. „Brak G43 po wymianie” i „G49 obniża wrzeciono o całą długość” wymagają jawnego założenia stanu modalnego i następnego ruchu Z. Haas NGC zachowuje/aktualizuje offset inaczej (A). Nie przepisywać wartości H z jednej metody pomiaru do drugiej. |
| F19 P1/K | f4-2.ts: „ten sam program” | Frez innej średnicy tylko gdy pozwalają na to promienie wewnętrzne, najazdy, przestrzeń, parametry i geometria. G41/G42 oznaczają strony, nie uniwersalny rodzaj frezowania bez warunku orientacji i strony materiału. |
| F20 P1/K | f4-3.ts: łuk styczny | Zalecenie odległości od naroża większej niż promień łuku nie jest pełnym warunkiem bezkolizyjności. Uwzględnić obrys freza, korekcję i naddatek. |
| F21 P1/K | f5-1.ts: „Wiercenie ... zawsze” | „W podstawowym cyklu wiercenia przyjmujemy ...”; ruchy powtarzalne, liczba bloków przykładowa. G98/G99 i stan początkowy wyraźnie określić. Wiertło do punktowania ogranicza ryzyko zejścia z osi, nie gwarantuje położenia. |
| F22 P1/K+W | f5-2.ts: Q, płaszczyzna R | Sekwencja od R i jednostka Q dla konkretnego cyklu/modelu; nie przenosić na G74 tokarski. Oddzielić wycofanie w celu łamania i usuwania wiórów. |
| F23 P0/W | f5-3.ts: G84, M29 | Synchronizacja, zachowanie korektorów, oprawka kompensacyjna i kod M zależne od trybu oraz maszyny. Podać gwint jednokrotny. G84 nie gwarantuje prawidłowej głębokości pełnego gwintu bez uwzględnienia nakroju i miejsca wybiegu. |
| F24 P0/K | f5-4.ts: G98/G99 | Dobrze rozróżniono poziomy i oprawkę. Sprawdzić warunek wysokości początkowej względem przeszkód dla całej trajektorii i nie utrwalać automatycznego wyboru G99. |
| F25 P1/K+W | f6-1.ts: głowica, ae | „Głowica o średnicy większej o 20–50%” to zalecenie dla konkretnej strategii, nie uniwersalna reguła; „oś głowicy” i „tor osi”. |
| F26 P0/W | f6-2.ts: rampa | Rampa 1 mm na 14 mm poziomo ≈ 4,09°; przykład przekracza przytoczony zakres 1–3°. Ostrzeżenie już istnieje. Nie zmieniać po cichu programu; oznaczyć go jednoznacznie jako dydaktyczny lub dobrać zweryfikowane narzędzie i przeliczyć. |
| F27 P1/K | f6-3.ts: spirala | Nazywać „wejściem po linii śrubowej (helisie)”; promień toru i promień narzędzia osobno. Warunek braku rdzenia dotyczy wejścia w pełny materiał i odpowiedniej geometrii narzędzia, nie każdego ruchu śrubowego. |
| F28 P1/K | f7-1.ts: podprogram | „Jedno wykonanie podprogramu”, „zwój linii śrubowej”. Przywrócenie G90 jest prawidłowe, gdy program główny oczekuje tego trybu; nie uniwersalna reguła dla każdego podprogramu. |
| F29 P1/W | f7-2.ts: SINUMERIK PROC | Rozdzielić warianty MPF/SPF, procedury parametryczne i reguły wyszukiwania zależne od wersji. Nie deklarować zgodności przykładu z symulatorem bez testu. |
| F30 P1/K | f8-1.ts: punkt zerowy / najazd | Doprecyzować kierunek wymiarów i zakres dopuszczalnej korekcji. Promień najazdu większy od promienia freza to warunek konkretnej geometrii, nie każdego łuku. |

### 4.4. Toczenie — redakcja całej ścieżki

W pierwszej kolejności poprawić wszystkie akapity T0–T9, nie tylko tabelę. Zachować zapis średnicowy, wszystkie przykłady i objaśnienia różnic systemu A/B/C.

| ID | Lokalizator | Konkretna uwaga |
|---|---|---|
| T01 P0/K | t0-1.ts: „ruch dodatni oddala nóż od detalu — zasada ISO 841” | Nie jest ogólną gwarancją dla każdego narzędzia i położenia. Zdefiniować kierunki dla typowej tokarki i przyjętej konfiguracji. Przykład X0/Z0 jest konwencją kursu. |
| T02 P1/K | t0-2.ts: „faza zabiera”, „detal do wyrzucenia”, „ogromne ap” | „Faza ma odsunięcie ...”; „może powstać brak wymiarowy i przeciążenie ostrza”. Nie mylić różnicy średnic i głębokości promieniowej. |
| T03 P0/K | t0-3.ts: „zero maszyny M”, „liczona od punktu referencyjnego” | Rozdzielić M i R. „Średnicę noża do X0 mierzy się” zastąpić opisem wyznaczenia korekcji geometrycznej X przez próbne toczenie i pomiar średnicy. |
| T04 P1/K | t1-1.ts: „Na Fanucu”, „komentarz stoi” | „W sterowaniu Fanuc komentarz zapisuje się...”; dla SINUMERIK wskazać język natywny. Zachować założenia interpretacji liczb bez kropki. |
| T05 P0/K | t1-2.ts: „G90 ... na frezarce ... jedzie po prostej” | G90 nie wybiera interpolacji liniowej. Taki blok jest interpretowany według aktywnej funkcji ruchu; porównać jawny G01 G90 z cyklem G90 systemu A. |
| T06 P0/K | t1-3.ts: odjazd X potem Z; wewnętrzny odwrotnie | Nie podawać jako reguły ogólnej. Wycofanie z otworu może najpierw wymagać odsunięcia ostrza od ścianki w stronę osi, następnie wycofania osiowego. Sprawdzić pełny obrys wytaczaka, stopnie, dno, uchwyt. Wiertło i wytaczak to różne przypadki. |
| T07 P0/W | t2-1.ts: T0101, głowica „od razu”, korekcja X | Format i działanie zależą od sterowania/PLC, sposób zapisu zużycia X od ustawień. „Głowica indeksuje się do wybranej pozycji”; nie obiecywać braku przesunięcia przed ruchem. |
| T08 P1/K | t2-2.ts: ostrze „jedzie dwa razy szybciej”, G96 | „Prędkość skrawania na ⌀40 jest dwukrotnie większa niż na ⌀20”. CSS ma granice prędkości i dynamiki; nie gwarantuje równej powierzchni. Zachować limit zależny od uchwytu i przedmiotu. |
| T09 P1/K | t2-3.ts: „grubość wióra zostaje stała” | Stały fn nie gwarantuje stałej grubości warstwy dla zmiennej geometrii. „Teoretyczna wysokość nierówności” odróżnić od zmierzonego Rt. Zachować warunek kierunku ostrza 3 dla X = −2rε; to wartość X w zapisie średnicowym. |
| T10 P0/K | t3-1.ts: X44 Z2 jako „bezpieczne miejsce”, „surówka” | Położenie początkowe przykładu, którego bezpieczeństwo zależy od mocowania i narzędzi. „Półfabrykat”; korektor 25% nie gwarantuje braku kolizji. |
| T11 P1/K | t3-2.ts: „Pręt ⌀40 trzeba zdjąć warstwami” | „Naddatek pręta ⌀40 usuwa się w kilku przejściach”; „na stronę” wyjaśnić jako promieniowo. Nie pisać, że wykańczanie po nominalnym konturze bez korekcji gwarantuje geometrię faz. |
| T12 P1/K | t3-3.ts: „R jest zawsze promieniem, a X średnicą” | Tylko przy przyjętym sposobie programowania średnicowego; odróżnić R od I/K, szczególnie jednostkę I w wybranym dialekcie. Zdanie o 2R dotyczy konkretnego ćwierćokręgu, nie każdego łuku. |
| T13 P1/K | t4-1.ts: punkt P „jedzie”, kształt „wychodzi przesunięty” | „Współrzędne opisują położenie teoretycznego wierzchołka P”; „powstaje odchyłka kształtu”. Punkt kontaktu nie jest punktem P. |
| T14 P1/K+W | t4-2.ts: kierunek ostrza T | „Kod orientacji teoretycznego wierzchołka ostrza” dla przyjętej tablicy sterowania. Nie mieszać z kierunkiem pracy oprawki ISO 5608. |
| T15 P0/W | t5-1.ts: G71/G70 | Określić dwublokowy wariant, typ I/II, naddatki U/W, wartości promieniowe/średnicowe, zachowanie F/S/T i korekcji. „Cykl oblicza przejścia”, nie „sam robi”. |
| T16 P1/K | t5-2.ts: G72, „materiał długi i płytki” | „Naddatek rozłożony wzdłuż osi / promieniowo”; przykład liczby przejść podać z założeniami punktu początkowego i głębokości. |
| T17 P0/W | t5-3.ts: CYCLE95/952 i FALX | Utrzymać rozróżnienie ISO/native. Wymaga dokumentacji dokładnej wersji, nie traktować cyklu jako prostego zamiennika. |
| T18 P1/K | t6-1.ts: rowki | „Krawędź odniesienia narzędzia”, „rowek wybiegowy”, „wgłębienie promieniowe”. „Wycofanie R łamie wiór” zmienić na „ma ułatwić łamanie wióra”. |
| T19 P1/K | t6-2.ts: „wiertło stoi”, „czubek” | „Wiertło jest nieruchome obrotowo; ruch posuwowy w Z”, „wierzchołek wiertła”. Dla 118° długość stożka ≈ D/(2 tan 59°). Zastrzec profil G74. |
| T20 P0/K | t7-1.ts: „posuw ... równa się skokowi”, „gwintu nie da się ... jednym” | Dotyczy skrawania nożem, typowo wieloprzejściowego, gwintu jednokrotnego. Zamiast uniwersalnego malejącego dosuwu opisać wariant cyklu. Rozbieg wynika z dynamiki osi, skoku i n; nie gwarantować błędnego pierwszego zwoju dla Z1 bez danych maszyny. |
| T21 P0/K | t7-2.ts: „G32/G33”, „skok F” | W Fanuc A G32 z F, w natywnym SINUMERIK G33 wzdłuż Z z K (źródło B). Nie przenosić adresu F. Zdefiniować L = zP dla wielochodowego. |
| T22 P1/K+W | t8-1.ts: „L razy”, „przebieg” | Ujednolicić wariant M98 P/L z kartą m98-m99. „Wykonanie podprogramu”; kontrola końcowego położenia i stanu modalnego. |
| T23 P0/K | t9-1.ts: „przejechać za oś o 2·rε” | Przy programowaniu średnicowym X = −2rε oznacza fizyczny ruch promieniowy za oś o rε. Zachować warunek orientacji i G40. „Przedłużenie fazy” i monotoniczność konturu G71 sprawdzić z programem i rysunkiem. |

## 5. Karty kodów G/M — przegląd 55 kart

Lokalizacja content/kody/*.mdx. Każda karta powinna zaczynać się zakresem: rodzaj obrabiarki, system kodów, dialekt, opcjonalnie wersja. Opis Fanuc nie jest definicją uniwersalnego G-code. Osobno: składnia, adresy i jednostki, stan modalny, zależności, przykład, ograniczenia symulatora.

| Karta | Priorytet | Zalecenie |
|---|---|---|
| g00 | P0 | Prędkość ruchu szybkiego zależy od parametrów i korektora; nie obiecywać prostoliniowego toru ani bezpieczeństwa wysokości. |
| g01 | P1 | Interpolacja liniowa; zamiast „prowadzi” — określa ruch; jednostka F zależy od aktywnego trybu. |
| g02 | P1 | Punkt początkowy, pełny okrąg, I/J/K odpowiednio do płaszczyzny; odróżnić okrąg i koło. |
| g04 | P1 | Uprzedni stan wrzeciona i chłodzenia pozostaje aktywny; adres P/X/U zależny od sterowania i konfiguracji. |
| g09-g61-g64 | P1 | Dokładne zatrzymanie nie gwarantuje idealnie ostrej krawędzi; uwzględnić promień freza, dynamikę i tolerancję toru. |
| g10 | P0/W | Zapis do tabel jest zmianą danych maszyny. Profile L/P i tryb G90/G91 weryfikować; nie promować przykładu jako gotowego do uruchomienia. |
| g15-g16 | P1/W | Biegun, płaszczyzna i jednostka kąta zależne od opcji; promień i kąt nie są kartezjańskimi współrzędnymi osi. |
| g17-g19 | P1 | Płaszczyzna interpolacji i korekcji; stan początkowy zależny od konfiguracji. |
| g20-g21 | P1 | Nie „wszystkie współrzędne i posuw” bez wyjątków; osie obrotowe i G93 nie mają wymiaru długości. |
| g22-g23 | P0 | Strefa chroni monitorowany punkt/obszar według konfiguracji, nie gwarantuje ochrony całego narzędzia ani uchwytu. |
| g27-g30 | P0/W | Punkt referencyjny, punkt pośredni i zaprogramowana pozycja; usunąć „jedzie”. |
| g28 | P0 | Rozróżnić R i M oraz G90/G91; w systemie A tokarki U/W. Powrót przez punkt pośredni nie jest automatycznie bezkolizyjny. |
| g31 | P0/W | Sygnał SKIP i zapis pozycji, nie gwarancja bezpiecznego sondowania; konieczność kontroli braku sygnału i zadziałania zabezpieczeń. |
| g33 | P0 | G32/G33 — adres F w Fanuc, K w natywnym SINUMERIK dla gwintu wzdłuż Z (B). Wyraźnie rozdzielić skok P i L. |
| g34 | P0/W | Zweryfikować jednostki i znak zmiany skoku w obu dialektach, odpowiedni kierunek osi; zachować przykład tylko po sprawdzeniu. |
| g40-g42 | P0 | Lewa/prawa strona względem kierunku ruchu. Typ frezowania nie wynika wyłącznie z numeru G; korekcja tokarska wymaga promienia i orientacji ostrza. |
| g43-g49 | P0 | Odróżnić znak korekcji i jej aktywację od mechanicznego dodawania długości do Z w każdym trybie. Haas NGC (A), SINUMERIK native/ISO. |
| g43-4 | P0/W | TCP: punkt odniesienia narzędzia, orientacja, kinematyka konkretnej maszyny, opcja i sposób wyłączenia. Nie tylko stół obrotowy. |
| g50 | P0 | Limit prędkości obrotowej w odpowiednim systemie. Sprawdzić uchwyt, szczęki, wysięg, niewyważenie i konfigurację. |
| g52-g53 | P0/W | Usunięcie przesunięć i zachowanie korekcji narzędzia zależą od dialektu; nie utożsamiać G53 z SUPA bez warunków. |
| g54-g59 | P1 | „Układy współrzędnych przedmiotu”, „przesunięcie punktu zerowego”; nie „załatwia rejestr”. |
| g65-g67 | P0/W | Argumenty, zakres lokalnych zmiennych i moment wywołania modalnego dla konkretnego wariantu; zabezpieczyć G67. |
| g68-g69 | P1/W | Zakres płaszczyzny, znaku kąta i środka obrotu; ROT/AROT w native. „Wyłącza obrót”, nie „kasuje”. |
| g68-2-g53-1 | P0/W | Konwencja kątów, rodzaj kinematyki, punkt obrotu i rzeczywiste ruchy osi; G53.1 nie musi obracać stołu. |
| g71-g70 | P0/W | Wariant dwublokowy i system kodów; rozdzielić adresy U w obu blokach i zasady wykańczania. |
| g72 | P0/W | Warstwy poprzeczne, głębokość w Z, naddatek X w zapisie średnicowym; typ konturu. |
| g73 | P1 | „Wiercenie z łamaniem wiórów”; osobno G73 tokarski. Głębokość nie jest jedynym kryterium G73/G83. |
| g74 | P0/W | Osobne profile: lewy gwint frezarka, wiercenie/rowkowanie czołowe tokarka. Jednostki Q/P/R według instrukcji. |
| g75 | P0/W | Wgłębienie promieniowe, przesunięcie osiowe, wartości P/Q. Nakładanie torów nie gwarantuje dokładności ścian i dna. |
| g76 | P0 | Dwublokowy Fanuc ≠ jednoblokowy Haas (C). Rozbieg Z ≥ 2P nie jest uniwersalnym warunkiem; zależy od dynamiki. |
| g76-g89 | P0/W | Wytaczanie dokładne, orientacja i odsunięcie ostrza; kierunek przyjęty w symulatorze nie gwarantuje zgodności z maszyną. |
| g81-g83 | P1 | „Wiercenie z okresowym wycofaniem wiertła”, nie „wycofanie wiórów”; G80 wyłącza cykl. |
| g82 | P1 | „Położenie wierzchołka wiertła”, „postój na dnie”; nie obiecywać wyrównania dna każdej geometrii. |
| g84 | P0/W | Rozróżnić gwintowanie sztywne od cyklu z oprawką kompensacyjną. G95/G94 w odpowiednim profilu; synchronizacja zależna od maszyny. |
| g85-g86 | P1 | „Wycofanie z posuwem”, „wycofanie ruchem szybkim”; brak rysy nie jest gwarantowany. CYCLE86 nie jest dokładnym zamiennikiem każdego G86. |
| g90-g91 | P1 | „Programowanie absolutne i przyrostowe”, jawne jednostki i funkcja ruchu. Tokarski system A osobno. |
| g90-g94-t | P0/W | Proste cykle systemu A; „współrzędna końcowa Z”, nie „długość Z”; znaki R/U/W do weryfikacji. |
| g92 | P0 | Trzy znaczenia zależne od profilu. Ustawienie układu może współdziałać z innymi przesunięciami; nie utożsamiać bezwarunkowo z dawnym G54. |
| g93 | P1 | Odwrotność czasu bloku, jednostka min⁻¹, F = 1/t[min]; nie opis „ile razy blok może się wykonać”. |
| g94-g95 | P1 | Prędkość posuwu w mm/min i posuw na obrót; G98/G99 system A. |
| g96-g97 | P0 | Stała vc w dostępnym zakresie prędkości; ograniczenia uchwytu i narzędzia. G97 S jawnie w przykładzie. |
| g98-g99 | P0 | Poziom powrotu nie jest gwarancją bezpieczeństwa; tokarka system A to tryby posuwu. |
| m00-m01 | P0 | Zatrzymanie programu nie jest zabezpieczeniem przed niezamierzonym uruchomieniem; odróżnić od procedury bezpiecznej ingerencji. |
| m03-m05 | P1 | Kierunek oceniany z jednoznacznej strony osi wrzeciona; S zależne od trybu. Unikać „patrząc z góry” bez orientacji. |
| m06 | P0 | Zależność od zmieniacza, PLC i profilu Haas NGC (A). Nie opisywać T jako zawsze tylko preselekcji. |
| m08-m09 | P1 | Chłodzenie zalewowe, podawanie CCS; M07/M08 zależnie od maszyny. |
| m19 | P1/W | Orientacja wrzeciona w określonym położeniu kątowym; nie utożsamiać z mechanicznym zablokowaniem każdej konstrukcji. |
| m29 | P0 | Nie jest zawsze wymagany; parametr, opcja, automatyczny tryb sztywny i Haas. Spójność z F5.3 i G84. |
| m30 | P1 | „Koniec programu”, „powrót kursora”; reset stanów zależny od ustawień. |
| m41-m44 | P0/W | Zakresy przekładni zależne od producenta; nie wszystkie maszyny mają te funkcje. |
| m48-m49 | P0/W | Korektory zależne od konfiguracji; nie sugerować wyłączenia zabezpieczeń. Ustalić wpływ na posuw, wrzeciono i posuw szybki. |
| m98-m99 | P1/W | P51001, P/L i formaty numerów programów zależne od wersji. Zgodność z F7.1/T8.1 i symulatorem. |
| osie-abc | P0 | Przed obrotem sprawdzić obwiednię ruchu wszystkich zespołów; sam odjazd Z nie gwarantuje bezpieczeństwa. |
| cycle800 | P0/W | Dokładna wersja cyklu, zestaw parametrów i kinematyka; opis _MODE i _DIR zweryfikować w instrukcji. |
| traori | P0/W | Transformacja orientacji narzędzia i punktu TCP; TRAFOOF nie musi usuwać wszystkich innych transformacji. |

Nie zmieniać przykładów liczbowych i składni wyłącznie na podstawie tej tabeli. Dla pozycji W przygotować źródło i test przed zatwierdzeniem.

## 6. Technologia i pomiary

Lokalizacja content/technologia/. Poniżej uwagi przekrojowe i konkretne punkty redakcyjne; nie jest to potwierdzenie każdego zdania i wzoru.

### 6.1. Podstawy, materiały, narzędzia

| Lokalizator | Uwaga |
|---|---|
| podstawy/frezowanie | „Przy boku płyty skrawa tylko obwód” wymaga warunku konkretnego zabiegu; odróżnić powierzchnie tworzone przez ostrza czołowe i obwodowe. |
| podstawy/toczenie, metody-obrobki-ubytkowej, rozpoznawanie-zabiegow, czym-jest-obrobka-skrawaniem | Zachować rozróżnienie obróbki wiórowej, ściernej, erozyjnej i bezwiórowego wygniatania; nie każda obróbka ubytkowa tworzy wióry w sensie klasycznym. |
| materialy/materialy-narzedziowe | „Tych cech nie da się połączyć” → „wymagają kompromisu”. ISO 513 dotyczy określonej klasy materiałów skrawających i zastosowań, nie wszystkich materiałów narzędziowych. |
| materialy/materialy-obrabiane, od-rysunku-do-doboru-ostrza, skrawalnosc | Dobrze rozróżniono stan materiału, gatunek i tabelę producenta. Nie utożsamiać grup zastosowania ostrza ISO 513 z klasyfikacją materiałów konkretnej firmy. |
| narzedzia/geometria-ostrza | Płaszczyzny Pr/Ps/Po/Pf, kąty i układ odniesienia — weryfikacja z ISO 3002 lub właściwym źródłem; zależności sum kątów w konkretnej płaszczyźnie. Zmiany mocy na 1° kąta natarcia traktować jako przybliżenie katalogowe. |
| narzedzia/frez-kulisty-i-z-narozem | Zachować nazwę frez kulisty; frez z promieniem naroża nie jest tym samym. Średnica efektywna zależy od ap i orientacji; wzór na wysokość grzbietu z warunkami. |
| narzedzia/frez-trzpieniowy-walcowy, rodzaje-frezow | Zachować odróżnienie chwytu i geometrii. „Oś frezu jedzie” → „tor osi freza przebiega”. |
| narzedzia/frez-fazowy | Kąt wierzchołkowy stożka ≠ kąt fazy. Średnica skrawania w miejscu kontaktu, nie zawsze nominalna. |
| narzedzia/frez-tarczowy-i-teowy | „Tarcza wjeżdża z boku” → „frez jest wprowadzany od otwartego końca rowka”; prześwit szyjki i oprawki. |
| narzedzia/glowica-frezowa | Nie każda głowica jest frezem czołowym do planowania; nazwać konkretną konstrukcję. |
| narzedzia/frez-do-gwintow | Zachować różnicę między obrotem wrzeciona a obiegiem osi freza; skok/posuw śrubowy zależny od liczby zaczynów. |
| narzedzia/nawiertak, wiertlo-krete, wiertlo-z-plytkami | Wierzchołek wiertła zamiast czubka; kąt nawiertaka z dokumentacji narzędzia; wiertło z dwiema płytkami to pokazana konstrukcja, nie definicja wszystkich wierteł składanych. |
| narzedzia/gwintownik | Nakrój, pierwszy pełny zarys, długość pełnego gwintu i wybieg. Program G84 bez M29 oznaczyć profilem; nie sugerować, że brak M29 jest poprawny na każdej maszynie. |
| narzedzia/noz-do-gwintow | „Podziałka P” ujednolicić do „skok P”; poprawne rozróżnienie L = zP przenieść do słownika, T7 i kart G32/G33/G76. |
| narzedzia/noz-tokarski-wewnetrzny, noz-tokarski-zewnetrzny | Wytaczak, oprawka, płytka, korekcja geometryczna. Weryfikacja przejazdów i rzeczywistego wycofania ostrza; zachować ostrzeżenia. |
| narzedzia/przecinak | Przecinanie nie musi być ostatnią operacją całego procesu; zwykle ostatni zabieg w danym zamocowaniu pręta. Odróżnić przecinak od noża do rowków. |
| narzedzia/rozwiertak | Zachować ⌀10 H7 = 10,000–10,015 mm (dla wskazanego przedziału); wynik nie jest gwarantowany oznaczeniem narzędzia. |
| narzedzia/wytaczadlo | „Rozwiertak idzie za otworem” → „jest prowadzony przez otwór wstępny”; uwzględnić zdolność korygowania położenia i naddatek. |

### 6.2. Mocowanie, płytki, proces technologiczny

- **[P1] mocowanie/bazowanie-i-mocowanie-przedmiotu, proces-technologiczny/ustalanie-przedmiotu:** 6 stopni swobody (3 translacje, 3 obroty), 12 zwrotów możliwych ruchów w modelu z więzami jednostronnymi. Nie nazywać 9/12 odebranych zwrotów „9 stopniami swobody”. W zasadzie 3-2-1 wyjaśnić rolę docisku i sił skrawania.
- **[P1] mocowanie/bicie-i-wysieg:** zachować poprawny przykład TIR 10 µm i e = 5 µm wyłącznie dla idealnej geometrii i równoległych osi. Przenieść warunek do słownika.
- **[P1] mocowanie/imadlo-maszynowe:** zamiast „ścianka wyjdzie skośna” — „powstanie odchyłka równoległości”. Szczęka równoległa do X tylko dla określonego ustawienia. Zalecenie płyt szczęk przypisać konkretnej konstrukcji.
- **[P1] mocowanie/mocowanie-noza-i-wytaczaka:** zapis X−1.6 w zdaniu albo kodzie konsekwentnie; wysokość ostrza względem osi odróżnić od korekcji X/Z.
- **[P1] mocowanie/oprawki-narzedziowe:** nie każda oprawka ma gniazdo na chwyt walcowy. Dodać zakres przedstawionych konstrukcji; „pewność trzymania” → „pewność zamocowania”.
- **[P1] mocowanie/uchwyty-tokarskie-i-kiel, ustalanie-mocowanie-i-podparcie, zlacza-wrzeciona:** zachować rozróżnienie uchwytu, szczęk, bazy i kła; sprawdzenie zgodności złącza jako kompletu, nie tylko stożka.
- **[P1/W] plytki-iso/grupy-materialowe-iso-513, gatunki-i-powloki:** grupa zastosowań ≠ konkretny gatunek węglika; kolory i zakresy numerów według określonego źródła. Nie uogólniać granicy twardości.
- **[P1/W] plytki-iso/oznaczenie-plytek-tokarskich, oznaczenie-oprawek-iso-5608:** oddzielić tolerancję wymiarową płytki od tolerancji części; kod wielkości zależny od kształtu; cechy gniazda/otworu według odpowiedniej tabeli ISO 1832/5608. Alias kierunku pracy oprawki nie może prowadzić do kodu orientacji ostrza Fanuc.
- **[P1] plytki-iso/ksztalt-i-promien-naroza, lamacze-wiora:** większy kąt naroża nie zawsze oznacza większe siły w każdych warunkach; zachować zależność od geometrii, posuwu i sztywności. Dobrze opisane bezpieczeństwo wiórów zachować.
- **[P1] proces-technologiczny/bazy-obrobkowe:** otwarcie „powierzchnia ... to baza” zbyt wąskie względem własnej definicji powierzchni, linii lub punktu. Odróżnić bazę obróbkową od teoretycznie dokładnej bazy GPS.
- **[P0/K] proces-technologiczny/dokladnosc-obrobki:** „Frez nie zrobi otworu H7 ... a wiertło nie da pasowania” — kategoryczne. Zastąpić: „typowe wiercenie nie zapewnia automatycznie wymaganej tolerancji; dobór metody zależy od procesu i potwierdzonej zdolności”. Tabele IT są orientacyjne.
- **[P1] proces-technologiczny/dokumentacja-technologiczna:** „gdzie stoi uchwyt, które narzędzie siedzi” → „położenie uchwytu i przypisanie narzędzi do gniazd”; karta ustawienia/ustawcza (setup sheet) w ustalonej nomenklaturze.
- **[P1] proces-technologiczny/lancuch-wymiarowy:** „obrabiarka trzyma wymiary” → „wymiar powstaje względem bazy przyjętej w operacji”; odróżnić metodę najgorszego przypadku od statystycznej.
- **[P1] proces-technologiczny/naddatki-na-obrobke:** „Półfabrykat jest większy” → „na powierzchniach przeznaczonych do obróbki pozostawia się naddatek”. Otwór wstępny bywa mniejszy. Naddatek operacyjny i międzyzabiegowy rozróżnić.
- **[P1] proces-technologiczny/obrobka-cieplna-w-procesie:** „twardej stali nie da się skrawać zwykłym nożem” → „dobór materiału ostrza i warunków skrawania zależy od twardości; możliwe toczenie na twardo”.
- **[P1] proces-technologiczny/polfabrykat, projektowanie-procesu, struktura-procesu:** zachować hierarchię proces–operacja–ustawienie–pozycja–zabieg–przejście według przyjętego źródła; „nakiełki trzymają czopy” → „ustalenie w nakiełkach zapewnia wspólne odniesienie osiowe”. Rozdzielić wymiar od tolerancji i naddatku.

### 6.3. Obliczenia, strategie, zjawiska

- **[P1] obliczenia/grubosc-wiora:** podstawowa nomenklatura h, hm, hmax/hex musi jasno wskazywać warstwę skrawaną przed odkształceniem. Przy ae/D > 0,5 wzór 2fz√(a(1−a)) nie jest wzorem maksimum dla całego łuku przyporu; maksimum osiąga fz przy κr = 90° w typowym modelu. Zweryfikować zakres kalkulatora.
- **[P1] obliczenia/moc-i-moment:** odróżnić moc skrawania Pc od mocy pobieranej przez napęd. kc1 i mc z jednej tabeli oraz poprawka kąta natarcia tylko jeśli zgodna z przyjętym modelem. Kontrola jednostek i sprawności; charakterystyka momentu/mocy rzeczywistego wrzeciona.
- **[P1] obliczenia/czas-maszynowy:** czas skrawania ≠ czas ruchu roboczego poza materiałem ≠ czas cyklu ≠ czas jednostkowy. Zachować jawne założenie braku rozpędzania i hamowania.
- **[P1] obliczenia/posuw, predkosc-skrawania, wydajnosc-skrawania, dobor-parametrow-frezowania, dobor-parametrow-toczenia, dobor-parametrow-wiercenia:** spójne symbole vf, fn, fz, zc, n, vc, ap, ae, Q. Wiercenie w osi tokarki: „wiertło znajduje się w osi”, nie „nóż stoi na X0”. Przeliczać posuw po ograniczeniu n. Nie interpretować teoretycznej wartości nierówności jako wyniku pomiaru Ra.
- **[P1] strategie/frezowanie-trochoidalne:** określić tor trochoidalny lub przybliżenie pętlami, a nie „spiralny”. „Rowek musi być szerszy o 60%” to zalecenie danego rozwiązania, nie geometryczny warunek wszystkich strategii. Ujednolicić posuw na ostrze.
- **[P0/W] strategie/wejscie-w-material:** otwór wstępny większy 5–10% to zalecenie, nie zawsze wykonalne; ocenić głębokość pełnej średnicy, dno, naddatek i dostęp. Rampa i helisa wymagają dopuszczenia przez producenta.
- **[P1] strategie/kolejnosc-operacji, zgrubna-i-wykanczajaca:** obróbka wstępnie wykańczająca/półwykańczająca — ustalić jeden termin, alias drugi. Nie utożsamiać operacji z zabiegiem.
- **[P1] proces/chlodzenie, kontrola-cieczy:** „wypycha wióry” → „ułatwia odprowadzanie wiórów”; stężenie koncentratu ≠ wskazanie refraktometru ≠ udział oleju. Rozróżnić MQL, chłodzenie, smarowanie i nadmuch. Zachować warunki producenta.
- **[P1] proces/powstawanie-wiora, wior:** wprowadzić współczynnik spęczenia wióra zgodnie z przyjętą definicją; odróżnić od pocieniania warstwy skrawanej we frezowaniu. Zachować komunikaty bezpieczeństwa.
- **[P1] proces/sily-skrawania:** „siłomierz stoi” → „siłomierz jest zamontowany”; rozdzielić Fc/Ff/Fp od składowych w układzie maszyny. Ugięcie modelowe nie jest pełną prognozą błędu wymiaru.
- **[P1] proces/trwalosc-ostrza:** trwałość do kryterium zużycia, czas skrawania; „żywotność jako suma trwałości wszystkich krawędzi” jawnie określić jako konwencję obliczeniową GCat, nie uniwersalną definicję normatywną.
- **[P1] proces/cieplo-i-temperatura, drgania, tarcie-i-narost, zuzycie-ostrza, diagnostyka:** zachować dobre warunkowe podejście diagnostyczne. „Zużycie przyłożenia” → „zużycie powierzchni przyłożenia”, „pasmo zużycia”. Nie diagnozować przyczyny wyłącznie z wyglądu wióra czy powierzchni.

### 6.4. Metrologia — osobny pakiet o najwyższym znaczeniu

| ID | Lokalizator | Uwaga |
|---|---|---|
| M01 P1/W | chropowatosc/parametry-chropowatosci, profil-i-filtr | Definicje Rz/Rp/Rv, pięć odcinków i λc opisać w kontekście wskazanego wydania normy. Nie mieszać starszej ISO 4287/4288 z ISO 21920. Wymagania z rysunku i procedura pomiarowa decydują o metodzie. |
| M02 P1/K | chropowatosc/krzywa-materialowa, dobor-parametru-do-funkcji | Ra/Rz nie są po prostu „średnią wysokością” tego samego rodzaju. Krzywa udziału materiałowego pomaga oceniać funkcję, nie jest jedyną przyczyną właściwości powierzchni. |
| M03 P1/K | czytanie-rysunku/rzutowanie-pierwszy-i-trzeci-kat | „Rzut główny stoi” → „widok główny umieszcza się ...”; preferować „metoda rzutowania pierwszego/trzeciego kąta”. Opis z miską ograniczyć, jeśli zastępuje techniczny schemat. Symbol i rozłożenie rzutów zweryfikować. |
| M04 P0/K | tolerancje-geometryczne/tolerancje-kierunku | Kąt nachylenia jest wymiarem teoretycznie dokładnym określonym na rysunku, nie dowolnym kątem wpisanym jako wartość tolerancji w ramce. Wartość tolerancji kierunku jest długością. |
| M05 P0/K+W | tolerancje-geometryczne/tolerancje-polozenia | „Położenie nigdy nie wychodzi mniejsze od kierunku” nie jest uniwersalną nierównością dla dowolnych definicji pola, baz i elementów. Ograniczyć do porównywalnego modelu. Podwojenie odległości w modelu pola symetrycznego, nie każdej tolerancji. |
| M06 P1/W | tolerancje-geometryczne/ramka-tolerancji-i-bazy | Rozróżnić element bazowy (rzeczywisty), bazę (idealną), układ baz, element tolerowany i pole tolerancji. Interpretacja strzałki i symboli zgodnie z wydaniem normy GPS. |
| M07 P1/W | tolerancje-geometryczne/profil | Pole symetryczne względem nominalnego profilu tylko przy odpowiednim oznaczeniu; profil bez baz nie zawsze ogranicza położenie. |
| M08 P1/K | tolerancje-geometryczne/bicie, tolerancje-ksztaltu | Rozstęp wskazań czujnika jako model pomiaru; „czujnik stoi” → „trzpień jest ustawiony”. Minimalne pole kształtu zgodnie z definicją i metodą pomiarową. |
| M09 P1/K | proces-technologiczny/tolerancje-iso-286 | Zachować „przedział tolerancji” i „oznaczenie tolerancji” dla wymiarów. Nie zastępować wszędzie terminu „pole tolerancji” z GPS. |
| M10 P1/K | przyrzady-pomiarowe/suwmiarka | „Wystarcza przy szerokich tolerancjach” → „dobór przyrządu zależy od wymaganej niepewności, błędu granicznego i metody”. Działka/rozdzielczość ≠ dokładność. |
| M11 P1/K | przyrzady-pomiarowe/mikrometr, srednicowka | Zastrzec typ przyrządu, zakres i model. Błąd graniczny producenta nie jest sam w sobie niepewnością pomiaru. |
| M12 P0/K | przyrzady-pomiarowe/czujnik-zegarowy | „Czujnik zegarowy nie podaje wymiaru” → „mierzy przemieszczenie trzpienia; w układzie porównawczym wskazuje odchylenie od wartości odniesienia”. Błąd cosinusowy zależy od geometrii czujnika i kierunku ruchu — nie podawać jednego znaku dla wszystkich konstrukcji. |
| M13 P0/K | przyrzady-pomiarowe/sprawdziany | GO/NO-GO dotyczy określonego sprawdzianu i zasad sprawdzania. Nie każdy sprawdzian ma dwie fizyczne strony. Rozróżnić sprawdzanie wymiaru, funkcjonalną granicę i tolerancje geometryczne. |

Weryfikacja GPS: ustalić konkretne wydania ISO 1101, ISO 5459, ISO 14405, ISO 2692, ISO 286, ISO 21920, zasady podejmowania decyzji o zgodności. Nie deklarować zgodności z normą na podstawie samego streszczenia.

## 7. Słownik — pakiet krytyczny

Lokalizacja content/slownik/. Zachować anchory, aliasy, kolejność i ID fiszek. Zmienić definicje i dodać źródła.

| ID | Hasło | Proponowana treść / uwaga |
|---|---|---|
| S01 P0/K | zero-maszyny | „Punkt zerowy maszyny M wyznacza początek układu maszynowego. Punkt referencyjny R służy do ustalenia lub sprawdzenia odniesienia osi, zależnie od konstrukcji i układu pomiarowego. M i R nie muszą się pokrywać.” Usunąć aliasy utożsamiające M z R i ogólną bazą. |
| S02 P0/K | pozycja-maszynowa | Współrzędne osi w układzie maszynowym, niezależne od aktywnego przesunięcia przedmiotu. Nie „zero maszyny (punkt referencyjny)”. |
| S03 P1/K | zero-detalu | Nazwa wyświetlana „Punkt zerowy przedmiotu”; alias „zero detalu”. WCS to układ współrzędnych przedmiotu, nie punkt. Nie wszystkie współrzędne programu odnoszą się do W. |
| S04 P0/K | blok-bezpiecznego-startu | Obecnie „kasujący wszystkie funkcje modalne”. Zastąpić: „zestaw bloków ustawiających wybrane tryby początkowe i wyłączających niepożądane funkcje dla konkretnego programu i sterowania”. Nie gwarantuje bezpieczeństwa. G00 G90 G17 G54 G40 G49 G80 to przykład, nie komplet. |
| S05 P0/K | korekcja-długości | „Funkcja uwzględniająca wymiar narzędzia względem płaszczyzny odniesienia. W kursowym profilu Fanuc frezarka G43 H wybiera korekcję dodatnią.” Osobno Haas (A), SINUMERIK native i tokarka. |
| S06 P1/K | kompensacja-promienia | W frezowaniu przesunięcie toru osi względem konturu, w toczeniu korekcja promienia naroża i orientacji teoretycznego wierzchołka. Ograniczenia geometrii. |
| S07 P0/K | wysokość-bezpieczna | Usunąć gwarancję swobodnego przejazdu „nad całym stołem”. „Położenie Z dobrane dla planowanego odcinka ruchu z uwzględnieniem pełnej geometrii narzędzia, oprawki, mocowania i zakresów osi.” |
| S08 P1/K | fz-posuw-na-ostrze | Przyrost drogi w kierunku posuwu przypadający na efektywne ostrze. Liczba efektywnych ostrzy zc, nie liczba chwilowo jednocześnie skrawających. mm/ostrze. |
| S09 P1/K | ae-szerokość-skrawania, ap-głębokość-skrawania | Wielkości w określonej geometrii frezowania/toczenia. Zwiększenie fz po pocienieniu nie jest automatyczne — wymaga zaleceń i kontroli obciążenia. |
| S10 P1/K | bicie-narzędzia | Nie definiować jako odchyłki osi obrotu od osi wrzeciona. Wskazanie bicia powierzchni/ostrzy w czasie obrotu zależy od mimośrodu, kształtu, pochylenia i mocowania. Limit 0,02 mm nie dla wszystkich narzędzi. |
| S11 P0/K | skok-gwintu | „W gwincie jednokrotnym posuw śrubowy L = P, w wielokrotnym L = zP”. W zależności od dialektu adres F albo I/K dla przejścia gwintu; G84 z właściwym trybem. |
| S12 P1/K | rz-chropowatość | „Chropowatość powierzchni opisują parametry ...”, nie jedna miara. Wzór geometrycznej wysokości nierówności nie jest pomiarem Rt ani Rz. |
| S13 P1/K | kc-właściwy-opór-skrawania | Zachować termin branżowy. Współczynnik zależy od grubości warstwy skrawanej; odróżnić od grubości odkształconego wióra. |
| S14 P1/K | płaszczyzna-r | „Poziom rozpoczęcia/końca określonych ruchów cyklu”, typowe R2–R5 tylko przy sprawdzonym przykładzie. |
| S15 P1/K | funkcja-modalna | Zasada dotyczy odpowiedniej grupy, resetu i jawnego odwołania. G53 jako jednorazowe tylko w odpowiednim dialekcie. |
| S16 P1/K | tcp-sterowanie-wierzchołkiem-narzędzia-, 3-2-obróbka-pozycjonowana-, 4-oś | Punkt odniesienia narzędzia, orientacja i osie kinematyki. „Dwie osie ustawiają przedmiot lub narzędzie, po czym pozostają w zadanym położeniu”; czwarta oś nie zawsze A. |
| S17 P2/K | adres, blok, cam-program-z-modelu-3d- | „Adres jest oznaczeniem znaczenia wartości”; S może oznaczać vc; blok nie zawsze tylko litera i liczba (makra, komentarze). CAM obejmuje więcej niż model 3D i G01. |

Pozostałe 75 haseł nie zostały indywidualnie zatwierdzone. Przed zamknięciem pakietu przejść każde YAML, w szczególności definicje korektorów, osi, płaszczyzn, cykli, makr i parametrów skrawania. Nie kasować aliasów wyszukiwarki z powodu poprawności stylistycznej.

## 8. Pozostałe działy

| Lokalizacja | Uwaga / kryterium |
|---|---|
| src/app/page.tsx | P2: „Wiesz, co robisz, potrzebujesz liczb i zasad” → „Znasz podstawy i chcesz dobrać parametry do operacji”. Zachować prostą nawigację. |
| src/app/nauka/page.tsx, src/content/nauka/start7.ts | P2: „program detalu, który rośnie” → „program przedmiotu rozbudowywany w kolejnych lekcjach”; „skąd program liczy wymiary” → „względem jakiego układu program określa położenie”. Nazwy lekcji zgodne z docs/jezyk.md. |
| src/app/programy/page.tsx, src/content/programy/podstawy.ts, detale.ts, cam.ts | P0/P1: profil zapisu powinien odpowiadać rzeczywistemu dialektowi programu, także dla tokarki SINUMERIK jeśli występuje. „Kompletne detale” → „przykłady kompletnych procesów obróbki”. Skróty „gł. 10” uzupełnić jednostką. Karta zabiegów z przykładem „G01 X0 F0,12” może być pomylona z kodem wykonywalnym: jeśli to fragment kodu, zastosować F0.12. Nie nazywać syntetycznych programów rzeczywistym eksportem CAM. |
| content/exercises.json, src/app/zadania/page.tsx | P0/P1: odróżnić kontur gotowej części od toru osi freza. Zadanie „wyfrezuj kontur prostokąta 80 × 50” musi określać G40/G41/G42, średnicę, Z0, półfabrykat i cel. Protokół OK/NOK dotyczy kryterium toru, nie jakości rzeczywistej części. |
| src/app/symulator/SimPage.tsx, src/lib/simGaps.ts, komponenty simulator | P0: zachować wykaz kodów nieobsługiwanych i przybliżonych. „Brak kolizji w modelu” ≠ bezpieczeństwo rzeczywistej maszyny. Przy każdym przykładzie podać założenia kinematyki, baz i korekcji. P2: komunikaty kopiowania na telefon bez instrukcji wyłącznie Ctrl+C. |
| src/lib/kalkulatory.ts i strony /kalkulator | P1: „Obroty i posuw” → „Prędkość obrotowa i posuw” z aliasem. Odróżnić dane wejściowe od wyników, jednostki i model. |
| src/lib/otwor-gwint.ts, /kalkulator/otwor-pod-gwint | P0: nominalna średnica wiertła nie jest zmierzoną D1 gotowego gwintu. Oddzielić gwintownik skrawający i wygniatający; nie oceniać całego gwintu wyłącznie z D1. |
| src/lib/czas-cyklu.ts, /kalkulator/czas-obrobki | P1: czas wymiany od wióra do wióra nie może być podwójnie liczony z przejazdami, jeśli już je obejmuje. Opisać oszacowanie, brak modelu przyspieszeń i czas pomocniczy. |
| src/lib/pasowania.ts, /kalkulator/pasowania | P0/W: zweryfikować granice podprzedziałów, jednostki µm/mm, odchyłki ES/EI/es/ei, luz/wcisk minimalny i maksymalny. Nie deklarować zgodności z ISO bez kontroli tabel i wydania. |
| /kalkulator/ugiecie, rozszerzalnosc | P1/W: model belki, warunki podparcia, moduł E, siła i temperatura; wynik to oszacowanie. Temperatura odniesienia 20 °C nie oznacza dokładności pomiaru. |
| /kalkulator/ciecz, ciecz/karta, trwalosc | P1/W: jednostki stężenia i współczynnik refraktometru, zakres przyrządu, niepewność, wzór Taylora dla konkretnego zakresu prób i kryterium zużycia. |
| content/labs/wiertlo-pod-gwint.mdx | P0: „otwór wiercony wyznacza D1 ... nie zmienia jej” zbyt kategoryczne. Otwór rzeczywisty różni się od średnicy wiertła; materiał i skrawanie wpływają na wymiar po gwintowaniu. M8 bez podanej klasy nie oznacza automatycznie 6H w każdym kontekście — podać założenie przykładu. |
| content/labs/toczenie-stali-nierdzewnej.mdx, src/app/labs/r10/page.tsx | P1: zakres danych producenta, stan materiału i geometria modelu. „Zawsze chłodziwo” ograniczyć do zaleceń dla danego procesu; w R10 rozróżnić obrys części i tor osi. |
| src/lib/flashcards.ts, src/app/fiszki/Flashcards.tsx | P1: fiszki dziedziczą definicje — poprawić źródła, nie dublować. P2: „Jaki to wzór?” przy nazwie parametru → „Podaj wzór na ...”. Nie zmieniać ID i zapisów postępu. |
| src/app/rysownik/Workbench.tsx | P2: „brudnopis” może być „szkic roboczy”; komunikaty zapisu wskazują lokalność danych. Dodać właściwe instrukcje dla dotyku. Opis „w stylu GCat” nie oznacza automatycznej zgodności z normami rysunku technicznego. |
| src/app/bibliografia/page.tsx | P1: zachować mechanizm linkowania twierdzenia z konkretnym źródłem, dodać wydanie/rozdział/stronę tam, gdzie istnieje. Nie wymyślać lokalizatorów. |
| src/app/konto/certyfikat/[track]/Certificate.tsx | P1: certyfikat ukończenia kursu i testów GCat nie jest państwowym dokumentem kwalifikacji ani potwierdzeniem umiejętności samodzielnej pracy na CNC. „ukończył(a)” można zastąpić neutralną konstrukcją „Potwierdza się ukończenie ścieżki ...”. |
| src/app/konto/pro/page.tsx, regulamin, polityka-prywatnosci | P1/W: sprawdzić spójność tekstu z flagami kont, planów i rzeczywistymi funkcjami. Polityka mówi o lokalnym postępie, a opisuje również analitykę; rozróżnić zapis lokalny i wysyłane zdarzenia. To nie jest audyt prawny, wymaga osobnego sprawdzenia. |
| wyszukiwarka, nawigacja, SEO, podpisy grafik, ARIA, błędy i komunikaty | P2: przegląd pełny do wykonania. Zachować aliasy „zero detalu”, „posuw na ząb”, „korektor”, nazwy przycisków i nazwy kodów. Nagłówki, opisy SEO i treść muszą być zgodne. |

## 9. Dodatkowe sprawdzone źródła zewnętrzne

Nie stanowią kompletnej bibliografii. Pozostałe uwagi wymagające norm i dokumentacji zweryfikować z materiałami przypisanymi w repozytorium.

- **A:** Haas, G43/G44 Tool Length Compensation, dokumentacja online. Informacja o zmianie zachowania korekcji w NGC od wersji 100.21.000.1100: na frezarkach korekcja jest automatycznie aktualizowana przy wymianie narzędzia. https://haascnc.com/service/codes-settings.type%3Dgcode.machine%3Dmill.value%3DG44.html.html
- **B:** Siemens SINUMERIK, dokumentacja programowania, rozdz. 4.9 „Thread cutting with constant lead, G33”. Adres I/K w odpowiednim kierunku; K dla Z. https://cache.industry.siemens.com/dl/files/566/108679566/att_825926/v1/PG_1102_en.pdf — wykorzystano publiczny indeks odpowiedniego fragmentu, nie pełny audyt dokumentu.
- **C:** Haas, G76 Threading Cycle, Multiple Pass. Inna składnia i parametry niż dwublokowy wariant Fanuc. https://haascnc.com/service/codes-settings.type%3Dgcode.machine%3Dlathe.value%3DG76.html.html.html.html

W pierwszej kolejności korzystać z dokumentacji wskazanej w polu sources i z materiałów projektu, w tym polskich podręczników technologii maszyn. Wszelkie dodatkowe cytaty i grafiki mają być opracowaniami autorskimi, bez kopiowania katalogowych tekstów i kompozycji.

## 10. Instrukcja wdrożeniowa dla Claude

1. Przeczytaj CLAUDE.md, docs/jezyk.md, docs/karty-kodow.md, docs/mapa-strony.md i aktualne pliki. Porównaj stan gałęzi z commitem odniesienia. Nie wprowadzaj ponownie już wykonanych poprawek.
2. Najpierw wykonaj P0: M/R i G28, stan korekcji, G90 na tokarce, bezpieczne wycofanie, różnica skoku i posuwu śrubowego, G33/G76, reguły kolizji, pojęcia GPS, nominalne wiertło i wymiar gwintu.
3. Następnie osobna paczka redakcyjna T0–T9, potem karty kodów, słownik i technologia/pomiar. Rozdziel zmiany faktów od czystej redakcji w commitach.
4. Dla każdej uwagi W przed zmianą ustal profil sterowania lub wydanie normy, źródło, jednostki i oczekiwane zachowanie. Jeśli brak źródła, pozostaw zadanie do weryfikacji zamiast zgadywać.
5. Sprawdź każdy akapit, quiz, ćwiczenie, podpis i komunikat UI w pozostałych plikach. Ten dokument jest audytem całej struktury i konkretnych próbek, nie zastępuje kontroli pozostałych fragmentów.
6. Wyszukaj kontekstowo słowa: jedzie, stoi, siedzi, czubek, surówka, na Fanucu, na Sinumeriku, kasuje, bierze, wychodzi, zawsze, nigdy, gwarantuje, bezpieczny, wystarczy, skok, zero maszyny, punkt referencyjny, pole tolerancji, dokładność. Nie używaj listy jako automatycznego zakazu.
7. Dla każdej zmiany sprawdź zależności: lekcja → karta → hasło → fiszka → diagram → kalkulator → program → zadanie. Zachowaj adresy URL, identyfikatory, anchors, aliasy, odnośniki i postęp.
8. Nie przebudowuj UI ani geometrii grafik bez uzasadnienia. Uzupełnij podpisy, jednostki i założenia; stosuj oryginalną stylistykę GCat.
9. Nie zmieniaj wykonywalnego kodu CNC bez walidacji składni i wyników. Odróżnij kod od opisu. Nie dodawaj zależności ani nowych funkcji niepotrzebnych do korekty.
10. Uruchom rzeczywiste polecenia z package.json: testy językowe, jednostkowe, walidację kart/źródeł, parser, programy, ćwiczenia, kalkulatory, typy, lint i build. Nie deklaruj przejścia bez uruchomienia. Sprawdź przeglądarkę desktop i mobile, nawigację i podpisy.
11. Zapisz tabelę wykonania: ID, plik, przed/po, źródło, test, status. Wykonane P0/P1, odłożone W i uzasadnione odstępstwa mają być jawne.
12. Nie wykonuj merge do main bez akceptacji właściciela.

## 11. Kryteria odbioru

- [ ] Wszystkie potwierdzone P0 usunięto albo jawnie oznaczono jako nierozstrzygnięte.
- [ ] Wszystkie W sprawdzono ze źródłem odpowiedniej wersji.
- [ ] Każda lekcja P/F/T ma naturalny język techniczny, a quizy zawierają komplet założeń.
- [ ] Każda karta G/M określa profil, jednostki, stan modalny i ograniczenia.
- [ ] Słownik i fiszki nie utrwalają sprzecznych definicji.
- [ ] Technologia i metrologia używają poprawnej nomenklatury i rozróżniają modele od pomiarów.
- [ ] Kalkulatory, symulator i zadania jasno opisują zakres walidacji i ograniczenia.
- [ ] Zachowano poprawne liczby, przykłady, grafikę, linki, identyfikatory oraz postęp.
- [ ] Przeprowadzono testy i ręczny przegląd mobilny; wyniki zapisano.
- [ ] Nie wprowadzono żadnych nieudokumentowanych twierdzeń ani kopii materiałów producentów.

**Zasada końcowa: prosta polszczyzna, nomenklatura branżowa, precyzyjne definicje i jawne założenia. Nie redukować treści technicznej do potocznych metafor.**
