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
| T20, T21, T23 | T7.1, T7.2, T9.1 | rozbieg i G96, „skok F”, „o 2·rε za oś” | | | w paczce 2 |

Poza raportem poprawione przy okazji: karta `g71-g70` („warstwami wzdłuż konturu”, a warstwy G71 są równoległe do osi Z)
i opis F6.2 w `CLAUDE.md` (rampa ma ok. 2°, nie 4°).

## Odstępstwa od raportu

| ID | Uwaga z raportu | Decyzja | Powód |
|---|---|---|---|
| F07 | usunąć „25,4 razy mniejszy” | odrzucone | zdanie stoi obok liczb 2 mm i 50,8 mm i jest prawdziwe |
| sekcja 8, certyfikat | zmienić opis | odłożone | niewidoczny przy wyłączonych kontach, wróci razem z nimi |
| Labs | „M8” bez klasy nie oznacza 6H | odrzucone | ISO 965-1:1998, rozdz. 5.2: brak klasy przy gwincie wewnętrznym od M1,6 oznacza 6H |
| nazewnictwo | P jako skok, L = z · P jako „posuw śrubowy” | zmienione | norma i ZUT: Ph to skok, P to podziałka |

## Do weryfikacji

- Karty bez żadnego źródła (paczka 4): g15-g16, g22-g23, g31, g34, g43-4, g68-g69, g68-2-g53-1, m19, m41-m44, m48-m49, cycle800, traori.
- T17 (CYCLE95 i CYCLE952, wersja cyklu), M01 (wydanie normy przy Rz i λc).
- `/kalkulator/czas-obrobki`: czy dojazd po wymianie narzędzia nie jest liczony dwa razy (paczka 8).
- Źródło `haas-g43`: potwierdzone fragmentami, strony nie otwarto w całości.
