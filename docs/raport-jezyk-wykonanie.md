# Raport o języku i nomenklaturze: wykonanie

Raport: gałąź `audit/jezyk-nomenklatura-2026-12-30`, commit `c3db804`. Porównanie ze stanem `f4be548` (#356): 206 pozycji,
z tego 65 było już zrobionych, 125 do poprawy, 14 wymaga źródła, 2 odrzucone.

Status: **zrobione**, **do weryfikacji** (brak źródła), **odrzucone** (z powodem), **w paczce …** (zaplanowane).
Definicji z paczki 1 pilnuje `tests/raport-jezyk-p0.test.ts`.

## Decyzje z 2026-12-30

- Kolejność: P0 w całym serwisie, toczenie T4–T9, P1 w gotowych lekcjach, karty, słownik i fiszki, Technologia, pomiar, pozostałe działy.
- Gwint: przy jednokrotnym „skok 1,5 mm”, przy wielokrotnym skok Ph = z · P i podziałka P. Różnicę wyjaśnia hasło „Skok gwintu”.
- F6.3 i F7: „linia śrubowa” w nagłówkach, definicjach i podpisach, „spirala” raz jako nazwa warsztatowa i w komentarzach programów (paczka 3).
- Zadania `prostokat`, `prostokat-zaokraglony`, `program-pelny`: zmienia się polecenie i rysunek, wzorzec i postęp zostają.

## Paczka 1: P0 w całym serwisie

| ID | Plik | Przed | Po | Źródło | Status |
|---|---|---|---|---|---|
| S01, S02 | `slownik/zero-maszyny`, `pozycja-maszynowa`, nowe `punkt-referencyjny` | punkt referencyjny jako druga nazwa zera maszyny | dwa hasła: M (początek układu maszynowego) i R (cel bazowania); mogą się pokrywać, ale nie muszą | sinumerik, fanuc | zrobione |
| F02 | `nauka/f0-2.ts` | G28 „nie zależy od punktu W” | cel nie zależy od W, a punkt pośredni w G90 zależy | lekcja, karta G28 | zrobione |
| g28 | `kody/g28`, `slownik/punkt-pośredni` | brak zapisu tokarkowego | `G28 U0.` i `G28 W0.` w systemie A, ostrzeżenie o `G28 X0.` | fanuc | zrobione |
| S04 | `slownik/blok-bezpiecznego-startu` | „kasuje wszystkie funkcje modalne” | zmienia tylko wymienione funkcje, zestaw zależy od sterowania, nie zastępuje sprawdzenia programu | bez nowego twierdzenia | zrobione |
| F18, S05, g43-g49, m06 | `nauka/f4-1.ts`, `slownik/korekcja-długości`, `kody/g43-g49`, `kody/m06` | „bez G43 sterowanie nie dolicza długości” | korekcja jest modalna: po wymianie może działać rejestr poprzedniego narzędzia, po G49 żaden; Haas NGC od 100.21.000.1100 jako wyjątek | haas-g43, fanuc | zrobione |
| F09 | `nauka/f2-1.ts` | po M06 wrzeciono „jest zatrzymane” | „zwykle pozostaje zatrzymane” | bez nowego twierdzenia | część P0 zrobiona, reszta w paczce 3 |
| T06 | `nauka/t1-3.ts` | narzędzie z otworu najpierw w osi Z | wytaczak najpierw odsuwa się od ścianki w stronę osi, potem wychodzi w osi Z; wiertło od razu w osi Z | karta wytaczaka w Technologii | zrobione |
| S11, F23, g33, g76 | `slownik/skok-gwintu`, `nauka/f5-3.ts`, `kody/g33`, `kody/g76` | skok i podziałka jako jedno pojęcie, F w G33 dla obu sterowań | Ph = z · P; Fanuc podaje skok adresem F, SINUMERIK w G33 adresem K (gwint wzdłuż Z); G76 Haas ma inny zapis | iso965-1, zut-pomiary-gwintow, fanuc-0if-tokarka, sinumerik, haas-g76-tokarka | zrobione |
| 6.1 | `narzedzia/noz-do-gwintow`, `narzedzia/gwintownik`, grafiki `SynchronizacjaG32` i posuwu G84 | „przesunięcie na obrót L”, „zaczepy”, „gwint jednochodowy” | skok Ph, krotność z, gwint jednokrotny i wielokrotny | jak wyżej | zrobione |
| g33, g76, g90-g94-t, g96-g97, `wybieg-gwintu` | karty i hasło | „rozbieg ≥ 2 × skok”, „nóż nie trafi w ten sam zwój” przy G96 | rozbieg zależy od skoku, obrotów i dynamiki osi, 2 × skok to założenie przykładów; przy G96 skok jest niewłaściwy | fanuc-0if-tokarka, rozdz. 3.2 | zrobione |
| m29 | `kody/m29` | „bez M29 cykl zakłada oprawkę kompensacyjną” | zależy od parametru 5200#0 i od sterowania | fanuc, haas | zrobione |
| S07 | `slownik/wysokość-bezpieczna` | jedna wysokość „nad całym stołem” | dobierana do odcinka ruchu, narzędzia i oprawki | bez nowego twierdzenia | zrobione |
| osie-abc, m00-m01, g50 | karty | „najpierw odjazd w Z”; brak zdania o ponownym uruchomieniu; limit tylko dla maszyny | odjazd poza okrąg zataczany przez narożniki; M00 nie zabezpiecza przed uruchomieniem; limit także dla uchwytu, szczęk, wyważenia i wysięgu | bez nowego twierdzenia | zrobione |
| sekcja 8, symulator | `Simulator.tsx`, `useKolizje.ts` | brak zdania o granicach kontroli | zdanie pod osią czasu na `/symulator` | opis kontroli w `kolizje.ts` | zrobione |
| sekcja 8, zadania | `exercises.json`, `zadania/figs.tsx`, `seo-opisy.ts` | „wyfrezuj kontur 80 × 50”, a wzorzec prowadzi po nim oś freza | „poprowadź oś freza ⌀10”, bez korekcji; na rysunku tor, rowek 10 mm i jego przekrój | wzorzec zadania | zrobione |
| M04 | `tolerancje-kierunku` | kąt „stoi w ramce” | kąt teoretycznie dokładny w prostokątnym obramowaniu, osobno ramka tolerancji z wartością w mm | źródła artykułu | zrobione |
| M05 | `tolerancje-polozenia` | „położenie nigdy nie wychodzi mniejsze od kierunku” | tylko dla tych samych punktów, baz i kształtu pola; podwojenie przy polu symetrycznym | źródła artykułu | zrobione |
| 6.2 | `dokladnosc-obrobki` | „Frez nie zrobi otworu H7” | zależy od procesu i dokładności potwierdzonej pomiarami | źródła artykułu | zrobione |
| sekcja 8, Labs | `labs/wiertlo-pod-gwint` | średnica wiertła jako D₁ gotowego gwintu | D₁ zależy od rzeczywistego otworu i materiału, gotowy gwint ocenia pomiar | iso965-1, rozdz. 5.2 | zrobione |
| T20, T21, T23 | T7.1, T7.2, T9.1 | rozbieg i G96, „skok F”, „o 2·rε za oś” | tabela paczki 2 | | zrobione w paczce 2 |

Poza raportem poprawione przy okazji: karta `g71-g70` („warstwami wzdłuż konturu”, a warstwy G71 są równoległe do osi Z)
i opis F6.2 w `CLAUDE.md` (rampa ma ok. 2°, nie 4°).

## Paczka 2: toczenie T4–T9 (11 lekcji)

Lekcje przepisane w całości według `docs/jezyk.md`, rachunków i programów pilnuje `tests/lekcje-t4-t9.test.ts`.

| ID | Plik | Przed | Po | Źródło | Status |
|---|---|---|---|---|---|
| T13 | `nauka/t4-1.ts` | punkt P „jedzie”, kształt „wychodzi przesunięty” | program podaje położenie teoretycznego wierzchołka P, a naroże dotyka fazy w innym miejscu: odchyłka kształtu 0,414 · rε | fanuc-0if-tokarka, rozdz. 5 | zrobione |
| T14 | `nauka/t4-2.ts` | numer kierunku bez warunku, skutki błędnych wpisów opisowo | T określa położenie P względem środka naroża w przyjętym układzie; skutki policzone (T2 zamiast T3 przy R0,4: średnice większe o 1,6 mm) | fanuc-0if-tokarka, rozdz. 5.2.2, s. 155–156 | zrobione |
| T15 | `nauka/t5-1.ts` | „cykl sam robi”, „pierwsza warstwa ma głębokość U” | zapis dwublokowy, typ I i II, F i S w konturze dopiero w G70, korekcja poza blokami P–Q; warstwy liczone od punktu początkowego, więc z X42 pierwsza ma 1 mm | fanuc-0if-tokarka, rozdz. 4.2.1, s. 53–63 | zrobione |
| T16 | `nauka/t5-2.ts` | „materiał długi i płytki” | naddatek rozłożony wzdłuż osi albo na promieniu, liczba przejść z założeniami; przed G70 korekcja G41, bo kontur biegnie w stronę czoła | fanuc-0if-tokarka, rozdz. 4.2.2 i 5.2.4 | zrobione |
| T17 | `nauka/t5-3.ts` | MID i FALX zawsze w promieniu, kontur w podprogramie od Z0 | dla MID decyduje `_ZSD[0]`, promień jest założeniem przykładu; kontur od Z2, jak w G71 | sinumerik-cycles (z fragmentu) | zrobione, FALX do weryfikacji |
| T18 | `nauka/t6-1.ts` | „wycofanie R łamie wiór”, krawędź noża bez nazwy | naroże odniesienia, rowek wybiegowy, wycofanie „ma ułatwić łamanie wióra” | fanuc-0if-tokarka, rozdz. 4.2.6; sandvik-rowki-zewnetrzne (z fragmentu) | zrobione |
| T19 | `nauka/t6-2.ts`, program wałka | wiertło „stoi”, „czubek”, S1200 (30 m/min) bez materiału wiertła | wiertło nieruchome obrotowo, wierzchołek, stożek ok. 0,3 · D; wiertło HSS-E ⌀8, S600 F0.08 (ok. 15 m/min) | hoffmann-hsse-8: 16 m/min dla stali do 1100 N/mm² | zrobione |
| T20 | `nauka/t7-1.ts` | gwint „nie da się” wykonać jednym przejściem, każde przejście zaczyna się w Z5, nóż przy G96 „nie trafi w zwój” | gwint jednokrotny, zwykle kilka przejść; początek przesuwa się z głębokością; przy zmiennych obrotach skok jest niewłaściwy; rozbieg 5 mm jako założenie; zatrzymanie posuwu zależy od sterowania | fanuc-0if-tokarka, rozdz. 4.2.7, s. 82–87 | zrobione |
| T21 | `nauka/t7-2.ts` | „skok F” dla G32 i G33, pięć przejść: drugie i trzecie z przekrojem 2,4 i 2,9 razy większym od pierwszego | Fanuc F, SINUMERIK K; sześć przejść z rozkładu producenta płytek; gwint wielokrotny Ph = z · P i kąt Q | sandvik-wzory-gwinty, fanuc-0if-tokarka, rozdz. 3.2 i 3.6 | zrobione |
| T22 | `nauka/t8-1.ts` | „L razy”, „przebieg” | wykonanie podprogramu, `M98 P3000 L3` albo `M98 P33000` zależnie od sterowania, końcowe położenie i kod modalny po powrocie | emco-fanuc-21mb, fanuc-0if-opis | zrobione |
| T23 | `nauka/t9-1.ts` | „przejechać za oś o 2 · rε” | punkt P mija oś o rε, w średnicy X = −2 · rε, przy kierunku ostrza 3 i wyłączonej korekcji; średnica w konturze typu I nie maleje | fanuc-0if-tokarka, rozdz. 4.2.1 | zrobione |

Decyzje Łukasza (2026-12-30): wiertło HSS-E ⌀8 z S600; sześć przejść G32 według Sandvik; naddatek 0,2 mm na stronę przy R0,4 zostaje,
a T5.1 podaje zalecenie producenta (co najmniej 2/3 promienia naroża); grafiki T5.1 (warstwy G71), T6.1 (naroże odniesienia), T7.1 (przejścia G76).

Przy okazji: walidator nie zgłasza już na tokarce uwagi o korekcji włączanej ruchem tylko w osi Z (w płaszczyźnie G18 to poprawny ruch),
program `kolnierz-g72` w galerii wykańcza piastę z G41, a karta G76 ma nową grafikę przejść.

## Odstępstwa od raportu

| ID | Uwaga z raportu | Decyzja | Powód |
|---|---|---|---|
| F07 | usunąć „25,4 razy mniejszy” | odrzucone | zdanie stoi obok liczb 2 mm i 50,8 mm i jest prawdziwe |
| sekcja 8, certyfikat | zmienić opis | odłożone | niewidoczny przy wyłączonych kontach, wróci razem z nimi |
| Labs | „M8” bez klasy nie oznacza 6H | odrzucone | ISO 965-1:1998, rozdz. 5.2: brak klasy przy gwincie wewnętrznym od M1,6 oznacza 6H |
| nazewnictwo | P jako skok, L = z · P jako „posuw śrubowy” | zmienione | norma i ZUT: Ph to skok, P to podziałka |

## Do weryfikacji

- Karty bez żadnego źródła (paczka 4): g15-g16, g22-g23, g31, g34, g43-4, g68-g69, g68-2-g53-1, m19, m41-m44, m48-m49, cycle800, traori.
- T17: FALX w CYCLE95 (promień czy średnica) i parametry CYCLE952 w danej wersji; M01 (wydanie normy przy Rz i λc).
- `/kalkulator/czas-obrobki`: czy dojazd po wymianie narzędzia nie jest liczony dwa razy (paczka 8).
- Źródła znane z fragmentów, nieotwarte w całości: `haas-g43`, `sandvik-rowki-zewnetrzne`, `_ZSD[0]` w `sinumerik-cycles`, jednostka prędkości w `hoffmann-hsse-8`.
- Wytaczanie w programie `kolnierz-g72` nadal bez korekcji promienia (paczka 8).
