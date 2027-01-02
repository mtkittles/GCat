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
| F09 | `nauka/f2-1.ts` | po M06 wrzeciono „jest zatrzymane” | „zwykle pozostaje zatrzymane” | bez nowego twierdzenia | zrobione, reszta poprawiona w paczce 3 |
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

## Paczka 3: P1 w gotowych lekcjach P, F0–F8, T0–T3

Poprawki punktowe, bez przepisywania lekcji. Pilnuje ich `tests/lekcje-p1.test.ts`.

| ID | Plik | Przed | Po | Źródło | Status |
|---|---|---|---|---|---|
| poza raportem | `nauka/f2-1.ts` | nawiertak T2: S1800 F100 (vc 34 m/min), a w F3.5, F5.1 i programie płytki S600 F36 | S600 F36 (11 m/min na fazce ⌀6), także w kontroli zadania | hoffmann-nawiertak-10, program płytki | zrobione |
| poza raportem | `nauka/podstawy.ts`, `nauka/f4-1.ts`, rysunki F4.1, `G43Side.tsx` | wiertło jako T2 i H2, a w programie płytki T2 to nawiertak | T3 i H3 (decyzja Łukasza) | program płytki | zrobione |
| P-02 | `nauka/podstawy.ts` | „wpisz go do rejestru” | do rejestru wpisuje się przesunięcie, położenie punktu W | bez nowego twierdzenia | zrobione |
| F01 | `nauka/f0-1.ts` | „odległość jest zawsze dodatnia”, wszystkie punkty mają dodatnie X i Y | odległość nie ma znaku; żaden punkt nie ma ujemnej współrzędnej | bez nowego twierdzenia | zrobione |
| F03 | `nauka/f0-3.ts` | brak przesunięcia wspólnego w tekście | uwaga o EXT, w kursie równym 0 | fanuc, rozdz. 1.6.3–1.6.4 | zrobione |
| F06 | `nauka/f1-3.ts` | „każda wartość jest przyrostem” | współrzędne X, Y, Z; F, S i numery rejestrów bez zmian | bez nowego twierdzenia | zrobione |
| F09 | `nauka/f2-1.ts`, `nauka/f2-2.ts` | po M06 wrzeciono „jest zatrzymane” | „zwykle pozostaje zatrzymane” | bez nowego twierdzenia | zrobione |
| F10 | `nauka/f2-2.ts` | „więcej obrotów” | większa prędkość obrotowa; vc na średnicy, na której narzędzie skrawa | hoffmann-nawiertak-10 | zrobione |
| F11 | `nauka/f2-3.ts`, rysunek `f23-fz` | h = fz w kierunku posuwu bez warunku | tylko przy kącie przystawienia 90°; nowa grafika ae i h | sandvik-kat-frezowanie, tungaloy-grubosc-wiora | zrobione |
| F12 | `nauka/f2-4.ts` | M09 „wyłącza chłodziwo” | wyłącza jego podawanie | bez nowego twierdzenia | zrobione, pęknięcia cieplne bez zmian |
| F14 | `nauka/f2-3.ts`, `f3-2.ts`, rysunki F1–F3 | „krawędź freza” o położeniu i o skrawaniu | obwód freza (położenie), ostrza (skrawanie) | bez nowego twierdzenia | zrobione |
| F16 | `nauka/f3-4.ts`, `f6-3.ts` | I, J jako „odległość” | różnica współrzędnych środka i punktu początkowego, ze znakiem | fanuc | zrobione |
| F19 | `nauka/f4-2.ts` | „ten sam program” frezem ⌀12 bez warunku | naroża wewnętrzne, łuk najazdu i parametry dla nowego freza | bez nowego twierdzenia | zrobione, strona G41 bez zmian |
| F20 | `nauka/f4-3.ts` | wejście dalej od naroża niż promień łuku | promień łuku i naddatek na sąsiedniej ścianie razem; nowa grafika | rachunek `src/lib/najazd-naroze.ts` | zrobione |
| F21 | `nauka/f5-1.ts` | „zawsze z tych samych ruchów” | proste wiercenie, cykl G81 | bez nowego twierdzenia | zrobione |
| F27, F28 | `nauka/f6-2.ts`, `f6-3.ts`, `f7-1.ts`, `f7-2.ts`, `buildup.ts`, rysunki F6 i F7 | spirala, kąt i promień spirali | linia śrubowa, kąt wejścia, promień toru, zwój; „spirala” raz jako nazwa warsztatowa i w programach; G90 przed M99, gdy program główny pracuje w G90 | decyzja Łukasza | zrobione |
| F30 | `nauka/f8-1.ts` | promień łuku większy niż promień freza | większy niż wartość w rejestrze D, z powodem | bez nowego twierdzenia | zrobione |
| T03 | `nauka/t0-3.ts` | „pomiar średnicy noża” w opisie strony, M i R bez rozróżnienia | korekcja X noża; R nie musi leżeć w M | sinumerik | zrobione |
| T07 | `nauka/t2-1.ts` | korekcja X „zwykle” jako średnica | zależy od ustawienia sterowania, sprawdzić przed poprawką | bez nowego twierdzenia | zrobione |
| T09 | `nauka/t2-3.ts` | grubość wióra przy G96 stała | przy stałym kącie przystawienia | bez nowego twierdzenia | zrobione |
| T12 | `nauka/t0-2.ts` | „R zawsze podaje promień” | w bloku łuku | bez nowego twierdzenia | zrobione |

## Paczka 4, część 1: karty układów współrzędnych, ustawień i ruchu

Piętnaście kart z 42. Pilnuje ich `tests/karty-uklady.test.ts`. Kolejne części: korekcje i cykle, wrzeciono i funkcje M, pięć osi.

| ID | Plik | Przed | Po | Źródło | Status |
|---|---|---|---|---|---|
| g01 | `kody/g01` | rampa 2–5° dla stali, do 15° dla aluminium; posuw zagłębiania 30–50% i zakresy posuwu w toczeniu bez źródła | 1–3° i 3–10° jak w F6.2 i w artykule o wejściu w materiał; wartości z katalogu i kalkulatora | helical-guidebook, s. 4–7 | zrobione |
| g02 | `kody/g02` | punkt startu, helisa, kąt rozwarcia, „obiega łuk” | punkt początkowy, linia śrubowa, kąt środkowy, ruch po łuku | bez nowego twierdzenia | zrobione |
| g09-g61-g64 | `kody/g09-g61-g64`, rysunek | „naroża wychodzą ostre” | ostry jest tor; promień freza i ugięcie zostają; G61–G64 zastępują się nawzajem | fanuc-30i-programowanie, rozdz. 5.4 | zrobione |
| g10 | `kody/g10` | „korekty i bazy”, przykład bez zastrzeżenia | przesunięcia i korekcje, G10 zmienia dane maszyny, P0 to przesunięcie wspólne, tabela wspólna i rozdzielona | fanuc-30i-programowanie, rozdz. 7.2; fanuc-0i-d-frezarka, rozdz. 6.8 | zrobione |
| g15-g16 | `kody/g15-g16` | bez źródła | biegun przy G90, G91 i G52, łuki z R | fanuc-0i-d-frezarka, rozdz. 4.1; sinumerik | zrobione |
| g17-g19 | `kody/g17-g19` | „domyślnie”, oś spirali, powtórzone słowo | stan po włączeniu zależny od sterowania, oś linii śrubowej | fanuc-30i-programowanie, rozdz. 7.4 | zrobione |
| g20-g21 | `kody/g20-g21` | „wszystkie współrzędne” | współrzędne liniowe i posuw, kąty w stopniach, jednostka przesunięć i korekcji, zapis w osobnym bloku | fanuc-30i-programowanie, rozdz. 8.2 | zrobione |
| g22-g23 | `kody/g22-g23`, rysunek | przykład z X < I, Y < J, Z < K; strefa „chroni uchwyt” | X > I, Y > J, Z > K; sprawdzany jest jeden punkt, zakaz wewnątrz albo na zewnątrz, alarm przed wejściem albo po nim | fanuc-30i-programowanie, rozdz. 6.3; sinumerik-a3 | zrobione |
| g27-g30, g28 | `kody/g27-g30`, `kody/g28` | „jedzie”, „odsyła”, zero detalu | przesuwa się, punkt zerowy przedmiotu; G29 na frezarce, wyłączenie korekcji przed G27 | fanuc-30i-programowanie, rozdz. 6.1 | zrobione |
| g52-g53 | `kody/g52-g53`, nowa grafika `g52-uklady` | G53 „tylko z G00 lub G01” | ruch szybki, wymiarowanie absolutne, wcześniej wyłączone korekcje; G52 działa w każdym układzie G54–G59, reset zależy od parametru | fanuc-30i-programowanie, rozdz. 7.1 i 7.3 | zrobione |
| g54-g59 | `kody/g54-g59`, rysunek | układy współrzędnych detalu, „załatwia rejestr” | układy współrzędnych przedmiotu, przesunięcie od M do W (nazwa: decyzja Łukasza, adres i tytuł w wyszukiwarce bez zmian) | fanuc-30i-programowanie, rozdz. 7.2 | zrobione |
| g68-g69 | `kody/g68-g69`, nowa grafika `g68-srodek` | bez źródła; ROT jako prosty odpowiednik | bez X i Y środkiem jest bieżąca pozycja, ruch absolutny po G69, zakazane kody (PS0412), inny środek obrotu w SINUMERIK | fanuc-0i-d-frezarka, rozdz. 6.10; sinumerik-frames | zrobione |
| g68-g69 | `src/lib/parser` | G68 bez X i Y obracał wokół zera, a w G55 wokół zera G54 | obrót w układzie przedmiotu, bez X i Y wokół bieżącej pozycji; 311 programów serwisu bez zmiany toru | jak wyżej, s. 224–225 | zrobione |
| g92 | `kody/g92`, rysunek | „nie ufaj wartościom G54”, tylko aktywny układ | przesunięcie dostają wszystkie układy G54–G59 | fanuc-30i-programowanie, rozdz. 7.2 | zrobione |
| g93 | `kody/g93` | „ile razy na minutę blok może się wykonać” | F = 1/t dla ruchu prostoliniowego, przy łuku posuw dzielony przez promień | fanuc-30i-programowanie, rozdz. 5.3 | zrobione |

## Paczka 4, część 2: karty korekcji i cykli

Dziesięć kart. Pilnuje ich `tests/karty-cykle.test.ts`.

| ID | Plik | Przed | Po | Źródło | Status |
|---|---|---|---|---|---|
| g33 | `kody/g33` | „gwintowanie”, start ruchu osi, „w Fanucu” | toczenie gwintu, rozpoczęcie ruchu w tym samym położeniu kątowym | bez nowego twierdzenia | zrobione |
| g34 | `kody/g34` | „gwintowanie ze zmiennym skokiem”, bez źródła | toczenie gwintu o zmiennym skoku, K ze znakiem, skok końcowy F + K · n, alarm PS0313; w SINUMERIK zamienione F i K | fanuc-0if-tokarka, rozdz. 3.3, s. 27–28; sinumerik-v1, s. 1321 | zrobione |
| g40-g42 | `kody/g40-g42` | G41 = współbieżne bez warunku, „dwa–trzy bloki do przodu”, „1,5 raza”, „lepsza powierzchnia, domyślny wybór” | warunek M03 i freza prawotnącego, zwykle trzy bloki (do ośmiu), ruch włączający dłuższy niż promień, PS0034 przy łuku, zmiana G41 na G42, kiedy pasuje inna średnica freza | fanuc-0i-d-frezarka, rozdz. 6.5–6.6; fanuc-0if-tokarka, rozdz. 5.2 | zrobione |
| g43-g49 | `kody/g43-g49` | brak informacji o G28, G30 i G53; G43 bez Z „nic nie zmienia” | te ruchy wyłączają korekcję w osi Z, działanie G43 bez Z zależy od parametru | fanuc-0i-d-frezarka, rozdz. 6.1, s. 119–127 | zrobione |
| g71-g70 | `kody/g71-g70` | opis „warstwami wzdłuż konturu”; przykład ze stożkiem bez korekcji promienia; G76 jako gwintowanie | warstwy równoległe do osi Z; G42 przed G70 jak w T5.1; typ I i II z pierwszego bloku konturu | fanuc-0if-tokarka, rozdz. 4.2, s. 53–63 | zrobione |
| g71-g70, uwaga Łukasza z 2.01.2027 | `kody/g71-g70`, lekcja T5.1 | karta podawała gotowy blok i tabelę adresów, bez wyjaśnienia P, Q i dwóch U i bez przykładów budowania konturu | P i Q jako numery bloków, dwa znaczenia U, budowanie konturu w pięciu krokach, trzy pełne programy (stopnie, promienie, otwór), dwie grafiki (`AdresyG71`, `KonturG71`), w T5.1 dwie sekcje i ćwiczenie „zapisz kontur” | fanuc-0if-tokarka, rozdz. 4.2, s. 53–64, i 4.2.8 (P i Q raz w programie) | zrobione |
| g76 | `kody/g76` | cykl gwintowania, „0,1–0,2 mm mniejsza” średnica czopa bez źródła | cykl toczenia gwintu, podziałka i skok rozdzielone, średnice według klasy tolerancji | iso965-1 w lekcji T7.1 | zrobione |
| g81-g83 | `kody/g81-g83` | „wycofanie wiórów”, „anulowanie”, G99 „domyślnie” | wycofanie wiertła, wyłączenie cyklu, G99 tam, gdzie nie ma przeszkód | bez nowego twierdzenia | zrobione |
| g82 | `kody/g82` | nawiertak S1800 F150, postój 9 obrotów | S600 F36 i P300 = trzy obroty, jak w F3.5 i w programie płytki; postój nie zmienia kształtu dna | fanuc-0i-d-frezarka, rozdz. 5.1, s. 47–48 | zrobione |
| g85-g86 | `kody/g85-g86`, rysunek | przykład karty G85 z ruchem G01 zamiast cyklu; naddatek 0,2–0,4 mm i posuw 0,05–0,12 mm/obr bez źródła; CYCLE86 jako odpowiednik G86 | przykład z cyklem G85; wartości z katalogu głowicy; CYCLE86 bliższy G76 | fanuc-0i-d-frezarka, rozdz. 5.1, s. 60–64 i 69–70 | zrobione |
| g90-g94-t | `kody/g90-g94-t` | stożek „różnica promieni” bez znaku, „koniec w Z” | R ze znakiem: promień na początku minus promień na końcu, współrzędna końcowa | bez nowego twierdzenia | zrobione |
| tabela kodów | `reference.json` | G82 prowadził do karty G81–G83; „gwintowanie” przy G32–G34 i G76 | G82 prowadzi do swojej karty; toczenie gwintu, korekcja promienia, wyłączenie cyklu | bez nowego twierdzenia | zrobione |

## Cykle tokarskie, PR 1 z 2: G72, G73, G90, G92, G94

Układ kart jak w G71/G70 (`docs/karty-kodow.md` §1a). Pilnują ich `tests/cykle-g72-g73.test.ts`, `tests/cykle-proste.test.ts` i `tests/g73-tokarka.test.ts`.

| ID | Plik | Przed | Po | Źródło | Status |
|---|---|---|---|---|---|
| g72 | `kody/g72`, lekcja T5.2 | opis i tabela adresów, bez artykułu; stożek w przykładzie bez korekcji promienia | dwa adresy W, kontur od uchwytu do czoła w czterech krokach, G41 przed G70, wybór między G71 a G72, trzy programy, dwie grafiki; w T5.2 grafika „Kontur blok po bloku” | fanuc-0itd-tokarka, rozdz. 4.2.2, s. 75–76 | zrobione |
| g73-t | nowa karta `kody/g73-t` | G73 na tokarce miał jedno zdanie na karcie frezarskiej | rachunek U, W i R z naddatku odkuwki, porównanie drogi noża z G71, ostrzeżenie przed pełnym prętem, dwa programy, dwie grafiki | fanuc-0itc-tokarka, rozdz. 13.2.3; haas-g73-tokarka | zrobione |
| g90-g94-t | `kody/g90-g94-t` | opis i tabela adresów, bez artykułu | jeden blok jako cztery ruchy, wartości modalne, rachunek R od punktu początkowego, gwint M30 × 1,5 w sześciu przejściach, trzy programy, dwie grafiki | fanuc-0itd-tokarka, rozdz. 4.1, s. 38–58; sandvik-wzory-gwinty | zrobione |
| symulator, G73 | `src/lib/parser` | na tokarce G73 był czytany jako wiercenie i zgłaszał brak Z i R | cykl powtarzania konturu: kolejne przejścia przybliżają się o U/(R − 1) i W/(R − 1) | fanuc-0itc-tokarka; haas-g73-tokarka | zrobione |
| symulator, R w G90, G92, G94 | `src/lib/parser` | R znikało w następnych blokach, więc drugie przejście stożka było walcem | X, Z i R są modalne do zmiany kodu ruchu; tory dotychczasowych programów tokarskich bez zmiany | fanuc-0itd-tokarka, s. 57 | zrobione |
| tabela kodów | `reference.json`, podpowiedzi edytora | G73, G90, G92 i G94 bez znaczenia tokarskiego albo w jednym wierszu | osobny wiersz dla tokarki z odnośnikiem do właściwej karty | bez nowego twierdzenia | zrobione |

## Odstępstwa od raportu

| ID | Uwaga z raportu | Decyzja | Powód |
|---|---|---|---|
| F07 | usunąć „25,4 razy mniejszy” | odrzucone | zdanie stoi obok liczb 2 mm i 50,8 mm i jest prawdziwe |
| sekcja 8, certyfikat | zmienić opis | odłożone | niewidoczny przy wyłączonych kontach, wróci razem z nimi |
| Labs | „M8” bez klasy nie oznacza 6H | odrzucone | ISO 965-1:1998, rozdz. 5.2: brak klasy przy gwincie wewnętrznym od M1,6 oznacza 6H |
| nazewnictwo | P jako skok, L = z · P jako „posuw śrubowy” | zmienione | norma i ZUT: Ph to skok, P to podziałka |

## Do weryfikacji

- Karty bez żadnego źródła (dalsze części paczki 4): g31, g43-4, g68-2-g53-1, m00-m01, m19, m41-m44, m48-m49, cycle800, traori.
- Nagłówek kursu zostaje jako `G21 G90 G94 G17` w jednej linii (decyzja Łukasza z 2.01.2027). Karta G20/G21 mówi, że instrukcja Fanuc podaje G20 i G21 w osobnym bloku.
- `sinumerik-a3` znane z fragmentów, strony nie otwarto.
- T17: FALX w CYCLE95 (promień czy średnica) i parametry CYCLE952 w danej wersji; M01 (wydanie normy przy Rz i λc).
- `/kalkulator/czas-obrobki`: czy dojazd po wymianie narzędzia nie jest liczony dwa razy (paczka 8).
- Źródła znane z fragmentów, nieotwarte w całości: `haas-g43`, `sandvik-rowki-zewnetrzne`, `_ZSD[0]` w `sinumerik-cycles`, jednostka prędkości w `hoffmann-hsse-8`.
- „Spirala” w opisach innych programów galerii, kart, haseł i Technologii: paczki 4–6 i 8.
- `sinumerik-v1` (G34, G35), `fanuc-0itc-tokarka` i `haas-g73-tokarka` (G73 na tokarce) znane z fragmentów.
- Symulator nie ma półfabrykatu o kształcie odkuwki, karta G73 pokazuje pełny pręt i mówi o tym w tekście.
- Nawiertaki w galerii programów mają S1900–S2500 i F150, a kurs S600 F36 dla 1.4301: sprawdzić materiał każdego programu (paczka 8).
- Symulator nie ma wytaczadła na frezarce: w programach z G85 i G76 pokazuje frez walcowy (osobna decyzja, zmiana w symulatorze).
- Wytaczanie w programie `kolnierz-g72` nadal bez korekcji promienia (paczka 8).
