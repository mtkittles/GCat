# GCat: mapa strony

Plik generowany poleceniem `npm run mapa` (skrypt `scripts/mapa-strony.ts`). Nie poprawiaj go ręcznie. Adresy dopisuje się do `https://gcat.pl`.

## W liczbach

| Co | Ile |
|---|---|
| Strony publiczne w drzewku | 443 |
| Lekcje | 33 frezowanie, 26 toczenie |
| Karty kodów | 55, w tym 25 krótkich (bez pełnego artykułu) |
| Artykuły Technologii | 76 w 9 działach |
| Artykuły Pomiaru i jakości | 16 w 4 działach |
| Artykuły ze stanem „szkic” | 92 z 92 |
| Zadania, gotowe programy | 17, 42 |
| Hasła słownika, fiszki | 93, 228 |
| Wpisy Labs | 2 i doświadczenie R10 |
| Źródła w rejestrze | 605 |

## Drzewko

### Strona główna i strony wspólne

```text
├── Pulpit, strona główna  →  /
│   ├── Wybór działu: trzy karty
│   ├── Jeden detal, od rysunku do pomiaru
│   ├── Zobacz, zanim przeczytasz: pole tolerancji, rzutowanie
│   ├── Policz i sprawdź od razu: kod, obroty, odchyłka pozycji
│   ├── Program, zanim trafi na maszynę
│   ├── Nowe artykuły
│   └── Od czego zacząć i reszta serwisu
├── Kalkulator: frezowanie, toczenie, wiercenie, gwintowanie  →  /kalkulator
│   ├── Wiertło pod gwint  →  /kalkulator/otwor-pod-gwint
│   ├── Kalkulator czasu obróbki  →  /kalkulator/czas-obrobki
│   ├── Kalkulator pasowań ISO 286  →  /kalkulator/pasowania
│   ├── Kalkulator ugięcia  →  /kalkulator/ugiecie
│   ├── Kalkulator rozszerzalności cieplnej  →  /kalkulator/rozszerzalnosc
│   ├── Kalkulator cieczy obróbkowej  →  /kalkulator/ciecz
│   ├── Karta kontroli cieczy  →  /kalkulator/ciecz/karta
│   └── Kalkulator trwałości ostrza  →  /kalkulator/trwalosc
├── Słownik CNC (93 haseł)  →  /slownik
│   ├── 3+2 (obróbka pozycjonowana)  →  /slownik/3-2-obrobka-pozycjonowana
│   ├── 4. oś  →  /slownik/4-os
│   ├── Adres  →  /slownik/adres
│   ├── ae — szerokość skrawania  →  /slownik/ae-szerokosc-skrawania
│   ├── ap — głębokość skrawania  →  /slownik/ap-glebokosc-skrawania
│   ├── Blok  →  /slownik/blok
│   ├── Blok bezpiecznego startu  →  /slownik/blok-bezpiecznego-startu
│   ├── CAM (program z modelu 3D)  →  /slownik/cam-program-z-modelu-3d
│   ├── Cykl stały  →  /slownik/cykl-staly
│   ├── Docisk  →  /slownik/docisk
│   ├── Bicie narzędzia  →  /slownik/bicie-narzedzia
│   ├── Faza  →  /slownik/faza
│   ├── Frezowanie przeciwbieżne  →  /slownik/frezowanie-przeciwbiezne
│   ├── Frezowanie współbieżne  →  /slownik/frezowanie-wspolbiezne
│   ├── Funkcja modalna  →  /slownik/funkcja-modalna
│   ├── fz — posuw na ostrze  →  /slownik/fz-posuw-na-ostrze
│   ├── Głowica rewolwerowa  →  /slownik/glowica-rewolwerowa
│   ├── Grupa modalna  →  /slownik/grupa-modalna
│   ├── Gwintowanie sztywne  →  /slownik/gwintowanie-sztywne
│   ├── Interpolacja  →  /slownik/interpolacja
│   ├── Interpolacja śrubowa  →  /slownik/interpolacja-srubowa
│   ├── Kąt przystawienia  →  /slownik/kat-przystawienia
│   ├── kc — właściwy opór skrawania  →  /slownik/kc-wlasciwy-opor-skrawania
│   ├── Kierunek ostrza  →  /slownik/kierunek-ostrza
│   ├── Kieszeń  →  /slownik/kieszen
│   ├── Kinematyka stół–stół  →  /slownik/kinematyka-stol-stol
│   ├── Kolizja  →  /slownik/kolizja
│   ├── Komentarz w programie  →  /slownik/komentarz-w-programie
│   ├── Korekcja promienia  →  /slownik/kompensacja-promienia
│   ├── Konik  →  /slownik/konik
│   ├── Kontur  →  /slownik/kontur
│   ├── Korekcja długości  →  /slownik/korekcja-dlugosci
│   ├── Kropka dziesiętna  →  /slownik/kropka-dziesietna
│   ├── Limit obrotów  →  /slownik/limit-obrotow
│   ├── Makro  →  /slownik/makro
│   ├── Naddatek  →  /slownik/naddatek
│   ├── Nakrój gwintownika  →  /slownik/nakroj-gwintownika
│   ├── Nawiertak  →  /slownik/nawiertak
│   ├── Numer bloku  →  /slownik/numer-bloku
│   ├── Obróbka wykańczająca  →  /slownik/obrobka-wykanczajaca
│   ├── Obróbka zgrubna  →  /slownik/obrobka-zgrubna
│   ├── Oprawka kompensacyjna  →  /slownik/oprawka-kompensacyjna
│   ├── Optional Stop  →  /slownik/optional-stop
│   ├── Płaszczyzna obróbki  →  /slownik/plaszczyzna-obrobki
│   ├── Płaszczyzna R  →  /slownik/plaszczyzna-r
│   ├── Płytka skrawająca  →  /slownik/plytka-skrawajaca
│   ├── Pocienianie wióra  →  /slownik/pocienianie-wiora
│   ├── Podprogram  →  /slownik/podprogram
│   ├── Pomijanie bloku  →  /slownik/pomijanie-bloku
│   ├── Postój  →  /slownik/postoj
│   ├── Posuw minutowy  →  /slownik/posuw-minutowy
│   ├── Posuw na obrót  →  /slownik/posuw-na-obrot
│   ├── Potencjometr korekty  →  /slownik/potencjometr-korekty
│   ├── Pozycja maszynowa  →  /slownik/pozycja-maszynowa
│   ├── Półfabrykat  →  /slownik/polfabrykat
│   ├── Programowanie średnicowe  →  /slownik/programowanie-srednicowe
│   ├── Promień naroża płytki  →  /slownik/promien-naroza-plytki
│   ├── Przejście  →  /slownik/przejscie
│   ├── Punkt pośredni  →  /slownik/punkt-posredni
│   ├── Punkt referencyjny  →  /slownik/punkt-referencyjny
│   ├── Reguła prawej dłoni  →  /slownik/regula-prawej-dloni
│   ├── Rejestr korekcji  →  /slownik/rejestr-korekcji
│   ├── Chropowatość — Rt, Ra, Rz  →  /slownik/rz-chropowatosc
│   ├── Skok gwintu  →  /slownik/skok-gwintu
│   ├── Sonda pomiarowa  →  /slownik/sonda-pomiarowa
│   ├── Stała prędkość skrawania  →  /slownik/stala-predkosc-skrawania
│   ├── TCP (sterowanie wierzchołkiem narzędzia)  →  /slownik/tcp-sterowanie-wierzcholkiem-narzedzia
│   ├── Układ lokalny  →  /slownik/uklad-lokalny
│   ├── Układ współrzędnych  →  /slownik/uklad-wspolrzednych
│   ├── vc — prędkość skrawania  →  /slownik/vc-predkosc-skrawania
│   ├── Wejście po rampie  →  /slownik/wejscie-po-rampie
│   ├── Wejście w materiał  →  /slownik/wejscie-w-material
│   ├── Wiercenie z wycofaniem  →  /slownik/wiercenie-z-wycofaniem
│   ├── Wiór  →  /slownik/wior
│   ├── Wybieg gwintu  →  /slownik/wybieg-gwintu
│   ├── Wysokość bezpieczna  →  /slownik/wysokosc-bezpieczna
│   ├── Zaokrąglenie naroża  →  /slownik/zaokraglenie-naroza
│   ├── Zero detalu  →  /slownik/zero-detalu
│   ├── Zero maszyny  →  /slownik/zero-maszyny
│   ├── System kodów G  →  /slownik/system-kodow-g
│   ├── n — obroty wrzeciona  →  /slownik/n-obroty-wrzeciona
│   ├── Tc — czas skrawania  →  /slownik/tc-czas-skrawania
│   ├── Q — wydajność skrawania  →  /slownik/q-wydajnosc-skrawania
│   ├── Pc — moc skrawania  →  /slownik/pc-moc-skrawania
│   ├── Wysięg narzędzia  →  /slownik/wysieg-narzedzia
│   ├── HSS — stal szybkotnąca  →  /slownik/hss-stal-szybkotnaca
│   ├── Węglik spiekany  →  /slownik/weglik-spiekany
│   ├── Powłoka CVD i PVD  →  /slownik/powloka-cvd-i-pvd
│   ├── VB — zużycie przyłożenia  →  /slownik/vb-zuzycie-przylozenia
│   ├── Kąt natarcia  →  /slownik/kat-natarcia
│   ├── Kąt przyłożenia  →  /slownik/kat-przylozenia
│   ├── Mc — moment skrawania  →  /slownik/mc-moment-skrawania
│   └── De — średnica efektywna  →  /slownik/de-srednica-efektywna
├── Fiszki (228 kart: Słownik, Wzory, Kody G i M)  →  /fiszki
├── Wyszukiwarka  →  /szukaj
├── GCat Labs  →  /labs
│   ├── Toczenie stali nierdzewnej 1.4301: co się zmienia względem stali konstrukcyjnej  →  /labs/toczenie-stali-nierdzewnej
│   ├── Wiertło pod gwint: dlaczego M8 to 6,8, a nie 6,6 ani 7,0  →  /labs/wiertlo-pod-gwint
│   └── Doświadczenie R10  →  /labs/r10
├── Twój postęp  →  /konto
├── Bibliografia  →  /bibliografia
├── Regulamin  →  /regulamin
└── Polityka prywatności  →  /polityka-prywatnosci
```

### Obszar 1: Programowanie CNC

```text
├── Nauka  →  /nauka
│   ├── Plan na 7 dni  →  /nauka/start
│   ├── Frezowanie (33 z 33 lekcji)  →  /nauka/frezowanie
│   │   ├── P. Podstawy
│   │   │   ├── FP.1 Obrabiarka i jej ruchy  →  /nauka/frezowanie/p-1-obrabiarka-i-ruchy
│   │   │   ├── FP.2 Zespół narzędziowy  →  /nauka/frezowanie/p-2-zespol-narzedziowy
│   │   │   └── FP.3 Ustawienie przedmiotu  →  /nauka/frezowanie/p-3-ustawienie-przedmiotu
│   │   ├── F0. Maszyna
│   │   │   ├── F0.1 Układ współrzędnych frezarki  →  /nauka/frezowanie/f0-1-uklad-wspolrzednych
│   │   │   ├── F0.2 Punkty charakterystyczne: M, R i W  →  /nauka/frezowanie/f0-2-punkty-zerowe
│   │   │   └── F0.3 G54–G59: przesunięcie punktu zerowego  →  /nauka/frezowanie/f0-3-przesuniecia-g54-g59
│   │   ├── F1. Struktura programu
│   │   │   ├── F1.1 Blok, słowo i adres  →  /nauka/frezowanie/f1-1-blok-slowo-adres
│   │   │   ├── F1.2 Modalność  →  /nauka/frezowanie/f1-2-modalnosc
│   │   │   ├── F1.3 G90, G91: wymiary absolutne i przyrostowe  →  /nauka/frezowanie/f1-3-g90-g91
│   │   │   ├── F1.4 G21, G17: jednostki i płaszczyzna pracy  →  /nauka/frezowanie/f1-4-jednostki-plaszczyzny
│   │   │   └── F1.5 Blok startowy i koniec programu  →  /nauka/frezowanie/f1-5-blok-startowy-koniec
│   │   ├── F2. Wrzeciono i narzędzie
│   │   │   ├── F2.1 T, M06: wymiana narzędzia  →  /nauka/frezowanie/f2-1-wymiana-narzedzia
│   │   │   ├── F2.2 S, M03, M04, M05: obroty wrzeciona  →  /nauka/frezowanie/f2-2-obroty-s-m03
│   │   │   ├── F2.3 F, G94: posuw  →  /nauka/frezowanie/f2-3-posuw-f-g94
│   │   │   └── F2.4 M08, M09: chłodziwo  →  /nauka/frezowanie/f2-4-chlodziwo-m08-m09
│   │   ├── F3. Ruchy
│   │   │   ├── F3.1 G00: ruch szybki  →  /nauka/frezowanie/f3-1-g00-ruch-szybki
│   │   │   ├── F3.2 G01: interpolacja liniowa  →  /nauka/frezowanie/f3-2-g01-interpolacja-liniowa
│   │   │   ├── F3.3 G02, G03: łuk z promieniem R  →  /nauka/frezowanie/f3-3-g02-g03-promien-r
│   │   │   ├── F3.4 G02, G03: łuk ze środkiem I, J  →  /nauka/frezowanie/f3-4-luki-i-j
│   │   │   └── F3.5 G04: postój  →  /nauka/frezowanie/f3-5-g04-postoj
│   │   ├── F4. Korekcje
│   │   │   ├── F4.1 G43: korekcja długości  →  /nauka/frezowanie/f4-1-g43-korekcja-dlugosci
│   │   │   ├── F4.2 G41, G42, G40: korekcja promienia  →  /nauka/frezowanie/f4-2-g41-g42-korekcja-promienia
│   │   │   └── F4.3 Najazd i odjazd od konturu  →  /nauka/frezowanie/f4-3-najazd-odjazd
│   │   ├── F5. Cykle wiercenia
│   │   │   ├── F5.1 G81, G82: wiercenie i nawiercanie  →  /nauka/frezowanie/f5-1-g81-g82
│   │   │   ├── F5.2 G83, G73: wiercenie z wycofaniem  →  /nauka/frezowanie/f5-2-g83-g73
│   │   │   ├── F5.3 G84: gwintowanie  →  /nauka/frezowanie/f5-3-g84-gwintowanie
│   │   │   └── F5.4 G98, G99, G80: powrót i koniec cyklu  →  /nauka/frezowanie/f5-4-g98-g99-g80
│   │   ├── F6. Planowanie i kieszenie
│   │   │   ├── F6.1 Planowanie głowicą  →  /nauka/frezowanie/f6-1-planowanie
│   │   │   ├── F6.2 Kieszeń prostokątna  →  /nauka/frezowanie/f6-2-kieszen-prostokatna
│   │   │   └── F6.3 Kieszeń okrągła  →  /nauka/frezowanie/f6-3-kieszen-okragla
│   │   ├── F7. Podprogramy
│   │   │   ├── F7.1 M98, M99: podprogram  →  /nauka/frezowanie/f7-1-m98-m99
│   │   │   └── F7.2 SINUMERIK: podprogramy i parametry  →  /nauka/frezowanie/f7-2-podprogramy-sinumerik
│   │   └── F8. Zadanie końcowe
│   │       └── F8.1 Zadanie końcowe: nowa płytka  →  /nauka/frezowanie/f8-1-zadanie-koncowe-plytka
│   └── Toczenie (26 z 26 lekcji)  →  /nauka/toczenie
│       ├── P. Podstawy
│       │   ├── TP.1 Obrabiarka i jej ruchy  →  /nauka/toczenie/p-1-obrabiarka-i-ruchy
│       │   ├── TP.2 Zespół narzędziowy  →  /nauka/toczenie/p-2-zespol-narzedziowy
│       │   └── TP.3 Ustawienie przedmiotu  →  /nauka/toczenie/p-3-ustawienie-przedmiotu
│       ├── T0. Maszyna
│       │   ├── T0.1 Układ współrzędnych tokarki  →  /nauka/toczenie/t0-1-uklad-wspolrzednych-tokarki
│       │   ├── T0.2 Programowanie średnicowe  →  /nauka/toczenie/t0-2-programowanie-srednicowe
│       │   └── T0.3 Punkt zerowy przedmiotu i położenie głowicy  →  /nauka/toczenie/t0-3-zero-przedmiotu-glowica
│       ├── T1. Struktura programu
│       │   ├── T1.1 Blok, adres i modalność  →  /nauka/toczenie/t1-1-blok-adres-modalnosc
│       │   ├── T1.2 X, Z, U, W: wymiary absolutne i przyrostowe  →  /nauka/toczenie/t1-2-g90-g91-u-w
│       │   └── T1.3 Blok startowy tokarki i koniec programu  →  /nauka/toczenie/t1-3-blok-startowy-tokarki
│       ├── T2. Wrzeciono i narzędzie
│       │   ├── T2.1 T0101: nóż i jego korekcja  →  /nauka/toczenie/t2-1-narzedzie-t0101
│       │   ├── T2.2 G96, G97, G50: obroty wrzeciona  →  /nauka/toczenie/t2-2-g96-g97-limit-obrotow
│       │   └── T2.3 G99, G95: posuw na obrót  →  /nauka/toczenie/t2-3-posuw-na-obrot
│       ├── T3. Ruchy
│       │   ├── T3.1 G00: ruch szybki na tokarce  →  /nauka/toczenie/t3-1-g00-ruch-szybki
│       │   ├── T3.2 G01: przejścia zgrubne i kontur z fazami  →  /nauka/toczenie/t3-2-g01-fazy-promienie
│       │   └── T3.3 G02, G03: łuki na tokarce  →  /nauka/toczenie/t3-3-g02-g03-glowica
│       ├── T4. Korekcja promienia ostrza
│       │   ├── T4.1 G41, G42, G40: korekcja promienia ostrza  →  /nauka/toczenie/t4-1-g41-g42-tokarka
│       │   └── T4.2 Kierunek ostrza: R i T w tabeli korekcji  →  /nauka/toczenie/t4-2-kierunek-ostrza
│       ├── T5. Cykle zgrubne
│       │   ├── T5.1 G71, G70: cykl zgrubny i wykańczający  →  /nauka/toczenie/t5-1-g71-g70
│       │   ├── T5.2 G72: przejścia poprzeczne  →  /nauka/toczenie/t5-2-g72-planowanie
│       │   └── T5.3 CYCLE95: obróbka konturu na SINUMERIK  →  /nauka/toczenie/t5-3-cycle95-sinumerik
│       ├── T6. Rowki i wiercenie osiowe
│       │   ├── T6.1 G75: toczenie rowków  →  /nauka/toczenie/t6-1-g75-rowki
│       │   └── T6.2 G74: wiercenie w osi  →  /nauka/toczenie/t6-2-g74-wiercenie-osiowe
│       ├── T7. Toczenie gwintu
│       │   ├── T7.1 G76: cykl toczenia gwintu  →  /nauka/toczenie/t7-1-g76-gwintowanie
│       │   └── T7.2 G32, G33: jedno przejście gwintu  →  /nauka/toczenie/t7-2-g32-g33
│       ├── T8. Podprogramy
│       │   └── T8.1 M98, M99: podprogram na tokarce  →  /nauka/toczenie/t8-1-podprogramy-tokarka
│       └── T9. Zadanie końcowe
│           └── T9.1 Zadanie końcowe: nowy wałek  →  /nauka/toczenie/t9-1-zadanie-koncowe-walek
├── Kody G i M (55 kart)  →  /kody
│   ├── Ruch
│   │   ├── G00: Ruch szybki (pozycjonowanie)  →  /kody/g00
│   │   ├── G01: Interpolacja liniowa  →  /kody/g01
│   │   └── G02 G03: Interpolacja kołowa CW i CCW  →  /kody/g02
│   ├── Pomocnicze
│   │   ├── G04: Postój czasowy  →  /kody/g04
│   │   ├── G22 G23: Strefy zabronione (karta krótka)  →  /kody/g22-g23
│   │   ├── G27 G29 G30: Punkty referencyjne: sprawdzenie, powrót, drugi punkt (karta krótka)  →  /kody/g27-g30
│   │   ├── G28: Powrót do punktu referencyjnego  →  /kody/g28
│   │   └── G31: Pomiar sondą (skip) (karta krótka)  →  /kody/g31
│   ├── Ustawienia
│   │   ├── G09 G61 G64: Dokładne zatrzymanie i tryb ciągły (karta krótka)  →  /kody/g09-g61-g64
│   │   ├── G10: Zapis przesunięć i korekcji z programu (karta krótka)  →  /kody/g10
│   │   ├── G15 G16: Współrzędne biegunowe (karta krótka)  →  /kody/g15-g16
│   │   ├── G17 G18 G19: Wybór płaszczyzny  →  /kody/g17-g19
│   │   ├── G20 G21: Cale / milimetry  →  /kody/g20-g21
│   │   ├── G52 G53: Układ lokalny i współrzędne maszynowe  →  /kody/g52-g53
│   │   ├── G54–G59: Układy współrzędnych przedmiotu  →  /kody/g54-g59
│   │   ├── G68 G69: Obrót układu współrzędnych  →  /kody/g68-g69
│   │   ├── G90 G91: Wymiarowanie absolutne / przyrostowe  →  /kody/g90-g91
│   │   ├── G92: Ustawienie układu współrzędnych / limit obrotów  →  /kody/g92
│   │   ├── G93: Posuw w odwrotności czasu (karta krótka)  →  /kody/g93
│   │   └── G94 G95: Jednostka posuwu  →  /kody/g94-g95
│   ├── Cykle
│   │   ├── G33 G32: Toczenie gwintu jednym przejściem  →  /kody/g33
│   │   ├── G34: Toczenie gwintu o zmiennym skoku (karta krótka)  →  /kody/g34
│   │   ├── G71 G70: Cykle toczenia zgrubnego i wykańczającego  →  /kody/g71-g70
│   │   ├── G72: Cykl zgrubny planowania (tokarka) (karta krótka)  →  /kody/g72
│   │   ├── G73: Wiercenie z łamaniem wióra  →  /kody/g73
│   │   ├── G74: Gwintowanie lewe (frezarka) / cykl czołowy (tokarka) (karta krótka)  →  /kody/g74
│   │   ├── G75: Cykl rowkowania (tokarka) (karta krótka)  →  /kody/g75
│   │   ├── G76 G87 G88 G89: Wytaczanie dokładne i specjalne (frezarka) (karta krótka)  →  /kody/g76-g89
│   │   ├── G76: Cykl toczenia gwintu (tokarka)  →  /kody/g76
│   │   ├── G80 G81 G83: Cykle wiercenia  →  /kody/g81-g83
│   │   ├── G82: Wiercenie z postojem na dnie  →  /kody/g82
│   │   ├── G84: Gwintowanie gwintownikiem  →  /kody/g84
│   │   ├── G85 G86: Cykle wytaczania  →  /kody/g85-g86
│   │   ├── G90 G92 G94 (tokarka): Proste cykle tokarskie (system A) (karta krótka)  →  /kody/g90-g94-t
│   │   └── G98 G99: Poziom powrotu w cyklu (frezarka) / jednostka posuwu (tokarka)  →  /kody/g98-g99
│   ├── Korekcje
│   │   ├── G40 G41 G42: Korekcja promienia narzędzia  →  /kody/g40-g42
│   │   └── G43 G44 G49: Korekcja długości narzędzia  →  /kody/g43-g49
│   ├── Wrzeciono
│   │   ├── G50: Ograniczenie obrotów i ustawienie układu (tokarka)  →  /kody/g50
│   │   └── G96 G97: Stała prędkość skrawania  →  /kody/g96-g97
│   ├── Podprogramy
│   │   └── G65 G66 G67: Wywołanie makra (karta krótka)  →  /kody/g65-g67
│   ├── Funkcje M
│   │   ├── M00 M01: Zatrzymanie programu i zatrzymanie warunkowe (karta krótka)  →  /kody/m00-m01
│   │   ├── M03 M04 M05: Wrzeciono  →  /kody/m03-m05
│   │   ├── M06: Zmiana narzędzia (karta krótka)  →  /kody/m06
│   │   ├── M07 M08 M09: Chłodziwo  →  /kody/m08-m09
│   │   ├── M19: Orientacja wrzeciona (karta krótka)  →  /kody/m19
│   │   ├── M29: Gwintowanie sztywne (karta krótka)  →  /kody/m29
│   │   ├── M30 M02: Koniec programu  →  /kody/m30
│   │   ├── M41 M42 M43 M44: Zakresy przełożeń wrzeciona (karta krótka)  →  /kody/m41-m44
│   │   ├── M48 M49: Blokada potencjometrów korekcji (karta krótka)  →  /kody/m48-m49
│   │   └── M98 M99: Podprogramy  →  /kody/m98-m99
│   └── Wieloosiowe
│       ├── A B C: Osie obrotowe A, B, C (4. i 5. oś) (karta krótka)  →  /kody/osie-abc
│       ├── G68.2 G53.1: Płaszczyzna pochylona (3+2) (karta krótka)  →  /kody/g68-2-g53-1
│       ├── G43.4: TCP — sterowanie wierzchołkiem narzędzia (karta krótka)  →  /kody/g43-4
│       ├── CYCLE800: Obrót płaszczyzny obróbki (Sinumerik) (karta krótka)  →  /kody/cycle800
│       └── TRAORI TRAFOOF: Transformacja 5-osiowa (Sinumerik) (karta krótka)  →  /kody/traori
├── Symulator 2D/3D  →  /symulator
├── Zadania (17)  →  /zadania
│   ├── Pierwszy ruch: popraw jeden wymiar  →  /zadania/pierwszy-ruch
│   ├── Prostokąt 80×50  →  /zadania/prostokat
│   ├── Prostokąt z zaokrąglonymi narożnikami  →  /zadania/prostokat-zaokraglony
│   ├── Cztery otwory cyklem stałym  →  /zadania/otwory-cykl
│   ├── Otwór głęboki z odprowadzeniem wióra  →  /zadania/wiercenie-glebokie
│   ├── Rząd rowków przyrostowo  →  /zadania/przyrostowo
│   ├── Wałek stopniowy  →  /zadania/walek-stopniowy
│   ├── Wałek z fazą i zaokrągleniem  →  /zadania/walek-zaokraglenie
│   ├── Kieszeń prostokątna dwoma przejściami  →  /zadania/kieszen
│   ├── Kontur z kompensacją promienia  →  /zadania/kompensacja
│   ├── Cztery gwinty M8 z otworami  →  /zadania/gwintowanie
│   ├── Wejście po helisie  →  /zadania/helisa
│   ├── Trzy rowki podprogramem  →  /zadania/podprogram
│   ├── Planowanie powierzchni  →  /zadania/planowanie
│   ├── Planowanie czoła i faza  →  /zadania/toczenie-czolo
│   ├── Zgrubne przejścia wałka  →  /zadania/toczenie-zgrubne
│   └── Kompletny program wielonarzędziowy  →  /zadania/program-pelny
└── Gotowe programy (42)  →  /programy
    ├── Płyty i korpusy
    │   ├── Płytka przewodnia GCat  →  /programy/plytka-gcat
    │   ├── Płyta przyłączeniowa — 9 narzędzi  →  /programy/plyta-przylaczeniowa
    │   ├── Korpus — pełna obróbka  →  /programy/korpus-pelny
    │   ├── Korpus — 4 narzędzia  →  /programy/korpus-4
    │   ├── Płytka z gwintami M10  →  /programy/plytka-m10
    │   ├── Kołnierz z otworami na okręgu  →  /programy/kolnierz-okragly
    │   ├── Gwint wewnętrzny M24×2 frezem  →  /programy/gwint-frezem
    │   ├── Płytka z rowkiem wpustowym, otworami i fazą  →  /programy/wpust-faza
    │   └── Tabliczka znamionowa z grawerem  →  /programy/tabliczka-grawer
    ├── 4 i 5 osi
    │   ├── Kostka na 4. osi — cztery ściany  →  /programy/kostka-os-a
    │   ├── Wałek na 4. osi — płaszczyzny, rowek śrubowy, otwory  →  /programy/walek-4-os
    │   ├── Korpus 3+2 i 5 osi: skos, otwory, rowek, faza z TCP (Fanuc)  →  /programy/plaszczyzna-g68-2
    │   └── Korpus 3+2 i 5 osi: CYCLE800 i TRAORI (Sinumerik)  →  /programy/cycle800-sinumerik
    ├── Programy z CAM
    │   ├── Forma z powierzchnią swobodną (program z CAM)  →  /programy/cam-forma
    │   └── Kopuła 5-osiowa z TCP (program z CAM)  →  /programy/cam-kopula-5osi
    ├── Wałki i tuleje
    │   ├── Wałek stopniowany GCat  →  /programy/walek-gcat
    │   ├── Wałek stopniowany — gwint M24, trzy rowki, odcięcie  →  /programy/walek-rowki-gwint
    │   ├── Sworzeń M16×2 z odcięciem  →  /programy/sworzen-m16
    │   ├── Tuleja z gwintem wewnętrznym M30×1,5  →  /programy/tuleja-gwint-wewn
    │   ├── Wałek ze stożkiem 1:10, otworem osiowym i rowkiem  →  /programy/walek-stozek
    │   ├── Końcówka kulista R10 z rowkiem i odcięciem  →  /programy/koncowka-kulista
    │   └── Kołnierz z piastą — G72, wiercenie, wytaczanie, odcięcie  →  /programy/kolnierz-g72
    └── Podstawy obróbki
        ├── Planowanie czoła  →  /programy/toczenie-planowanie-czola
        ├── Toczenie wzdłużne  →  /programy/toczenie-wzdluzne
        ├── Toczenie stożka  →  /programy/toczenie-stozka
        ├── Toczenie profilowe  →  /programy/toczenie-profilowe
        ├── Toczenie rowka  →  /programy/toczenie-rowka
        ├── Przecinanie pręta  →  /programy/toczenie-przecinanie
        ├── Wytaczanie na tokarce  →  /programy/toczenie-wytaczanie
        ├── Nacinanie gwintu, jedno przejście  →  /programy/toczenie-gwintu
        ├── Frezowanie czołowe  →  /programy/frezowanie-czolowe
        ├── Frezowanie walcowe  →  /programy/frezowanie-walcowe
        ├── Frezowanie walcowo-czołowe  →  /programy/frezowanie-walcowo-czolowe
        ├── Frezowanie współbieżne  →  /programy/frezowanie-wspolbiezne
        ├── Frezowanie przeciwbieżne  →  /programy/frezowanie-przeciwbiezne
        ├── Rowek otwarty  →  /programy/frezowanie-rowka
        ├── Kieszeń kołowa  →  /programy/frezowanie-kieszeni-kolowej
        ├── Kontur zewnętrzny  →  /programy/frezowanie-konturu
        ├── Powierzchnia przestrzenna  →  /programy/frezowanie-powierzchni-przestrzennej
        ├── Frezowanie gwintu  →  /programy/frezowanie-gwintu
        ├── Frezowanie trochoidalne  →  /programy/frezowanie-trochoidalne-petle
        └── Interpolacja śrubowa  →  /programy/frezowanie-srubowe
```

### Obszar 2: Technologia (76 artykułów)

```text
└── Technologia  →  /technologia
    ├── Podstawy obróbki skrawaniem (5)  →  /technologia/podstawy
    │   ├── Czym jest obróbka skrawaniem?  →  /technologia/podstawy/czym-jest-obrobka-skrawaniem
    │   ├── Jakie są metody obróbki ubytkowej?  →  /technologia/podstawy/metody-obrobki-ubytkowej
    │   ├── Jak rozpoznać sposób obróbki?  →  /technologia/podstawy/rozpoznawanie-zabiegow
    │   ├── Toczenie  →  /technologia/podstawy/toczenie
    │   └── Frezowanie  →  /technologia/podstawy/frezowanie
    ├── Narzędzia (18)  →  /technologia/narzedzia
    │   ├── Geometria ostrza  →  /technologia/narzedzia/geometria-ostrza
    │   ├── Rodzaje frezów  →  /technologia/narzedzia/rodzaje-frezow
    │   ├── Frez palcowy walcowo-czołowy  →  /technologia/narzedzia/frez-trzpieniowy-walcowy
    │   ├── Frez kulisty i frez z promieniem naroża  →  /technologia/narzedzia/frez-kulisty-i-z-narozem
    │   ├── Głowica frezowa  →  /technologia/narzedzia/glowica-frezowa
    │   ├── Frez tarczowy i frez do rowków teowych  →  /technologia/narzedzia/frez-tarczowy-i-teowy
    │   ├── Frez do fazowania  →  /technologia/narzedzia/frez-fazowy
    │   ├── Wiertło kręte  →  /technologia/narzedzia/wiertlo-krete
    │   ├── Wiertło z płytkami  →  /technologia/narzedzia/wiertlo-z-plytkami
    │   ├── Nawiertak  →  /technologia/narzedzia/nawiertak
    │   ├── Gwintownik  →  /technologia/narzedzia/gwintownik
    │   ├── Frez do gwintów  →  /technologia/narzedzia/frez-do-gwintow
    │   ├── Rozwiertak  →  /technologia/narzedzia/rozwiertak
    │   ├── Wytaczadło  →  /technologia/narzedzia/wytaczadlo
    │   ├── Nóż tokarski zewnętrzny  →  /technologia/narzedzia/noz-tokarski-zewnetrzny
    │   ├── Nóż tokarski wewnętrzny (wytaczak)  →  /technologia/narzedzia/noz-tokarski-wewnetrzny
    │   ├── Przecinak i nóż do rowków  →  /technologia/narzedzia/przecinak
    │   └── Nóż do gwintów  →  /technologia/narzedzia/noz-do-gwintow
    ├── Płytki ISO (6)  →  /technologia/plytki-iso
    │   ├── Oznaczenie płytek tokarskich (ISO 1832)  →  /technologia/plytki-iso/oznaczenie-plytek-tokarskich
    │   ├── Kształt płytki i promień naroża  →  /technologia/plytki-iso/ksztalt-i-promien-naroza
    │   ├── Łamacze wióra  →  /technologia/plytki-iso/lamacze-wiora
    │   ├── Grupy materiałowe P, M, K, N, S, H  →  /technologia/plytki-iso/grupy-materialowe-iso-513
    │   ├── Gatunki i powłoki płytek  →  /technologia/plytki-iso/gatunki-i-powloki
    │   └── Oznaczenie oprawek tokarskich (ISO 5608)  →  /technologia/plytki-iso/oznaczenie-oprawek-iso-5608
    ├── Obliczenia (9)  →  /technologia/obliczenia
    │   ├── Prędkość skrawania i obroty wrzeciona  →  /technologia/obliczenia/predkosc-skrawania
    │   ├── Posuw na ostrze, na obrót i minutowy  →  /technologia/obliczenia/posuw
    │   ├── Grubość wióra i pocienienie  →  /technologia/obliczenia/grubosc-wiora
    │   ├── Czas przejścia i czas cyklu  →  /technologia/obliczenia/czas-maszynowy
    │   ├── Wydajność skrawania Q  →  /technologia/obliczenia/wydajnosc-skrawania
    │   ├── Moc i moment skrawania  →  /technologia/obliczenia/moc-i-moment
    │   ├── Dobór parametrów wiercenia  →  /technologia/obliczenia/dobor-parametrow-wiercenia
    │   ├── Dobór parametrów toczenia i wytaczania  →  /technologia/obliczenia/dobor-parametrow-toczenia
    │   └── Dobór parametrów frezowania  →  /technologia/obliczenia/dobor-parametrow-frezowania
    ├── Proces skrawania (11)  →  /technologia/proces
    │   ├── Jak powstaje wiór  →  /technologia/proces/powstawanie-wiora
    │   ├── Rodzaje i postacie wiórów  →  /technologia/proces/wior
    │   ├── Siły skrawania  →  /technologia/proces/sily-skrawania
    │   ├── Ciepło i temperatura przy skrawaniu  →  /technologia/proces/cieplo-i-temperatura
    │   ├── Tarcie i narost na ostrzu  →  /technologia/proces/tarcie-i-narost
    │   ├── Zużycie ostrza  →  /technologia/proces/zuzycie-ostrza
    │   ├── Trwałość ostrza  →  /technologia/proces/trwalosc-ostrza
    │   ├── Drgania przy skrawaniu  →  /technologia/proces/drgania
    │   ├── Chłodzenie i smarowanie podczas obróbki  →  /technologia/proces/chlodzenie
    │   ├── Przygotowanie i kontrola cieczy obróbkowych  →  /technologia/proces/kontrola-cieczy
    │   └── Diagnostyka problemów skrawania  →  /technologia/proces/diagnostyka
    ├── Mocowanie (8)  →  /technologia/mocowanie
    │   ├── Ustalanie, mocowanie i podparcie  →  /technologia/mocowanie/ustalanie-mocowanie-i-podparcie
    │   ├── Ustalanie i mocowanie przedmiotu według zasady 3-2-1  →  /technologia/mocowanie/bazowanie-i-mocowanie-przedmiotu
    │   ├── Imadło maszynowe  →  /technologia/mocowanie/imadlo-maszynowe
    │   ├── Uchwyty tokarskie, tuleje zaciskowe i kieł  →  /technologia/mocowanie/uchwyty-tokarskie-i-kiel
    │   ├── Złącza oprawki z wrzecionem  →  /technologia/mocowanie/zlacza-wrzeciona
    │   ├── Oprawki do narzędzi z chwytem walcowym  →  /technologia/mocowanie/oprawki-narzedziowe
    │   ├── Mocowanie noża tokarskiego i wytaczaka  →  /technologia/mocowanie/mocowanie-noza-i-wytaczaka
    │   └── Bicie i wysięg narzędzia  →  /technologia/mocowanie/bicie-i-wysieg
    ├── Materiały (4)  →  /technologia/materialy
    │   ├── Materiały obrabiane — od oznaczenia na rysunku do wiersza w katalogu  →  /technologia/materialy/materialy-obrabiane
    │   ├── Skrawalność, twardość i struktura materiału  →  /technologia/materialy/skrawalnosc
    │   ├── Materiały narzędziowe — od HSS do PCD  →  /technologia/materialy/materialy-narzedziowe
    │   └── Od rysunku do doboru ostrza  →  /technologia/materialy/od-rysunku-do-doboru-ostrza
    ├── Strategie obróbki (4)  →  /technologia/strategie
    │   ├── Obróbka zgrubna i wykańczająca  →  /technologia/strategie/zgrubna-i-wykanczajaca
    │   ├── Wejście w materiał — rampa i helisa  →  /technologia/strategie/wejscie-w-material
    │   ├── Frezowanie trochoidalne  →  /technologia/strategie/frezowanie-trochoidalne
    │   └── Kolejność operacji i karta technologiczna  →  /technologia/strategie/kolejnosc-operacji
    ├── Proces technologiczny (11)  →  /technologia/proces-technologiczny
    │   ├── Struktura procesu technologicznego  →  /technologia/proces-technologiczny/struktura-procesu
    │   ├── Bazy i ich dobór  →  /technologia/proces-technologiczny/bazy-obrobkowe
    │   ├── Ustalanie przedmiotu i błąd ustalenia  →  /technologia/proces-technologiczny/ustalanie-przedmiotu
    │   ├── Łańcuch wymiarowy i przeliczanie wymiarów  →  /technologia/proces-technologiczny/lancuch-wymiarowy
    │   ├── Dobór półfabrykatu  →  /technologia/proces-technologiczny/polfabrykat
    │   ├── Naddatki na obróbkę  →  /technologia/proces-technologiczny/naddatki-na-obrobke
    │   ├── Tolerancje i pasowania ISO 286  →  /technologia/proces-technologiczny/tolerancje-iso-286
    │   ├── Dokładność osiągalna w obróbce  →  /technologia/proces-technologiczny/dokladnosc-obrobki
    │   ├── Obróbka cieplna w procesie  →  /technologia/proces-technologiczny/obrobka-cieplna-w-procesie
    │   ├── Dokumentacja technologiczna  →  /technologia/proces-technologiczny/dokumentacja-technologiczna
    │   └── Projektowanie procesu krok po kroku  →  /technologia/proces-technologiczny/projektowanie-procesu
    └── Tematy, strony tagów (41)
        ├── vc (7)  →  /technologia/tag/vc
        ├── obroty (4)  →  /technologia/tag/obroty
        ├── posuw (9)  →  /technologia/tag/posuw
        ├── fz (4)  →  /technologia/tag/fz
        ├── ap (8)  →  /technologia/tag/ap
        ├── ae (7)  →  /technologia/tag/ae
        ├── kc (4)  →  /technologia/tag/kc
        ├── moc (3)  →  /technologia/tag/moc
        ├── wydajność (2)  →  /technologia/tag/wydajnosc
        ├── czas (2)  →  /technologia/tag/czas
        ├── grubość-wióra (6)  →  /technologia/tag/grubosc-wiora
        ├── wiór (12)  →  /technologia/tag/wior
        ├── κr (6)  →  /technologia/tag/kat-przystawienia
        ├── geometria (2)  →  /technologia/tag/geometria
        ├── naroże (4)  →  /technologia/tag/naroze
        ├── płytka (13)  →  /technologia/tag/plytka
        ├── oprawka (4)  →  /technologia/tag/oprawka
        ├── ISO (4)  →  /technologia/tag/iso
        ├── węglik (4)  →  /technologia/tag/weglik
        ├── HSS (4)  →  /technologia/tag/hss
        ├── powłoki (2)  →  /technologia/tag/powloki
        ├── materiały (8)  →  /technologia/tag/materialy
        ├── zużycie (5)  →  /technologia/tag/zuzycie
        ├── drgania (5)  →  /technologia/tag/drgania
        ├── chłodzenie (4)  →  /technologia/tag/chlodzenie
        ├── chropowatość (12)  →  /technologia/tag/chropowatosc
        ├── wysięg (10)  →  /technologia/tag/wysieg
        ├── bicie (5)  →  /technologia/tag/bicie
        ├── mocowanie (11)  →  /technologia/tag/mocowanie
        ├── bazowanie (7)  →  /technologia/tag/bazowanie
        ├── gwint (4)  →  /technologia/tag/gwint
        ├── otwory (11)  →  /technologia/tag/otwory
        ├── frez (11)  →  /technologia/tag/frez
        ├── nóż (6)  →  /technologia/tag/noz
        ├── zgrubnie (5)  →  /technologia/tag/zgrubna
        ├── wykańczanie (10)  →  /technologia/tag/wykanczanie
        ├── wejście (3)  →  /technologia/tag/wejscie
        ├── proces technologiczny (11)  →  /technologia/tag/proces
        ├── tolerancje (18)  →  /technologia/tag/tolerancje
        ├── pomiar (18)  →  /technologia/tag/pomiar
        └── rysunek (2)  →  /technologia/tag/rysunek
```

### Obszar 3: Pomiar i jakość (16 artykułów)

```text
└── Pomiar i jakość  →  /pomiar
    ├── Czytanie rysunku (1)  →  /pomiar/czytanie-rysunku
    │   └── Rzutowanie: pierwszy i trzeci kąt  →  /pomiar/czytanie-rysunku/rzutowanie-pierwszy-i-trzeci-kat
    ├── Przyrządy pomiarowe (5)  →  /pomiar/przyrzady-pomiarowe
    │   ├── Suwmiarka  →  /pomiar/przyrzady-pomiarowe/suwmiarka
    │   ├── Mikrometr  →  /pomiar/przyrzady-pomiarowe/mikrometr
    │   ├── Czujnik zegarowy  →  /pomiar/przyrzady-pomiarowe/czujnik-zegarowy
    │   ├── Średnicówka czujnikowa  →  /pomiar/przyrzady-pomiarowe/srednicowka
    │   └── Sprawdziany graniczne  →  /pomiar/przyrzady-pomiarowe/sprawdziany
    ├── Tolerancje geometryczne (6)  →  /pomiar/tolerancje-geometryczne
    │   ├── Ramka tolerancji, bazy i pole tolerancji  →  /pomiar/tolerancje-geometryczne/ramka-tolerancji-i-bazy
    │   ├── Tolerancje kształtu  →  /pomiar/tolerancje-geometryczne/tolerancje-ksztaltu
    │   ├── Tolerancje kierunku  →  /pomiar/tolerancje-geometryczne/tolerancje-kierunku
    │   ├── Tolerancje położenia  →  /pomiar/tolerancje-geometryczne/tolerancje-polozenia
    │   ├── Bicie promieniowe, osiowe i całkowite  →  /pomiar/tolerancje-geometryczne/bicie
    │   └── Profil linii i profil powierzchni  →  /pomiar/tolerancje-geometryczne/profil
    ├── Chropowatość powierzchni (4)  →  /pomiar/chropowatosc
    │   ├── Profil powierzchni: kształt, falistość, chropowatość  →  /pomiar/chropowatosc/profil-i-filtr
    │   ├── Parametry chropowatości: Ra, Rz, Rsk i inne  →  /pomiar/chropowatosc/parametry-chropowatosci
    │   ├── Krzywa materiałowa: Rmr, Rk, Rpk, Rvk  →  /pomiar/chropowatosc/krzywa-materialowa
    │   └── Dobór parametru chropowatości do funkcji  →  /pomiar/chropowatosc/dobor-parametru-do-funkcji
    ├── Pomiar CMM (zapowiedź, bez strony)
    └── FAI (zapowiedź, bez strony)
```

### Narzędzia redakcji (tylko konto GitHub z prawem zapisu, poza mapą strony)

```text
├── Edytor treści  →  /edytor
│   ├── Karta kodu  →  /edytor/kody/<slug>
│   ├── Hasło słownika  →  /edytor/slownik/<kotwica>
│   ├── Artykuł  →  /edytor/technologia/<dział>/<slug>
│   ├── Nowy artykuł  →  /edytor/technologia/nowy
│   ├── Przegląd uwag  →  /edytor/uwagi
│   └── Dziennik zadań  →  /edytor/zdarzenia
├── Rysownik  →  /rysownik
├── Tryb edycji  →  /edycja
└── Panel Keystatic  →  /keystatic
```

### Wyłączone razem z kontami (przełącznik w src/lib/funkcje.ts)

```text
├── Plan Pro  →  /konto/pro
└── Certyfikat ukończenia  →  /konto/certyfikat/<ścieżka>
```

## Artykuły: dane do audytu

Słowa liczone z treści MDX bez znaczników, więc wynik różni się trochę od `audit:jezyk`. Grafiki to rysunki i modele 3D razem.

### Technologia

**Podstawy obróbki skrawaniem**

| Artykuł | Słowa | Grafiki | Programy | Suwaki i widżety | Źródła | Poziom | Stan |
|---|---|---|---|---|---|---|---|
| [Czym jest obróbka skrawaniem?](https://gcat.pl/technologia/podstawy/czym-jest-obrobka-skrawaniem) | 368 | 2 | 0 | 0 | 3 | podstawy | szkic |
| [Jakie są metody obróbki ubytkowej?](https://gcat.pl/technologia/podstawy/metody-obrobki-ubytkowej) | 472 | 3 | 0 | 0 | 6 | podstawy | szkic |
| [Jak rozpoznać sposób obróbki?](https://gcat.pl/technologia/podstawy/rozpoznawanie-zabiegow) | 417 | 3 | 0 | 0 | 4 | podstawy | szkic |
| [Toczenie](https://gcat.pl/technologia/podstawy/toczenie) | 397 | 3 | 0 | 0 | 3 | podstawy | szkic |
| [Frezowanie](https://gcat.pl/technologia/podstawy/frezowanie) | 517 | 4 | 0 | 0 | 5 | podstawy | szkic |

**Narzędzia**

| Artykuł | Słowa | Grafiki | Programy | Suwaki i widżety | Źródła | Poziom | Stan |
|---|---|---|---|---|---|---|---|
| [Geometria ostrza](https://gcat.pl/technologia/narzedzia/geometria-ostrza) | 827 | 3 | 0 | 0 | 4 | średni | szkic |
| [Rodzaje frezów](https://gcat.pl/technologia/narzedzia/rodzaje-frezow) | 479 | 3 | 0 | 0 | 15 | podstawy | szkic |
| [Frez palcowy walcowo-czołowy](https://gcat.pl/technologia/narzedzia/frez-trzpieniowy-walcowy) | 1041 | 4 | 1 | 0 | 7 | podstawy | szkic |
| [Frez kulisty i frez z promieniem naroża](https://gcat.pl/technologia/narzedzia/frez-kulisty-i-z-narozem) | 984 | 4 | 1 | 1 | 6 | średni | szkic |
| [Głowica frezowa](https://gcat.pl/technologia/narzedzia/glowica-frezowa) | 816 | 4 | 1 | 0 | 15 | średni | szkic |
| [Frez tarczowy i frez do rowków teowych](https://gcat.pl/technologia/narzedzia/frez-tarczowy-i-teowy) | 880 | 3 | 0 | 0 | 5 | średni | szkic |
| [Frez do fazowania](https://gcat.pl/technologia/narzedzia/frez-fazowy) | 898 | 3 | 1 | 0 | 4 | podstawy | szkic |
| [Wiertło kręte](https://gcat.pl/technologia/narzedzia/wiertlo-krete) | 907 | 5 | 1 | 0 | 4 | podstawy | szkic |
| [Wiertło z płytkami](https://gcat.pl/technologia/narzedzia/wiertlo-z-plytkami) | 763 | 4 | 1 | 0 | 4 | średni | szkic |
| [Nawiertak](https://gcat.pl/technologia/narzedzia/nawiertak) | 640 | 4 | 1 | 0 | 8 | podstawy | szkic |
| [Gwintownik](https://gcat.pl/technologia/narzedzia/gwintownik) | 886 | 4 | 1 | 0 | 7 | średni | szkic |
| [Frez do gwintów](https://gcat.pl/technologia/narzedzia/frez-do-gwintow) | 1111 | 3 | 2 | 0 | 8 | zaawansowany | szkic |
| [Rozwiertak](https://gcat.pl/technologia/narzedzia/rozwiertak) | 1070 | 6 | 1 | 0 | 13 | średni | szkic |
| [Wytaczadło](https://gcat.pl/technologia/narzedzia/wytaczadlo) | 1071 | 6 | 0 | 0 | 12 | zaawansowany | szkic |
| [Nóż tokarski zewnętrzny](https://gcat.pl/technologia/narzedzia/noz-tokarski-zewnetrzny) | 1209 | 4 | 1 | 0 | 13 | podstawy | szkic |
| [Nóż tokarski wewnętrzny (wytaczak)](https://gcat.pl/technologia/narzedzia/noz-tokarski-wewnetrzny) | 1136 | 3 | 1 | 0 | 10 | średni | szkic |
| [Przecinak i nóż do rowków](https://gcat.pl/technologia/narzedzia/przecinak) | 1184 | 4 | 1 | 0 | 7 | średni | szkic |
| [Nóż do gwintów](https://gcat.pl/technologia/narzedzia/noz-do-gwintow) | 1623 | 6 | 2 | 0 | 14 | zaawansowany | szkic |

**Płytki ISO**

| Artykuł | Słowa | Grafiki | Programy | Suwaki i widżety | Źródła | Poziom | Stan |
|---|---|---|---|---|---|---|---|
| [Oznaczenie płytek tokarskich (ISO 1832)](https://gcat.pl/technologia/plytki-iso/oznaczenie-plytek-tokarskich) | 723 | 3 | 0 | 1 | 9 | podstawy | szkic |
| [Kształt płytki i promień naroża](https://gcat.pl/technologia/plytki-iso/ksztalt-i-promien-naroza) | 733 | 4 | 0 | 2 | 6 | podstawy | szkic |
| [Łamacze wióra](https://gcat.pl/technologia/plytki-iso/lamacze-wiora) | 761 | 4 | 0 | 0 | 7 | podstawy | szkic |
| [Grupy materiałowe P, M, K, N, S, H](https://gcat.pl/technologia/plytki-iso/grupy-materialowe-iso-513) | 594 | 3 | 0 | 0 | 8 | podstawy | szkic |
| [Gatunki i powłoki płytek](https://gcat.pl/technologia/plytki-iso/gatunki-i-powloki) | 674 | 3 | 0 | 1 | 13 | średni | szkic |
| [Oznaczenie oprawek tokarskich (ISO 5608)](https://gcat.pl/technologia/plytki-iso/oznaczenie-oprawek-iso-5608) | 623 | 4 | 0 | 1 | 10 | podstawy | szkic |

**Obliczenia**

| Artykuł | Słowa | Grafiki | Programy | Suwaki i widżety | Źródła | Poziom | Stan |
|---|---|---|---|---|---|---|---|
| [Prędkość skrawania i obroty wrzeciona](https://gcat.pl/technologia/obliczenia/predkosc-skrawania) | 941 | 4 | 2 | 1 | 10 | podstawy | szkic |
| [Posuw na ostrze, na obrót i minutowy](https://gcat.pl/technologia/obliczenia/posuw) | 875 | 4 | 1 | 1 | 8 | podstawy | szkic |
| [Grubość wióra i pocienienie](https://gcat.pl/technologia/obliczenia/grubosc-wiora) | 585 | 5 | 0 | 1 | 10 | średni | szkic |
| [Czas przejścia i czas cyklu](https://gcat.pl/technologia/obliczenia/czas-maszynowy) | 775 | 4 | 1 | 0 | 7 | podstawy | szkic |
| [Wydajność skrawania Q](https://gcat.pl/technologia/obliczenia/wydajnosc-skrawania) | 583 | 4 | 0 | 1 | 6 | podstawy | szkic |
| [Moc i moment skrawania](https://gcat.pl/technologia/obliczenia/moc-i-moment) | 549 | 2 | 0 | 1 | 10 | średni | szkic |
| [Dobór parametrów wiercenia](https://gcat.pl/technologia/obliczenia/dobor-parametrow-wiercenia) | 656 | 3 | 1 | 1 | 7 | średni | szkic |
| [Dobór parametrów toczenia i wytaczania](https://gcat.pl/technologia/obliczenia/dobor-parametrow-toczenia) | 933 | 2 | 1 | 1 | 13 | średni | szkic |
| [Dobór parametrów frezowania](https://gcat.pl/technologia/obliczenia/dobor-parametrow-frezowania) | 561 | 1 | 1 | 0 | 3 | średni | szkic |

**Proces skrawania**

| Artykuł | Słowa | Grafiki | Programy | Suwaki i widżety | Źródła | Poziom | Stan |
|---|---|---|---|---|---|---|---|
| [Jak powstaje wiór](https://gcat.pl/technologia/proces/powstawanie-wiora) | 839 | 3 | 0 | 0 | 9 | podstawy | szkic |
| [Rodzaje i postacie wiórów](https://gcat.pl/technologia/proces/wior) | 1044 | 4 | 0 | 0 | 17 | podstawy | szkic |
| [Siły skrawania](https://gcat.pl/technologia/proces/sily-skrawania) | 1073 | 10 | 0 | 0 | 17 | średni | szkic |
| [Ciepło i temperatura przy skrawaniu](https://gcat.pl/technologia/proces/cieplo-i-temperatura) | 833 | 5 | 0 | 0 | 17 | średni | szkic |
| [Tarcie i narost na ostrzu](https://gcat.pl/technologia/proces/tarcie-i-narost) | 776 | 5 | 0 | 0 | 16 | średni | szkic |
| [Zużycie ostrza](https://gcat.pl/technologia/proces/zuzycie-ostrza) | 890 | 7 | 0 | 0 | 9 | średni | szkic |
| [Trwałość ostrza](https://gcat.pl/technologia/proces/trwalosc-ostrza) | 716 | 5 | 0 | 1 | 14 | średni | szkic |
| [Drgania przy skrawaniu](https://gcat.pl/technologia/proces/drgania) | 868 | 6 | 0 | 0 | 11 | średni | szkic |
| [Chłodzenie i smarowanie podczas obróbki](https://gcat.pl/technologia/proces/chlodzenie) | 931 | 5 | 0 | 0 | 19 | podstawy | szkic |
| [Przygotowanie i kontrola cieczy obróbkowych](https://gcat.pl/technologia/proces/kontrola-cieczy) | 802 | 3 | 0 | 0 | 18 | podstawy | szkic |
| [Diagnostyka problemów skrawania](https://gcat.pl/technologia/proces/diagnostyka) | 532 | 3 | 0 | 0 | 6 | średni | szkic |

**Mocowanie**

| Artykuł | Słowa | Grafiki | Programy | Suwaki i widżety | Źródła | Poziom | Stan |
|---|---|---|---|---|---|---|---|
| [Ustalanie, mocowanie i podparcie](https://gcat.pl/technologia/mocowanie/ustalanie-mocowanie-i-podparcie) | 633 | 3 | 0 | 0 | 7 | podstawy | szkic |
| [Ustalanie i mocowanie przedmiotu według zasady 3-2-1](https://gcat.pl/technologia/mocowanie/bazowanie-i-mocowanie-przedmiotu) | 1087 | 3 | 0 | 1 | 8 | średni | szkic |
| [Imadło maszynowe](https://gcat.pl/technologia/mocowanie/imadlo-maszynowe) | 944 | 4 | 0 | 1 | 9 | podstawy | szkic |
| [Uchwyty tokarskie, tuleje zaciskowe i kieł](https://gcat.pl/technologia/mocowanie/uchwyty-tokarskie-i-kiel) | 930 | 4 | 0 | 0 | 12 | średni | szkic |
| [Złącza oprawki z wrzecionem](https://gcat.pl/technologia/mocowanie/zlacza-wrzeciona) | 704 | 2 | 0 | 0 | 9 | średni | szkic |
| [Oprawki do narzędzi z chwytem walcowym](https://gcat.pl/technologia/mocowanie/oprawki-narzedziowe) | 1057 | 4 | 0 | 0 | 14 | średni | szkic |
| [Mocowanie noża tokarskiego i wytaczaka](https://gcat.pl/technologia/mocowanie/mocowanie-noza-i-wytaczaka) | 810 | 3 | 0 | 0 | 9 | podstawy | szkic |
| [Bicie i wysięg narzędzia](https://gcat.pl/technologia/mocowanie/bicie-i-wysieg) | 629 | 3 | 0 | 0 | 10 | średni | szkic |

**Materiały**

| Artykuł | Słowa | Grafiki | Programy | Suwaki i widżety | Źródła | Poziom | Stan |
|---|---|---|---|---|---|---|---|
| [Materiały obrabiane — od oznaczenia na rysunku do wiersza w katalogu](https://gcat.pl/technologia/materialy/materialy-obrabiane) | 657 | 2 | 0 | 1 | 35 | podstawy | szkic |
| [Skrawalność, twardość i struktura materiału](https://gcat.pl/technologia/materialy/skrawalnosc) | 774 | 5 | 0 | 0 | 10 | podstawy | szkic |
| [Materiały narzędziowe — od HSS do PCD](https://gcat.pl/technologia/materialy/materialy-narzedziowe) | 1256 | 7 | 0 | 0 | 16 | podstawy | szkic |
| [Od rysunku do doboru ostrza](https://gcat.pl/technologia/materialy/od-rysunku-do-doboru-ostrza) | 420 | 2 | 0 | 0 | 5 | średni | szkic |

**Strategie obróbki**

| Artykuł | Słowa | Grafiki | Programy | Suwaki i widżety | Źródła | Poziom | Stan |
|---|---|---|---|---|---|---|---|
| [Obróbka zgrubna i wykańczająca](https://gcat.pl/technologia/strategie/zgrubna-i-wykanczajaca) | 845 | 1 | 2 | 0 | 4 | średni | szkic |
| [Wejście w materiał — rampa i helisa](https://gcat.pl/technologia/strategie/wejscie-w-material) | 618 | 1 | 1 | 1 | 5 | średni | szkic |
| [Frezowanie trochoidalne](https://gcat.pl/technologia/strategie/frezowanie-trochoidalne) | 597 | 1 | 1 | 1 | 4 | zaawansowany | szkic |
| [Kolejność operacji i karta technologiczna](https://gcat.pl/technologia/strategie/kolejnosc-operacji) | 611 | 1 | 1 | 0 | 3 | średni | szkic |

**Proces technologiczny**

| Artykuł | Słowa | Grafiki | Programy | Suwaki i widżety | Źródła | Poziom | Stan |
|---|---|---|---|---|---|---|---|
| [Struktura procesu technologicznego](https://gcat.pl/technologia/proces-technologiczny/struktura-procesu) | 904 | 4 | 0 | 0 | 4 | podstawy | szkic |
| [Bazy i ich dobór](https://gcat.pl/technologia/proces-technologiczny/bazy-obrobkowe) | 869 | 3 | 0 | 0 | 6 | średni | szkic |
| [Ustalanie przedmiotu i błąd ustalenia](https://gcat.pl/technologia/proces-technologiczny/ustalanie-przedmiotu) | 845 | 7 | 0 | 0 | 9 | średni | szkic |
| [Łańcuch wymiarowy i przeliczanie wymiarów](https://gcat.pl/technologia/proces-technologiczny/lancuch-wymiarowy) | 876 | 4 | 0 | 0 | 6 | średni | szkic |
| [Dobór półfabrykatu](https://gcat.pl/technologia/proces-technologiczny/polfabrykat) | 826 | 4 | 0 | 0 | 5 | średni | szkic |
| [Naddatki na obróbkę](https://gcat.pl/technologia/proces-technologiczny/naddatki-na-obrobke) | 810 | 4 | 0 | 0 | 5 | zaawansowany | szkic |
| [Tolerancje i pasowania ISO 286](https://gcat.pl/technologia/proces-technologiczny/tolerancje-iso-286) | 727 | 6 | 0 | 0 | 7 | średni | szkic |
| [Dokładność osiągalna w obróbce](https://gcat.pl/technologia/proces-technologiczny/dokladnosc-obrobki) | 848 | 3 | 0 | 0 | 10 | średni | szkic |
| [Obróbka cieplna w procesie](https://gcat.pl/technologia/proces-technologiczny/obrobka-cieplna-w-procesie) | 826 | 5 | 0 | 0 | 9 | średni | szkic |
| [Dokumentacja technologiczna](https://gcat.pl/technologia/proces-technologiczny/dokumentacja-technologiczna) | 793 | 4 | 0 | 0 | 7 | średni | szkic |
| [Projektowanie procesu krok po kroku](https://gcat.pl/technologia/proces-technologiczny/projektowanie-procesu) | 857 | 3 | 0 | 0 | 14 | zaawansowany | szkic |

### Pomiar i jakość

**Czytanie rysunku**

| Artykuł | Słowa | Grafiki | Programy | Suwaki i widżety | Źródła | Poziom | Stan |
|---|---|---|---|---|---|---|---|
| [Rzutowanie: pierwszy i trzeci kąt](https://gcat.pl/pomiar/czytanie-rysunku/rzutowanie-pierwszy-i-trzeci-kat) | 539 | 3 | 0 | 0 | 5 | podstawy | szkic |

**Przyrządy pomiarowe**

| Artykuł | Słowa | Grafiki | Programy | Suwaki i widżety | Źródła | Poziom | Stan |
|---|---|---|---|---|---|---|---|
| [Suwmiarka](https://gcat.pl/pomiar/przyrzady-pomiarowe/suwmiarka) | 489 | 5 | 0 | 0 | 13 | podstawy | szkic |
| [Mikrometr](https://gcat.pl/pomiar/przyrzady-pomiarowe/mikrometr) | 464 | 4 | 0 | 0 | 7 | podstawy | szkic |
| [Czujnik zegarowy](https://gcat.pl/pomiar/przyrzady-pomiarowe/czujnik-zegarowy) | 408 | 5 | 0 | 0 | 5 | podstawy | szkic |
| [Średnicówka czujnikowa](https://gcat.pl/pomiar/przyrzady-pomiarowe/srednicowka) | 373 | 4 | 0 | 0 | 11 | średni | szkic |
| [Sprawdziany graniczne](https://gcat.pl/pomiar/przyrzady-pomiarowe/sprawdziany) | 482 | 5 | 0 | 0 | 11 | średni | szkic |

**Tolerancje geometryczne**

| Artykuł | Słowa | Grafiki | Programy | Suwaki i widżety | Źródła | Poziom | Stan |
|---|---|---|---|---|---|---|---|
| [Ramka tolerancji, bazy i pole tolerancji](https://gcat.pl/pomiar/tolerancje-geometryczne/ramka-tolerancji-i-bazy) | 589 | 4 | 0 | 0 | 6 | średni | szkic |
| [Tolerancje kształtu](https://gcat.pl/pomiar/tolerancje-geometryczne/tolerancje-ksztaltu) | 596 | 5 | 0 | 0 | 9 | średni | szkic |
| [Tolerancje kierunku](https://gcat.pl/pomiar/tolerancje-geometryczne/tolerancje-kierunku) | 548 | 4 | 0 | 0 | 6 | średni | szkic |
| [Tolerancje położenia](https://gcat.pl/pomiar/tolerancje-geometryczne/tolerancje-polozenia) | 706 | 5 | 0 | 0 | 6 | średni | szkic |
| [Bicie promieniowe, osiowe i całkowite](https://gcat.pl/pomiar/tolerancje-geometryczne/bicie) | 548 | 2 | 0 | 0 | 6 | średni | szkic |
| [Profil linii i profil powierzchni](https://gcat.pl/pomiar/tolerancje-geometryczne/profil) | 555 | 2 | 0 | 0 | 5 | zaawansowany | szkic |

**Chropowatość powierzchni**

| Artykuł | Słowa | Grafiki | Programy | Suwaki i widżety | Źródła | Poziom | Stan |
|---|---|---|---|---|---|---|---|
| [Profil powierzchni: kształt, falistość, chropowatość](https://gcat.pl/pomiar/chropowatosc/profil-i-filtr) | 572 | 3 | 0 | 0 | 6 | średni | szkic |
| [Parametry chropowatości: Ra, Rz, Rsk i inne](https://gcat.pl/pomiar/chropowatosc/parametry-chropowatosci) | 592 | 2 | 0 | 0 | 7 | średni | szkic |
| [Krzywa materiałowa: Rmr, Rk, Rpk, Rvk](https://gcat.pl/pomiar/chropowatosc/krzywa-materialowa) | 555 | 3 | 0 | 0 | 9 | zaawansowany | szkic |
| [Dobór parametru chropowatości do funkcji](https://gcat.pl/pomiar/chropowatosc/dobor-parametru-do-funkcji) | 573 | 2 | 0 | 0 | 10 | zaawansowany | szkic |

## Karty kodów bez pełnego artykułu

- [G09 G61 G64: Dokładne zatrzymanie i tryb ciągły](https://gcat.pl/kody/g09-g61-g64)
- [G10: Zapis przesunięć i korekcji z programu](https://gcat.pl/kody/g10)
- [G15 G16: Współrzędne biegunowe](https://gcat.pl/kody/g15-g16)
- [G22 G23: Strefy zabronione](https://gcat.pl/kody/g22-g23)
- [G27 G29 G30: Punkty referencyjne: sprawdzenie, powrót, drugi punkt](https://gcat.pl/kody/g27-g30)
- [G31: Pomiar sondą (skip)](https://gcat.pl/kody/g31)
- [G34: Toczenie gwintu o zmiennym skoku](https://gcat.pl/kody/g34)
- [G65 G66 G67: Wywołanie makra](https://gcat.pl/kody/g65-g67)
- [G72: Cykl zgrubny planowania (tokarka)](https://gcat.pl/kody/g72)
- [G74: Gwintowanie lewe (frezarka) / cykl czołowy (tokarka)](https://gcat.pl/kody/g74)
- [G75: Cykl rowkowania (tokarka)](https://gcat.pl/kody/g75)
- [G76 G87 G88 G89: Wytaczanie dokładne i specjalne (frezarka)](https://gcat.pl/kody/g76-g89)
- [G90 G92 G94 (tokarka): Proste cykle tokarskie (system A)](https://gcat.pl/kody/g90-g94-t)
- [G93: Posuw w odwrotności czasu](https://gcat.pl/kody/g93)
- [M00 M01: Zatrzymanie programu i zatrzymanie warunkowe](https://gcat.pl/kody/m00-m01)
- [M06: Zmiana narzędzia](https://gcat.pl/kody/m06)
- [M19: Orientacja wrzeciona](https://gcat.pl/kody/m19)
- [M29: Gwintowanie sztywne](https://gcat.pl/kody/m29)
- [M41 M42 M43 M44: Zakresy przełożeń wrzeciona](https://gcat.pl/kody/m41-m44)
- [M48 M49: Blokada potencjometrów korekcji](https://gcat.pl/kody/m48-m49)
- [A B C: Osie obrotowe A, B, C (4. i 5. oś)](https://gcat.pl/kody/osie-abc)
- [G68.2 G53.1: Płaszczyzna pochylona (3+2)](https://gcat.pl/kody/g68-2-g53-1)
- [G43.4: TCP — sterowanie wierzchołkiem narzędzia](https://gcat.pl/kody/g43-4)
- [CYCLE800: Obrót płaszczyzny obróbki (Sinumerik)](https://gcat.pl/kody/cycle800)
- [TRAORI TRAFOOF: Transformacja 5-osiowa (Sinumerik)](https://gcat.pl/kody/traori)
