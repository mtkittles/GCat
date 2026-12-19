# GCat · Raport wdrożeniowy 01–09

**Strona główna i Technologia • 18 grudnia 2026 • Wydanie 2**

Dokument dla właściciela, redaktora technicznego, programisty i osoby odbierającej zmiany. Zastępuje plan zbiorczy 01–06. Obejmuje 64 opracowania bieżące oraz dwa wcześniejsze audyty źródłowe. Numery oznaczają zakres audytu. Część pozycji opisuje dopiero projektowane lekcje.

**Pierwsze zadanie** — porównać obecną wersję serwisu z kartami 04.18, 05.03, archiwalną 07.01, 08.02–04 i 09.02. W razie potwierdzenia problemu zabezpieczyć treść przed dalszym udostępnianiem błędnego przykładu. Zamknąć ten etap przed rozbudową interakcji.

[Plan i decyzje](#decyzje) · [Paczki prac](#paczki) · [Rejestr 01–06](#rejestr) · [Rejestr 07–09](#nowe) · [Testy](#testy) · [Instrukcja dla wykonawcy](#wykonawca) · [Pełne karty](#aneks) · [Ostatnia lekcja](#raport-09-04)

## Co jest gotowe

| Obszar | Zakres | Status |
|---|---|---|
| [01](#raport-01) · [02](#raport-02) · [03](#raport-03) | Strona główna, układ Technologii, Podstawy, atlas i programy | Uzgodniony kierunek i tekst główny. Programy wymagają prób w docelowym symulatorze. |
| [04](#raport-04) · [05](#raport-05) · [06](#raport-06) | 3 katalogi, 18 kart narzędzi, 6 kart ISO, 8 kart obliczeń | Raporty gotowe. Zachować rozróżnienie między akceptacją właściciela a zaleceniami audytora, w tym z nocnych przeglądów. |
| [07](#raport-07) | 10 tematów, 11 lekcji z podziałem L06 na A i B | Kierunek uzgodniony. Dwa wcześniejsze audyty są materiałem porównawczym. |
| [08](#raport-08) | Katalog i 8 lekcji mocowania | Zatwierdzono 8/8. Nowe lekcje 08.01 i 08.07. |
| [09](#raport-09) | Katalog i 4 lekcje materiałowe | Uzgodniono układ, 09.01–03 i zakres ćwiczenia 09.04. Wymiary oraz rozwiązania 09.04 to projekt redakcyjny. |

**Stan realizacji.** Przygotowano dokumentację. Nie wprowadzano zmian w serwisie. Odbiór techniczny pozostaje otwarty. Dalej pracujemy ręcznie po wznowieniu przez właściciela. Zakres kończy się na 09.04.

### Jak czytać decyzje

1. Najnowsza zatwierdzona decyzja w danym temacie ma pierwszeństwo przed propozycją z archiwum. Pytania A/B w aneksach dokumentują rozpatrywane warianty. Nie wdrażać obu jednocześnie.
2. Przy zmianach technicznych sprawdzić aktualną wersję kodu i dane producenta. Błąd z raportu może już być naprawiony. Dla każdej pozycji zapisać dowód odtworzenia albo dowód, że poprawka jest zbędna.
3. Rejestr wskazuje zadanie główne, a szczegółowa karta zawiera też teksty, warunki badań i ograniczenia. Gdy czytnik nie obsługuje kotwic, wyszukać np. „Źródło 08.05” lub „Źródło 07.L06B”.
4. Materiały wykonywalne są podlinkowane osobno. Teksty kart, kryteria odbioru i programy z wcześniejszego aneksu znajdują się w tym pliku. Odnośniki do Biblioteki wymagają dostępu właściciela.

<a id="decyzje"></a>

## 1. Ustalenia wspólne

**Strona główna.** Pozostaje nagłówek „Nauka, symulacja i technologia obróbki CNC.” Pod nim umieścić dokładnie uzgodniony tekst.

> Naucz się programować obrabiarki CNC, dobierać narzędzia i parametry skrawania oraz sprawdzać dokładność wykonania części. Korzystaj z interaktywnych modeli, kalkulatorów i symulatora G-kodu.

Pozostają marka GCat, minimalizm i modele techniczne. Autor i oferta płatna pozostają poza pierwszym ekranem. Obecny etap nie obejmuje wdrożenia płatności.

**Jedna baza treści, dwie ścieżki.** Początkujący wybiera „Uczę się od podstaw”, praktyk „Szukam konkretnego tematu”. Obie drogi prowadzą do tych samych artykułów. W katalogu zachować adresy i trudność. W ścieżce nauki kolejność wynika z decyzji operatora.

1. Rozpoznaj ruch główny i posuw. Przejdź do geometrii ostrza oraz tworzenia wióra.
2. Rozpoznaj materiał części. Dobierz narzędzie, płytkę i oprawkę. Sprawdź sposób mocowania i wysięg.
3. Wybierz strategię, ustal głębokość i szerokość skrawania. Przelicz obroty i posuw, następnie sprawdź moc i moment.
4. Prześledź program w GCat i oceń wynik na podstawie rysunku części. Odróżnij prognozę geometryczną od pomiaru.

**Podstawy.** Nowa kategoria przed Narzędziami, razem dziewięć działów Technologii. Najpierw zadanie, potem definicja, ilustracja lub model, wyjaśnienie i sprawdzenie zrozumienia. Atlas obejmuje 15 metod. Teraz rozwijamy toczenie i frezowanie. Pozostałe 13 ma krótkie opisy. Bez pustych kart.

**Demonstracje.** Korzystamy z widoków 2D i 3D obecnego symulatora GCat w standardzie „strong”. Każdy zabieg ma własny program. Atlas i artykuł uruchamiają tę samą wersję. Istniejące programy są materiałem do prób. Modele poglądowe nie potwierdzają prześwitu czy braku kolizji.

**Narzędzia.** Jeden katalog, pięć sekcji. Podstawy budowy, toczenie, frezowanie, otwory i gwinty. Metodę rozdzielić od rodzaju obrabiarki. Siedem sylwetek frezów prowadzi do pięciu kart. Przyciski programów pozostają w szczegółach. Status i data weryfikacji wynikają z rzeczywistej kontroli. Pokazać tylko dostępne funkcje.

### Dodatkowe ustalenia 07–09

**Proces skrawania.** Docelowa kolejność to L01–L10 z dwiema kartami L06. Numery 07.01 i 07.02 w starych raportach odnoszą się do istniejących artykułów. Treść o wiórze rozdzielić pomiędzy L01 i L02, zużycie przenieść do L07. Współdzielić atlas zdjęć i elementy sterowania, a ilustrację dopasować osobno do zjawiska.

**Mocowanie.** Od ustalenia i podparcia przejść do imadła i uchwytu, następnie złącza wrzeciona, oprawki, mocowania noża i pomiaru bicia. Wspólny czujnik powinien pokazywać, co jest mierzone, gdzie jest końcówka i jakie są jednostki. Wynik uproszczonego rachunku sił nie może potwierdzać bezpieczeństwa mocowania.

**Materiały.** Zachować wyszukiwarkę i porównanie w jednym panelu. Źródło przechowywać dla zestawu materiał, stan, operacja, narzędzie i warunki. Statusy „potwierdzone”, „odczyt niepewny” oraz „brak danych w tej tabeli” mają być spójne z kalkulatorem. Przy zmianie danych wejściowych wyczyścić nieaktualny wynik i pokazać przyczynę. Zachować rozróżnienie między danymi użytkownika a katalogiem.

### Powiązane materiały

- [GCat-Powstawanie-wiora.html](prototypy/GCat-Powstawanie-wiora.html) — prototyp L01.
- [GCat-08-01-Zamocowania.html](prototypy/GCat-08-01-Zamocowania.html) — prototyp 08.01.
- GCat-Postep-audytu.md
- [GCat-20-demonstracji.zip](demonstracje/START.html) — 8 demonstracji toczenia i 12 frezowania według raportu 03.
- [GCat-Geometria-ostrza.html](prototypy/GCat-Geometria-ostrza.html) — trzy widoki geometrii.
- [GCat-Dobor-frezu.html](prototypy/GCat-Dobor-frezu.html) — przekroje, wybór zastosowania i kalkulator.

<a id="paczki"></a>

## 2. Kolejność wdrożeń dla Claude Code

**P0** oznacza ryzyko w przykładzie wymagające natychmiastowej reakcji. **P1** obejmuje wynik, dobór lub objaśnienie mogące wprowadzić w błąd. **P2** służy czytelności, spójności i łatwiejszej nauce. **P3** obejmuje rozszerzenia po odbiorze podstaw. Priorytet w rejestrze odnosi się do wskazanego zadania, a nie do całej strony.

| Paczka | Zakres i zależności | Warunek odbioru |
|---|---|---|
| A · Ryzyko | 04.18 G32, 05.03 i 07.L01 wióry, 08.02–04 mocowanie, 09.02 chłodziwo. | Pięć powrotów sprawdzonych w ustalonym układzie. Niewyjaśniony wybieg pozostaje jawnie oznaczony. Ostrzeżenia przed poradami. Żadna karta nie podaje nieuzasadnionej nastawy ani gwarancji mocowania. |
| B · Odtwarzacz | Po A. Ujednolicić X, R, S, T, tryby G96/G97, stan po przewijaniu i opis cykli. | Odtwarzanie, cofnięcie i skok do tego samego bloku dają identyczne dane. Tryb średnicowy nie zmienia współrzędnych wewnętrznych przez samą zmianę etykiety. |
| C · Obliczenia | Po A. Jedno źródło danych dla tekstu, tabel, wykresów i kalkulatorów. Integracja z B przed odbiorem. | Testy liczbowe poniżej, walidacja granic i identyczny wynik po resecie. |
| D · ISO | Po A. Tabele pozycji kodu, wielkości i grup. Po C sprawdzić powiązane kalkulatory. | Kod i rysunek zgadzają się z kartą producenta. Brak danych nie daje zielonego potwierdzenia zgodności. |
| E · Lekcje | Po B, C i D. Poprawić treść, rysunki, demonstracje oraz opisy sterowania. | Każdy przykład ma te same dane w widoku, kodzie i obliczeniach. Oddzielić geometrię nominalną od rzeczywistego wyniku. |
| F · Nawigacja | Po ustaleniu adresów w E. Strona główna, katalogi, Podstawy i linki. | Obie ścieżki działają, można wrócić do filtrów, nie ma pustych kart. |
| G · Odbiór | Po E i F. Próby na komputerze i telefonie, dostępność, WebGL, brak WebGL i demonstracje. | Zapisać wyniki dla każdej karty. Nie podnosić zbiorczo statusów na podstawie samego kompilowania aplikacji. |
| H · Rozwój | Po odbiorze obszaru. Prototypy, dodatkowe przykłady, brakujące tematy. | Jedna funkcja na próbę. Każda nowa lekcja odpowiada na pytanie, którego obecna treść nie wyjaśnia. |

B, C i D można rozwijać niezależnie po A. Przed połączeniem ocenić wspólne dane narzędzia i obrabiarki. Paczki oznaczają zakresy prac. Każdą można podzielić na mniejsze PR.

<a id="rejestr"></a>

## 3. Rejestr i kryteria odbioru

Każdy wiersz wskazuje dominujące zadanie w jednym raporcie. Zależności i dalsze poprawki z tego samego raportu pozostają w aneksie. Liczba wierszy nie jest liczbą wykrytych usterek.


### Struktura i katalogi

| Raport | Priorytet i paczki | Temat | Co poprawić lub sprawdzić |
|---|---|---|---|
| [01](#raport-01) | P1 E F | Strona główna | Poprawić gwint, współrzędne z kropką i opis pomiaru 2D. Sprawdzić przykład płytki 80 × 50 oraz łamanie podpisu. Dwie współrzędne nie wystarczają do oceny całej osi otworu. |
| [02](#raport-02) | P2 F | Technologia | Katalog i ścieżka nauki otwierają ten sam adres. Po dodaniu Podstaw licznik pokazuje dziewięć działów. |
| [03](#raport-03) | P2 E F G | Podstawy | Podać ruch główny i posuw. Sprawdzić każdy z 20 programów w dwóch widokach, opisać braki wizualizacji, nie mnożyć kopii. |
| [04](#raport-04) | P2 F | Katalog narzędzi | Zachować 18 adresów. W filtrze toczenia dać łatwy dostęp do noża zewnętrznego. Sprawdzić cofnięcie, liczniki i dostępne modele. |

### Geometria i frezy

| Raport | Priorytet i paczki | Temat | Co poprawić lub sprawdzić |
|---|---|---|---|
| [04.01](#raport-04-01) | P2 E H | Geometria ostrza | Odnośniki do powierzchni zakończyć na liniach. Przełączać cały zestaw danych. Dla α = 7° i γ = −6° otrzymać β = 89°. |
| [04.02](#raport-04-02) | P1 E H | Rodzaje frezów | Poprawić nazwy, warunki wejścia i opis średnicy roboczej. Każda z siedmiu sylwetek ma prowadzić do właściwej sekcji jednej z pięciu kart. |
| [04.03](#raport-04-03) | P2 B E | Frez palcowy | Odróżnić wysięg, zasięg i długość ostrzy. W przykładzie G41 po stronie X0 przy ruchu +Y i skutecznym promieniu 5 mm oś na prostej ma X−5. |
| [04.04](#raport-04-04) | P2 C E | Frez kulisty i narożowy | Zsynchronizować rysunki z przykładem. Wyjaśnić różnicę między grzbietem geometrycznym a Ra. Przy Ø10 i zagłębieniu 1 mm średnica efektywna wynosi 6 mm. |
| [04.05](#raport-04-05) | P1 C E | Głowica | Poprawić definicję podziałki. Sześć równomiernie rozstawionych ostrzy daje 60°. Przy Ø80 na płycie Y0–60 i osi Y35 zapasy wynoszą 5 i 15 mm. |
| [04.06](#raport-04-06) | P1 B E | Tarczowy i teowy | Usunąć sprzeczność Ø25 i Ø20. Dla T2 Ø20 × 6 po rowku 10 mm pokazać po 5 mm podcięcia. Nie obiecywać jego symulacji na podstawie samego toru z góry. |
| [04.07](#raport-04-07) | P1 C E | Fazowanie | Rozróżnić kąt stożka i fazy. Dla ostrego 90°, h = 2,5 mm i c = 1 mm przekrój ma pokazać średnice 3, 4 i 5 mm. Zmiana czoła przelicza odsunięcie. |

### Otwory i gwinty

| Raport | Priorytet i paczki | Temat | Co poprawić lub sprawdzić |
|---|---|---|---|
| [04.08](#raport-04-08) | P1 B E | Wiertło kręte | G82 dodaje postój. Kształt dna wynika z narzędzia. Porównać powroty w G73 i G83 przy tym samym punkcie odniesienia. |
| [04.09](#raport-04-09) | P1 E | Wiertło z płytkami | Usunąć gwarancję wymiaru Ø20,4 na głębokości 40 mm z samego kodu. Dopisać zakres regulacji, punkt pomiaru i wymagane dane korpusu. |
| [04.10](#raport-04-10) | P1 E | Nawiertak | Rozdzielić pozycjonowanie i nakiełek. Równe kąty stożków nie zapewniają pierwszego styku tylko w punkcie. Pokazać trzy relacje kątów. |
| [04.11](#raport-04-11) | P1 B E | Gwintownik | Rozdzielić ślepy otwór z Z−19,5 i przelotowy z Z−27,5. Pokazać długość pełnego gwintu, nakrój, luz i nawrót G84. |
| [04.12](#raport-04-12) | P1 B E | Frez do gwintów | M16 × 2, luz 1 mm. Po odsunięciu osi o √2 mm obwiednia wchodzi w materiał już na prostej o ok. 0,414 mm. Poprawić moment pierwszego kontaktu na rysunku. |
| [04.13](#raport-04-13) | P1 E | Rozwiertak | Wymaganie Ø10 H7 wskazać jako 10,000–10,015 mm. Sprawdzić wyjście nakroju i prześwit pod płytą. Wynik potwierdza pomiar. |
| [04.14](#raport-04-14) | P1 B E | Wytaczadło | Wyjaśnić warunek wystarczającego naddatku. W G76 frezarki pokazać orientację, odsunięcie Q i powrót G98. Odróżnić od toczenia gwintu. |

### Toczenie

| Raport | Priorytet i paczki | Temat | Co poprawić lub sprawdzić |
|---|---|---|---|
| [04.15](#raport-04-15) | P1 B E | Nóż zewnętrzny | Zachować profil. Pierwsze przejście na materiale daje 1 mm promieniowo i 2 mm osiowo. Dopiero X38 Z−26 opisuje wskazaną fazę 1 × 45°. Sprawdzić G42 i G70. |
| [04.16](#raport-04-16) | P1 B E | Wytaczak | Po przejściu na G96 panel nie powinien przypisywać S1200 z wiercenia do bieżącego toczenia. Sprawdzić minimalną średnicę wejścia, stożek i prześwit. |
| [04.17](#raport-04-17) | P1 B E | Przecinak | Zastąpić „do 75%” przez „o 75%” w konkretnym przykładzie. Z 0,10 zostaje 0,025 mm/obr. Oddzielić rachunek od uniwersalnej nastawy. |
| [04.18](#raport-04-18) | P0 A B | Nóż do gwintów | Pięć powrotów G32 sprawdzić względem Ø20 i czoła. Oddzielnie wyjaśnić Z−24,46 obserwowane w G76 oraz miejsce na wybieg. Nie przenosić automatycznie wyniku na każde sterowanie. |

### Płytki ISO

| Raport | Priorytet i paczki | Temat | Co poprawić lub sprawdzić |
|---|---|---|---|
| [05](#raport-05) | P2 D F | Katalog ISO | Na pierwszym ekranie odróżnić oznaczenie płytki, grupę zastosowania i oprawkę. Sprawdzić miniaturę ISO 513 i dostępność filtrów. |
| [05.01](#raport-05-01) | P1 D | ISO 1832 | Dla konfiguracji z IC 12,7 i przejściem C → T oczekiwane TNMG 220408 zamiast TNMG 210408. Sprawdzić powrót T → C oraz grubość i promień. |
| [05.02](#raport-05-02) | P1 C D | Promień naroża | Dla f = 0,50 i rε = 0,20 mm wyświetlić brak zastosowania modelu zamiast bezwarunkowego 156,25 µm. Sprawdzić granicę f = 2rε oraz czynne fragmenty łuków. |
| [05.03](#raport-05-03) | P1 A D | Łamacze wióra | Przed poradami o zmianie posuwu uwzględnić bezpieczne zatrzymanie zgodnie z instrukcją obrabiarki. Rozdzielić warstwę skrawaną i wiór, zweryfikować oznaczenie producenta. |
| [05.04](#raport-05-04) | P1 D C | Grupy ISO 513 | Wyjaśnić grupy zastosowania materiałów narzędziowych. Oddzielić podgrupy producenta od klasyfikacji ISO. Uzgodnić odczyty wykresu z przyjętym współczynnikiem. |
| [05.05](#raport-05-05) | P1 D | Gatunki i powłoki | „Zgrubna” i „trudne” generują P55 przy skali do P50. Pokazać granicę danych bez wymuszania doboru. Sprawdzić tabelę zużycia i warunki chłodzenia. |
| [05.06](#raport-05-06) | P1 D | ISO 5608 | Rozdzielić kod 12 od długości krawędzi. Dla oprawki PCLNR/L2525M12 porównać rodzinę 1204 z tabelą producenta. Trzy zgodne pola nie potwierdzają fizycznego dopasowania. |

### Obliczenia

| Raport | Priorytet i paczki | Temat | Co poprawić lub sprawdzić |
|---|---|---|---|
| [06](#raport-06) | P2 F H | Katalog obliczeń | Poprawić miniatury 01/02. Dodać ścieżki toczenia i frezowania, zachować adres filtrów oraz przykład frezowania bez powielania wzorów. |
| [06.01](#raport-06-01) | P1 B C | Prędkość skrawania | W przykładzie G97 S1000 następuje po skrawaniu. Opis powinien odróżnić odjazd od przejścia roboczego i pokazać ograniczenie obrotów. |
| [06.02](#raport-06-02) | P1 C E | Posuw | Przy stałym fz i równomiernej podziałce odstęp kolejnych śladów w modelu pozostaje stały. Druga próba utrzymuje stały posuw minutowy i obroty. |
| [06.03](#raport-06-03) | P1 C | Grubość warstwy | Zablokować drugą korektę gotowego fz. W przykładzie 45° liczyć z 0,4 sin 45°, aby tekst i wykres pokazały 2163 N/mm². |
| [06.04](#raport-06-04) | P1 B C | Czas maszynowy | Oddzielić 12,4 s jednego bloku od 13,0 s obu G01 i czasu pełnego cyklu. Przy X42 pokazać Ø42 i R21. |
| [06.05](#raport-06-05) | P1 C | Wydajność | Umożliwić wybór 459 mm/min i wynik 413,1 cm³/min. Po resecie wrócić do tej wartości. Wyjaśnić warunek stałego oporu przy porównaniu mocy. |
| [06.06](#raport-06-06) | P1 C | Moc i moment | Przy Ø200 i ok. 191 obr/min pokazać wymagane 186 N·m i 3,72 kW oraz dostępne 70 N·m i ok. 1,40 kW. Zmienić wniosek o zapasie. |
| [06.07](#raport-06-07) | P1 B C | Wiercenie | Przykład G83 od R2 do Z−34 daje 36 mm. Dla Q5 oczekiwane 8 wejść, dla Q34 dwa. Porównać diagram z parserem osobno. |
| [06.08](#raport-06-08) | P1 B C | Toczenie i wytaczanie | Liczyć przejścia Ø56, Ø52 i Ø51, rozróżnić długość 50 mm od drogi 52 mm. Nie opisywać 9,4 s dla Ø60 jako czasu przejścia z listingu. |

<a id="nowe"></a>

### Proces skrawania · rejestr 07

| ID | Paczka | Zadanie i warunek odbioru |
|---|---|---|
| [07](#raport-07) | P2 F | W katalogu 11 docelowych kart. Zachować dotychczasowe adresy i dostęp do starych sekcji. Każda lekcja ma własną interakcję. |
| [07.L01](#raport-07-L01) | P0 A E | Powstawanie wióra. Podać dane do ćwiczenia bez pobierania próbki z maszyny. Zabezpieczyć również [stary przykład](#raport-07-01). Odróżnić h od h₁. |
| [07.L02](#raport-07-L02) | P1 E | Oddzielić mechanizm powstawania od postaci widocznej na zdjęciu. Sprawdzić możliwość opisania wióra bez identyfikowania jednej pewnej przyczyny. |
| [07.L03](#raport-07-L03) | P1 C E | Na każdej ilustracji określić ciało, na które działają siły. Sprawdzić zwroty, jednostki i zgodność z mocą w 06.06. |
| [07.L04](#raport-07-L04) | P1 E | Rozdzielić źródła i odpływ ciepła. W przykładzie rozszerzalności wskazać długość odniesienia i zmianę temperatury. |
| [07.L05](#raport-07-L05) | P1 E | Oddzielić narost od ubytku materiału ostrza. Użyć wspólnych zdjęć z L07 i L10. |
| [07.L06A](#raport-07-L06A) | P1 E | Chłodzenie i smarowanie. Sprawdzić warunki stosowania zaleceń i zgodność z kartą tytanu w 09.02. |
| [07.L06B](#raport-07-L06B) | P1 C E | Oddzielić przygotowanie nowej mieszaniny, pomiar i korektę. Sprawdzić jednostki, współczynnik refraktometru i brak danych. |
| [07.L07](#raport-07-L07) | P1 C E | Odróżnić mechanizm, formę i kryterium zużycia. [Pierwotna karta](#raport-07-02) dokumentuje ograniczenia przykładu. |
| [07.L08](#raport-07-L08) | P1 C E | Dla wykresu Taylora podać osie, znak nachylenia, zakres dopasowania i założenia kosztu. |
| [07.L09](#raport-07-L09) | P1 C E | Przed kalkulacją obrotów wskazać kontrolę zamocowania i ostrza. Widmo nie identyfikuje automatycznie przyczyny. |
| [07.L10](#raport-07-L10) | P1 E F | Diagnostyka wałka i kieszeni. Przetestować zmianę odpowiedzi, drogę „Nie wiem” i powrót z tematu źródłowego. |

### Mocowanie · rejestr 08

| ID | Paczka | Zadanie i warunek odbioru |
|---|---|---|
| [08](#raport-08) | P2 F | Zachować sześć wejść, dołączyć dwie lekcje. Zweryfikować 8 kart i powrót z filtrami. |
| [08.01](#raport-08-01) | P2 E | Kostka 20/19 mm. Dwa widoki każdego układu mają pokazać wpływ przesunięcia przy stałym zerze. |
| [08.02](#raport-08-02) | P0 A E | Sprawdzić sześć stopni swobody w 3-2-1. Usunąć deklarację wystarczalności 240 N bez modelu obciążeń. |
| [08.03](#raport-08-03) | P0 A C | Przywrócić pominięty punkt tabeli imadła. Wycofać uniwersalne zalecenia 54 i 81 N·m według materiału. |
| [08.04](#raport-08-04) | P0 A E | Rozdzielić zacisk zewnętrzny i rozprężny. Sprawdzić kierunki sił, kontakt kła i warunki stosowania danych uchwytu. |
| [08.05](#raport-08-05) | P1 E | Na przekroju wyróżnić rzeczywiste powierzchnie styku. Dla 7:24 zmiana dotyczy średnicy. |
| [08.06](#raport-08-06) | P1 D E | Rozdzielić chwyt i część skrawającą. Przy porównaniu bicia pokazać warunki pomiaru. |
| [08.07](#raport-08-07) | P1 C E | Wysięg, długość zamocowania i dostęp oceniać oddzielnie. Podać dokładne punkty odniesienia. |
| [08.08](#raport-08-08) | P1 C E | Osobne widoki bicia i wysięgu. Odczyt TIR, mimośród i ugięcie opisać osobno. |

### Materiały · rejestr 09

| ID | Paczka | Zadanie i warunek odbioru |
|---|---|---|
| [09](#raport-09) | P2 F | Cztery karty od materiału części do ćwiczenia. Zachować dwa istniejące adresy, odtworzyć wejścia z dawnych kotwic i ukryć filtry bez wpływu na wyniki. |
| [09.01](#raport-09-01) | P1 C D | Wyszukiwanie i porównanie w jednym panelu. Źródło przypisać do operacji, stanu i narzędzia. Sprawdzić trzy rekordy z brakami i dwa niepewne odczyty. |
| [09.02](#raport-09-02) | P0 A E | Usunąć oderwany od układu zakres ciśnienia z tabeli i animacji. Poprawić kᵥ, opis wióra, znaczenie temperatury i podpisy żeliwa. |
| [09.03](#raport-09-03) | P1 D E | Usunąć rachunek +20 HRC, zweryfikować przykład 50 HRC i ograniczenia CBN. Opracować interaktywny przekrój płytki z osobnymi opisami podłoża, powłoki, procesu i gatunku. |
| [09.04](#raport-09-04) | P1 C E | Dwa przypadki, wałek i kieszeń. Uczeń może zakończyć zadanie uzasadnionym wskazaniem brakujących danych. Brak automatycznej nastawy przy niedopasowaniu tabeli. |

<a id="testy"></a>

## 4. Wspólne testy przed odbiorem

Wartości odnoszą się do przykładów z raportów. Nie są nastawami produkcyjnymi. Poniższe testy dotyczą zmian do wykonania. Weryfikacja rachunkowa nie zastępuje testu symulatora.

| Test | Warunki | Oczekiwany rezultat i strony |
|---|---|---|
| T01 · Powroty | 04.18, Ø20, Z0, wszystkie pięć ruchów powrotnych | Odtworzyć pierwotny problem przy interpolacji liniowej. Po korekcie sprawdzić przejazd przed czoło przy wycofanym X i dopiero potem dosunięcie. Osobno sprawdzić wybieg, szczęki, bazę i obwiednię narzędzia. |
| T02 · Średnica | 04.15–18, 06.04, 06.08. X36 → X42 w trybie średnicowym | Widoczne Ø36 → Ø42 oraz R18 → R21. Wewnętrzny promień nie jest dowodem błędu toru. Sprawdzić również tryb promieniowy i brak wpływu na frezarkę. |
| T03 · Stan programu | 04.16, 06.01, 06.08. Zmiana narzędzia, G96, G97, cofanie i reset | Odróżnić wartość zadaną od wyliczonych obrotów. Uwzględnić ograniczenie. Brak danych wyświetlać jawnie. Zachować zera w T0101. |
| T04 · Cykl | 04.08 i 06.07, R2, Z−34, G90 | W przyjętym modelu liczba wejść to zaokrąglenie w górę z 36/Q. Dla Q = 5, 10, 34, 36 odpowiednio 8, 4, 2, 1. Sprawdzić także klawisz End i ostatni krok. |
| T05 · Zaokrąglenia | 04.03–05, 04.07 i 06.01–03 | Stosować pełną precyzję do końca. Przy świadomie przyjętej wartości fz = 0,14 pokazać ją jako wartość wybraną. Nie traktować różnicy π i 3,14 jak błędu toru. |
| T06 · Model liczbowy | 04.04, 05.02, 06.03, 06.05 | Dla zerowej głębokości, zerowej warstwy i wyjścia poza zakres pokazać przyczynę braku wyniku. Nie pozostawiać poprzedniej liczby. Obsłużyć przecinek dziesiętny. |
| T07 · Napęd | 06.05–06.06 i 06.08. Ten sam punkt pracy | Porównywać moc i moment na tym samym wale i przy tych samych obrotach. Przy 191 obr/min i 70 N·m wychodzi ok. 1,40 kW. Nie sumować dwóch opisów tego samego ograniczenia. |
| T08 · ISO | 05.01, 05.04–06. Zmiana kształtu, wielkości, warunków | Kod, podświetlenie, tabela i dostępne warianty zmieniają się razem. Nieznana kombinacja ma wyjaśnienie. Wymiar odczytywać z właściwej tabeli. |
| T09 · Urządzenia | Strona główna, katalogi, artykuły, modele | Sprawdzić szerokości 360, 390 i 1366 px, oba motywy, dotyk, klawiaturę, powiększenie i czytnik. Bez WebGL pokazać rysunek i opis. Przy małym ekranie zapewnić dostęp do legendy bez zasłaniania rysunku. |
| T10 · Demonstracje | Każdy z 20 programów w raporcie 03 | Zapisać osobno wynik parsowania, tor 2D i widok 3D. Porównać półfabrykat, punkt zerowy, narzędzie, stronę korekcji i pozycję końcową. Jeśli model nie odwzorowuje zabiegu, dopisać ograniczenie. |


### Próby dodatkowe 07–09

| ID | Próba | Warunek zaliczenia |
|---|---|---|
| T11 | L01, L02 i 05.03, wejście bezpośrednio do ćwiczenia | Ostrzeżenie widoczne przed zadaniem. Dostępne gotowe dane. Brak zachęty do pobierania wióra z maszyny w ruchu. |
| T12 | L06B, nowa mieszanina 200 l, 6% obj. | Model objętościowy pokazuje 12 l koncentratu i 188 l wody. Nie stosować wyniku w trybie korekty istniejącego stężenia. |
| T13 | L07 i L08, prognoza 24 min z dwóch punktów | Widoczna etykieta ekstrapolacji i zakres modelu. Brak potwierdzenia czasu bezpiecznej pracy. |
| T14 | L10, Ø30,000 ± 0,020 mm, ostatni wynik 30,019 mm | Odległość do górnej granicy 1 µm. Zmiana odpowiedzi usuwa stary wniosek. |
| T15 | 08.02–04, wyzerowanie lub brak składowych obciążenia | Brak automatycznego potwierdzenia mocowania. Odwrócenie sposobu zacisku zmienia odpowiedni schemat. |
| T16 | 08.05–06, 7:24 przy 24 mm, frez Ø10 z chwytem Ø12 | Różnica średnic 7 mm. Do doboru mocowania używany jest chwyt Ø12 oraz jego kształt. |
| T17 | 08.07–08, 42 + 6 mm przy D16, wskazania −0,004 i +0,006 mm | Wysięg minimalny 48 mm i L/D = 3. Osobna ocena długości zamocowania. Rozstęp wskazań 0,010 mm bez automatycznego wniosku o przyczynie. |
| T18 | 09.01, CuZn39Pb3, Cu-ETP i Inconel 718, zmiana toczenia na wiercenie w tabeli z luką | Sprawdzić panel, bezpośrednie wejście do kalkulatora i powrót. Bez źródła nie kopiować prędkości ani obrotów. |
| T19 | 09.02–03, tytan, CBN, węglik, powrót | Stan przycisku, legenda i karta zgodne. 715 − 671 = 44 °C dla obliczonych maksimów. Pokazać osobno schemat powłoki. |
| T20 | 09.04, Ø42 → Ø40, kieszeń R6, frezy Ø8, Ø12, Ø16 | aₚ = 1 mm w toczeniu. W kieszeni kolejno łuk środka R2, punkt graniczny, brak możliwości wykonania promienia. Po zmianie R6 na R4 unieważnić poprzednią ocenę. |
| T21 | Wszystkie działy, klawiatura, dotyk, 320, 360 i 390 px, szeroki ekran, zoom 200% | Etykiety bez kolizji, czytelne jednostki, dostępna alternatywa dla animacji i działający powrót z filtrami. |
| T22 | Migracja 07 i 09, zapisane linki bezpośrednie z fragmentami | Dawne adresy prowadzą do właściwej treści. Obsługę dawnych kotwic sprawdzić w przeglądarce, w tym po odświeżeniu i cofnięciu. |

### Jak odróżnić błąd od ograniczenia modelu

- W 04.15 wcześniejszy nagłówek o fazie może sugerować błąd programu. Tekst raportu wskazuje na brak wymiarowania. Zachować geometrię i doprecyzować wymiary.
- W 05.02 przy f równym 2rε idealne okręgi są styczne. Wyświetlić przypadek graniczny, sprawdzić rzeczywiste łuki i zakres przybliżenia. Dla f większego niż 2rε nie ma przecięcia w tym modelu.
- W 06.07 niezgodność potwierdzono w diagramie. Przed zmianą parsera odtworzyć cykl i udokumentować sterowanie oraz punkt, od którego liczony jest pierwszy krok.
- W 04.18 można wykazać przecięcie geometryczne przy określonym przebiegu G00. Przebieg rzeczywistej obrabiarki zależy od konfiguracji. Nie przedstawiać przykładu jako programu dopuszczonego na maszynę.

## 5. Rysunki, modele i widżety

| Strony | Co pokazać lub poprawić | Co powinien zrozumieć użytkownik |
|---|---|---|
| 01–03 | Zastępczy przekrój bez WebGL, ruch główny i posuw, skrót do tego samego programu z atlasu i lekcji | Co obraca się w danej operacji i gdzie odbywa się skrawanie |
| 04.01 | Klin, naroże i obracane płaszczyzny. Końce odnośników na powierzchniach, znak γ, strzałka ruchu przy λ | Zmiana kąta natarcia wpływa na kąt klina |
| 04.02–03 | Wybór „Co chcesz wykonać?”, siedem profili, widok od czoła, suwak wysięgu, dwa obrysy G41 | R2 w planie i R2 przy dnie mają inne znaczenie |
| 04.04–07 | Dₑ i przekrój grzbietu, położenie głowicy, stany rowka po T1 i T2, stożek ostry i ścięty | W którym miejscu mierzyć średnicę i kiedy przekrój ujawnia więcej niż widok z góry |
| 04.08–10 | Ślad wierzchołka i pełnej średnicy, oś korpusu wiertła, kąty obu stożków | Co rzeczywiście wyznacza współrzędna Z |
| 04.11–14 | Nakrój i pełny gwint, pierwszy kontakt frezu, prześwit pod płytą, orientacja ostrza przy powrocie | Jaka przestrzeń jest potrzebna do wejścia i wyjścia |
| 04.15–18 | Kontur nominalny, promień płytki, oznaczenie Ø/R, stożek otworu, wybieg gwintu i powroty | Jak odczytać tor bez mylenia współrzędnej z wymiarem części |
| 05.01–06 | Dekoder płytki i oprawki, granica modelu grzbietu, mapa f–aₚ, litery obok kolorów, zakres skali gatunku | Co pochodzi z normy, co z tabeli konkretnego producenta, kiedy brakuje danych |
| 06.01–05 | Dwa tryby posuwu, wspólne suwaki i reset, grubość przed odkształceniem, oś czasu G01, regulacja vf co 1 | Którą wielkość utrzymano stałą podczas porównania |
| 06.06–08 | Punkt pracy na charakterystyce, przekrój cyklu od R, tabela średnic dla kolejnych przejść | Co ogranicza napęd i skąd wynika czas |

**Zasada minimalizmu.** Na pierwszym ekranie pokazać jedno pytanie praktyczne i główną ilustrację. Dodatkowe wzory, warianty i źródła rozwijać na żądanie. Pierwszeństwo ma poprawienie istniejącej interakcji. Prototypy HTML służą do porównania zachowania przed integracją z GCat.

## 6. Brakujące treści i powtórzenia

| Temat | Miejsce docelowe | Decyzja o zakresie |
|---|---|---|
| Ruchy podstawowe i rozpoznawanie metod | 03 | Użyć uzgodnionego atlasu. Z narzędzi prowadzić prosto do odpowiedniej demonstracji. |
| Budowa, wykonanie, liczba ostrzy i podziałka | 04 · Podstawy budowy | Jeden wspólny tekst. W kartach pokazywać wpływ cechy na konkretny zabieg. |
| Noże prawe, lewe, neutralne, profilowe i kształtowe, mocowanie płytki | 04 · Toczenie | Wprowadzenie przed wyborem noża. Odczyt oznaczeń pozostaje w 05.06. |
| Frezy zgrubne, HFM, aluminium, zmienna podziałka i helisa | 04 · Frezowanie | Rozwinąć w kartach specjalistycznych. Podstawowy przegląd zachowuje siedem sylwetek. |
| Dobór parametrów frezowania | 06 | Najpierw wspólne studium przypadku z 06, później samodzielna lekcja, jeśli nadal jest luka. Łączyć 06.01 → 02 → 03 → 04 → 05 → 06. |
| Współbieżne i przeciwbieżne | 03 i docelowa strategia | Dodać porównanie z kierunkiem posuwu. Przed utworzeniem osobnej karty sprawdzić istniejącą sekcję strategii. |
| Grubość warstwy, wiór, łamacz | 06.03, 05.03 i odnośnik do Procesu | Obliczenia w 06.03, dobór łamacza w 05.03. Do opisu powstawania wióra prowadzi jeden link. |
| Materiał części, zastosowanie płytki, gatunek i powłoka | 05.04–05 oraz odnośnik do Materiałów | Nie kopiować tabel materiałów w każdej karcie. Oddzielić normę od danych producenta. |
| Pogłębiacz, wygniatak i pozostałe metody atlasu | P3 | Odłożyć rozbudowę do kolejnego etapu. Nie tworzyć martwych odnośników. |

Opcje ze strony głównej do późniejszej oceny obejmują pytanie dnia, powrót do lekcji, atlas narzędzi i diagnostykę problemów. Nie są warunkiem wydania aktualnych poprawek.

### Wspólne elementy i ich miejsce utrzymania

| Treść | Miejsce główne | Pozostałe użycia |
|---|---|---|
| Grupy ISO, oznaczenie i powłoki | 05.04–05 | 09.01 identyfikuje przedmiot, 09.03 wyjaśnia budowę ostrza. Do danych prowadzi wspólny panel. |
| Obliczenia i jednostki | 06 | 04, 07 i 09 korzystają z tych samych funkcji. W 09.02 pełna interpretacja k_c1, w 05.04 odsyłacz. |
| Wiór, narost, zużycie | 07.L01–02, L05 i L07 | 05.03 dobiera łamacz, 09.02 przedstawia wpływ materiału, L10 korzysta z atlasu. |
| Mocowanie i wysięg | 08 | 04 definiuje narzędzie, 07.L09 odsyła do kontroli, 09.04 sprawdza dostęp. |
| Ćwiczenie końcowe | 09.04 | Zwraca do 05, 06 i 08 z wybraną operacją. Nie powiela tabel producenta. |

<a id="wykonawca"></a>

## 7. Instrukcja dla Claude Code

> Zacznij od paczki A. Odczytaj 04.18, 05.03, 07.L01, 07.01, 08.02–04 i 09.02 z aneksu, następnie znajdź aktualne pliki po slugach w repozytorium mtkittles/GCat. Porównaj stan gałęzi z wersją opisaną w raporcie. Jeśli problem jest już rozwiązany, zapisz dowód i nie powielaj poprawki. Dla każdej otwartej kwestii podaj warunki odtworzenia, przygotuj minimalną poprawkę i test. Zmiany wspólnego komponentu sprawdź na wszystkich wskazanych kartach. Zachowaj istniejący styl, adresy i symulator. Nie oznaczaj lekcji jako zweryfikowanej bez dowodów. Pokaż zmienione pliki, wyniki, ograniczenia i następny krok. Nie publikuj zmian na produkcji.

**Przykład zapisu odbioru** 

| ID | Wersja i PR | Próba | Wynik | Dowód | Co pozostaje |
|---|---|---|---|---|---|
| 04.18 / T01 | do wpisania | Powroty 1–5, widok ZX | do wykonania | współrzędne i zrzut | wybieg i konfiguracja sterowania |
| 06.07 / T04 | do wpisania | Q5, Q10, Q34, Q36 | do wykonania | diagram i tabela ruchów | weryfikacja właściwej instrukcji |

Po paczce G sporządzić listę rozbieżności pozostawionych otwartych. Wykonawca zapisuje dla każdego testu wersję, stan przed i po, dowód oraz ograniczenia. Zamknąć tylko pozycje z wynikiem i dowodem. Kolejne działy pozostają poza zakresem.

<a id="aneks"></a>

## 8. Pełne karty wdrożeniowe

Poniżej zachowano treści 38 opracowań z wydania 01–06 oraz 26 bieżących kart z działów 07–09. Na końcu zamieszczono 2 pierwotne audyty działu 07, przydatne do odtworzenia konkretnych usterek. Starsze pytania, kolejność i lokalne priorytety stanowią historię decyzji. Obowiązuje rejestr na początku raportu. Wartości liczbowe w opisach usterek i fragmentach kodu są materiałem do prób. Nie używać programów z aneksu bezpośrednio na obrabiarce.


---

<a id="raport-01"></a>

## Źródło 01

GCat-01-Strona-glowna.md

### GCat • Raport 01 — Strona główna

[Strona główna](https://gcat.pl/) · 17 grudnia 2026 · wersja 37c8d6e  
**Zamknięto ustalenia kierunkowe.** Raport dokumentuje audyt. Strona pozostaje bez zmian.

#### Pięć decyzji właściciela

1. GCat łączy naukę od podstaw z bazą wiedzy i narzędziami dla praktyków. Obie grupy powinny mieć własną drogę do wspólnych materiałów.
2. Zachować obecny nagłówek i wymienić podpis na podany poniżej.
3. Zachować minimalizm i rozwijać interaktywne modele techniczne 3D.
4. Na razie komunikację prowadzić pod marką GCat, bez eksponowania autora.
5. Na obecnym etapie pominąć wersję płatną i podział funkcji według ceny.

##### Nagłówek i podpis do wdrożenia

> **Nauka, symulacja i technologia obróbki CNC.**
>
> Naucz się programować obrabiarki CNC, dobierać narzędzia i parametry skrawania oraz sprawdzać dokładność wykonania części. Korzystaj z interaktywnych modeli, kalkulatorów i symulatora G-kodu.

#### Ocena i zakres

Ocena ekspercka 8/10. Przegląd pulpitu w ciemnym motywie, 1348 × 926 px, od nagłówka po stopkę. Sprawdzono przejście do [pierwszego ćwiczenia](https://gcat.pl/zadania/pierwszy-ruch), działanie podręcznych narzędzi i podgląd programu. Do sprawdzenia pozostają telefon, model z aktywnym WebGL i zachowanie użytkowników. Liczba 360 pozycji pochodzi z deklaracji serwisu.

Najlepiej działają trzy karty tematyczne, wyraźny przycisk ćwiczenia i przykład jednej płytki mocującej łączący rysunek, technologię, program i pomiar. Ćwiczenie od razu daje konkretne zadanie poprawienia wymiaru. Plan na siedem dni jest trudniejszy do znalezienia, bo pojawia się dopiero po nowych artykułach.

#### Rekomendacje do rozpatrzenia

Poniższe propozycje wymagają odrębnej decyzji. Zachowano identyfikatory z audytu.

| ID | Obserwacja i proponowana zmiana |
|---|---|
| SG-01 | W programie płytki występują `Z50.` i `Z5`. Ujednolicić zapis współrzędnych i promieni z jawną kropką, wyjaśnić zależność od konfiguracji FANUC 3401#0 DPI. Zweryfikować ponownie tor w symulatorze. |
| SG-02 | Dla hasła „gwint” zastąpić „jedna nitka gwintu na przejście” opisem synchronizacji posuwu z obrotami wrzeciona. Kolejne przejścia mogą pogłębiać ten sam rowek śrubowy. Rozdzielić przykłady według sterowania. |
| SG-03 | Nazwać wynik „Położenie środka otworu w przekroju 2D”. Dwie współrzędne nie wystarczą do oceny przebiegu osi na całej długości. Podać założenia dotyczące modyfikatorów i niepewności. |
| SG-04 | Dla płytki 80 × 50 mm podać materiał, grubość, stan półfabrykatu, naddatki i frez. Pokazać szerokość skrawania aₑ i głębokość aₚ. Odsunięcie środka freza o promień samo w sobie nie określa szerokości skrawania. |
| SG-05 | Zastąpić „Bazy z rysunku wracają w imadle” pytaniem „Jak ustalić i zamocować przedmiot w imadle?”. Wskazać powierzchnie bazowe, opór wzdłużny i sposób odtworzenia układu baz. |
| SG-06 | Treść ustalona powyżej. Po wdrożeniu sprawdzić łamanie dłuższego podpisu i widoczność przycisków na telefonie. |
| SG-07–09 | Uprościć opis Technologii do konkretnych czynności. Rozważyć pełny logotyp w górnej belce i skróty do planu nauki oraz kalkulatorów przy kartach. |
| SG-10–12 | Bez WebGL pokazać rysunek zastępczy w miejscu pustego panelu. Rozwinąć nazwy parametrów i dodać „Pokaż obliczenia”. Podlinkować bibliografię, rozdzielić normy, instrukcje i materiały uzupełniające. |
| SG-13–14 | Rozważyć model powstawania wióra oraz odczyty X, Y, Z, F, S i aktywnego bloku w symulatorze. |
| SG-15–18 | Do wyboru w przyszłości pozostają pytanie dnia, powrót do lekcji, atlas narzędzi i diagnostyka problemów skrawania. |

#### Kontrole liczbowe do powtórzenia po zmianach

- Frezowanie przy 120 m/min, 4 ostrzach i 0,05 mm/ostrze. Dla średnicy 10 mm uzyskano 3820 obr/min i 764 mm/min, dla 20 mm odpowiednio 1910 obr/min i 382 mm/min. Średnica 0 wyłącza wynik. Warto wyjaśnić przyczynę przy polu.
- Przykład płytki. Dla 75 m/min i średnicy 10 mm obliczenie daje około 2387 obr/min. Przy 2400 obr/min, trzech ostrzach i 0,056 mm/ostrze wynik to 403,2 mm/min. Pokazane 400 mm/min odpowiada zaokrągleniu.
- Pozycja 2D przy Δx = 0,03 mm i Δy = −0,04 mm. Wynik średnicowy 0,100 mm. Przy limicie 0,100 mm strona wyświetla „zgodny”, przy 0,099 mm „niezgodny”. To test geometryczny bez reguły decyzji pomiarowej.

#### Dokumentacja porównawcza

- [FANUC 0i-F Plus, B-64693EN-1/01](https://www.fryermachine.com/pdf/Fanuc%20Series%200i%20MODEL%20F%20Plus%20Connection%20Manual%20%28Function%29_B-64693EN-1_01.pdf) — zapis dziesiętny i DPI.
- [Sandvik Coromant, wzory frezowania](https://cdn.sandvik.coromant.com/files/sitecollectiondocuments/services/metal-cutting-e-learning/formulas-and-definitions/formulas-and-deinitions-for-milling-metric-enu.pdf) — prędkość obrotowa i posuw.
- [Haas, instrukcja tokarki](https://www.haascnc.com/content/dam/haascnc/en/service/manual/operator/english---lathe-ngc---operator%27s-manual---2025.pdf) i [Siemens, SINUMERIK 802S/C](https://support.industry.siemens.com/cs/attachments/28546645/802SC_BPD_0803_en.pdf) — porównanie G32 i G33 w konkretnych sterowaniach.
- [GD&T Basics, Position](https://app.gdandtbasics.com/symbol/true-position) — pomocnicze objaśnienie przestrzennego pola tolerancji.

[Powrót do planu](#decyzje) · [Rejestr zadań](#rejestr)

---

<a id="raport-02"></a>

## Źródło 02

GCat-02-Technologia.md · wersja 1

### GCat • Raport 02 — Układ działu Technologia

[Technologia](https://gcat.pl/technologia) · 17 grudnia 2026 · ustalenia kierunkowe zamknięte. Wdrożenie pozostaje osobnym etapem.

#### Ustalenia z 17 grudnia

1. Dwie drogi do tych samych artykułów. Ścieżka „Uczę się od podstaw” prowadzi krok po kroku. Katalog „Szukam konkretnego tematu” pozwala przejść od razu do wybranego zagadnienia.
2. Przed Narzędziami dodajemy kategorię „Podstawy obróbki skrawaniem”. Odpowiedź „Tam” odczytano jako „Tak”. Po dodaniu kategorii katalog będzie miał dziewięć działów.
3. Zakres obejmuje operatorów, programistów CNC, technologów i studentów kierunków mechanicznych. Zachowujemy oznaczenia poziomu trudności.

#### Stan zastany i rekomendacje redakcyjne

Osiem kart sprawdza się jako katalog. Pierwsza karta wyróżnia Narzędzia, a dobór materiału pojawia się dopiero na szóstej pozycji. Dla ucznia warto pokazać krótką trasę przez istniejące artykuły. Dla praktyka pozostawić wyszukiwarkę i swobodny wybór działu. Obie drogi mogą korzystać z tych samych adresów.

#### Inwentaryzacja w kolejności widocznej na stronie

| Dział | Liczba | Zalecenie |
|---|---:|---|
| [Narzędzia](https://gcat.pl/technologia/narzedzia) | 18 | Zostawić geometrię na początku. Dalszy wybór podzielić według operacji. |
| [Płytki ISO](https://gcat.pl/technologia/plytki-iso) | 6 | Wyjaśnić związek z materiałem obrabianym. Wskazać również oprawki ISO 5608. |
| [Obliczenia](https://gcat.pl/technologia/obliczenia) | 8 | Ujednolicić nazwę z wejściem „Parametry i wzory” na pulpicie. Zaproponować pełny przykład frezowania. |
| [Proces skrawania](https://gcat.pl/technologia/proces) | 5 | Powstawanie wióra przenieść na początek ścieżki. Zużycie, trwałość i drgania omówić po przykładzie obróbki. |
| [Mocowanie](https://gcat.pl/technologia/mocowanie) | 6 | Rozdzielić nagłówkami mocowanie narzędzia i przedmiotu. |
| [Materiały](https://gcat.pl/technologia/materialy) | 2 | W ścieżce zacząć od materiału części, potem dobierać materiał ostrza. |
| [Strategie obróbki](https://gcat.pl/technologia/strategie) | 4 | Przed frezowaniem trochoidalnym wprowadzić wybór kierunku frezowania i sposób wejścia w materiał. |
| [Proces technologiczny](https://gcat.pl/technologia/proces-technologiczny) | 11 | Na starcie wykorzystać słownik operacji i zabiegów. Na końcu zostawić projektowanie procesu wałka. |

Łącznie 60 różnych adresów artykułów. Porównano spisy, wybrane opisy i karty. Pełna ocena treści, ilustracji i źródeł każdego artykułu pozostaje osobnym etapem.

#### Proponowana kolejność dla początkującego

1. Rozpoznać toczenie, frezowanie i wiercenie na jednej ilustracji. Wskazać ruch główny i posuwowy.
2. Połączyć [geometrię ostrza](https://gcat.pl/technologia/narzedzia/geometria-ostrza) z [powstawaniem wióra](https://gcat.pl/technologia/proces/wior).
3. Zidentyfikować materiał części i dobrać materiał narzędzia.
4. Wybrać narzędzie do konkretnej operacji. Czytanie kodu płytki udostępnić jako odgałęzienie dla narzędzi składanych.
5. Ustalić przedmiot, dobrać mocowanie i sprawdzić wysięg narzędzia.
6. Wybrać strategię, szerokość i głębokość skrawania. Obliczyć obroty i posuw, następnie zweryfikować możliwości maszyny.
7. Rozpoznać objawy zużycia i drgań. Ocenić wpływ chłodzenia.
8. Zaplanować proces dla całej części i wskazać etapy kontroli.

#### Miejsca możliwych powtórzeń

- **Materiały obrabiane i grupy ISO 513.** Oba opisy zapowiadają sześć grup. W Materiałach umieścić skrawalność i przykłady stopów. W Płytkach wyjaśnić, jak odczytać zakres zastosowania gatunku z katalogu. Zastosować jedną wspólną tabelę.
- **Bazy, ustalanie i mocowanie.** W procesie technologicznym wyjaśnić wybór baz, stopnie swobody i błędy ustalenia. W Mocowaniu pokazać punkty podparcia, opory i kierunki docisku w konkretnym przyrządzie.
- **Kolejność operacji i projektowanie procesu.** Doprecyzować w tytułach, czy chodzi o kolejność zabiegów w jednym zamocowaniu, czy o trasę całej części. Zweryfikować przy lekturze.
- **Zużycie i trwałość ostrza.** Zachować osobno. Pierwszy temat powinien uczyć rozpoznawania form zużycia, drugi określania czasu pracy do przyjętego kryterium.

#### Karta wejściowa i język

Proponowany opis zamiast deklaracji „Obróbka skrawaniem w całości” i „zawsze ze wskazanym źródłem”:

> Poznaj podstawy skrawania i zaplanuj obróbkę części. Wybierz narzędzie, sprawdź sposób mocowania i oblicz parametry skrawania.

Przy wyszukiwarce dodać link „Uczę się od podstaw”. Na dużej ilustracji freza oznaczenia 1–4 mają czytelną legendę. W animacji CNMG zaobserwowano klatkę z podświetlonym G i opisem pola 12. Sprawdzić synchronizację w trakcie przejścia i zapewnić wybór pola kliknięciem. W karcie obrotów dopisać jednostki, np. „D = 20 mm · v꜀ = 150 m/min · n ≈ 2387 obr/min”. W sekcji nowych artykułów wyjaśnić status „szkic”, jeżeli jest widoczny dla czytelnika jako oznaczenie wersji roboczej.

#### Braki w spisie i odniesienia

Nie widać oddzielnych tytułów dla ruchów podstawowych, frezowania współbieżnego i przeciwbieżnego ani doboru parametrów frezowania analogicznego do przykładów toczenia i wiercenia. Przed tworzeniem artykułów sprawdzić sekcje istniejących tekstów. Wystarczającą treść można podlinkować bez jej powielania.

Punkty odniesienia to [Sandvik Coromant, Metal Cutting Technology](https://videos.sandvik.coromant.com/metal-cutting-technology-e-learning) oraz [Manufacturing Processes 4–5, Open Oregon](https://mds.marshall.edu/oa-textbooks/555/). Zaproponowana kolejność jest autorskim układem dla GCat.

[Powrót do planu](#decyzje) · [Rejestr zadań](#rejestr)

---

<a id="raport-03"></a>

## Źródło 03

GCat-03-Podstawy-obrobki-skrawaniem.md · wersja 5

### GCat • Raport 03 — Podstawy obróbki skrawaniem

17 grudnia 2026 · Technologia · projekt nowej kategorii

#### Zakres bieżącego etapu • zamknięty 17 grudnia 2026

**Toczenie i frezowanie** to dwie metody rozwijane teraz. Przygotowano 8 programów toczenia i 12 frezowania do obecnego symulatora GCat. [Toczenie](#toczenie) · [Frezowanie](#frezowanie)

**Pozostałe 13 metod** zachowuje miejsce w planie i krótkie opisy w atlasie. Oddzielne lekcje, modele i programy dla tych metod czekają na kolejny etap. Nie publikować pustych kart ani odnośników do nieistniejących lekcji. W katalogu można użyć etykiety „W planie”. Wcześniejsze koncepcje dotyczące innych metod pozostają materiałem do przyszłej rozbudowy.

**Stan prac.** Raport i programy do przeglądu są gotowe. Nie zmieniano repozytorium ani strony. Testy parsera opisano przy przykładach. Widoki 2D i 3D wymagają jeszcze oceny wizualnej.

#### Docelowy zakres C

Obejmujemy obróbkę wiórową i ścierną. Wprowadzamy także inne metody obróbki ubytkowej, w tym EDM i ECM. W przykładach pierwszeństwo mają zastosowania CNC. Jedna baza artykułów służy do nauki krok po kroku i szybkiego wyszukiwania przez praktyków.

#### Zatwierdzony standard redakcyjny C — narracja hybrydowa

Każdy temat otwiera krótkie zadanie z praktyki. Po nim następują wyróżniona definicja techniczna, model interaktywny i wyjaśnienie oparte na literaturze. Źródła przypisujemy do odpowiednich pojęć. Autorskie przykłady GCat oznaczamy przy treści.

#### Propozycja układu

| Nr | Pytanie przewodnie | Granica tematu |
|---|---|---|
| 1.1 | Czym jest obróbka skrawaniem? | Ostrze, materiał i wiór na jednym przykładzie |
| 1.2 | Jakie są metody obróbki ubytkowej? | Klasyfikacja według mechanizmu usuwania materiału, w tym EDM i ECM |
| 1.3 | Jak rozpoznać sposób obróbki? | Toczenie, frezowanie, wiercenie, rozwiercanie, wytaczanie, przeciąganie, struganie, dłutowanie, szlifowanie, honowanie i docieranie. Grupowanie według zadania |
| 1.4 | Z czego składa się obrabiarka? | Porównanie tokarki, frezarki i szlifierki |
| 1.5 | Co się porusza podczas skrawania? | Ruch główny, posuwowy i wypadkowy |
| 1.6 | Jak nazwać powierzchnie przedmiotu? | Rozpoznawanie powierzchni przed przejściem ostrza, w strefie skrawania i po przejściu |
| 1.7 | Co oznaczają parametry skrawania? | Znaczenie i jednostki. Rachunki w dziale Obliczenia |
| 1.8 | Jak opisać przekrój warstwy skrawanej? | Szerokość i grubość warstwy przed odkształceniem |
| 1.9 | Po co dzielić obróbkę na etapy? | Zgrubna, kształtująca i wykańczająca. Przejście do Strategii |
| 1.10 | Jak powstaje gotowa część? | Przykład od półfabrykatu po kontrolę. Przejście do Procesu technologicznego |

#### 1.1 • Tekst proponowany do publikacji

##### Czym jest obróbka skrawaniem?

*Przykład GCat*

Na rysunku wałek ma średnicę 30 mm. Pręt, z którego go wykonamy, ma średnicę 32 mm. Ile materiału trzeba usunąć z każdej strony?

**Obróbka skrawaniem** polega na usuwaniu materiału za pomocą ostrzy, aby nadać części wymagany kształt, wymiary i właściwości powierzchni. [ZUT, s. 1](https://mkrawczyk.zut.edu.pl/fileadmin/Obrobka_scierna.pdf#page=1)

*Model do wykonania — zmień średnicę końcową i odczytaj głębokość skrawania na przekroju.*

Podczas toczenia pręt obraca się, a nóż przesuwa się wzdłuż jego osi. Ostrze oddziela warstwę materiału, która odkształca się i tworzy wiór. Za ostrzem powstaje nowa powierzchnia wałka.

Średnicę zmniejszamy o 2 mm. Promień zmniejsza się o połowę tej wartości, czyli o 1 mm. Jeśli cały naddatek usuniemy w jednym przejściu, głębokość skrawania wyniesie 1 mm. To przykład geometryczny. Liczbę przejść w rzeczywistym procesie dobiera się do warunków obróbki.

##### Czy ściernica też skrawa?

Tak. W nożu tokarskim łatwo wskazać krawędź skrawającą. W ściernicy rolę drobnych ostrzy pełnią ziarna ścierne. Część ziaren oddziela bardzo małe wióry, inne tylko odkształcają materiał lub trą o powierzchnię. Dlatego szlifowanie zaliczamy do obróbki skrawaniem, choć wiór trudno dostrzec gołym okiem.

##### Sprawdź się

1. Po toczeniu średnica zmalała z 40 do 37 mm w jednym przejściu. Jaka była głębokość skrawania?
2. Czy brak widocznych gołym okiem wiórów wystarcza, żeby wykluczyć skrawanie?

**Odpowiedzi do rozwinięcia** — 1. Głębokość wyniosła (40 − 37) / 2 = 1,5 mm. 2. Nie. Podczas szlifowania ziarna mogą oddzielać mikroskopijne wióry.

**Dalej** — 1.2. Jakie są metody obróbki ubytkowej?  
**Rozszerzenie** — [Geometria ostrza](https://gcat.pl/technologia/narzedzia/geometria-ostrza) oraz [Powstawanie wióra](https://gcat.pl/technologia/proces/wior).

---

#### Wytyczne do ilustracji 1.1 • do omówienia

- Widok wzdłużny pokazuje stopień na wałku, oś, kierunek obrotu i posuw noża równoległy do osi. Wiór wychodzi ze strefy skrawania po powierzchni natarcia. Oznaczyć powierzchnię przed obróbką i po obróbce.
- W widoku czołowym pokazać dwa współśrodkowe okręgi Ø32 i Ø30. Zaznaczyć wymiar aₚ między okręgami wzdłuż promienia. Wymiar średnicy przechodzi przez oś.
- Dwa pola sterują średnicami. Przy jednakowych średnicach pokazać brak naddatku. Jeśli średnica końcowa jest większa od początkowej, wyjaśnić ograniczenie toczenia zewnętrznego. Model zakłada współosiowość i jedno przejście.
- Bez WebGL zachować czytelny przekrój SVG. W trybie ograniczonego ruchu pokazać nieruchomy schemat. Zostawić możliwość ręcznego odsłonięcia wyniku.
- Kontrola ilustracji obejmie gotowy model po jego wykonaniu. Obecnie to specyfikacja.

#### 1.2 • Jakie są metody obróbki ubytkowej? — uzgodniony zakres A

*Przykład GCat*

W stalowej tulei trzeba wykonać otwór, a później dokładnie wykończyć jego powierzchnię. Wiertło pozostawia wyraźne wióry. Po honowaniu trudno je dostrzec. Co w obu przypadkach usuwa materiał?

**Obróbka ubytkowa** polega na usuwaniu części materiału z przedmiotu, aby uzyskać wymagany kształt, wymiary lub stan powierzchni. [Materiał dydaktyczny, s. 50](https://twojaprzyszlosc.edu.pl/wp-content/uploads/2022/08/6-160829202507.pdf#page=50)

##### Gdzie w procesie wytwarzania pojawia się skrawanie?

Korpus pompy można odlać, a następnie sfrezować powierzchnię pod pokrywę i wytoczyć otwór pod łożysko. Jedna część może więc powstawać kilkoma metodami.

| Przykład | Jak powstaje kształt? |
|---|---|
| Odlewanie korpusu | Ciekły metal wypełnia formę i krzepnie. |
| Kucie odkuwki wału | Siła nacisku lub uderzenia wywołuje trwałe odkształcenie materiału. |
| Przyrostowe wytwarzanie prototypu | Kolejne warstwy materiału tworzą część zgodnie z modelem. |
| Frezowanie powierzchni pod pokrywę | Ostrza freza usuwają naddatek. |

To wybrane przykłady technik wytwarzania. W dalszej części porównujemy mechanizmy usuwania materiału.

##### Interaktywny atlas metod obróbki — zatwierdzona koncepcja

Użytkownik wybiera gałąź klasyfikacji, a następnie metodę. Karta pokazuje polską i angielską nazwę, krótki opis, animację, narzędzie lub elektrodę, obrabiarkę, przykład części i odnośnik do rozwinięcia. Rozpoczynamy od dwóch gałęzi skrawania — obróbki wiórowej i ściernej. Obok pokazujemy EDM i ECM jako przykłady innych metod ubytkowych. Drzewo ma pełnić funkcję nawigacji.

Propozycja pierwszego widoku — otwór w tulei. Użytkownik może przełączać schematy, zatrzymać ruch i powiększyć strefę usuwania materiału. Na telefonie gałęzie rozwijają się pionowo. Wersja statyczna zachowuje rysunki, podpisy i odnośniki.

##### Model do wykonania — Co usuwa materiał?

W przekroju tulei użytkownik wybiera oznaczoną strefę i ogląda jej powiększenie. W widoku wiercenia widzi krawędź i wiór, a w widoku honowania ziarna osełki i drobne ślady na powierzchni otworu. Osobna zakładka pokazuje mechanizmy EDM i ECM. Model wyraźnie oddziela porównanie metod od kolejności zabiegów. Nie sugeruje, że wykonanie tulei wymaga wszystkich czterech metod.

##### Cztery przykłady, jedna zasada podziału

| Metoda | Co usuwa materiał? | Klasyfikacja |
|---|---|---|
| Wiercenie wiertłem krętym | Krawędzie wiertła oddzielają wióry | Skrawanie, obróbka wiórowa |
| Honowanie otworu | Ziarna ścierne osełek skrawają drobne fragmenty powierzchni | Skrawanie, obróbka ścierna |
| Drążenie elektroerozyjne (EDM) | Lokalne wyładowania elektryczne w szczelinie między elektrodą a przedmiotem | Obróbka elektroerozyjna |
| Obróbka elektrochemiczna (ECM) | Metal przedmiotu rozpuszcza się anodowo w elektrolicie | Obróbka elektrochemiczna |

Wiercenie i honowanie należą do obróbki skrawaniem. Różnią się geometrią ostrzy i zadaniem. Wiertło może wykonać otwór w pełnym materiale. Osełki wykańczają powierzchnię już istniejącego otworu. EDM i ECM także usuwają materiał, lecz w tych metodach rolę ostrza przejmują inne mechanizmy. To wybrane przykłady obróbki ubytkowej.

**Sprawdź się** — Na karcie operacji widzisz zapis „wykonanie otworu na obrabiarce CNC”. Czy to wystarczy, żeby zaliczyć operację do obróbki wiórowej?

**Odpowiedź do rozwinięcia** — CNC określa sposób sterowania obrabiarką. Otwór mógł powstać za pomocą wiertła albo elektrody. Do klasyfikacji potrzebujesz informacji o sposobie usuwania materiału.

**Dalej** — 1.3. Jak rozpoznać sposób obróbki?

#### 1.3 • Jak rozpoznać sposób obróbki? — zatwierdzony wariant B

*Przykład GCat*

Na pionowym centrum obróbkowym wykonujemy płaską powierzchnię korpusu i otwór pod łożysko. W obu przypadkach obraca się narzędzie. Jak rozpoznać, czy obserwujesz frezowanie, wiercenie, czy wytaczanie?

**Sposób obróbki rozpoznasz po trzech wskazówkach.** Sprawdź, jaki kształt miał przedmiot przed zabiegiem, które krawędzie pracują i jak narzędzie porusza się względem przedmiotu.

##### Ćwiczenie z atlasem — rozpoznaj zabieg

Włącz cztery krótkie sekwencje bez nazwy metody. Uczeń może zatrzymać ruch i porównać przekrój przed zabiegiem i po nim. Po wyborze odpowiedzi model wyróżnia pracujące krawędzie i wyświetla uzasadnienie. Te same ilustracje służą w atlasie jako objaśnienia.

| Co widzisz w tym przykładzie? | Rozwiązanie i wskazówka |
|---|---|
| Obracająca się głowica przesuwa się względem górnej powierzchni korpusu. | Frezowanie czołowe. Kolejne ostrza wchodzą w materiał i wychodzą z niego. |
| Wiertło przesuwa się wzdłuż własnej osi i wykonuje otwór w pełnym materiale. | Wiercenie. W przekroju widać powstawanie otworu od początku. |
| Pojedyncza płytka na obracającym się wytaczadle skrawa ściankę istniejącego otworu. | Wytaczanie. Porównaj średnicę przed przejściem i po nim. Wytaczadła występują również w wersjach wieloostrzowych. |
| Wieloostrzowy rozwiertak usuwa niewielki naddatek w przygotowanym otworze. | Rozwiercanie. Narzędzie wykańcza otwór do wymaganego wymiaru i jakości powierzchni. |

Wytaczanie i rozwiercanie pokazujemy jako dwa przykłady obróbki istniejącego otworu. Wybór zależy od wymagań rysunkowych i stanu otworu. Wykonanie obu zabiegów po kolei nie jest regułą.

##### Pytanie kontrolne

Widzisz obracający się przedmiot. Wzdłuż jego osi przesuwa się nieruchome obrotowo wiertło i powstaje otwór w pełnym materiale. Jaki to zabieg?

**Po odsłonięciu odpowiedzi** — To wiercenie na tokarce. W tym ustawieniu ruch obrotowy wykonuje przedmiot. Odpowiedź podpowiadają geometria wiertła i sposób powstawania otworu.

##### Uzgodniona struktura i proponowane granice tematów

Docelowo artykuł zbiorczy 1.3 oraz 15 osobnych podstron. Teraz rozwijamy 1.3.1 i 1.3.2. Numeracja i zakres szczegółowy poniżej są propozycją redakcyjną. Atlas 1.2 służy do przeglądania metod, lekcja 1.3 do ich rozpoznawania, a każda podstrona do przećwiczenia jednej metody. W ścieżce podstawowej po ćwiczeniu można przejść do 1.4 bez obowiązkowego czytania wszystkich rozwinięć.

| Nr | Podstrona | Główne zadanie ucznia |
|---|---|---|
| 1.3.1 | Toczenie | Rozróżnić toczenie wzdłużne, planowanie czoła i toczenie profilowe |
| 1.3.2 | Frezowanie | Rozpoznać pracę ostrzy przy obróbce płaszczyzny i rowka |

**Etap przyszły • 13 metod do rozbudowy**

| Nr | Podstrona | Główne zadanie ucznia |
|---|---|---|
| 1.3.3 | Wiercenie | Pokazać wykonanie otworu w pełnym materiale |
| 1.3.4 | Powiercanie | Pokazać powiększanie istniejącego otworu wiertłem |
| 1.3.5 | Rozwiercanie | Wyjaśnić rolę naddatku przy wykańczaniu otworu rozwiertakiem |
| 1.3.6 | Wytaczanie | Porównać obróbkę otworu na tokarce i centrum frezarskim |
| 1.3.7 | Pogłębianie | Rozróżnić pogłębienie walcowe i stożkowe pod łeb śruby |
| 1.3.8 | Gwintowanie gwintownikiem | Rozróżnić skrawanie i wygniatanie gwintu wewnętrznego |
| 1.3.9 | Przeciąganie | Prześledzić pracę kolejnych zębów przeciągacza |
| 1.3.10 | Dłutowanie | Rozpoznać suw roboczy i powrotny przy wykonywaniu rowka |
| 1.3.11 | Struganie | Wskazać, który element wykonuje ruch główny w różnych odmianach strugania |
| 1.3.12 | Szlifowanie | Rozróżnić szlifowanie wałka i płaszczyzny |
| 1.3.13 | Honowanie | Powiązać ruch osełek ze śladami na gładzi cylindra |
| 1.3.14 | Docieranie | Wyjaśnić współpracę docieraka i ścierniwa |
| 1.3.15 | Dogładzanie oscylacyjne | Prześledzić ruch oscylacyjny osełki na obracającym się czopie |

#### Zatwierdzony standard wizualny B • wszystkie 15 metod

Korzystamy z obecnych widoków 2D i 3D symulatora GCat w standardzie wskazanym przez właściciela jako „strong”. Każdy rodzaj obróbki otrzymuje własny nowy program demonstracyjny w GCat. Artykuł i atlas powinny uruchamiać ten sam przykład. Zdjęcia i filmy pozostają na później. Nie planujemy równoległego symulatora.

##### Zasady wdrożenia

- Każdy program ma nazwę zabiegu, określony półfabrykat, punkt zerowy, narzędzie, oczekiwany ruch i objaśnienie tego, co warto obserwować. Dla każdej nowej demonstracji sprawdzić osobno kod, tor 2D i usuwanie materiału w 3D.
- Na etapie przeglądu używamy odnośników z parametrem kod. Docelowo zalecany jest wpis w bibliotece GCat otwierany parametrem program, z przypisanym narzędziem i półfabrykatem. Źródła w repozytorium mtkittles/GCat — src/lib/simLink.ts, src/app/symulator/SimPage.tsx, src/lib/programLibrary.ts.
- W kodzie widoczne są tryby mill oraz lathe. Dla pozostałych kinematyk, szczególnie przeciągania, dłutowania, strugania i obróbki ściernej, najpierw ustalić, jakie ruchy i narzędzia obsługuje silnik. Gdy odwzorowany jest tylko ruch, podpisać widok „Schemat toru”. W razie potrzeby rozszerzyć obecny symulator.

<a id="toczenie"></a>

#### 1.3.1 • Toczenie — programy do przeglądu

##### Jak uzyskać na wałku płaskie czoło i mniejszą średnicę?

*Przykład GCat.* Z pręta o średnicy 32 mm wykonujemy wałek z czopem Ø30 mm o długości 40 mm. Po odcięciu pręta na jego czole zostały ślady piły. Najpierw planujemy czoło, od którego odmierzymy długość czopa. Następnie toczymy powierzchnię walcową. Co zmienia się w ruchu noża?

**Toczenie** to sposób obróbki wiórowej, w którym główny ruch obrotowy wykonuje przedmiot obrabiany. W typowej tokarce nóż wykonuje ruch posuwowy. Kierunek posuwu względem osi obrotu pomaga rozpoznać odmianę toczenia. [Politechnika Krakowska, rozdz. 1.1](https://m6.pk.edu.pl/materialy/1_TOCZENIE.pdf#page=1)

##### Model do wykonania — ten sam wałek, trzy ruchy noża

| Widok | Ruch posuwowy w przykładzie | Co obserwować |
|---|---|---|
| Planowanie czoła | Prostopadle do osi obrotu, od obwodu ku osi | Powstaje płaska powierzchnia czołowa. Od niej odmierzamy 40 mm. |
| Toczenie wzdłużne | Równolegle do osi obrotu | Na odcinku 40 mm powstaje powierzchnia walcowa Ø30 mm. |
| Toczenie profilowe | Po zadanym zarysie, ze zmianą położenia w osiach X i Z | Osobny wariant pokazuje zaokrąglone przejście między średnicami. |

W pierwszym przejściu po czole zmieniamy długość przedmiotu. W drugim ustalamy położenie ostrza w kierunku promieniowym, a następnie przesuwamy je wzdłuż osi. Dzięki temu zmniejszamy średnicę na całej długości czopa. [Sandvik Coromant, External turning](https://www.sandvik.coromant.com/en-us/knowledge/general-turning/external-turning)

**Sprawdź się.** Nóż przesuwa się prostopadle do osi wałka i pozostawia na jego obwodzie wąski rowek. Czy to planowanie czoła?

**Odpowiedź do rozwinięcia.** To toczenie rowka zewnętrznego. Kierunek posuwu jest taki sam jak przy typowym planowaniu, ale ostrze pracuje w innym miejscu i powstaje inna powierzchnia.

##### Wytyczne do rysunku i odnośników

W widoku bocznym pokazać oś obrotu, łukową strzałkę obrotu przedmiotu i osobną strzałkę posuwu przy ostrzu. Wymiar 40 mm poprowadzić od obrobionego czoła do stopnia. Średnicę oznaczyć w poprzek wałka. Profil pokazać jako niezależny przykład bez domyślnego dodawania promienia do rysunku ćwiczeniowego. W wersji statycznej użyć trzech kadrów w tej samej skali. Ocena gotowych ilustracji pozostaje do wykonania.

Zamiast powielać rozdziały o narzędziach, obliczeniach i programowaniu, w odpowiednich miejscach podlinkować [nóż tokarski zewnętrzny](https://gcat.pl/technologia/narzedzia/noz-tokarski-zewnetrzny), [dobór parametrów toczenia](https://gcat.pl/technologia/obliczenia/dobor-parametrow-toczenia) i [programowanie tokarki](https://gcat.pl/nauka/toczenie). Osobne rozwinięcie 1.3.6 obejmie toczenie wewnętrzne.

##### Co porównać w symulatorze?

| Para | Pytanie do ucznia | Co odsłonić po odpowiedzi |
|---|---|---|
| O3101 i O3105 | W obu przypadkach zmienia się X. Jak odróżnić zabiegi? | Przy planowaniu ostrze skrawa czoło, przy rowkowaniu zagłębia się w obwód wałka. |
| O3102 i O3103 | Gdzie średnica jest stała, a gdzie zmienia się wzdłuż Z? | Na czopie X wynosi 30 mm. Na stożku rośnie z 28 do 32 mm na długości 20 mm. |
| O3105 i O3106 | W którym programie ostrze dochodzi do osi? | W O3106 kończy ruch na X0. O3105 pozostawia w dnie rowka Ø28 mm. |

##### Osiem niezależnych demonstracji GCat

**Tylko do nauki w symulatorze.** Kod pokazuje uproszczone tory, bez weryfikacji zamocowania, kolizji, kompensacji promienia ostrza i parametrów rzeczywistej maszyny. X w średnicy, Z0 na czole początkowym każdego przykładu. Ujemne Z prowadzi w głąb przedmiotu. W drugim przykładzie Z0 odnosi się do już splanowanego czoła.

Odnośnik przekazuje kod, nazwę i tryb tokarki. Wymiary pręta i otwór wstępny są założeniami podanymi przy programach. Format kod nie przekazuje parametrów d i len ani pełnej konfiguracji narzędzi. Przed oceną ubytku materiału sprawdzić ustawienia półfabrykatu. W zależności od obsługi narzędzi widok 3D może wymagać korekty.

Test lokalny na kodzie parsera GCat — 8/8 odnośników odtworzyło treść i tryb lathe. Parser nie zgłosił błędów i osiągnął sprawdzane punkty każdego toru. Dla profilu uzyskano środek łuku w promieniu 16 mm przy Z−18. Nie wykonano testów wizualnych w przeglądarce ani wdrożenia.

###### 1. Planowanie czoła

Pręt Ø32. Zebrać 0,5 mm z czoła.

[Otwórz w symulatorze GCat](https://gcat.pl/symulator?kod=eyJzcmMiOiJPMzEwMSAoR0NBVCBERU1PIE9OTFkpXG5HMTggRzIxIEc0MCBHODAgRzk5XG5HNTRcblQwMTAxIChDTk1HIDEyMDQwOClcbkc5NyBTNjAwIE0wM1xuRzAwIFgzNC4gWjIuXG5HMDAgWi0wLjVcbkcwMSBYMC4gRjAuMTJcbkcwMCBaMi5cbkcwMCBYNDAuXG5HMDAgWjUuXG5NMDVcbk0zMCIsIm1vZGUiOiJsYXRoZSIsIm5hbWUiOiJQbGFub3dhbmllIGN6b8WCYSJ9)

~~~gcode
O3101 (GCAT DEMO ONLY)
G18 G21 G40 G80 G99
G54
T0101 (CNMG 120408)
G97 S600 M03
G00 X34. Z2.
G00 Z-0.5
G01 X0. F0.12
G00 Z2.
G00 X40.
G00 Z5.
M05
M30
~~~

###### 2. Toczenie wzdłużne

Pręt Ø32 po planowaniu. Z0 na gotowym czole. Czop Ø30 na długości 40 mm.

[Otwórz w symulatorze GCat](https://gcat.pl/symulator?kod=eyJzcmMiOiJPMzEwMiAoR0NBVCBERU1PIE9OTFkpXG5HMTggRzIxIEc0MCBHODAgRzk5XG5HNTRcblQwMTAxIChDTk1HIDEyMDQwOClcbkc5NyBTNjAwIE0wM1xuRzAwIFgzNC4gWjIuXG5HMDAgWDMwLlxuRzAxIFotNDAuIEYwLjJcbkcwMSBYMzQuXG5HMDAgWjIuXG5HMDAgWDQwLlxuRzAwIFo1LlxuTTA1XG5NMzAiLCJtb2RlIjoibGF0aGUiLCJuYW1lIjoiVG9jemVuaWUgd3pkxYJ1xbxuZSJ9)

~~~gcode
O3102 (GCAT DEMO ONLY)
G18 G21 G40 G80 G99
G54
T0101 (CNMG 120408)
G97 S600 M03
G00 X34. Z2.
G00 X30.
G01 Z-40. F0.2
G01 X34.
G00 Z2.
G00 X40.
G00 Z5.
M05
M30
~~~

###### 3. Toczenie stożkowe

Pręt Ø32. Średnica rośnie od 28 do 32 mm na długości 20 mm.

[Otwórz w symulatorze GCat](https://gcat.pl/symulator?kod=eyJzcmMiOiJPMzEwMyAoR0NBVCBERU1PIE9OTFkpXG5HMTggRzIxIEc0MCBHODAgRzk5XG5HNTRcblQwMTAxIChWQk1UIDE2MDQwNClcbkc5NyBTNjAwIE0wM1xuRzAwIFgzNC4gWjIuXG5HMDAgWDI4LlxuRzAxIFowLiBGMC4xMlxuRzAxIFgzMi4gWi0yMC5cbkcwMCBYMzYuXG5HMDAgWDQwLlxuRzAwIFo1LlxuTTA1XG5NMzAiLCJtb2RlIjoibGF0aGUiLCJuYW1lIjoiVG9jemVuaWUgc3Rvxbxrb3dlIn0)

~~~gcode
O3103 (GCAT DEMO ONLY)
G18 G21 G40 G80 G99
G54
T0101 (VBMT 160404)
G97 S600 M03
G00 X34. Z2.
G00 X28.
G01 Z0. F0.12
G01 X32. Z-20.
G00 X36.
G00 X40.
G00 Z5.
M05
M30
~~~

###### 4. Toczenie profilowe

Pręt Ø32. Czop Ø28, następnie łuk R2 do Ø32.

[Otwórz w symulatorze GCat](https://gcat.pl/symulator?kod=eyJzcmMiOiJPMzEwNCAoR0NBVCBERU1PIE9OTFkpXG5HMTggRzIxIEc0MCBHODAgRzk5XG5HNTRcblQwMTAxIChWQk1UIDE2MDQwNClcbkc5NyBTNjAwIE0wM1xuRzAwIFgzNC4gWjIuXG5HMDAgWDI4LlxuRzAxIFotMTguIEYwLjEyXG5HMDIgWDMyLiBaLTIwLiBSMi5cbkcwMCBYMzYuXG5HMDAgWDQwLlxuRzAwIFo1LlxuTTA1XG5NMzAiLCJtb2RlIjoibGF0aGUiLCJuYW1lIjoiVG9jemVuaWUgcHJvZmlsb3dlIn0)

~~~gcode
O3104 (GCAT DEMO ONLY)
G18 G21 G40 G80 G99
G54
T0101 (VBMT 160404)
G97 S600 M03
G00 X34. Z2.
G00 X28.
G01 Z-18. F0.12
G02 X32. Z-20. R2.
G00 X36.
G00 X40.
G00 Z5.
M05
M30
~~~

###### 5. Rowkowanie

Pręt Ø32. Wcięcie do Ø28 przy Z−12.

[Otwórz w symulatorze GCat](https://gcat.pl/symulator?kod=eyJzcmMiOiJPMzEwNSAoR0NBVCBERU1PIE9OTFkpXG5HMTggRzIxIEc0MCBHODAgRzk5XG5HNTRcblQwMTAxIChST1dLT1dZIDMgTU0pXG5HOTcgUzYwMCBNMDNcbkcwMCBYMzYuIFoyLlxuRzAwIFotMTIuXG5HMDEgWDI4LiBGMC4wOFxuRzAwIFgzNi5cbkcwMCBYNDAuXG5HMDAgWjUuXG5NMDVcbk0zMCIsIm1vZGUiOiJsYXRoZSIsIm5hbWUiOiJSb3drb3dhbmllIn0)

~~~gcode
O3105 (GCAT DEMO ONLY)
G18 G21 G40 G80 G99
G54
T0101 (ROWKOWY 3 MM)
G97 S600 M03
G00 X36. Z2.
G00 Z-12.
G01 X28. F0.08
G00 X36.
G00 X40.
G00 Z5.
M05
M30
~~~

###### 6. Przecinanie

Pręt Ø32. Dojazd ostrza do osi przy Z−20. Model toru bez dynamiki oddzielanej części.

[Otwórz w symulatorze GCat](https://gcat.pl/symulator?kod=eyJzcmMiOiJPMzEwNiAoR0NBVCBERU1PIE9OTFkpXG5HMTggRzIxIEc0MCBHODAgRzk5XG5HNTRcblQwMTAxIChQUlpFQ0lOQUsgMiBNTSlcbkc5NyBTNjAwIE0wM1xuRzAwIFgzNi4gWjIuXG5HMDAgWi0yMC5cbkcwMSBYMC4gRjAuMDZcbkcwMCBYMzYuXG5HMDAgWDQwLlxuRzAwIFo1LlxuTTA1XG5NMzAiLCJtb2RlIjoibGF0aGUiLCJuYW1lIjoiUHJ6ZWNpbmFuaWUifQ)

~~~gcode
O3106 (GCAT DEMO ONLY)
G18 G21 G40 G80 G99
G54
T0101 (PRZECINAK 2 MM)
G97 S600 M03
G00 X36. Z2.
G00 Z-20.
G01 X0. F0.06
G00 X36.
G00 X40.
G00 Z5.
M05
M30
~~~

###### 7. Wytaczanie

Tuleja Ø32 z gotowym otworem przelotowym Ø18. Wytoczenie do Ø20 na głębokość 15 mm. Bez otworu wstępnego oceniać wyłącznie tor.

[Otwórz w symulatorze GCat](https://gcat.pl/symulator?kod=eyJzcmMiOiJPMzEwNyAoR0NBVCBERU1PIE9OTFkpXG5HMTggRzIxIEc0MCBHODAgRzk5XG5HNTRcblQwMTAxIChOT1ogV0VXTi4gQ0NNVCAwNjAyMDQpXG5HOTcgUzYwMCBNMDNcbkcwMCBYMTYuIFoyLlxuRzAwIFgyMC5cbkcwMSBaLTE1LiBGMC4xMlxuRzAxIFgxNi5cbkcwMCBaMi5cbkcwMCBYNDAuXG5HMDAgWjUuXG5NMDVcbk0zMCIsIm1vZGUiOiJsYXRoZSIsIm5hbWUiOiJXeXRhY3phbmllIn0)

~~~gcode
O3107 (GCAT DEMO ONLY)
G18 G21 G40 G80 G99
G54
T0101 (NOZ WEWN. CCMT 060204)
G97 S600 M03
G00 X16. Z2.
G00 X20.
G01 Z-15. F0.12
G01 X16.
G00 Z2.
G00 X40.
G00 Z5.
M05
M30
~~~

###### 8. Nacinanie gwintu

Pręt Ø32. Pojedyncze przejście G32 o skoku 2 mm. Pokaz synchronizacji, bez pełnego profilu gwintu.

[Otwórz w symulatorze GCat](https://gcat.pl/symulator?kod=eyJzcmMiOiJPMzEwOCAoR0NBVCBERU1PIE9OTFkpXG5HMTggRzIxIEc0MCBHODAgRzk5XG5HNTRcblQwMTAxIChHV0lOVCA2MCBERUcpXG5HOTcgUzYwMCBNMDNcbkcwMCBYMzYuIFo0LlxuRzAwIFgzMS42XG5HMzIgWi0xNi4gRjIuXG5HMDAgWDM2LlxuRzAwIFo0LlxuRzAwIFg0MC5cbkcwMCBaNS5cbk0wNVxuTTMwIiwibW9kZSI6ImxhdGhlIiwibmFtZSI6Ik5hY2luYW5pZSBnd2ludHUifQ)

~~~gcode
O3108 (GCAT DEMO ONLY)
G18 G21 G40 G80 G99
G54
T0101 (GWINT 60 DEG)
G97 S600 M03
G00 X36. Z4.
G00 X31.6
G32 Z-16. F2.
G00 X36.
G00 Z4.
G00 X40.
G00 Z5.
M05
M30
~~~

<a id="frezowanie"></a>

#### 1.3.2 • Frezowanie

##### Jak z tej samej płyty uzyskać stopień, rowek i kieszeń?

*Przykład GCat.* Masz płytę 80 × 50 × 12 mm i frez palcowy Ø10 mm. Gdy przesuniesz frez wzdłuż brzegu, powstanie stopień. Przejazd przez środek płyty na tej samej głębokości pozostawi rowek. Które krawędzie freza pracują w obu przypadkach?

**Frezowanie** to sposób obróbki wiórowej, w którym główny ruch obrotowy wykonuje frez. Ruch posuwowy zmienia położenie narzędzia względem przedmiotu. W typowym frezowaniu kolejne ostrza wchodzą w materiał i wychodzą z niego. [Politechnika Krakowska, Frezowanie, rozdz. 3.1](https://m6.pk.edu.pl/materialy/3_FREZOWANIE.pdf#page=1)

**Trzy różne pytania.** Nazwa „walcowo-czołowe” mówi, jaka część freza pracuje. „Współbieżne” opisuje kierunek skrawania względem posuwu. „Kieszeń” określa kształt, który chcemy uzyskać. Jeden zabieg może odpowiadać kilku określeniom.

##### Najważniejsze porównanie • O3204 i O3205

Spójrz na płytę od strony +Z. Oś X biegnie w prawo, Y do góry. W obu programach frez Ø10 obraca się zgodnie z ruchem wskazówek zegara (M03). Jego środek porusza się po Y = −3 mm przy dolnej krawędzi płyty Y = 0. Materiał leży powyżej toru. Promień freza to 5 mm, więc szerokość skrawania aₑ wynosi 2 mm. Głębokość aₚ wynosi 3 mm.

| Co obserwujesz | O3204 • współbieżne | O3205 • przeciwbieżne |
|---|---|---|
| Środek freza względem płyty | X90 → X−10 | X−10 → X90 |
| Posuw przedmiotu względem freza | W prawo | W lewo |
| Ruch ostrza przy górnym punkcie obwodu | W prawo | W prawo |
| Grubość warstwy skrawanej przez jedno ostrze w ustalonym przejściu | Od maksimum do zera | Od zera do maksimum |

Uwaga do rysunku — porównujemy ruch obwodowy ostrza z posuwem przedmiotu względem freza. Strzałka ruchu środka freza względem nieruchomej płyty ma przeciwny zwrot. Po przeniesieniu narzędzia na drugą stronę płyty trzeba ponownie sprawdzić kierunki. Zależność grubości dotyczy pokazanej szerokości skrawania. [Harvey Performance, Conventional vs. Climb Milling](https://www.harveyperformance.com/in-the-loupe/category/machining-101/page/8/)

**Ćwiczenie.** Uruchom oba programy i zatrzymaj je w połowie długości płyty. Czy z samego kształtu gotowego stopnia można odczytać kierunek frezowania? W tych przykładach wymiary są takie same. Sprawdź zwrot ruchu w kodzie i stronę styku ostrza z materiałem. Dla porównania włącz O3206. Przy pełnej szerokości rowka przeciwległe ścianki są obrabiane w różnych kierunkach.

**Wskazówka do wdrożenia.** Nad istniejącym symulatorem umieścić przełącznik „Współbieżne / Przeciwbieżne” zachowujący orientację i skalę. W 2D wyróżnić łuk styku. W 3D pokazać usunięty materiał. Zmienność grubości przy jednym ostrzu objaśnić oddzielnym powiększeniem schematycznym, jeżeli silnik nie odwzorowuje pracy pojedynczych ostrzy.

##### Jak czytać kolejne przykłady

- **O3201–O3203** — porównaj płaszczyznę czołową, ścianę boczną i stopień. W O3202 pokazano skrawanie obwodem freza trzpieniowego przy pionowej osi.
- **O3204–O3206** — porównaj kierunki posuwu oraz pracę na pełną szerokość freza.
- **O3207–O3209** — porównaj tor środka narzędzia z obrysem kieszeni, konturem zewnętrznym i śladami freza kulistego.
- **O3210–O3212** — obserwuj skok linii śrubowej, ruch pętlowy i zagłębianie. W programie gwintowania skok wynosi 1,5 mm na obrót toru środka freza wokół osi otworu. [Haas, interpolacja śrubowa](https://haascnc.com/content/dam/haascnc/en/service/manual/operator/english---hs-3-7-operator%27s-manual---2002.pdf#page=123) · [Sandvik Coromant, Helical Interpolation](https://videos.sandvik.coromant.com/tips-film-helical-interpolation-19)

**Powiązane tematy** — [Rodzaje frezów](https://gcat.pl/technologia/narzedzia/rodzaje-frezow), [Grubość wióra](https://gcat.pl/technologia/obliczenia/grubosc-wiora), [Strategie wejścia](https://gcat.pl/technologia/strategie/wejscie-w-material), [Frezowanie trochoidalne](https://gcat.pl/technologia/strategie/frezowanie-trochoidalne).

##### 12 demonstracji frezowania • wyłącznie do symulatora

Każdy program rozpoczyna się od nowej płyty. Zero G54 w lewym dolnym narożu górnej powierzchni. X od 0 do 80, Y od 0 do 50, Z od −12 do 0 mm. Wymiary i przesunięcie półfabrykatu zapisano w odnośnikach. Wartości S i F są przykładowe. Programów nie sprawdzano na obrabiarce.

**Sprawdzenie lokalne.** 12/12 odnośników odtworzyło treść, tryb mill oraz dane płyty. Sprawdzono błędy parsera, końcowy punkt roboczy każdego programu, liczbę łuków oraz przyrost Z na okrąg w demonstracjach śrubowych. Pozostaje test wizualny rozpoznania narzędzia, uchwytu, ruchu i ubytku materiału. O3211 ma długi adres, więc w razie ograniczeń przeglądarki można wkleić kod z paczki.

###### O3201 • Frezowanie czołowe

Głowica Ø40. Dwa przejścia na głębokości 0,5 mm obejmują całą szerokość płyty.

[Otwórz w symulatorze GCat](https://gcat.pl/symulator?kod=eyJzcmMiOiJPMzIwMSAoR0NBVCBERU1PIE9OTFkpXG5HMjEgRzE3IEc5MCBHOTQgRzQwIEc4MCBHNTRcblQwMSBNMDYgKEdMT1dJQ0EgRkk0MClcbkcwMCBHNDMgSDAxIFoxNS5cblMyNDAwIE0wM1xuRzAwIFgtMjQuIFkxMi5cbkcwMCBaMi5cbkcwMSBaLTAuNSBGMTAwLlxuRzAxIFgxMDQuIEYzMjAuXG5HMDEgWTM4LlxuRzAxIFgtMjQuXG5HMDAgWjE1LlxuTTA1XG5NMzAiLCJtb2RlIjoibWlsbCIsInN0b2NrIjp7IngiOjgwLCJ5Ijo1MCwieiI6MTIsIm94IjowLCJveSI6MCwib3oiOjEyfSwibmFtZSI6IkZyZXpvd2FuaWUgY3pvxYJvd2UifQ)

###### O3202 • Frezowanie walcowe

Obróbka bocznej powierzchni na całej wysokości płyty. Frez wystaje 0,5 mm poniżej spodu. Model zakłada wolną przestrzeń pod krawędzią.

[Otwórz w symulatorze GCat](https://gcat.pl/symulator?kod=eyJzcmMiOiJPMzIwMiAoR0NBVCBERU1PIE9OTFkpXG5HMjEgRzE3IEc5MCBHOTQgRzQwIEc4MCBHNTRcblQwMSBNMDYgKEZSRVogRkkxMClcbkcwMCBHNDMgSDAxIFoxNS5cblMyNDAwIE0wM1xuRzAwIFg5MC4gWS0zLlxuRzAwIFoyLlxuRzAxIFotMTIuNSBGMTAwLlxuRzAxIFgtMTAuIEYzMDAuXG5HMDAgWjE1LlxuTTA1XG5NMzAiLCJtb2RlIjoibWlsbCIsInN0b2NrIjp7IngiOjgwLCJ5Ijo1MCwieiI6MTIsIm94IjowLCJveSI6MCwib3oiOjEyfSwibmFtZSI6IkZyZXpvd2FuaWUgd2FsY293ZSJ9)

###### O3203 • Frezowanie walcowo-czołowe

Stopień o szerokości 4 mm i głębokości 3 mm. Wskaż ściankę i dno.

[Otwórz w symulatorze GCat](https://gcat.pl/symulator?kod=eyJzcmMiOiJPMzIwMyAoR0NBVCBERU1PIE9OTFkpXG5HMjEgRzE3IEc5MCBHOTQgRzQwIEc4MCBHNTRcblQwMSBNMDYgKEZSRVogRkkxMClcbkcwMCBHNDMgSDAxIFoxNS5cblMyNDAwIE0wM1xuRzAwIFg5MC4gWS0xLlxuRzAwIFoyLlxuRzAxIFotMy4gRjEwMC5cbkcwMSBYLTEwLiBGMzAwLlxuRzAwIFoxNS5cbk0wNVxuTTMwIiwibW9kZSI6Im1pbGwiLCJzdG9jayI6eyJ4Ijo4MCwieSI6NTAsInoiOjEyLCJveCI6MCwib3kiOjAsIm96IjoxMn0sIm5hbWUiOiJGcmV6b3dhbmllIHdhbGNvd28tY3pvxYJvd2UifQ)

###### O3204 • Frezowanie współbieżne

Dolna krawędź, M03, przejazd od prawej do lewej. Obserwuj początek styku ostrza z materiałem.

[Otwórz w symulatorze GCat](https://gcat.pl/symulator?kod=eyJzcmMiOiJPMzIwNCAoR0NBVCBERU1PIE9OTFkpXG5HMjEgRzE3IEc5MCBHOTQgRzQwIEc4MCBHNTRcblQwMSBNMDYgKEZSRVogRkkxMClcbkcwMCBHNDMgSDAxIFoxNS5cblMyNDAwIE0wM1xuRzAwIFg5MC4gWS0zLlxuRzAwIFoyLlxuRzAxIFotMy4gRjEwMC5cbkcwMSBYLTEwLiBGMzAwLlxuRzAwIFoxNS5cbk0wNVxuTTMwIiwibW9kZSI6Im1pbGwiLCJzdG9jayI6eyJ4Ijo4MCwieSI6NTAsInoiOjEyLCJveCI6MCwib3kiOjAsIm96IjoxMn0sIm5hbWUiOiJGcmV6b3dhbmllIHdzcMOzxYJiaWXFvG5lIn0)

###### O3205 • Frezowanie przeciwbieżne

Dolna krawędź, M03, przejazd od lewej do prawej. Porównaj z O3204.

[Otwórz w symulatorze GCat](https://gcat.pl/symulator?kod=eyJzcmMiOiJPMzIwNSAoR0NBVCBERU1PIE9OTFkpXG5HMjEgRzE3IEc5MCBHOTQgRzQwIEc4MCBHNTRcblQwMSBNMDYgKEZSRVogRkkxMClcbkcwMCBHNDMgSDAxIFoxNS5cblMyNDAwIE0wM1xuRzAwIFgtMTAuIFktMy5cbkcwMCBaMi5cbkcwMSBaLTMuIEYxMDAuXG5HMDEgWDkwLiBGMzAwLlxuRzAwIFoxNS5cbk0wNVxuTTMwIiwibW9kZSI6Im1pbGwiLCJzdG9jayI6eyJ4Ijo4MCwieSI6NTAsInoiOjEyLCJveCI6MCwib3kiOjAsIm96IjoxMn0sIm5hbWUiOiJGcmV6b3dhbmllIHByemVjaXdiaWXFvG5lIn0)

###### O3206 • Rowek otwarty

Rowek szerokości 10 mm i głębokości 3 mm. Na przeciwległych ściankach występują różne kierunki skrawania.

[Otwórz w symulatorze GCat](https://gcat.pl/symulator?kod=eyJzcmMiOiJPMzIwNiAoR0NBVCBERU1PIE9OTFkpXG5HMjEgRzE3IEc5MCBHOTQgRzQwIEc4MCBHNTRcblQwMSBNMDYgKEZSRVogRkkxMClcbkcwMCBHNDMgSDAxIFoxNS5cblMyNDAwIE0wM1xuRzAwIFgtMTAuIFkyNS5cbkcwMCBaMi5cbkcwMSBaLTMuIEYxMDAuXG5HMDEgWDkwLiBGMjYwLlxuRzAwIFoxNS5cbk0wNVxuTTMwIiwibW9kZSI6Im1pbGwiLCJzdG9jayI6eyJ4Ijo4MCwieSI6NTAsInoiOjEyLCJveCI6MCwib3kiOjAsIm96IjoxMn0sIm5hbWUiOiJSb3dlayBvdHdhcnR5In0)

###### O3207 • Kieszeń kołowa

Kieszeń Ø30 mm, głębokość 2 mm. Frez Ø10 z możliwością zagłębiania osiowego. Trzy okręgi o promieniach 4, 7 i 10 mm.

[Otwórz w symulatorze GCat](https://gcat.pl/symulator?kod=eyJzcmMiOiJPMzIwNyAoR0NBVCBERU1PIE9OTFkpXG5HMjEgRzE3IEc5MCBHOTQgRzQwIEc4MCBHNTRcblQwMSBNMDYgKEZSRVogRkkxMClcbkcwMCBHNDMgSDAxIFoxNS5cblMyNDAwIE0wM1xuRzAwIFg0MC4gWTI1LlxuRzAwIFoyLlxuRzAxIFotMi4gRjEwMC5cbkcwMSBYNDQuIEYyNTAuXG5HMDMgSS00LiBKMC5cbkcwMSBYNDcuXG5HMDMgSS03LiBKMC5cbkcwMSBYNTAuXG5HMDMgSS0xMC4gSjAuXG5HMDEgWDQwLlxuRzAwIFoxNS5cbk0wNVxuTTMwIiwibW9kZSI6Im1pbGwiLCJzdG9jayI6eyJ4Ijo4MCwieSI6NTAsInoiOjEyLCJveCI6MCwib3kiOjAsIm96IjoxMn0sIm5hbWUiOiJLaWVzemXFhCBrb8WCb3dhIn0)

###### O3208 • Kontur zewnętrzny

Obrys 70 × 40 mm z narożami R5 na głębokości 2 mm. Promień toru środka freza wynosi 10 mm.

[Otwórz w symulatorze GCat](https://gcat.pl/symulator?kod=eyJzcmMiOiJPMzIwOCAoR0NBVCBERU1PIE9OTFkpXG5HMjEgRzE3IEc5MCBHOTQgRzQwIEc4MCBHNTRcblQwMSBNMDYgKEZSRVogRkkxMClcbkcwMCBHNDMgSDAxIFoxNS5cblMyNDAwIE0wM1xuRzAwIFgtMTAuIFkxMC5cbkcwMCBaMi5cbkcwMSBaLTIuIEYxMDAuXG5HMDEgWDAuIEYyODAuXG5HMDEgWTQwLlxuRzAyIFgxMC4gWTUwLiBSMTAuXG5HMDEgWDcwLlxuRzAyIFg4MC4gWTQwLiBSMTAuXG5HMDEgWTEwLlxuRzAyIFg3MC4gWTAuIFIxMC5cbkcwMSBYMTAuXG5HMDIgWDAuIFkxMC4gUjEwLlxuRzAxIFgtMTAuXG5HMDAgWjE1LlxuTTA1XG5NMzAiLCJtb2RlIjoibWlsbCIsInN0b2NrIjp7IngiOjgwLCJ5Ijo1MCwieiI6MTIsIm94IjowLCJveSI6MCwib3oiOjEyfSwibmFtZSI6IktvbnR1ciB6ZXduxJl0cnpueSJ9)

###### O3209 • Powierzchnia przestrzenna

Jedenaście równoległych przejść freza kulistego Ø10. Zmiana Z między ścieżkami tworzy wypukły pas. Powiększony krok 3 mm uwidacznia ślady przejść.

[Otwórz w symulatorze GCat](https://gcat.pl/symulator?kod=eyJzcmMiOiJPMzIwOSAoR0NBVCBERU1PIE9OTFkpXG5HMjEgRzE3IEc5MCBHOTQgRzQwIEc4MCBHNTRcblQwMSBNMDYgKEZSRVogS1VMSVNUWSBGSTEwKVxuRzAwIEc0MyBIMDEgWjE1LlxuUzI0MDAgTTAzXG5HMDAgWC04LiBZMTAuXG5HMDAgWjIuXG5HMDEgWi0zLiBGMTAwLlxuRzAxIFg4OC4gRjMyMC5cbkcwMSBZMTMuIFotMi4yOFxuRzAxIFgtOC4gRjMyMC5cbkcwMSBZMTYuIFotMS43MlxuRzAxIFg4OC4gRjMyMC5cbkcwMSBZMTkuIFotMS4zMlxuRzAxIFgtOC4gRjMyMC5cbkcwMSBZMjIuIFotMS4wOFxuRzAxIFg4OC4gRjMyMC5cbkcwMSBZMjUuIFotMS4wMFxuRzAxIFgtOC4gRjMyMC5cbkcwMSBZMjguIFotMS4wOFxuRzAxIFg4OC4gRjMyMC5cbkcwMSBZMzEuIFotMS4zMlxuRzAxIFgtOC4gRjMyMC5cbkcwMSBZMzQuIFotMS43MlxuRzAxIFg4OC4gRjMyMC5cbkcwMSBZMzcuIFotMi4yOFxuRzAxIFgtOC4gRjMyMC5cbkcwMSBZNDAuIFotMy4wMFxuRzAxIFg4OC4gRjMyMC5cbkcwMCBaMTUuXG5NMDVcbk0zMCIsIm1vZGUiOiJtaWxsIiwic3RvY2siOnsieCI6ODAsInkiOjUwLCJ6IjoxMiwib3giOjAsIm95IjowLCJveiI6MTJ9LCJuYW1lIjoiUG93aWVyemNobmlhIHByemVzdHJ6ZW5uYSJ9)

###### O3210 • Frezowanie gwintu

Najpierw frez Ø10 wykonuje kieszeń Ø18. Następnie jednozwojny frez Ø8 pokonuje trzy obroty po torze R6. Z rośnie o 1,5 mm na obrót. To ilustracja skoku, bez oceny klasy gwintu.

[Otwórz w symulatorze GCat](https://gcat.pl/symulator?kod=eyJzcmMiOiJPMzIxMCAoR0NBVCBERU1PIE9OTFkpXG5HMjEgRzE3IEc5MCBHOTQgRzQwIEc4MCBHNTRcblQwMSBNMDYgKEZSRVogRkkxMClcbkcwMCBHNDMgSDAxIFoxNS5cblMyNDAwIE0wM1xuRzAwIFg0NC4gWTI1LlxuRzAwIFoyLlxuRzAxIFowLiBGMTAwLlxuRzAzIEktNC4gSjAuIFotMi4gRjIwMC5cbkcwMyBJLTQuIEowLiBaLTQuXG5HMDMgSS00LiBKMC4gWi02LlxuRzAzIEktNC4gSjAuIFotOC5cbkcwMyBJLTQuIEowLlxuRzAwIFoxNS5cbk0wNVxuVDAyIE0wNiAoRlJFWiBETyBHV0lOVE9XIEZJOCBQMS41KVxuRzAwIEc0MyBIMDIgWjE1LlxuUzE4MDAgTTAzXG5HMDAgWDQwLiBZMjUuXG5HMDAgWjEuXG5HMDEgWi02LiBGOTAuXG5HMDEgWDQ2LiBGMTIwLlxuRzAzIEktNi4gSjAuIFotNC41XG5HMDMgSS02LiBKMC4gWi0zLlxuRzAzIEktNi4gSjAuIFotMS41XG5HMDEgWDQwLlxuRzAwIFozLlxuRzAwIFoxNS5cbk0wNVxuTTMwIiwibW9kZSI6Im1pbGwiLCJzdG9jayI6eyJ4Ijo4MCwieSI6NTAsInoiOjEyLCJveCI6MCwib3kiOjAsIm96IjoxMn0sIm5hbWUiOiJGcmV6b3dhbmllIGd3aW50dSJ9)

###### O3211 • Frezowanie trochoidalne

Fragment wejścia w rowek. Osiem pętli o promieniu ruchu kołowego 5 mm z przesunięciem o 4 mm na obrót. Aproksymacja odcinkami G01 służy pokazaniu ruchu.

[Otwórz w symulatorze GCat](https://gcat.pl/symulator?kod=eyJzcmMiOiJPMzIxMSAoR0NBVCBERU1PIE9OTFkpXG5HMjEgRzE3IEc5MCBHOTQgRzQwIEc4MCBHNTRcblQwMSBNMDYgKEZSRVogRkk4KVxuRzAwIEc0MyBIMDEgWjE1LlxuUzI0MDAgTTAzXG5HMDAgWC0xMC4gWTIwLlxuRzAwIFoyLlxuRzAxIFotMi4gRjEwMC5cbkcwMSBYLTcuODM3IFkyMC4zODEgRjI4MC5cbkcwMSBYLTUuOTY0IFkyMS40NjRcbkcwMSBYLTQuNjMxIFkyMy4wODdcbkcwMSBYLTQuMDAwIFkyNS4wMDBcbkcwMSBYLTQuMTMxIFkyNi45MTNcbkcwMSBYLTQuOTY0IFkyOC41MzZcbkcwMSBYLTYuMzM3IFkyOS42MTlcbkcwMSBYLTguMDAwIFkzMC4wMDBcbkcwMSBYLTkuNjYzIFkyOS42MTlcbkcwMSBYLTExLjAzNiBZMjguNTM2XG5HMDEgWC0xMS44NjkgWTI2LjkxM1xuRzAxIFgtMTIuMDAwIFkyNS4wMDBcbkcwMSBYLTExLjM2OSBZMjMuMDg3XG5HMDEgWC0xMC4wMzYgWTIxLjQ2NFxuRzAxIFgtOC4xNjMgWTIwLjM4MVxuRzAxIFgtNi4wMDAgWTIwLjAwMFxuRzAxIFgtMy44MzcgWTIwLjM4MVxuRzAxIFgtMS45NjQgWTIxLjQ2NFxuRzAxIFgtMC42MzEgWTIzLjA4N1xuRzAxIFgwLjAwMCBZMjUuMDAwXG5HMDEgWC0wLjEzMSBZMjYuOTEzXG5HMDEgWC0wLjk2NCBZMjguNTM2XG5HMDEgWC0yLjMzNyBZMjkuNjE5XG5HMDEgWC00LjAwMCBZMzAuMDAwXG5HMDEgWC01LjY2MyBZMjkuNjE5XG5HMDEgWC03LjAzNiBZMjguNTM2XG5HMDEgWC03Ljg2OSBZMjYuOTEzXG5HMDEgWC04LjAwMCBZMjUuMDAwXG5HMDEgWC03LjM2OSBZMjMuMDg3XG5HMDEgWC02LjAzNiBZMjEuNDY0XG5HMDEgWC00LjE2MyBZMjAuMzgxXG5HMDEgWC0yLjAwMCBZMjAuMDAwXG5HMDEgWDAuMTYzIFkyMC4zODFcbkcwMSBYMi4wMzYgWTIxLjQ2NFxuRzAxIFgzLjM2OSBZMjMuMDg3XG5HMDEgWDQuMDAwIFkyNS4wMDBcbkcwMSBYMy44NjkgWTI2LjkxM1xuRzAxIFgzLjAzNiBZMjguNTM2XG5HMDEgWDEuNjYzIFkyOS42MTlcbkcwMSBYMC4wMDAgWTMwLjAwMFxuRzAxIFgtMS42NjMgWTI5LjYxOVxuRzAxIFgtMy4wMzYgWTI4LjUzNlxuRzAxIFgtMy44NjkgWTI2LjkxM1xuRzAxIFgtNC4wMDAgWTI1LjAwMFxuRzAxIFgtMy4zNjkgWTIzLjA4N1xuRzAxIFgtMi4wMzYgWTIxLjQ2NFxuRzAxIFgtMC4xNjMgWTIwLjM4MVxuRzAxIFgyLjAwMCBZMjAuMDAwXG5HMDEgWDQuMTYzIFkyMC4zODFcbkcwMSBYNi4wMzYgWTIxLjQ2NFxuRzAxIFg3LjM2OSBZMjMuMDg3XG5HMDEgWDguMDAwIFkyNS4wMDBcbkcwMSBYNy44NjkgWTI2LjkxM1xuRzAxIFg3LjAzNiBZMjguNTM2XG5HMDEgWDUuNjYzIFkyOS42MTlcbkcwMSBYNC4wMDAgWTMwLjAwMFxuRzAxIFgyLjMzNyBZMjkuNjE5XG5HMDEgWDAuOTY0IFkyOC41MzZcbkcwMSBYMC4xMzEgWTI2LjkxM1xuRzAxIFgwLjAwMCBZMjUuMDAwXG5HMDEgWDAuNjMxIFkyMy4wODdcbkcwMSBYMS45NjQgWTIxLjQ2NFxuRzAxIFgzLjgzNyBZMjAuMzgxXG5HMDEgWDYuMDAwIFkyMC4wMDBcbkcwMSBYOC4xNjMgWTIwLjM4MVxuRzAxIFgxMC4wMzYgWTIxLjQ2NFxuRzAxIFgxMS4zNjkgWTIzLjA4N1xuRzAxIFgxMi4wMDAgWTI1LjAwMFxuRzAxIFgxMS44NjkgWTI2LjkxM1xuRzAxIFgxMS4wMzYgWTI4LjUzNlxuRzAxIFg5LjY2MyBZMjkuNjE5XG5HMDEgWDguMDAwIFkzMC4wMDBcbkcwMSBYNi4zMzcgWTI5LjYxOVxuRzAxIFg0Ljk2NCBZMjguNTM2XG5HMDEgWDQuMTMxIFkyNi45MTNcbkcwMSBYNC4wMDAgWTI1LjAwMFxuRzAxIFg0LjYzMSBZMjMuMDg3XG5HMDEgWDUuOTY0IFkyMS40NjRcbkcwMSBYNy44MzcgWTIwLjM4MVxuRzAxIFgxMC4wMDAgWTIwLjAwMFxuRzAxIFgxMi4xNjMgWTIwLjM4MVxuRzAxIFgxNC4wMzYgWTIxLjQ2NFxuRzAxIFgxNS4zNjkgWTIzLjA4N1xuRzAxIFgxNi4wMDAgWTI1LjAwMFxuRzAxIFgxNS44NjkgWTI2LjkxM1xuRzAxIFgxNS4wMzYgWTI4LjUzNlxuRzAxIFgxMy42NjMgWTI5LjYxOVxuRzAxIFgxMi4wMDAgWTMwLjAwMFxuRzAxIFgxMC4zMzcgWTI5LjYxOVxuRzAxIFg4Ljk2NCBZMjguNTM2XG5HMDEgWDguMTMxIFkyNi45MTNcbkcwMSBYOC4wMDAgWTI1LjAwMFxuRzAxIFg4LjYzMSBZMjMuMDg3XG5HMDEgWDkuOTY0IFkyMS40NjRcbkcwMSBYMTEuODM3IFkyMC4zODFcbkcwMSBYMTQuMDAwIFkyMC4wMDBcbkcwMSBYMTYuMTYzIFkyMC4zODFcbkcwMSBYMTguMDM2IFkyMS40NjRcbkcwMSBYMTkuMzY5IFkyMy4wODdcbkcwMSBYMjAuMDAwIFkyNS4wMDBcbkcwMSBYMTkuODY5IFkyNi45MTNcbkcwMSBYMTkuMDM2IFkyOC41MzZcbkcwMSBYMTcuNjYzIFkyOS42MTlcbkcwMSBYMTYuMDAwIFkzMC4wMDBcbkcwMSBYMTQuMzM3IFkyOS42MTlcbkcwMSBYMTIuOTY0IFkyOC41MzZcbkcwMSBYMTIuMTMxIFkyNi45MTNcbkcwMSBYMTIuMDAwIFkyNS4wMDBcbkcwMSBYMTIuNjMxIFkyMy4wODdcbkcwMSBYMTMuOTY0IFkyMS40NjRcbkcwMSBYMTUuODM3IFkyMC4zODFcbkcwMSBYMTguMDAwIFkyMC4wMDBcbkcwMSBYMjAuMTYzIFkyMC4zODFcbkcwMSBYMjIuMDM2IFkyMS40NjRcbkcwMSBYMjMuMzY5IFkyMy4wODdcbkcwMSBYMjQuMDAwIFkyNS4wMDBcbkcwMSBYMjMuODY5IFkyNi45MTNcbkcwMSBYMjMuMDM2IFkyOC41MzZcbkcwMSBYMjEuNjYzIFkyOS42MTlcbkcwMSBYMjAuMDAwIFkzMC4wMDBcbkcwMSBYMTguMzM3IFkyOS42MTlcbkcwMSBYMTYuOTY0IFkyOC41MzZcbkcwMSBYMTYuMTMxIFkyNi45MTNcbkcwMSBYMTYuMDAwIFkyNS4wMDBcbkcwMSBYMTYuNjMxIFkyMy4wODdcbkcwMSBYMTcuOTY0IFkyMS40NjRcbkcwMSBYMTkuODM3IFkyMC4zODFcbkcwMSBYMjIuMDAwIFkyMC4wMDBcbkcwMCBaMTUuXG5NMDVcbk0zMCIsIm1vZGUiOiJtaWxsIiwic3RvY2siOnsieCI6ODAsInkiOjUwLCJ6IjoxMiwib3giOjAsIm95IjowLCJveiI6MTJ9LCJuYW1lIjoiRnJlem93YW5pZSB0cm9jaG9pZGFsbmUifQ)

###### O3212 • Interpolacja śrubowa

Frez Ø10 schodzi po linii śrubowej R4. Cztery obroty po 1 mm oraz jeden okrąg na stałej głębokości wyrównujący dno Ø18.

[Otwórz w symulatorze GCat](https://gcat.pl/symulator?kod=eyJzcmMiOiJPMzIxMiAoR0NBVCBERU1PIE9OTFkpXG5HMjEgRzE3IEc5MCBHOTQgRzQwIEc4MCBHNTRcblQwMSBNMDYgKEZSRVogRkkxMClcbkcwMCBHNDMgSDAxIFoxNS5cblMyNDAwIE0wM1xuRzAwIFg0NC4gWTI1LlxuRzAwIFoyLlxuRzAxIFowLiBGMTAwLlxuRzAzIEktNC4gSjAuIFotMS4gRjIwMC5cbkcwMyBJLTQuIEowLiBaLTIuXG5HMDMgSS00LiBKMC4gWi0zLlxuRzAzIEktNC4gSjAuIFotNC5cbkcwMyBJLTQuIEowLlxuRzAwIFoxNS5cbk0wNVxuTTMwIiwibW9kZSI6Im1pbGwiLCJzdG9jayI6eyJ4Ijo4MCwieSI6NTAsInoiOjEyLCJveCI6MCwib3kiOjAsIm96IjoxMn0sIm5hbWUiOiJJbnRlcnBvbGFjamEgxZtydWJvd2EifQ)

#### Źródła i zakres ich wykorzystania

- [Sandvik Coromant, Boring holes](https://www.sandvik.coromant.com/en-gb/knowledge/boring) — zakres zastosowania wytaczania i wymagania dla otworów.
- [Poradnik obróbki skrawaniem, Wiercenie](https://mechatronika.mechanik.edu.pl/obrobka_maszynowa/wiercenie/poradnik_obrobki_skrawaniem-wiercenie.pdf#page=4) — porównanie obróbki otworów.

- [Gehring, Honing](https://gehring-group.com/en/honing/) oraz [osełki ścierne](https://gehring-group.com/en/service/cutter-development/) — honowanie otworów.
- [GF Machining Solutions, DRILL E 300](https://www.gfms.com/content/dam/gfms/pdf/edm/hole-drilling/en/drille300-flyer.pdf#page=3) — wykonywanie otworów elektrodą.

- [Zachodniopomorski Uniwersytet Technologiczny, Obróbka ścierna, s. 1](https://mkrawczyk.zut.edu.pl/fileadmin/Obrobka_scierna.pdf) — podział skrawania oraz oddziaływanie ziaren.
- [MIT, Manufacturing, slajd 9](https://web.mit.edu/course/16/16.810/www/16.810_L5_Manufacturing.pdf#page=9) — porównanie schematów ruchu narzędzia i przedmiotu.
- [GF Machining Solutions, FORM S 350](https://www.gfms.com/content/dam/gfms/pdf/edm/die-sinking/form-s/en/agiecharmilles-form-s-350_en.pdf#page=9) — elektroerozja w temacie 1.2.
- [EMAG, Electro-Chemical Machining](https://www.emag.com/industries-solutions/technologies/ecm-technologies/ecm-electro-chemical-machining/) — anodowe rozpuszczanie metalu w temacie 1.2.

Wymiary wałka i pytania kontrolne są autorskimi przykładami dydaktycznymi.

[Powrót do planu](#decyzje) · [Rejestr zadań](#rejestr)

---

<a id="raport-04"></a>

## Źródło 04

GCat-04-Narzedzia.md · wersja 2

### GCat • Raport 04 — Narzędzia skrawające

[Technologia / Narzędzia](https://gcat.pl/technologia/narzedzia) · 17 grudnia 2026 · decyzje 1A, 2A, 3A i 4A zatwierdzone

#### Zatwierdzony zakres • 17 grudnia 2026

**1A. Jeden katalog, pięć sekcji.** Podstawy budowy narzędzi, narzędzia tokarskie, narzędzia frezarskie, narzędzia do obróbki otworów i narzędzia do wykonywania gwintów. Zachować filtry i adresy. Jeśli temat pasuje do kilku sekcji, wykorzystać jeden tekst i odsyłacze.

**2A. Rozwinąć wszystkie zaproponowane tematy toczenia i frezowania, także zaawansowane.**

| Sekcja | Zakres rozbudowy |
|---|---|
| Podstawy | Klasyfikacja i elementy budowy narzędzi, narzędzia monolityczne, łączone i składane, liczba ostrzy i podziałka |
| Toczenie | Rodzaje noży, noże profilowe i kształtowe, prawe, lewe i neutralne, systemy mocowania płytek powiązane z Płytkami ISO |
| Frezowanie | Frezy zgrubne z łamaczami wióra, frezowanie z dużym posuwem HFM, frezy do aluminium, zmienna podziałka i zmienny kąt pochylenia linii śrubowej |

Osobne rozwinięcia pozostałych metod nadal należą do przyszłego etapu. Pogłębiacz i wygniatak pozostają na liście propozycji.

**3A. Moduł „Co chcesz wykonać?”** Użytkownik wybiera cechę części. Moduł pokazuje opcje, warunki doboru oraz linki do istniejących kart. Pierwsze przykłady to płaszczyzna, kieszeń, powierzchnia przestrzenna, rowek teowy, czop, rowek pod pierścień, gwint wewnętrzny i dokładny otwór.

**4A. Weryfikacja i oznaczenia funkcji.** Wprowadzić statusy „Szkic”, „W weryfikacji”, „Zweryfikowany” i „Do aktualizacji”. Zapisać datę weryfikacji. Status „Zweryfikowany” wymaga sprawdzenia tekstu, źródeł i ilustracji. Karty pokazują tylko dostępne funkcje — model 3D, rysunek techniczny, symulację CNC, kalkulator lub ćwiczenie. Wdrożenie i weryfikacja na stronie pozostają osobnym etapem.

#### Propozycja nawigacji

Zostawić jeden katalog 18 artykułów. Nad nim umieścić dwa równorzędne wejścia do nauki toczenia i frezowania oraz bezpośredni skrót do geometrii ostrza. Użytkownik szukający konkretnego narzędzia nadal ma do dyspozycji komplet filtrów i kart. Treści o wierceniu i gwintowaniu pozostają dostępne.

#### Co sprawdzono

Porównano odnośniki z wcześniejszego przeglądu witryny z 18 plikami MDX w repozytorium mtkittles/GCat. Sprawdzono tytuły, kolejność, opisy kart, poziomy, przypisania, osadzenie Narzedzie3D oraz komponenty TechDzialList, TechThumb, strony i arkusz technologia.css. Wyniki filtrów wyliczono z danych według logiki komponentu. Brak ponownego podglądu strony w przeglądarce. Ocenę gotowych rysunków, działania modeli na telefonie i poprawności pełnych tekstów pozostawiono do audytów poszczególnych artykułów.

#### Filtry i kolejność

| Obróbka | Podstawy | Średni | Zaawansowany | Razem |
|---|---:|---:|---:|---:|
| Wszystkie | 6 | 9 | 3 | 18 |
| Frezowanie | 5 | 7 | 2 | 14 |
| Toczenie | 2 | 4 | 1 | 7 |
| Wiercenie | 2 | 3 | 1 | 6 |

Poziomy są rozłączne. Jeden tekst może mieć kilka przypisań obróbki. Współdzielone odnośniki nie oznaczają powielenia artykułów.

- Pierwsze miejsce zajmuje „Geometria ostrza” na poziomie średnim. Warto zostawić dostęp bezpośredni i zaproponować wprowadzenie z prostą ilustracją klina. Nie obniżać poziomu całego artykułu tylko po to, aby pojawił się po wybraniu podstaw.
- Pierwszy nóż tokarski zajmuje miejsce 15. Filtry Toczenie i Podstawy pokazują najpierw nawiertak, następnie nóż zewnętrzny. Obecny filtr wybiera pasujące wpisy w kolejności katalogowej.
- Przy filtrze Frezowanie widać też wiertła, nawiertak, gwintownik, rozwiertak i wytaczadło. „Frezowanie” może więc sugerować coś innego niż faktyczny zakres. Rozdzielić metodę obróbki od typu obrabiarki. Nie usuwać zastosowań na centrum frezarskim.
- Obie listy filtrów aktualizują liczby po zmianie drugiego wyboru. Zachować tę funkcję oraz „Wyczyść”. Dodać zapis wyboru w adresie, żeby po odświeżeniu lub udostępnieniu wrócić do tej samej listy.

#### Propozycja pierwszego ekranu

**Narzędzia skrawające**

Dobierz narzędzie do powierzchni, którą chcesz wykonać. Zobacz, które krawędzie skrawają materiał i jak kształt ostrza wpływa na obróbkę.

**Toczenie — od czego zacząć?** Nóż zewnętrzny → geometria ostrza → nóż wewnętrzny → przecinanie i rowki → nóż do gwintów. Pytanie otwierające „Czym wykonać czop i rowek na tym samym wałku?”. Powiązać z O3102 i O3105.

**Frezowanie — od czego zacząć?** Rodzaje frezów → frez trzpieniowy → geometria ostrza → głowica frezowa → frez fazowy. Pozostałe narzędzia udostępnić według zastosowania. Pytanie otwierające „Czym splanować płytę, a czym wykonać w niej rowek?”. Powiązać z O3201 i O3206.

Pod kartami umieścić odnośnik „Jak czytać oznaczenia kątów ostrza?”. Obie ścieżki prowadzą do tego samego artykułu. Widok katalogu pozostaje dostępny bez wyboru ścieżki.

#### Priorytety redakcyjne

| ID | Obserwacja | Korekta do rozważenia |
|---|---|---|
| N01 | G32 pojawia się obok G76 na karcie noża do gwintów w sformułowaniu „cyklem G76 albo G32”. | „Porównaj pojedyncze przejście G32 z wieloprzejściowym cyklem G76 na tokarce”. Podać sterowanie. |
| N02 | Wytaczadło i nóż do gwintów wymieniają G76 w różnych zastosowaniach. | Oznaczyć na obu kartach rodzaj obrabiarki i sterowanie. W przykładach Haas G76 oznacza wytaczanie dokładne na frezarce i cykl nacinania gwintu na tokarce. Dokładne znaczenie sprawdzić w instrukcji konkretnego sterowania. |
| N03 | „Wytaczadło” i „Nóż tokarski wewnętrzny (wytaczak)” są trudne do odróżnienia po samych nazwach. | Zachować obie karty. W pierwszej pokazać obracające się narzędzie na centrum frezarskim, w drugiej obracający się przedmiot na tokarce. Dodać odnośnik „Porównaj oba ustawienia”. |
| N04 | Skrót na karcie nawiertaka łączy dwa zastosowania. Sam artykuł już je rozróżnia. | „Porównaj nawiertak NC do wyznaczania miejsca wiercenia z nawiertakiem do wykonywania nakiełków pod kieł tokarki”. |
| N05 | „Frez trzpieniowy walcowy” opisano jako narzędzie z ostrzami na czole i obwodzie. | Podczas audytu artykułu sprawdzić zasadność tytułu „Frez trzpieniowy walcowo-czołowy” względem konkretnej ilustracji i geometrii narzędzia. |
| N06 | Wszystkie 18 kart ma status „szkic”. | Wyjaśnić znaczenie statusu w jednym miejscu. Oznaczać jako sprawdzone dopiero po weryfikacji tekstu i ilustracji. |

#### Rysunki i modele

16 z 18 plików zawiera komponent Narzedzie3D. Na liście nie ma oznaczenia dostępności modelu. Proponowana etykieta „Model 3D” powinna wynikać z danych artykułu. Nie wymaga ładowania 16 modeli naraz.

Miniatura jest tworzona z pierwszego rysunku. Widok ukrywa legendę i podpis, a ramka ma proporcje 16:9 oraz ukryty nadmiar. Przykładowy rysunek freza ma siedem odnośników i format 360 × 248. Przy szerokości 360 px ramka 16:9 ma około 203 px wysokości. To ryzyko ucięcia wymiarów, do sprawdzenia w gotowym widoku. Na karcie lepiej pokazać sylwetkę i wyróżnioną krawędź roboczą. Pełne oznaczenia pozostawić w artykule. Zweryfikować ciemny i jasny motyw oraz szerokości ekranu 390 i 1366 px.

#### Inwentaryzacja w aktualnej kolejności

Ostatnia kolumna potwierdza obecność komponentu Narzedzie3D w pliku. Znak „—” oznacza brak tego komponentu.

| Lp. | Artykuł | Poziom | Przypisania | Model 3D |
|---:|---|---|---|---|
| 1 | [Geometria ostrza](https://gcat.pl/technologia/narzedzia/geometria-ostrza) | Średni | frezowanie, toczenie | — |
| 2 | [Rodzaje frezów](https://gcat.pl/technologia/narzedzia/rodzaje-frezow) | Podstawy | frezowanie | — |
| 3 | [Frez trzpieniowy walcowy](https://gcat.pl/technologia/narzedzia/frez-trzpieniowy-walcowy) | Podstawy | frezowanie | Tak |
| 4 | [Frez kulisty i frez z promieniem naroża](https://gcat.pl/technologia/narzedzia/frez-kulisty-i-z-narozem) | Średni | frezowanie | Tak |
| 5 | [Głowica frezowa](https://gcat.pl/technologia/narzedzia/glowica-frezowa) | Średni | frezowanie | Tak |
| 6 | [Frez tarczowy i frez teowy](https://gcat.pl/technologia/narzedzia/frez-tarczowy-i-teowy) | Średni | frezowanie | Tak |
| 7 | [Frez fazowy](https://gcat.pl/technologia/narzedzia/frez-fazowy) | Podstawy | frezowanie | Tak |
| 8 | [Wiertło kręte](https://gcat.pl/technologia/narzedzia/wiertlo-krete) | Podstawy | frezowanie, wiercenie | Tak |
| 9 | [Wiertło z płytkami](https://gcat.pl/technologia/narzedzia/wiertlo-z-plytkami) | Średni | frezowanie, toczenie, wiercenie | Tak |
| 10 | [Nawiertak](https://gcat.pl/technologia/narzedzia/nawiertak) | Podstawy | frezowanie, toczenie, wiercenie | Tak |
| 11 | [Gwintownik](https://gcat.pl/technologia/narzedzia/gwintownik) | Średni | frezowanie, wiercenie | Tak |
| 12 | [Frez do gwintów](https://gcat.pl/technologia/narzedzia/frez-do-gwintow) | Zaawansowany | frezowanie | Tak |
| 13 | [Rozwiertak](https://gcat.pl/technologia/narzedzia/rozwiertak) | Średni | frezowanie, wiercenie | Tak |
| 14 | [Wytaczadło](https://gcat.pl/technologia/narzedzia/wytaczadlo) | Zaawansowany | frezowanie, wiercenie | Tak |
| 15 | [Nóż tokarski zewnętrzny](https://gcat.pl/technologia/narzedzia/noz-tokarski-zewnetrzny) | Podstawy | toczenie | Tak |
| 16 | [Nóż tokarski wewnętrzny (wytaczak)](https://gcat.pl/technologia/narzedzia/noz-tokarski-wewnetrzny) | Średni | toczenie | Tak |
| 17 | [Przecinak i nóż do rowków](https://gcat.pl/technologia/narzedzia/przecinak) | Średni | toczenie | Tak |
| 18 | [Nóż do gwintów](https://gcat.pl/technologia/narzedzia/noz-do-gwintow) | Zaawansowany | toczenie | Tak |

#### Materiały porównawcze

- [Haas — G76 w frezarce](https://legacy-aem.haascnc.com/content/haascnc/en/service/codes-settings.type%3Dgcode.machine%3Dmill.value%3DG76.html) oraz [kody tokarki](https://haascnc.com/service/service-content/guide-procedures/lathe---g-codes.html).
- [Haas — instrukcja tokarki, G32 i G76](https://www.haascnc.com/content/dam/haascnc/en/service/manual/operator/english---lathe-ngc---operator%27s-manual---2025.pdf).
- [Politechnika Krakowska — Toczenie i wytaczanie](https://m6.pk.edu.pl/materialy/1_TOCZENIE.pdf) oraz [Frezowanie](https://m6.pk.edu.pl/materialy/3_FREZOWANIE.pdf).
- [Sandvik Coromant — Boring holes](https://www.sandvik.coromant.com/en-gb/knowledge/boring).

#### Tryb pracy od 04.02

Na polecenie Łukasza po każdym temacie zapisujemy pytania i warianty, zatwierdzamy rekomendacje samodzielnie z uzasadnieniem i przechodzimy dalej. Decyzja redakcyjna nie zmienia statusu weryfikacji technicznej ani nie oznacza publikacji.

| Raport | Temat | Najważniejsza decyzja |
|---|---|---|
| 04.01 | Geometria ostrza | Jeden artykuł i trzy interaktywne widoki |
| 04.02 | Rodzaje frezów | Siedem zastosowań, pięć kart |
| 04.03 | Frez palcowy z płaskim czołem | Odseparować kontur części od toru osi |
| 04.04 | Frez kulisty i z promieniem naroża | Średnica efektywna oraz wysokość grzbietu |
| 04.05 | Głowica frezowa | Powiązać przesunięcie osi z kierunkiem posuwu |
| 04.06 | Frez tarczowy i teowy | Pokazać podcięcie w przekroju, ujednolicić średnice |
| 04.07 | Frez do fazowania | Rozróżnić kąt stożka i fazy, pokazać trzy średnice |

Kolejny etap obejmuje pozostałe karty narzędzi. Zachować pierwszeństwo toczenia i frezowania w rozbudowie. Weryfikacja na docelowych urządzeniach oraz uruchomienie programów w GCat pozostają otwarte.

[Powrót do planu](#decyzje) · [Rejestr zadań](#rejestr)

---

<a id="raport-04-01"></a>

## Źródło 04.01

GCat-04-01-Geometria-ostrza.md · wersja 1

### GCat • 04.01 — Geometria ostrza

[Artykuł](https://gcat.pl/technologia/narzedzia/geometria-ostrza) · 17 grudnia 2026 · **Ustalenia zatwierdzone · wdrożenie i odbiór przed publikacją**

#### Decyzja 1A · 2A · 3A

Jeden artykuł z podstawami i rozwinięciem. Przyjmujemy poprawki G01–G07, korektę obu rysunków oraz dodatkowy widok pochylenia krawędzi. Wersja interaktywna obejmuje klin, rzut naroża i obracany model płaszczyzn z widokiem w P_s.

Plik GCat-Geometria-ostrza.html przedstawia proponowaną lekcję. Model jest schematem lokalnym. Zmiana kształtu płytki dotyczy naroża w rzucie. Długość zaznaczonej części zarysu pomija ślad po poprzednim obrocie. Przed integracją sprawdzić oznaczenia powierzchni, małe kąty, skrajne ustawienia i obsługę dotykową.

#### Wniosek

Zachować jeden artykuł wspólny dla toczenia i frezowania, z krótkim wprowadzeniem dla początkujących i rozwinięciem na poziomie średnim. Oba rachunki w przykładzie są poprawne. Najpierw doprecyzować interpretację kątów, wpływ geometrii na skrawanie i powiązanie liczb z rysunkami.

Sprawdzono tekst MDX, współrzędne i łuki w WedgeAngles i PlanAngles oraz sposób wyznaczania obrysu płytki. Lokalny podgląd odtwarzał geometrię z uproszczonymi stylami i wymiarowaniem. Bez ponownego podglądu na produkcji nie oceniono ostatecznego położenia tekstów, działania powiększenia ani układu mobilnego.

#### Zmiany przed oznaczeniem jako zweryfikowany

| ID | Obserwacja | Zalecenie |
|---|---|---|
| G01 | Sformułowanie „każdy 1°” sugeruje stały przelicznik oporu. W katalogu Mitsubishi C009A mowa o mocy skrawania. | W tekście ogólnym usunąć procent. Zachować go jedynie przy konkretnym źródle i zastrzeżeniu, że to przybliżenie producenta. Jeżeli GCat korzysta z innego wydania, sprawdzić jego dokładne brzmienie. |
| G02 | Brakuje płaszczyzny P_f w opisie kąta przystawienia. | Wprowadzić P_f jako płaszczyznę boczną przechodzącą przez wybrany punkt, prostopadłą do P_r i równoległą do założonego kierunku posuwu. Kąt κ_r mierzymy w P_r między śladami P_f i P_s. Wyjaśnić, że na rysunku widzimy rzut krawędzi. |
| G03 | We wzorze pominięto indeksy płaszczyzny. | W przekroju P_o pisać α_o + β_o + γ_o = 90°. Zachować znak γ_o. Przy stałym α_o = 7° i γ_o = −6° otrzymujemy β_o = 89°. Indeksy w tekście, wzorach i SVG składać jako dolne. |
| G04 | „Mniejszy κr daje cieńszy i szerszy wiór” pomija przedział i geometrię. | Dla prostej krawędzi przy toczeniu wzdłużnym, tym samym f i a_p oraz pomijalnym wpływie naroża przyjąć h ≈ f sin κ_r. Poniżej 90° dalsze zmniejszenie κ_r zmniejsza h. Przy zmianie 95° na 90° h nie maleje. To grubość warstwy przed odkształceniem. |
| G05 | W części o frezowaniu brakuje objaśnienia zmiennej grubości. | Przy prostej krawędzi i stałym kącie przystawienia wpływ κ_r łączy się z położeniem ostrza w łuku styku. Wskazać również szerokość skrawania a_e. Wzoru toczenia nie stosować jako ogólnego wzoru chwilowego we frezowaniu. |
| G06 | Kąt λ_s opisano bez ilustracji. Podane zakresy 3–5° oraz 10–15° mają oparcie w poradniku Mitsubishi. | Dodać widok w P_s. Zakresy podpisać jako wskazówki producenta w kontekście udaru przy wejściu. Nie przedstawiać ich jako uniwersalnych nastaw. Nie przypisywać znaku bez określenia orientacji widoku. |
| G07 | Stwierdzenia o wydłużeniu trwałości i ugięciu wałka brzmią jak reguły bez wyjątków. | „Dłuższy odcinek czynnej krawędzi może ograniczyć jej miejscowe obciążenie. Przy małej sztywności układu większa składowa promieniowa zwiększa ryzyko ugięcia i drgań”. |

##### Przykład kontrolny dla G04

Przy f = 0,20 mm/obr wartości h wynoszą około 0,1992 mm dla 95°, 0,2000 mm dla 90° i 0,1414 mm dla 45°. Dla 95° i 85° są w tym modelu takie same. Rachunek jest autorskim przykładem geometrycznym, bez doboru nastaw obrabiarki.

#### Rysunki — kontrola geometryczna

| Element | Obecny rysunek | Przykład rachunkowy |
|---|---|---|
| Klin w P_o | α_o = 8°, β_o = 72°, γ_o = 10° | α_o = 7°, β_o = 77°, γ_o = 6° |
| Rzut na P_r | κ_r = 75°, ε_r = 80°, κ′_r = 25° | κ_r = 95°, ε_r = 80°, κ′_r = 5° |

Oba zestawy są spójne. Zachować pierwszy jako czytelny wariant poglądowy. Przycisk „Pokaż dane z przykładu” powinien zmieniać jednocześnie geometrię, napisy i wzory. Dla małych kątów umieścić etykiety na zewnątrz łuku. Przy γ_o ≤ 0° przesunąć opis na odpowiednią stronę, przy 0° ukryć łuk.

##### Klin • tech-klin

- Założenia w układzie SVG to wierzchołek (178, 150), kąt natarcia 10° i przyłożenia 8°. Położenie łuków odpowiada właściwym parom linii.
- Odnośnik powierzchni natarcia kończy się w (196, 88). Dla y = 88 powierzchnia leży przy x = 178 + 62 tan(10°) ≈ 188,93. Koniec odnośnika jest wewnątrz ostrza.
- Odnośnik powierzchni przyłożenia kończy się w (262, 140). Dla x = 262 powierzchnia leży przy y = 150 − 84 tan(8°) ≈ 138,19. Przesunąć koniec na linię.
- Przy regulacji kątów wyznaczać końce przez interpolację od wierzchołka do punktów rake i flank. Ograniczyć zakres suwaków do geometrii, którą można poprawnie wyświetlić. Oznaczyć wybrany punkt literą A.

##### Rzut z góry • tech-katy-rzut

- Płytka C o narożu 80° jest odpowiednia do przykładu. Posuw skierowany w lewo i oznaczenia powierzchni pozostawić.
- Zaznaczyć różnicę między teoretycznym przecięciem przedłużeń krawędzi a rzeczywistym zaokrągleniem naroża. Odróżnić położenie S od jej czynnego odcinka. Przedłużenia pomocnicze narysować linią kreskową.
- Dodać podpis śladu P_f. Gdy κ_r = 95°, pokazać również ψ_r = −5° według przyjętej konwencji. Nie zakładać jednej konwencji dla wszystkich katalogów.

##### Nowy widok • pochylenie głównej krawędzi

Przy widoku w P_s oznaczyć ślad P_r, wybrany punkt A i styczną do S. Przełącznik wartości ujemnej, zerowej i dodatniej powinien zachować tę samą orientację obserwacji i pokazywać założony kierunek ruchu głównego. Model 3D może służyć do wyboru płaszczyzny. Odczyt kąta wykonywać w przekroju 2D. Symulator toru nie służy do obliczania sił lub spływu wióra.

#### Gotowa redakcja wybranych fragmentów

**Otwarcie**

Dwa noże toczą ten sam wałek przy takim samym posuwie i tej samej głębokości skrawania. Jeden wymaga mniejszej siły, drugi lepiej znosi uderzenia przy wejściu w materiał. Jak geometria ostrza wpływa na tę różnicę?

Zacznij od powierzchni, po której spływa wiór. To powierzchnia natarcia. Po drugiej stronie krawędzi znajduje się powierzchnia przyłożenia. W przekroju obie powierzchnie tworzą klin. Zmieniając jego kształt, wpływasz na warunki tworzenia się wióra i wytrzymałość ostrza.

**Definicje i krótkie poprawki**

- Powierzchnia przyłożenia jest zwrócona ku powierzchni przedmiotu w strefie skrawania. Właściwy kąt przyłożenia ogranicza tarcie za krawędzią.
- Krawędź pomocnicza może uczestniczyć w kształtowaniu powierzchni obrobionej. Rozróżnienie powierzchni skrawania i powierzchni obrobionej pokazać na rysunku.
- Przy stałym kącie przyłożenia zwiększenie dodatniego kąta natarcia zmniejsza kąt ostrza. Zwykle ułatwia skrawanie, ale zmniejsza wytrzymałość klina.
- Kąt pochylenia głównej krawędzi wpływa na kierunek spływu wióra. Znaczenie ma też kształt powierzchni natarcia, w tym łamacz wióra.

**Pytanie kontrolne**

Przy α_o = 7° zmieniasz γ_o z +6° na −6°. Czy klin staje się mocniejszy geometrycznie? Kąt β_o wzrasta z 77° do 89°. Klin jest masywniejszy. Sam kąt nie przesądza o trwałości narzędzia.

#### Źródła i odbiór

- [ISO 3002-1, wydanie 1982, kopia uczelniana](https://faculty.sustech.edu.cn/wp-content/uploads/2021/08/2021082414315336.pdf) — punkty 3.4, 4, 5.1 i 5.3. Wykorzystano definicje i konwencje znaków. Nie oceniano aktualności wydania w katalogu PKN.
- [Politechnika Krakowska, Toczenie i wytaczanie](https://m6.pk.edu.pl/materialy/1_TOCZENIE.pdf#page=5) — nomenklatura i układ narzędzia.
- [Mitsubishi Materials, C009A, Technical Data](https://data.mmc-carbide.com/8216/7229/8239/catalog_c009a_technical_data.pdf#page=11) — wpływ kąta natarcia i pochylenia krawędzi.
- [Sandvik Coromant, Heat resistant super alloys](https://cdn.sandvik.coromant.com/files/sitecollectiondocuments/downloads/global/technical%20guides/en-gb/c-2920-034.pdf#page=74) — wpływ kąta przystawienia i zaangażowania promieniowego we frezowaniu.

Przed zmianą statusu sprawdzić obie wersje kątów, końce odnośników, znaki i indeksy, czytelność na telefonie oraz połączenie z artykułem [Grubość wióra](https://gcat.pl/technologia/obliczenia/grubosc-wiora). Raport dokumentuje decyzje. Nie zmieniono strony produkcyjnej.

[Powrót do planu](#decyzje) · [Rejestr zadań](#rejestr)

---

<a id="raport-04-02"></a>

## Źródło 04.02

GCat-04-02-Rodzaje-frezow.md · wersja 1

### GCat • 04.02 — Rodzaje frezów

[Artykuł](https://gcat.pl/technologia/narzedzia/rodzaje-frezow) · 17 grudnia 2026 · Zatwierdzono 1A–4A na polecenie Łukasza. Wdrożenie pozostaje osobnym etapem.

#### Pytania i wybory

1. Ile narzędzi pokazać? **A. Siedem sylwetek i pięć kart.** B. Rozszerzyć katalog. Zostaje krótki przegląd.
2. Jak wyjaśnić zastosowanie? **A. Wybór z przekrojem.** B. Same sylwetki. Przekrój pozwala rozpoznać efekt obróbki.
3. Gdzie umieścić symulacje? **A. W kartach szczegółowych w symulatorze GCat.** B. Także w przeglądzie. Unikamy powtórzeń.
4. Gdzie liczyć średnicę efektywną? **A. Tu przykład, kalkulator w 04.04.** B. Pełny kalkulator tutaj. W karcie łatwiej objaśnić ograniczenia wzoru.

Sprawdzono tekst źródłowy artykułu i konstrukcję ilustracji w repozytorium GCat (rodzaje-frezow.mdx i figs-frezy.tsx). Ocena nie obejmuje działania strony produkcyjnej ani pomiarów czytelności na telefonie.

#### Miejsce w dziale

Pozostawić po „Geometrii ostrza”, przed kartami poszczególnych frezów. Wspólny przegląd pomaga przejść od rozpoznawania krawędzi do wyboru narzędzia. Zachować poziom podstawowy, siedem sylwetek i pięć kart szczegółowych. Dwie pary warto omawiać razem, bo podobieństwo narzędzi ułatwia wyjaśnienie różnic. Są to frez kulisty i frez z promieniem naroża oraz frez tarczowy i frez teowy.

Zamiast rozszerzać katalog, dodać wybór według cechy części. Zasady doboru parametrów, pełne wzory i programy zostawić w kartach. Do demonstracji ruchu wykorzystać symulator GCat. Przed podłączeniem sprawdzić, czy widok oddaje geometrię narzędzia, czy pokazuje tylko tor jego osi.

#### Proponowany tekst otwierający

Na rysunku kieszeni widzisz oznaczenie R2. Sprawdź, gdzie prowadzi linia odniesienia. Jeśli promień łączy dno ze ścianką, przy prostym przejściu wzdłuż ścianki taki profil możesz uzyskać frezem z promieniem naroża 2 mm. Jeśli R2 widzisz między dwiema ściankami w widoku z góry, o dostępie do naroża decyduje średnica frezu i tor jego osi.

Porównaj siedem narzędzi. Wybierz kształt, który chcesz uzyskać, a następnie sprawdź, jak można wprowadzić frez w materiał. Szczegóły znajdziesz w pięciu kartach poniżej.

#### Tabela do wykorzystania po redakcji

| Narzędzie | Jak je rozpoznać | Typowy zabieg | Jak rozpocząć obróbkę |
|---|---|---|---|
| Frez palcowy z płaskim czołem | Ostrza na obwodzie i czole, prosty zarys dna | Kieszeń z płaskim dnem, rowek, obrys | Od otwartej krawędzi. W zamkniętej kieszeni sprawdź możliwość wejścia po rampie, po linii śrubowej lub przez otwór wstępny. |
| Frez kulisty | Półkuliste czoło | Wykańczanie powierzchni krzywoliniowej | Jeśli masz dostęp, rozpocznij przejście spoza materiału. Przy zagłębianiu sprawdź dopuszczalny sposób wejścia w karcie narzędzia. |
| Frez z promieniem naroża | Płaskie czoło przechodzi łukiem w obwód | Przejście dna w ściankę z promieniem | Wejdź z boku lub po rampie, jeśli producent dopuszcza ją dla danej geometrii. |
| Frez do fazowania | Stożkowa część robocza | Faza, usuwanie zadziorów | Przy otwartej krawędzi rozpocznij ruch poza częścią. Nawiercanie wymaga odpowiedniej geometrii czoła. |
| Głowica do frezowania czołowego | W pokazanej wersji płytki wymienne osadzone w korpusie | Planowanie płaszczyzn | Rozpocznij z boku. Jeśli jest miejsce, zastosuj wejście po łuku zgodnie z zaleceniami producenta. |
| Frez tarczowy | Tarcza z ostrzami na obwodzie, zależnie od odmiany również na bokach | Rowek otwarty lub przecinanie odpowiednią odmianą frezu | Zapewnij boczny dostęp i miejsce na korpus oraz oprawkę. |
| Frez do rowków teowych | Poszerzona część robocza na wąskiej szyjce | Podcięcia po obu stronach rowka | Najpierw wykonaj rowek prosty. Wprowadź część roboczą od otwartego końca i sprawdź luz dla szyjki. |

Przy wejściu osiowym w pełny materiał sprawdź, czy frez skrawa do osi i czy producent dopuszcza takie zagłębianie. Sam kąt przystawienia głowicy 10° nie wystarcza do ustalenia sposobu wejścia.

#### Co zmienić we wnioskach

1. „Walcowy (trzpieniowy)” miesza dwa kryteria. Przy pierwszym użyciu podać „frez palcowy walcowo-czołowy z płaskim czołem”, dalej krócej jak w tabeli. Zachować istniejący adres karty. Ujednolicić podpis w ilustracji, tabeli, karcie i opisie strony.
2. Przenieść uwagę o zerowej prędkości skrawania na osi frezu kulistego z kolumny o wejściu do objaśnienia średnicy. Dla obracającego się narzędzia prędkość obwodowa rośnie wraz z odległością od osi.
3. Zastąpić regułę o trzech frezach zdaniem „Średnica robocza zależy od tego, która część ostrza styka się z materiałem. Może być mniejsza od nominalnej lub jej równa”. Dla frezu fazowego wskazać przedział średnic w kontakcie. Nie przenosić na niego wzoru dla kuli.
4. Dla rowka teowego pokazać kolejność zabiegów. Wąska szyjka umożliwia przejście przez górną część rowka. Szersza tarcza musi mieć miejsce na wejście.
5. Zakończyć odnośnikiem „Zobacz, jak mierzy się kąty ostrza”. Usunąć ogólnik o jednej normie. Zamiast powtarzać tabelę pod nagłówkiem „Wnioski”, zostawić przykład i pytanie.

##### Przykład do ramki „Na jakiej średnicy pracuje frez?”

Frez kulisty Ø10 mm pracuje prostopadle do płaszczyzny, bez pochylenia. Przy osiowej głębokości skrawania 1 mm największa średnica w strefie styku wynosi 6 mm. Przy 5 mm strefa sięga pełnej średnicy 10 mm. Obie wartości dotyczą tego samego narzędzia.

Dla tego układu i 0 ≤ aₚ ≤ D/2 obowiązuje Dₑ = 2√[aₚ(D − aₚ)]. Dla aₚ = 1 mm otrzymujemy 2√[1 × (10 − 1)] = 6 mm. Wzór schować pod przyciskiem „Pokaż obliczenia”. Przy pochyleniu narzędzia lub powierzchni trzeba ponownie wyznaczyć strefę kontaktu.

#### Rysunek i interakcja

Obecny układ 4 + 3 ułatwia porównanie sylwetek. Legenda przypisuje pomarańczowym liniom znaczenie krawędzi skrawających, choć na płaskim frezie wyróżnia się czoło, na tarczy obrys obejmuje przerwy między zębami, a na frezie teowym wyróżniono boki. Zmienić podpis na „Fragment profilu pokazany na przekroju” i zaznaczyć ten sam fragment na części. Jeśli zostaje obecna legenda, narysować rzeczywiste krawędzie na poszczególnych zębach.

**Minimalny moduł „Co chcesz wykonać?”** Po wybraniu jednej z siedmiu sylwetek pokazać obok przekrój części, jedno zdanie o wejściu i przycisk do właściwej karty. Dwie sylwetki mogą prowadzić do tej samej karty, najlepiej prosto do odpowiedniej sekcji. Domyślnie pokazać płaskie dno. Dla frezu teowego dać przełącznik „Rowek prosty / Po podcięciu”. Przy frezie kulistym pokazać ślad pojedynczego przejścia, aby uniknąć sugestii, że całe dno zawsze będzie półokrągłe.

**Pytanie kontrolne.** Czy frez Ø10 z promieniem naroża 2 mm wykona wewnętrzny promień R2 między pionowymi ściankami kieszeni w rzucie z góry? Przy typowym frezowaniu obwodem i pionowej osi nie. Promień narzędzia w tym rzucie wynosi 5 mm. R2 na frezie opisuje przejście między czołem i obwodem.

**Odbiór.** Sprawdzić wszystkie siedem przypisań do kart, obsługę klawiaturą i dotykiem, sortowanie po zmianie wyboru oraz czytelność podpisu „z promieniem naroża” przy szerokości 360 px. Na telefonie umieścić przekrój pod wyborem i umożliwić zawijanie podpisów. Zaznaczenie rozróżniać także obramowaniem.

#### Literatura i materiały producentów

- [Frezowanie – rodzaje i podział frezów, s. 1–2](https://mechatronika.mechanik.edu.pl/obrobka_maszynowa/frezowanie/rodzaje_frezow.pdf) — nazwy frezów według położenia ostrzy i rodzaju mocowania.
- [Harvey Performance, Ball Nose Milling Strategy Guide, rys. 1–2](https://www.harveyperformance.com/in-the-loupe/ball-nose-milling-strategy-guide/) — średnica efektywna przy pracy bez pochylenia i z pochyleniem. Liczby w przykładzie są własne.
- [Sandvik Coromant, Milling formulas and definitions](https://www.sandvik.coromant.com/en-gb/knowledge/machining-formulas-definitions/milling-formulas-definitions) — średnica skrawania na głębokości roboczej.
- [Sandvik Coromant, podręcznik frezowania](https://epublications.sandvik.coromant.com/frontend/catalogs/1157651/1/pdf/complete.pdf#page=189) — dobór metody wejścia. Dopuszczalny kąt rampy i możliwość zagłębiania sprawdzać dla konkretnego narzędzia.

Przed publikacją powiązać odwołania do DATRON i CoroMill 316 z odpowiednimi wierszami tabeli. Oba źródła są wymienione w metadanych artykułu. Nie zweryfikowano tu poszczególnych wariantów katalogowych.

[Powrót do planu](#decyzje) · [Rejestr zadań](#rejestr)

---

<a id="raport-04-03"></a>

## Źródło 04.03

GCat-04-03-Frez-palcowy.md

### GCat • 04.03 — Frez palcowy z płaskim czołem

[Artykuł](https://gcat.pl/technologia/narzedzia/frez-trzpieniowy-walcowy) · 17 grudnia 2026 · Rekomendacje zatwierdzone autonomicznie

#### Co poprawić

Zostawić podział na budowę, dobór i obrys 60 × 40 mm. Nazwę „frez trzpieniowy walcowy” zastąpić przy pierwszym użyciu pełną nazwą „frez palcowy walcowo-czołowy z płaskim czołem”. Chwyt określa sposób mocowania. O pracy na obwodzie i czole mówi drugi człon nazwy.

**Proponowane otwarcie.** Przy frezowaniu kieszeni ostrza na obwodzie kształtują ścianki, a ostrza na czole obrabiają dno. Zanim wybierzesz frez, sprawdź, jak głęboko ma sięgać i czy w kieszeni zmieści się oprawka.

- „Frez nie skrawa w osi i się łamie” → „Przy zagłębianiu osiowym frez bez ostrza dochodzącego do osi może pozostawić rdzeń materiału. Grozi to przeciążeniem narzędzia”. Możliwość wejścia sprawdzić w katalogu.
- „Więcej ostrzy to (…) sztywniejszy frez” → „Przy tej samej średnicy dodatkowe ostrza zwykle ograniczają miejsce na wióry. Na sztywność wpływają też średnica rdzenia i wysięg”. W tabeli wskazać, że pomiar narzędzia trzyostrzowego zwykłym mikrometrem jest utrudniony przez brak przeciwległych ostrzy.
- „Frez i wysięg dobiera się tak krótkie” → „Dobierz możliwie krótki wysięg, zachowując dostęp do obrabianej powierzchni i odstęp oprawki od przedmiotu”. Ujednolicić dopełniacz „frezu”.

#### Rysunek i model

Do siedmiu opisów dodać trzy osobne wymiary. Długość ostrzy mierzyć wzdłuż osi, zasięg do miejsca poszerzenia szyjki, a wysięg od czoła oprawki. Zmiana średnicy w modelu 3D (dwukrotność D jako długość robocza) nie może sugerować wymiaru katalogowego. Dodać widok od czoła z wyróżnieniem ostrza dochodzącego do osi. Rysunek budowy wymaga jeszcze oględzin po wyrenderowaniu.

#### Kontrola przykładu

Przy Vc = 150 m/min i D = 10 mm pełne π daje 4774,65 obr/min, po zaokrągleniu 4775. Przy z = 4 i fz = 0,05 mm/ząb posuw wynosi 955 mm/min. S4777 jest spójne z przybliżeniem π = 3,14. Zmienić razem tabelę, kod i opis po uzgodnieniu kalkulatora.

Dla M03 obieg zewnętrzny zgodny z ruchem wskazówek zegara i G41 jest spójny z frezowaniem współbieżnym. T1 identyfikuje narzędzie. Wartość korekcji wynika z danych D1. W GCat pokazać kontur nominalny i tor osi przy skutecznej korekcji promienia 5 mm. Dla boku X0 z posuwem +Y oś na prostym odcinku powinna mieć X−5. Sprawdzić wejście i odwołanie korekcji przy narożu w docelowym sterowaniu.

#### Pytania i decyzje

1. Jak nazwać kartę? **A. Krótki tytuł i pełna nazwa we wstępie.** B. Sama nazwa katalogowa. A ułatwia przejście z przeglądu.
2. Jaki interaktywny przykład dodać? **A. Zmiana wysięgu.** B. Druga tabela liczby ostrzy. W modelu wspornika przy tej samej sile i przekroju wzrost wysięgu z 30 do 45 mm zwiększa ugięcie 3,375 razy. Wynik jest względny.
3. Jak pokazać G41? **A. Dwie linie w obecnym symulatorze.** B. Statyczny opis. Porównanie ujawnia znaczenie D1.

[Harvey Performance, długość i liczba ostrzy](https://www.harveyperformance.com/in-the-loupe/8-ways-youre-killing-your-end-mill/) · [Haas, instrukcja frezarki, korekcje](https://haascnc.com/content/dam/haascnc/additional-languages/pl_pl/service/manual/operator/Polish%20-%20Mill%20-%20Next%20Generation%20Control%20Operator%27s%20Manual%20-%202019.pdf#page=167) · [Podział frezów](https://mechatronika.mechanik.edu.pl/obrobka_maszynowa/frezowanie/rodzaje_frezow.pdf)

**Zakres kontroli.** Analiza tekstu MDX, odwołań do ilustracji, danych modelu i programu z repozytorium GCat. Obliczenia dotyczą przykładu dydaktycznego. Nie uruchomiono kodu na obrabiarce ani w symulatorze. Odbiór ilustracji, modelu i układu mobilnego na stronie pozostaje otwarty.

[Powrót do planu](#decyzje) · [Rejestr zadań](#rejestr)

---

<a id="raport-04-04"></a>

## Źródło 04.04

GCat-04-04-Frez-kulisty.md

### GCat • 04.04 — Frez kulisty i frez z promieniem naroża

[Artykuł](https://gcat.pl/technologia/narzedzia/frez-kulisty-i-z-narozem) · 17 grudnia 2026 · Rekomendacje zatwierdzone autonomicznie

#### Redakcja

**Proponowane otwarcie.** Przesuń frez kulisty po płaskiej powierzchni, a potem wykonaj drugie przejście równolegle do pierwszego. Między śladami pozostanie grzbiet. Jego wysokość zależy od promienia frezu i odległości między torami. Frez z promieniem naroża ma dodatkowo płaski fragment czoła. Zobacz, jak zmienia to ślad narzędzia.

„Dwa razy większy krok to cztery razy wyższe grzbiety” uzupełnić słowem „w przybliżeniu” i warunkiem małego kroku względem R. Wysokość geometryczna grzbietu nie wyznacza bezpośrednio Ra. Rozróżnić odstęp torów s i szerokość skrawania aₑ. Na pochyłej powierzchni odległość między śladami może różnić się od kroku w XY.

#### Rysunki i model

BallBullDe pokazuje dla kuli R = 40 i aₚ = 16 jednostek, więc Dₑ = 64. Dla drugiego narzędzia rε = 24 i aₚ = 12, więc Dₑ ≈ 73,57 przy D = 80. Podpis może sugerować jednakową głębokość. Podać osobne wartości albo zsynchronizować poziomy. Model ma rε = 0,1D, a przykład 1,5/12 = 0,125. Przycisk „Dane z przykładu” powinien zmieniać również proporcje. Scallops wyznacza przecięcie łuków dokładnie. Wzór w tekście jest przybliżony.

#### Kalkulator i testy

Przy osi prostopadłej do płaszczyzny i kontakcie od dołu do głębokości aₚ liczyć maksymalną średnicę w kontakcie. Dla kuli przyjąć r = D/2, dla naroża 0 < r < D/2. Do aₚ = r stosować Dₑ = D − 2r + 2√[aₚ(2r − aₚ)]. Wyżej przy kontakcie z częścią walcową Dₑ = D. Dla aₚ = 0 pokazać „Brak zagłębienia”. Przy pochyleniu ostrzec o ograniczeniu modelu.

| Sprawdzenie | Wynik |
|---|---|
| Kula Ø10, aₚ = 1 mm | Dₑ = 6 mm |
| Kula Ø10, aₚ = 5 mm | Dₑ = 10 mm |
| Ø12, r = 1,5 mm, aₚ = 0,5 mm | Dₑ ≈ 11,236 mm |
| Kula R5, s = 3 mm | h = R − √(R² − s²/4) ≈ 0,2303 mm, przybliżenie 0,225 mm |
| Kula R5, h = 0,01 mm | s = 2√(2Rh − h²) ≈ 0,6321 mm |

Przy płytkim zagłębieniu sprawdzić, czy s ≤ Dₑ. W przeciwnym przypadku zostają pasy nieobrobionego materiału. W przykładzie pięć przejść Y0, 3, 6, 9 i 12 tworzy cztery grzbiety. Dla Vc = 150 m/min pełne π daje S7958 zamiast S7962 przy π = 3,14. F796 pozostaje bez zmian. W GCat oznaczyć odniesienie długości do najniższego punktu kuli.

#### Pytania i decyzje

1. Rozdzielić karty? **A. Wspólne porównanie.** B. Dwie lekcje. Zmiana czoła przy tym samym D najlepiej pokazuje różnicę.
2. Co obliczać? **A. Średnicę dla obu narzędzi i grzbiet tylko dla kuli w opisanym układzie.** B. Tylko obroty. A wyjaśnia wpływ geometrii.
3. Co pokazać w symulatorze? **A. Zsynchronizować tor z przekrojem poprzecznym.** B. Wyłącznie ruch osi. Przy A da się policzyć grzbiety.

[Harvey Performance, Ball Nose Milling Strategy Guide](https://www.harveyperformance.com/in-the-loupe/ball-nose-milling-strategy-guide/) · [Sandvik, definicje frezowania](https://www.sandvik.coromant.com/en-gb/knowledge/machining-formulas-definitions/milling-formulas-definitions). Rachunki geometryczne wykonano niezależnie.

**Zakres kontroli.** Analiza tekstu MDX, odwołań do ilustracji, danych modelu i programu z repozytorium GCat. Obliczenia dotyczą przykładu dydaktycznego. Nie uruchomiono kodu na obrabiarce ani w symulatorze. Odbiór ilustracji, modelu i układu mobilnego na stronie pozostaje otwarty.

[Powrót do planu](#decyzje) · [Rejestr zadań](#rejestr)

---

<a id="raport-04-05"></a>

## Źródło 04.05

GCat-04-05-Glowica-frezowa.md

### GCat • 04.05 — Głowica do frezowania czołowego

[Artykuł](https://gcat.pl/technologia/narzedzia/glowica-frezowa) · 17 grudnia 2026 · Rekomendacje zatwierdzone autonomicznie

#### Redakcja

**Proponowane otwarcie.** Płyta ma 60 mm szerokości, a głowica 80 mm średnicy. Jeśli przesuniesz oś głowicy o 5 mm względem środka płyty, narzędzie nadal obejmie całą szerokość. Zobacz, z której strony ostrze wchodzi w materiał i gdzie go opuszcza.

- „Podziałka to liczba płytek” → „Podziałka kątowa określa odstęp kątowy między kolejnymi ostrzami. Przy sześciu równomiernie rozmieszczonych ostrzach wynosi 60°”. Podziałkę nierównomierną wyjaśnić osobno.
- „Osiowy kąt natarcia decyduje” → „Osiowy kąt natarcia wpływa na kierunek spływu wióra”. Uwzględnić geometrię płytki.
- Zamiast obietnicy równych sił przy 45° użyć „Przy 45° obciążenie rozkłada się między kierunek osiowy i promieniowy”. Dla cienkiej ścianki opisać kierunek podatności i podparcie. Usunąć sugestię, że słabe zamocowanie rozwiązuje sam wybór kąta.
- Wyjaśnić, że 10° opisuje geometrię głowicy. Możliwość frezowania wgłębnego wynika z konstrukcji konkretnego narzędzia.

#### Rysunek i kontrola programu

Zachować sześć płytek na rysunku budowy. Przy porównaniu kątów zaznaczyć, że strzałki pokazują tendencję składowych w przekroju. FaceMillPosition pokazuje posuw w lewo, program prowadzi narzędzie w prawo. Kierunki są odwrócone razem ze stroną przesunięcia. Obrócić ilustrację o 180° w płaszczyźnie XY i pozostawić czytelne napisy. Odbicie lustrzane zmieniłoby zwrot obrotów.

Dla Y od 0 do 60 mm i osi Y35 zakres Ø80 wynosi od −5 do 75 mm, więc zapas po stronach to 5 i 15 mm. G02 od (−50, −5) do (−10, 35) z R40 ma dla krótkiego łuku środek (−10, −5), a na końcu styczną +X. Przejście do X150 jest geometrycznie spójne. Zalecenie 1,2–1,5 szerokości dotyczy typowego planowania w jednym przejściu.

Przy przyjętej średnicy obliczeniowej 80 mm i Vc = 250 m/min wychodzi 994,72 obr/min. Dla hₑₓ = 0,10 mm i κᵣ = 45° w użytym uproszczeniu fz ≈ 0,14142 mm/ząb. Program F836 odpowiada świadomie przyjętemu fz = 0,14 i S995. Użycie wartości bez zaokrągleń daje około 844 mm/min. Pokazać osobno „obliczono” i „przyjęto”. Sprawdzić D przy głębokości roboczej dla wybranej głowicy.

#### Pytania i decyzje

1. Jak powiązać rysunek i program? **A. Wspólny kierunek +X.** B. Dwie orientacje. A ułatwia śledzenie ostrza.
2. Jaki moduł? **A. Suwak przesunięcia osi i zaznaczenie niepokrytego pasa.** B. Kolejny model 3D. A pozwala samodzielnie odkryć granicę 10 mm dla tej płyty.
3. Zmieniać F836? **A. Zachować i objaśnić zaokrąglenie fz.** B. Przeliczyć cały przykład. A zachowuje spójność z przyjętym posuwem.

[Sandvik Coromant, poradnik frezowania, średnica i podziałka](https://www.sandvik.coromant.com/en-gb/tools/silent-tools/what-is-silent-tools/application-guide-silent-tools/milling-appl-guide) · [Sandvik, symbole i wzory](https://www.sandvik.coromant.com/en-gb/knowledge/machining-formulas-definitions/milling-formulas-definitions)

**Zakres kontroli.** Analiza tekstu MDX, odwołań do ilustracji, danych modelu i programu z repozytorium GCat. Obliczenia dotyczą przykładu dydaktycznego. Nie uruchomiono kodu na obrabiarce ani w symulatorze. Odbiór ilustracji, modelu i układu mobilnego na stronie pozostaje otwarty.

[Powrót do planu](#decyzje) · [Rejestr zadań](#rejestr)

---

<a id="raport-04-06"></a>

## Źródło 04.06

GCat-04-06-Frez-tarczowy-i-teowy.md

### GCat • 04.06 — Frez tarczowy i frez do rowków teowych

[Artykuł](https://gcat.pl/technologia/narzedzia/frez-tarczowy-i-teowy) · 17 grudnia 2026 · Rekomendacje zatwierdzone autonomicznie

#### Najważniejsza korekta

Karta zapowiada, że w symulatorze pracuje bryła frezu teowego. Sekcja programu używa komponentu Code, a jej podpis zaznacza ograniczenie widoku z góry. Usunąć obietnicę symulacji podcięcia do czasu potwierdzenia obsługi geometrii przez GCat. Widok obrotowy narzędzia można zachować.

**Proponowane otwarcie.** W górnej części rowek ma 10 mm szerokości. Przy dnie rozszerza się do 20 mm. Jak wprowadzić do niego frez o średnicy 20 mm? W tym przykładzie rowek jest otwarty na końcach, więc tarcza wjeżdża z boku. Przez węższą część przechodzi szyjka.

„Pierwszy zabieg rowka teowego” zastąpić opisem „Najpierw frezem palcowym wykonaj prosty rowek na pełną głębokość”. Zastąpić „najwydajniejszy” określeniem „często stosowany przy długich, głębokich rowkach”. Rozróżnić szerokość tarczy frezu trzystronnego i średnicę części roboczej frezu teowego. Wartości nominalne dotyczą pojedynczego przejścia bez dodatkowego poszerzania.

#### Rysunek i model

Zachować zestawienie dwóch narzędzi. W DiscTSlot podpisać kierunek patrzenia i osobno oznaczyć średnicę oraz grubość tarczy. Model pokazuje Ø25 × 6, program Ø20 × 6. W trybie „Dane z programu” przyjąć drugi zestaw. Dodać przekrój YZ ze stanami po T1 i po T2.

| Cecha przykładu | Wartość |
|---|---|
| Oś rowka | Y0 |
| Z po pierwszym i drugim przejściu T1 | −7 oraz −14 mm |
| Szerokość górnej części | 10 mm |
| Z dolnej i górnej powierzchni tarczy T2 przy bazie na spodzie | −14 oraz −8 mm |
| Szerokość dolnej części | 20 mm |
| Podcięcie po każdej stronie | (20 − 10)/2 = 5 mm |

Dla przedmiotu od X0 do X100 i T2 o promieniu 10 mm przy X−20 i X120 pozostaje po 10 mm odstępu wzdłuż X. W programie brakuje danych o średnicy i długości szyjki oraz oprawce. Nie da się na tej podstawie wykluczyć kolizji. Wymiar szyjki musi zapewniać luz w górnym rowku na całej potrzebnej długości. Sprawdzić także dopuszczalny kontakt czoła z dnem. Podpis „podcięcie Ø20 × 6” zmienić na „dolna część rowka o szerokości 20 mm i wysokości 6 mm”. Znak Ø zostawić przy narzędziu.

#### Pytania i decyzje

1. Rozdzielić artykuł? **A. Zostawić porównanie.** B. Dwie karty. Obok siebie łatwiej pokazać różne osie narzędzi.
2. Jak wyjaśnić drugi zabieg? **A. Przełączany przekrój z wymiarami.** B. Sam widok z góry. A pokazuje ukryte podcięcie.
3. Pokazać kod jako symulację? **A. Dopiero po sprawdzeniu obu narzędzi w GCat.** B. Natychmiast. Do tego czasu kod do analizy oraz przekrój. Nie oznaczać karty jako wyposażonej w działającą symulację podcięcia.

[DATRON, T-Slot Mill, przygotowanie wejścia](https://shop.datron.com/product/t-slot-mill/0068425/) · [Podział frezów](https://mechatronika.mechanik.edu.pl/obrobka_maszynowa/frezowanie/rodzaje_frezow.pdf). Wymiary pochodzą z przykładu GCat, a nie z karty DATRON.

**Zakres kontroli.** Analiza tekstu MDX, odwołań do ilustracji, danych modelu i programu z repozytorium GCat. Obliczenia dotyczą przykładu dydaktycznego. Nie uruchomiono kodu na obrabiarce ani w symulatorze. Odbiór ilustracji, modelu i układu mobilnego na stronie pozostaje otwarty.

[Powrót do planu](#decyzje) · [Rejestr zadań](#rejestr)

---

<a id="raport-04-07"></a>

## Źródło 04.07

GCat-04-07-Frez-do-fazowania.md

### GCat • 04.07 — Frez do fazowania

[Artykuł](https://gcat.pl/technologia/narzedzia/frez-fazowy) · 17 grudnia 2026 · Rekomendacje zatwierdzone autonomicznie

#### Redakcja

**Proponowane otwarcie.** Na rysunku widzisz fazę 1 × 45°, a na frezie oznaczenie 90°. Oba kąty pasują do tego przykładu. Pierwszy opisuje fazę, drugi jest pełnym kątem stożka. Połowa kąta stożka wyznacza kąt między jego tworzącą a osią narzędzia.

Zastąpić „kąt freza odpowiada kątowi fazy” rysunkiem z osią i powierzchnią odniesienia. Dla stożka 60° tworząca tworzy 30° z osią, a 60° z płaszczyzną prostopadłą do osi. Przy doborze sprawdzić, jaki kąt podaje producent. „Sandvik Coromant każe” zmienić na „Sandvik Coromant zaleca” i podać zastosowanie. Nawiercanie przypisać wyłącznie odmianom dopuszczonym przez producenta. Sama liczba ostrzy nie wystarcza.

#### Rysunek, wzór i program

W ChamferMill faza ma 20 jednostek, h = 30, promień czoła 6, a odsunięcie osi 16. Równość 30 + 6 − 20 = 16 jest poprawna. Ilustracja i model pokazują płaskie czoło, program zakłada ostry wierzchołek. Wprowadzić wybór „Ostry / Ścięty”. Przy ścięciu h mierzyć do rzeczywistego czoła. W tym układzie oś jest na zewnątrz części.

Dla stożka 90° i fazy c × 45° odległość osi od ściany wynosi a = h + dₜ/2 − c. Średnice na dolnej krawędzi, w połowie i na górnej krawędzi to kolejno dₜ + 2(h − c), dₜ + 2h − c i dₜ + 2h. Obecny wzór Dₑ opisuje środek fazy. Nazwać tę konwencję w tabeli i sprawdzić ją w zaleceniach dla wybranego narzędzia.

| Przykład przy c = 1 mm, h = 2,5 mm | Odsunięcie | Średnice dół / środek / góra |
|---|---|---|
| dₜ = 0 mm | 1,5 mm | 3 / 4 / 5 mm |
| dₜ = 2 mm | 2,5 mm | 5 / 6 / 7 mm |

W pierwszej wersji dla płyty 60 × 40 mm osie prostych X−1,5 i X61,5 oraz Y−1,5 i Y41,5 są spójne. Ostatnie Y5 ponownie obejmuje 5 mm pierwszego boku. Wyjaśnić zakładkę i sprawdzić ślad wycofania w symulatorze. Dla Dₑ = 4 i Vc = 100 pełne π daje S7958, a przybliżenie 3,14 daje S7962. Posuw po zaokrągleniu F398 w obu przypadkach. Nie przenosić toru ostrego frezu na model ze ściętym czołem bez przeliczenia.

#### Pytania i decyzje

1. Jak oznaczyć kąty? **A. Pokazać oba na przekroju.** B. Zostawić tylko 45°. A wyjaśnia oznaczenie narzędzia.
2. Co ma zmieniać użytkownik? **A. Średnicę czoła, głębokość i wymiar fazy.** B. Sama głębokość. Przy A kontrolować h > c i zasięg ostrza na obu końcach fazy.
3. Co połączyć z GCat? **A. Zestaw przykładowy z ostrym wierzchołkiem po potwierdzeniu bryły.** B. Domyślne ścięte czoło. A odpowiada obecnemu torowi.

[Sandvik Coromant, Solid Round Tools 2020, CoroMill 316, s. 173, kopia katalogu](https://www.prochrom-comp.si/s/u/SPEC.JEKLA/Okrogla_orodja-compressed.pdf#page=173) · [Sandvik, symbole frezowania](https://www.sandvik.coromant.com/en-gb/knowledge/machining-formulas-definitions/milling-formulas-definitions). Zależności geometryczne wyprowadzono dla przekroju z artykułu.

**Zakres kontroli.** Analiza tekstu MDX, odwołań do ilustracji, danych modelu i programu z repozytorium GCat. Obliczenia dotyczą przykładu dydaktycznego. Nie uruchomiono kodu na obrabiarce ani w symulatorze. Odbiór ilustracji, modelu i układu mobilnego na stronie pozostaje otwarty.

[Powrót do planu](#decyzje) · [Rejestr zadań](#rejestr)

---

<a id="raport-04-08"></a>

## Źródło 04.08

GCat-04-08-Wiertlo-krete.md

### GCat · 04.08 · Wiertło kręte

17 grudnia 2026 · [Karta](https://gcat.pl/technologia/narzedzia/wiertlo-krete) · [MDX](https://github.com/mtkittles/GCat/blob/main/content/technologia/narzedzia/wiertlo-krete.mdx) · plik c328f4f0 · kolejność 80 · szkic

#### Najważniejsza korekta

**P1 · „W G-kodzie”.** G82 dodaje postój. Zdanie o płaskim dnie sugeruje, że cykl zmienia geometrię dna. Wstawić przed schematem G73/G83:

> W G81 narzędzie dochodzi posuwem roboczym do zadanej głębokości i wraca. W G82 przed powrotem zatrzymuje się posuw osiowy, a narzędzie nadal się obraca. Kształt dna zależy od ostrza. Zwykłe wiertło ze stożkowym wierzchołkiem pozostawi stożek również w G82.

**P1 · Przed programem.** „Przyjmujemy Z0 na górnej powierzchni płyty i pomiar długości do czubka narzędzia. Spód leży na Z−20. Sprawdź wolne miejsce pod otworem, także pod wierzchołkiem na Z−23, oraz przejazdy nad mocowaniem.” Dopisać „M10×1,5, gwintownik skrawający”. Dla wygniatania nie przenosić Ø8,5. Program kończy się po wierceniu.

#### Jak poprowadzić początkującego

1. Zacząć od pytania „Czy podana głębokość obejmuje stożek?”. Pokazać przekrój, dopiero potem wzór. Budowę pozostawić przed doborem. Wprowadzenie „Typowe dwuostrzowe wiertło kręte ma dwie główne krawędzie skrawające. Wióry wychodzą rowkami, a łysinki prowadzą wiertło w otworze”. Nie uzależniać definicji wszystkich wierteł krętych od dwóch rowków.
2. Przy (2) rozdzielić długość rowków i wysięg. „Dobierz rowki wystarczająco długie do odprowadzania wiórów. Ogranicz wysięg, zachowując odstęp oprawki od części i mocowania”. Przy (7) „Podszlifowanie przy wierzchołku skraca ścin i może zmniejszyć siłę osiową”. Usunąć założenie o takim szlifie każdego wiertła węglikowego.
3. Połączyć dwukrotną poradę o nawiercaniu. „Na płaskiej powierzchni sprawdź, czy producent przewiduje bezpośrednie wejście. Jeżeli potrzebujesz nawiercenia, dobierz jego kąt do wiertła”. Odnośnik do [nawiertaka](https://gcat.pl/technologia/narzedzia/nawiertak). Rozdzielić porównanie materiałów HSS i VHM od budowy lutowanej i składanej. Zamiast „dobrze znosi mało sztywną maszynę” użyć „HSS jest bardziej ciągliwa od węglika. W obu przypadkach zadbaj o sztywne mocowanie”.
4. „Parametry startowe” zmienić na „Dane przykładu”. Wartości 30 m/min, 3–5× i 5–10×, udział rdzenia i szerokość łysinki, 1 MPa i 5D oraz skutki przeszlifowania na 90°/140° zostawić wyłącznie przy opisanym przypadku producenta. Nie potwierdzono kompletu warunków w module MMC. Sam kąt nie określa kształtu całej krawędzi. G83 i chłodzenie rozwiązują różne problemy. Cykl dobrać do odprowadzania wiórów i instrukcji wiertła.

#### Kontrola liczb i programu

Dla idealnego stożka L = D / [2 tan(φ/2)]. Przy Ø8,5 otrzymano 1,547 mm dla 140° i 2,554 mm dla 118°. Zaokrąglenia w tekście poprawne. Pełna średnica przy Z−23 sięga 21,453 mm od góry, więc zapas pełnej średnicy wynosi 1,453 mm. Czubek wystaje 3 mm. Dla dna ślepego odróżnić głębokość wiercenia od użytecznej długości gwintu i zapasu na część skrawającą gwintownika.

- n = 80 000/(π × 8,5) = 2995,86 obr/min. S2997 wynika z π ≈ 3,14. Ujednolicić tabelę, kod i krok 6 na **S2996**. 2996 × 0,15 = 449,4 mm/min. F449 przy zaokrągleniu do jedności albo pozostawić F450 i nazwać przybliżeniem. G94 wymaga mm/min.
- G21, G90, G17, G54, pary T1/H1 i T2/H2, G80 oraz M05 są spójne. Obie operacje w X30 Y20. G81 do Z−1 przy 142° daje teoretyczne Ø5,81. G99 ustala powrót końcowy do R2. Od +2 do −23 jest 25 mm. Dla Q4 oczekiwane końce kroków to −2, −6, −10, −14, −18, −22, −23 mm. Ostatni krok ma **1 mm**. Zmienić opis kroku 7. Sprawdzić wymagania dotyczące M08 dla T1 i pozycji wymiany narzędzi.
- 20/8,5 ≈ 2,35. Przykład ilustruje mechanizm G83, sama grubość nie uzasadnia obowiązkowego wycofywania. W obecnym symulatorze GCat dodać przełącznik G81/G83 przy tej samej geometrii. Zaznaczyć R, Z0 i ostatni krok. Odesłać do F5.2 i F5.4 zamiast powtarzać opis cykli.

#### Co sprawdzono na ekranie

Na rysunku budowy widać 1–7, D, φ i widok czoła. Linie 5 i 7 zbiegają się blisko osi. Dodać powiększenie ścina i wyróżnienie po dotknięciu numeru. Na schemacie cykli Q liczone od R przedstawiono poprawnie. Podpis „dno (Z)” jest niżej niż koniec zielonej strzałki. Dorysować linię przez oba końce toru, objaśnić d jako krótkie cofnięcie i oddzielić kolor ruchu od rodzaju posuwu w legendzie.

Zmieniono 118° na 140°. Opis modelu zaktualizował się, średnica pozostała 10 mm. Dodać przycisk „Ustaw Ø8,5 z programu”, bo obecnie są 6, 10 i 16 mm. Po „Start cyklu” postęp zmieniał się od 23,2 do 452 i wrócił do 0. Nie potwierdzono odwzorowania wszystkich kroków ani zgodności bryły z symulatorem. Na 360 i 390 px sprawdzić powiększenie rysunku, dwa wiersze wzoru i przewijanie kodu bez przesuwania całej strony.

#### Pytania i zatwierdzone decyzje

1. Co pokazać przy G82? A. Sam kod. B. Dwa profile dna. C. Usunąć G82. **B** uczy związku geometrii z narzędziem.
2. Jak uczyć Q? A. Zaznaczyć siedem głębokości w podglądzie. B. Zwiększyć płytę. C. Zostawić ogólny opis. **A** pokazuje skrócenie ostatniego kroku.
3. Jak podać osiągi? A. Stałe mnożniki. B. Ranking. C. Porównanie jakościowe z warunkami katalogowymi. **C** ogranicza przenoszenie danych na inne materiały.

#### Dokumentacja

- [Mitsubishi Materials C009A, PDF s. 32, Web thinning](https://data.mmc-carbide.com/8216/7229/8239/catalog_c009a_technical_data.pdf#page=32) · ścin i opory.
- [Sandvik Coromant, Drilling – Metric, s. 1](https://cdn.sandvik.coromant.com/files/sitecollectiondocuments/services/metal-cutting-e-learning/formulas-and-definitions/formulas-and-deinitions-for-drilling-metric-enu.pdf#page=1) · obroty i posuw.
- [Haas, G82, PDF s. 37](https://haascnc.com/content/dam/haascnc/hfo-microsite/hfo-morris-trident/Morris_Trident_TMT-Mill-Program-Trouble-Shooting.pdf#page=37) oraz [V Series, G83, PDF s. 196](https://haascnc.com/content/dam/haascnc/en/service/manual/operator/english---vf-series-operator%27s-manual---2001.pdf#page=196) · postój i przyrostowy krok. Wyliczenia geometryczne własne.

#### Granice weryfikacji

Porównano katalog GCat (stopka 37c8d6e) z polami order i slug w repozytorium. Obejrzano rysunki w przeglądarce komputerowej. Brak WebGL w sesji ogranicza ocenę bryły i symulacji przestrzennej. Próby na telefonie, na sterowaniu i obrabiarce pozostają niewykonane. Dokumentacja Haas służy do porównania zachowania cykli. Dla FANUC sprawdzić instrukcję konkretnej wersji i konfigurację maszyny. Zatwierdzenia dotyczą rekomendacji redakcyjnych. Bez zmian w serwisie i repozytorium.

[Powrót do planu](#decyzje) · [Rejestr zadań](#rejestr)

---

<a id="raport-04-09"></a>

## Źródło 04.09

GCat-04-09-Wiertlo-z-plytkami.md

### GCat · 04.09 · Wiertło z płytkami

17 grudnia 2026 · [Karta](https://gcat.pl/technologia/narzedzia/wiertlo-z-plytkami) · [MDX](https://github.com/mtkittles/GCat/blob/main/content/technologia/narzedzia/wiertlo-z-plytkami.mdx) · plik 4186be99 · kolejność 90 · szkic

#### Najważniejsza decyzja

**P1 · Podpis programu obiecuje Ø20,4 na głębokości 40 mm.** Kod ustawia położenie osi wiertła i punkt końcowy Z. Do potwierdzenia wymiaru brakuje oznaczenia korpusu, zakresu regulacji, położenia punktu pomiaru długości względem naroża obwodowego i pomiaru otworu. Proponowany podpis:

> Wiercenie na tokarce. W przykładzie przesuwamy oś wiertła Ø20 o 0,2 mm w stronę płytki obwodowej. Przy średnicowym programowaniu osi X odpowiada temu X0.4 względem wycentrowanego narzędzia. Teoretyczna średnica wynosi 20,4 mm. Punkt odniesienia narzędzia dochodzi do Z−40.

#### Kolejność i redakcja

- Po [wiertle krętym](https://gcat.pl/technologia/narzedzia/wiertlo-krete) zachować poziom średni. Najpierw pokazać podział pracy płytek, potem dwa układy ruchu, warunki przesunięcia, obliczenie i wreszcie program. Przenieść ograniczenia WDX przed wzór. Usunąć powtórzenie ustawienia wysokości w „Na co uważać”, zostawić tam kontrolę przed startem.
- Zamiast „stoi” oraz „trafia w średnicę z ciaśniejszą tolerancją” napisać „Na tokarce w tym przykładzie obraca się przedmiot. Wiertło przesuwa się wzdłuż osi Z. Korekta położenia pozwala zmienić średnicę. Wykonaj otwór próbny i zmierz go przed kolejną korektą”. Przesunięcie wartości średniej nie gwarantuje zmniejszenia rozrzutu.
- „W pokazanej konstrukcji dwie płytki skrawają częściowo pokrywające się pasma. Przy osi prędkość skrawania wynosi zero. Największą prędkość osiąga zewnętrzne naroże płytki obwodowej”. Zdanie o osi dotyczy osi obrotu. Nie przypisywać jednej prędkości całej płytce. Posuw podawać na obrót, bez mnożenia przez dwa.
- W „Rodzajach” zmienić śródtytuł na „Długość robocza i sposób mocowania”. 2D–4D to przykłady. Zamiast nakazu zmiany rodzaju wiertła przy dłuższym otworze napisać „Sprawdź dopuszczalną głębokość danego korpusu, dopływ chłodziwa i warunki odprowadzania wiórów”. G83 nie powinien wynikać z analogii do wiertła krętego. Wskazać zalecenia konkretnej rodziny dotyczące przerywania skrawania.

#### Granice stosowania przykładu

**WDX** · W pokazanym przez Sumitomo montażu płytka obwodowa jest równoległa do X, dodatnia korekta powiększa otwór. Ujemna grozi kontaktem oprawki ze ścianką. Położenie 0,15–0,20 mm poniżej osi wynika z konstrukcji. Nie wpisywać tej wartości dodatkowo jako korekcji X. „Płytka pęka” zmienić na „Ustawienie powyżej osi grozi uszkodzeniem płytki”. Przy wyjściu z otworu przelotowego możliwe wyrzucenie krążka materiału. Zachować ostrzeżenie o osłonie tuż przy opisie operacji.

Przy toczeniu i wytaczaniu dopuszczonym dla WDX granica aₚ = min(D/5, 5 mm), dla Ø20 daje 4 mm. To odrębna operacja od wiercenia z mimośrodem. Przenieść do zwijanej sekcji z linkiem do [wytaczaka](https://gcat.pl/technologia/narzedzia/noz-tokarski-wewnetrzny). Dla przykładu wiertła odczytać z tabeli korpusu „Radial Offset (Max)”. Nie udało się potwierdzić konkretnego wiersza Ø20 ani zakresu ISCAR 0,8–3,5 mm ze s. 102. Nie przedstawiać tego zakresu jako nastawy. Na frezarce oddzielić mimośród względem wrzeciona od zwykłego przesunięcia współrzędnych otworu.

#### Rachunek i kontrola programu

| Kontrola | Wynik |
|---|---|
| Promień i średnica | e = (20,4 − 20)/2 = 0,2 mm. Dₒ = D + 2e dla przesunięcia na zewnątrz w kierunku roboczym. X0.4 jest pozycją absolutną przy założonym zerze i trybie średnicowym. |
| Nominalne Ø20 | 150 000/(π × 20) = 2387,32 obr/min. S2389 odpowiada przybliżeniu π = 3,14. |
| Tor zewnętrznego naroża Ø20,4 | Przy S2389 rzeczywista prędkość geometryczna wynosi 153,11 m/min. Dla celu dokładnie 150 m/min na tym torze n ≈ 2341 obr/min. |
| Posuw | G99 F0.08 oznacza tu 0,08 mm/obr. Przy S2389 daje 191,12 mm/min. Od Z2 do Z−40 droga robocza ma 42 mm, czyli około 13,19 s przy stałym posuwie bez przyspieszeń. |

**Gotowa korekta tabeli** · Zachować S2389 do demonstracji, opisać „około 150 m/min przy Ø20, około 153 m/min po przesunięciu”. Nie zmieniać obrotów bez wskazania średnicy odniesienia. Dopisać „G99 na tej tokarce w systemie A oznacza posuw na obrót. Na frezarce w poprzednim przykładzie oznaczał powrót do R”.

G18, G21, G40, G80 i G97 są spójne z przykładem. Wyjaśnić G54 z Z0 na czole i X0 na osi, T0505 z korekcją 05 oraz zależność M03 od montażu. Przed indeksacją głowicy i szybkim dojazdem X0.4 Z2. brakuje danych o pozycji początkowej, uchwycie i szczękach. Zweryfikować osobno przejazd X100. Z100. i wycofanie w Z przy zachowanym X. M08 nie potwierdza przepływu przez narzędzie. Połączyć z T6.2 i T2.2. G96 przy osi grozi wzrostem zadanych obrotów, limit zależy od nastaw i programu.

#### Rysunek, model i próba w GCat

Na rysunku pasma 1 i 2 mają słaby kontrast z ciemnym tłem. Przerywana ramka oznacza zakładkę, ale brakuje zwrotu X i wymiaru e. Zachować oryginalny widok nominalny, dodać przełącznik „Po przesunięciu” z dwiema osiami i wymiarem 2e. Na telefonie umieścić pasma pod czołem, sprawdzić przy 360 i 390 px czy podpis „zakładka” nie zasłania ramki.

Zmiana 3D na 2D w selektorze **długości** przy Ø20 zaktualizowała opis modelu. Zapisywać 3 × D i 2 × D, aby odróżnić od trybu graficznego. W osadzonym symulatorze GCat uruchomiono ZX, wskaźnik postępu przekroczył 42. To potwierdza odtwarzanie. Nie zmierzono średnicy usuniętego materiału. Test odbiorczy w obecnym symulatorze powinien porównać X0 i X0.4 przy tym samym T0505, zmierzyć różnicę promieni 0,2 i sprawdzić, czy model rozpoznaje wiertło mimośrodowe. Jeżeli pokazuje tylko tor, podpisać „Tor punktu odniesienia”.

#### Pytania i zatwierdzone decyzje

1. Jak przedstawić X? A. Sama tabela. B. Dwie osie i przełącznik. C. Nowy kalkulator. **B** tłumaczy współczynnik dwa bez dodatkowego ekranu.
2. Co z parametrami WDX? A. Osobny przykład producenta. B. Wspólne dla wszystkich. C. Usunąć. **A** zachowuje praktyczne ograniczenia.
3. Jak pokazać wynik? A. Gwarantowany wymiar. B. Sam kod. C. Wynik geometryczny i kontrola pomiarem. **C** rozdziela ustawienie od odbioru detalu.

#### Dokumentacja

- [Sumitomo IN472, PDF s. 16, rys. 1–2](https://www.sumitool.com/en/downloads/assets/mt-catalog/IN472.pdf#page=16) i [wytyczne tokarskie, s. 16](https://www.sumitool.com/th/downloads/assets/mt-catalog/IN472.pdf#page=16) · kierunek, wysokość, krążek, ograniczenia. [Tabela 3 × D, s. 10](https://www.sumitool.com/en/downloads/assets/mt-catalog/IN472.pdf#page=10) · pole maksymalnej regulacji.
- [Sandvik, Drilling – Metric, s. 1](https://cdn.sandvik.coromant.com/files/sitecollectiondocuments/services/metal-cutting-e-learning/formulas-and-definitions/formulas-and-deinitions-for-drilling-metric-enu.pdf#page=1) · wzory. [Haas Lathe, PDF s. 165](https://haascnc.com/content/dam/haascnc/en/service/manual/operator/english---lathe-operator%27s-manual---2000.pdf#page=165) · G97/G99.

#### Granice weryfikacji

Porównano katalog GCat (stopka 37c8d6e) z polami order i slug w repozytorium. Obejrzano rysunki w przeglądarce komputerowej. Brak WebGL w sesji ogranicza ocenę bryły i symulacji przestrzennej. Próby na telefonie, na sterowaniu i obrabiarce pozostają niewykonane. Dokumentacja Haas służy do porównania zachowania cykli. Dla FANUC sprawdzić instrukcję konkretnej wersji i konfigurację maszyny. Zatwierdzenia dotyczą rekomendacji redakcyjnych. Bez zmian w serwisie i repozytorium.

[Powrót do planu](#decyzje) · [Rejestr zadań](#rejestr)

---

<a id="raport-04-10"></a>

## Źródło 04.10

GCat-04-10-Nawiertak.md

### GCat · 04.10 · Nawiertak

17 grudnia 2026 · [Karta](https://gcat.pl/technologia/narzedzia/nawiertak) · [MDX](https://github.com/mtkittles/GCat/blob/main/content/technologia/narzedzia/nawiertak.mdx) · plik 137d530b · kolejność 100 · szkic

#### Najważniejsza poprawka do tekstu i rysunku

**P1 · „Kąt nawiertaka”.** Wspólny podpis φn ≥ φw obiecuje pierwszy kontakt czubkiem również przy równych kątach. Dwa idealne współosiowe stożki o tym samym kącie mogą zetknąć się na całej wspólnej tworzącej. Rzeczywisty styk zależy m.in. od ścina, szlifu i bicia. Przy mniejszym kącie nie zawsze pierwsze dotykają zewnętrzne naroża wiertła. Jeśli wgłębienie jest węższe od wiertła, styk może nastąpić na głównych krawędziach przy brzegu wgłębienia.

> Sprawdź, czy producent wiertła zaleca nawiercanie. Jeżeli tak, wybierz nawiertak o nieco większym kącie wierzchołkowym niż wiertło. Dla 118° typowym wyborem jest 120°, a dla 140° można użyć 142°. Wtedy wiertło rozpoczyna skrawanie blisko osi. Równy kąt bywa dopuszczalny. Przy mniejszym kącie pierwszy kontakt może wypaść z dala od osi.

**P1 · Program.** Zastąpić „postojem P w dnie, który wyrównuje dno i fazkę” zdaniem „W G82 po osiągnięciu Z zatrzymuje się posuw na czas P. Wrzeciono nadal się obraca. Kształt powierzchni wynika z geometrii ostrza”. Usunąć obietnicę poprawy wykończenia. G81 wystarcza do pokazania wejścia bez postoju.

#### Dwie operacje, jedna karta

Zastąpić dwa powtarzające się akapity jednym wprowadzeniem. „Chcesz wyznaczyć położenie otworu? Wybierz nawiertak NC, jeśli wymaga tego technologia wiercenia. Chcesz podeprzeć wałek kłem? Wykonaj nakiełek nawiertakiem do nakiełków”. Rozdzielić oba zastosowania już w opisie katalogowym. Dopisek DIN 333 przypisać tylko do drugiego.

- **Frezarka.** Najpierw pokazać dobór kąta i średnicę nawiercenia, potem G81/G82 i przejście do [wiertła krętego](https://gcat.pl/technologia/narzedzia/wiertlo-krete). Nie powielać całego programu T2. Kolejność katalogu zachować, w ścieżce prowadzić od decyzji o nawiercaniu do wiercenia.
- **Tokarka.** „Część wiertłowa wykonuje otwór zapewniający miejsce na wierzchołek kła. W pokazanej formie A kieł opiera się na powierzchni stożkowej 60°”. Objaśnić, że nakiełek jest cechą przedmiotu, a nawiertak narzędziem. Oznaczyć rysunek jako schemat. Nie przenosić wzoru dla ostrego stożka NC na narzędzie z pilotem. Dodać link do [mocowania](https://gcat.pl/technologia/mocowanie) i przyszłego przykładu podparcia wałka.
- **Język.** „Głębokość nie policzona ze wzoru” → „Błędnie dobrana głębokość”. „Robi wgłębienie i fazkę” → „Wykonuje wgłębienie. Odpowiednim narzędziem można też wykonać fazę”. „Stoi w dnie” → „Posuw zatrzymuje się na 0,2 s”. „Za długi nawiertak” → „Zbyt duży wysięg zmniejsza sztywność mocowania”. Zastąpić potoczne „czubek” nazwą „wierzchołek” w legendzie.

#### Sprawdzenie wzoru i obu przykładów

Dla ostrego stożka z jest dodatnią odległością od powierzchni do teoretycznego wierzchołka. Przy Z0 na górze i G90 współrzędna Z = −z. W przekroju d/2 = z tan(φn/2). Obie postacie wzoru są prawidłowe. Gdy mierzy się narzędzie do płaskiego czoła o średnicy d₀, dla idealnego stożka ściętego d = d₀ + 2z tan(φn/2). Sprawdzić profil rzeczywisty i sposób wyznaczenia H1.

| Operacja | Kontrola | Interpretacja |
|---|---|---|
| 142°, z = 1 mm | d = 2 tan 71° mm ≈ 5,808 mm | Wiercenie Ø8,5 usunie całe wgłębienie. Ten przykład nie zostawia fazy. |
| 90°, faza 0,5 × 45° na Ø8,5 | d = 8,5 + 2 × 0,5 = 9,5 mm. z = 4,75 mm | Wierzchołek teoretyczny schodzi 4,75 mm poniżej powierzchni. Szerokość promieniowa fazy wynosi 0,5 mm. |

Drugi przykład opisać jako **fazowanie po wywierceniu**. Inaczej uczeń może użyć 90° przed 140° wbrew regule doboru. Sprawdzić użyteczny zakres ostrza do Ø9,5 i miejsce w otworze. Połączyć z [frezem do fazowania](https://gcat.pl/technologia/narzedzia/frez-fazowy). Przy Ø10 pozostaje teoretycznie tylko 0,25 mm promieniowo do obwodu.

#### Program i próba w obecnym symulatorze

Przyjąć G54 w narożu płyty 80 × 40 × 20, Z0 na górze. G21, G90, G94 i G17 są spójne. T1 i H1 odpowiadają sobie. G82 wykonuje pierwsze nawiercenie w (20, 20), następnie X40. i X60. zachowują Y20. Rozstaw wynosi 20 mm. G99 sprowadza punkt powrotu do R2 zamiast początkowego Z10. Przed przejazdami XY potwierdzić prześwit nad mocowaniem. G80 anuluje cykl przed Z50. Sprawdzić potrzebę chłodzenia dla danego narzędzia.

- Z R2 do Z−1 jest 3 mm. Przy F150 czas posuwu na otwór wynosi 1,2 s. Jeśli P200 oznacza 200 ms, trzy postoje dają razem 0,6 s, a trzy posuwy z postojami 4,2 s bez dojazdów, powrotów i przyspieszeń. Nie utożsamiać tego z czasem całego programu. Jednostkę P potwierdzić oddzielnie w interpreterze GCat i dokumentacji docelowego sterowania.
- Przy S2000 posuw wynosi 150/2000 = 0,075 mm/obr. Prędkość na Ø10 to 62,83 m/min, na rzeczywiście osiągniętym Ø5,808 około 36,50 m/min. Dopisać, jaką średnicę przyjmuje katalog. W 04.08 to samo T1 ma F200, czyli 0,10 mm/obr. Dla spójności lekcji ujednolicić dane demonstracyjne albo nazwać różne założenia.
- W przeglądarce uruchomiono przykład. Wskaźnik wzrósł z 0 do 136,3. Nie jest to pomiar czasu postoju. Do odbioru porównać w GCat G81 bez P i G82 z P200, zarejestrować trzy postoje i poziom przejazdów. Skrót do F5.4 dodać obok F5.1 i F5.2.

#### Rysunek i obsługa

W górnym lewym polu pomiędzy pomarańczowym wierzchołkiem a zielonym znacznikiem pozostaje widoczna szczelina mimo podpisu „styk czubkiem”. Dosunąć profil do znacznika albo podpisać „przed kontaktem”. Po prawej czerwone kółka odpowiadają konkretnemu przypadkowi styku narożami. W dolnym przekroju kontury kła i otworu nachodzą na siebie. Rozróżnić materiał kreskowaniem, zaznaczyć styk pobocznic i luz przy wierzchołku. Nie oznaczać stanu wyłącznie kolorem.

Domyślnie zaznaczone „do nakiełków”. Przełączenie na NC ustawiło 90°, wybór 142° poprawnie zmienił opis. Przy programie dodać „Pokaż NC 142°”. Na 360 i 390 px zamiast czterech miniatur w jednym polu pokazać przełącznik „Wiercenie / Podparcie wałka”, zachować powiększenie, sprawdzić indeksy φn i φw oraz czy wzór nie wymusza przewijania całej strony.

#### Pytania i zatwierdzone decyzje

1. Jak porównać kąty? A. Dwa stany. B. Trzy stany >, =, <. C. Sama tabela. **B** wyjaśnia graniczny przypadek.
2. Gdzie umieścić fazowanie? A. Przed wierceniem w przykładzie 142°. B. Pominąć. C. Po wierceniu jako osobny przykład 90°. **C** rozdziela cele.
3. Jak pokazać DIN 333? A. Etykieta przy nakiełkach. B. Norma całej karty. C. Nowy dział. **A** zachowuje zakres normy bez rozbudowy katalogu.

#### Dokumentacja

- [Gühring, Technical Section, PDF s. 13](https://guehring.com/wp-content/downloads/EN/Catalogues-Special-Programmes/GUE_technical-section_EN.pdf#page=13) · pary kątów. [Harvey Performance, Choosing a Spot Drill, HTML bez paginacji](https://www.harveyperformance.com/in-the-loupe/category/troubleshooting-tips/) · dopuszczalność równego kąta. Analiza styku wynika z geometrii.
- [DIN 333:1986-04, karta normy](https://www.dinmedia.de/en/standard/din-333/1284124) · potwierdzono zakres 60°, R, A, B. Pełnego tekstu i wymiarów form nie weryfikowano.
- [Haas, G82, PDF s. 37](https://haascnc.com/content/dam/haascnc/hfo-microsite/hfo-morris-trident/Morris_Trident_TMT-Mill-Program-Trouble-Shooting.pdf#page=37) · różnica wobec G81. [Haas, PDF s. 366](https://www.haascnc.com/content/dam/haascnc/en/service/manual/operator/english---mill-ngc---operator%27s-manual---2025.pdf#page=366) · przykład znaczenia kropki w P dla G04, bez przesądzania jednostki G82 w GCat.

#### Granice weryfikacji

Porównano katalog GCat (stopka 37c8d6e) z polami order i slug w repozytorium. Obejrzano rysunki w przeglądarce komputerowej. Brak WebGL w sesji ogranicza ocenę bryły i symulacji przestrzennej. Próby na telefonie, na sterowaniu i obrabiarce pozostają niewykonane. Dokumentacja Haas służy do porównania zachowania cykli. Dla FANUC sprawdzić instrukcję konkretnej wersji i konfigurację maszyny. Zatwierdzenia dotyczą rekomendacji redakcyjnych. Bez zmian w serwisie i repozytorium.

[Powrót do planu](#decyzje) · [Rejestr zadań](#rejestr)

---

<a id="raport-04-11"></a>

## Źródło 04.11

GCat-04-11-Gwintownik.md

### GCat · 04.11 · Gwintownik

18 grudnia 2026 · [Karta](https://gcat.pl/technologia/narzedzia/gwintownik) · [MDX](https://github.com/mtkittles/GCat/blob/main/content/technologia/narzedzia/gwintownik.mdx) · 8f2e64ad · order 110 · szkic

#### P1 · Którą głębokość programuję?

Przed blokiem G84 widać otwór nieprzelotowy, Z−19,5 i gwint długości 15 mm. Kod poniżej dotyczy otworu przelotowego w płycie 20 mm i Z−27,5. Oba rachunki są sensowne oddzielnie. Przepisanie pierwszej wartości do drugiego przykładu z nakrojem 5P dałoby teoretycznie tylko 12 mm pełnego zarysu od powierzchni. Najpierw pokazać przekrój zgodny z kodem, drugi zachować pod przełącznikiem „Otwór nieprzelotowy”.

> Z0 leży na górnej powierzchni płyty. W tym przykładzie pierwszy pełny ząb znajduje się 7,5 mm za końcem gwintownika. Aby doszedł do dolnej powierzchni płyty, koniec narzędzia musi zejść do Z−27,5. Sprawdź wolne miejsce pod płytą, również na wióry. Rzeczywistą odległość do pełnego zarysu odczytaj z rysunku narzędzia.

To granica geometryczna. Wzór Zk = −(Lg + nz·P) zakłada brak dodatkowego odcinka czołowego, początek wymiaru przy Z0 i określony punkt pomiaru długości narzędzia. Dla fazy wejściowej odróżnić długość użyteczną od głębokości końca pełnego gwintu. Nie dodawać uniwersalnego zapasu.

##### Kontrola drugiego rysunku

Wymiar 22 kończy się na początku stożka. Podpisać „22 mm do końca części walcowej”. Dla Ø8,5 i 118° teoretyczna wysokość stożka to 4,25/tan 59° ≈ 2,55 mm. Wierzchołek wiertła dochodzi więc do Z−24,55. Gdyby zaprogramować Z−22 do wierzchołka, pełna średnica kończyłaby się na głębokości ok. 19,45 mm. Nie byłoby zakładanych 2,5 mm luzu pod końcem gwintownika. Nie przesądza to o kolizji bez profilu obu narzędzi. Poprawić podpis na „Zk = −(15 + 4,5) mm = −19,5 mm”. Zaznaczyć osobno przestrzeń na wióry i stożek wiertła.

#### Kolejność i gotowa redakcja

Zostawić poziom średni. Po [wierceniu](https://gcat.pl/technologia/narzedzia/wiertlo-krete) pokazać przekrój, drogę wióra, nakrój, dobór otworu, synchronizację, dopiero potem G84. Dwa podobne akapity otwierające zastąpić jednym.

> Gwintownikiem wykonasz gwint wewnętrzny w przygotowanym otworze. Najpierw sprawdź, czy wióry mogą wyjść po drugiej stronie części. W pokazanym gwincie jednochodowym M10 × 1,5 na jeden obrót narzędzie przesuwa się o 1,5 mm.

Dla gwintu wielochodowego przesunięcie na obrót to liczba zaczepów razy podziałka osiowa. „Przy samym dnie” zmienić na „blisko dna, z uwzględnieniem luzu czołowego” i odesłać do [frezowania gwintu](https://gcat.pl/technologia/narzedzia/frez-do-gwintow).

- „Ostrze śrubowe” doprecyzować jako „skośne ostrze na nakroju (spiral point), wióry kierowane przed narzędzie”. Obok „rowki śrubowe (spiral flute), wióry kierowane ku chwytowi” dla pokazanej geometrii. Limity 1,5D i 3D opisać jako przykłady serii. 3D potwierdzone dla T32-PHB. Nie potwierdzono uniwersalnego 1,5D ani wszystkich granic B/C/E w pełnym DIN 2197.
- „Wygniatający” → „wygniatak (gwintownik wygniatający)”. Wymaga materiału podatnego na odkształcenie plastyczne, właściwego smarowania i średnicy z tolerancją według katalogu. Usunąć ogólną obietnicę mniejszego ryzyka pęknięcia. Rowek smarowy może występować.
- „W otworze nieprzelotowym otwór musi być głębszy” → „W otworze nieprzelotowym pozostaw miejsce na nakrój i wióry”. „W dnie” → „po osiągnięciu Z”. Zamiast „nazwę kodu” użyć „numer i sposób użycia funkcji M”. Rozróżnić kompensację osiową od promieniowej. Oprawka nie zastępuje dobrania posuwu.

#### Liczby i symulator GCat

| Kontrola | Wynik |
|---|---|
| Otwór pod skrawanie, metryczny zwykły | 10 − 1,5 = 8,5 mm orientacyjnie. Potwierdzić dla tolerancji i materiału. |
| G94 przy S400 | 400 × 1,5 = 600 mm/min. Na Ø10 prędkość wynosi 12,57 m/min. |
| G95, jeżeli obsługiwane w cyklu | F1.5 mm/obr. Przypisać tryb bezpośrednio do każdego wiersza wzoru. |
| R5 do Z−27,5 | 32,5 mm, czyli 3,25 s w dół przy stałym posuwie. Powrót z tą samą prędkością dałby łącznie 6,5 s bez nawrotu i rozpędzania. |

04.08 i 04.11 mają zgodne 60 × 40 × 20, X30 Y20 i Ø8,5. W 04.08 wiertło 140° dochodzi do Z−23, co daje ok. 21,45 mm pełnej średnicy. Oddzielny kod 04.11 nie tworzy otworu. W [symulatorze](https://gcat.pl/symulator) połączyć operacje przed M30, po M09/M05 ponownie przewidzieć właściwe smarowanie. Sprawdzić G54, H3, mocowanie, prześwit pod detalem i długość roboczą. G17/G90/G21/G94, T3/H3, M03 dla prawego gwintu, G99 do R5, G80 i odjazd Z50 są logicznie spójne. Ustalić osobno wymóg M29 i kolejność S dla maszyny. Brak M29 sam w sobie nie dowodzi błędu.

**Próba rzeczywista w odtwarzaczu.** Po starcie odczytano T03, X30 Y20 Z−20,33 F600 S400, później Z40,88. Potwierdza ruch i wycofanie. Do próby krokowej pozostają dokładny punkt nawrotu, zmiana kierunku wrzeciona, R5 i stan otworu. Nie wnioskować o synchronizacji z samego odczytu S.

#### Rysunek i telefon

Na schemacie czterech narzędzi strzałki dobrze różnicują wióry. Odnośnik 1 wskazuje strefę tuż pod kwadratem. Opisać oddzielnie chwyt i kwadrat napędowy. Model oferuje rowki proste i śrubowe, podpis wskazuje C na 3 zwojach, program zakłada B na 5. Dodać „Model C · przykład B” i wyróżnienie nakroju po dotknięciu. Na 360/390 px pokazać po dwa narzędzia, przy tabeli utrzymać widoczną nazwę rodzaju, sprawdzić powiększenie i czytelność wymiaru 4,5.

#### Pytania i decyzje zatwierdzone

1. Który przekrój otwiera G84? A. Ślepy. B. Przelotowy. C. Oba naraz. **B** odpowiada kodowi.
2. Jak uczyć posuwu? A. Przełącznik G94/G95 z jednostkami. B. Jedna liczba. C. Osobna lekcja bez przykładu. **A** pokazuje tę samą drogę na obrót.
3. Co z wygniataniem? A. Osobny dział teraz. B. Usunąć. C. Krótka uwaga w tabeli. **C** chroni przed pomyleniem otworów i zachowuje priorytet frezowania i toczenia.

#### Źródła

[Haas, Tapping Formulas, s. 1](https://www.haascnc.com/content/dam/haascnc/videos/bonus-content/ep25-tap-programming/Tapping_Formulas_Sheet.pdf#page=1) i [Mill Programming Workbook, PDF s. 88](https://www.haascnc.com/content/dam/haascnc/en/service/reference/programming-workbooks/mill---programming-workbook.pdf#page=88) — zależność prędkości i posuwu. [Seco T32-PHB](https://www.secotools.com/article/m_9714) i [Sandvik, Tapping](https://www.sandvik.coromant.com/en-gb/knowledge/threading/tapping) — konkretna forma B oraz podział metod, HTML bez paginacji. Dokumentacja Haas nie potwierdza konfiguracji FANUC.

#### Zakres odbioru

Sprawdzono stronę w przeglądarce komputerowej, rysunki, odczyty odtwarzacza oraz treść na main. Kolejność 100–140 i adresy odpowiadają katalogowi 18 kart. Przeglądarka zgłosiła brak WebGL. Kontrola bryły, kolizji, działania na telefonie i zgodności z konkretną obrabiarką pozostaje otwarta. Obliczenia własne. Decyzje redakcyjne zatwierdzone w ramach audytu. Bez zmian w repozytorium i serwisie.

[Powrót do planu](#decyzje) · [Rejestr zadań](#rejestr)

---

<a id="raport-04-12"></a>

## Źródło 04.12

GCat-04-12-Frez-do-gwintow.md

### GCat · 04.12 · Frez do gwintów

18 grudnia 2026 · [Karta](https://gcat.pl/technologia/narzedzia/frez-do-gwintow) · [MDX](https://github.com/mtkittles/GCat/blob/main/content/technologia/narzedzia/frez-do-gwintow.mdx) · 33a5bc99 · order 120 · szkic

#### P1 · Pierwszy kontakt następuje na prostej

W przykładzie M16 × 2 otwór ma Ø14, a obwiednia ostrzy Ø12. Luz promieniowy przy ruchu w osi wynosi (14 − 12)/2 = 1 mm. Po ruchu z (30,30) do (31,29) oś jest odsunięta o √2 ≈ 1,414 mm. Obwiednia wchodzi więc w materiał na ok. 0,414 mm już **przed** G03. Pierwsza styczność w rzucie XY wypada w (30,7071, 29,2929). Analogicznie po łuku wyjścia w (31,31) frez jeszcze nie wyszedł z materiału. Końcowy odcinek przy stałym Z może zostawić ślad. To kontrola obwiedni, a nie pomiar uszkodzenia zwoju.

> W pokazanym programie frez zbliża się do ścianki po prostej. Przy tych średnicach zaczyna skrawać jeszcze na tym odcinku. Łuk łączy się stycznie z okręgiem roboczym. Po wyjściu z łuku frez kończy odsuwanie się od ścianki po prostej.

Wstrzymać określenie „gotowy program”. W opisie karty wpisać „Prześledź tor osi freza, sprawdź kierunek gwintu i oblicz posuw środka narzędzia”. Schemat ISCAR poprawnie przeliczono z G91 na G90, lecz sam schemat nie gwarantuje luzu przy dowolnej parze średnic.

##### Wariant do sprawdzenia w obecnym symulatorze

Zachować pierwotny tor jako ćwiczenie „Gdzie zaczyna się skrawanie?”. W drugiej wersji porównać wejście półokręgiem od osi do punktu (32,30), ze środkiem (31,30), i symetryczne wyjście do osi. Przy R1 długość półokręgu to π, czyli 1/4 obwodu toru R2. Dla zachowania nachylenia linii toru osi przyjąć ΔZ = 0,5 mm na półokrąg. Przy zachowaniu obecnych granic pełnego obiegu oznacza to start Z−15,25 i powrót do osi Z−12,25. Zastosować I/J względem początku każdego łuku. Jest to **wariant geometryczny do próby**, wymagający weryfikacji profilu wejścia, głębokości, narzędzia i warunków skrawania u producenta. Nie przekazywać na obrabiarkę jako sprawdzonego programu.

#### Kontrola liczb i programu

Przyjąć G54 w narożu, Z0 na górze płyty 60 × 60 × 30. G17, G21, G90, G94, G40, T1/H1, G99 G81 do Z−20 i R2, G80 oraz T2/H2 są spójne. Wiercenie S1500 F150 daje 0,1 mm/obr i ok. 65,97 m/min. Przy kącie 118° pełna średnica sięgałaby 20 − 7/tan 59° ≈ 15,79 mm, przy 140° ok. 17,45 mm. Kąta nie podano. Dodać wymiar części walcowej i sprawdzić naroże, szyjkę oraz wióry przed zejściem F500. Nie wywodzić długości pełnego gwintu 15 mm z samego Z−15. Liczą się położenie pierwszego pełnego zarysu względem H2, długość czynna i ruch w Z w czasie wejścia.

| Odcinek G03 | Środek XY i promień | Koniec XYZ [mm] | Przyrost Z |
|---|---|---|---|
| 90° wejście | (31,30), R1 | (32,30,−14,75) | +0,25 |
| 360° praca | (30,30), R2 | (32,30,−12,75) | +2 |
| 90° wyjście | (31,30), R1 | (31,31,−12,5) | +0,25 |

Oba łuki R1 mają styczną wspólną z R2. Połączenia prostych z R1 zmieniają kierunek o 45°. I−2 J0 określa przesunięcie środka. Dla docelowego sterowania sprawdzić zapis pełnego koła z powtórzonym X/Y oraz wariant bez X/Y. Zachować odjazd w osi po powrocie do środka. M08/M09 i M05 obejmują obie operacje.

- A = (16 − 12)/2 = 2 mm. n = 100000/(π × 12) ≈ 2652,58 obr/min, po zaokrągleniu **2653**. S2654 odpowiada ok. 100,05 m/min, więc można też pozostawić je jako wartość przyjętą. Dla S2654 posuw odniesienia = 0,05 × 4 × 2654 = 530,8 mm/min. Po przeliczeniu w XY 530,8 × 4/16 = 132,7, czyli F133. Odstęp obwodowy ostrzy i liczba rzędów osiowych to różne dane.
- Model ma według podpisu trzy ostrza, tabela cztery. Przy trzech i S2654 otrzymujemy 398,1 oraz 99,525 mm/min, czyli ok. F100. Podać liczbę ostrzy w komentarzu T2 i powiązać model z tabelą. Wartość 2D = 24 mm w opisie części roboczej zapisać „2 × D”.
- Stosunek 12/16 = 75% przekracza wskazówkę Sandvik 70% dla ograniczenia odchyłki zarysu. To powód do sprawdzenia freza, nie dowód braku zgodności. Granica według tej wskazówki wynosi 11,2 mm. Sama zmiana na Ø10 nadal dałaby odsunięcie 3/√2 > 2 mm na końcu prostej. Oba kryteria sprawdzać niezależnie.
- Zamiast automatycznej reguły o G41 wpisać „Ustal, czy programujesz kontur, czy tor osi. Sprawdź sposób przeliczania posuwu przez CAM i sterowanie. Nie koryguj go dwa razy”. ISCAR dopuszcza korekcję zużycia przy torze osi. Rozróżnić ją od pełnej korekcji promienia.

#### Redakcja i nauka

> Przy frezowaniu gwintu wewnętrznego oś freza obiega oś otworu. W czasie jednego pełnego obiegu przesuwa się wzdłuż Z o 2 mm dla gwintu jednokrotnego M16 × 2. Wrzeciono wykonuje w tym czasie wiele obrotów.

Po [gwintowniku](https://gcat.pl/technologia/narzedzia/gwintownik) krótko porównać obrót wrzeciona z obiegiem osi. Przenieść F3.4 i F6.3 przed przykład. Zachować poziom zaawansowany. Połączyć powtórzenia z „Budowy” i „Rodzajów”. „Jeden ząb” → „jeden rząd zarysu wzdłuż osi, możliwy na kilku ostrzach”. „Jednym frezem” → „Jeżeli producent dopuszcza oba zastosowania i dany profil, tym samym frezem można wykonywać różne średnice”. Ograniczyć obietnicę pracy przy dnie o luz czołowy. Wielozarysowy obejmie długość tylko w zakresie roboczym. Dla M03 i pokazanej geometrii, patrząc od +Z, wewnętrzny prawy współbieżnie G03 w górę, lewy G03 w dół. Nie przenosić tabeli na czop. Dodać bezpośrednio [G03](https://gcat.pl/kody/g03) obok G02 i zachować [posuw](https://gcat.pl/technologia/obliczenia/posuw).

#### Rysunek i test

Na lewym rzucie wymiar Do obejmuje wewnętrzny biały okrąg, a drugi większy okrąg pozostaje bez objaśnienia. Jeżeli oznacza Ø14, nie może jednocześnie oznaczać Do. Rozdzielić Ø14 przed obróbką i Ø16 zewnętrzną gwintu. Wymiar A pokazać od krzyża do osi freza. Po prawej P mierzyć między odpowiadającymi sobie punktami. Wprowadzić jeden suwak położenia z cienką linią toru, obwiednią i napisem „kontakt”. Na 360/390 px pokazywać osobno „Z góry” i „Przekrój”, zachować liczbowe XYZ pod rysunkiem.

Zmieniono w modelu Ø8/P1,5 na Ø12/P2. Etykieta zaktualizowała się. Po starcie odczyt pozostawał na T01 w sprawdzanych chwilach. Po wyborze bloku pełnego G03 i użyciu „Następny ruch” T02 przeszedł z X32 Y30 Z−14,75 do X32 Y30 Z−12,75 przy F133 S2654. Potwierdzono końce, nie przebieg pomiędzy nimi. W [GCat](https://gcat.pl/symulator) skontrolować kolejne ćwiartki (30,32), (28,30), (30,28) przy Z−14,25, −13,75 i −13,25 oraz pierwszy kontakt w obu wersjach.

#### Pytania i decyzje zatwierdzone

1. Jak użyć przykładu? A. Bez zmian. B. Ćwiczenie wykrywania kontaktu. C. Usunąć. **B** uczy sprawdzania toru.
2. Ile ostrzy pokazać? A. Cztery zgodnie z F133. B. Trzy bez zmiany F. C. Ukryć liczbę. **A** zachowuje rachunek.
3. Co dodać najpierw? A. Nowy symulator. B. Cykl tokarski. C. Przekrój i suwak przy G03. **C** wyjaśnia problem w istniejącej lekcji frezowania.

#### Źródła

[ISCAR, CNC Program for Internal Threading, PDF s. 1](https://www.iscar.com/eCatalog/Ecat/datafileENM/INFO/THREAD%20MILLING.pdf#page=1) — A/2 i P/8, przykład M48. [Sandvik, Threading Application Guide, PDF s. 38–39](https://cdn.sandvik.coromant.com/files/sitecollectiondocuments/downloads/global/technical%20guides/en-gb/c-2920-031.pdf#page=38) — dobór średnicy i posuw. [Haas, instrukcja frezarki PL, PDF s. 165](https://www.haascnc.com/content/dam/haascnc/additional-languages/pl_pl/service/manual/operator/Polish%20-%20Mill%20-%20Next%20Generation%20Control%20Operator%27s%20Manual%20-%202019.pdf#page=165) — geometria G02/G03. Nie potwierdzono konkretnego freza katalogowego do podanego zarysu.

#### Zakres odbioru

Sprawdzono stronę w przeglądarce komputerowej, rysunki, odczyty odtwarzacza oraz treść na main. Kolejność 100–140 i adresy odpowiadają katalogowi 18 kart. Przeglądarka zgłosiła brak WebGL. Kontrola bryły, kolizji, działania na telefonie i zgodności z konkretną obrabiarką pozostaje otwarta. Obliczenia własne. Decyzje redakcyjne zatwierdzone w ramach audytu. Bez zmian w repozytorium i serwisie.

[Powrót do planu](#decyzje) · [Rejestr zadań](#rejestr)

---

<a id="raport-04-13"></a>

## Źródło 04.13

GCat-04-13-Rozwiertak.md

### GCat · 04.13 · Rozwiertak

18 grudnia 2026 · [Karta](https://gcat.pl/technologia/narzedzia/rozwiertak) · [MDX](https://github.com/mtkittles/GCat/blob/main/content/technologia/narzedzia/rozwiertak.mdx) · 0482b5f1 · order 130 · szkic

#### P1 · Najpierw wymaganie z rysunku

> Rozwiertak usuwa niewielką warstwę materiału ze ścianki przygotowanego otworu. W tym ćwiczeniu chcesz uzyskać Ø10 H7, czyli średnicę od 10,000 do 10,015 mm. Przed obróbką sprawdź średnicę i położenie otworu. Po rozwiercaniu zmierz otwór. Oznaczenie H7 na narzędziu nie gwarantuje wyniku.

Zastąpić tym tekstem dwa podobne akapity. H określa tutaj dolną odchyłkę równą zero, 7 klasę dokładności. Dokładnie 10 mm należy do przedziału powyżej 6 do 10 mm włącznie. 15 µm to szerokość tolerancji, nie ±15 µm. Chropowatość, położenie osi i walcowość oceniać oddzielnie według rysunku. Zmienić „rozwierca go na ⌀10 H7” na „rozwierca otwór, aby uzyskać Ø10 H7”.

##### Ćwiczenie kontroli

Po oczyszczeniu otworu i ustabilizowaniu temperatury ustawić średnicówkę porównawczą na odpowiednim wzorcu, sprawdzić znak odchyłki. Zmierzyć w kilku przekrojach poza fazami, w dwóch prostopadłych kierunkach. Zapisać wyniki, uwzględnić niepewność i przyjętą zasadę decyzji. Odczyty 10,006 i 10,012 mm leżą w granicach liczbowych, 10,018 przekracza górną o 3 µm. Nie uśredniać wyników w celu zaliczenia otworu. To ćwiczenie z odczytu granic, nie pełne sprawdzenie geometrii. Dodać opcjonalnie sprawdzian tłoczkowy przechodni i nieprzechodni dobrany do wymagania.

#### P1 · Dwa warunki przejścia przez płytę

Założenia G54, Z0 na górze płyty 60 × 40 × 20, oś X30 Y20, H1 do wierzchołka wiertła, H2 do czoła rozwiertaka.

1. G81 do Z−23 daje 3 mm wyjścia wierzchołka. Dla Ø9,8 i idealnego stożka 118° jego wysokość wynosi 4,9/tan 59° ≈ 2,944 mm. Pełna średnica wychodzi tylko ok. **0,056 mm** pod płytę. Przy 140° byłoby ok. 1,217 mm zapasu. Kąta ani rzeczywistej grubości nie podano. Wpisać geometrię wiertła i sprawdzić skrajne wymiary, ustawienie Z oraz szlif. Nie pogłębiać w ciemno.
2. G85 do Z−22 daje 2 mm wyjścia czoła. Sprawdzić odległość od czoła do pełnej średnicy i wymagane wyjście według rysunku narzędzia. Sam kąt 45° nie określa długości nakroju. Potwierdzić miejsce na oba narzędzia i wióry w przyrządzie.

**Chłodzenie.** M08 występuje przy T1, potem M05 i zmiana T2 bez ponownego M08. Na maszynie wyłączającej chłodziwo przy wymianie narzędzia T2 może pracować bez niego. Dla przykładu z chłodzeniem zewnętrznym dodać M09 przed zmianą i M08 po S500 M03, zgodnie z instrukcją obrabiarki. Nie zakładać, że symulator rozstrzyga zachowanie M06.

#### Naddatek i parametry

Wzór d = D − a jest poprawny jako plan nominalny. d = 10 − 0,2 = 9,8 mm. Przy współosiowych kołach zostaje **0,10 mm na stronę**. Dla zmierzonego Ø9,86 zostaje nominalnie 0,14 mm na średnicy i 0,07 mm na stronę. Przesunięcie osi zmienia rozkład warstwy. Przy odsunięciu 0,10 mm dla Ø9,8 po jednej stronie warstwa znika. Pokazuje to, dlaczego samo dobranie wiertła nie wystarczy.

| Docelowe D [mm] | Naddatek na średnicy [mm] według ogólnego wiersza Hartner |
|---|---|
| do 6 włącznie | 0,1–0,2 |
| ponad 6 do 10 | 0,2 |
| ponad 10 do 16 | 0,2–0,3 |
| ponad 16 do 25 | 0,3 |
| ponad 25 do 40 | 0,3–0,4 |

Pięć wartości zgodnych z katalogiem. Zmienić podpis „wszystkie materiały” na „Wartości ogólne Hartner. Sprawdź wiersz dla materiału i serię narzędzia”. Dla stali hartowanej tabela podaje m.in. 0,2 zamiast 0,3 mm w zakresie ponad 16 do 25. Przy Ø10 w obu wierszach jest 0,2 mm. Nie opisywać wyjątku jako stałego pomniejszenia.

**Dlaczego dwa razy F100?** W G94 wiertło ma 1000 × 0,1 = 100 mm/min, rozwiertak 500 × 0,2 = 100 mm/min. Podwojono posuw na obrót. Vc wynosi odpowiednio 30,79 i 15,71 m/min. Legenda odnosi połowę obrotów do tej samej średnicy, a program zmienia Ø9,8 na Ø10. Gdyby celem była dokładnie połowa Vc, n = 1000 × 9,8/(2 × 10) = 490 obr/min i F98. Zachować S500 F100 jako zaokrąglony przykład. Przenieść zasadę Taylor & Jones do uwagi historycznej. Dla bieżącej aplikacji najpierw dane producenta. Zmienić „Parametry startowe” na „Przykład obliczania posuwu”.

#### Program, rysunki i test na stronie

- G21 G90 G94 G17, T1/H1, T2/H2, dwa G80 i wycofania Z50 są spójne. G99 wybiera R2, sprawdzić prześwit. W G85 od R2 do Z−22 i z powrotem są dwa odcinki po 24 mm. Przy F100 daje to po 14,4 s, razem 28,8 s bez przyspieszeń i ruchów szybkich. G81 wykonuje 25 mm posuwem, czyli 15 s. Łącznie 43,8 s ruchu roboczego, bez wymiany narzędzi i pozostałych ruchów.
- **Test krokowy w GCat.** Wybrano blok G99 G85 i trzy razy „Następny ruch”. Odczyty T02, X30 Y20, Z2 → Z−22 → Z2, F100 S500. Potwierdzono punkty końcowe. Nie zmierzono czasu, ciągłości obrotów ani rzeczywistej prędkości powrotu. W [symulatorze](https://gcat.pl/symulator) porównać w osobnym ćwiczeniu G98 do Z10 z G99 do Z2. G86 pokazać jako porównanie cykli wytaczania, bez zachęty do próby rozwiertakiem.
- **Schemat G85/G86** pokazuje otwory nieprzelotowe i Z−25. Dla kodu narysować płytę z otwartym dołem na Z−20 i końcem ruchu Z−22. Podpisać „strzałki rozsunięto dla czytelności, X i Y są stałe”, bo dolny łącznik sugeruje odsunięcie poprzeczne. „Rysa” → „ryzyko zarysowania”. G86 zatrzymuje wrzeciono przed szybkim powrotem. W G85 zaznaczyć oba odcinki F100.
- **Budowa.** Na widoku z boku pionowe paski wyglądają jak pierścienie. Dla prostych rowków narysować linie równolegle do osi i dodać mały widok czołowy z łysinką. Odnośnik 4 kończy się przy zewnętrznym narożu kreskowanego materiału. Doprowadzić go do pomarańczowej warstwy. Podpisać ją a/2. Zachować poprawne rozróżnienie d i D.
- **Model i telefon.** Zmiana liczby ostrzy z 6 na 4 przy Ø10 zmieniła etykietę na Ø10 · 4. Poprawić dostępną nazwę „4 ostrzy” na „4 ostrza”. Przy braku WebGL ukryć instrukcję obracania. Na 360 i 390 px sprawdzić odnośnik 4 oraz małe d i D po powiększeniu. Zamiast dwóch ciasnych wykresów użyć przełącznika G85/G86, stałej skali i podpisów „posuw” oraz „szybko”.

#### Kolejność i język

Po [wiertle krętym](https://gcat.pl/technologia/narzedzia/wiertlo-krete) zaproponować wybór „Potrzebuję dokładnej średnicy” lub „Muszę poprawić położenie osi”. Druga odpowiedź prowadzi do [wytaczadła](https://gcat.pl/technologia/narzedzia/wytaczadlo) po sprawdzeniu dostępnego naddatku. Nie powtarzać całej lekcji wiercenia. Zostawić F5.1 i F5.4. Dodać jedno pole „Zmierzona średnica przed obróbką”, pokazujące a i a/2.

- „Gdy otwór musi leżeć dokładnie” → „Jeżeli rysunek określa tolerancję położenia osi, sprawdź położenie otworu przed rozwiercaniem”. Nawiercanie uzależnić od wiertła zgodnie z 04.10. Nie zakładać, że rozwiertak skoryguje tor otworu.
- „Łysinki tylko prowadzą” → „Wąskie powierzchnie na obwodzie ostrzy prowadzą narzędzie. Większość naddatku usuwa nakrój”. 45° przypisać do modelu. „Naddatek” przenieść z części narzędzia do opisu przekroju.
- „Rowki mają kierunek przeciwny niż w wiertle” → „Przy prawym kierunku skrawania lewy skręt rowków kieruje wióry do przodu. Sprawdź, czy mogą opuścić otwór. Do otworu nieprzelotowego dobierz wykonanie przewidziane przez producenta”.
- „Wjeżdża i wyjeżdża na posuwie” → „W tym przykładzie rozwiertak zagłębia się i wycofuje z posuwem roboczym”. Wartości 0,05 mm i 5° usunąć z zasad ogólnych do czasu wskazania konkretnego zastosowania i źródła.

#### Pytania i zatwierdzone decyzje

1. Czym zakończyć lekcję? A. M30. B. Pomiary Ø10 H7. C. Dobór kolejnego wiertła. **B** sprawdza cel operacji.
2. Jak wymiarować warstwę? A. Tylko a. B. Tylko a/2. C. Oba z opisem. **C** eliminuje błąd dwukrotności.
3. Jak pokazać G85? A. Przekrój zgodny z płytą 20 mm. B. Zostawić Z−25 bez opisu. C. Usunąć. **A** pozwala prześledzić przejście nakroju.

#### Dokumentacja

[Hartner, Reamers 2025, PDF s. 2](https://www.hartner.de/wp-content/uploads/2025/12/HAR_Reibahlen_2025_EN_Web.pdf#page=2) i [wydanie 2026, s. 2](https://www.hartner.de/wp-content/uploads/2026/03/HAR_Reibahlen_2026_EN_Web.pdf#page=2) — naddatki. [Taylor & Jones, Reaming Tips, PDF s. 8](https://web.mae.ufl.edu/designlab/Lab%20Resources/ReamingTips.pdf#page=8) — reguła orientacyjna i stan otworu. [Hoffmann, Pasowania ISO, s. 1](https://assets.hoffmann-group.com/media/pl/downloads_25/Pasowania-ISO.pdf#page=1) — H7. [Haas, instrukcja frezarki, PDF s. 239](https://www.haascnc.com/content/dam/haascnc/en/service/manual/operator/english---mill-operator%27s-manual---2004.pdf#page=239) i [NGC, s. 417](https://www.haascnc.com/content/dam/haascnc/en/service/manual/operator/english---mill-ngc---operator%27s-manual---2025.pdf#page=417) — cykle. Nie potwierdzono wskazanej w MDX strony 73 FANUC ani progów Sandvik w oryginalnym materiale.

#### Zakres odbioru

Sprawdzono stronę w przeglądarce komputerowej, rysunki, odczyty odtwarzacza oraz treść na main. Kolejność 100–140 i adresy odpowiadają katalogowi 18 kart. Przeglądarka zgłosiła brak WebGL. Kontrola bryły, kolizji, działania na telefonie i zgodności z konkretną obrabiarką pozostaje otwarta. Obliczenia własne. Decyzje redakcyjne zatwierdzone w ramach audytu. Bez zmian w repozytorium i serwisie.

[Powrót do planu](#decyzje) · [Rejestr zadań](#rejestr)

---

<a id="raport-04-14"></a>

## Źródło 04.14

GCat-04-14-Wytaczadlo.md

### GCat · 04.14 · Wytaczadło

18 grudnia 2026 · [Karta](https://gcat.pl/technologia/narzedzia/wytaczadlo) · [MDX](https://github.com/mtkittles/GCat/blob/main/content/technologia/narzedzia/wytaczadlo.mdx) · blob 66666214e · order 140 · szkic

#### P1 · Kiedy można poprawić położenie otworu?

Po rozwiertaku zostawić wytaczadło. Zastąpić powtarzające się otwarcie i obietnicę poprawnego położenia jednym przykładem.

> Na frezarce ustaw oś wrzeciona w miejscu wyznaczonym przez X i Y. W głowicy ustaw odległość ostrza od osi obrotu. Dwukrotność tej odległości daje nominalną średnicę otworu. Wytaczanie może skorygować położenie otworu, jeśli na całym obwodzie pozostał materiał do zebrania. Po przejściu sprawdź średnicę i położenie względem baz z rysunku.

Dla dwóch idealnych równoległych walców Ø29,6 i Ø30 naddatek promieniowy przy wspólnej osi wynosi (30 − 29,6)/2 = 0,20 mm. Przy przesunięciu osi o 0,15 mm zostaje od 0,05 do 0,35 mm. Przy 0,25 mm po jednej stronie brakuje 0,05 mm materiału. Nawet przy 0,05 mm dodatniego naddatku trzeba sprawdzić minimalną głębokość dla płytki. Dodać przełącznik „Oś zgodna / przesunięta” z tym przekrojem. Linki do [rozwiertaka](https://gcat.pl/technologia/narzedzia/rozwiertak) i noża wewnętrznego wyjaśnią, kiedy obraca się narzędzie, a kiedy detal.

#### P1 · Odczyt programu na frezarkę

- Zostawić oznaczenie „do odczytu” przed kodem. G76 ma inne znaczenie w toczeniu. Wskazać konkretny wariant sterowania. Sam numer T10 nie ustawia średnicy. W tabeli rozdzielić „T10 — wybór narzędzia” i „Ø30 — nastawa głowicy”.
- G21, G90, G94, G17, G54 i G43 H10 są spójne z przykładem. Przyjąć Z0 na czole. Po dojeździe X40 Y30 poziom początkowy to Z20. Od R2 do Z−25 jest 27 mm posuwu, w tym 2 mm nad detalem. Z−25 wskazuje pozycję punktu odniesienia narzędzia. Dla otworu ślepego podać geometrię dna i miejsce na ruch poprzeczny.
- Tekst do wstawienia „Po osiągnięciu Z−25 wrzeciono zatrzymuje się w określonym położeniu kątowym. W tym przykładzie oś narzędzia przesuwa się o 0,2 mm. Sprawdź, czy przy tej orientacji płytka odchodzi od ścianki i czy po przeciwnej stronie zostaje luz. G98 wyznacza powrót do Z20. G80 odwołuje cykl”. Sprawdzić również powrót osi do środka, gabaryt korpusu, mocowanie oraz drogę do Z100. Nie przepisywać ustawienia 27 Haas do FANUC.
- G85 oznacza wycofanie posuwem, G86 zatrzymanie i szybkie wycofanie bez zaprogramowanego odsunięcia. Usunąć sugestię, że tylko obracające się ostrze może porysować otwór. Ryzyko wynika z kontaktu ze ścianką.
- W [symulatorze GCat](https://gcat.pl/symulator) planować wyłącznie pokaz wysokości i kolejności ruchów po potwierdzeniu obsługi G76. Kryterium odbioru to osobne etapy orientacji, przesunięcia, wyjazdu i powrotu do osi. Bez nich pozostać przy schemacie. Nie uruchamiano programu.

#### P2 · Nastawa i rachunki

Zamiast „podziałka przesuwa suport” użyć „Śrubą regulacyjną przesuwasz suwak z płytką. Ze skali odczytujesz zmianę nastawy. Sprawdź w instrukcji, czy skala podaje zmianę promienia, czy średnicy”. Dla CoroBore 825 pełny obrót przesuwa płytkę o 0,25 mm i zmienia średnicę o 0,50 mm. Jedna z 50 działek daje 0,010 mm na średnicy. Rozdzielczość odczytu i tolerancja wykonanego otworu to różne wielkości. Przy ugięciu zmierzyć otwór przed korektą.

Dla D = 30 mm i vc = 150 m/min otrzymujemy n = 150000/(π × 30) = 1591,55 obr/min. S1592 i fn = 0,08 mm/obr dają vf = 127,36 mm/min. F127 poprawne po zaokrągleniu. Dla dwóch jednakowo pracujących ostrzy na tej samej średnicy i wysokości fn = 2fz. Przy podziale naddatku na stopnie w tym układzie fn = fz. Zamiast „otwór wychodzi w tolerancji IT9” napisać „Producent opisuje zastosowania zgrubne o wymaganiach IT9 lub mniej dokładnych”. Nie gwarantować chropowatości.

#### Rysunki i odbiór

Na pierwszym rysunku ap pokazano jednostronnie prawidłowo. Numery 1–4 odpowiadają opisowi. Dodać linię wymiarową Ø i rozróżnić ruch suwaka od odczytu. Model startuje od Ø63, tabela od Ø30. Podpisać osobne przykłady. Na drugim rysunku jest R, brakuje podpisanego Z20, a „M19” wygląda jak dodatkowy blok. Zastąpić go „orientacja w cyklu”. „Ścianka bez rysy” zmienić na „luz po odsunięciu”. Na telefonie przy 360 px rozdzielić głowice zakładkami, sprawdzić powiększenie Q, ap oraz czy podpis nie zasłania ścianki.

#### Źródła i ograniczenia

[Sandvik, Technical Guide – Boring, PDF s. 1](https://cdn2.sandvik.coromant.com/files/sitecollectiondocuments/pdf/knowledge/boring/setting_scale_for_corobore825.pdf#page=1) — skala. [Sandvik, Silent Tools, Rough boring](https://www.sandvik.coromant.com/en-gb/tools/silent-tools/what-is-silent-tools/application-guide-silent-tools/boring-appl-guide) — posuw i stopniowanie, HTML bez paginacji. [Haas VR, PDF s. 196](https://haascnc.com/content/dam/haascnc/en/service/manual/supplement/english---vr-series-operator%27s-manual-supplement---2001.pdf#page=196) — G76 i G98/G99. Do potwierdzenia w odpowiednim wydaniu FANUC s. 73 oraz zakres stosowania 92°, ap poniżej 0,5 mm i wariantu trzyostrzowego. Nie uogólniać tych danych na wszystkie głowice.

#### Pytania i zatwierdzone decyzje

1. Jak zacząć? A budową, B porównaniem otworów, C kodem. **B** pokazuje granicę korekcji osi.
2. Jak uczyć G76? A automatycznym startem, B samym kodem, C schematem z poziomami i kodem do odczytu. **C** ujawnia znaczenie kierunku Q bez pozorowania próby kolizyjnej.

#### Granice weryfikacji

Porównano katalog 18 adresów i treść widoczną w przeglądarce komputerowej z MDX. Obejrzano rysunki. Przeglądarka zgłosiła brak WebGL po przewinięciu do modelu. Bryła, obsługa dotykiem, odbiór na telefonie oraz próba na maszynie pozostają otwarte. Rachunki własne. Decyzje zatwierdzone redakcyjnie, bez zmian w repozytorium i publikacji.

[Powrót do planu](#decyzje) · [Rejestr zadań](#rejestr)

---

<a id="raport-04-15"></a>

## Źródło 04.15

GCat-04-15-Noz-tokarski-zewnetrzny.md

### GCat · 04.15 · Nóż tokarski zewnętrzny

18 grudnia 2026 · [Karta](https://gcat.pl/technologia/narzedzia/noz-tokarski-zewnetrzny) · [MDX](https://github.com/mtkittles/GCat/blob/main/content/technologia/narzedzia/noz-tokarski-zewnetrzny.mdx) · blob fde5f9f6e · order 150 · szkic

#### P1 · Pierwsza faza nie ma 45°

Przy programowaniu X w średnicy i początku G71 w X42 Z2 blok N10 zmienia tylko X. Współrzędne konturu przed uwzględnieniem promienia płytki są następujące.

| Odcinek X/Z | Zmiana promienia | Długość osiowa | Wynik |
|---|---:|---:|---|
| 22/+2 → 26/−2 | 2 mm | 4 mm | 26,565° względem Z |
| 36/−25 → 38/−26 | 1 mm | 1 mm | 45° |

Na czole Z0 pierwsza prosta przecina Ø24. Na materiale daje 1 mm promieniowo i 2 mm osiowo. Tekst mówi o fazie bez jej kąta, więc to brak wymiarowania, a nie dowód błędu rysunkowego. **Zatwierdzam zachowanie profilu i dopisanie wymiarów**. Jeżeli celem ćwiczenia będzie 2 × 45°, przedłużenie od X26 Z−2 do Z+2 wymaga X18. To konstrukcja geometryczna, zmiana wymaga ponownego sprawdzenia całego cyklu. W punkcie 7 dopisać „X36 przy Z−25 toczy czoło stopnia. Dopiero X38 Z−26 wykonuje fazę 1 × 45°”.

#### P1 · Korekcja i test odtwarzacza

Po typowym powrocie G71 do X42 Z2 blok G42 G00 X42 Z2 ma zerową długość. Nie przedstawiać go jako sprawdzonego wejścia w korekcję. Ustalić dla wskazanego FANUC, czy pierwszy skuteczny ruch następuje w G70, jak czytany jest N10 i jak działa wyjście z korekcji. Potrzebne są rzeczywisty najazd z wolnej przestrzeni, właściwy kierunek ostrza, wpis rε = 0,8 w korektorze 01 oraz sprawdzenie przejścia przy stopniu. Komentarz CNMG nie ustawia korektora. Dla toru obliczonego z uwzględnieniem promienia w CAM nie dodawać korekcji ponownie.

- **Test w karcie, widok ZX.** Reset pokazał X 22,00 Z 0 dla X44. „Następny ruch” pokazał X −0,80 Z 0 dla X−1,6, następnie Z 2. Po przesunięciu suwaka na koniec Z wyniosło 99,99, po kolejnym kroku 100,00 przy X 50,00 dla X100. Widać T101 i zbędne Y 0. Zmienić podpis na „X (promień)” lub pokazać „X Ø44,00 · R22,00”. Zachować T0101. Sprawdzić zaokrąglenie suwaka. Nie potwierdzono obliczeń kompensacji przez silnik.
- G18/G21/G99 odpowiadają prezentowanemu systemowi A. Dodać założenie o bazie czoła i naddatku do planowania. Przejazd za oś o 0,8 mm wynika z programu. Jego dopuszczalność zależy od narzędzia. Sprawdzić pozycję początkową, szczęki, wysięg 60 mm, przejazd do Z−45 i wycofanie. Pozostałe 15 mm nie potwierdza prześwitu oprawki.
- Pierwsze U2 to 2 mm promieniowo. Drugie U0,4 pozostawia 0,20 mm na stronę, W0,1 w osi. Rozróżnić F0,25 w G71 i F0,15 w G70. Naddatek 0,20 mm jest mniejszy od rε 0,8 mm, wbrew kategorycznej przestrodze na karcie. Wyjaśnić ryzyko odpychania, sprawdzić zakres ap i f łamacza przy wykańczaniu. Nie zmieniać automatycznie naddatku na 0,8.

#### Rachunki

n = 200000/(πD) daje dla Ø40, Ø38 i Ø26 odpowiednio 1592, 1675 i 2449 obr/min po zaokrągleniu do jedności. W tabeli przy Ø26 wpisać 2449 albo „około 2450”. Limit G50 działa poniżej Ø21,22 podczas planowania, więc vc spada w kierunku osi. Dopuszczalne obroty sprawdzić dla całego zamocowania. Dla zwykłego łuku naroża h ≈ 1000 × 0,15²/(8 × 0,8) = 3,52 µm. Podpisać „teoretyczna wysokość śladów posuwu”, bez utożsamiania z pomiarem Ra i bez przenoszenia na wiper. Wzór dotyczy powierzchni generowanej danym posuwem.

#### P2 · Gotowy tekst i kolejność

> Tym nożem obrobisz czoło i zewnętrzną powierzchnię wałka. Sprawdź najpierw, czy oprawka i płytka zmieszczą się przy stopniu. Spośród pasujących płytek wybierz możliwie duży kąt naroża. Po zużyciu krawędzi obróć płytkę tak, aby w położeniu roboczym znalazła się kolejna dostępna krawędź.

Usunąć powtórzenie z drugiego akapitu. „Zużyte naroże obraca się” zastąpić powyższą instrukcją. „Podcięcie do kąta prostego” zmienić na „toczenie do stopnia 90°”. Oddzielić nominalny kąt przyłożenia 0° od liczby stron roboczych i lokalnego kąta natarcia zależnego od łamacza. κr bliski 90° ogranicza składową promieniową przy toczeniu wzdłużnym. Pozostaje główna siła styczna. Nie obiecywać braku drgań przy małym kącie naroża.

Rysunek czytelnie pokazuje posuw w lewo i ap, ale kreska nr 4 prowadzi do przerywanego obrysu. Dodać mały przekrój gniazda lub po dotknięciu ukrywać płytkę. Model opisano jako PCLNR 2525M12 z CNMG 120408. Dla κr 95° i εr 80° zostaje κr′ 5°. Oznaczyć na powiększeniu. Na telefonie sprawdzić przy 360 px numery 4–5 i równoczesną widoczność aktywnego bloku oraz X/Z. W obecnym [symulatorze](https://gcat.pl/symulator) dodać pauzę na Z0 z pytaniem o średnicę i osobny etap G70. Przed cyklami pokazać jeden odcinek G01. Linkować [geometrię](https://gcat.pl/technologia/narzedzia/geometria-ostrza), [oznaczenia](https://gcat.pl/technologia/plytki-iso/oznaczenie-oprawek-iso-5608) i T4.1 zamiast powtarzać tabele.

#### Dokumentacja

[Mitsubishi Materials, Technical Data, PDF s. 15](https://data.mmc-carbide.com/5916/5837/2554/catalog_c009b_r_technical_data.pdf#page=15) — obroty i h. [Haas, Lathe Programming Workbook, PDF s. 64](https://haascnc.com/content/dam/haascnc/videos/bonus-content/g71-essential-tips-tod/lathe---programming-workbook.pdf#page=64) — ruch wejścia w korekcję, porównawczo. [Sandvik, External turning](https://www.sandvik.coromant.com/en-us/knowledge/general-turning/external-turning) — dobór mocowania, HTML. [Kyocera, PDF s. 15](https://asia.kyocera.com/products/cuttingtools/wp-content/uploads/2021/05/N_compressed.pdf#page=15) pokazuje odmianę PCLN z innym przyłączem. Dla dokładnej wersji 2525M12 potwierdzić oba kąty −6° w jej karcie. Nie potwierdzono pełnych norm ISO ani działania G42 na docelowym FANUC.

#### Pytania i zatwierdzone decyzje

1. Jak opisać X? A pozostawić X, B dodać promień i średnicę, C usunąć odczyt. **B** pozwala odtworzyć rachunek z programu.
2. Jak uczyć faz? A podać oba wymiary, B założyć 45°, C pominąć. **A** pokazuje wpływ początkowego Z bez zmiany profilu.

#### Granice weryfikacji

Porównano katalog 18 adresów i treść widoczną w przeglądarce komputerowej z MDX. Obejrzano rysunki. Przeglądarka zgłosiła brak WebGL po przewinięciu do modelu. Bryła, obsługa dotykiem, odbiór na telefonie oraz próba na maszynie pozostają otwarte. Rachunki własne. Decyzje zatwierdzone redakcyjnie, bez zmian w repozytorium i publikacji.

[Powrót do planu](#decyzje) · [Rejestr zadań](#rejestr)

---

<a id="raport-04-16"></a>

## Źródło 04.16

GCat-04-16-Noz-tokarski-wewnetrzny.md

### GCat · 04.16 · Nóż tokarski wewnętrzny (wytaczak)

18 grudnia 2026 · [Karta](https://gcat.pl/technologia/narzedzia/noz-tokarski-wewnetrzny) · [MDX](https://github.com/mtkittles/GCat/blob/main/content/technologia/narzedzia/noz-tokarski-wewnetrzny.mdx) · blob 3006197c4 · order 160 · szkic

#### P1 · Odtwarzacz pokazuje obroty z poprzedniej operacji

W widoku ZX wykonałem reset i siedem kolejnych ruchów, następnie przesunąłem suwak na koniec i cofnąłem trzy ruchy. Wiercenie osiąga Z−35 i wraca do Z2. Przy pierwszym przejściu odczyt X11,50 Z−30 zmienia się na X11,00 Z−30, potem Z2. Na ostatnim przejściu przy X13,00 Z−30 widać T202 „Wytaczak”, F0,08 i **S1200**. Tę samą wartość S pokazano przy X11,50. 1200 pochodzi z G97 dla wiertła. Po G96 S180 nie odpowiada ani zadanej prędkości skrawania, ani obliczonym obrotom. To potwierdzony problem wskazania. Nie rozstrzygnięto, czy dotyczy również obliczeń silnika.

W obecnym [symulatorze GCat](https://gcat.pl/symulator) pokazywać przy G97 „n = 1200 obr/min”, przy G96 „vc = 180 m/min · n obliczone ≈ 2204 obr/min” dla Ø26. Jeżeli obrotów nie wylicza, usunąć odziedziczone wskazanie i pokazać sam tryb z jednostką. Dopisać „X (promień)” oraz X z programu w średnicy. Zachować zapis T0202. Test regresji powinien objąć zmianę narzędzia, cofanie, reset i odtworzenie od środka.

#### P1 · Tabela do wstawienia zamiast jednego posuwu

G18, G21, G99, G54, X w średnicy i Z0 na czole. Obliczenia dla stałych odcinków wzdłuż Z, bez dynamiki wrzeciona. D to tu średnica obrabiana, a w L/D średnica trzonka.

| Operacja | ap na stronę | f [mm/obr] | n [obr/min] | vf [mm/min] | Odsunięcie przed powrotem |
|---|---:|---:|---:|---:|---|
| Wiercenie Ø20 | — | 0,10 | 1200 | 120 | wyjście osiowe |
| Ø20 → Ø23 | 1,50 | 0,15 | 2491 | 374 | X23 → X22 |
| Ø23 → Ø25,6 | 1,30 | 0,15 | 2238 | 336 | X25,6 → X24,6 |
| Ø25,6 → Ø26 | 0,20 | 0,08 | 2204 | 176 | X26 → X25 |

n = min(2500, 180000/(πD)), vf = fn × n. Przy Ø23 wychodzi 2491,12 zamiast 2492. Limit zaczyna działać przy Ø22,92, zatem obejmuje końcówkę odsunięcia do X22. Dla wiertła vc na obwodzie wynosi około 75,4 m/min. Każde odsunięcie o 1 mm w X to 0,5 mm promieniowo. Zmienić „odsuwa się do osi” na „przesuwa się o 0,5 mm w kierunku osi, następnie wraca do Z2”. Przy Z−30 ruch może obrabiać dno stopnia. Nie jest automatycznie ruchem w powietrzu. Kontrola profilu powinna objąć ślad na dnie i zaokrąglenie przy ścianie.

#### P1 · Czy narzędzie się zmieści?

1. **Wiertło.** Z−35 to położenie wierzchołka przy takim sposobie pomiaru długości. Dla umownego stożka Ø20 o kącie 118° wysokość wynosi 10/tan(59°) ≈ 6,01 mm. Pełne Ø20 kończy się wtedy około 28,99 mm od czoła. Przy 140° jest to 35 − 3,64 = 31,36 mm. Dla 118° na Z−30 średnica wynosi około 16,64 mm, więc miejscowe ap przy Ø23 sięga 3,18 mm. Pierwszy wiersz toczenia zakłada pełne Ø20 na całej długości. Podać kąt i rzeczywistą długość wierzchołka z katalogu. Zmiana głębokości wymaga sprawdzenia dopuszczalnego dna na rysunku.
2. **Wytaczak.** 35/16 = 2,1875 ≈ 2,2. Umowna granica 4D to 64 mm. Przy Z−30 pozostaje nominalnie 5 mm pomiędzy czołem tulei a czołem detalu, jeżeli L liczono osiowo do tego samego punktu. Wymaga sprawdzenia całego uchwytu. Kod DCMT 070204 oznacza płytkę, nie określa minimalnej średnicy wytaczania. Dodać symbol oprawki, Dmin, długość mocowania, prześwit po przeciwnej stronie po odsunięciu oraz miejsce na wiór. Nie wnioskować o luzie z samej różnicy 20 − 16.
3. **Wykończenie.** ap = 0,20 mm jest mniejsze od rε = 0,40 mm. Uzasadnić dobór geometrią łamacza i zakresem posuwów. G40 przy prostym walcu nie rozwiązuje geometrii naroża na dnie. Dopisać promień dopuszczalny z rysunku. Sprawdzić wymagania maszyny dla wymiany T0505 → T0202 przy aktywnych M03 i M08, drogę szybką z X100 Z100 do X23 Z2 oraz ponowne doprowadzenie chłodziwa. Nie przyjmować, że M08 gwarantuje przepływ przez trzonek.

#### P2 · Tekst, kolejność i ilustracje

> Na tokarce obraca się detal. Wytaczak przesuwa się wzdłuż otworu i zbiera materiał z jego ścianki. Najpierw sprawdź średnicę i głębokość otworu wstępnego. Dobierz wytaczak, który zmieści się w otworze i pozostawi miejsce na wióry. Wysuń go tylko na tyle, ile wymaga obróbka i bezpieczny prześwit tulei. Po pomiarze małą odchyłkę średnicy możesz skorygować w korektorze zużycia X zgodnie z konwencją sterowania.

Scalić dwa wstępy. Rowki przenieść do odsyłacza o specjalizowanych narzędziach. Po [nożu zewnętrznym](https://gcat.pl/technologia/narzedzia/noz-tokarski-zewnetrzny) pokazać odwrócenie kierunku odsunięcia. Link do [głowicy na frezarce](https://gcat.pl/technologia/narzedzia/wytaczadlo) wyjaśni różnicę w nastawianiu średnicy. Przed tabelą dodać przykład L/D i odsyłacz do [mocowania](https://gcat.pl/technologia/mocowanie/bicie-i-wysieg).

Zastąpić „siła odporowa jest bliska zera” zdaniem „Kąt przystawienia bliski 90° zwykle ogranicza składową promieniową. Przy małym naddatku istotny jest także promień naroża”. Nie przesądzać znaku błędu średnicy. „Możliwie wysokie ciśnienie” zastąpić doborem ciśnienia i przepływu do limitów maszyny, tulei oraz narzędzia.

Rysunek poprawnie prowadzi L od ostrza do tulei i D przez trzonek. Oś, kanał i linia odniesienia nr 3 łatwo się mylą. Wyróżnić kanał błękitem i dodać strzałkę wypływu. Etykieta modelu wskazuje C, Ø16 i 2,5D, czyli 40 mm. Kod używa D, a tabela L = 35 mm. Dodać przycisk „Ustaw jak w programie” lub jawnie opisać dwa warianty. Przy 360 px sprawdzić, czy długa nazwa trzonka nie wypycha wartości poza ekran, oraz czy sortowanie rozróżnia liczbowo 4, 6, 10, 14. W ćwiczeniu zatrzymać tor przed G00 Z2 i podświetlić zmianę X.

#### Źródła i rozbieżności

[Sandvik, Silent Tools, Turning, tabela maksymalnych wysięgów](https://www.sandvik.coromant.com/en-gb/tools/silent-tools/what-is-silent-tools/application-guide-silent-tools/turning-appl-guide) — HTML, potwierdza 4/3, 6/5, 10/5 i 14/7 oraz porównanie sztywności około 2,5. Zachować przypis o 570-4C. [Turning Handbook, PDF s. 50](https://www.sandvik.coromant.com/api/publications/view?fileName=C-1020-18.pdf&url=92df68b7-b8c0-494d-b290-e27f540b5885.pdf#page=50) podaje dla węglika 6D również przy rowkowaniu i gwintowaniu. Pozostawić 5D ze wskazaniem wersji online. [S. 14](https://www.sandvik.coromant.com/api/publications/view?fileName=C-1020-18.pdf&url=92df68b7-b8c0-494d-b290-e27f540b5885.pdf#page=14) — geometria dla podatnego układu. [Haas NGC, PDF s. 423](https://www.haascnc.com/content/dam/haascnc/en/service/manual/operator/english---lathe-ngc---operator%27s-manual---2025.pdf#page=423) — G96 i G97. Nie potwierdzono dokładnego zakresu 75° i 91–95° dla konkretnego narzędzia, progów MMC ani konfiguracji FANUC.

#### Pytania i zatwierdzone decyzje

1. Co pokazać przed L/D? A rodzaje stali, B przekrój dna i Dmin, C wyłącznie wzór. **B** wykrywa problem niewidoczny w samym L/D.
2. Jak przedstawić obroty? A jedno S, B ukryć cały panel, C osobno tryb, vc i n. **C** pozwala wychwycić odziedziczone 1200 obr/min.

#### Granice weryfikacji

Porównano katalog 18 adresów i treść widoczną w przeglądarce komputerowej z MDX. Obejrzano rysunki. Przeglądarka zgłosiła brak WebGL po przewinięciu do modelu. Bryła, obsługa dotykiem, odbiór na telefonie oraz próba na maszynie pozostają otwarte. Rachunki własne. Decyzje zatwierdzone redakcyjnie, bez zmian w repozytorium i publikacji.

[Powrót do planu](#decyzje) · [Rejestr zadań](#rejestr)

---

<a id="raport-04-17"></a>

## Źródło 04.17

GCat-04-17-Przecinak.md

### GCat · 04.17 · Przecinak i nóż do rowków

18 grudnia 2026 · [Karta](https://gcat.pl/technologia/narzedzia/przecinak) · [Źródło MDX](https://github.com/mtkittles/GCat/blob/main/content/technologia/narzedzia/przecinak.mdx) · a75bd2a80 · order 170 · szkic

#### P1 · Ujednolicić posuw przed dalszym użyciem przykładu

W „Doborze” i opisie źródła Sandvik występuje „do 75%”. Wzór, rachunek i blok G01 X1. F0.025 stosują redukcję **o 75%**. Pierwsze sformułowanie daje trzykrotnie większy posuw. W legendzie nazwać r udziałem odejmowanym. Zmienić nagłówek „Parametry startowe” na „Przykład obliczeniowy”.

> Dwa milimetry przed osią pręta pozostaje średnica 4 mm. W tym przykładzie zmniejszamy posuw o 75%, czyli zostawiamy jedną czwartą wartości początkowej. Z 0,100 mm/obr otrzymujemy 0,025 mm/obr. Dobierz redukcję do płytki, materiału i sposobu odbioru części.

Sandvik w podręczniku odnosi 2 mm do osi, w opracowaniu QD do momentu oddzielenia części i podaje redukcję do maksymalnie 75%. Wskazać pierwsze źródło przy przykładzie. Nie obiecywać oddzielenia pod ciężarem. Proponowany podpis „Ruch kończy się przy X1. Jeśli część nadal jest połączona z prętem, pozostaje rdzeń Ø1 mm. Symulacja toru nie przewiduje chwili zerwania rdzenia”. Przechwyt wrzecionem przeciwnym wydzielić jako osobny wariant wymagający instrukcji konkretnej maszyny. Nie przenosić do niego zakończenia z demonstracji.

#### Kontrola liczb i programu

Dla G21, G99, G96 S120 i G50 S2500 przyjmuję system A tokarki FANUC, X średnicowo, Z0 na gotowym czole, oś Z dodatnią w stronę wolnego końca. n = min(120000/(πD), 2500), Vc = πDn/1000. Granica regulacji to Ø15,28 mm.

| X [mm] | Odległość od osi [mm] | n [obr/min] | Vc [m/min] | f na dalszym ruchu roboczym [mm/obr] |
|---|---:|---:|---:|---:|
| 40 | 20 | 955 | 120 | 0,100 |
| 4 | 2 | 2500 | 31,42 | 0,025 |
| 1 | 0,5 | 2500 | 7,85 | koniec |

Przy Ø4 bez limitu wychodzi 9549,3 obr/min. Liczba 9554 wynika z π ≈ 3,14. Zachować π do końca rachunku. Tuż przed zmianą F prędkość posuwu wynosi 250 mm/min, po zmianie 62,5 mm/min. Ostatnie 1,5 mm promieniowo wymaga 60 obrotów, idealnie 1,44 s bez dynamiki napędu.

- Z−43 + 3 = Z−40 jest poprawne dla neutralnej płytki i lewego punktu odniesienia po stronie uchwytu. Przy bazie na drugim narożu zaprogramowana współrzędna byłaby inna. Pokazać oba naroża i linię gotowego czoła.
- T0303 wywołuje pozycję i korekcję w przyjętej konfiguracji. Szerokość 3 mm wynika z wyposażenia. G40 wyłącza korekcję promienia naroża. G54 wymaga faktycznego ustawienia bazy.
- X44 daje 2 mm luzu promieniowego względem nominalnego pręta. Przy wysunięciu 60 mm do płaszczyzny Z−43 pozostaje 17 mm od umownej krawędzi mocowania. To nie potwierdza luzu oprawki względem szczęk. Początek G00 X44 Z−43 zależy od pozycji po indeksacji i toru szybkiego. Dodać sprawdzenie obwiedni, kierunku M03, ograniczeń uchwytu, chłodzenia i odbioru części. Po wyjściu rozważyć jawne przejście na G97 z osobno dobranym S przed kolejną operacją. Nie kopiować programu na maszynę bez weryfikacji.
- G75 przenieść po przykładzie pojedynczego zagłębienia. „Szerszy rowek zewnętrzny można wykonać serią zagłębień przesuniętych w Z. W lekcji T6.1 pokazujemy, jak zautomatyzować je cyklem G75”. Osobno zaznaczyć konieczność właściwej oprawki do rowka czołowego lub wewnętrznego oraz dopuszczenia płytki do posuwu bocznego.

#### Test GCat i rysunek

Na komputerze w widoku ZX wybrałem G01 X1. F0.025. Na początku odcinka odczytałem X 2.00, Z −43.00, F 0.025. Po „Następny ruch” X 0.50. Odczyty odpowiadają promieniom. Etykieta X może sugerować błąd programu. W obecnym symulatorze pokazać „X Ø4,00 · R 2,00” i „X Ø1,00 · R 0,50”. Nie zmieniać współrzędnych toru. Brak wskazania S w odczytanym panelu, więc limit obrotów sprawdzono rachunkowo.

Rysunek czytelnie koduje krawędź pomarańczem. Widok od czoła pokazuje krawędź poniżej środka okręgu w trakcie dojazdu. Ten odstęp łatwo pomylić z błędem ustawienia wysokości. Dodać oś posuwu i prostopadły wymiar odchyłki wysokości h, osobno wskazać R. Opisać przerywany prostokąt jako obszar redukcji. Numer 4 przenieść w tekście do „Co zostaje na detalu?”. Czop nie jest elementem narzędzia.

Po wybraniu 4 mm zmienił się odczyt szerokości. Przeglądarka zgłosiła brak WebGL, a instrukcja obracania nadal była widoczna. Zwinąć puste pole i instrukcję przy niedostępności modelu. Dodać „Program poniżej używa stałej szerokości 3 mm”. Na 360 i 390 px sprawdzić osobne powiększanie obu widoków, podpis w i dostęp do następnego bloku. Telefon i bryła 3D pozostają do testu.

#### Redakcja i decyzje zatwierdzone

Po nożu wewnętrznym pokazać najpierw cel, położenie ostrza, wymiary, posuw i dopiero kod. „Wysięg ustawia się, przesuwając listwę w oprawce”. Zamiast „oznacza brak” użyć „może zniszczyć gotową część”. Skutki ustawienia zebrać raz w tabeli „objaw / możliwa przyczyna / kontrola”. W metadanych skorygować „na osi” na „powyżej osi” zgodnie z kontekstem ostrzeżenia. Podlinkować T2.2 i T6.1 oraz [nóż zewnętrzny](https://gcat.pl/technologia/narzedzia/noz-tokarski-zewnetrzny).

1. Jak pokazać redukcję? A sam procent · B procent i końcowe F · C tylko F. **B** pozwala odtworzyć rachunek.
2. Jak uczyć rowków? A niezależna powtórka G75 · B pominąć · C jeden przekrój i link. **C** rozdziela dobór narzędzia i składnię cyklu.
3. Jak pokazać X? A promień · B średnica i promień · C sama animacja. **B** wyjaśnia dwukrotną różnicę w odczycie.

#### Podstawa oceny

- [Sandvik, Turning Handbook, PDF s. 21](https://www.sandvik.coromant.com/api/publications/view?fileName=C-1020-18.pdf&url=92df68b7-b8c0-494d-b290-e27f540b5885.pdf#page=21) oraz [CoroCut QD, PDF s. 8](https://cdn.sandvik.coromant.com/files/sitecollectiondocuments/campaigns/make-the-switch/parting-grooving-white-paper-eng.pdf#page=8) — redukcja i zakończenie ruchu.
- [ISCAR, Turning Catalog, PDF s. 81](https://www.iscar.com/Catalogs/publication-2022/english-1/TURNING-CATALOG-42_2022-p459-634.pdf#page=81) — TANG-GRIP, wysokość i położenie przy uchwycie. Zalecenie dotyczy systemu.
- [Haas, Lathe Operator’s Manual 2025, PDF s. 423](https://www.haascnc.com/content/dam/haascnc/en/service/manual/operator/english---lathe-ngc---operator%27s-manual---2025.pdf#page=423) — porównanie zasady G96/G50. Do potwierdzenia w instrukcji konkretnego FANUC pozostają wariant sterowania i konfiguracja maszyny. Nie potwierdzono osobno danych Seco 150.10, progu wysięgu 1,5 ani 1 mm przy przechwycie. Bez prób na maszynie i bez zmian w serwisie.

[Powrót do planu](#decyzje) · [Rejestr zadań](#rejestr)

---

<a id="raport-04-18"></a>

## Źródło 04.18

GCat-04-18-Noz-do-gwintow.md

### GCat · 04.18 · Nóż do gwintów

18 grudnia 2026 · [Karta](https://gcat.pl/technologia/narzedzia/noz-do-gwintow) · [MDX](https://github.com/mtkittles/GCat/blob/main/content/technologia/narzedzia/noz-do-gwintow.mdx) · f169e86af · order 180 · poziom 3 · szkic

#### P0 · Zmienić powroty w G32 przed wykorzystaniem programu

Po pierwszym skrawaniu narzędzie odjeżdża do X24 przy Z−25. Kolejny blok G00 X19.16 Z5.233 łączy powrót w Z z zagłębieniem w X. Powtarza się to pięć razy. Przy liniowym szybkim przejeździe punkt odniesienia schodzi poniżej Ø20 jeszcze przed minięciem czoła. Szczególnie wyraźnie widać to przed szóstym przejściem.

Dla nominalnego walca Ø20 z czołem Z0 przecięcie prostej z obrysem wypada w Z = −25 + (Zstart + 25) × 4/(24 − Xstart). Obliczenia dla przejść 2–6 dają odpowiednio −0,014 / −1,581 / −2,725 / −3,545 / −4,237 mm. To analiza obwiedni pełnego walca. Poprzednie bruzdy zmieniają ilość materiału. Rzeczywisty tor G00 zależy od sterowania, a obserwacja punktów końcowych nie rozstrzyga o kolizji.

**Poprawka do demonstracji w obecnym GCat** — po każdym wycofaniu wracać przed czoło przy zachowanym X24. Dopiero tam wykonać dojazd w X. Przykład zamiany przed drugim przejściem przy potwierdzonym miejscu na wyjście z gwintu.

```gcode
G00 X24.
G00 Z5.233
G00 X19.16
G32 Z-25. F1.5
```

Tak samo rozdzielić pozostałe cztery powroty według tabeli. Dodać przekrój rowka wybiegowego i zweryfikować jego położenie, szerokość oraz głębokość dla płytki i dynamiki maszyny. Ani podany pręt Ø20, ani samo G00 X24 po G32 nie definiują wybiegu. Sprawdzić również pozycję początkową, szczęki, bazę G54 i kierunek obrotów. Fragment edukacyjny, bez dopuszczenia na maszynę.

#### P1 · G76 kończy się w innym miejscu niż podaje opis

Test na komputerze w odtwarzaczu ZX. Wybrałem drugi blok G76 i wykonałem 24 kroki „Następny ruch”. Sześć przejść potwierdzone. Start cyklu X 12,00 przy programowym X24. Panel podaje wartości promieniowe pod etykietą X. Zapisane wskazania oraz osobno przeliczone dane programu G32 poniżej.

| Nr | G76 panel X | Z start → koniec G76 | G32 głębokość łączna / przyrost [mm] | G32 X średnicowo | G32 Z start |
|---:|---:|---|---|---:|---:|
| 1 | 9,60 | 5,23 → −24,77 | 0,23 / 0,23 | 19,54 | 5,127 |
| 2 | 9,43 | 5,33 → −24,67 | 0,42 / 0,19 | 19,16 | 5,233 |
| 3 | 9,31 | 5,40 → −24,60 | 0,59 / 0,17 | 18,82 | 5,327 |
| 4 | 9,20 | 5,46 → −24,54 | 0,73 / 0,14 | 18,54 | 5,405 |
| 5 | 9,11 | 5,51 → −24,49 | 0,84 / 0,11 | 18,32 | 5,466 |
| 6 | 9,06 | 5,54 → −24,46 | 0,94 / 0,10 | 18,12 | 5,521 |

W ostatnim przejściu odchyłka +0,54 mm odpowiada 0,94 × tan 30°. Wskazuje na przesunięcie obu końców toru. Sprawdzić odniesienie dosuwu do końcowego profilu w implementacji. Kryterium odbioru dla przykładu bez fazowania wyjścia to zgodność końca z zadanym Z−25 albo jawnie udokumentowana transformacja punktu odniesienia. Do wyjaśnienia wycofać twierdzenie o dokładnym odwzorowaniu FANUC. W G32 sprawdziłem pierwszy koniec X 9,77 Z−25, wycofanie X 12 Z−25 i kolejny start X 9,58 Z5,23. Pozostałe wartości G32 pochodzą z analizy kodu.

**Gotowy opis.** „Na tokarce FANUC 0i-F w pokazanym formacie dwublokowym P010060 oznacza jedno przejście wykańczające, zerową długość fazowania wyjścia i kąt wierzchołkowy narzędzia 60°. Przy jednostce wejściowej 0,001 mm Q50 ustala minimalny dosuw 0,05 mm, a R0.05 zostawia 0,05 mm na wykończenie. W drugim bloku P940 określa wysokość promieniową 0,94 mm, Q400 pierwszy dosuw 0,40 mm, a F1.5 przesuw na obrót”. Zaznaczyć różnicę między 0,40 w G76 i 0,23 w G32. Odesłać do T7.1 i T7.2. Oddzielić G76 frezarki w [04.14](https://gcat.pl/technologia/narzedzia/wytaczadlo).

#### Rachunki i język operatora

- Zmienić opis katalogowy „cyklem G76 albo G32” na „Porównaj cykl G76 z osobno zapisanymi przejściami G32”. Kolejność nauki na karcie — profil, skok, płytka, dosuw, pojedynczy ruch G32, powtórzenia i cykl G76. Pełne programy rozwijane osobno.
- Wstęp do wklejenia „Przy toczeniu gwintu ruch noża jest zsynchronizowany z obrotem wrzeciona. Dla gwintu jednokrotnego nóż przesuwa się wzdłuż osi o jedną podziałkę P na obrót. Przy z zaczynach przesunięcie wynosi L = z × P”. Stosować φ = arctan[L/(πd₂)] i vf = nL dla gwintu walcowego. Dla dwóch zaczynów i P = 1,5 przy 800 obr/min wynik to 2400 mm/min. W pokazanym jednokrotnym M20×1,5 jest 1200 mm/min, czyli 20 mm/s. Rozbieg 5 mm to 3,33 obrotu. Dwa skoki nie gwarantują synchronizacji na każdej maszynie.
- Dla d₂ = 18,376 i L = 2,5 wychodzi 2,48°. Podpisać jako odrębny przykład. Podkładkę dobiera się z tabeli systemu, z uwzględnieniem kierunku linii śrubowej. Przy G97 utrzymać tę samą prędkość w całej serii. Opisać ryzyko błędu synchronizacji przy zmianach obrotów, bez przesądzania działania korektora.
- Zależność Sandvik daje głębokości skumulowane. Z zaokrąglonych wartości tabeli X = 20 − 2a i Z = 5 + a tan 29° odtwarzają wszystkie bloki. Wzór na przesunięcie odnosi się do wspólnego Z5. Ø18,12 to wynik przyjętego naddatku i głębokości. Odbiór gwintu wymaga tolerancji, kontroli średnicy podziałowej i odpowiedniego sprawdzianu.
- „Płytka pełnoprofilowa kształtuje również wierzchołki. Płytka częściowoprofilowa wymaga wcześniejszego przygotowania średnicy”. Liczbę zębów przedstawić osobno. Zastąpić „bez gratowania” kontrolą zadziorów. Zakresy dosuwu i naddatek 0,05–0,07 mm przypisać do konkretnej rodziny z wyraźnym oznaczeniem, czy wartość dotyczy promienia czy średnicy. Niepotwierdzone osobno pozostają zestawienie czterech producentów i wartości ostatniego dosuwu.

#### Rysunki, interakcje i decyzje

Na schemacie budowy pionową przyprostokątną podpisać L, pod spodem „dla jednego zaczynu L = P”. Ostre trójkąty opisać jako uproszczenie. Po wyborze 55° model zgłosił brak WebGL, rysunek statyczny pozostał 60°. Dodać stały podpis „Przykład metryczny 60°”. Na drugim rysunku kierunki dosuwu bocznego i zmodyfikowanego trudno odróżnić. Powiększyć fragment z łukiem 1° i pokazać aktywną krawędź. Na 360 px wyświetlać po jednym przekroju z czterema przyciskami. Telefon, rzeczywiste nachylenie bryły i geometria profilu 55° do odbioru.

1. Co pokazać najpierw? A G76 · B pojedyncze G32 · C oba równolegle. **B** ułatwia wyjaśnienie synchronizacji.
2. Jak uczyć dosuwu? A cztery osobne animacje · B tekst · C wspólny przekrój z wyborem przejścia. **C** pozwala odróżnić przyrost od głębokości.
3. Co z programami? A pozostawić bez uwag · B poprawić powroty i zweryfikować koniec G76 w obecnym symulatorze · C usunąć. **B** zachowuje wartość porównania. Wszystkie decyzje zatwierdzone redakcyjnie.

#### Dokumentacja

- [FANUC B-64604EN-1/01, §4.2.7, PDF od s. 96, kopia instrukcji](https://www.vmclathe.com/wp-content/uploads/2024/06/Fanuc-controller-%E5%8F%91%E9%82%A3%E7%A7%91%E8%8B%B1%E6%96%87.pdf#page=96) — format, kąt narzędzia, zakończenie, parametry wycofania.
- [Sandvik, Threading Application Guide, PDF s. 31](https://cdn.sandvik.coromant.com/files/sitecollectiondocuments/downloads/global/technical%20guides/en-gb/c-2920-031.pdf#page=31) — wielokrotność. [Ten sam podręcznik, s. drukowane 114–115](https://cdn.sandvik.coromant.com/files/sitecollectiondocuments/downloads/global/technical%20guides/en-gb/c-2920-031.pdf#page=115) — wzór i sześć przejść.
- [Haas VTC, PDF s. 217](https://www.haascnc.com/content/dam/haascnc/en/service/manual/supplement/english---vtc-series-operator%27s-manual-supplement---2003.pdf#page=217) — porównawczo modalność G32 i anulowanie przez G00. Bez testu obrabiarki, edycji repozytorium i publikacji.

[Powrót do planu](#decyzje) · [Rejestr zadań](#rejestr)

---

<a id="raport-05"></a>

## Źródło 05

GCat-05-Plytki-ISO.md

### GCat · 05 · Płytki ISO — katalog

18 grudnia 2026 · [Płytki ISO](https://gcat.pl/technologia/plytki-iso) · [Katalog źródeł](https://github.com/mtkittles/GCat/tree/main/content/technologia/plytki-iso)

**Wniosek.** Zachować adres i kolejność katalogową. Uzupełnić wejście o oprawki i dwie drogi wyboru. Użytkownik z pudełkiem płytek chce odczytać kod. Użytkownik z rysunkiem części potrzebuje najpierw ustalić materiał, operację i dostęp ostrza.

#### Spis i zakres kontroli

Sprawdzono stronę listy, jej sześć linków, miniatury, teksty i filtry oraz metadane odpowiadających im plików. Numery poniżej wyznaczają kolejne audyty artykułów. Wszystkie są szkicami. T oznacza toczenie, F frezowanie, W wiercenie. Czas w minutach według serwisu.

| Nr | Karta w serwisie | Order · wersja źródła | Obróbka | min |
|---|---|---|---|---:|
| 05.01 | [Oznaczenie płytek tokarskich (ISO 1832)](https://gcat.pl/technologia/plytki-iso/oznaczenie-plytek-tokarskich) | [10 · f689e956](https://github.com/mtkittles/GCat/blob/main/content/technologia/plytki-iso/oznaczenie-plytek-tokarskich.mdx) | T | 6 |
| 05.02 | [Kształt płytki i promień naroża](https://gcat.pl/technologia/plytki-iso/ksztalt-i-promien-naroza) | [20 · c256b5c3](https://github.com/mtkittles/GCat/blob/main/content/technologia/plytki-iso/ksztalt-i-promien-naroza.mdx) | T | 5 |
| 05.03 | [Łamacze wióra](https://gcat.pl/technologia/plytki-iso/lamacze-wiora) | [30 · 307eb18e](https://github.com/mtkittles/GCat/blob/main/content/technologia/plytki-iso/lamacze-wiora.mdx) | T | 4 |
| 05.04 | [Grupy materiałowe P, M, K, N, S, H](https://gcat.pl/technologia/plytki-iso/grupy-materialowe-iso-513) | [40 · 3c787568](https://github.com/mtkittles/GCat/blob/main/content/technologia/plytki-iso/grupy-materialowe-iso-513.mdx) | T, F, W | 4 |
| 05.05 | [Gatunki i powłoki płytek](https://gcat.pl/technologia/plytki-iso/gatunki-i-powloki) | [50 · 0a331e32](https://github.com/mtkittles/GCat/blob/main/content/technologia/plytki-iso/gatunki-i-powloki.mdx) | T, F, W | 4 |
| 05.06 | [Oznaczenie oprawek tokarskich (ISO 5608)](https://gcat.pl/technologia/plytki-iso/oznaczenie-oprawek-iso-5608) | [60 · 589c95fc](https://github.com/mtkittles/GCat/blob/main/content/technologia/plytki-iso/oznaczenie-oprawek-iso-5608.mdx) | T | 5 |

Łącznie 28 min według kart, w tym 24 min podstaw i 4 min poziomu średniego. Piąta karta jako jedyna ma poziom średni. Nie ma powtórzonych adresów. Kolejność 10–60 i przypisania odpowiadają MDX. Ostatnia karta należy do podstaw, więc przy pracy z oznaczeniami warto podsunąć ją od razu po pierwszej.

#### P1 · Pierwszy ekran i zakres norm

Tekst do wstawienia pod tytułem „Płytki ISO”:

> Odczytaj oznaczenie płytki i oprawki tokarskiej. Sprawdź, jak materiał części, kształt ostrza i warunki obróbki wpływają na dobór płytki.

Dwa krótkie odsyłacze tekstowe, ten sam pomarańczowy akcent co na rysunkach. „Mam kod płytki” prowadzi do 05.01, a „Znam materiał części” do 05.04. Po pierwszym wyborze zasugerować 05.06, po drugim 05.05. W ścieżce tokarskiej po rozpoznaniu materiału i rodzaju operacji przejść przez 05.02, 05.03 i dobór gatunku. Przed zamówieniem sprawdzić zgodność gniazda w katalogu dostawcy. Nie obiecywać jej na podstawie wspólnego fragmentu kodu.

- ISO 1832 porządkuje oznaczenia płytek. Kod CNMG 120408 sam nie wskazuje kompletnego gatunku handlowego ani wszystkich cech łamacza. W opisie 05.02 umieścić normę przy oznaczeniach geometrii. Zależności chropowatości od posuwu wymagają oddzielnego źródła.
- ISO 5608 dotyczy określonej rodziny oprawek i kaset o prostokątnym trzonku. Nie rozszerzać dekodera automatycznie na wszystkie wytaczaki. Rozróżnić oznaczenie kształtu płytki od pozycji opisującej mocowanie w oprawce.
- ISO 513 dotyczy zastosowań twardych materiałów skrawających. Litera pomaga powiązać zastosowanie narzędzia z obrabianym materiałem. Nie zastępuje oznaczenia gatunku stali. Skala P01–P50 na miniaturze 05.04 pokazuje tylko jedną grupę. Zastąpić ją sześcioma polami z literą i nazwą. Kolor pomocniczy. Skalę pozostawić w rozwinięciu z wyjaśnieniem, co znaczy numer.

#### Teksty kart gotowe do podmiany i korekty ilustracji

| Karta | Proponowany opis | Rysunek i kryterium odbioru |
|---|---|---|
| 05.01 | Rozłóż CNMG 120408 na części. Sprawdź w dekoderze kształt, wymiary i promień naroża płytki. | Widok z góry i przekrój dobrze pokazują różne wymiary. Dodać odpowiadający im fragment kodu. Jeżeli przekrój ilustruje dodatni kąt przyłożenia, podpisać go jako ogólny lub dopasować do N = 0°. |
| 05.02 | Porównaj kształty płytek. Sprawdź, jak promień naroża i posuw wpływają na teoretyczną wysokość nierówności. | Zmienić „lepszy dostęp, mniej drgań” na „łatwiejszy dostęp do profilu”. Drgania zależą też od sztywności, wysięgu i parametrów. C i W mają tu po 80°, więc nie sugerować ścisłego rankingu. |
| 05.03 | Zobacz, jak łamacz zwija wiór. Odczytaj z wykresu, przy jakim posuwie i jakiej głębokości skrawania pracuje. | Zachować porównanie dwóch przekrojów. Na liście zrezygnować z numeracji wymagającej legendy poza miniaturą. „Fazka” zastąpić opisem rzeczywistej powierzchni, po sprawdzeniu geometrii w artykule. |
| 05.04 | Do której grupy należy materiał części? Porównaj P, M, K, N, S i H, zanim wybierzesz gatunek płytki. | Sześć pól, np. P — stale, M — stale nierdzewne, K — żeliwa, N — metale nieżelazne, S — nadstopy żaroodporne i tytan, H — materiały hartowane. Oznaczyć jako przykłady. |
| 05.05 | Sprawdź, co tworzy gatunek płytki i czym różnią się powłoki CVD i PVD. | Rysunek zestawia kilka warstw CVD z cienką PVD. Dodać „Przykładowe powłoki”. PVD również może być wielowarstwowa. Zakresy temperatur opisać jako temperatury nanoszenia i potwierdzić dla pokazanych technologii. |
| 05.06 | Odczytaj PCLNR 2525M12. Sprawdź sposób mocowania płytki, kierunek pracy i wymiary trzonka. | Wyeksponować przekrój trzonka i wymiary 25 × 25 mm. Numerowane odnośniki zostawić w pełnym schemacie. |

Korekta gramatyczna w 05.02 przy zachowaniu starej wersji brzmi „ze wzorem”. W 05.01 i 05.06 usunąć powtarzające się „co znaczy każdy znak”. Zamiast sześciu identycznych wezwań „Czytaj” można pozostawić klikalny tytuł i jedną dyskretną strzałkę, z widocznym obrysem fokusu całej karty.

#### Faktyczny test filtrów i dostępności

| Czynność na komputerze | Wynik |
|---|---|
| Wejście bez filtrów | 6 kart, 5 podstawowych, 1 średnia, poziom zaawansowany nieaktywny |
| Frezowanie | 05.04 i 05.05, po jednej na poziom |
| Frezowanie i poziom średni | Tylko 05.05. Licznik przy „frezowanie” zmienia się na 1, przy „każdy” dla poziomu pozostaje 2 |
| Wyczyść | Oba pola wracają do 6 |
| Wiercenie, potem Wyczyść | 05.04 i 05.05, następnie ponownie 6 |

Liczniki w polach uwzględniają drugi filtr. Dodać obok resetu komunikat „Wyświetlono 1 z 6”, dostępny również dla czytnika ekranu. Toczenie (6) potwierdzono w opcjach i metadanych. Bez osobnego kliknięcia tego wariantu. W drzewie dostępności linki zawierają cały opis i metadane, a przy łamaczu występuje także lista objaśnień. Nazwę linku oprzeć na tytule, opis podać osobno. Odsłuch czytnikiem pozostaje otwarty.

Na komputerze trzy kolumny. Drobne symbole i długie podpisy konkurują z tytułem. Wyrównać dolny odsyłacz w obrębie rzędu. Przy 320, 360 i 390 px sprawdzić układ jednokolumnowy, zawijanie filtrów, czytelność liter i brak poziomego przewijania przy powiększeniu. Na telefonie istotne informacje muszą być także w tekście. To kryteria odbioru, bez testu urządzenia.

#### Granice i rozwój

Na liście nie ma aktywnego modelu 3D, wzoru obliczeniowego ani programu NC. Sprawdzono sumy i filtrowanie. Dekodery, modele i obliczenia wewnątrz kart wymagają osobnych prób. Aby uniknąć dubli, 05.01 wyjaśnia kod, 05.02 skutki wyboru geometrii, 05.03 obszar pracy łamacza, a dział Proces skrawania mechanizm tworzenia wióra. Z 05.06 wrócić do [noża zewnętrznego](https://gcat.pl/technologia/narzedzia/noz-tokarski-zewnetrzny). Kod producenta sprawdzać w kartach produktowych.

Dla frezowania wynik ogranicza się do dwóch tekstów przekrojowych. Dodać odsyłacz do [głowicy frezowej](https://gcat.pl/technologia/narzedzia/glowica-frezowa) z pytaniem „Która płytka pasuje do gniazda?”. W przyszłości osobny przykład frezarski. W obecnym symulatorze GCat planować porównanie dostępu dwóch naroży do tego samego konturu dopiero po potwierdzeniu obsługi geometrii i kompensacji. Sam tor punktu nie dowodzi braku kolizji oprawki. Wiercenie pozostawić otwarte. Bez zmian w repozytorium i publikacji.

#### Pytania i zatwierdzone decyzje

1. Jak nazwać katalog? A Płytki ISO · B Płytki ISO i oprawki tokarskie · C Oznaczenia narzędzi. **A z rozszerzonym opisem** zachowuje krótką nawigację i ujawnia oprawki.
2. Jak ułożyć naukę? A zmienić adresy · B dwie drogi do obecnych kart · C wyłącznie filtry. **B** odpowiada dwóm różnym zadaniom operatora.
3. Jak rozwinąć frezowanie? A dopisać tag wszystkim kartom · B powielić artykuły · C link do głowicy i przykład gniazda. **C** zachowuje wiarygodność filtrów.

#### Źródła

- Publiczne zakresy norm, zakładki Abstract bez paginacji — [ISO 1832:2017](https://www.iso.org/standard/69202.html), [ISO 513:2012](https://www.iso.org/standard/59932.html), [ISO 5608:2012](https://www.iso.org/standard/60180.html). Bez dostępu do pełnych tablic norm.
- [Sandvik Coromant, External turning, sekcja o kształcie płytki](https://www.sandvik.coromant.com/en-us/knowledge/general-turning/external-turning) — dostęp i wytrzymałość naroża, HTML bez paginacji.
- [Sandvik Coromant, Heat resistant super alloys, PDF s. 60](https://cdn.sandvik.coromant.com/files/sitecollectiondocuments/downloads/global/technical%20guides/en-gb/c-2920-034.pdf#page=60) — GC1030 jako udokumentowany przykład wielowarstwowego PVD.

Następny raport **05.01 — Oznaczenie płytek tokarskich (ISO 1832)**. Rozpocząć od porównania dekodera CNMG 120408 z rysunkiem i kartą katalogową.

[Powrót do planu](#decyzje) · [Rejestr zadań](#rejestr)

---

<a id="raport-05-01"></a>

## Źródło 05.01

GCat-05-01-Oznaczenie-plytek-tokarskich.md

### GCat · 05.01 · Oznaczenie płytek tokarskich (ISO 1832)

18 grudnia 2026 · [Oznaczenie płytek tokarskich (ISO 1832)](https://gcat.pl/technologia/plytki-iso/oznaczenie-plytek-tokarskich) · [MDX f689e956](https://github.com/mtkittles/GCat/blob/main/content/technologia/plytki-iso/oznaczenie-plytek-tokarskich.mdx) · order 10 · szkic

**P1 · Błąd odtworzony w serwisie.** W „Złóż kod płytki” zmieniłem C na T, pozostawiając N, M + G, ⌀12,7, 04 i 08. Pod trójkątem widnieje długość 22,0 mm, obok **TNMG 210408**. Tekst lekcji i tabela Sandvik podają **TNMG 220408**. Uczeń może przepisać błędny kod do zamówienia. Do korekty wyłączyć generowanie niezweryfikowanych kombinacji.

#### Co sprawdziłem

W przeglądarce potwierdziłem sześć adresów katalogu w kolejności z raportu 05 (stopka katalogu 37c8d6e). Pierwsze cztery pozycje mają w MDX order 10, 20, 30, 40. Oddzielny dekoder po kliknięciu 08 prawidłowo zaznacza naroże i podaje 0,8 mm. Obejrzałem oba rysunki 2D na komputerze. Nie testowałem telefonu, czytnika, renderowania WebGL ani wykonania programu. Poniższe wyjaśnienie przyczyny to wniosek z wyniku i rachunku, bez potwierdzenia implementacji.

#### Rachunek i test regresji

| Przypadek | Rachunek w mm | Oczekiwanie |
|---|---|---|
| C, D, V | d/sin ε dla 12,7/80°, 9,525/55°, 9,525/35° daje ok. 12,896, 11,628, 16,606 | symbole 12, 11, 16 z przykładów |
| T | 12,7√3 = 21,997045… | 22 według katalogu. Obcięcie daje 21 |
| CNMG 432 | 4/8, 3/16 i 2/64 cala × 25,4 dają 12,7, 4,7625 i 0,79375 | odpowiednik 120408, RE nominalne 0,8 w karcie metrycznej |

Wzór dla rombu dotyczy boku teoretycznego z ostrymi wierzchołkami. Sandvik podaje dla CNMG 120408-WF długość efektywną LE 12,1 mm. Rozdzielić te pojęcia. Zwykłe zaokrąglenie zepsuje C (13 zamiast 12). Symbol pobierać z tabeli kształt × wymiar nominalny. Bez rekordu pokazać „Sprawdź wymiar w katalogu”. Po poprawce sprawdzić T → C → T, WNMG 080408, rozmiary pośrednie T3 i okrągłe R osobno. Sam poprawny symbol nie potwierdza dostępności wykonania.

#### Tekst gotowy do podmiany

- **Wstęp.** „Na pudełku znajdziesz np. CNMG 120408. C oznacza romb 80°, N oznacza kąt przyłożenia płytki 0°, M określa tolerancje, a G oznacza otwór walcowy i łamacz po obu stronach. Kolejne trzy pola opisują wielkość, grubość i naroże. Sprawdź w katalogu oprawki, czy producent przewidział ten typ i rozmiar płytki.” Usuwa dwa uogólnienia o każdej płytce i czterech literach kształtu.
- **Pozycja 3.** „Klasa określa dopuszczalne odchyłki wymiarów d, s i m. Ich wartości odczytaj dla danego kształtu i rozmiaru.” Dodać wymiar m na osobnym szkicu bazowania. Technologię szlifowania opisać jako przykład producenta. Nie wywodzić jej bezwarunkowo z litery.
- **Pozycja 5 i przykład.** „Długość boku pozwala oszacować rozmiar. Symbol sprawdź w tabeli dla danego kształtu. Dla trójkąta o średnicy okręgu wpisanego 12,7 mm jest to 22.” Usunąć regułę obcinania także w podpisie interakcji.
- **Dopisek producenta.** Usunąć numer 10. ISO 1832 przewiduje pozycję ⑩ dla wymiaru przygotowania krawędzi w określonych płytkach z nakładkami. „W zapisie CNMG 120408-XM 2515 producent oznaczył geometrię przez XM, a gatunek przez 2515. Zakres posuwu odczytaj z karty tego wykonania.” Zamiast „ta sama płytka” użyć „odpowiadające sobie oznaczenia wymiarowe”. Tabele oznaczyć jako wybór. Pełnej listy tolerancji, pogłębień i wyjątków M0 nie potwierdza sam spis treści normy.
- **Język.** „Model poniżej składa płytkę” → „Zmień kształt płytki i obejrzyj jej naroże”. „Łamacz zwija i łamie” → „Łamacz ułatwia zwijanie i łamanie wióra w określonym zakresie posuwu i głębokości”.

#### Rysunki, nauka i symulator

Rysunek wymiarowy ma pochylone boki i ostry wierzchołek obwiedziony kółkiem. Po CNMG początkujący może odczytać z niego dodatni α. Podpisać „przykład płytki pozytywowej”, dodać przełącznik N/C i powiększony rzeczywisty łuk z linią promieniową. Zachować pomarańczowe wyróżnienie. Model ma stałe wymiary poglądowe według podpisu, więc oddzielić go od wyniku konfiguratora. Na 360 i 390 px sprawdzić czytelność l/d, zawijanie kodu bez rozdzielania par, przewijanie tabel i dostęp do opisu bez obracania 3D.

Najpierw dekoder i sprawdzenie oprawki, dalej 05.02 i 05.03. Rozwinąć ANSI na żądanie. Zamiast drugiej definicji ostrza dać [Geometrię ostrza](https://gcat.pl/technologia/narzedzia/geometria-ostrza) i [dobór oprawki](https://gcat.pl/technologia/plytki-iso/oznaczenie-oprawek-iso-5608). W obecnym symulatorze tokarki wykorzystać [program z 04.15](https://gcat.pl/technologia/narzedzia/noz-tokarski-zewnetrzny). Porównać komentarz T0101 (NOZ CNMG 120408) z 120404 i bez komentarza. Sprawdzić osobno grafikę oraz tor z aktywną kompensacją. Komentarz w GCat nie jest poleceniem ustawienia korekcji na obrabiarce. Na maszynie zweryfikować promień i orientację według instrukcji sterowania.

#### Decyzje zatwierdzone w audycie

1. Jak liczyć symbol? A obcięcie, B zaokrąglenie, C tabela nominalna. **C**, bo A i B zawodzą dla różnych kształtów.
2. Co pokazać najpierw? A pełną normę, B dekoder jednego przykładu, C sam model. **B**, bo od razu łączy 08 z wymiarem.
3. Jak uczyć korekcji? A powtórzyć program, B odsyłać do 04.15 z zadaniem, C pominąć. **B**, bo jeden program wystarczy do porównania.

#### Źródła

- [Sandvik, katalog, PDF s. 26, TNMG](https://cdn.sandvik.coromant.com/files/sitecollectiondocuments/downloads/ru/catalogues/sandvik_katalog.pdf#page=26) i [Latest cutting tools, PDF s. 14, CNMG](https://epublications.sandvik.coromant.com/frontend/catalogs/1249041/1/pdf/complete.pdf#page=14).
- [Sandvik CNMG 12 04 08-XM 2515, ISO/ANSI](https://www.sandvik.coromant.com/en-gb/product-details?c=CNMG+12+04+08-XM++++2515&m=8933484), HTML bez paginacji.
- [ISO 1832:2017, podgląd, s. iii oraz rozdz. 4–5](https://cdn.standards.iteh.ai/samples/69202/2c2fc914eec64de0a093ca7175749223/ISO-1832-2017.pdf#page=3). Załącznik A, s. 20 i B, s. 22 wskazano według spisu treści. Nie potwierdzono pełnych tabel.

Następny temat → [Kształt płytki i promień naroża](https://gcat.pl/technologia/plytki-iso/ksztalt-i-promien-naroza).

[Powrót do planu](#decyzje) · [Rejestr zadań](#rejestr)

---

<a id="raport-05-02"></a>

## Źródło 05.02

GCat-05-02-Ksztalt-i-promien-naroza.md

### GCat · 05.02 · Kształt płytki i promień naroża

18 grudnia 2026 · [Kształt płytki i promień naroża](https://gcat.pl/technologia/plytki-iso/ksztalt-i-promien-naroza) · [MDX c256b5c3](https://github.com/mtkittles/GCat/blob/main/content/technologia/plytki-iso/ksztalt-i-promien-naroza.mdx) · order 20 · szkic

**P1 · Kalkulator podaje wynik poza zakresem modelu.** W przeglądarce ustawiłem klawiaturą f = 0,50 mm/obr oraz rε = 0,20 mm. Otrzymałem 156,25 µm bez ostrzeżenia przy wyniku. Arytmetyka odpowiada wzorowi, ale odległość kolejnych śladów przekracza średnicę 0,40 mm. Dwa łuki o tym promieniu nie wyznaczają już wspólnego wierzchołka. Rzeczywisty profil zależy też od prostych odcinków krawędzi i ustawienia noża.

#### Obliczenia i poprawka do wdrożenia

„Dla zwykłego zaokrąglonego naroża i małego posuwu względem promienia wysokość śladu można oszacować ze wzoru h ≈ 1000 f²/(8rε). Wynik w µm opisuje idealny profil geometryczny. Nie porównuj go bezpośrednio z Ra na rysunku. Dla płytki wiper skorzystaj z danych producenta.” Umieścić **przed** suwakiem i usunąć powtórzenie na końcu.

Niezależna kontrola z twierdzenia Pitagorasa dla dwóch jednakowych łuków daje h = 1000[rε − √(rε² − f²/4)]. Wymaga f ≤ 2rε i punktu przecięcia na obu rzeczywistych łukach. To dodatkowe ograniczenie, a nie gwarancja prawidłowej obróbki.

| rε [mm] przy f = 0,20 mm/obr | Przybliżenie [µm] | Model dwóch łuków [µm] |
|---:|---:|---:|
| 0,4 | 12,50 | 12,70 |
| 0,8 | 6,25 | 6,27 |
| 1,2 | 4,17 | 4,17 |

Przykłady z MDX i przeliczenie mm → µm są prawidłowe w przybliżeniu. Dla h = 3,2 µm, rε = 0,8 mm wychodzi 0,1431 mm/obr, po zaokrągleniu 0,14. Podwojenie rε daje mnożnik √2. Użyć znaku ≈ także przy odwróceniu wzoru. Gdy f ≥ 2rε, dla celów dydaktycznych ukryć sugestię liczbową i pokazać „Osiągnięto granicę modelu łuków. Zmniejsz posuw lub zwiększ promień”. Przy równości łuki są styczne. Sprawdzić f = 0,39 / 0,40 / 0,41 przy rε = 0,20 oraz powrót do wartości domyślnych. Blisko granicy pokazać różnicę między modelami.

#### Kontur i wizualizacja

W płaszczyźnie odniesienia κ′r = 180° − κr − ε. Dla przyjętych kątów C/L, D/J i V/J rachunki 5°, 32°, 52° są poprawne. **Test w serwisie** D/J przy β = 30° pokazuje zapas 2°. Przy 32° widziałem „kolizja” i czerwony opis wcinania się krawędzi. W idealnym modelu przy równości znika luz. Dopiero przekroczenie oznacza przecięcie. Ostrzeżenie zachować, rozróżnić komunikaty.

> Zmierz nachylenie β względem osi wałka. Gdy β jest mniejsze od κ′r, pozostaje zapas kątowy. Przy równości krawędź pomocnicza przylega do stoku. Powyżej tej granicy wchodzi w materiał. Dla V/J wartość 52° oznacza brak luzu. Dopuszczalny kąt kopiowania odczytaj dla kompletnego narzędzia.

Usunąć „do 52°”. Dodać na rysunku linię odniesienia osi, wartość Δ = κ′r − β i stan tekstowy pod grafiką. Czerwony komunikat przy 32° dochodzi do prawego brzegu. Rysunek śladów czytelnie porównuje dwa promienie przy tym samym f. Dodać „schemat, skala pionowa powiększona” i wartości liczbowe powiązane z suwakiem. Na 360/390 px sprawdzić etykiety, zatrzymanie animacji, powiększenie i odczyt wartości. Drzewo dostępności zwróciło indeksy 45 i 0 przy wartościach 0,50 i 0,20. Zapewnić aria-valuetext z jednostką. Nie wykonano testu czytnikiem ani na telefonie.

#### Kolejność i redakcja

1. „W kodzie VBMT 160404 litera V oznacza romb 35°, a końcowe 04 oznacza promień 0,4 mm. Najpierw sprawdź, czy nóż zmieści się w konturze. Potem dobierz promień do głębokości skrawania, posuwu i sztywności zamocowania.” Odwołać do [05.01](https://gcat.pl/technologia/plytki-iso/oznaczenie-plytek-tokarskich) zamiast ponownie uczyć wszystkich pozycji. Nie uogólniać końcówki na R i symbole opcjonalne.
2. Przenieść animację po liście kształtów. „Wybierz największy kąt naroża, który zapewnia dostęp do profilu z wymaganym zapasem.” Zamiast „jednym nożem nie toczy” dać „Przy stopniu sprawdź, czy wybrana oprawka pozwala obrobić średnicę i czoło”. Osiem naroży S wymaga obu dostępnych stron. Koszt zależy od ceny i liczby użytecznych naroży. Ograniczenie trójkąta z dźwignią przypisać konkretnej rodzinie po sprawdzeniu katalogu. Nie potwierdzono go dla każdej oprawki.
3. „Na początek wybierz rε nie większe niż ap. Przy większym zagłębieniu zmienia się kierunek obciążenia i może wzrosnąć udział składowej osiowej. Sprawdź zakres pracy łamacza.” Nie obiecywać spadku bezwzględnej siły promieniowej. „Za duży promień może sprzyjać ugięciu smukłego wałka”. Szczegółową diagnostykę wióra przenieść do [05.03](https://gcat.pl/technologia/plytki-iso/lamacze-wiora).
4. Dekoder otwiera VBMT, a panel modelu pokazuje CNMG 120408. Podpisać różnicę przed modelem. B oznacza 5°, N oznacza 0°. Dla R nie prezentować stałego kąta naroża. Kontrola panelu i podpisu nie obejmowała geometrii WebGL.

Brak pełnego G-kodu. Przy zmianie płytki zalecić pomiar i sprawdzenie korekcji, bez automatycznego dodawania różnicy promieni do X. W obecnym symulatorze tokarki powtórzyć profil z 04.15 przy R0,4 i R0,8. Porównać łuk i fazę przy tej samej orientacji i G41/G42 dobranym do toru. Symulacja toru nie potwierdzi drgań, chropowatości ani prześwitu korpusu. Nie uruchamiano programu.

#### Decyzje zatwierdzone w audycie

1. Jak prezentować h? A wyłącznie wzór, B wzór z granicą i rozwijanym porównaniem, C przeliczyć na Ra. **B**, bo pokazuje zakres przybliżenia.
2. Jak oznaczyć równość kątów? A luz, B brak luzu, C przecięcie. **B**, bo odróżnia styk od przekroczenia.
3. Co otwiera lekcję? A profil części, B tabela klas, C rozbudowany model. **A**, bo dostęp do konturu warunkuje wybór kształtu.

#### Źródła

- [Mitsubishi Materials, Technical Data, PDF s. 15](https://data.mmc-carbide.com/2816/9575/0601/catalog_c010a_technical_data.pdf#page=15), Formulas for Turning, wersja calowa. Porównanie z geometrią łuków jest obliczeniem własnym.
- Sandvik Coromant, [Turning insert nose radius oraz Depth of cut and cutting forces](https://www.sandvik.coromant.com/en-us/knowledge/general-turning/how-to-choose-correct-turning-insert) i [Profile turning, Insert shape](https://www.sandvik.coromant.com/en-us/knowledge/general-turning/external-turning), HTML bez paginacji. Nie sprawdzono pełnej normy ISO 5608 ani dopuszczalnych kątów konkretnych oprawek.

Następny temat → [Łamacze wióra](https://gcat.pl/technologia/plytki-iso/lamacze-wiora).

[Powrót do planu](#decyzje) · [Rejestr zadań](#rejestr)

---

<a id="raport-05-03"></a>

## Źródło 05.03

GCat-05-03-Lamacze-wiora.md

### GCat · 05.03 · Łamacze wióra

18 grudnia 2026 · [Łamacze wióra](https://gcat.pl/technologia/plytki-iso/lamacze-wiora) · [MDX 307eb18e](https://github.com/mtkittles/GCat/blob/main/content/technologia/plytki-iso/lamacze-wiora.mdx) · order 30 · szkic

**P1 · Najpierw zatrzymanie maszyny, potem diagnoza.** Przy objawie „długi wiór owija się wokół noża” lekcja przechodzi od razu do zwiększania posuwu. Przed tabelą i przed poradami umieścić jeden widoczny komunikat, do którego prowadzi odsyłacz z animacji.

> Gdy wiór owija się wokół detalu lub narzędzia, zatrzymaj obróbkę zgodnie z instrukcją maszyny. Poczekaj na całkowite ustanie ruchu i zabezpiecz maszynę przed ponownym uruchomieniem zgodnie z procedurą stanowiska. Nie chwytaj wiórów ręką. Do ich usuwania użyj przeznaczonego do tego przyrządu. Dopiero potem sprawdź ostrze i parametry.

#### Co pokazuje przykład liczbowy

**P1 · Zmienić podpis wzoru i legendę.** „Na prostym odcinku głównej krawędzi grubość warstwy skrawanej przed odkształceniem wynosi h = f · sin κr. Posuw f podaj w mm/obr, kąt przystawienia κr w stopniach, a h w mm. Po odkształceniu i spłynięciu po płytce wiór może mieć inną grubość. Gdy skrawa głównie zaokrąglone naroże, grubość warstwy zmienia się wzdłuż łuku.” W 05.02 h oznacza wysokość śladu w µm. W obu kartach wyświetlać nazwę wielkości obok wyniku.

| Kontrola własna | Wynik | Znaczenie |
|---|---:|---|
| 0,20 · sin 95° | 0,19924 mm | w zaokrągleniu 0,20 |
| 0,20 · sin 45° | 0,14142 mm | spadek o 29,02% względem 95° |
| 0,20 / sin 45° | 0,28284 mm/obr | cel dokładnie 0,20 mm |
| 0,19924 / sin 45° | 0,28177 mm/obr | odtworzenie warunku 95° |

Rachunek w artykule jest poprawny po zaokrągleniu. Zmienić „trzeba zwiększyć posuw” na „Z rachunku wychodzi około 0,28 mm/obr. Przed zmianą sprawdź obszar f–ap dla tej płytki, materiał, obciążenie i wymaganą jakość powierzchni. Jeżeli posuw musi pozostać mały, rozważ inną geometrię”. Przy stałym promieniu przejście z 0,20 na 0,28 zwiększa teoretyczną wysokość śladu 1,96 raza w modelu z 05.02. To koszt zmiany, który warto pokazać operatorowi.

„Mniejszy kąt daje cieńszy wiór” ograniczyć do zakresu do 90°. Przy przejściu 95° → 90° sinus rośnie. Oznaczenia L i D opisać jako symbole stylu oprawki, by nie mylić D z rombem 55°. Zgodność obu gniazd z jedną płytką wymaga konkretnych kart narzędzi. Przykład pozostawić jako porównanie kątów.

#### Tekst i źródła branżowe

- **Wstęp.** „Łamacz to fragment powierzchni natarcia, który pomaga zwijać i łamać wiór. O skuteczności decydują również materiał, posuw i głębokość skrawania. W oznaczeniu CNMG 120408-MP dopisek MP identyfikuje geometrię w systemie producenta.” Na przekroju wyróżnić pas przy krawędzi, rowek i ściankę jako przykład. Angielskie land opisać jako „pas przy krawędzi”, a jego nachylenie wskazać na danym rysunku.
- **Mechanizm.** „Wiór wygina się w rowku. Może pęknąć samoczynnie albo po zetknięciu z narzędziem lub detalem.” Usunąć wyjaśnienie samym ciężarem. Zamiast obietnicy redukcji drgań napisać „Dobrze dobrana geometria ułatwia odprowadzanie wiórów i może zmniejszyć opory skrawania”.
- **Tabela Mitsubishi.** Nagłówek „Przykłady wiórów ze stali według Mitsubishi Materials”. W B źródło podaje długość ponad 50 mm, a w C poniżej 50 mm. Nie przypisywać dokładnie 50 mm do B. Zamiast „zwój 50 mm” napisać „długi, regularnie zwinięty wiór o długości ponad 50 mm”. C i D stykają się przy jednym zwoju, więc pokazać sylwetki. E to fragment krótszy niż zwój. Sklejenie i nadmierne obciążenie są możliwymi objawami, nie definicją typu. „Łamanie jest za twarde” → „Wiór rozpada się na bardzo krótkie odcinki. Sprawdź posuw i stan ostrza”.
- **Wiper.** Zdanie o trzech geometriach jest niepełne. Aktualna strona Sandvik wymienia także -WL. Podmiana „Przykłady geometrii wiper firmy Sandvik to -WL i -WF przy mniejszym posuwie lub głębokości, -WMX do szerokiego zakresu zastosowań i -WR, gdy potrzebna jest mocniejsza krawędź”. Oddzielić funkcję wygładzającą naroża od kontroli wióra na powierzchni natarcia.
- **Warunki.** „W przykładach Mitsubishi zakres skutecznego łamania zwykle zwęża się ze wzrostem prędkości. Skierowany strumień chłodziwa może poprawić kontrolę wióra. Efekt zależy m.in. od sposobu podania i materiału.” Usunąć bezwarunkowe twierdzenie o twardnieniu. Przy stałych f i κr prędkość nie zmienia geometrycznego h w podanym wzorze. Wpływ kąta natarcia opisać jako tendencję dla porównywalnych warunków.

#### Testy i układ lekcji

W przeglądarce obejrzałem trzy grafiki. Na przekroju znaczniki 1–3 są tylko po stronie zgrubnej, legenda jest dostępna tekstowo. Dodać te same odniesienia po lewej po wskazaniu pozycji. Dla łamacza średniego klawisze Home i End przestawiły suwak z wartości domyślnej 5 na 1 i 10. Opisy zmieniły się odpowiednio na wiór ciągły A–B i bardzo krótki E. Podpis wyjaśnia umowność skali. Przenieść „mały / średni / duży posuw, skala poglądowa” przy suwak i udostępnić tekst czytnikowi. Animacja prezentuje scenariusz, nie przewiduje rzeczywistej postaci wióra.

Mapa ma trzy nakładające się pomarańczowe prostokąty bez podziałki. Zachować jako schemat. Dodać „Zakresy mogą się pokrywać. Parametry odczytaj z karty płytki”. Wyróżniać obrys wybranej geometrii i podać jednostki f [mm/obr], ap [mm]. Nie dodawać pozornej skali katalogowej. Na 360 i 390 px sprawdzić opis pod rysunkiem, przełączniki, tabelę A–E i pauzę. Telefonu, czytnika i wszystkich kombinacji nie testowano. MDX nie zawiera modelu 3D ani programu NC.

Kolejność po 05.02 jest właściwa. Zacząć od obserwacji wióra, następnie pokazać przekrój, animację, mapę i obliczenie. Zachować jeden z dwóch identycznych odsyłaczy do [Grubości wióra](https://gcat.pl/technologia/obliczenia/grubosc-wiora). Link [Materiały obrabiane](https://gcat.pl/technologia/materialy/materialy-obrabiane?g=p&t=narzedzie) podpisywać „Przykład dla stali P”, bo zawiera filtr. Adresy sprawdzono w stronie, działania filtra nie badano. Dodać przejście do [grup materiałowych](https://gcat.pl/technologia/plytki-iso/grupy-materialowe-iso-513).

W obecnym symulatorze GCat użyć jednego przejścia wzdłużnego z 04.15 i porównać posuwy w trybie mm/obr właściwym dla wybranego sterowania. Zestawić wartości h obok toru. Kształt wióra pozostawić w animacji dydaktycznej. Nie wykonano testu sterowania ani próby skrawania.

#### Decyzje zatwierdzone w audycie

1. Jak zacząć diagnozę? A od zmiany f, B od bezpiecznego zatrzymania i obserwacji, C od wymiany płytki. **B**, bo najpierw trzeba wyeliminować kontakt z ruchem maszyny.
2. Jaka mapa? A poglądowa z linkiem do konkretnej karty, B uniwersalne wartości, C sama tabela. **A**, bo zakres zależy od wykonania.
3. Co pokazać po zmianie kąta? A tylko posuw, B tylko typ wióra, C grubość warstwy i wpływ posuwu na ślad. **C**, bo oba wymagania mogą prowadzić do różnych decyzji.

#### Źródła

- [Mitsubishi Materials, Technical Data, PDF s. 8](https://data.mmc-carbide.com/5916/5837/2554/catalog_c009b_r_technical_data.pdf#page=8), Chip Control for Turning, typy A–E i wpływ prędkości. [Functions of chip breakers](https://www.mmc-carbide.com/permanent/courses/75/functions-of-chip-breakers.html), HTML.
- [Sandvik, Turning wiper geometry](https://www.sandvik.coromant.com/en-us/knowledge/general-turning/how-to-choose-correct-turning-insert) oraz [CoroTurn TR, precyzyjne chłodzenie](https://www.sandvik.coromant.com/en-us/tools/turning-tools/external-turning-tools/coroturn-tr), HTML bez paginacji.
- [Seco, zależność h od kąta, wprowadzenie z przykładem toczenia](https://www.secotools.com/article/the_role_of_average_chip_thickness_in_milling_oper_22d4386?language=en), HTML. [Karpat i Özel, PDF s. 3](https://coewww.rutgers.edu/marl/pdf/2008_karpat-ozel-IJMMM.pdf#page=3), zmienność grubości przy zaokrągleniu.
- [CCOHS, Metalworking Machines – Lathes, PDF s. 2](https://www.ccohs.ca/oshanswers/safety_haz/metalworking/lathes.pdf#page=2), usuwanie wiórów po zatrzymaniu. Procedury konkretnej obrabiarki pozostają nadrzędne.

Następny temat → [Grupy materiałowe P, M, K, N, S, H](https://gcat.pl/technologia/plytki-iso/grupy-materialowe-iso-513).

[Powrót do planu](#decyzje) · [Rejestr zadań](#rejestr)

---

<a id="raport-05-04"></a>

## Źródło 05.04

GCat-05-04-Grupy-materialowe-ISO-513.md

### GCat · 05.04 · Grupy materiałowe P, M, K, N, S, H

18 grudnia 2026 · [Grupy materiałowe P, M, K, N, S, H](https://gcat.pl/technologia/plytki-iso/grupy-materialowe-iso-513) · [MDX 3c787568](https://github.com/mtkittles/GCat/blob/main/content/technologia/plytki-iso/grupy-materialowe-iso-513.mdx) · order 40 · szkic

#### P1 · Przykład wyboru przed tabelami

> Masz wałek ze stali konstrukcyjnej. Sprawdź gatunek, stan po obróbce cieplnej i twardość. Dla typowej stali niehartowanej zacznij od P. Następnie ustal, czy ostrze skrawa bez przerw i czy detal jest sztywno zamocowany. Dopiero wtedy porównaj zakresy zastosowania płytek w katalogu.

ISO 513 klasyfikuje zastosowania materiałów narzędziowych. Wstęp „ISO 513 dzieli materiały obrabiane” zmienić na „Litera wskazuje główną grupę zastosowania narzędzia. Kolor pomaga ją rozpoznać”. Zachować sześć kolorów z literami. W M zawęzić „staliwo” do odpowiednich odmian nierdzewnych. W P doprecyzować wyłączenie również stali duplex wskazanych w M. Nie powtarzać listy gatunków z [Materiałów](https://gcat.pl/technologia/materialy/materialy-obrabiane). Filtr g=p w drugim odsyłaczu podpisać „Narzędzia do stali P”.

**Usunąć sugestię sprzeczności między ISCAR a Sandvik.** Tabela ISCAR w Drilling Handbook umieszcza pozycje 12–13 przed M, a austenityczne i duplex pod 14. „W tej tabeli ISCAR stal ferrytyczna lub martenzytyczna ma numer 12 albo 13, a austenityczna i duplex numer 14. Numery wierszy nie są oznaczeniami zastosowania typu P10. W systemie Sandvik spotkasz np. P5 dla niehartowanej stali nierdzewnej ferrytycznej lub martenzytycznej”. P5 i P05 pokazać obok siebie z nazwą systemu. M1/M2 sprawdzić w przywoływanym wydaniu przed utrwaleniem skrótów.

Przy H usunąć automatyczne przejście po hartowaniu. „Sprawdź twardość po obróbce cieplnej oraz zakres podany dla konkretnego narzędzia”. Obecne 45–65 HRC i próg około 48 HRC pozostawiają niejasność w zakresie 45–48. Nie potwierdzono jednej granicy normatywnej ani uniwersalnego przedziału HB. „Większa ciągliwość” zastąpić w opisie kierunku skali przez „większa odporność ostrza na wykruszenia w trudniejszych warunkach”. Podkreślić tendencję i możliwość nakładania się zakresów.

#### P1 · Rachunek i wykres

Przy ap = 3 mm, f = 0,2 mm/obr i vc = 120 m/min wydajność wynosi 72 cm³/min. Fc ≈ ap · f · kc. Moc na ostrzu Pc = Fc · vc / 60 000. Dla sprawności napędu η = 0,8 wymagana moc na wejściu Pwe = Pc / η. MMC stosuje symbol Pc także w formule ze sprawnością. Rozróżnienie w GCat zapobiegnie podwójnemu uwzględnieniu strat.

| Przykład | kc [N/mm²] | Fc [N] | Pc [kW] | Pwe [kW] |
|---|---:|---:|---:|---:|
| Stal Rm 520 MPa | 3100 | 1860 | 3,72 | 4,65 |
| Żeliwo szare 200 HB | 1800 | 1080 | 2,16 | 2,70 |

Różnica 100 · (1 − 1800/3100) = 41,94%. „Około 40%” jest poprawne dla tej pary przy tych samych założeniach. Dane żeliwa przeliczono z MDX, odczyt angielskiej tabeli PDF urwał się przed tym wierszem. Zostawić tu wynik i przenieść wyprowadzenie do [Mocy i momentu](https://gcat.pl/technologia/obliczenia/moc-i-moment).

> kc1 jest wartością odniesienia właściwej siły skrawania dla grubości warstwy skrawanej 1 mm i przekroju 1 mm² w warunkach tabeli. Do obliczeń dobierz kc dla swoich warunków. W modelu z dodatnim wykładnikiem mc cieńsza warstwa zwiększa kc, choć całkowita siła może maleć.

ISCAR ITA podaje dla pozycji 36–37 wartości 1700 i 2110, a Drilling Handbook 1160 i 1245 N/mm². **Zachować pierwszą parę z nazwą wydania.** Nie mieszać wykładników ani tabel. Dla N odróżnić metale 700–800 od niemetali 29–30 z wartością 200 w drugim źródle. Sprawdzić, czy rysunek uwzględnia niemetale. Podpisać grupę S „Nadstopy i tytan”. Dodać pod wykresem rozwijane min–max z numerami wierszy. H 4500–4700 potwierdzone w podręczniku.

#### Przebieg i odbiór

W katalogu serwisu 37c8d6e sześć adresów odpowiada sześciu slugom MDX w kolejności 10–60. Na komputerze sprawdzono strukturę trzech rysunków, podpisy i przyciski. Z P25 po wyborze H otrzymano H25, po +5 H30, po sześciu użyciach −5 H01. Ostatni krok ma wartość 4. Podpisać „Poprzedni numer” i „Następny numer”. Pojedynczy wybór grupy przedstawić jako grupę przycisków radiowych zamiast sześciu pól wyboru. Połączyć statyczną skalę P i interaktywną w jeden widok. W miniaturze pokazać sześć liter.

Na 360 i 390 px przenieść opis pod skalę, rozdzielić wzory na osobne wiersze i sprawdzić czytelność jednostek. Zrzut przekroczył limit czasu. Kontrast, przeciąganie, telefon, czytnik i wszystkie kombinacje pozostają otwarte. Brak modelu 3D i G-kodu w MDX. W obecnym symulatorze GCat planować jednakowy tor toczenia dla obu przypadków z wynikiem obliczonym obok. Tor nie potwierdzi mocy. Do frezowania dodać przejście do [głowicy](https://gcat.pl/technologia/narzedzia/glowica-frezowa) z pytaniem o posuw na ząb.

#### Decyzje zatwierdzone

1. Jak zacząć? A od tabeli, B od wałka i jego stanu, C od mocy. **B** uczy wyboru przed obliczeniami.
2. Jak opisać posuwy? A nastawy, B interpolacja, C przykłady P01 i P50. **C**. ISO/TR 11255 §4.2.1 zestawia 0,06 i 1,2 mm/obr z warunkami toczenia P. Samo mocowanie w kłach nie dowodzi sztywności. Przykłady 0,1 i 0,4 traktować jakościowo.
3. Jak pokazać kc1? A jedno wskazane wydanie i zakres wierszy, B średnia wydawnictw, C sama litera. **A** pozwala odtworzyć wynik.

#### Źródła i ograniczenia

- [ISCAR ITA, PDF s. 127](https://www.iscar.com/ITC/UserGuide/ITA_USER_GUIDE_CalculatorsTechnical.pdf#page=127) oraz [Drilling Handbook, s. 320, widok 322](https://www.iscar.com/Catalogs/Publication/english_1/Drilling_Handbook/Drilling_Handbook_flipview/files/basic-html/page322.html).
- [Mitsubishi Materials, PDF s. 15](https://data.mmc-carbide.com/5916/5837/2554/catalog_c009b_r_technical_data.pdf#page=15) i [Sandvik, Threading, PDF s. 87](https://cdn2.sandvik.coromant.com/files/a53b485b-be0f-019d-8100-3f0d1619b9fa/5370939c-6de5-4b34-a938-2fa290a42316/c-2920-031.pdf#page=87).
- [ISO/TR 11255, PDF s. 5](https://cdn.standards.iteh.ai/samples/19233/bfb79229657947d3bdebf769d7a8c737/ISO-TR-11255-1994.pdf#page=5). [ISO 513](https://www.iso.org/standard/59932.html) — pełna tabela 5, wszystkie numery pośrednie i kolory do odbioru z pełnym tekstem.

Dalej → 05.05 [Gatunki i powłoki płytek](https://gcat.pl/technologia/plytki-iso/gatunki-i-powloki)

[Powrót do planu](#decyzje) · [Rejestr zadań](#rejestr)

---

<a id="raport-05-05"></a>

## Źródło 05.05

GCat-05-05-Gatunki-i-powloki.md

### GCat · 05.05 · Gatunki i powłoki płytek

18 grudnia 2026 · [Gatunki i powłoki płytek](https://gcat.pl/technologia/plytki-iso/gatunki-i-powloki) · [MDX 0a331e32](https://github.com/mtkittles/GCat/blob/main/content/technologia/plytki-iso/gatunki-i-powloki.mdx) · order 50 · szkic

#### P1 · Odtworzony błąd doboru

W przeglądarce na komputerze otworzyć „Dobór gatunku”, wybrać „zgrubna” i „trudne”. Na rysunku pojawia się **P55**, pod nim „ok. P55”. Oś kończy się na P50, tak samo tabela i skala w 05.04. Wynik powtórzył się podczas przejścia przez wszystkie pola. To błąd widoczny dla użytkownika. Przyczyny w kodzie komponentu nie ustalono.

| Obróbka / warunki | Dobre | Średnie | Trudne |
|---|---:|---:|---:|
| Wykańczająca | P05 | P15 | P25 |
| Średnia | P20 | P30 | P40 |
| Zgrubna | P35 | P45 | **P55** |

**Korekta docelowa.** Na osi zachować oznaczenia odniesienia P01–P50. Wyniki podawać opisowo, bez sugerowania dokładnego numeru z dwóch pól. Dla ostatniej komórki „Szukaj gatunku odpornego na wykruszenia. Sprawdź w katalogu zakres dla skrawania przerywanego, geometrię ostrza i dopuszczalny posuw”. Ograniczyć współrzędną znacznika do długości osi. Samo zastąpienie 55 przez 50 sugerowałoby zweryfikowane zalecenie katalogowe.

Odbiór po zmianie obejmuje dziewięć pól w obu kolejnościach wyboru, powrót do wartości początkowych i brak rozbieżności między osią, tekstem i nazwą dostępną dla czytnika. Zmiana jednego pola nie może resetować drugiego. Wskazać na stałe „Przykład dla stali P”. Przy wyborze frezowania w osadzonym przewodniku pojawiły się GC4330, GC4340 i GC1130. Wyżej nadal można uzyskać P55. Rozdzielić oba moduły krótkim „Poniżej sprawdzisz osobne przykłady katalogowe”. W toczeniu widać trzy gatunki Sandvik i IC8250. „Odpowiedniki ISCAR” zmienić na „Przykłady ISCAR do porównania”. Wymienności i bieżącej dostępności nie potwierdzono.

#### Co wyjaśnić przed wyborem

> Dwie płytki CNMG 120408 mogą mieć ten sam kształt i wymiary, a różnić się materiałem ostrza. W płytce powlekanej o właściwościach gatunku decydują wspólnie podłoże i powłoka. Sprawdź też geometrię łamacza. HC-P25 opisuje rodzaj materiału narzędziowego i obszar zastosowania. Nazwę handlową odczytaj z opakowania.

Zachować kolejność 05.04 → 05.05. Najpierw pokazać tę parę płytek, potem kryteria doboru, przekrój, objaw zużycia i dopiero pod rozwinięciem symbole. Klasy materiałów zostawić w [Materiałach narzędziowych](https://gcat.pl/technologia/materialy/materialy-narzedziowe). „Symbole” zatytułować „Wybrane symbole”. Rozdzielić CA i CM, objaśnić HC przez wskazanie grup podłoży zamiast „jak wyżej”. BL i BH opisać jako materiały o różnej zawartości regularnego azotku boru. Pełność tabeli, próg ziarna HW/HF oraz odmiany powlekane wymagają kontroli w tablicach 1–4 ISO 513:2012.

##### Gotowe korekty technologiczne

- „CVD oznacza chemiczne osadzanie z fazy gazowej, a PVD fizyczne osadzanie z fazy gazowej. Podane temperatury dotyczą nanoszenia powłoki”. Mitsubishi potwierdza 900–1100 °C i do 700 °C. Zachować odrębne zakresy zależne od źródła. Nie wyprowadzać dolnej granicy PVD z samego maksimum.
- „W przykładowym układzie CVD od podłoża występują MT-TiCN, Al₂O₃ i zewnętrzna TiN. Warstwy ograniczają odpowiednio ścieranie, oddziaływanie ciepła i zużycie powierzchni. Układ zależy od gatunku”. Dodać strzałkę od podłoża, bo podpis SVG czytany od lewej zaczyna się od TiN. PVD również może mieć wiele warstw. Przekroje podpisać „Schemat bez skali”.
- „CERATIZIT podaje dla opisanych powłok CVD typowo 5–20 µm”. Dla węższego 5–12 µm podać oddzielne źródło. „Brak danej” → „Grubość sprawdź dla wybranego gatunku”. Usunąć ogólne 2000–3000 HV bez materiału i warunków pomiaru oraz twierdzenie o dominacji (Al,Ti)N bez określenia rynku. Większa grubość nie gwarantuje wolniejszego zużycia.
- „W opisanym przykładzie do stali producent stosuje podłoże z warstwą wzbogaconą w kobalt, która ogranicza propagację pęknięć”. Zastępuje „idzie węglik” i obietnicę zatrzymania pęknięć. Receptury WC–TiC–Co i WC–Co wymagają wskazania konkretnego wykonania.
- „Do aluminium dobierz ostrą geometrię i powierzchnię ograniczającą przywieranie. Sprawdź płytkę polerowaną bez powłoki lub gatunek zalecany do danego stopu”. Sam napis PVD nie rozstrzyga wyboru.

#### P1 · Tabela zużycia do podmiany

Po bezpiecznym zatrzymaniu według procedury stanowiska obejrzeć ostrze. Zmieniać pojedynczy czynnik w granicach katalogu i porównywać przy tym samym czasie skrawania.

| Objaw | Co sprawdzić najpierw | Możliwy kierunek próby |
|---|---|---|
| Szybkie zużycie powierzchni przyłożenia | vc, materiał, miejsce zużycia | Obniżyć vc lub dobrać większą odporność na ścieranie. Bez automatycznego zwiększania f. |
| Krater | Powierzchnia natarcia i obciążenie cieplne | Zweryfikować vc i odporność powłoki na zużycie kraterowe. |
| Trwała deformacja | Obciążenie cieplne i mechaniczne | Zmniejszyć obciążenie albo dobrać większą odporność na odkształcenie w wysokiej temperaturze. |
| Narost | Przywierający materiał i ostrość | Sprawdzić geometrię i zakres vc przed zwiększeniem prędkości. |
| Wykruszenie | Bicie, sztywność, wejścia ostrza | Usunąć przyczynę uderzeń, rozważyć mocniejszą krawędź. |
| Pęknięcia cieplne | Cykliczne nagrzewanie i sposób chłodzenia | Sprawdzić zalecenia dla konkretnej operacji i materiału. |

Usunąć uniwersalny „nadmuch powietrza zamiast chłodziwa”. Mitsubishi omawia frezowanie stali węglowej i wymienia wyjątki dla stopów trudnoobrabialnych. Nie przenosić tej próby na wiercenie ani na każde toczenie. „Wymiar ucieka” → „Kolejne średnice odbiegają od wymiaru docelowego. Sprawdź zużycie, ugięcie i wpływ temperatury”. P25 → P15 zostawić jako wariant do sprawdzenia po rozpoznaniu deformacji. Jeden link do [Zużycia ostrza](https://gcat.pl/technologia/proces/zuzycie-ostrza) wystarczy.

#### Widok i rozwój

Odczytano trzy SVG i podpisy w przeglądarce. Statyczną skalę twardość–ciągliwość scalić z doborem. W komórkach na 360 i 390 px ułożyć przekroje pionowo i zachować widoczny wynik po zmianie warunków. Otwarty odbiór graficzny, urządzenia, czytnik i niezależna weryfikacja wszystkich gatunków. Brak modelu 3D, wzoru obliczeniowego i programu NC. W obecnym symulatorze GCat zaplanować pokaz okresowego wejścia ostrza przy frezowaniu i ciągłego toczenia wałka. Oznaczyć miejsca kontaktu dopiero po potwierdzeniu obsługi półfabrykatu. Z toru nie wnioskować o trwałości.

#### Decyzje zatwierdzone

1. Co zwraca dobór? A numer, B kierunek wyboru, C markę. **B** eliminuje pozorną dokładność.
2. Jak zestawić producentów? A zamienniki, B tylko jeden, C przykłady z zakresem. **C** ułatwia porównanie bez obietnicy wymienności.
3. Jak uczyć diagnostyki? A objaw i kontrola przyczyny, B automatyczna zmiana płytki, C sam opis powłoki. **A** pozwala odróżnić problem układu od zużycia.

#### Źródła

- Mitsubishi Materials, [CVD](https://www.mmc-carbide.com/permanent/courses/91/cvd-coating.html), [PVD](https://www.mmc-carbide.com/permanent/courses/91/pvd-coating.html), [End milling — Coolant](https://www.mmc-carbide.com/permanent/courses/70/coolant.html), HTML bez paginacji.
- [CERATIZIT Dragonskin, PDF s. 2](https://cuttingtools.ceratizit.com/content/dam/wnt/images/pdfs/us/CERATIZIT-Dragonskin-White-Paper.pdf#page=2), grubość CVD. [MMC, PDF s. 16](https://data.mmc-carbide.com/5916/5837/2554/catalog_c009b_r_technical_data.pdf#page=16) i [Sandvik, PDF s. 76](https://cdn.sandvik.coromant.com/files/sitecollectiondocuments/downloads/global/technical%20guides/en-gb/c-2920-031.pdf#page=76) dotyczą gwintowania. Tabela powyżej to zalecenia redakcyjne do diagnostyki, bez walidacji parametrów na obrabiarce.
- [ISO 513:2012](https://www.iso.org/standard/59932.html), zakres. Temperatury Sandvik na SVG wymagają osobnego sprawdzenia.

Dalej → 05.06 [Oznaczenie oprawek tokarskich (ISO 5608)](https://gcat.pl/technologia/plytki-iso/oznaczenie-oprawek-iso-5608)

[Powrót do planu](#decyzje) · [Rejestr zadań](#rejestr)

---

<a id="raport-05-06"></a>

## Źródło 05.06

GCat-05-06-Oznaczenie-oprawek-ISO-5608.md

### GCat · 05.06 · Oznaczenie oprawek tokarskich (ISO 5608)

18 grudnia 2026 · [Oznaczenie oprawek tokarskich (ISO 5608)](https://gcat.pl/technologia/plytki-iso/oznaczenie-oprawek-iso-5608) · [MDX 589c95fc](https://github.com/mtkittles/GCat/blob/main/content/technologia/plytki-iso/oznaczenie-oprawek-iso-5608.mdx) · order 60 · szkic

#### P1 · Odczyt kodu i zgodność gniazda

**Błąd powtarza się w tabeli i w działającym dekoderze.** Po wybraniu pola 9 użytkownik widzi „płytka o krawędzi 12 mm” i komunikat „Pasuje płytka CN·· 12··”. Sama zgodność trzech pól nie potwierdza zgodności mechanicznej. W katalogu MMC wiersz PCLNR/L2525M12 podaje 1204 oraz trzonek 25 × 25 mm i długość 150 mm.

| Płytka MMC | Kod rozmiaru | L [mm] | IC [mm] | Grubość [mm] | Kąt przyłożenia | Promień [mm] |
|---|---|---:|---:|---:|---:|---:|
| CNMG120408 MC6115 | 12 | 12,90 | 12,700 | 4,76 | 0° | 0,8 |
| VBMT160404-FV VP15TF | 16 | 16,61 | 9,525 | 4,76 | 5° | 0,4 |

**Tekst pola 9**  
> 12 to symbol wielkości płytki. Dla tej oprawki sprawdź w katalogu płytki CNMG 1204… Przykładowa CNMG 120408 ma krawędź długości 12,9 mm i średnicę okręgu wpisanego 12,7 mm. Przed montażem sprawdź grubość, otwór, sposób mocowania i listę płytek dopuszczonych przez producenta.

W tabeli wpisać „12 — rozmiar, przykład CNMG 120408”. W drugim odczycie „16 — symbol wielkości. W pokazanej VBMT 160404-FV długość L wynosi 16,61 mm”. Rozdzielić dekodowanie SVJBR od potwierdzenia konkretnego zestawu. Karta Sandvik potwierdza istnienie oprawki. Zgodność wariantu MMC z tym właśnie gniazdem pozostaje do sprawdzenia. Porównanie z CCMT zostawić i wskazać różnicę już na drugiej pozycji płytki, C zamiast N. Analogicznie poprawić wspólny opis rozmiaru w [05.01](https://gcat.pl/technologia/plytki-iso/oznaczenie-plytek-tokarskich).

#### Kolejność i redakcja

Z katalogu zachować numer 05.06. Z 05.01 dać skrót „Mam płytkę. Jak sprawdzić oprawkę?”. Najpierw dekoder i przykład przyłożenia płytki do gniazda, potem tabela. Trzynaście odmian pod rozwinięciem. Obliczenia połączyć z [05.03](https://gcat.pl/technologia/plytki-iso/lamacze-wiora), a dostęp do konturu z [05.02](https://gcat.pl/technologia/plytki-iso/ksztalt-i-promien-naroza). Nie powielać wprowadzenia do obu wzorów.

> PCLNR 2525M12 to oznaczenie oprawki. Pierwsze pięć liter opisuje mocowanie, kształt płytki, odmianę oprawki, kąt przyłożenia płytki i kierunek pracy. Wybierz pole, aby zobaczyć jego znaczenie. Dwie kolejne pary cyfr określają wysokość i szerokość trzonka.

- „Znak” → „Pole kodu”. Dziewięć pól obowiązkowych, w tym trzy dwucyfrowe. Dziesiąte pokazać w tabeli jako opcjonalne. Dopiski producenta oddzielić od niego. Szczegóły tolerancji i limit trzech znaków wymagają sprawdzenia pełnego wydania.
- „Wytaczaki opisuje osobna norma, ISO 6261” → „Oznaczenia oprawek do toczenia wewnętrznego z chwytem walcowym opisuje ISO 5609-1:2012”. Obejmuje treść dawnej ISO 6261:2011. Dopisać link do [wytaczaka](https://gcat.pl/technologia/narzedzia/noz-tokarski-wewnetrzny).
- „P oznacza mocowanie przez otwór. W pokazanej oprawce służy do tego dźwignia”. D przy docisku opisać jako przykład producenta. Rozróżnić N na pozycji 4, czyli nominalne 0° płytki, oraz N na pozycji 5, czyli wykonanie neutralne. Dopuszczalne kierunki wynikają z geometrii całego narzędzia.
- „Posuw idzie” → „Przy pokazanym planowaniu narzędzie przesuwa się w stronę osi”. „W próbce normy […] nieczytelna” przenieść do notatek redakcyjnych. W lekcji „Tabela zawiera wybrane odmiany. Sprawdź kąt na rysunku swojej oprawki”. Nie utożsamiać 62,5° z 63°. Dla przykładu DNMG o 62,5° wskazać konkretny model przed publikacją. Nie przenosić tabel wytaczaków na oprawki zewnętrzne.

#### Rachunek niezależny

Dla prostego odcinka ostrza, bez wpływu promienia naroża i pochylenia krawędzi, h = f · sin κr, b = ap / sin κr. Tutaj h i b odnoszą się do warstwy przed odkształceniem. Na przekroju trzonka te same litery opisują wymiary oprawki. Odróżnić je opisem przy każdym rysunku.

| Odmiana | κr | h [mm] | b [mm] | h · b przed zaokrągleniem [mm²] |
|---|---:|---:|---:|---:|
| A | 90° | 0,3000 | 4,0000 | 1,20 |
| D | 45° | 0,2121 | 5,6569 | 1,20 |
| N | 63° | 0,2673 | 4,4893 | 1,20 |
| L, dodatkowo dla kodu głównego | 95° | 0,2989 | 4,0153 | 1,20 |

Przy f = 0,3 mm/obr i ap = 4 mm pierwotne zaokrąglenia są poprawne. Pole liczyć jako ap · f. Dla hipotetycznych 12 mm udział wynosi 47,1%, dla 12,9 mm około 43,9%. To porównanie geometryczne. Dopuszczalne ap i użyteczną długość trzeba sprawdzić oddzielnie. Nie sugerować, że konkretna PCLNR pracuje jako odmiana D.

**Kąt przystawienia pomocniczej krawędzi** κr′ = 180° − κr − εr w rzucie. Wyniki L/C 5°, J/D 32°, J/V 52° są poprawne. „Luz” może sugerować odległość lub kąt przyłożenia. „Wartość 52° daje większy zakres profilowania w tym rzucie. Sprawdź też promień naroża, korpus i rzeczywisty zarys detalu”. Nie traktować 52° jako dopuszczalnego kąta stoku.

#### Testy przeglądarkowe i rysunki

- W dekoderze M odczytano l₁ = 150, h = b = 25. Po wyborze rozmiaru wraca symbol l bez indeksu w odczycie tekstowym. Ujednolicić oznaczenie i jednostki w przekroju i widoku z góry. Dwa identyczne pola 25 mają różne opisy dostępności, co warto zachować.
- W interakcji początkowej L/C/R otrzymano 5°, a J/D/L dało PDJNL 2525M15 i 32°, zgodnie ze statycznym rysunkiem sumy kątów dla D/J. Warto wyjaśnić zmianę rozmiaru 12 → 15 przy zmianie kształtu. Zmiana symulowanego kodu nie zmienia odrębnego dekodera PCLNR.
- P/C/R dało PCPNR 2525M12 i ostrzeżenie dla −17,5°. F/S/L dało PSFNL 2525M12 i ten sam komunikat dla 0°. Dla zera wyświetlać „Brak dodatniego kąta pomocniczego. Krawędź jest równoległa do powierzchni w tym modelu”. Dla wartości ujemnej „Krawędź wchodzi w zarys materiału”. W obu przypadkach ukryć kod handlowy lub oznaczyć „Kombinacja teoretyczna”. Dodatni wynik również nie potwierdza dostępności oprawki.
- Tabela zawiera H 107,5°, wybór oferuje 12 odmian bez H. Dodać H albo wyjaśnić ograniczenie. Pokazać tylko jedną wyróżnioną krawędź i strzałkę posuwu z podpisem. Przy 360 i 390 px podzielić kod po R, zachowując obie pary 25. Zostawić wynik bezpośrednio pod wyborem i umożliwić obsługę klawiaturą.

Sprawdzono teksty SVG i reakcję elementów w przeglądarce. Nie wykonano pomiaru kątów na obrazie, kontroli odbicia strzałek w obu kierunkach, próby na telefonie ani montażu. MDX nie zawiera modelu 3D ani G-kodu. W obecnym symulatorze GCat planować dwa przejścia po tym samym profilu z [04.15](https://gcat.pl/technologia/narzedzia/noz-tokarski-zewnetrzny). Przed demonstracją sprawdzić konwencję X, orientację ostrza i kompensację. Bez bryły oprawki tor nie potwierdza prześwitu. Zachować temat tokarski, bez rozszerzania ISO 5608 na frezy.

#### Decyzje zatwierdzone

1. Jak pokazać 12? A dokładny wymiar, B symbol z przykładem L i IC, C samo IC. **B** odpowiada danym producenta.
2. Co potwierdza dekoder? A pełne dopasowanie, B możliwość zakupu, C wstępne zawężenie. **C** uwzględnia ograniczenia gniazda.
3. Co z parami niedopuszczalnymi? A pokazać przyczynę bez sugerowania produktu, B ukryć ostrzeżenie, C pokazać sam kod. **A** pozwala prześledzić granicę geometryczną.

#### Źródła

- [ISO 5608:2012, podgląd PDF s. 7–8, tab. 3](https://cdn.standards.iteh.ai/samples/60180/1c42d3ec981e4e43a368ad407088435a/ISO-5608-2012.pdf#page=7), m.in. H i P. [ISO 5609-1](https://www.iso.org/standard/60124.html) i [BSI, zakres i historia](https://knowledge.bsigroup.com/products/tool-holders-for-internal-turning-with-cylindrical-shank-for-indexable-inserts-designation-styles-dimensions-and-calculation-for-corrections), HTML.
- [MMC External Turning Tools, PDF s. 9](https://data.mmc-carbide.com/7916/8197/5106/catalog_c010b_external_turning_tools.pdf#page=9), PCLNR/L2525M12. [CNMG](https://mmusec.mmc-carbide.com/products/10621844) i [VBMT](https://mmusec.mmc-carbide.com/products/536745), zakładki Dimensions, HTML bez paginacji.
- [Sandvik SVJBR 2020K 16](https://www.sandvik.coromant.com/pl-pl/product-details?c=svjbr+2020k+16), karta HTML. [Tungaloy StreamJetBar, PDF s. 8](https://tungaloy.com/wpdata/wp-content/uploads/357.pdf#page=8) dotyczy wytaczaków, dlatego nie stanowi potwierdzenia całej tabeli oprawek zewnętrznych.

Dalej → 06 [Obliczenia — katalog](https://gcat.pl/technologia/obliczenia)

[Powrót do planu](#decyzje) · [Rejestr zadań](#rejestr)

---

<a id="raport-06"></a>

## Źródło 06

GCat-06-Obliczenia.md

### GCat · 06 · Obliczenia

18 grudnia 2026 · [Katalog](https://gcat.pl/technologia/obliczenia) · stopka 37c8d6e · [Źródła](https://github.com/mtkittles/GCat/tree/main/content/technologia/obliczenia)

**Priorytet P1.** Operator frezarki może przeczytać o każdym parametrze osobno, ale nie ma takiego przykładu doboru jak operator tokarki. Dodać jeden przykład łączący dane producenta, ograniczenie obrotów i wynikowy posuw. Zachować adresy oraz obie drogi z raportu 02.

#### Inwentaryzacja

W przeglądarce odczytano osiem adresów i opisy, porównano kolejność z order w ośmiu odpowiadających im plikach main. Wszystkie karty mają status szkicu. F oznacza frezowanie, T toczenie, W wiercenie. Skróty identyfikują odczytane wersje plików. Linki do kodu prowadzą do bieżącej gałęzi.

| Nr | Artykuł | Order i plik | Metody |
|---|---|---|---|
| 06.01 | [Prędkość skrawania i obroty wrzeciona](https://gcat.pl/technologia/obliczenia/predkosc-skrawania) | 10 · [f1ac2521](https://github.com/mtkittles/GCat/blob/main/content/technologia/obliczenia/predkosc-skrawania.mdx) | FTW |
| 06.02 | [Posuw na ostrze, na obrót i minutowy](https://gcat.pl/technologia/obliczenia/posuw) | 20 · [708387d0](https://github.com/mtkittles/GCat/blob/main/content/technologia/obliczenia/posuw.mdx) | FTW |
| 06.03 | [Grubość wióra i pocienienie](https://gcat.pl/technologia/obliczenia/grubosc-wiora) | 30 · [ebfcac8d](https://github.com/mtkittles/GCat/blob/main/content/technologia/obliczenia/grubosc-wiora.mdx) | FT |
| 06.04 | [Czas maszynowy](https://gcat.pl/technologia/obliczenia/czas-maszynowy) | 40 · [7118dfb9](https://github.com/mtkittles/GCat/blob/main/content/technologia/obliczenia/czas-maszynowy.mdx) | TF |
| 06.05 | [Wydajność skrawania Q](https://gcat.pl/technologia/obliczenia/wydajnosc-skrawania) | 50 · [3316f50d](https://github.com/mtkittles/GCat/blob/main/content/technologia/obliczenia/wydajnosc-skrawania.mdx) | TFW |
| 06.06 | [Moc i moment skrawania](https://gcat.pl/technologia/obliczenia/moc-i-moment) | 60 · [479a5b16](https://github.com/mtkittles/GCat/blob/main/content/technologia/obliczenia/moc-i-moment.mdx) | TFW |
| 06.07 | [Dobór parametrów wiercenia](https://gcat.pl/technologia/obliczenia/dobor-parametrow-wiercenia) | 70 · [530c8916](https://github.com/mtkittles/GCat/blob/main/content/technologia/obliczenia/dobor-parametrow-wiercenia.mdx) | W |
| 06.08 | [Dobór parametrów toczenia i wytaczania](https://gcat.pl/technologia/obliczenia/dobor-parametrow-toczenia) | 80 · [b2b25231](https://github.com/mtkittles/GCat/blob/main/content/technologia/obliczenia/dobor-parametrow-toczenia.mdx) | T |

#### Co faktycznie działa

- Lista pokazuje 8 artykułów, w tym 4 podstawowe i 4 średnie. Liczby F/T/W wynoszą 6/7/5. Z metadanych i oznaczeń kart wynika podział podstawowe + średnie odpowiednio 4+2, 4+3 i 3+2. Wielokrotne przypisania są zasadne.
- Wykonano wybór „frezowanie”, następnie „średni”. Zostały 06.03 i 06.06, pojawiło się „Wyczyść”. Licznik metod dla poziomu wyniósł 4/2/3/2 wraz z opcją „każda”. Adres pozostał bez parametrów. Dodać zapis obu filtrów w URL. Odbiór po zmianie obejmuje otwarcie skopiowanego adresu, powrót z artykułu i wyczyszczenie obu pól. Opcję „zaawansowany (0)” pozostawić nieaktywną z objaśnieniem.
- W ciemnym widoku desktopowym dolny fragment okręgu 06.01 wychodzi poza ramkę. Niebieskie „mniejsza” wymaga domyślenia się wielkości. W 06.02 widać od razu nierówność h < fz oraz granicę ae. Uczeń szukający przeliczenia posuwu dostaje ilustrację następnego problemu. Zastąpić ją schematem czterech kolejnych śladów i odstępu fz, a pełny rysunek pozostawić w rozwinięciu.
- W odczycie treści 06.08 przed tytułem pojawiają się trzy pełne punkty legendy. Sprawdzić kolejność odczytu czytnikiem. Jeśli miniatura tylko powtarza treść, wyłączyć ją z nazwy linku. Na pozostałych kartach sprawdzono opisy i napisy rysunków, bez pełnego odbioru graficznego. Na telefonie 320/390 px sprawdzić pełny obrys, brak przewijania strony w poziomie, zawijanie filtrów, jasny motyw i powiększenie 200%. Nie przeprowadzono testu urządzenia mobilnego.

#### Gotowa redakcja

**Obliczenia parametrów skrawania** — wspólna nazwa dla pulpitu i działu. Krótsza etykieta w menu „Obliczenia”.

> Masz zalecenia producenta narzędzia? Oblicz obroty i posuw. Sprawdź, ile potrwa przejście i jakiej mocy wymaga skrawanie.

| Karta | Proponowana treść opisu |
|---|---|
| 01 | Oblicz prędkość obrotową wrzeciona. Zobacz, co oznacza S przy stałych obrotach i przy stałej prędkości skrawania na tokarce. |
| 02 | Przelicz posuw na ostrze na posuw na obrót i na minutę. Przed wpisaniem F sprawdź aktywny tryb posuwu. |
| 03 | Zobacz, kiedy warstwa skrawana jest cieńsza, niż wynikałoby z posuwu na ostrze. Sprawdź wpływ kąta przystawienia i szerokości skrawania. |
| 04 | Oblicz czas przejścia. Uwzględnij drogę wejścia i wyjścia narzędzia. Oddziel czas przejścia od czasu całego cyklu. |
| 05 | Oblicz objętość materiału usuwanego w ciągu minuty przy toczeniu, frezowaniu i wierceniu. |
| 06 | Oszacuj moc i moment potrzebne do skrawania. Porównaj je z wartościami dostępnymi przy wybranych obrotach wrzeciona. |
| 07 | Przelicz dane wiertła na obroty i posuw. Sprawdź zapotrzebowanie na moc i moment. |
| 08 | Dobierz głębokość skrawania, posuw i prędkość skrawania. Sprawdź moc i oszacuj teoretyczną chropowatość powierzchni. |

#### Dwie drogi i przykład do wdrożenia

Początkujący wybiera „Toczę” lub „Frezuję”. W obu ścieżkach najpierw 01 → 02 → 04 → 05 → 06. Przy frezowaniu dodać 03 po 02, gdy zmienia się szerokość skrawania lub kąt przystawienia. Przy toczeniu zakończyć 08. Praktyk od razu wybiera kartę. Wiercenie nadal prowadzi do 07. Nie tworzyć kolejnej kopii wzorów w kalkulatorze. Połączyć 02 z 03 przez pytanie „Czy posuw na ostrze zawsze odpowiada maksymalnej grubości warstwy skrawanej?”.

**Przykład dydaktyczny** dla [freza walcowego](https://gcat.pl/technologia/narzedzia/frez-trzpieniowy-walcowy) o czynnej średnicy 20 mm, czterech efektywnych ostrzach, vc = 150 m/min i fz = 0,05 mm/ostrze. Założenia służą wyłącznie do nauki przeliczeń.

- n = 150 000/(π × 20) ≈ 2387 obr/min. Po przyjęciu limitu 2000 obr/min otrzymujemy vc ≈ 125,66 m/min i vf = 2000 × 4 × 0,05 = 400 mm/min. Pozostawienie 477,4 mm/min podnosi fz do ok. 0,0597 mm/ostrze.
- Przy ap = 2 mm, ae = 10 mm i pełnym ustalonym zazębieniu w rozpatrywanym odcinku Q = 2 × 10 × 400/1000 = 8 cm³/min. Droga 100 mm ze stałym posuwem zajmuje 15 s. Kontrola objętości daje 2 cm³ obiema metodami. Nie wliczono rozpędzania, wymiany narzędzia ani dojazdu.
- Jeden przełącznik „Limit 2000 obr/min” zmienia trzy wyniki. Przed akceptacją sprawdzić dopuszczalne vc narzędzia i charakterystykę wrzeciona. W obecnym [symulatorze](https://gcat.pl/symulator) zaplanować ten sam odcinek G01 przy dwóch posuwach w trybie minutowym. Na liście nie ma programu ani modelu 3D do uruchomienia. Nie testowano symulatora.

Podstawa obliczeń — [Sandvik Coromant, Formulas and definitions for milling, s. 1](https://cdn.sandvik.coromant.com/files/sitecollectiondocuments/services/metal-cutting-e-learning/formulas-and-definitions/formulas-and-deinitions-for-milling-metric-enu.pdf#page=1), pola Dcap, zc, vf, Q i czas. [Haas, instrukcja frezarki, s. PDF 420, §7.1.52](https://www.haascnc.com/content/dam/haascnc/en/service/manual/operator/english---mill-ngc---operator%27s-manual---2025.pdf#page=420) rozróżnia tryby posuwu. Liczby są autorskim przykładem. Wzór L = l + Dc z miniatury 04 wymaga pokazania położeń startu i końca. Zweryfikować jego zakres w audycie tej karty.

#### Pytania i zatwierdzone decyzje

1. Jak prowadzić przez dział? A. Tylko filtry. B. Dwie ścieżki nad filtrami. C. Obowiązkowy kreator. **B** ułatwia pierwszy wybór i zachowuje szybki dostęp.
2. Gdzie zebrać obliczenia frezarskie? A. Jeden przykład z odsyłaczami. B. Powtórzyć wzory na każdej karcie. C. Zostawić sam kalkulator. **A** pokazuje konsekwencje zmiany obrotów bez powielania teorii.
3. Co pokazać na miniaturze? A. Pełny schemat. B. Sam symbol. C. Jeden związek między wielkościami. **C** pozwala odróżnić posuw od grubości warstwy na wąskim ekranie.

Decyzje zatwierdzone redakcyjnie. Bez zmian w serwisie i repozytorium.

[Powrót do planu](#decyzje) · [Rejestr zadań](#rejestr)

---

<a id="raport-06-01"></a>

## Źródło 06.01

GCat-06-01-Predkosc-skrawania.md

### GCat · 06.01 · Prędkość skrawania i obroty wrzeciona

18 grudnia 2026 · [Lekcja](https://gcat.pl/technologia/obliczenia/predkosc-skrawania) · [MDX f1ac2521](https://github.com/mtkittles/GCat/blob/main/content/technologia/obliczenia/predkosc-skrawania.mdx) · szkic · order 10

**P1. W programie nie ma skrawania przy G97 S1000.** W akapicie nad wzorem średnicy granicznej pada stwierdzenie, że program toczy w obu trybach. Wiersz 13 przełącza wrzeciono dopiero po wycofaniu do X62 Z2. Odtąd pozostały szybki odjazd, zatrzymanie i koniec. Porównanie Ø100 i Ø50 jest osobnym doświadczeniem na rysunku. Główna część programu zaczyna się przy X62.

#### Tekst gotowy do wstawienia

> Prędkość skrawania vc mówi, jak szybko ostrze przesuwa się względem materiału w kierunku ruchu głównego. Podajemy ją w m/min. Prędkość obrotowa n mówi, ile obrotów wykonuje wrzeciono w ciągu minuty. Przy tej samej prędkości skrawania frez Ø10 mm potrzebuje dwa razy więcej obrotów na minutę niż frez Ø20 mm.

Zastępuje „ten sam frez” o dwóch średnicach oraz „zawsze przelicza się”, które koliduje z późniejszym G96. Po wyjaśnieniu obwodu umieścić wzór ogólny i jeden prosty przykład. Dopiero potem wybór D, kula, ograniczenie, G96/G97, program i temperatura jako rozwinięcie. Zachować odsyłacz do trwałości, dodać [frez kulisty](https://gcat.pl/technologia/narzedzia/frez-kulisty-i-z-narozem) i [posuw](https://gcat.pl/technologia/obliczenia/posuw). Na karcie narzędzia zostawić geometrię, tutaj jej skutek liczbowy.

> Na wykresie porównujesz dwie nastawy dla tego samego czoła. W programie poniżej nóż planuje czoło i toczy wzdłużnie przy G96 S200. G50 S3000 ogranicza obroty. Dopiero przed odjazdem G97 S1000 ustala 1000 obr/min.

> W tym przykładzie metrycznym na tokarce S przy G96 oznacza m/min, a przy G97 obr/min. W pokazanym przykładzie frezowania podaj w S obroty na minutę. Przy wierceniu osiowym na tokarce wybierz stałe obroty obliczone ze średnicy wiertła.

Zastąpić „z wzoru” przez „ze wzoru”, „obroty stoją na limicie” przez „wrzeciono osiąga ustawiony limit obrotów”, „G96 każe sterowaniu” przez „w trybie G96 sterowanie oblicza”. Zamiast „ten sam wałek toczony na Ø80” po Ø50 napisać „Porównaj dwa stopnie wałka Ø50 i Ø80 przy 2000 obr/min”. Usunąć powtórzenie ostrzeżenia o G96, ale zostawić krótką kontrolę przed kodem.

#### Przeliczenie wszystkich przykładów

Tekst jawnie przyjmuje π ≈ 3,14. Rachunki są spójne z tym założeniem. Suwak wyświetla wynik zgodny z pełnym π. Przyjąć pełną stałą w całej witrynie i zaokrąglać dopiero wynik. Zmienić także podstawienia i legendę.

| Dane | Tekst | Wynik z π |
|---|---:|---:|
| Ø50 / Ø80, 2000 obr/min | 314 / 502 | 314,16 / 502,65 m/min |
| Ø100, 400 m/min | 1274 | 1273,24 obr/min |
| Ø10, 150 m/min | 4777 | 4774,65 obr/min |
| Ø6, 150 m/min | 7962 | 7957,75 obr/min |
| Ø3, 150 m/min | 15 924 | 15 915,49 obr/min |
| Ø3, 10 000 obr/min | 94 | 94,25 m/min |
| Ø100 / Ø50, 1000 obr/min | 314 / 157 | 314,16 / 157,08 m/min |
| 200 m/min, limit 3000 | ok. 21 | 21,22 mm |

Dla kuli Ø10 i ap = 1 mm przekrój daje √(100 − 64) = 6 mm. Stosunek 6/10 daje 90 m/min przy obrotach wyliczonych dla Ø10. To prędkość na zewnętrznej granicy kontaktu. Przy osi spada do zera. Dopisać założenia rysunku — oś prostopadła do płaszczyzny, skrawanie częścią kulistą, 0 < ap ≤ D/2. Po osiągnięciu równika nie przedłużać malejącej gałęzi pierwiastka. Przy pochyleniu ustalić rzeczywistą strefę kontaktu. Dla fazownika podać też średnicę końcówki oraz położenie fazy, zgodnie z 04.07.

**Temperatura.** Potwierdzono 671 → 715 °C, różnica 44 °C. Gotowa korekta — „W doświadczeniu Vornberger i współautorów po zwiększeniu vc ze 120 do 180 m/min maksymalna temperatura na krawędzi wzrosła z 671 do 715 °C. Wynik dotyczy badanych warunków”. Nie wyprowadzać z jednego doświadczenia stałej zależności dla całego węglika.

#### Rysunki, obsługa i odbiór

W przeglądarce potwierdzono cztery SVG o szerokości 608 px, wartości suwaka 150 i 10 oraz wynik 4775. Sprawdzono oznaczenia obwodu, D/De/ap, punkty 157 i 314 oraz 21 mm na wykresie. Dopisać „przy tym samym n” i zastąpić „mniejsza” przez „mniejsza vc”. Na wykresie wyjaśnić, że linie przecinają się przy ok. 63,66 mm, podczas gdy 21,22 mm to początek ograniczenia G96. To dwa różne zdarzenia.

W animacji przy Ø60 odczytano G96 ≈ 1061 obr/min. Po faktycznym przełączeniu na G97 odczytano 1000 obr/min i 188 m/min, zgodnie z π × 60. Dodać punkt „Pokaż limit” i wynik przy Ø10 (3000 obr/min, 94,25 m/min). Przy D = 0 nie dzielić przez zero. Opisać granicę idealnego modelu bez dynamiki napędu. Suwak dla freza powinien odróżniać wynik obliczony od dopuszczalnej nastawy. Dla 600 m/min i Ø1 wychodzi ok. 190 986 obr/min.

Nie sprawdzono fizycznego telefonu, całej animacji, wszystkich skrajnych położeń, renderowania 3D ani odczytu czytnikiem. Przy szerokości treści 300 px SVG skaluje się do ok. 49% obserwowanej szerokości. Umieścić wyniki tekstowe pod grafiką, zapewnić sterowanie klawiaturą i test braku kolizji podpisów przy Ø0, Ø21 i Ø100.

#### Kontrola programu i plan testu

Uruchomiono CYCLE START w osadzonym symulatorze ZX. Odczyt w trakcie planowania X24.09, Z0.00, F0.15, T101 potwierdza ruch. Sam odczyt nie potwierdza obliczania prędkości wrzeciona, czasu ani bezkolizyjności. Bez próby na obrabiarce.

- W nagłówku dopisać system kodów A, G21, X w średnicach, G99 w mm/obr, G54 Z0 na gotowym czole i wymiary półfabrykatu. T0101 zakłada odpowiednią konfigurację korekcji. G40 oznacza, że toru nie kompensuje tu funkcja promienia naroża.
- Podać przykładowo Ø60 i naddatek czołowy oraz sprawdzić wysunięcie z uchwytu. Wtedy X62 daje 1 mm luzu promieniowego, X56 odpowiada ap = 2 mm. Blok 06 ustawia ostrze **na poziomie Z0 poza średnicą**, a nie osiowo przed czołem. Bez pozycji startowej i toru G00 nie da się potwierdzić prześwitu. Rozdzielić dojazd na sprawdzone odcinki z pozycją przed czołem.
- X−1,6 oznacza przejście punktu programowanego o 0,8 mm za oś. Uzasadnić geometrią ostrza, orientacją i dopuszczalnym zakresem X. Unikać uniwersalnej instrukcji przejazdu za oś. Na Z−30 wyjście G01 X62 obrabia również stopień. Od Z2 do Z−30 narzędzie pokonuje 32 mm, z czego nominalnie 30 mm w materiale.
- Na Ø56 oczekiwane n ≈ 1137 obr/min, a przy F0,25 około 284 mm/min. Podczas planowania przy limicie F0,15 odpowiada 450 mm/min. Sprawdzić te wartości w istniejącym symulatorze i dodać drugi wariant z G97 S1000 przed skrawaniem. Limit 3000 jest przykładowy. Sprawdzić ograniczenia maszyny, uchwytu, szczęk, detalu i zamocowania.

#### Źródła i granice

- [Sandvik, frezowanie metryczne, s. 1](https://cdn.sandvik.coromant.com/files/sitecollectiondocuments/services/metal-cutting-e-learning/formulas-and-definitions/formulas-and-deinitions-for-milling-metric-enu.pdf#page=1) oraz [wzory, Ball nose end mills](https://www.sandvik.coromant.com/cs-cz/knowledge/machining-formulas-definitions/milling-formulas-definitions) — Dcap, n, vc. Wyprowadzenie zakresu z przekroju kuli. Nie potwierdzono osobno wydania D24.
- [Haas, tokarka NGC, PDF s. 423](https://www.haascnc.com/content/dam/haascnc/en/service/manual/operator/english---lathe-ngc---operator%27s-manual---2025.pdf#page=423) i [instrukcja tokarki, PDF s. 250](https://www.haascnc.com/content/dam/haascnc/en/service/manual/operator/english---lathe-operator%27s-manual---2011.pdf#page=250) — G96, ograniczenie i G97. To porównanie funkcji. Strony FANUC wskazane w MDX pozostają do sprawdzenia dla właściwej wersji i systemu kodów.
- [Siemens 840D sl, Fundamentals, §6.2, PDF s. 101](https://support.industry.siemens.com/cs/attachments/104433748/PG_Fundamentals_en-US.pdf#page=101) — LIMS i odmiany G96. Nie mieszać składni dwóch sterowań w jednym programie.
- [Vornberger i in., Materials 13, 4571, §3.2](https://www.mdpi.com/1996-1944/13/20/4571) — temperatury maksymalne, wersja HTML bez paginacji.

#### Pytania i decyzje zatwierdzone

1. Jak liczyć? A. Stałe 3,14. B. Pełne π i zaokrąglenie wyniku. C. Dwie wartości równolegle. **B** usuwa rozbieżność suwaka z lekcją.
2. Jak porównać tryby? A. Dwa warianty tego samego toru w GCat. B. Sam tekst. C. Osobny symulator. **A** izoluje wpływ trybu wrzeciona.
3. Gdzie pokazać kulę? A. Przed definicją. B. Za prostym rachunkiem. C. Usunąć. **B** uczy najpierw zależności, potem wyboru średnicy.

Zatwierdzenie dotyczy redakcji. Kod pozostaje przykładem edukacyjnym.

[Powrót do planu](#decyzje) · [Rejestr zadań](#rejestr)

---

<a id="raport-06-02"></a>

## Źródło 06.02

GCat-06-02-Posuw.md

### GCat · 06.02 · Posuw na ostrze, na obrót i minutowy

18 grudnia 2026 · [Lekcja](https://gcat.pl/technologia/obliczenia/posuw) · [MDX 708387d0](https://github.com/mtkittles/GCat/blob/main/content/technologia/obliczenia/posuw.mdx) · szkic · order 20

**P1. Poprawić zdanie „Zmień liczbę ostrzy przy tym samym fz: ślady zagęszczają się”.** W modelu równomiernej podziałki przesunięcie osi między kolejnymi ostrzami pozostaje równe fz. Tekst miesza warunki dwóch różnych prób. Wartości liczbowe w interakcji są prawidłowe.

#### Test wykonany w serwisie

Po zatrzymaniu ruchu w „Frez w rowku” wybrano z = 2 i z = 4 przy fz = 0,10 mm oraz n = 2000 obr/min. Dwa pierwsze wiersze odpowiadają rzeczywistym odczytom. Trzeci to niezależny rachunek do przykładu z tekstu.

| Co pozostaje stałe | z | fn [mm/obr] | vf [mm/min] | fz [mm/ostrze] |
|---|---:|---:|---:|---:|
| fz i n | 2 | 0,20 | 400 | 0,10 |
| fz i n | 4 | 0,40 | 800 | 0,10 |
| G94 F400 i n | 4 | 0,20 | 400 | 0,05 |

**Gotowy tekst**

> Ustaw 2000 obr/min i 0,10 mm na ostrze. Zmień liczbę ostrzy z dwóch na cztery. Między przejściami kolejnych ostrzy oś freza wciąż przesuwa się o 0,10 mm. W ciągu minuty przechodzi jednak dwa razy dłuższą drogę.
>
> Teraz zostaw w programie G94 F400 i te same obroty. Po zmianie freza na czteroostrzowy na jedno ostrze przypada 0,05 mm. Aby zachować 0,10 mm na ostrze, z obliczeń wynika F800. Przed zmianą nastawy sprawdź zalecenia dla nowego freza, szerokość i głębokość skrawania, odprowadzanie wiórów oraz możliwości maszyny.

Dodać do obecnego rysunku przełącznik „Zachowaj fz / Zachowaj vf”. Wyróżnić zmienną obliczaną, zablokować tylko pole zależne. Pozostawić skalę rysunku stałą przy porównaniu. Odbiór według tabeli. Nie oceniano rozstawu kresek klatka po klatce.

#### Kolejność i redakcja

1. Zacząć od pytania „Katalog podaje 0,04 mm na ostrze. Jaką wartość F wpisać na frezarce przy G94?”. Następnie pokazać jeden obrót, przejście od fz do fn, mnożenie przez n, tryb sterowania i rozwiązanie z frezem Ø8. Na końcu rozwinąć chropowatość i wiercenie.
2. Zastąpić „Posuw mówi, jak szybko” przez „Posuw na ostrze i posuw na obrót opisują drogę. Prędkość posuwu vf mówi, jaką drogę narzędzie pokonuje względem przedmiotu w ciągu minuty”. W zdaniu „wystarczy posuw na obrót i obroty” użyć „pomnóż posuw na obrót przez prędkość obrotową wrzeciona”.
3. Wprowadzić jawnie fn = fz × zc i vf = fn × n. Opis „zc to liczba efektywnych ostrzy przypadających na obrót. Sprawdź ją w katalogu narzędzia. Nie licz tylko ostrzy, które w tej chwili dotykają materiału”. Zwykły frez o równomiernej podziałce jest podstawowym przykładem. Przy zmiennej podziałce fz wyraża wartość średnią. Ujednolicić z i zc oraz f i fn w legendach. Zachować zapis F w kodzie.
4. Skrócić krok 4 do „Sprawdź tryb posuwu. W trybie minutowym wpisz jako F wartość vf, a w trybie na obrót wartość fn”. W kroku 5 porównywać z limitem osi prędkość w mm/min. Przy G96 i posuwie na obrót sprawdzić także największe przewidywane n. Dźwięk nie wystarcza do oceny poprawności.
5. Odesłać do [obrotów](https://gcat.pl/technologia/obliczenia/predkosc-skrawania) po wybór średnicy i limitu. Po ograniczeniu n przeliczyć vf ponownie. W [05.02](https://gcat.pl/technologia/plytki-iso/ksztalt-i-promien-naroza) zostawić geometrię naroża, tu relację posuw–czas. Nie duplikować wyprowadzenia przy [wierceniu](https://gcat.pl/technologia/obliczenia/dobor-parametrow-wiercenia).

#### Rysunki i granice modelu

Sprawdzono cztery SVG w DOM, szerokość 608 px, oznaczenia oraz kontrolki. W pierwszym schemacie h = fz opisuje szczególne położenie dla κr = 90°. Zacząć od drugiego rysunku „jeden obrót / jedna minuta”. Wyrównać napis „Vf” do vf i „ślady co f” do „odstęp śladów fn”. W trzecim usunąć podpis „Każde ostrze zbiera warstwę fz”. W czwartym oznaczyć powiększenie pionowe i promień 0,8 mm. Na telefonie sprawdzić 320 i 390 px, w tym zawijanie pięciu przycisków, przecinek w 0,10, odczyt µm, dotyk, zatrzymanie i ograniczenie ruchu. Nie przeprowadzono odbioru telefonu ani pełnej kontroli kontrastu i 3D.

**Korekta merytoryczna do ramki ostrzegawczej**

> Posuw na ostrze opisuje przesunięcie freza. Grubość warstwy skrawanej zmienia się w czasie przejścia ostrza. Przy prostym ostrzu i κr = 90° maksimum może osiągnąć fz, jeśli łuk kontaktu obejmuje położenie maksymalnej grubości. Przy frezowaniu bocznym z ae mniejszym od połowy średnicy roboczej maksimum jest mniejsze.

Przykład kontrolny dla 06.03 — przy κr = 90°, D = 10 mm i ae = 1 mm współczynnik 2√(ae × (D − ae))/D = 0,6. Dla fz = 0,10 mm maksymalna grubość wynosi 0,06 mm. Przy ae = 5 mm wynosi 0,10 mm. Samo frezowanie bokiem nie rozstrzyga tej kwestii. Rozróżnić warstwę przed odkształceniem i powstały wiór. Szczegóły w [06.03](https://gcat.pl/technologia/obliczenia/grubosc-wiora).

#### Rachunki

- Głowica 0,1 × 10 × 500 = 500 mm/min. Toczenie 120/500 = 0,24 mm/obr. Oba wyniki poprawne. W źródle MMC przykład można czytać również w kierunku odwrotnym.
- Suwak z MDX daje 0,05 × 4 × 4800 = 960 mm/min. Skrajne kombinacje dają 10 i 43 200 mm/min. To testy arytmetyczne, nie potwierdzenie zakresu maszyny. Zaznaczyć „wynik obliczony” i nie ucinać wyniku do limitu bez pokazania nowego fz.
- Wiercenie Ø10, vc = 80, fn = 0,2. Przy 3,14 wynik 2548 i 510 jest spójny. Z pełnym π otrzymujemy 2546,48 obr/min oraz 509,30 mm/min. Przyjąć S2546 i F509 w trybie minutowym.
- Toczenie rε = 0,8 mm. Wzór h ≈ 1000 fn²/(8rε) daje 6,25 i 1,5625 µm, po typowym zaokrągleniu 6,3 i 1,6. Dokładna strzałka łuku 1000 × (rε − √(rε² − (fn/2)²)) daje ok. 6,275 i 1,564 µm. Dla fn > 2rε pierwiastek nie jest rzeczywisty, a już w pobliżu tej granicy przybliżenie jest nieodpowiednie. Model wymaga tworzenia śladów przez łuk naroża. Nie stosować wprost do geometrii wygładzającej.
- Zamiast „ma większy wpływ” wpisać „Przy stałym promieniu zmniejszenie fn o połowę zmniejsza obliczoną wysokość śladu około czterokrotnie. Przy tej samej drodze i stałych obrotach czas ruchu roboczego się podwaja”. Nie utożsamiać h z wynikiem pomiaru Ra ani Rz. Oznaczyć wysokość śladu hteor, aby odróżnić ją od h warstwy skrawanej.

#### G-kod i symulator

Po odzyskaniu połączenia z przeglądarką uruchomiono osadzony przykład XY. Podczas dojazdu odczytano X−9,12 Y18,25 Z50, S4777, T02 „Frez walcowy”. Nie potwierdzono pełnego przejścia, średnicy modelu T02, korekcji H2, czasu ani wyniku bryłowego. Poniżej analiza programu.

- G21 G90 G94 G17 oznacza tutaj mm, współrzędne absolutne, mm/min i XY. Dopisać założenie G54 w narożu na górnej powierzchni, materiał X0…80, Y0…40, Z−20…0. Sam komentarz o wymiarach nie ustala bazy. Potwierdzić T2 Ø8, zc = 3, korekcję długości i prześwit przy ruchu G43 oraz położenie zacisków poza torem. G40 oznacza prowadzenie osi freza po środku rowka.
- S4777 i F573 dają fz ≈ 0,03998 mm. Dla pełnego π potrzeba S4775 i F573. Zmienić jednocześnie wzór, kod i omówienie. Przy n = 4775 posuw na obrót wynosi około 0,12 mm. Nie przenosić liczby 573 do trybu na obrót.
- Przy Y20 teoretyczne krawędzie to Y16 i Y24. W X−10 i X90 zostaje po 6 mm odstępu od materiału do obwodu. Z5 → Z−2 z F200 to 7 mm poza materiałem, czyli 2,10 s. X−10 → X90 to 100 mm z F573, czyli 10,47 s. Kontakt od X−4 do X84 obejmuje 88 mm i ok. 9,21 s. Łącznie oba ruchy G01 trwają idealnie 12,57 s bez dynamiki. Nie używać 80 mm jako drogi całego bloku. Powiązać z [czasem maszynowym](https://gcat.pl/technologia/obliczenia/czas-maszynowy).
- W GCat dodać przełączanie podświetlenia bloków F200/F573 i jednostki przy odczycie F. Test odbioru ma pokazać X90 Y20 Z−2 przed wycofaniem, następnie Z50. Obok zachować przykład tokarski G99 z 06.01. Na frezarce rozróżnić G98 (powrót na poziom początkowy) oraz G99 (poziom R) w odpowiednich cyklach. Nie mieszać z tokarką w systemie A.

#### Źródła

- [Mitsubishi Materials C009B, PDF s. 14, toczenie](https://data.mmc-carbide.com/5916/5837/2554/catalog_c009b_r_technical_data.pdf#page=14) i [s. 25, frezowanie](https://data.mmc-carbide.com/5916/5837/2554/catalog_c009b_r_technical_data.pdf#page=25) — 0,24 mm/obr, wysokość teoretyczna, zależność fz i vf.
- [Sandvik, s. 1](https://cdn.sandvik.coromant.com/files/sitecollectiondocuments/services/metal-cutting-e-learning/formulas-and-definitions/formulas-and-deinitions-for-milling-metric-enu.pdf#page=1) — efektywna liczba ostrzy. [Wzory szczegółowe, sekcja straight cutting edge](https://www.sandvik.coromant.com/cs-cz/knowledge/machining-formulas-definitions/milling-formulas-definitions) — warunek ae i κr.
- [Haas, frezarka, PDF s. 420](https://www.haascnc.com/content/dam/haascnc/en/service/manual/operator/english---mill-ngc---operator%27s-manual---2025.pdf#page=420), [zeszyt programowania, PDF s. 80](https://www.haascnc.com/content/dam/haascnc/en/service/reference/programming-workbooks/mill---programming-workbook.pdf#page=80) i [tokarka, PDF s. 250](https://www.haascnc.com/content/dam/haascnc/en/service/manual/operator/english---lathe-operator%27s-manual---2011.pdf#page=250) — porównanie trybów posuwu i powrotu. Specyficzną tabelę FANUC dla systemów A/B/C oraz paginację podręcznika Zaleskiego i Matuszaka pozostawiono do niezależnego potwierdzenia.

#### Pytania i decyzje zatwierdzone

1. Co blokować w interakcji? A. Tylko fz. B. Tylko vf. C. Wybór stałej wielkości. **C** pozwala odtworzyć oba przypadki z lekcji.
2. Który rysunek pierwszy? A. Jeden obrót. B. Pocienienie. C. Profil powierzchni. **A** wprowadza jednostki przed wyjątkami.
3. Jak pokazać program? A. Drugi odtwarzacz. B. Dwa wyróżnione ruchy w obecnym GCat. C. Tylko listing. **B** pokazuje, gdzie zaczyna się właściwe frezowanie.

Decyzje dotyczą treści i testów. Nie zmieniano repozytorium ani publikacji.

[Powrót do planu](#decyzje) · [Rejestr zadań](#rejestr)

---

<a id="raport-06-03"></a>

## Źródło 06.03

GCat-06-03-Grubosc-wiora.md

### GCat · 06.03 · Grubość wióra i pocienienie

18 grudnia 2026 · [Lekcja](https://gcat.pl/technologia/obliczenia/grubosc-wiora) · [MDX ebfcac8d](https://github.com/mtkittles/GCat/blob/main/content/technologia/obliczenia/grubosc-wiora.mdx) · order 30 · szkic

Katalog w serwisie (37c8d6e) i osiem plików w content/technologia/obliczenia mają zgodną kolejność 10–80. Audyt bez zmian w repozytorium i publikacji.

**P1 · W kroku 3 można drugi raz skorygować posuw.** Obecna procedura pozwala zacząć od gotowego fz producenta, po czym dzieli je przez współczynnik pocienienia. Dla Ø20 i ae = 2 mm już skorygowane 0,17 mm/ostrze wzrosłoby do 0,283 mm/ostrze. W modelu 90° daje to hex = 0,17 mm wobec celu 0,10 mm. Zmienić procedurę przed udostępnieniem przykładu jako instrukcji nastaw.

#### Tekst do wstawienia

> Posuw na ostrze fz mówi, o ile przesuwa się oś freza między przejściami kolejnych ostrzy przy równomiernej podziałce. Maksymalna grubość warstwy skrawanej hex opisuje materiał przed odkształceniem. Gotowy wiór ma już inny kształt i grubość.
>
> Sprawdź, dla jakiego zagłębienia i szerokości skrawania producent podał posuw. Jeśli fz dotyczy Twoich warunków, użyj go bez ponownej korekty. Jeśli dotyczy innych warunków, sprawdź tabelę korekt lub kalkulator producenta. Jeżeli znasz docelowe hex, oblicz fz dla geometrii i toru freza. Sprawdź też, czy korekty nie wykonuje już CAM.
>
> Przy wąskim przejściu bocznym ostrze pracuje na krótkim łuku. Przy frezowaniu współbieżnym zaczyna od najgrubszej warstwy i kończy przy grubości bliskiej zeru. Przy przeciwbieżnym kolejność jest odwrotna. W narożu szerokość skrawania może wzrosnąć. Sprawdź największe obciążenie na całej ścieżce przed zwiększeniem posuwu.

To zastępuje także „ostrze wychodzi […] zanim” przy ilustracji współbieżnej i niejasne „pracuje za lekko”. Usunąć zalecenie kilkukrotnego zwiększania posuwu poniżej 10%. Przy 9% mnożnik geometryczny to dopiero 1,75. Tarcie zależy również od zaokrąglenia krawędzi, bicia i materiału. Hałas nie identyfikuje jednej przyczyny.

#### Układ i rachunki kontrolne

Po [posuwie](https://gcat.pl/technologia/obliczenia/posuw) pokazać najpierw frez 90°, następnie kąt, potem ich połączenie. Kąt zaangażowania φ umieścić obok widoku z góry. „Kąt przyporu” może kojarzyć się z przekładniami. Przekrój toczenia i siłę wydzielić jako rozwinięcia. Scalić końcowe ostrzeżenia o danych producenta z pierwszym krokiem. Zostawić pojedynczy odsyłacz do [mocy i momentu](https://gcat.pl/technologia/obliczenia/moc-i-moment).

Dla prostej krawędzi przy frezowaniu bocznym przyjąć x = ae/Dcap, gdzie Dcap to średnica skrawania na danej głębokości. Dla 0 < x < 0,5 użyć C = 2√(x(1−x)), dla 0,5 ≤ x ≤ 1 przyjąć C = 1. Wtedy hex ≈ fz · sin κr · C. Dotyczy podanego układu kontaktu. Przy planowaniu symetrycznym stosować osobny wariant producenta. Dla płytek okrągłych i freza kulistego zmienia się geometria. Nie podstawiać bezwarunkowo nominalnego Dc. Przy ae = 0 brak skrawania, zablokować obliczenie odwrotne.

| Próba | Oczekiwany wynik |
|---|---|
| 45°, C = 1, hex = 0,15 mm | fz = 0,21213 mm/ostrze, tabelaryczne 0,21 poprawne |
| 90°, Ø20, ae = 2 mm | φ = arccos(0,8) = 36,87°, 10,24% obrotu, C = 0,6 |
| Jak wyżej, cel 0,1 mm | fz = 0,16667, wzrost o 66,7%. Po zaokrągleniu do 0,17 wzrost o 70%, hex = 0,102 mm |
| 45°, Dcap = 20 mm, ae = 2 mm, cel 0,1 mm | fz ≈ 0,23570 mm/ostrze, wyłącznie ilustracja |
| 90°, ae = 10 lub 20 mm, Dcap = 20 mm | φ = 90° lub 180°, w obu hex = fz |
| Skrajne nastawy wzoru z suwakami | 0,02 × 0,28 = 0,0056 mm oraz 0,3 × 1 = 0,3 mm |

#### Toczenie i siła

Dla prostej części ostrza, pomijając naroże, h = fn sin κr, b = ap/sin κr, AD = fn ap. Dla fn = 0,4 mm/obr i ap = 2 mm pole 0,8 mm² jest poprawne. Przy 45° otrzymujemy 0,282843 i 2,82843 mm. Przy 95° h ≈ 0,39848 mm. Równa objętość wymaga jeszcze tej samej drogi skrawania, równe Q tej samej prędkości skrawania.

**P1 · Wykres podaje 2164, tekst 2163, a zapisane podstawienie 0,28 daje 2170.** Liczyć kc = kc1,1 · (h/1 mm)^(−mc), Fc = kc AD. Przy założonych 1500 N/mm² i 0,29 dla 90° wychodzi 1956,56 N/mm² i 1565,25 N, dla 45° 2163,43 N/mm² i 1730,75 N. Na wykresie wyświetlić 2163 i w podstawieniu użyć 0,4 sin 45°. Dla h = 0 nie ekstrapolować modelu.

> Przy stałym polu przekroju i tych samych współczynnikach model przewiduje wzrost głównej siły skrawania o 10,6%. Przy stałej prędkości skrawania o tyle samo wzrasta moc skrawania.

Usunąć „chroni krawędź”. Zmiana kąta wpływa też na kierunki obciążenia. Para parametrów to założenie dydaktyczne, bez potwierdzenia dla konkretnej stali i prędkości.

#### Testy i prezentacja

W serwisie odczytano pięć SVG o szerokości 608 px. Rysunki kąta i pocienienia wymagają dopisków odpowiednio C = 1 oraz κr = 90°. „Pełny wiór” zastąpić przez „Maksimum równe fz”. Przekrój dobrze zestawia obie szerokości, dodać jednostki długości. W widoku z góry zaznaczyć początek kontaktu. Na wykresie kc ujednolicić punkt z rachunkiem.

Klawiaturą ustawiono ae/Dc na 0,5 przy fz = 0,1. Wzór pokazał 0,1 mm prawidłowo. Osobny diagram pozostał przy 0,10 i 0,060 mm. Podpisać „Niezależna próba” lub współdzielić nastawy. Na 320 i 390 px sprawdzić etykiety obu noży, ułamki, odczyt punktów bez najechania i obsługę dotykiem. To otwarte testy. Brak listingu i modelu 3D w MDX. W obecnym symulatorze GCat zaplanować dwa osobne przejścia po identycznych półfabrykatach dla ae = 2 i 10, z tym samym fz i zaznaczonym łukiem. Wynik siły pokazywać jako obliczenie poza symulacją toru.

#### Źródła

- [Sandvik, wzory frezowania, PDF s. 1](https://cdn.sandvik.coromant.com/files/sitecollectiondocuments/services/metal-cutting-e-learning/formulas-and-definitions/formulas-and-deinitions-for-milling-metric-enu.pdf#page=1) i [sekcja Formulas for milling cutters having a straight cutting edge](https://www.sandvik.coromant.com/cs-cz/knowledge/machining-formulas-definitions/milling-formulas-definitions) — średnica robocza, położenie przedmiotu i oba zakresy ae.
- [Sandvik, podręcznik zastosowań HRSA, PDF s. 74](https://cdn.sandvik.coromant.com/files/sitecollectiondocuments/downloads/global/technical%20guides/en-gb/c-2920-034.pdf#page=74) — wpływ kąta. Nie przenosić konkretnych nastaw między materiałami.
- [Badania Ck45 i Ti6Al4V, s. 2871–2908, fragment Kienzle–Victor](https://link.springer.com/article/10.1007/s00170-024-14597-2) — empiryczny charakter zależności. Nie potwierdzono osobno stron D22–23, polskiego wydania s. 28–29 ani tabeli ISCAR. Wyniki liczbowe przeliczono niezależnie.

#### Pytania i zatwierdzone decyzje

1. Co wprowadza operator? A. Tylko fz. B. Tylko hex. C. Wybiera daną i warunki odniesienia. **C**, bo rozróżnia gotową nastawę od celu.
2. Jak pokazać kąt? A. Osobno bez szerokości. B. Po przykładzie 90° z tym samym łukiem. C. Od razu wszystkie geometrie. **B**, bo zmienia jedną wielkość naraz.
3. Gdzie umieścić siłę? A. Na początku. B. Usunąć. C. W rozwinięciu z odsyłaczem do 06.06. **C**, bo zachowuje przykład tokarski bez przerywania doboru fz.

[Powrót do planu](#decyzje) · [Rejestr zadań](#rejestr)

---

<a id="raport-06-04"></a>

## Źródło 06.04

GCat-06-04-Czas-maszynowy.md

### GCat · 06.04 · Czas maszynowy

18 grudnia 2026 · [Lekcja](https://gcat.pl/technologia/obliczenia/czas-maszynowy) · [MDX 7118dfb9](https://github.com/mtkittles/GCat/blob/main/content/technologia/obliczenia/czas-maszynowy.mdx) · order 40 · szkic

Katalog w serwisie (37c8d6e) i osiem plików w content/technologia/obliczenia mają zgodną kolejność 10–80. Audyt bez zmian w repozytorium i publikacji.

**P1 · Pokazać trzy różne czasy dla tego samego programu.** 12,4 s jest poprawnym wynikiem dla bloku wzdłużnego. Oba ruchy G01 zajmują idealnie 13,0 s. Czas całego cyklu wymaga jeszcze danych o ruchach szybkich i czynnościach pomocniczych. W odtwarzaczu najpilniejsza jest etykieta X, bo widoczna liczba stanowi połowę wartości w kodzie.

#### Test wykonany w serwisie

W widoku ZX wybrano blok G01 X42. i wykonano krok naprzód oraz wstecz. Na początku ruchu ekran pokazuje X 18.00, na końcu X 21.00, w obu położeniach Z −60.00, F 0.25, S 1200, T101. Odczyty odpowiadają promieniom. To nie dowodzi błędu samego toru. Przy programowaniu średnicowym proponuję „X Ø36,00 · R18,00” oraz „X Ø42,00 · R21,00”. Zachować T0101 w odczycie dydaktycznym, nazwać osobno narzędzie i korekcję.

Stoper dla dwóch przejść wyświetla 25,6 s łącznie. Po wybraniu trzech odczytano 37,2 s skrawania i 1,2 s ruchów szybkich, razem 38,4 s. Przy równych przejściach model przypisuje 0,4 s na każde. Dla trzech przejść są dwa powroty **między nimi**. Jeśli uwzględniono także końcowy odjazd, nazwać go i pokazać odcinki. Bez danych o drodze i szybkości nie można potwierdzić czasu powrotów. Stoper jest osobnym ćwiczeniem, nie pomiarem programu.

#### Gotowa redakcja i kolejność

> Ile trwa ruch od Z2 do Z−60? Nóż pokonuje 62 mm. Pierwsze 2 mm przejeżdża przed materiałem, następne 60 mm toczy wałek. Przy 1200 obr/min i posuwie 0,25 mm/obr pokonuje 300 mm w minutę, czyli 5 mm w sekundę. Cały ruch trwa 12,4 s, w tym 12 s przypada na odcinek w materiale. To oszacowanie przy stałej prędkości posuwu.
>
> Aby oszacować czas programu, rozpisz kolejne ruchy. Zaznacz, gdzie narzędzie skrawa, a gdzie jedzie poza materiałem. Dolicz czasy wymiany narzędzi, rozpędzania wrzeciona i postojów, o ile nie pokrywają się z innymi czynnościami.

Tytuł „Czas przejścia i czas cyklu” przy zachowanym adresie. Nie używać zamiennie czasu maszynowego, kontaktu z materiałem i tg w dowolnej operacji. Po otwarciu dać wzór L/vf, rysunek dobiegu, program i stoper. Potem głowica, planowanie czoła i rozwijana norma czasu. Złączyć „Którą drogę przyjąć” z ostrzeżeniem na końcu. Definicje jednostek pozostawić w [06.02](https://gcat.pl/technologia/obliczenia/posuw). „Obroty stoją na limicie” → „Po osiągnięciu limitu wrzeciono utrzymuje stałą prędkość obrotową”. „Czas detalu” → „czas wykonania jednej sztuki”.

#### Geometria, wzory i jednostki

- Przy stałym vf czas w sekundach to 60 L/vf. Dla różnych bloków sumować 60 Li/vfi. Ujednolicić L i lm. Dla 100 mm, 0,2 mm/obr, 1000 obr/min jest 30 s. Skrajne kombinacje suwaków MDX dają 0,3 s i 1800 s. Wyniki to granice rachunku bez dynamiki.
- L = ld + l + lw. Przy odsadzeniu lw = 0 dla ruchu osiowego kończącego się na ściance. Osobno ująć przejazd poprzeczny. Zakresów 1–5 i 1–3 mm nie przedstawiać jako nastaw. Przy otworze przelotowym trzeba uwzględnić długość stożka wierzchołkowego i wolną przestrzeń pod detalem. Szczegóły odesłać do [wiercenia](https://gcat.pl/technologia/obliczenia/dobor-parametrow-wiercenia).
- W przykładzie MMC przywrócić szerokość 100 mm i zaznaczyć położenie głowicy. Przy starcie i końcu osi po jednym promieniu poza obrysem L = 300 + 2 × 100 = 500 mm. Dla 16 efektywnych ostrzy, 200 obr/min i 0,25 mm/ostrze vf = 800 mm/min, czas 37,5 s. Z dodatkowymi 5 mm na każdym końcu będzie 38,25 s. Dla przesuniętego toru i łuków wjazdu odczytać drogę osi z programu. Sam wymiar detalu nie wyznacza L.
- Naddatek promieniowy 4 mm przy ap = 2 mm oznacza dwa przejścia, łącznie 124 mm i 24,8 s. Wzór i = naddatek/ap stosować wprost przy całkowitym ilorazie. W przeciwnym razie zaplanować podział, uwzględnić wykończenie i minimalne ap. Przy różnych fn lub n liczyć osobno. Program Ø40 → Ø36 zbiera tylko 2 mm promieniowo. Dla drugiego przejścia z tego samego przykładu trzeba jawnie określić Ø32 jako cel, o ile geometria na to pozwala.

#### Program w GCat

Założenia do dopisania nad kodem — tokarka z G99 w mm/obr, X średnicowo, G54 Z0 na czole i X0 na osi, dodatni Z poza wałkiem, G97, bez aktywnej kompensacji promienia. G18 wybiera ZX, G21 mm, G40 odwołuje kompensację promienia, G80 odwołuje cykl. Nie przenosić automatycznie G94/G95 z odsyłacza frezarskiego na ten system.

| Blok | Droga fizyczna | Czas idealny |
|---|---:|---:|
| G01 Z−60. F0.25 od Z2 | 62 mm | 12,4 s |
| G01 X42. od Ø36 przy modalnym F | 3 mm | 0,6 s |
| Oba ruchy robocze | 65 mm | 13,0 s |

Drugi ruch obejmuje nominalnie 2 mm do Ø40 po czole stopnia i 1 mm poza średnicą. Zachować G01. Nie zastępować całego odcinka ruchem szybkim. Sprawdzić możliwość obróbki w tym kierunku daną oprawką, promień naroża CNMG 120408 i korekcję punktu odniesienia. Zostaje nominalnie 20 mm wysięgu między końcem przejścia i początkiem mocowania, co nie rozstrzyga prześwitu oprawki i szczęk. Pierwszy i ostatni G00 wymagają znanej pozycji wyjściowej, zakresów osi i kontroli toru. W widoku ZX podświetlić dwa wiersze z czasami. Nie potwierdzono sumy w statystykach pełnego symulatora, modelu 3D, kolizji ani wykonania na sterowaniu.

#### Planowanie czoła i norma

G96 opisuje prędkość skrawania. Wzrost vf zachodzi przy stałym fn. Przy stałym posuwie minutowym wzór na czas jest inny. Dodać Rgr = 1000 vc/(2π nmax), vc w m/min, promienie w mm. Przy R1 = 50 mm, vc = 200, fn = 0,2 i nmax = 3000 wychodzi Rgr = 10,6103 mm, czyli X Ø21,2207. T1 = 0,187508 min, T2 = 0,017684 min, suma 0,205191 min = 12,31 s. G97 S1000 daje 15 s, ale przy Ø100 odpowiada ok. 314 m/min. Nie jest to porównanie przy identycznej vc.

Jeżeli start leży wewnątrz limitu, cały ruch liczyć przy nmax. Jeżeli koniec wypada przed osiągnięciem limitu, użyć tylko różnicy kwadratów promieni początku i końca. Przy przekroczeniu granicy do drugiego składnika wstawić Rgr − Rkoniec. Wzory zakładają natychmiastową zmianę obrotów. Odesłać do [06.01](https://gcat.pl/technologia/obliczenia/predkosc-skrawania) po dobór ograniczenia wrzeciona.

Rysunek normy zawiera tpt, przykład je pomija. Wstawić „Przyjmujemy tpt = 0 i udział czasu uzupełniającego 12% wyłącznie do przykładu”. Oznaczyć partię N dla odróżnienia od obrotów. tw = 0,8, tu = 0,096, tj = 0,896, tk = 30/50 + 0,896 = 1,496 min/szt. Całość 74,8 min, udział tg ≈ 33,4%. Większa partia rozkłada koszt czasowy ustawienia na więcej sztuk, bez skrócenia samego cyklu.

#### Rysunki i odbiór

Cztery SVG po 608 px w przeglądarce. Na pierwszym dodać po R z obu stron, na drugim linię Z0 i kierunek, na trzecim oddzielić dobieg od kontaktu. Czwarty rozbić na dwa poziomy rozwijane, rozwinąć „potrzeby” do „potrzeby fizjologiczne”. Na 320/390 px sprawdzić indeksy ld/lw, odstępy przycisków, pauzę stopera, jednoczesną widoczność X i bloku oraz ułamki G96. Brak testu telefonu.

#### Źródła

- [MMC, dane techniczne, PDF s. 22](https://data.mmc-carbide.com/7516/8447/8324/catalog_c010tw_technical_data.pdf#page=22) — przykład głowicy FC200. [Sandvik, toczenie s. 1](https://cdn.sandvik.coromant.com/files/sitecollectiondocuments/services/metal-cutting-e-learning/formulas-and-definitions/formulas-and-deinitions-for-turning-metric-enu.pdf#page=1) i [frezowanie s. 1](https://cdn.sandvik.coromant.com/files/sitecollectiondocuments/services/metal-cutting-e-learning/formulas-and-definitions/formulas-and-deinitions-for-milling-metric-enu.pdf#page=1) — sposoby wyrażania drogi i posuwu.
- [Politechnika Rzeszowska, wykład 3, s. 9–11](https://e-learning.prz.edu.pl/pluginfile.php/95041/mod_resource/content/1/Materia%C5%82y%20do%20wyk%C5%82adu%203.pdf#page=9) — składniki tk, w tym tpt.
- [Haas, tokarka NGC 2025, wykaz PDF s. 352, hasła s. 389–390](https://www.haascnc.com/content/dam/haascnc/en/service/manual/operator/english---lathe-ngc---operator%27s-manual---2025.pdf#page=352) — G96–G99. Nie potwierdzono wskazanych w MDX stron FANUC i zakresów MorekTECH. Całkowanie i czasy bloków sprawdzono niezależnie.

#### Pytania i zatwierdzone decyzje

1. Co pokazuje wynik? A. Kontakt. B. Tylko cykl. C. Odcinek, sumę G01 i osobno cykl. **C**, bo tłumaczy różnicę 12,4 i 13 s.
2. Jak wyświetlić X? A. Sam promień. B. Średnica z pomocniczym R. C. Bez X. **B**, bo można porównać odczyt z kodem.
3. Gdzie umieścić normowanie? A. Przed drogą. B. W rozwinięciu na końcu. C. Usunąć. **B**, bo zachowuje rachunek partii dla praktyka.

[Powrót do planu](#decyzje) · [Rejestr zadań](#rejestr)

---

<a id="raport-06-05"></a>

## Źródło 06.05

GCat-06-05-Wydajnosc-skrawania.md

### GCat · 06.05 · Wydajność skrawania Q

18 grudnia 2026 · [Lekcja](https://gcat.pl/technologia/obliczenia/wydajnosc-skrawania) · [MDX 3316f50d](https://github.com/mtkittles/GCat/blob/main/content/technologia/obliczenia/wydajnosc-skrawania.mdx) · order 50 · szkic

Katalog w serwisie (37c8d6e) i osiem plików w content/technologia/obliczenia mają zgodną kolejność 10–80. Audyt bez zmian w repozytorium i publikacji.

**P1 · Umożliwić odtworzenie przykładu ISCAR i warunkowo porównywać moc.** Dla vf = 459 mm/min wynik 413,1 cm³/min jest poprawny. Kalkulator w lekcji pokazuje 414 przy 460 mm/min. Krok 10 od 50 wyklucza 459. Zmienić krok na 1, start na 459 i dodać „Przywróć przykład”. Podwojenie Q oznacza podwojenie mocy netto tylko przy stałym kc.

#### Tekst otwierający i tok nauki

> Wydajność objętościowa skrawania Q mówi, jaką objętość materiału usuwasz w jednostce czasu. Wyobraź sobie frez, który na prostym odcinku zbiera pas o głębokości 5 mm i szerokości 40 mm. Przy posuwie 600 mm/min w minutę usunie 120 000 mm³, czyli 120 cm³ litego materiału. Luźne wióry zajmą inną objętość.
>
> Porównując dwa sposoby wykonania kieszeni, sprawdź, jak długo frez rzeczywiście zbiera materiał. Na wejściu, w narożach i przy wyjściu zmieniają się szerokość skrawania lub prędkość posuwu. Czas całego cyklu obejmuje też przejazdy poza materiałem.

Najpierw powyższy przykład z animacją, potem przeliczenie z danych katalogowych, następnie toczenie, porównanie A/B i moc. Wiercenie zostawić jako rozwinięcie z jednym wyprowadzeniem. Trzy wzmianki o mocy zastąpić krótkim warunkiem i jednym linkiem do [06.06](https://gcat.pl/technologia/obliczenia/moc-i-moment). Zamiast „Q opisuje obróbkę zgrubną” dać „Q szczególnie pomaga porównywać zgrubne usuwanie naddatku. Przy wykańczaniu sprawdź przede wszystkim wymiar, kształt i jakość powierzchni”.

#### Niezależne przeliczenie

| Przykład | Wynik i warunek |
|---|---|
| Głowica Ø250, zc = 12 | n = 152,789 obr/min. Dla wybranych 153 obr/min vf = 459 mm/min i Q = 5 × 180 × 459 / 1000 = 413,1 cm³/min. Bez zaokrąglenia n wyszłoby 412,53. Rozróżnić wielkości teoretyczne i nastawy |
| Dwa przekroje 5 × 40 i 20 × 10 | Oba 200 mm². Oba dają 120 cm³/min **przy tym samym vf = 600 mm/min**. Nie wynika z tego równe obciążenie ostrza |
| Toczenie | 120 × 3 × 0,2 = 72 cm³/min. Wartość vc w m/min wnosi mnożnik 1000, który znosi przeliczenie mm³ na cm³. Przy precyzyjnym bilansie objętości wałka użyć pierścienia i drogi osiowej |
| Naddatek 500 cm³ | 500/72 = 6,9444 min = 6 min 56,7 s. „Z kostki […] toczenie” zmienić na „Z wałka trzeba usunąć 500 cm³ materiału. Załóż stałe Q = 72 cm³/min podczas skrawania” |
| Wiercenie Ø10 | π × 10² × 200/4000 = 15,708 cm³/min |
| Wiercenie Ø12 | 90 × 12 × 0,2/4 = 54 cm³/min. Z π otrzymujemy 2387,32 obr/min, vf = 477,46 mm/min. Po przyjęciu S2387 i G94 F477 wynik 53,95 cm³/min. Dla istniejącego F478 wychodzi 54,06 cm³/min |
| Suwaki wzoru | Minimum 0,025, maksimum 12 000 cm³/min. Przy jednej cyfrze po przecinku minimum może wyglądać jak zero. Użyć zmiennej precyzji i opisu „zakres rachunkowy” |

S2389 w [06.07](https://gcat.pl/technologia/obliczenia/dobor-parametrow-wiercenia) odpowiada π ≈ 3,14. Ujednolicić oba artykuły i listing w jednym kroku. Zamiast „pole otworu skraca się ze średnicą” wstawić „Po podstawieniu n = 1000 vc/(πD) w liczniku zostaje jeden czynnik D”. Dla wiercenia w pełnym materiale przy pełnym zagłębieniu części skrawającej liczy się pole koła i prędkość osiowa. Liczba ostrzy wpływa na przeliczenie fz na fn. Przy powiększaniu otworu uwzględnić π(D²−d²)/4. W G83 nie zaliczać nawrotów i ponownych dojazdów do stałego ubytku.

Przy toczeniu zastąpić „przekrój ma wymiary ap × fn” przez „pole idealnego przekroju wynosi ap · fn. Grubość i szerokość zależą od kąta przystawienia”. Powiązać z [06.03](https://gcat.pl/technologia/obliczenia/grubosc-wiora). Dla wałka Ø40 → Ø36 na długości 60 mm z [06.04](https://gcat.pl/technologia/obliczenia/czas-maszynowy) objętość nominalna wynosi π(40²−36²)60/4000 = 14,326 cm³. Przy 12 s kontaktu średnia wynosi 71,63 cm³/min. To odpowiada średnicy średniej 38 mm przy 1200 obr/min, ap = 2 i fn = 0,25. Nie wliczać 2 mm dobiegu do objętości. W obecnym symulatorze GCat użyć właśnie tego bloku z nakładką „objętość / czas kontaktu”. W MDX 06.05 nie ma programu ani bryły 3D. Objętość wyliczono analitycznie, bez pomiaru modelu.

#### Porównanie kieszeni i mocy

> Przyjmijmy dla obu wariantów kc = 2000 N/mm² i stałe warunki na całej drodze skrawania. Wariant A usuwa 72 cm³/min, więc na 300 cm³ potrzeba 4 min 10 s. Wariant B usuwa 144 cm³/min i potrzebuje 2 min 5 s. Obliczona moc netto wynosi odpowiednio 2,4 i 4,8 kW. Rzeczywisty czas cyklu zależy też od toru i osiągalnego posuwu.

Przed wyborem B sprawdzić dopuszczalne ap ≥ 12 mm, czynną długość ostrza, luz korpusu, wysięg, usuwanie wiórów i zmiany zaangażowania. Dla A sprawdzić, czy średnica pozwala na ae = 30 mm. Brakuje D, n i zc, więc nie da się potwierdzić fz ani momentu. W [strategii trochoidalnej](https://gcat.pl/technologia/strategie/frezowanie-trochoidalne) geometria zmienia się po łuku. Wydajność całej kieszeni liczyć z faktycznej objętości i czasu, unikając ponownego zliczania pustych fragmentów toru.

Pc = Q kc/60 000 w kW dla podanych jednostek. Przy 72 i 3100 otrzymujemy 3,72 kW netto, przy η = 0,8 wymagane 4,65 kW na wejściu napędu. W następnym artykule rozdzielić symbole Pc i Pnap, gdyż wzór ze sprawnością również podpisano Pc. Porównywać moce po tej samej stronie układu. Wydajność właściwa Q/Pc = 19,35 cm³/(kW·min). Unikać symbolu V równocześnie dla objętości i wydajności właściwej. Poprawić „z wzorów” na „ze wzorów”, „ile wióra daje jeden kilowat” na „jaką objętość materiału usuwamy w minutę przy mocy skrawania 1 kW”.

**P1 · Oddzielić kc1 od roboczego kc.** Wykres materiałów jest przeliczeniem wartości odniesienia przy h = 1 mm. Podpisać „Porównanie dla referencyjnego kc1”. Nie traktować zakresów jako gwarantowanych osiągów. Dla danych z MDX przeliczono 60 000/kc1 w odwrotnej kolejności końców.

| Materiał | cm³/(kW·min) |
|---|---:|
| Aluminium | 75,0–85,7 |
| Żeliwo | 42,3–52,2 |
| Stal niestopowa | 31,6–44,4 |
| Tytan | 28,4–35,3 |
| Stal nierdzewna | 27,9–32,0 |
| Stopy żaroodporne | 18,2–23,1 |
| Materiały hartowane | 12,8–13,3 |

#### Testy w serwisie i odbiór

Cztery SVG o szerokości 608 px. W pierwszym zaznaczyć objętość po minucie oraz jednostkę, w drugim odróżnić kierunek obrotu i posuwu. W trzecim po zmianie ap z 5 na 10 przy ae = 40 i vf = 600 odczytano wzrost Q ze 120 do 240. Skala zmieniła się z 200 na 300 cm³. W porównaniu A/B zablokować wspólną skalę, żeby dwukrotna różnica była widoczna. Maksimum ap = 10 w animacji uniemożliwia próbę 20 × 10. Umożliwić oba ustawienia lub zmienić parę na 5 × 40 oraz 10 × 20.

Po pauzie odczytano 4 s i 14,0 cm³. Przy 240 cm³/min wartość odpowiada 3,5 s. Możliwe zaokrąglenie czasu. Wyświetlać dziesiąte części sekundy i sprawdzić w 15 s oczekiwane 60 cm³. Na czwartym SVG widnieje „13–13”. Przywrócić dziesiętne zgodnie z tabelą.

W [kalkulatorze](https://gcat.pl/kalkulator) potwierdzono pola Q, mocy i momentu w widoku frezowania i po przełączeniu na toczenie i wiercenie. Dodać link „Sprawdź w kalkulatorze” przy wyniku. Nie zweryfikowano transferu nastaw, zgodności wszystkich wyników ani końca animacji. Na 320/390 px sprawdzić legendy, tekst „materiały hartowane”, potęgi jednostek i pola dotykowe. Dla wykresu udostępnić tabelę tekstową. Bez testu urządzenia mobilnego.

#### Źródła

- [ISCAR, Machining Calculations, przykład HELIDO, HTML bez paginacji](https://www.iscar.com/en-uk/technical-articles/year-2025/machining-calculations) — dane i 413,1.
- Sandvik Coromant, arkusze metryczne, PDF s. 1 każdego dokumentu — [frezowanie](https://cdn.sandvik.coromant.com/files/sitecollectiondocuments/services/metal-cutting-e-learning/formulas-and-definitions/formulas-and-deinitions-for-milling-metric-enu.pdf#page=1), [toczenie](https://cdn.sandvik.coromant.com/files/sitecollectiondocuments/services/metal-cutting-e-learning/formulas-and-definitions/formulas-and-deinitions-for-turning-metric-enu.pdf#page=1), [wzór Q dla pełnego otworu, dział Drilling](https://cdn.sandvik.coromant.com/files/sitecollectiondocuments/services/metal-cutting-e-learning/formulas-and-definitions/formulas-and-deinitions-for-boring-metric-enu.pdf#page=1). Ostatni arkusz nosi nagłówek „boring”, podany wzór sprawdzono niezależnie z pola koła.
- [Sandvik, Application guide, PDF s. 121](https://cdn.sandvik.coromant.com/files/sitecollectiondocuments/downloads/global/technical%20guides/en-gb/c-2920-034.pdf#page=121) — definicje kc1 i mc. Nie potwierdzono osobno wydania tabeli grup ISCAR, paginacji WAT i tabeli MMC dla 3100. Zakresy na wykresie zweryfikowano arytmetycznie względem MDX.

#### Pytania i zatwierdzone decyzje

1. Jak zacząć? A. Trzy równania. B. Jeden pas materiału i animacja. C. Moc. **B**, bo od razu wyjaśnia cm³/min.
2. Co pokazać przy 459? A. Zaokrąglić do 460. B. Usunąć przykład. C. Krok 1 i przywracanie danych. **C**, bo pozwala powtórzyć wynik producenta.
3. Jak porównać materiały? A. Ranking bez warunków. B. Zakresy referencyjne z dokładnością do 0,1. C. Jeden wynik dla stali. **B**, bo zachowuje informację o rozrzucie i warunkach.

[Powrót do planu](#decyzje) · [Rejestr zadań](#rejestr)

---

<a id="raport-06-06"></a>

## Źródło 06.06

GCat-06-06-Moc-i-moment.md

### GCat · 06.06 · Moc i moment skrawania

18 grudnia 2026 · [Moc i moment skrawania](https://gcat.pl/technologia/obliczenia/moc-i-moment) · MDX order 60 · [479a5b16](https://github.com/mtkittles/GCat/blob/main/content/technologia/obliczenia/moc-i-moment.mdx) · szkic

Osiem adresów w [katalogu](https://gcat.pl/technologia/obliczenia) odpowiada kolejności 10–80 w content/technologia/obliczenia. Sprawdzono stronę w przeglądarce komputerowej, treść MDX i rachunki. Bez zmian w serwisie i repozytorium.

#### P1 · Zmienić wniosek pod wykresem Ø200

Zdanie „Moc mieści się z dużym zapasem” porównuje zapotrzebowanie z mocą znamionową. Przy 191 obr/min w przyjętym modelu **brakuje zarówno momentu, jak i mocy**. To dwa opisy tego samego ograniczenia w jednym punkcie pracy. Wynik 233 Nm powstał z mocy wejściowej i obrotów wrzeciona. Bez przełożenia i obrotów silnika nie wyznacza rzeczywistego momentu silnika.

##### Gotowy tekst

> Czy wrzeciono 11 kW poradzi sobie z toczeniem wałka Ø200 mm? Przy prędkości skrawania 120 m/min potrzebujesz około 191 obr/min. Odczytaj z wykresu moment dostępny przy tych obrotach. W naszym przykładzie wynosi on 70 N·m, co odpowiada mocy zaledwie 1,40 kW.
>
> Siła skrawania 1860 N działa na ramieniu 0,1 m. Potrzeba więc 186 N·m i 3,72 kW na wrzecionie. Przy tych nastawach przekraczamy możliwości napędu. Sprawdź niższy zakres przekładni, jeśli jest dostępny, lub podziel naddatek na płytsze przejścia. Po zmianie parametrów powtórz obliczenia.

Wyraźnie przyjąć charakterystykę **na wyjściu wrzeciona**, dla tego samego zakresu i czasu pracy. Pokazać osobno moc ciągłą i krótkotrwałą, jeżeli producent je rozróżnia. Przy 70 N·m i 1500 obr/min wychodzi 10,996 kW. Do 1500 obr/min stosować P_dost = 2πn·70/60 000, powyżej przy stałych 11 kW stosować M_dost ≈ 9550·11/n. Ograniczyć wykres do zakresu maszyny. Przy n = 0 zablokować dzielenie przez n.

#### Rachunki do odtworzenia

| Próba | Wynik |
|---|---|
| Toczenie, ap = 3 mm, fn = 0,2 mm/obr, kc = 3100 N/mm² | Fc = 1860 N. Q = 72 cm³/min. Pc = Q·kc/60 000 = 3,72 kW. Dla η = 0,8 na wejściu Pwe = Pc/η = 4,65 kW |
| Ø60 przy 120 m/min | n = 636,62 obr/min. Mc = 55,8 N·m. Dostępne 4,67 kW przy 70 N·m. Obciążenie 79,7% |
| Ø200 przy 120 m/min | n = 190,99 obr/min. Obciążenie 265,7%. Graniczne ap = 70·2000/(3100·0,2·200) = 1,129 mm bez zapasu. Dla ap = 1 mm wychodzi 62 N·m i 1,24 kW. To ilustracja, nie zatwierdzona nastawa |
| Zmiana fn na 0,3 przy Ø60 | Z tabeli MMC dla tej samej stali kc = 2720. Fc = 2448 N, Mc = 73,44 N·m i Pc = 4,896 kW przy 120 m/min. Wzrost siły o 31,6%, mimo wzrostu posuwu o 50% |
| Frez Ø16, zc = 4 | 2450·0,1^(−0,23)·0,9 = 3744,63 N/mm². Przy S2387 i fz = 0,1 mm/ostrze vf = 954,8 mm/min. Dla ap·ae = 38 mm² i kc = 3745 wychodzi 2,2646 kW, 9,06 N·m |

Wzory netto i przeliczenie mm na m w Fc·D/2000 są poprawne. Stosować π do końca obliczeń. We frezowaniu podać, który wymiar jest głębokością, a który szerokością. hm = 0,1 mm to założenie z przykładu. Sama wartość fz go nie uzasadnia. Moc i moment średnie nie opisują szczytu obciążenia pojedynczego ostrza.

#### Kolejność i redakcja

1. Zacząć od pytania o Ø200, następnie pokazać ramię siły na Ø60 i Ø200. Połączyć z [wydajnością](https://gcat.pl/technologia/obliczenia/wydajnosc-skrawania) jednym równaniem. Dopiero potem rozwinąć model kc i przykład frezowania.
2. Zastąpić „zależy od dwóch rzeczy” przez „W tym przybliżeniu uwzględniamy średnią grubość warstwy skrawanej przed odkształceniem i kąt natarcia. Wynik zależy też od materiału i stanu ostrza”. kc1 podać jako wartość odniesienia w N/mm² dla h = 1 mm i γ = 0°. Usunąć powtórzenie „kąt natarcia” w odsyłaczu. Zostawić [jedno wyjaśnienie hm](https://gcat.pl/technologia/obliczenia/grubosc-wiora).
3. Zamiast „więcej, o sprawność” dać „Przy sprawności 80% moc na wejściu jest o 25% większa od mocy netto”. Oznaczenie Pc ze źródła MMC przetłumaczyć w GCat na Pwe. Nie odejmować strat drugi raz od wykresu wyjściowego.
4. Zdanie o obrotach uściślić. „Przy stałych Fc i D zmniejszenie obrotów nie zmniejsza wymaganego momentu. Może zmienić moment dostępny. Sprawdź nowy punkt na wykresie”. Wiercenie zostawić jako link do 06.07, bez kopiowania tabel.

#### Rysunki, obsługa i odbiór

W przeglądarce odczytano trzy SVG. Na przekroju 360 × 190 zmienić f na fn jak na rysunku ramienia 360 × 244. Podpisać Fc jako składową styczną i zaznaczyć prostopadłość do promienia. Na wykresie 360 × 250 dodać wiersze „potrzeba / dostępne” z jednostkami i komunikat tekstowy. Dwie osie pionowe łatwo pomylić. Ostatni odczytany opis osi n to 4500. Suwaki dopuszczają Ø10 i 300 m/min, czyli 9549 obr/min. Sprawdzić reakcję poza skalą i pokazać komunikat zamiast pozornego punktu na brzegu.

Test klawiaturą D 60 → 61 przy 150 m/min, ap = 3, fn = 0,30 dał około 5,6 kW i 69 N·m. Odpowiada to kc ≈ 2500. Widoczny przykład MMC używa innego zestawu. Dodać nazwę materiału, jawne kc, przyciski „Ø60” i „Ø200” i jeden zestaw danych dla wykresu i wzoru. W pierwszej grupie suwaków pozostawić tryb „stałe kc” z wyjaśnieniem. Na 320 i 390 px sprawdzić etykiety, chwyt punktu, zmianę klawiaturą i odczyt bez rozróżniania kolorów. Przeciągania, telefonu, rzeczywistej charakterystyki maszyny i przenoszenia danych do [kalkulatora](https://gcat.pl/kalkulator) nie testowano.

W MDX brak programu i modelu 3D. W [symulatorze GCat](https://gcat.pl/symulator) wykorzystać dwa osobne przejścia wzdłużne przy stałych obrotach 637 i 191. Obok toru wyświetlić wynik modelu. Sam tor nie potwierdzi zdolności wrzeciona.

#### Źródła

- [Mitsubishi Materials C009B, PDF s. 15](https://data.mmc-carbide.com/5916/5837/2554/catalog_c009b_r_technical_data.pdf#page=15) — tabela dla stali miękkiej, przykład 4,65 kW. Uzupełnia otwartą kontrolę z 06.05.
- Sandvik Coromant, arkusze metryczne, PDF s. 1 — [toczenie](https://cdn.sandvik.coromant.com/files/sitecollectiondocuments/services/metal-cutting-e-learning/formulas-and-definitions/formulas-and-deinitions-for-turning-metric-enu.pdf#page=1) i [frezowanie](https://cdn.sandvik.coromant.com/files/sitecollectiondocuments/services/metal-cutting-e-learning/formulas-and-definitions/formulas-and-deinitions-for-milling-metric-enu.pdf#page=1).
- [ISCAR, Machining Calculations, część o mocy, HTML](https://www.iscar.com/en-uk/technical-articles/year-2025/machining-calculations) — rachunek dla Ø16. W zdaniu źródłowym widnieje 120 mm/min, przeliczenie na 394 sfm i wzór potwierdzają 120 m/min. Zachować jednostkę GCat.
- [Sirris, 28.04.2026, wykres momentu, HTML](https://www.sirris.be/en/inspiration/torque-defines-real-limit-machining). Charakterystyka 70 N·m jest założeniem lekcji. Nie potwierdzono wydania D23.

#### Pytania i zatwierdzone decyzje

1. Co porównywać? A. Moc z tabliczki. B. Wartości na wrzecionie przy n. C. Pobór elektryczny. **B**, bo obie strony porównania mają ten sam punkt odniesienia.
2. Jak uczyć wpływu średnicy? A. Dwa ustawienia na jednej krzywej. B. Dwa artykuły. C. Sama tabela. **A**, bo widać jednocześnie zmianę ramienia i obrotów.
3. Jak traktować kc? A. Ukryć. B. Jedna stała dla stali. C. Jawna wartość i źródło. **C**, bo zmiana posuwu może zmienić ocenę obciążenia.

[Powrót do planu](#decyzje) · [Rejestr zadań](#rejestr)

---

<a id="raport-06-07"></a>

## Źródło 06.07

GCat-06-07-Dobor-parametrow-wiercenia.md

### GCat · 06.07 · Dobór parametrów wiercenia

18 grudnia 2026 · [Dobór parametrów wiercenia](https://gcat.pl/technologia/obliczenia/dobor-parametrow-wiercenia) · MDX order 70 · [530c8916](https://github.com/mtkittles/GCat/blob/main/content/technologia/obliczenia/dobor-parametrow-wiercenia.mdx) · szkic

Osiem adresów w [katalogu](https://gcat.pl/technologia/obliczenia) odpowiada kolejności 10–80 w content/technologia/obliczenia. Sprawdzono stronę w przeglądarce komputerowej, treść MDX i rachunki. Bez zmian w serwisie i repozytorium.

#### P1 · Ujednolicić diagram, opis i program

W przeglądarce po zmianie Q z 10 na 5 diagram pokazał **7 wejść, 5,3 s skrawania i 6,9 s razem**. Przy Q34 pokazał jedno wejście i 4,7 s. Oba wyniki odpowiadają podziałowi 34 mm. W programie G90 G99 G83 Z-34. R2. droga od R do dna ma **36 mm**. Dla modelu FANUC z pierwszym krokiem od R potrzeba odpowiednio ośmiu i dwóch wejść. To rozbieżność diagramu z modelem cyklu. Nie przesądza o błędzie parsera symulatora.

##### Tekst do wstawienia nad rysunkiem

> Ustawiamy Z0 na górnej powierzchni płyty. Wierzchołek wiertła zaczyna ruch roboczy 2 mm nad nią. Do Z−34 pokona 36 mm. Przy Q10 pierwsze zagłębienie kończy się na Z−8. Następne kończą się na Z−18, Z−28 i Z−34. Po każdym z pierwszych trzech zagłębień wiertło wraca do R2. Na kolejnym wejściu przechodzi na posuw roboczy 1 mm przed poprzednim dnem. Po ostatnim zagłębieniu G99 kończy powrót na R2.
>
> Q w bloku G83 oznacza krok w milimetrach. We wzorze na wydajność litera Q oznacza objętość usuwaną w ciągu minuty.

#### Rachunek kontrolny cyklu

Granice pomiaru od Z10 do końcowego R2. Założenia d = 1 mm, ruch szybki 10 000 mm/min, bez przyspieszeń i postojów. Dla N = zaokrąglenie w górę z 36/Q droga robocza wynosi 36 + (N−1)d. Ruch szybki obejmuje 8 mm do R, 36 mm powrotu końcowego oraz dla każdego i od 1 do N−1 parę iQ i iQ−d. Przy Q10 suma to 8 + 19 + 39 + 59 + 36 = **161 mm**. Bez pierwszego dojazdu to 153 mm. Zapisane 165 mm nie wynika z żadnej z tych granic.

| Cykl | Wejścia | Roboczy [mm] | Szybki [mm] | Razem F478 [s] | Razem F477 [s] |
|---|---:|---:|---:|---:|---:|
| G81 | 1 | 36 | 44 | 4,78 | 4,79 |
| G83 Q5 | 8 | 43 | 317 | 7,30 | 7,31 |
| G83 Q10 | 4 | 39 | 161 | 5,86 | 5,87 |
| G83 Q20 | 2 | 37 | 83 | 5,14 | 5,15 |
| G83 Q34 | 2 | 37 | 111 | 5,31 | 5,32 |

Czas = 60·(droga robocza/F + droga szybka/10 000). W G81 po przełączeniu diagram wyświetlił 4,5 i 4,7 s. Dla pomiaru od R do R przy F478 otrzymujemy 4,52 + 0,216 = 4,74 s, co tłumaczy wynik. Zmienić „skrawanie” na „ruch z posuwem F”. Porównywać całe cykle między tymi samymi płaszczyznami. Przy Q10 nie zmienia się zaokrąglone 5,9 s, choć zmienia się droga. Dodać testy Q9 i Q12 bez pustego wejścia na końcu oraz Q36 po poszerzeniu zakresu 3–34.

#### Od katalogu do nastaw

> Dobierz wiertło do materiału, średnicy, głębokości i wymaganej dokładności otworu. Sprawdź sposób chłodzenia, dopuszczalną głębokość roboczą i zalecenia dotyczące wycofań. W tym przykładzie przyjmujemy prędkość skrawania 90 m/min i posuw 0,20 mm/obr. Na frezarce w trybie G21 G94 przeliczymy je na obr/min i mm/min.

Zachować pięć kroków, ale tuż po wyborze narzędzia pokazać rysunek wymiarowy. Wybrać raz [wiertło kręte](https://gcat.pl/technologia/narzedzia/wiertlo-krete) i powiązać z [posuwem](https://gcat.pl/technologia/obliczenia/posuw). Głębszy opis G73/G83 zostawić w F5.2. Zamiast „wiór zostaje” napisać „Krótki odskok w G73 pomaga łamać wiór. Usuwanie wiórów zależy też od rowków i chłodzenia”. Pełny powrót także nie gwarantuje ewakuacji. O potrzebie G83 nie rozstrzyga sama głębokość.

- Z π otrzymujemy 2387,324 obr/min i 477,465 mm/min. Po przyjęciu S2387 wychodzi 477,4 mm/min, przy całkowitym F477 rzeczywiste fn ≈ 0,19983 mm/obr. Z 3,14 wynik to 2388,535, stąd obecne S2389 F478. To przybliżenie, a nie błąd składni. Ujednolicić wzór, listing, opis kroków, diagram i 06.05.
- Dla danych teoretycznych i pełnego przekroju Q = 54 cm³/min, Pc = 1,80 kW, Mc = 7,20 N·m, Ff ≈ 1127,63 N. Wzory zgodne z H81. Dla F477 Q = π·12²·477/4000 = 53,95 cm³/min. Ff to szacunek siły osiowej. Sprawdzić również oś posuwową i podparcie płyty. Zdanie „dociska detal do stołu” ograniczyć do właściwego ustawienia pionowego.
- Dla symetrycznego stożka 140° wysokość wynosi 6/tan 70° = 2,184 mm. Pełna średnica przechodzi przez płytę przy Z ≈ −32,184. Przy Z−34 pozostaje około 1,816 mm dodatkowego przejścia pełnej średnicy. Sam czubek wychodzi **4 mm poniżej płyty**. Pokazać wolną przestrzeń pod otworem z rezerwą na tolerancje i rzeczywistą geometrię. Droga 34 mm od powierzchni przy F478 daje 4,27 s, bez dojazdu od R i wycofań.
- W kalkulatorze mocy minimum 20·3·0,02·500/240000 = 0,0025 kW może wyświetlić się jako 0,00. Pokazać 2,5 W. Maksimum 125 kW to granica rachunkowa. Dodać [kontrolę mocy](https://gcat.pl/technologia/obliczenia/moc-i-moment).

#### G-kod i faktyczne próby

Przyjąć G54 w narożu płyty 60 × 40, dodatnie X i Y do wnętrza, Z0 na górze. X30 Y20 trafia w środek. Zachować G17 G21 G90 G94, kasowanie cyklu G80, M03, M08, G43 H1 oraz odjazd po G80. Dopisać weryfikację T1/H1, położenia po wymianie, bezpiecznego przejazdu XY na Z50 i wolnego obszaru do Z−34. R2 nie służy do przejazdu nad zaciskami. Przy wielu otworach ponownie dobrać poziom powrotu. Korekta tylko dwóch bloków w istniejącym przykładzie edukacyjnym GCat:

```gcode
S2387 M03
(POZOSTAW M08 I DOJAZDY Z PRZYKLADU)
G99 G83 Z-34. R2. Q10. F477
```

W przeglądarce widok 3D zgłosił brak WebGL. Przełączono na XY i uruchomiono istniejący program. Odczytano X30 Y20 Z0,70 F478 S2389. Po użyciu End suwak stanął na 324 przy maksimum 324,0555, Z49,94. Sprawdzić osobno naturalne zakończenie na Z50 i obsługę końcówki mniejszej od kroku 0,1. Długość 324,0555 jest zgodna z sumą √(30²+20²) + 40 + 39 + 161 + 48. Nie potwierdzono każdej zmiany kierunku ani czasu rzeczywistej obrabiarki. Dodać do obecnego widoku listę punktów Z, bo rzut XY nakłada wszystkie zagłębienia.

W pierwszym SVG 360 × 240 podpisać wektor osiowy i vc na promieniu. W przekroju 360 × 256 oznaczyć Z0, Z−30 i d, podświetlać osobno ruch w powietrzu. Na 320/390 px sprawdzić powiększenie, zatrzymanie ruchu i czytelność liczb. W drzewie dostępności suwak vc ma wartość 14 zamiast fizycznego 90. Dodać aria-valuetext z jednostką. Telefon i czytnik głosowy pozostają do testu.

#### Źródła

- [Sandvik Coromant, Drilling, H81, PDF s. 1](https://cdn.sandvik.coromant.com/files/sitecollectiondocuments/services/metal-cutting-e-learning/formulas-and-definitions/formulas-and-deinitions-for-drilling-metric-enu.pdf#page=1) — wszystkie sześć wzorów. Ten arkusz warto podpiąć także w 06.05.
- [FANUC 0i-D, B-64304EN-2/01, §5.1.6, PDF s. 71](https://cncedu.hu/wp-content/uploads/2020/10/Fanuc-0i-Mate-MDUsers-Manual.pdf#page=71) — schemat G99, Q i parametr 5115. Wydanie porównawcze. Nie potwierdzono podanych w MDX stron 89 i 238 dla innego wydania ani nastaw konkretnej maszyny.

#### Pytania i zatwierdzone decyzje

1. Skąd liczyć kroki? A. Z0. B. R. C. Spód płyty. **B**, bo od R zaczyna się pierwszy ruch z posuwem.
2. Jak mierzyć? A. Od Z10 do R dla obu cykli. B. Tylko kontakt. C. Od M06. **A**, bo izoluje różnicę cykli i uwzględnia dojazd.
3. Jak pokazać głębokość? A. Samo XY. B. Tylko model 3D. C. Przekrój i tabela Z przy obecnej symulacji. **C**, bo pozostają dostępne bez WebGL.

[Powrót do planu](#decyzje) · [Rejestr zadań](#rejestr)

---

<a id="raport-06-08"></a>

## Źródło 06.08

GCat-06-08-Dobor-parametrow-toczenia.md

### GCat · 06.08 · Dobór parametrów toczenia i wytaczania

18 grudnia 2026 · [Dobór parametrów toczenia i wytaczania](https://gcat.pl/technologia/obliczenia/dobor-parametrow-toczenia) · MDX order 80 · [b2b25231](https://github.com/mtkittles/GCat/blob/main/content/technologia/obliczenia/dobor-parametrow-toczenia.mdx) · szkic

Osiem adresów w [katalogu](https://gcat.pl/technologia/obliczenia) odpowiada kolejności 10–80 w content/technologia/obliczenia. Sprawdzono stronę w przeglądarce komputerowej, treść MDX i rachunki. Bez zmian w serwisie i repozytorium.

#### P1 · Przeliczyć przykład dla rzeczywistego toru

Lekcja słusznie każe używać średnicy obrabianej, po czym liczy czas dla Ø60, czyli średnicy półfabrykatu. Wynik 9,4 s jest poprawny dla hipotetycznego toczenia na Ø60. W listingu żadne przejście wzdłużne nie biegnie na tej średnicy. Dodatkowo od Z2 do Z−50 jest 52 mm ruchu roboczego. Rozdzielić kontakt z materiałem, dobieg i ruch wzdłuż czoła stopnia.

##### Proponowane otwarcie

> Z pręta Ø60 mm wykonamy czop Ø51 mm na długości 50 mm. Średnica zmaleje o 9 mm, więc na stronę mamy 4,5 mm naddatku. W dwóch przejściach zgrubnych zbierzemy po 2 mm. Na wykończenie zostawimy 0,5 mm na stronę. Najpierw sprawdzimy, czy dla wybranej płytki głębokość i posuw mieszczą się w obszarze pracy łamacza. Potem dobierzemy prędkość skrawania dla materiału i gatunku ostrza.
>
> W tym programie X oznacza średnicę. Gdy nóż pracuje na X56, jego punkt odniesienia znajduje się 28 mm od osi. W trybie G96 do obliczenia obrotów podstawiamy 56 mm.

#### Tabela obok programu

Założono stałą prędkość skrawania bez zwłoki wrzeciona, Z0 na czole, G21, tokarkę z G99 w mm/obr i G50 jako ograniczeniem obrotów. n = 1000 vc/(πDm), t = 60 L/(fn n). Bez zaokrągleń pośrednich.

| Przejście | ap [mm] | vc [m/min] | fn [mm/obr] | n [obr/min] | vf [mm/min] | 50 mm [s] | 52 mm [s] |
|---|---:|---:|---:|---:|---:|---:|---:|
| Ø60 → Ø56 | 2 | 200 | 0,30 | 1137 | 341,0 | 8,80 | 9,15 |
| Ø56 → Ø52 | 2 | 200 | 0,30 | 1224 | 367,3 | 8,17 | 8,49 |
| Ø52 → Ø51 | 0,5 | 250 | 0,10 | 1560 | 156,0 | 19,23 | 20,00 |

Łącznie około **36,19 s** na 50 mm każdego przejścia i **37,64 s** dla trzech osiowych bloków G01. Odrębnie policzyć ruchy X62. Rzeczywiste drogi promieniowe to 3, 5 i 5,5 mm. Przy G96 i stałym fn całka daje t = 60π(D₂²−D₁²)/(4000 vc fn). Wyniki odpowiednio 0,56, 0,90 i 2,34 s, czyli około 41,44 s wszystkich ruchów G01. Część drogi przebiega poza materiałem. To nie jest czas całego cyklu. Pominęto rozpędzanie, G00, wymianę i czynności pomocnicze. Powiązać z [czasem maszynowym](https://gcat.pl/technologia/obliczenia/czas-maszynowy).

Przy stałym kc = 2000 N/mm² oba przejścia zgrubne dają Pc = 4 kW, Fc = 1200 N i Mc odpowiednio 33,6 oraz 31,2 N·m. Warunkowo dla tego samego kc wykończenie wymaga 0,417 kW i 2,55 N·m. Po zmianie geometrii i posuwu ponownie dobrać kc. Porównać każdą parę z wykresem dla danych obrotów, jak w [06.06](https://gcat.pl/technologia/obliczenia/moc-i-moment). Zamiast „rośnie liniowo” dać „Przy stałym kc podwojenie jednego parametru podwaja moc, jeśli pozostałe wartości pozostają stałe”.

##### Geometria i jakość

- h ≈ 1000 fn²/(8rε) = 3,125 µm. Dokładna strzałka łuku 1000·(0,4 − √(0,4² − 0,05²)) = 3,137 µm. To idealna wysokość śladu posuwu, bez gwarancji Ra lub Rz. Dla zwykłego naroża przy fn = 0,2 przybliżenie daje 12,5 µm. Warunek geometryczny fn ≤ 2rε nie zastępuje zakresu płytki. Dla wiper nie stosować tego rachunku bez modelu krawędzi.
- Wstawić „Geometria wiper może pozwolić na większy posuw przy podobnej jakości powierzchni. Sprawdź zalecenia dla konkretnej płytki, kąta ustawienia i kierunku toczenia. Przy długim wysięgu oceń ryzyko drgań”. Nie obiecywać dwukrotnego wzrostu. CNMG 120408 i DNMG 110404 określają rε = 0,8 i 0,4 mm. Same kody nie dowodzą obecności łamacza do tej stali ani geometrii wiper.
- Zamiast „ugięcie promieniowe płytki” dać „Gdy pracuje głównie zaokrąglenie naroża, składowa promieniowa może odpychać narzędzie od powierzchni. Przy małej sztywności rozważ mniejszy promień i sprawdź dopuszczalne ap”. Wskazówka ap > rε nie jest bezwzględnym warunkiem wykańczania. „Zużycie przyłożenia” zmienić na „zużycie powierzchni przyłożenia”. „Słaba powierzchnia” na „pogorszenie jakości powierzchni”.
- „Zacznij od małego posuwu” zastąpić przez „Wybierz posuw z zalecanego obszaru dla przyjętego ap. Jeśli wiór się nie łamie, sprawdź, czy możesz zwiększyć posuw bez przekroczenia wymagań powierzchni i obciążenia. W innym przypadku zmień geometrię”. Prędkość i chłodzenie mogą przesunąć granice obszaru. Zachować ostrzeżenie o przykładowych danych, a klasyfikację zostawić w [łamaczach](https://gcat.pl/technologia/plytki-iso/lamacze-wiora).

#### Wytaczanie · brakujący przykład

L/BD = 65/16 = 4,0625. Dla stalowego Ø16 zalecane 4BD to 64 mm. Przekroczenie o 1 mm wskazuje potrzebę sprawdzenia sztywności, nie przesądza o drganiach. Przy Ø20 jest 3,25 i limit 80 mm, przy węglikowym Ø16 limit 96 mm. Zapis „4,1 × BD” stosować dla L, sam iloraz jest bezwymiarowy. Podpisać osobno L od czoła oprawki, BD i długość zamocowania. Sprawdzić Dmin kompletnej głowicy, swobodny odpływ wiórów, dno i luz oprawki.

> Przykład rachunkowy. Otwór Ø30 powiększamy do Ø32. Głębokość skrawania wynosi (32−30)/2 = 1 mm. Dla vc = 120 m/min i fn = 0,15 mm/obr na Ø32 otrzymujemy około 1194 obr/min i 179 mm/min. Przejście na długości 60 mm zajmie około 20,1 s bez dobiegu. Sprawdź, czy wytaczak mieści się już w otworze Ø30.

Nie przenosić automatycznie tych nastaw na długi wytaczak. W tabeli rozdzielić krótką wersję tłumioną 4–7 BD i długą 7–10 BD. Ostatni trzonek opisać „tłumiony, wzmocniony węglikiem”. Zachować 6/5/5 BD dla węglika według aktualnego przewodnika Silent Tools. Starszy podręcznik podaje 6/6/6 DMM. Pod tabelą wskazać konkretne źródło i wariant 570-4C. Ogólną długość mocowania co najmniej 4 BD uzupełnić o wyjątek producenta dla skróconego do minimum 570-3C w wersji krótkiej, maks. 3 BD, aby nie objąć tłumika. Odesłać do [budowy wytaczaka](https://gcat.pl/technologia/narzedzia/noz-tokarski-wewnetrzny).

#### G-kod i odbiór

**P1 · Rozróżnić polecenie od wskazania.** Uruchomiono istniejącą symulację ZX. Na początku X32 Z2 odpowiadało X64 Z2. Przy Z−0,79 i Z−19,45 odczytano X28 F0,3 T101 dla X56. Po przewinięciu End pojawiło się X50 Z99,99 T202 dla X100 Z100. Wskazania odpowiadają promieniowi. To obserwacja odczytu, bez dowodu błędnego wymiaru bryły. Pokazać „X programu Ø56 mm · promień 28 mm”, pozostawić T0101 i T0202 z zerami. W odczycie podczas pierwszego przejścia brakowało wartości S. Dodać osobne pola „G96 200 m/min” i „n ≈ 1137 obr/min”. Zweryfikować naturalne zakończenie, ograniczenie G50, drugi nóż i model 3D. Nie mierzono czasu animacją.

**Przed użyciem demonstracji na obrabiarce** wymagany osobny przegląd. Brakuje potwierdzenia położenia startowego, toru indeksowania, kierunku oprawki, zacisku, dopuszczalnych obrotów uchwytu i prześwitu szczęk. Wysięg 70 przy Z−50 daje nominalnie 20 mm do płaszczyzny mocowania, co nie potwierdza prześwitu oprawki. X100 Z100 to współrzędne robocze, nie uniwersalny punkt wymiany. Zweryfikować jednoczesne ruchy szybkie i przejście przez okolice stopnia. Przy G40 pokazać promień pozostający przy barku oraz punkt odniesienia płytki. Brak tolerancji i wymaganego promienia uniemożliwia odbiór konturu.

Zalecana zmiana opisu bloków 4–7 w obecnym [symulatorze](https://gcat.pl/symulator):

> Po każdym przejściu nóż przesuwa się do X62 przy Z−50 z aktywnym posuwem roboczym. Przed zmianą noża oddal narzędzie od detalu i przejdź w tryb G97 z jawnie dobranymi obrotami. Wykonaj sekwencję wymiany zgodną z instrukcją obrabiarki. Po wyborze T0202 potwierdź korekcję i chłodzenie, a G96 S250 włącz po ustawieniu narzędzia na znanej średnicy przed skrawaniem.

Przy G96 limit 2500 zaczyna ograniczać obroty poniżej Ø25,46 dla S200 i Ø31,83 dla S250. W analizowanych przejściach nie zadziała. Sprawdzić warunki M09/M05, ponownego M08 i ograniczenia po indeksacji dla konkretnej maszyny. Nie dopisywać w ciemno poleceń wymiany. G71/G70 zostawić jako rozszerzenie po zrozumieniu ręcznych przejść.

#### Rysunki i interakcje

Pierwszy SVG 360 × 240 uzupełnić o kontur przed i po przejściu oraz wymiar ap na promieniu. Na drugim 360 × 246 działają cztery stany z przycisków. W próbie dla zbyt dużego ap pojawił się „wiór gruby”. Przy stałym kącie i fn rośnie przede wszystkim szerokość warstwy. Wstawić „Rośnie pole przekroju warstwy, a wraz z nim siła skrawania”. Dla A rozróżnić splątanie, dla B długi regularny wiór, dla E bardzo krótkie rozpryskujące się odcinki. Usunąć utożsamienie E ze sklejeniem. Podpisać wykres „Schemat bez skali”. Zachować przyciski jako alternatywę przeciągania.

Zmiana Dm z 60 na 61 przy vc = 200 dała 1044 obr/min. Z π wychodzi 1043,64, po zaokrągleniu również 1044. W MDX nadal występuje 3,14. Rozstrzygający test Ø60 to 1061 zamiast 1062. Dodać wybór Ø56/52/51 ze wspólnym vc dla kalkulatora i kodu. Przy 500 m/min i Ø5 wynik teoretyczny przekracza 31 tys. obr/min. Przy aktywnym przykładzie pokazać osobno ograniczenie. Na telefonie 320/390 px sprawdzić dostęp do ostatniej kolumny tabeli, układ przycisków, jednostki suwaków i opis osi. Bez testu dotyku, przeciągania i WebGL.

#### Źródła

- [Sandvik, Turning, PDF s. 1](https://cdn.sandvik.coromant.com/files/sitecollectiondocuments/services/metal-cutting-e-learning/formulas-and-definitions/formulas-and-deinitions-for-turning-metric-enu.pdf#page=1) — Dm, Pc i czas. [Silent Tools, Turning, HTML, Bar selection i Clamping](https://www.sandvik.coromant.com/en-gb/tools/silent-tools/what-is-silent-tools/application-guide-silent-tools/turning-appl-guide) — aktualna tabela i wyjątki.
- [Sandvik, Turning Handbook C-1020-18, PDF s. 50](https://www.sandvik.coromant.com/api/publications/view?fileName=C-1020-18.pdf&url=92df68b7-b8c0-494d-b290-e27f540b5885.pdf#page=50) — porównanie starszej tabeli. W tym samym podręczniku rozdział „Wiper inserts” opisuje warunki stabilnego mocowania.
- Mitsubishi Materials C009B, [PDF s. 8](https://data.mmc-carbide.com/5916/5837/2554/catalog_c009b_r_technical_data.pdf#page=8) — typy A–E i zakres łamania, [R015](https://data.mmc-carbide.com/5916/5837/2554/catalog_c009b_r_technical_data.pdf#page=15) — teoretyczna wysokość nierówności.
- [Haas Lathe NGC 2025, PDF s. 423 i następna, §7.1.49–52](https://www.haascnc.com/content/dam/haascnc/en/service/manual/operator/english---lathe-ngc---operator%27s-manual---2025.pdf#page=423) — odniesienie dla G96/G97/G99. Nie potwierdza konfiguracji konkretnego FANUC ani procedury indeksowania.

#### Pytania i zatwierdzone decyzje

1. Jak liczyć czas? A. Jedno Ø60. B. Tabela przejść z programu. C. Czas animacji. **B**, bo odpowiada G96 i rozdziela dobieg.
2. Co pokazać w ZX? A. Sam promień. B. Samą średnicę. C. Obie wartości z opisem. **C**, bo uczeń może porównać odczyt z kodem.
3. Jak rozwinąć wytaczanie? A. Krótki przykład z Dmin i L/BD. B. Drugi katalog narzędzi. C. Sam link. **A**, bo pokazuje zmianę znaku różnicy średnic i dobór trzonka.

[Powrót do planu](#decyzje) · [Rejestr zadań](#rejestr)

---

<a id="raport-07"></a>

## Źródło 07

GCat-07-Proces-skrawania.md

### GCat · 07 · Proces skrawania

18 grudnia 2026 · [Katalog](https://gcat.pl/technologia/proces) · wersja w stopce 37c8d6e · audyt bez wdrożenia

#### Podsumowanie działu 07 · 18 grudnia 2026

**Uzgodniono 10 z 10 tematów.** Plan obejmuje 11 podstron, ponieważ L06 dzieli się na chłodzenie i smarowanie oraz kontrolę cieczy. Poniżej zebrano decyzje i odnośniki do 11 raportów. Pięć dotychczasowych kart opisano w archiwum. Przy wdrożeniu obowiązuje kolejność L01–L10.

**Proponowany opis katalogu**

> Zobacz, jak powstaje wiór, co wpływa na trwałość ostrza i skąd biorą się drgania. Jeśli podczas obróbki pojawił się problem, wybierz objaw i sprawdź, od czego zacząć kontrolę.

##### Jak uniknąć powtórzeń

| Lekcje | Podział treści |
|---|---|
| L01 i L02 | W pierwszej wyjaśniamy powstawanie wióra. W drugiej rozpoznajemy jego postać i omawiamy odprowadzanie. |
| L03, L04 i L05 | Składowe siły i ugięcie, wpływ temperatury na wymiar, a następnie tarcie i narost. Obliczenia wspólne z działem 06 udostępnić przez odnośniki. |
| L06A i L06B | Oddzielić dobór metody chłodzenia od nadzoru nad stanem cieczy. |
| L07 i L08 | Najpierw rozpoznanie zużycia i jego pomiar. Potem czas pracy do ustalonego kryterium oraz koszt części. |
| L09 i L10 | Mechanizmy drgań i interpretacja widma pozostają w L09. L10 prowadzi od objawu do najbliższej kontroli i odsyła do szczegółów. |

W L05, L07 i L10 wykorzystywać te same zdjęcia ze skalą i podpisami. W L10 pokazać wykres średnicy wałka oraz rzut kieszeni z wyborem ścianek. Użytkownik może wejść bezpośrednio z katalogu lub po ukończeniu L09.

##### Zalecana kolejność prac po audycie

1. Poprawić treści istniejących kart. Uwzględnić zakres ISO 3685, rozróżnienie stężeń cieczy, znak nachylenia prostej Taylora, oznaczenie ekstrapolacji i ograniczenia wzoru na obroty w L09.
2. Przygotować wspólny atlas i odnośniki. Zachować istniejące adresy tam, gdzie odpowiadają treści. Po podziale artykułów sprawdzić stare odsyłacze.
3. Uruchomić ćwiczenia i przejść obie ścieżki diagnostyczne, w tym odpowiedź „Nie wiem” i powrót z lekcji. Sprawdzić, czy zmiana odpowiedzi usuwa nieaktualny wniosek.
4. Sprawdzić rysunki, legendy, suwaki, kadrowanie miniatur i powrót do filtrów na komputerze oraz przy 320, 360 i 390 px i powiększeniu 200%. Zweryfikować dostępność klawiaturą.

**Stan odbioru.** Zatwierdzono koncepcję i rekomendacje. Otwarte pozostają kontrole wymienione w raportach, wdrożenie i weryfikacja na działającej stronie.

#### Ustalenia Łukasza z 18 grudnia 2026 · 1A, 2B, 3A, 4A

- **1A.** Dziesięć tematów w kolejności dydaktycznej poniżej. Przed rozbudową porównać zakres z istniejącymi lekcjami.
- **2B.** Każdy temat otrzymuje własną interaktywną ilustrację. Zachować wspólną typografię, symbole i sterowanie. Nie wprowadzamy jednego modelu z warstwami dla całego działu.
- **3A.** Interaktywny moduł diagnostyczny z możliwością rozbudowy. Przejście od objawu przez pytania i możliwe przyczyny do kontroli i powiązanych lekcji.
- **4A.** Podstawowe wyjaśnienie dla operatora oraz rozwijana część zaawansowana z teorią, wzorami i literaturą.

| Kolejność nauki | Temat | Punkt wyjścia |
|---|---|---|
| 1 | Mechanizm powstawania wióra i strefy odkształcenia | Wydzielić z obecnego artykułu o wiórach |
| 2 | Rodzaje i postacie wiórów | Obecny raport 07.01 |
| 3 | Siły skrawania i ich składowe | Powiązać z 06.03 oraz 06.06 |
| 4 | Ciepło i temperatura w strefie skrawania | Nowy temat |
| 5 | Tarcie i narost na ostrzu | Rozwinąć fragment o naroście z 07.01 |
| 6A / 6B | Chłodzenie i smarowanie / Kontrola cieczy | Podział karty 07.05 |
| 7 | Mechanizmy i postacie zużycia ostrza | Obecny raport 07.02 |
| 8 | Trwałość ostrza | Obecna karta 07.03 |
| 9 | Drgania przy skrawaniu | Obecna karta 07.04 |
| 10 | Diagnostyka problemów skrawania | Moduł interaktywny |

Numery istniejących raportów pozostają identyfikatorami. Kolumna kolejności nauki pokazuje plan nowej ścieżki. Automatyzacja wstrzymana. Uzgadniamy treść po jednym temacie w rozmowie. Wcześniejsze decyzje automatyczne są propozycjami do omówienia.

##### Pierwszy temat · zatwierdzony

GCat-07-L01-Powstawanie-wiora.md · 1A, 2A, 3A, 4B. Animacja 2D z siatką, model Merchanta w rozwinięciu, kalkulator spęczenia, porównanie czterech materiałów w lekcji 2.

W wior.mdx są już sekcje o powstawaniu wióra i spęczeniu oraz ilustracje tech-tworzenie-wiora, tech-speczenie-wiora i tech-wior-suwaki. Przyjęty zakres obejmuje ich adaptację w pierwszej lekcji, pozostawienie krótkiego odsyłacza w drugiej i omówienie zjawiska narostu w piątej. Zachować możliwość dojścia do treści ze starych linków.

Podstawa ilustracji trzech stref — Y. Altintas, [Manufacturing Automation, wyd. 2, rozdział 2](https://api.pageplace.de/preview/DT0400.9781139211079_A23866993/preview-9781139211079_A23866993.pdf#page=21).

##### Drugi temat · zatwierdzony

GCat-07-L02-Rodzaje-i-postacie-wiorow.md · 1A, 2D, 3B, 4A, 5A. Atlas z filtrami, modele 3D i zdjęcia, sześć grup ISO, quiz z wyjaśnieniami i sekcja o barwach nalotowych.

##### Trzeci temat · zatwierdzony

GCat-07-L03-Sily-skrawania.md · 1A, 2A, 3B, 4A, 5A. Dziesięć rozdziałów, toczenie i frezowanie w 3D, uproszczone wiercenie, demonstracja ugięcia i osobny kalkulator, modele Kienzlego i Merchanta, wykres z opcją przyszłego importu CSV.

##### Czwarty temat · zatwierdzony

GCat-07-L04-Cieplo-i-temperatura.md · 1A, 2A, 3A, 4A, 5B. Dziesięć rozdziałów, mapa 2D, wykres temperatury ostrza, kalkulator rozszerzalności i wspólna baza materiałowa.

##### Piąty temat · zatwierdzony

GCat-07-L05-Tarcie-i-narost.md · 1A, 2A, 3A, 4A, 5A. Dziesięć rozdziałów, animacja 2D i profil, wspólny atlas oraz wykres jakościowy.

##### Szósty temat · zatwierdzony

GCat-07-L06A-Chlodzenie-i-smarowanie.md · GCat-07-L06B-Kontrola-cieczy.md · 1B, 2A, 3A, 4A, 5A. Dwie podstrony w temacie L06, trzy wizualizacje, kalkulator z pięcioma modułami, diagnostyka, MQL i chłodzenie kriogeniczne.

##### Siódmy temat · zatwierdzony

GCat-07-L07-Zuzycie-ostrza.md · 1A, 2A, 3A, 4A. Od śladu do mechanizmu, atlas i wirtualny mikroskop, interaktywna krzywa, porównanie wałka i otworu.

##### Ósmy temat · zatwierdzony

GCat-07-L08-Trwalosc-ostrza.md · 1A, 2A, 3A, 4A. Od liczby części do teorii, wspólny przykład na dwóch wykresach z zakresem prób, osobny kalkulator z krótką wersją w artykule i ćwiczenie z rozrzutem trwałości.

##### Dziewiąty temat · zatwierdzony

GCat-07-L09-Drgania-przy-skrawaniu.md · 1A, 2A, 3A, 4A. Od objawu do teorii, osobne przykłady frezowania i wytaczania, interaktywny rysunek z fazą i wymiarami, suwak z harmonicznymi i limitem obrotów.

##### Dziesiąty temat · zatwierdzony

GCat-07-L10-Diagnostyka-problemow-skrawania.md · 1A, 2A, 3A, 4A. Lekcja końcowa i skrót „Rozpoznaj problem”, osiem grup objawów, pojedyncze pytania z opcją „Nie wiem” i dwa interaktywne ćwiczenia.

---

#### Archiwum przeglądu pięciu obecnych kart

#### Kolejność i gotowe opisy kart

Wejście przez www prowadzi do gcat.pl. Raport 02 i nawigacja są zgodne co do miejsca między Obliczeniami a Mocowaniem. Porównałem pięć linków w przeglądarce z pięcioma nagłówkami MDX na domyślnej gałęzi. Slugi, poziomy, kolejność i etykiety operacji są zgodne. Wszystkie mają status szkicu i czas 5 min. Brak podwójnego adresu. Wyszukiwanie po katalogu w GitHub nie zwróciło listy, więc potwierdzam pliki osiągalne z kart, bez gwarancji wykrycia niepodlinkowanych szkiców.

| Nr i order | Artykuł i źródło | Proponowany tekst pola short |
|---|---|---|
| 07.01 · 10 | [Wiór i jego rodzaje](https://gcat.pl/technologia/proces/wior) · [19f82620](https://github.com/mtkittles/GCat/blob/main/content/technologia/proces/wior.mdx) | Zobacz, jak powstaje wiór i kiedy jego kształt utrudnia obróbkę. Sprawdź, co oprócz wióra warto ocenić. |
| 07.02 · 20 | [Zużycie ostrza](https://gcat.pl/technologia/proces/zuzycie-ostrza) · [fc7b137c](https://github.com/mtkittles/GCat/blob/main/content/technologia/proces/zuzycie-ostrza.mdx) | Rozpoznaj ślad na ostrzu. Zobacz, gdzie na nożu tokarskim mierzy się szerokość pasma zużycia. |
| 07.03 · 30 | [Trwałość ostrza](https://gcat.pl/technologia/proces/trwalosc-ostrza) · [17553eb5](https://github.com/mtkittles/GCat/blob/main/content/technologia/proces/trwalosc-ostrza.mdx) | Sprawdź, jak długo ostrze skrawa do osiągnięcia przyjętej granicy zużycia. Porównaj koszt wykonania części z czasem obróbki. |
| 07.04 · 40 | [Drgania przy skrawaniu](https://gcat.pl/technologia/proces/drgania) · [5105c8e1](https://github.com/mtkittles/GCat/blob/main/content/technologia/proces/drgania.mdx) | Jak odróżnić drgania wymuszone od samowzbudnych? Sprawdź wpływ wysięgu, mocowania i obrotów. |
| 07.05 · 50 | [Chłodzenie i obróbka na sucho](https://gcat.pl/technologia/proces/chlodzenie) · [069b3dfb](https://github.com/mtkittles/GCat/blob/main/content/technologia/proces/chlodzenie.mdx) | Kiedy stosować ciecz obróbkową? Porównaj toczenie z frezowaniem i sprawdź, jak kontrolować stężenie emulsji. |

#### Co zmienić

**P1.** Usunąć obietnicę oceny nastaw „bez pomiarów”. Ten sam kształt może wynikać z różnych kombinacji geometrii i posuwu. „Tylko zużycie przyłożenia” jest skrótem i zbyt mocnym uogólnieniem. Rozwinąć w artykule do „równomierne zużycie powierzchni przyłożenia”. Na kartach 2 i 3 dopisać do odznaki ISO 3685 „próba toczenia”, zwłaszcza w wynikach dla wiercenia. Nie przypisywać tej normie kryteriów dla wszystkich trzech operacji.

**P2.** Nagłówek zachować. Zamiast wyliczenia pod nim dać „Zacznij od wióra. Jeśli masz problem z powierzchnią części, porównaj ślady na ostrzu i objawy drgań”. W trzeciej karcie poprawić niezręczne „trwałość ekonomiczną i maksymalnej wydajności” według tabeli. Pozostawić filtry dla praktyka. Uczeń może przejść od 07.01 przez krótki przykład z [06.03](https://gcat.pl/technologia/obliczenia/grubosc-wiora) i 07.05 do 07.02 → 07.03 → 07.04. Poziom podstawowy nie kończy się wtedy po pierwszej karcie. Oddzielić pytania „co widać?” od „kiedy wymienić ostrze?”. Obliczenia Taylora tylko w 07.03.

**P3.** Dwa tekstowe skróty „Wiór owija się wokół wałka” i „Frez zostawia faliste ślady” prowadzą do 07.01 i 07.04. Bez kolejnego panelu, blokad i nowych kopii lekcji. Zachować wiercenie i miejsce na dalsze metody.

#### Kontrola interfejsu i odbiór

W przeglądarce sprawdzono 5 → wiercenie 3 → podstawy 1 (wiór) → Wyczyść 5. Liczniki drugiego filtra zmieniają się poprawnie. Przy szerokości okna 1363 px pięć figur w DOM ma ok. 368–369 px szerokości i odpowiednio 448, 256, 219, 256 i 242 px wysokości. Pierwsza zawiera dodatkową legendę, więc sprawdzić, czy podgląd jej nie przycina. Zrzut katalogu przekroczył limit czasu. Nie potwierdzam wizualnie kadrowania. W miniaturze zużycia zestawiono narost, krater i ścieranie, czyli różne kategorie pojęć. Zastąpić widokiem dwóch powierzchni ostrza. Przy chłodzeniu zakresy ≥40% i 20–50% nakładają się. Przed odbiorem 07.05 wyjaśnić podstawę procentów i oddzielić skład koncentratu od stężenia roboczego.

Test otwarty przy 320, 390 px i powiększeniu 200% — filtry w pionie, pełne nazwy, bez obcięcia fokusu i przewijania całej strony w bok. Karta powinna mieć krótką nazwę dostępną, bez powtarzania legendy. Sprawdzić powrót z artykułu z zachowaniem filtrów. Katalog nie zawiera programu, wzoru obliczeniowego ani zadania 3D. Demonstracje torów pozostawić w obecnym symulatorze GCat przy lekcjach.

#### Podstawa oceny

[K. Zaleski, J. Matuszak, Podstawy obróbki ubytkowej](https://bc.pollub.pl/Content/12886/PDF/ubytkowa.pdf#page=43), s. 43–45 i 57–59, wpływ warunków skrawania na wiór, narost i przebieg zużycia. [Sandvik Coromant, Turning Handbook](https://www.sandvik.coromant.com/api/publications/view?fileName=C-1020-18.pdf&url=92df68b7-b8c0-494d-b290-e27f540b5885.pdf#page=9), PDF s. 9, zakres pracy łamacza zależny od posuwu i głębokości. [ISO 3685:1993](https://www.iteh.eu/catalog/standards/iso/0383ad8d-9a6e-4772-ba62-c9ec0fb4d881/iso-3685-1993), pkt 1 i 8, badania trwałości noży tokarskich jednoostrzowych.

#### Archiwalne warianty z pierwszego przeglądu

1. Jak prowadzić ucznia? A zmienić kolejność plików, B dodać trasę nad listą, C wymusić ukończenie. **B** zachowuje szybki dostęp dla praktyka.
2. Co pokazać na kartach? A pełne wykresy, B sam tytuł, C schemat i jedno pytanie. **C** pozwala odróżnić temat zużycia od trwałości.
3. Jak traktować normę? A ogólna etykieta, B opis zakresu, C usunięcie źródła. **B** ogranicza ryzyko przeniesienia progów na frez.

[Powrót do planu](#decyzje) · [Rejestr zadań](#nowe)

---

<a id="raport-07-L01"></a>

## Źródło 07.L01

GCat-07-L01-Powstawanie-wiora.md

### GCat • Proces skrawania • Lekcja 1
#### Mechanizm powstawania wióra i strefy odkształcenia

18 grudnia 2026 · Kierunek zatwierdzony przez Łukasza · etap przed wdrożeniem

Identyfikator L01 oznacza kolejność lekcji. Dotychczasowy numer raportu 07.01 nadal odnosi się do [Wióra i jego rodzajów](https://gcat.pl/technologia/proces/wior). Przed zmianą zachować odsyłacze do sekcji o powstawaniu i spęczeniu wióra.

##### Decyzje

- **1A.** Osobna animacja 2D z odkształcającą się siatką, pauzą, krokiem, powiększeniem i wyborem stref.
- **2A.** Model Merchanta w części zaawansowanej. Konstrukcję koła sił pozostawić do lekcji o siłach.
- **3A.** Kalkulator spęczenia z przekrojem i rozwinięciem zależności matematycznych.
- **4B.** Porównanie stali, aluminium, żeliwa i Inconelu 718 przenieść do lekcji 2. Każdy przykład wymaga określenia gatunku, stanu materiału i warunków obróbki.

##### Tekst dla operatora

Dlaczego wiór ma 0,50 mm grubości, skoro ostrze oddziela warstwę o grubości 0,20 mm? Przyjrzyj się kratkom na rysunku. Zanim materiał stanie się wiórem, zmienia kształt i kierunek ruchu.

Wyobraź sobie, że patrzysz na skrawanie z pozycji ostrza. Materiał przesuwa się w prawo. W pobliżu krawędzi skrawającej odkształca się plastycznie. Wiór płynie po powierzchni natarcia, a za krawędzią pozostaje powierzchnia obrobiona.

1. **Strefa pierwotna.** W warstwie przed ostrzem zachodzi intensywne ścinanie. Ukośna linia na schemacie zastępuje obszar o skończonej grubości.
2. **Strefa wtórna.** Materiał od strony powierzchni natarcia ulega dalszemu odkształceniu podczas kontaktu wióra z narzędziem.
3. **Strefa trzecia.** W miejscu kontaktu powierzchni przyłożenia z przedmiotem odkształca się warstwa wierzchnia obrabianego materiału.

Grubość warstwy h odczytujesz przed ostrzem. Grubość wióra h₁ mierzysz prostopadle do kierunku jego spływu. Korzystaj z podanych danych. Ćwiczenie nie wymaga pobierania wióra z maszyny. Ostrzeżenie dotyczące próbki pozostawić przy każdej wersji ćwiczenia z raportu 07.01.

##### Obliczenia i ich granice

W modelu ortogonalnym o stałej szerokości przyjmujemy h₁ = hch. Spęczenie grubościowe Λₕ = h₁/h = 2,50. Stosunek odwrotny r = h/h₁ = 0,40. Przy γ = 10° mamy tan φ = r cos γ / (1 − r sin γ), więc φ ≈ 22,94°. Grubości stanowią dane wejściowe. Model nie przewiduje grubości wióra na podstawie samego kąta natarcia.

Przy zachowaniu masy i stałej gęstości A₀L₀ = A₁L₁. Dla prostokątnych przekrojów ΛA = A₁/A₀ = (b₁/b)Λₕ. Przykład dodatkowy z b₁/b = 1,10 daje ΛA = 2,75. Wtedy długość wióra stanowi ok. 36,4% długości początkowej. Osobny suwak szerokości odnosi się wyłącznie do tego rachunku.

**Model Merchanta.** W uproszczeniu z minimalizacją siły skrawania i stałym naprężeniem ścinającym φM = 45° + (γ − β)/2. β jest tu kątem tarcia. Warto rozwinąć podpis do „kąt tarcia β”, aby odróżnić go od kąta ostrza βₒ z lekcji o geometrii. Dla założonego β = 30° i γ = 10° model daje 35°. To odrębne oszacowanie. Dane o tarciu przyjęto niezależnie od przykładu z grubościami. Nie dopasowywać wyników na siłę.

##### Ilustracja i odbiór

[GCat-Powstawanie-wiora.html](prototypy/GCat-Powstawanie-wiora.html) przedstawia przykład z wiórem ciągłym. Adaptować komponenty tech-tworzenie-wiora, tech-speczenie-wiora i tech-wior-suwaki. W drugiej lekcji zostawić skrót i link do pełnej demonstracji. Informacje o bilansie cieplnym i naroście rozwinąć w lekcjach 4 i 5.

- Siatka pokazuje uproszczone przejście przez płaszczyznę ścinania. Prędkość wióra względem prędkości napływu wynosi r przy stałej szerokości. Model pomija zawijanie, pękanie i szczegółowy rozkład odkształceń przy powierzchniach ostrza.
- Zweryfikowano obliczenia bazowe i wygenerowano SVG dla 81 kombinacji grubości, kątów i zaznaczeń stref. Sprawdzono statyczny widok początkowy. Przed integracją sprawdzić w przeglądarce animację, obsługę dotykową, powiększenie, etykiety, czytnik i reset. Brak wdrożenia w GCat.
- Pytanie kontrolne „Czy dwa razy grubszy wiór musi być dwa razy krótszy?” Omówić warunek zachowania szerokości na przykładzie obu ilorazów.

##### Źródła

- [Y. Altintas, Manufacturing Automation, wyd. 2, rozdział 2](https://api.pageplace.de/preview/DT0400.9781139211079_A23866993/preview-9781139211079_A23866993.pdf#page=21) — trzy strefy odkształceń.
- [King Saud University, Mechanics of Metal Cutting](https://faculty.ksu.edu.sa/sites/default/files/lecture-03-mechanics_of_metal_cutting_-_dr_saqib.pdf) — model ortogonalny i założenie Merchanta.
- GCat-07-01-Wior-i-jego-rodzaje.md — dotychczasowe przykłady, uwagi do SVG i pomiarów.

[Powrót do planu](#decyzje) · [Rejestr zadań](#nowe)

---

<a id="raport-07-L02"></a>

## Źródło 07.L02

GCat-07-L02-Rodzaje-i-postacie-wiorow.md

### GCat • Proces skrawania • Lekcja 2
#### Rodzaje i postacie wiórów

18 grudnia 2026 · Zatwierdzony zakres 1A, 2D, 3B, 4A, 5A · przed wdrożeniem

[Artykuł bazowy](https://gcat.pl/technologia/proces/wior) · Audyt dotychczasowej karty 07.01

##### Ustalenia właściciela

1. **1A.** Interaktywny atlas z filtrowaniem według operacji, materiału i postaci wióra. Karty szczegółowe otwierane na żądanie.
2. **2D.** Wariant D w pytaniu 2 oznacza połączenie obracanych modeli 3D z fotografiami rzeczywistych próbek. Model podpisywać „Schemat 3D”, a zdjęcie „Próbka” wraz ze skalą i źródłem. Bez przypisywania symulacji statusu pomiaru.
3. **3B.** Rozszerzyć porównanie czterech materiałów z lekcji 1 do sześciu grup zastosowania narzędzi P, M, K, N, S, H.
4. **4A.** Losowane ćwiczenia „Rozpoznaj wiór” z wyjaśnieniem odpowiedzi.
5. **5A.** Osobna sekcja o barwach nalotowych w tej lekcji. Szczegóły cieplne w lekcji 4.

##### Otwarcie do publikacji

Po toczeniu wałka widzisz długą wstęgę. Po frezowaniu kieszeni zostają krótkie, zakrzywione wióry. Czy krótszy wiór zawsze oznacza lepiej dobrane parametry? Zacznij od rodzaju obróbki. Sprawdź, czy wióry swobodnie opuszczają strefę skrawania i czy zostawiają ślady na powierzchni części.

**Rodzaj** opisuje sposób powstawania i budowę wióra. **Postać** opisuje jego zewnętrzny kształt, długość i sposób zwinięcia. Zdjęcie całej próbki może wystarczyć do rozpoznania spirali. Do oceny segmentacji materiału może być potrzebne powiększenie przekroju.

##### Układ i zakres

- Na początku porównać dwie próbki, potem objaśnić rodzaj i postać. Podstawy deformacji, spęczenie oraz model Merchanta pozostawić w L01. Zachować odnośniki ze starych sekcji. Narost rozwinąć w L05.
- Toczenie stali opisać na podstawie klasyfikacji A–E Mitsubishi. Przywrócić B, czyli długi regularny wiór ciągły. Rozdzielić kryteria poszczególnych producentów. Tabelę Sumitomo opublikować dopiero po potwierdzeniu wydania i strony.
- Frezowanie pokazać na przykładzie kieszeni. Ząb okresowo opuszcza materiał. Krótkie wióry mogą mimo to zalegać na dnie i być skrawane ponownie. Dodać odsyłacz do [grubości warstwy](https://gcat.pl/technologia/obliczenia/grubosc-wiora).
- Przy wierceniu zachować sześć form z raportu 07.01. Nie utożsamiać odcinka złamanej spirali z segmentacją struktury wióra.
- Przy ćwiczeniach wykorzystać gotowe dane i próbki. Ostrzeżenie P0 z raportu 07.01 musi poprzedzać opis pobierania próbek. Wykluczyć zadania wymagające kontaktu z wiórem podczas ruchu maszyny.

##### Materiał do atlasu

Poniższe przykłady to propozycja doboru próbek. Litera wskazuje zastosowanie narzędzia. Pojedynczej postaci wióra nie przypisywać na stałe do całej grupy.

| Grupa | Proponowany przykład | Pytanie do ilustracji |
|---|---|---|
| P | C45 w stanie normalizowanym | Jak zmienia się zwijanie wióra przy zmianie posuwu dla tego samego łamacza? |
| M | Stal austenityczna 1.4301 | Czy długi wiór daje się odprowadzić bez kontaktu z powierzchnią? |
| K | EN-GJL-250 | Czy widzisz oddzielne fragmenty, czy złamaną spiralę? |
| N | EN AW-6082 T6 | Co widać na próbce, a co wymaga obejrzenia powierzchni natarcia? |
| S | Inconel 718 o udokumentowanym stanie obróbki cieplnej | Czy przekrój w powiększeniu pozwala rozpoznać segmentację? |
| H | Stal 100Cr6 po hartowaniu, np. 60 HRC | Co zmienia się między widokiem ogólnym a przekrojem? |

Dla każdej fotografii zapisać pochodzenie, zgodę na publikację lub licencję, skalę, gatunek i stan materiału, operację, oznaczenie narzędzia, łamacz, prędkość skrawania, posuw wraz z jednostką, głębokość, szerokość przy frezowaniu i chłodzenie. Porównując wpływ jednego parametru, podać, co zachowano bez zmian. Brak danych oznaczać wprost.

##### Barwa i quiz

Zestawić zdjęcia w jednakowym oświetleniu i z ustalonym balansem bieli. Omówić wpływ warstwy tlenkowej i czasu utleniania. Nie przypisywać próbce dokładnej temperatury na podstawie samego koloru. Odsyłacz do L04.

**Przykład pytania.** Wióry po frezowaniu są krótkie, a na dnie kieszeni widać rysy. Czy można uznać, że odprowadzanie wiórów działa prawidłowo?

**Odpowiedź.** Sam kształt tego nie rozstrzyga. Trzeba sprawdzić, czy w kieszeni zalegają wióry i czy kolejne ostrze może je ponownie skrawać. Rysy mogą mieć też inne przyczyny.

Losować przypadki w ramach wybranej operacji. Po odpowiedzi pokazać obserwację, jej możliwe wyjaśnienia i dane potrzebne do rozstrzygnięcia. Pozostawić odpowiedź „za mało danych” tam, gdzie jest uzasadniona.

##### Odbiór i źródła

Sprawdzić filtry i ich reset, powrót z karty, obracanie dotykiem, alternatywę bez WebGL, podpisy i teksty alternatywne. Do quizu włączać tylko zweryfikowane materiały. Bieżący raport określa zakres. Zdjęć, modeli ani quizu jeszcze nie wdrożono.

- [Mitsubishi Materials C009A, s. 8](https://data.mmc-carbide.com/8216/7229/8239/catalog_c009a_technical_data.pdf#page=8) — postacie wiórów przy toczeniu stali.
- [Sandvik Coromant, kontrola wiórów](https://www.sandvik.coromant.com/en-us/knowledge/parting-and-grooving/successful-chip-control) — zastosowanie w przecinaniu i rowkowaniu.
- [Przegląd metod oceny skrawalności](https://www.sciencedirect.com/science/article/pii/S1755581724000269) — barwa wióra w ocenie procesu.

[Powrót do planu](#decyzje) · [Rejestr zadań](#nowe)

---

<a id="raport-07-L03"></a>

## Źródło 07.L03

GCat-07-L03-Sily-skrawania.md

### GCat • Proces skrawania • Lekcja 3
#### Siły skrawania i ich składowe

18 grudnia 2026 · Zatwierdzony zakres 1A, 2A, 3B, 4A, 5A · plan przed wdrożeniem

##### Pięć decyzji

1. **1A.** Wszystkie dziesięć rozdziałów z podziałem na część operatorską i rozwinięcie.
2. **2A.** Interaktywne modele 3D toczenia i frezowania, uproszczona ilustracja wiercenia.
3. **3B.** W lekcji jedna demonstracja ugięcia. Pełny kalkulator ugięcia jako osobne narzędzie z odnośnikiem.
4. **4A.** Interaktywne objaśnienia modelu Kienzlego i koła sił Merchanta. Wspólne dane z Obliczeniami.
5. **5A.** Wykres pomiarów z opisem metody. Możliwość importu CSV przewidzieć w projekcie jako późniejsze rozszerzenie.

##### Tekst otwierający

Dlaczego wałek podparty na obu końcach może mieć po toczeniu większą średnicę pośrodku? Dlaczego po przejściu frezu cienka ścianka wraca w stronę narzędzia?

Podczas skrawania siły działają na narzędzie i przedmiot. Jeśli wałek ugina się pod naciskiem ostrza, w miejscu największego ugięcia nóż może zebrać mniej materiału, niż założono. Po odciążeniu wałek sprężyście wraca, a nadmiar materiału pozostaje. To jedna z możliwych przyczyn odchyłki. Aby ją sprawdzić, trzeba znać sposób podparcia i wyniki pomiarów w kilku przekrojach.

##### Kolejność nauki

| Nr | Treść | Czynność użytkownika |
|---|---|---|
| 1 | Skąd biorą się siły | Wskaż strefę odkształcenia i styk wióra z ostrzem. |
| 2 | Wypadkowa i składowe | Rozłóż jeden wektor na trzy osie. |
| 3 | Toczenie wzdłużne | Przełącz widok między narzędziem i przedmiotem. |
| 4 | Frezowanie | Zatrzymaj obrót przy wejściu i wyjściu zęba. |
| 5 | Wiercenie | Rozróżnij siłę osiową i moment. |
| 6 | Parametry skrawania | Zmień posuw przy zachowanej głębokości i materiale. |
| 7 | Geometria | Porównaj kąty przystawienia przy tych samych warunkach. |
| 8 | Dokładność | Zmień wysięg i odczytaj względne ugięcie. |
| 9 | Pomiary | Porównaj przebiegi trzech kanałów z siłomierza. |
| 10 | Modele | Sprawdź założenia Kienzlego i konstrukcję koła Merchanta. |

##### Ilustracje i nomenklatura

**Toczenie wzdłużne.** Dla sił działających na nóż zaznaczyć Fc w kierunku stycznym, Ff równolegle do osi posuwu oraz Fp promieniowo. Zwrot każdej strzałki wynika z ustawienia narzędzia i kierunku ruchu. Po przełączeniu na przedmiot odwrócić zwroty, zachowując wartości. Przełącznik nie zmienia obrotów. Dla wzajemnie prostopadłych składowych F = √(Fc² + Ff² + Fp²). Test ilustracji dla składowych 300, 400 i 0 N daje 500 N. To dane syntetyczne.

**Frezowanie.** Lokalne składowe zęba Ft, Fr i Fa pokazać w kierunkach stycznym, promieniowym i osiowym. Zsynchronizować kąt obrotu z wykresem. Dla kilku zębów sumować wektory w jednym układzie obrabiarki. Rozdzielić obciążenie jednego zęba i sumę sił. Sterowanie obejmuje liczbę ostrzy, szerokość i głębokość skrawania, kierunek frezowania oraz kąt przystawienia.

**Wiercenie.** Zaznaczyć obie główne krawędzie oraz ścin wiertła. Siłę osiową podpisać w N, moment w N·m. Osobno zaznaczyć oś obrotu i kierunek posuwu.

**Wiarygodność.** Przyjąć kolory Fc czerwony, Ff zielony, Fp niebieski i F pomarańczowy. Zachować symbole, legendę i etykiety dostępne bez rozróżniania kolorów. Gdy brakuje współczynników lub pomiarów, pokazywać schemat opisowy. Nie wyprowadzać wszystkich składowych z samego Fc ani nie nadawać umownym długościom strzałek jednostki N.

##### Ugięcie i odchyłka wymiaru

W demonstracji użyć belki wspornikowej o stałym przekroju i poprzecznej sile na swobodnym końcu. Dla małych ugięć sprężystych δ = F L³/(3 E I). Użyć N, mm, N/mm² oraz mm⁴. Wynik w mm pomnożyć przez 1000, aby otrzymać µm. Podwojenie wysięgu przy pozostałych danych bez zmian zwiększa ugięcie osiem razy.

Oddzielny kalkulator ma rozróżniać wałek zamocowany jednostronnie, wałek podparty kłem, cienką ściankę, wytaczak i frez. Dla każdego przypadku dobrać odpowiednie warunki brzegowe. Wzoru na wspornik nie stosować automatycznie do wałka z kłem. Pokazywać kształt nominalny, odkształcony, mnożnik powiększenia i kierunek pomiaru. Nie utożsamiać dowolnego przemieszczenia narzędzia z odchyłką średnicy.

##### Rozwinięcie i powiązania

- [06.03 · Grubość warstwy](https://gcat.pl/technologia/obliczenia/grubosc-wiora) pozostaje miejscem obliczania h i właściwego oporu skrawania. Tutaj wyjaśnić znaczenie współczynników modelu Kienzlego.
- [06.06 · Moc i moment](https://gcat.pl/technologia/obliczenia/moc-i-moment) pozostaje miejscem sprawdzenia napędu. Przy stałej prędkości skrawania do obliczenia mocy ruchu głównego wykorzystać odpowiednią składową styczną.
- L01 wprowadza kąt ścinania. W L03 pokazać koło sił Merchanta dla skrawania ortogonalnego, z jednoznaczną legendą kątów i osi. Nie przenosić schematu płaskiego bezpośrednio na przestrzenny ruch frezu.
- Porównać siłomierze tensometryczne i piezoelektryczne. Wykres ma obsługiwać wybór kanału, pauzę i odczyt czasu oraz wartości. Oznaczyć źródło danych. Dla przyszłego CSV ustalić kolumny czasu i Fx, Fy, Fz, jednostki, osie, zwroty oraz częstotliwość próbkowania.

##### Podstawa i odbiór

[ISCAR, Milling Applications and Cutter Basics, s. 42](https://www.iscar.cz/Catalogs/Publication/Reference_Guide/english_1/Milling_Applications_and_Cutter_Basics_Guide/Milling_Applications_and_Cutter_Basics_Guide.pdf#page=42) · [King Saud University, Mechanics of Metal Cutting](https://faculty.ksu.edu.sa/sites/default/files/lecture-03-mechanics_of_metal_cutting_-_dr_saqib.pdf).

Przed publikacją zweryfikować konfigurację zwrotów, osie po obrocie kamery, jednostki, zgodność wartości z działem 06, wykres po przewijaniu oraz obsługę na telefonie i rysunek zastępczy bez WebGL. Dokument opisuje zakres lekcji. Modele, kalkulator i wykres nie zostały wdrożone.

[Powrót do planu](#decyzje) · [Rejestr zadań](#nowe)

---

<a id="raport-07-L04"></a>

## Źródło 07.L04

GCat-07-L04-Cieplo-i-temperatura.md

### GCat • Proces skrawania • Lekcja 4
#### Ciepło i temperatura w strefie skrawania

18 grudnia 2026 · Zatwierdzony zakres 1A, 2A, 3A, 4A, 5B · przed wdrożeniem

##### Decyzje

1. **1A.** Dziesięć rozdziałów od praktycznego problemu do bilansu i pomiarów.
2. **2A.** Interaktywny przekrój 2D ze strzałkami przepływu ciepła i skalą temperatury względnej.
3. **3A.** Animowane porównanie toczenia ciągłego i frezowania, wykres zsynchronizowany z ruchem jednego ostrza.
4. **4A.** Osobny kalkulator rozszerzalności cieplnej z polem tolerancji i uproszczona wersja w lekcji.
5. **5B.** Porównanie sześciu materiałów korzysta ze wspólnej bazy właściwości w dziale Materiały.

##### Proponowane otwarcie

Dlaczego średnica wałka po ostygnięciu może znaleźć się poniżej dolnej granicy tolerancji, choć tuż po toczeniu odczyt mieścił się w polu tolerancji? Sprawdź, o ile zmieni się średnica stalowego wałka po ochłodzeniu z 45°C do 20°C.

Podczas skrawania materiał odkształca się plastycznie, a na styku ostrza z wiórem i przedmiotem występuje tarcie. Powstające ciepło częściowo odpływa z wiórem. Część energii trafia do narzędzia i przedmiotu. Lokalna temperatura ostrza i temperatura wałka w miejscu pomiaru mogą się znacznie różnić.

##### Układ lekcji

| Nr | Temat | Co odbiorca powinien umieć wyjaśnić |
|---|---|---|
| 1 | Praca skrawania i ciepło | Czym różnią się energia, moc i temperatura |
| 2 | Źródła ciepła | Co dzieje się w strefie ścinania i przy obu powierzchniach ostrza |
| 3 | Rozkład temperatury | Jak odczytać legendę i położenie obszarów nagrzania |
| 4 | Odprowadzanie ciepła | Co odbierają wiór, narzędzie, przedmiot i otoczenie |
| 5 | Parametry skrawania | Jak porównywać dwa przypadki przy zmianie jednej wielkości |
| 6 | Materiał | Dlaczego przewodność i dyfuzyjność opisują różne właściwości |
| 7 | Toczenie i frezowanie | Jak zmienia się temperatura przy okresowym kontakcie ostrza |
| 8 | Dokładność | Kiedy rozszerzalność ma znaczenie dla pomiaru wymiaru |
| 9 | Bilans cieplny | Co obejmuje przyjęta granica układu i gdzie magazynowana jest energia |
| 10 | Pomiar temperatury | Jak miejsce pomiaru, emisyjność i widoczność wpływają na wynik |

##### Ilustracje i współdzielenie treści

- W L01 wskazać źródła odkształceń, w L02 pozostawić barwy nalotowe. Z obu lekcji odesłać do L04. W L06 zostawić wybór cieczy i jej utrzymanie, w L07 rozpoznawanie uszkodzeń. Odwołać się do mocy skrawania z 06.06.
- Zaleski i Matuszak podają oszacowanie ponad 99,5% pracy skrawania zamienianej w ciepło. Nie należy interpretować tej liczby jako udziału ciepła odprowadzanego przez wiór. Nie przypisywać stałych procentów odbiornikom bez warunków doświadczenia.
- Mapa pokazuje względne nagrzanie. Sterowanie obejmuje prędkość skrawania, posuw, materiał, chłodzenie, strzałki, pauzę i porównanie. Używać opisanych przypadków z danymi lub schematów jakościowych. Wartości w °C na mapie wymagają udokumentowanego przypadku. Nie porównywać kolorów przy różnych skalach bez ostrzeżenia.
- Wykres przedstawia tę samą lokalizację na ostrzu w funkcji czasu. We frezowaniu podświetlić okres kontaktu wybranego zęba. Dla jednego zęba przy 1200 obr/min obrót trwa 0,05 s niezależnie od liczby pozostałych zębów. Rozdzielić ten okres od odstępu kolejnych wejść różnych zębów. Dla toczenia ciągłego zaznaczyć początek, stan zbliżony do ustalonego i wyjście z materiału.
- Baza obejmuje C45, 1.4301, EN-GJL-250, EN AW-6082 T6, Inconel 718 i zahartowaną stal 100Cr6. Zapisać gatunek, stan, temperaturę danych, jednostki i źródło. Uwzględnić przewodność, ciepło właściwe, gęstość, dyfuzyjność i liniowy współczynnik rozszerzalności. Gdy danych brak, nie zastępować ich wartością dla całej grupy ISO.

##### Kalkulator i testy

Model podstawowy zakłada jednorodną temperaturę, swobodną rozszerzalność izotropową i stały lub odpowiednio uśredniony współczynnik α. Użytkownik wybiera kierunek obliczeń i opisuje temperaturę, do której odnosi się wymiar wejściowy.

- Wymiar w temperaturze T na podstawie wymiaru odniesienia D₂₀ wynosi D(T) = D₂₀ [1 + α(T − 20°C)].
- Przy przeliczeniu zmierzonego wymiaru na 20°C dzielimy D(T) przez ten sam nawias. Dla α w µm/(m·K) użyć przelicznika 10⁻⁶.
- Test w obie strony. D₂₀ = 100 mm, T = 45°C, przykładowe α = 11,5 µm/(m·K). Przyrost wynosi 28,75 µm, D(45°C) = 100,02875 mm. Przeliczenie odwrotne daje 100,00000 mm. Dla T = 20°C zmiana wynosi zero.
- Wersja skrócona pokazuje oba wymiary i różnicę w µm. Pełny kalkulator obsługuje długość, średnicę wałka i otworu, porównanie materiałów oraz granice tolerancji. Oddzielić odczyt w temperaturze pomiaru od wymiaru odniesionego do 20°C. Przyrząd i jego temperatura wymagają odrębnego modelu zależnego od metody pomiaru. Unikać podwójnego kompensowania wyniku oraz automatycznej decyzji o zgodności bez reguły uwzględniającej niepewność.
- Sekcja zaawansowana obejmuje termopary naturalne i sztuczne, pirometrię, termowizję oraz wpływ emisyjności, cieczy i przesłonięcia strefy styku.

##### Źródła i odbiór

- [Zaleski i Matuszak, Podstawy obróbki ubytkowej, PDF s. 51](https://bc.pollub.pl/Content/12886/PDF/ubytkowa.pdf#page=51) — praca skrawania i ciepło.
- [Sandvik Coromant, Threading Application Guide, s. 82](https://cdn.sandvik.coromant.com/files/sitecollectiondocuments/downloads/global/technical%20guides/en-gb/c-2920-031.pdf#page=82) — obciążenia cieplne przy frezowaniu gwintów.
- [NIST, Infrared Thermography of the Chip-Tool Interface through Transparent Cutting Tools](https://www.nist.gov/publications/infrared-thermography-chip-tool-interface-through-transparent-cutting-tools) — pomiar na styku narzędzia z wiórem.

Przed wdrożeniem zweryfikować zestawy danych, legendę bez rozróżniania barw, synchronizację osi czasu, przeliczenie w obu kierunkach, czytelność na telefonie i obsługę klawiaturą. Raport jest specyfikacją. Nie wdrożono mapy, wykresu ani kalkulatora.

[Powrót do planu](#decyzje) · [Rejestr zadań](#nowe)

---

<a id="raport-07-L05"></a>

## Źródło 07.L05

GCat-07-L05-Tarcie-i-narost.md

### GCat • Proces skrawania • Lekcja 5
#### Tarcie i narost na ostrzu

18 grudnia 2026 · Zatwierdzony zakres 1A, 2A, 3A, 4A, 5A · specyfikacja przed wdrożeniem

##### Ustalenia

1. **1A.** Dziesięć rozdziałów z rozwinięciem tribologicznym.
2. **2A.** Pięcioetapowa animacja przekroju 2D z powiększeniem krawędzi.
3. **3A.** Profil powierzchni zsynchronizowany z animacją. Zaplanować późniejszy import profili pomiarowych.
4. **4A.** Wspólna baza zdjęć i modeli dla L05, L07 i diagnostyki w L10.
5. **5A.** Interaktywny wykres jakościowy wpływu prędkości skrawania z możliwością późniejszego podłączenia danych eksperymentalnych.

##### Proponowane otwarcie

Po toczeniu wałka ze stali niskowęglowej na powierzchni widać miejscowe wyrwania. Wyniki pomiarów średnicy w kolejnych przekrojach różnią się od siebie. Podczas oględzin ostrza zauważasz przy krawędzi fragment materiału. Jak rozpoznać, czy to narost, i sprawdzić, czy mógł wpłynąć na wymiar?

**Narost na ostrzu** (ang. built-up edge, BUE) to nagromadzenie silnie odkształconego materiału obrabianego, który przywiera do narzędzia w pobliżu krawędzi skrawającej i może przejąć część jej funkcji. Zmienia wówczas efektywną geometrię ostrza. Gdy fragment narostu się oddziela, może odpłynąć z wiórem lub pozostać na powierzchni części. Oderwaniu może towarzyszyć uszkodzenie ostrza. Z samej zmiany średnicy nie można rozpoznać przyczyny.

##### Przebieg lekcji

| Nr | Temat | Zadanie czytelnika |
|---|---|---|
| 1 | Tarcie w skrawaniu | Wskaż miejsca styku materiału z ostrzem. |
| 2 | Wiór i powierzchnia natarcia | Rozpoznaj strefy przylegania i poślizgu. |
| 3 | Adhezja | Odróżnij materiał przedmiotu od materiału narzędzia. |
| 4 | Cykl narostu | Prześledź pięć stanów animacji. |
| 5 | Efektywna geometria | Porównaj zarys początkowy i chwilowy. |
| 6 | Powierzchnia i wymiar | Dopasuj moment oderwania do miejsca na profilu. |
| 7 | Materiał i warunki skrawania | Porównaj dwa przypadki o opisanych warunkach. |
| 8 | Ograniczanie narostu | Sprawdź operację, geometrię, prędkość i sposób smarowania. |
| 9 | Narost i zużycie adhezyjne | Rozpoznaj przyrost obcego materiału oraz ubytek materiału ostrza. |
| 10 | Modele tarcia | Porównaj założenia modelu Coulomba i modelu Zoreva. |

##### Animacja i profil

Pokazać kolejno ostrze bez narostu, pierwsze przywieranie materiału, wzrost narostu, skrawanie z jego udziałem i oderwanie fragmentu. Zachować linię pierwotnego zarysu. Rozróżnić materiał ostrza, przedmiot, wiór i narost za pomocą podpisów oraz kolorów. Dodać pauzę, krok, zwolnienie, powiększenie i powrót do początku. Cykl jest poglądowy. Nie przypisywać mu jednej częstotliwości dla wszystkich materiałów.

Pod ilustracją porównać profil bez narostu, z narostem względnie stabilnym i niestabilnym. Wspólny znacznik ma wskazywać położenie zdarzenia wzdłuż drogi skrawania. Odległość wyznaczać z prędkości ruchu w kierunku pokazywanego profilu. Rozróżniać czas animacji i czas procesu. Linia odniesienia pokazuje geometrię teoretyczną. Nie nadawać schematowi statusu rzeczywistego pomiaru ani nie wyliczać z niego produkcyjnych parametrów Ra, Rz, Rt.

Przy późniejszym imporcie zapisać źródło, jednostki obu osi, krok próbkowania, kierunek pomiaru, odcinek oceny, filtrację i warunki obróbki. Nakładanie przebiegów wymaga wspólnej skali. Synchronizacja konkretnego oderwania z pomiarem wymaga niezależnego potwierdzenia położenia zdarzenia.

##### Atlas i wykres

Dla narostu BUE, warstwy przywartego materiału BUL, wykruszenia, krateru i odkształcenia plastycznego pokazać miejsce zjawiska, kierunek obserwacji i skalę. Umożliwić porównanie zdjęć przy tej samej skali przestrzennej. Jeśli z wyglądu nie można ustalić pochodzenia materiału, wskazać potrzebę dodatkowego badania. Nie rozpoznawać automatycznie uszkodzenia po samym kolorze.

Wykres jakościowy powinien przedstawiać wybrany przypadek oraz warunki porównania. Bez danych nie podawać liczbowej granicy powstawania narostu ani prawdopodobieństwa. W rozwinięciu pokazać, dlaczego proste założenie stałego współczynnika tarcia jest ograniczone w obszarze przylegania. Uwzględnić wpływ powłoki i mikrogeometrii.

##### Spójność między artykułami

- [Wiór i jego rodzaje](https://gcat.pl/technologia/proces/wior) — zachować przykład, ilustrację tech-narost wykorzystać w L05. Zachować dojście ze starej kotwicy. Zamiast „materiały lepkie” napisać „materiały wykazujące skłonność do adhezji”.
- [Zużycie ostrza](https://gcat.pl/technologia/proces/zuzycie-ostrza) — wyjaśnić oddzielnie przywieranie materiału i ubytek ostrza. Zamiast pewnego skutku użyć „oderwanie narostu może uszkodzić krawędź”.
- [Chłodzenie](https://gcat.pl/technologia/proces/chlodzenie) — oddzielić wpływ smarowania od temperatury. Dla każdej porady podać operację, materiał, rodzaj ostrza i zakres zaleceń producenta. Nie przenosić zaleceń dotyczących przecinania na całe frezowanie.

##### Źródła i odbiór

- [Zaleski i Matuszak, Podstawy obróbki ubytkowej, s. 45](https://bc.pollub.pl/Content/12886/PDF/ubytkowa.pdf#page=45) — narost i geometria krawędzi.
- [Seco Tools, Tool Wear Patterns in Machining](https://www.secotools.com/article/tool_wear_patterns_in_machining) — przywieranie materiału i uszkodzenia po oderwaniu.
- [Sandvik Coromant, chłodzenie przy przecinaniu i rowkowaniu, s. 2](https://cdn.sandvik.coromant.com/files/sitecollectiondocuments/campaigns/make-the-switch/coolant-in-parting-grooving-enu.pdf#page=2) — zależność działania cieczy od warunków.

Do odbioru pozostają źródła dla zaawansowanego modelu tarcia, dobór zdjęć z prawami do publikacji, zgodność wykresu i animacji po przewinięciu oraz działanie na telefonie. Nie wdrożono zmian w serwisie.

[Powrót do planu](#decyzje) · [Rejestr zadań](#nowe)

---

<a id="raport-07-L06A"></a>

## Źródło 07.L06A

GCat-07-L06A-Chlodzenie-i-smarowanie.md

### GCat • 07 • L06A · Chłodzenie i smarowanie podczas obróbki

18 grudnia 2026 · Zatwierdzono 1B, 2A, 3A, 4A, 5A · specyfikacja przed wdrożeniem

[Artykuł bazowy](https://gcat.pl/technologia/proces/chlodzenie). Dwa artykuły tworzą jeden temat L06. Zachować obecny adres dla A, a z dotychczasowych sekcji o stężeniu i utrzymaniu prowadzić do B. Pozostałe lekcje zachowują numerację.

#### Tekst otwierający

Przy toczeniu długi wiór owija się wokół wałka. Przy frezowaniu na ostrzach pojawiają się drobne pęknięcia. W pierwszym przypadku warto sprawdzić, gdzie trafia strumień cieczy. W drugim ważne jest również to, jak często ostrze nagrzewa się i stygnie. Zacznij od ustalenia, czy chcesz przede wszystkim odprowadzić ciepło, ograniczyć tarcie czy usunąć wióry.

#### Kolejność i ilustracje

- Funkcje cieczy, oleje stosowane bez rozcieńczania, ciecze mieszalne z wodą i warunki pracy na sucho. Nakładające się zakresy udziału oleju przedstawić jako przykład klasyfikacji dostawcy. Obliczenia stężenia przenieść do L06B.
- **Toczenie.** Model 3D z doprowadzeniem zewnętrznym lub przez oprawkę. Pokazać osobno doprowadzenie cieczy od strony natarcia i przyłożenia oraz oba strumienie jednocześnie. Podpisać cel, kierunek, ciśnienie i wydatek. Nie obiecywać stałego procentowego wzrostu trwałości.
- **Frezowanie.** Porównać pracę na sucho, zalewową, przez wrzeciono i narzędzie oraz MQL. Połączyć z cyklem cieplnym L04. Wskazać wyjątki dla wykańczania aluminium i stali nierdzewnej oraz wybranych operacji na stopach żaroodpornych. Usunąć bezwarunkowe zalecenie wyłączania cieczy przy naroście. Odesłać do L05.
- **Wiercenie.** Przekrój z regulacją głębokości, kanałami wewnętrznymi, ruchem wiórów i przykładem ich zalegania. Rozdzielić drogę dopływu i odpływu.
- **Rozwinięcie.** Chłodzenie wewnętrzne, wysokociśnieniowe, minimalne smarowanie MQL, chłodzenie kriogeniczne LN₂ i CO₂ oraz układy hybrydowe. Wyjaśnić zasady i ograniczenia bez uniwersalnych nastaw. Powiązać ryzyko aerozolu oraz stosowania gazów z dokumentacją instalacji i procedurami BHP.
- **CNC.** Podlinkować M08/M09. Odróżnić polecenie od faktycznego przepływu. Kody chłodzenia przez wrzeciono i MQL potwierdzić w instrukcji konkretnej maszyny.

#### Odbiór

Przy braku WebGL wyświetlić schemat z podpisami. Sprawdzić trzy wizualizacje na telefonie, pauzę, zmianę kierunku i podpisy strumieni. Pokazać, że zalecenia zależą od zastosowania. W L04 zostawić bilans energii, w L06B kontrolę zbiornika.

[Sandvik Coromant, frezowanie na sucho i z cieczą](https://www.sandvik.coromant.com/hu-hu/knowledge/milling/dry-milling-or-with-cutting-fluid) · [Sandvik, zastosowania w przecinaniu](https://cdn.sandvik.coromant.com/files/sitecollectiondocuments/campaigns/make-the-switch/coolant-in-parting-grooving-enu.pdf#page=2)

Raport opisuje uzgodniony zakres. Brak wdrożenia i prób interfejsu na urządzeniach.

[Powrót do planu](#decyzje) · [Rejestr zadań](#nowe)

---

<a id="raport-07-L06B"></a>

## Źródło 07.L06B

GCat-07-L06B-Kontrola-cieczy.md

### GCat • 07 • L06B · Przygotowanie i kontrola cieczy obróbkowych

18 grudnia 2026 · Zatwierdzono 1B, 2A, 3A, 4A, 5A · specyfikacja przed wdrożeniem

[Artykuł bazowy](https://gcat.pl/technologia/proces/chlodzenie). Dwa artykuły tworzą jeden temat L06. Zachować obecny adres dla A, a z dotychczasowych sekcji o stężeniu i utrzymaniu prowadzić do B. Pozostałe lekcje zachowują numerację.

#### Tekst otwierający

W zbiorniku brakuje 40 litrów cieczy. Ile koncentratu potrzeba do uzupełnienia poziomu? Najpierw zmierz stężenie pozostałej cieczy. Wraz z wiórami można stracić mieszaninę, a podczas parowania ubywa przede wszystkim wody. Przy tym samym ubytku objętości potrzeby mogą się różnić.

#### Zakres i pięć modułów samodzielnego kalkulatora

1. **Nowa mieszanina.** Dla 200 l końcowej objętości i stężenia objętościowego 6% model daje 12 l koncentratu i 188 l wody. Rozróżnić stężenie robocze i zawartość oleju w koncentracie. Kolejność mieszania podawać za kartą produktu.
2. **Refraktometr.** Interaktywny odczyt granicy światła i cienia. Dla produktu z mnożnikiem 1,5 i odczytu 4 °Bx otrzymujemy 6%. Objaśnić zerowanie, dobór współczynnika, wpływ zanieczyszczeń i sposób postępowania przy nieczytelnej skali według dokumentacji.
3. **Dolewka.** Dla bieżącej objętości V₀ i stężenia c₀ oraz celu V₁, c₁ obliczyć c_d = (V₁c₁ − V₀c₀)/(V₁ − V₀). Wszystkie stężenia w tej samej skali. Dla 160 l przy 5% i celu 200 l przy 6% potrzeba 40 l o stężeniu 10%, w uproszczeniu 4 l koncentratu i 36 l wody. Dolewka 2,5% dałaby tylko 4,5% w zbiorniku. Przy V₁ ≤ V₀ lub wyniku poza zakresem 0–100% zablokować recepturę. Zaznaczyć ograniczenia karty produktu, jednorodność i addytywność objętości. To bilans dydaktyczny. Nie zalecać dolewki wyłącznie na podstawie początkowego stężenia.
4. **Koszty.** Rozdzielić pierwsze napełnienie, dolewki, kolejne wymiany i koszty obsługi. Nie liczyć ponownie pierwszego napełnienia przy rocznym podsumowaniu.
5. **Karta kontroli.** Data, maszyna, produkt, poziom, odczyt, współczynnik, stężenie, pH, temperatura, obserwacje i działania. Zaplanować zapis lokalny i eksport CSV/PDF. Uwzględnić kontrolę mikrobiologiczną zgodną z procedurą zakładu.

#### Diagnostyka połączona z L10

Pienienie, zapach, korozja, osady, wahania stężenia, obce oleje, problemy z transportem wióra i zużyciem ostrza. Dla każdego objawu podać możliwe przyczyny, brakujące dane i kontrole. Nie dobierać środków chemicznych z samego objawu. Uwzględnić zagrożenia dla skóry i dróg oddechowych, kartę charakterystyki i zasady postępowania z odpadem.

[Blaser, refraktometr](https://blaser.com/measuring-the-coolant-concentration/) · [Master Fluid Solutions, przygotowanie](https://www.masterfluids.com/eu/en/technical-information/faqs.php) · [HSE, kontrola mikrobiologiczna](https://www.hse.gov.uk/metalworking/bacterial.htm)

Raport opisuje uzgodniony zakres. Brak wdrożenia i prób interfejsu na urządzeniach.

[Powrót do planu](#decyzje) · [Rejestr zadań](#nowe)

---

<a id="raport-07-L07"></a>

## Źródło 07.L07

GCat-07-L07-Zuzycie-ostrza.md

### GCat • 07 • L07 · Mechanizmy i postacie zużycia ostrza

**Zatwierdzono 1A, 2A, 3A, 4A. Zakres przed wdrożeniem.** L07 to numer lekcji w nowej ścieżce. Wcześniejszy raport 07.02 dokumentuje audyt pierwotnego katalogu. Z niego pochodzą obserwacje z przeglądarki. W tej wersji ponownie sprawdzono MDX, rachunki i wymagania ISO 3685 dotyczące krzywej. Nie wykonano nowego testu wizualnego na telefonie.

18 grudnia 2026 · [Lekcja](https://gcat.pl/technologia/proces/zuzycie-ostrza) · [MDX fc7b137c](https://github.com/mtkittles/GCat/blob/main/content/technologia/proces/zuzycie-ostrza.mdx) · order 20 · szkic

#### P1 · zmienić przykład przed publikacją

Największe ryzyko to odczytanie wyniku 24 min jako potwierdzonej trwałości lub czasu bezpiecznej pracy. Dwa pomiary nie wykazują, że oba należą do fazy ustalonej. ISO 3685:1993 na s. 14 wymaga co najmniej pięciu punktów na krzywej i wyklucza wyznaczanie trwałości przez ekstrapolację wykresu zużycia. To istotne, bo lekcja bezpośrednio poprzedza [L08](https://gcat.pl/technologia/proces/trwalosc-ostrza), gdzie czas ma posłużyć do dalszych obliczeń.

**Rachunek obecny.** (0,18 − 0,08)/(12 − 2) = 0,010 mm/min. Do progu brakuje 0,12 mm. Przy założeniu dokładnie stałego tempa byłoby to kolejne 12 min, razem 24 min. Zachować jedynie pierwsze działanie jako średnie tempo między pomiarami. Pokazać, że późniejszy wzrost może być szybszy.

**Tekst do wstawienia**

> Obserwujesz tę samą krawędź noża tokarskiego. Pasmo zużycia w strefie B jest równomierne. Dla tej próby przyjęto granicę VBB = 0,30 mm. Czas oznacza wyłącznie czas skrawania. Dane są przykładowe.

| Czas skrawania [min] | 2 | 7 | 12 | 17 | 22 |
|---|---:|---:|---:|---:|---:|
| VBB [mm] | 0,08 | 0,13 | 0,18 | 0,24 | 0,32 |

> Granicę osiągnięto między 17. a 22. minutą. Przybliżenie liniowe między sąsiednimi pomiarami daje 17 + (0,30 − 0,24)/(0,32 − 0,24) × 5 = 20,75 min, czyli 20 min 45 s. To oszacowanie na podstawie danych z próby. W produkcji termin wymiany ustala się z uwzględnieniem wymiaru, powierzchni i ryzyka uszkodzenia.

Przykład ilustruje interpolację. Nie jest pełną próbą normową. Dodać test interakcji — po ukryciu ostatniego punktu zamiast wyniku pokazać „Nie zarejestrowano osiągnięcia progu”. Dla trafienia dokładnie w próg zwrócić czas pomiaru. Nie łączyć odczytów sprzed i po zmianie krawędzi.

#### P1 · pomiar i granice zastosowania

- Skrócić dwa wystąpienia 0,3/0,6 mm do jednej ramki. „W badaniu trwałości jednoostrzowego noża tokarskiego przy regularnym zużyciu stosuje się m.in. średnią szerokość pasma w strefie B, VBB = 0,30 mm. Przy zużyciu nieregularnym przykładowym kryterium jest maksymalna szerokość w tej strefie, VBBmax = 0,60 mm. Nie są to dwa kolejne alarmy”. Nie przenosić ich automatycznie na frezy, wiertła ani każdą operację toczenia. Tabela HSS 0,2–1, węgliki 0,3–0,5 i ceramika 0,15–0,3 mm zgadza się z podręcznikiem. Podpisać „Przykłady z literatury, poza kryteriami konkretnej próby”.
- „Mierz w tym samym miejscu” zastąpić przez „Porównuj tę samą strefę tej samej krawędzi. Mierz od pierwotnego położenia głównej krawędzi, prostopadle do niej w płaszczyźnie krawędzi skrawającej. Dla VBB oceń średnią szerokość pasma w B, dla VBBmax znajdź największą. Naroże C i karb N oceniaj oddzielnie”. Zachować tę samą skalę, oświetlenie i orientację zdjęć. Własną obserwację prowadzić po bezpiecznym zatrzymaniu zgodnie z instrukcją maszyny.
- Na przekroju natarcia rozwinąć „położenie, np. KB”. **KT** oznacza największą głębokość krateru, **KM** odległość do miejsca tej głębokości, **KB** sięga do tylnej granicy krateru, **KF** do przedniej. Odległości mierzy się od pierwotnej krawędzi. Dodać linię odniesienia i widok z góry. Wyjaśnić różnicę między VBmax na rysunku a VBBmax w tekście, używając konsekwentnie drugiego dla strefy B.

#### P1 · tolerancja i korekcja

Zdanie o wymianie dopiero po wyjściu z tolerancji zastąpić następująco.

> Przy wykańczaniu kontroluj trend wymiaru. Reaguj, zanim kolejna część przekroczy granicę tolerancji. Sprawdź stan krawędzi i pomiar. Korekcję wprowadzaj według procedury stanowiska. Pękniętej płytki nie kompensuj korektorem.

Dla ilustracyjnego przekroju Δr ≈ 0,30 tan 6° = 0,03153 mm, |Δd| ≈ 0,06306 mm. Wartość 0,06 mm jest poprawna po zaokrągleniu, ale pośrednie 0,032 daje 0,064. Zaokrąglać dopiero na końcu. Ten model zakłada cofnięcie w kierunku promieniowym, stały kąt i brak innych zmian. Średnie VBB nie mierzy wprost cofnięcia naroża. Nie wyprowadzać z niego nastawy sterowania.

> Dla wałka Ø40,000 ±0,025 mm wykonanego początkowo w środku pola pozostaje 0,025 mm do górnej granicy. Jeśli krawędź cofnie się promieniowo o 0,03153 mm, w uproszczonym modelu otrzymamy Ø40,063 mm, o 0,038 mm ponad granicę. Przy wytaczaniu analogiczne cofnięcie zmniejsza średnicę otworu.

Rozróżnić szerokość pola 0,050 mm od odchyłki ±0,050 mm. Zostawić [ISO 286](https://gcat.pl/technologia/proces-technologiczny/tolerancje-iso-286). W tym przykładzie nie ma G-kodu. W obecnym symulatorze GCat planować wyłącznie porównanie dwóch torów X po sprawdzeniu trybu średnicowego. Nie zakładać modelowania zużycia ani obsługi korektorów.

#### P2 · od objawu do kontroli

Po L06A i L06B pokazać najpierw osiem form, potem pomiar, mechanizmy i tabelę. Tekst otwierający „Wygląd ostrza podpowiada, co sprawdzić. Najpierw ustal, czy na krawędzi przybyło materiału, czy go ubyło. Porównaj ślad z warunkami obróbki”. Zastąpić „zużycie przyłożenia jest pożądane” przez „Równomierne, stopniowe zużycie powierzchni przyłożenia zwykle łatwiej kontrolować”. „Zużycia nagłego nie opisuje żadna krzywa” → „Dotychczasowy trend VBB może nie zapowiedzieć wykruszenia”.

| Objaw | Treść do tabeli decyzji |
|---|---|
| Pasmo na przyłożeniu | Sprawdź prędkość i skalę zużycia. Zwiększenie posuwu rozważ tylko po potwierdzeniu zbyt małego posuwu w danej aplikacji. |
| Krater | Ubytek na powierzchni natarcia może mieć kilka mechanizmów, w tym dyfuzję. Przy nadmiernej prędkości rozważ jej obniżenie. Usuń sprzeczność między „wyrywaniem” i jedyną reakcją chemiczną. |
| Narost | Przywiera materiał części. Przy odrywaniu może zabrać fragment ostrza. Sprawdź zakres prędkości i geometrię. Nie powtarzaj pełnej definicji z L05. |
| Karb | Sprawdź linię głębokości skrawania, umocnienie warstwy i naskórek. Sam ślad nie rozstrzyga przyczyny. |
| Odkształcenie plastyczne | Oceń obciążenie i odporność gatunku na odkształcenie w wysokiej temperaturze. Sama twardość nie wystarcza do doboru. |
| Pęknięcia cieplne | Przy frezowaniu sprawdź cykliczne nagrzewanie i sposób podawania cieczy. Dobierz pracę na sucho lub stabilne chłodzenie do narzędzia i materiału. Usuń bezwarunkową poradę o nadmuchu. |
| Wykruszenie lub pęknięcie | Sprawdź sztywność, bicie, wysięg i wejście w materiał. Większy promień naroża może zwiększyć siłę promieniową przy podatnym wytaczadle. |
| Łuszczenie | Odróżnij promień naroża od zaokrąglenia samej krawędzi. Zalecenie konkretnej zmiany pozostaw przy wybranym gatunku i zastosowaniu po potwierdzeniu katalogowym. |

Dla frezu dodać przykład „Jeden ząb ma wykruszenie, pozostałe są podobnie zużyte. Sprawdź osadzenie i bicie przed zmianą posuwu na ząb”. Dla wiercenia wystarczy odsyłacz do 06.07 i rozróżnienie krawędzi wewnętrznej oraz zewnętrznej w wiertle składanym. Połączyć z istniejącymi lekcjami [Drgania](https://gcat.pl/technologia/proces/drgania) i [Chłodzenie](https://gcat.pl/technologia/proces/chlodzenie).

#### Interfejs i odbiór

W przeglądarce przy 1363 px stwierdzono cztery SVG i dwie tabele. Kliknięcie VBB otwiera definicję VB bez wskazania strefy B. Dodać lokalne objaśnienie „VBB — średnia szerokość pasma zużycia w strefie B [mm]”. Na wykresie „prędkość, temperatura” rozdzielić zmienną osi od komentarza o temperaturze, podpisać charakter jakościowy. W diagramie zaleceń sześć wierszy wobec ośmiu w tabeli. Nagłówek „gatunek” obejmuje „ostrą krawędź”. Zmienić na „gatunek lub geometria” i oznaczyć skrót jako wybór przykładów. Strzałki uzupełnić słowami. Zmienić nagłówek jednostki z wyświetlanego „MM” na „mm”.

Rysunek ośmiu form ma 632 × 920 px w DOM. Na telefonie sprawdzić podział na pojedyncze powiększalne pary, widoczność C/B/N i opis KT. Przy 320 i 390 px wiersz tabeli ma zachować nazwę objawu przy czytaniu zalecenia. Sprawdzić Escape, fokus, dotyk i kontrast w obu motywach. Ocena podpisów i wymiarów oparta na DOM. Bez potwierdzenia kadrowania na zrzucie, testu telefonu, mikroskopu, 3D ani maszyny.

#### Źródła i ograniczenia

- [ISO 3685:1993](https://www.iteh.eu/catalog/standards/iso/0383ad8d-9a6e-4772-ba62-c9ec0fb4d881/iso-3685-1993), pkt 1, 8 i 10, badania trwałości noży tokarskich jednoostrzowych. [Tekst ISO, s. 11–14, rys. 8 i wykresy 9–10](https://normfile.com/iso/ISO%203685-1993%20PDF.pdf#page=17). Wersja angielska. Nie potwierdzono oznaczenia i statusu polskiego wydania PN ani konkretnej publikacji Dobrzyńskiego i Marszałka.
- [Zaleski i Matuszak, Podstawy obróbki ubytkowej](https://bc.pollub.pl/Content/12886/PDF/ubytkowa.pdf#page=57), s. 56–61, wskaźniki, rys. 4.9, kryteria i trwałość wymiarowa. Przeliczenie Δr jest analizą założonego modelu GCat.
- [Mitsubishi Materials C009B](https://data.mmc-carbide.com/5916/5837/2554/catalog_c009b_r_technical_data.pdf#page=51), PDF s. 51, przyczyny i środki zaradcze. [Sandvik, frezowanie na sucho i z cieczą](https://www.sandvik.coromant.com/hu-hu/knowledge/milling/dry-milling-or-with-cutting-fluid), sekcja Thermal cracks, HTML bez paginacji. Nie potwierdzono uniwersalności zmian promienia przy łuszczeniu.

#### Granice lekcji i proponowane ćwiczenia

W L07 rozpoznajemy postać śladu i uczymy się go mierzyć. W L08 omawiamy zależność trwałości od warunków skrawania i ekonomię wymiany. Wynik z tej lekcji może służyć do ćwiczenia odczytu krzywej. Nie traktować jednego zestawu jako podstawy do wyznaczenia wykładnika Taylora.

**Atlas z L05 i L10.** Zachować jedno źródło zdjęć i modeli. Najpierw pokazać jedną fotografię ze skalą. Po wybraniu „Pokaż objaśnienie” nałożyć pierwotny zarys krawędzi, obszar pomiaru i podpis. Oddzielić postać śladu, możliwe mechanizmy i kontrolę potrzebną do rozstrzygnięcia. Narost jest materiałem przywartym, a jego oderwanie może spowodować ubytek ostrza. Do porównania wykorzystać to samo powiększenie i kierunek obserwacji.

**Wirtualny mikroskop.** W ćwiczeniu z wcześniej skalibrowanym obrazem uczeń wskazuje strefę B oraz kierunek pomiaru, odróżnia średnią od maksimum i zaznacza karb osobno. Po powiększeniu obrazu przeliczenie pikseli na mm ma pozostać spójne. Bez skali oferować wyłącznie rozpoznawanie postaci. Zastępczy schemat podpisać jako poglądowy.

**Kontrola wymiaru.** Dla Ø40,000 ±0,025 mm pokazać granice 39,975 i 40,025 mm oraz serię przykładowych odczytów. Wyróżnić zmianę trendu. Rozdzielić rzeczywisty pomiar od prognozy w modelu. Nie generować wartości korektora CNC z szerokości pasma.

#### Warianty rozpatrzone z Łukaszem

1. Kolejność. A — od śladu przez pomiar do mechanizmu. B — teoria przed przykładami.
2. Ilustracje. A — atlas i wirtualny mikroskop. B — atlas z podpisanymi schematami bez ćwiczenia pomiarowego.
3. Krzywa. A — interaktywne pięć punktów i ukrywanie pomiaru. B — tabela i statyczny wykres.
4. Wymiar. A — porównanie wałka i otworu z polem tolerancji. B — jeden przykład obliczeniowy wałka.

Wybrano 1A, 2A, 3A, 4A. Wykres umożliwia dodanie i ukrycie pomiaru. Przykład wymiarowy ma obejmować wałek i otwór z osobnymi polami tolerancji. Dalej L08 · Trwałość ostrza.

[Powrót do planu](#decyzje) · [Rejestr zadań](#nowe)

---

<a id="raport-07-L08"></a>

## Źródło 07.L08

GCat-07-L08-Trwalosc-ostrza.md

### GCat • 07 • L08 · Trwałość ostrza

18 grudnia 2026 · Zatwierdzono 1A, 2A, 3A, 4A · [Artykuł](https://gcat.pl/technologia/proces/trwalosc-ostrza) · [MDX 17553eb5](https://github.com/mtkittles/GCat/blob/main/content/technologia/proces/trwalosc-ostrza.mdx)

#### Tok lekcji i tekst otwierający

> Przy 200 m/min krawędź skrawała przez 20 minut. Po zwiększeniu prędkości do 250 m/min osiągnęła ten sam próg zużycia po 8 minutach. Który wariant pozwoli wykonać część taniej? Do odpowiedzi potrzebujesz jeszcze czasu skrawania jednej części, kosztu krawędzi i czasu jej wymiany.

Zachować rozróżnienie trwałości krawędzi i żywotności całego narzędzia. Podać przykład kilku użytecznych krawędzi z różnymi okresami trwałości. Wskazać, że czas skrawania dotyczy pracy danej krawędzi, a czas cyklu obejmuje też pozostałe czynności. Przy frezie rozróżnić czas pracy narzędzia i sumę krótkich kontaktów pojedynczego zęba. Podpisać przyjętą konwencję. ISO 3685 dotyczy prób jednoostrzowych narzędzi tokarskich.

**Kolejność.** Kryterium z L07 → czas skrawania → liczba pełnych części → wpływ prędkości → model Taylora → porównanie kosztu i wydajności. Szczegóły logarytmowania schować w rozwinięciu. L07 uczy wyznaczać jeden czas z krzywej. L08 zestawia osobne próby przy różnych prędkościach. Przykład 20,75 min z L07 jest niezależny od danych 20 i 8 min. Nie mieszać tych zestawów.

#### P1 · Znak nachylenia i precyzja

Dla v_c T^m = C, gdy T w minutach, a v_c w m/min, przyjmujemy liczby w ustalonych jednostkach. Oś X to log T, oś Y to log v_c. Wtedy log v_c = log C − m log T. Nachylenie wynosi **−m**. Przy T = 1 min na osi logarytmicznej opisanej wartościami prędkości odczytujemy C, a w przekształconych współrzędnych wyraz wolny to log C. Po zamianie osi nachylenie wynosi −1/m. Dwa różne punkty wyznaczają prostą, więc zgodność z nimi nie potwierdza jeszcze trafności modelu.

Rachunek dla 200 m/min i 20 min oraz 250 m/min i 8 min wykonano z pełną precyzją. Stałe obowiązują dla tych samych warunków poza prędkością, w tym dla tego samego kryterium trwałości.

| Wielkość | W artykule | Po przeliczeniu |
|---|---:|---:|
| m = ln(200/250) / ln(8/20) | 0,24 | 0,243529 |
| C = 200 · 20^m | 410 | 414,829 |
| Trwałość ekonomiczna Tₑ | 19 min | 18,64 min |
| Prędkość ekonomiczna vₑ | 202 m/min | 203,47 m/min |
| Trwałość przy maksymalnej wydajności T𝑤 | 6,3 min | 6,21 min |
| Prędkość dla maksymalnej wydajności v𝑤 | 263 m/min | 265,88 m/min |

Odchylenia wynikają z zaokrąglania danych wejściowych i pośrednich. Zachować poprawne wzory uproszczonego modelu. Dla kosztu krawędzi 12 zł, stawki 180 zł/h = 3 zł/min i wymiany 2 min mamy Tₑ = (1/m − 1)(2 + 12/3) i T𝑤 = (1/m − 1)·2. Prędkości wynikają z C/T^m. Założenia obejmują stałe posuw i głębokość, ten sam zakres pracy, czas skrawania odwrotnie proporcjonalny do prędkości oraz jednakowy sposób wymiany. Sprawdzić ograniczenia maszyny, narzędzia i jakości. Samo równanie Taylora nie zawiera kosztów.

#### P1 · Granice wnioskowania

> Model przewiduje najniższy koszt w pobliżu 203 m/min. Maksymalną wydajność przewiduje przy ok. 266 m/min. To poza przedziałem prób 200–250 m/min. Wymaga osobnego sprawdzenia. Przykład nie określa dopuszczalnej nastawy obrabiarki.

Usunąć obietnicę spadku zysku dla każdej prędkości powyżej v𝑤. Model wyznacza koszt jednostkowy i czas, nie opisuje przychodów ani całej linii. Zastąpić „wymiany zjadają zyskany czas” przez „w modelu dłuższy łączny czas wymian przewyższa oszczędność czasu skrawania”. W opisie krzywej użyć „w przybliżeniu stałe tempo”. Zamiast obietnicy wymiany przed III okresem wskazać kryterium, trend wymiaru i stan ostrza.

Przy założonych 1,5 min skrawania na część w wariancie ekonomicznym 12 pełnych części zajmie 18 min, 13 wymaga 19,5 min. To wynik obliczeniowy bez gwarancji rzeczywistej trwałości. Nie kopiować go wprost jako limitu sterowania. Zmieniając prędkość przeliczyć również czas skrawania części. Wykładnik m = 0,25 w przykładzie suwaka podpisać jako odrębny przykład. 1/1,2⁴ ≈ 0,4823, czyli pozostaje ok. 48,2% trwałości, spadek wynosi ok. 51,8%. Średni błąd 17,9% odnosi się do danych z publikacji Johanssona i współautorów, nie jest stałą niepewnością prognozy GCat.

#### P2 · Rysunki i interakcja

- W [WearCurve](https://github.com/mtkittles/GCat/blob/main/src/components/technologia/figs-proces.tsx) linia T jest na x = 262, przecięcie krzywej z progiem y = 82 wypada przy x ≈ 260,22 w jednostkach SVG. Wyznaczać przecięcie z tej samej krzywej. Używać opisu VBB dla średniej w strefie B w powiązanym przykładzie.
- Na wykresie trzech prędkości podać wspólne kryterium. Odróżnić trzecią krzywą poglądową od dwóch danych rachunkowych. Widok logarytmiczny powinien mieć podpisane osie, znak nachylenia oraz rozróżnienie pomiarów i modelu.
- Wykres kosztu i czasu przedstawić w dwóch panelach z jedną osią prędkości, z wyróżnieniem zakresu prób i przerywaną linią poza nim. Zamiast sugerować poprawne nastawy dla każdego położenia suwaka, ostrzegać o ekstrapolacji. Pokazać koszt jednej użytecznej krawędzi i stawkę w zł/h z jawnym przeliczeniem.
- Testy odbioru obejmują odtworzenie par (200, 20) i (250, 8), poprawny znak nachylenia, 12 pełnych części, jednostki czasu i blokadę niedodatnich danych, identycznych czasów oraz m poza (0,1) w modelu ekonomicznym. Zapis (0,1) oznacza 0 < m < 1. Sprawdzić reset, dotyk, klawiaturę i czytelność wykresów przy 360 px.

#### Źródła i ograniczenia

- [Johansson i in., Assessment of Commonly used Tool Life Models in Metal Cutting, s. 5](https://flintstone2020.eu/wp-content/uploads/2019/03/Assessment-of-Commonly-used-Tool-Life-Models-in-Metal-Cutting.pdf#page=5) — dopasowanie i błędy modelu.
- [Machinery’s Handbook, wyd. 26, Machining Econometrics, s. 1073](https://theswissbay.ch/pdf/Books/Survival/Workshop/Machining%20and%20Machinery/Machinery%27s%20Handbook%20%2826th%20Edition%29/26663_yh.pdf#page=100) — ekonomika przy ustalonych warunkach.
- [ISO 3685:1993, zakres](https://www.iteh.eu/catalog/standards/iso/0383ad8d-9a6e-4772-ba62-c9ec0fb4d881/iso-3685-1993) — powiązanie z lekcją pomiarową.

Sprawdzono tekst MDX, obliczenia oraz kod pierwszej krzywej SVG. Wskazówki dotyczące pozostałych ilustracji są kryteriami odbioru. Nie sprawdzono ich renderowania ani obsługi suwaka w przeglądarce. Nie zmieniano witryny.

#### Rozpatrzone warianty

1. A — od liczby części do teorii. B — obecna kolejność.
2. A — wspólny przykład, wykres zużycia, wykres Taylora i oznaczenie zakresu prób. B — oddzielne ilustracje.
3. A — osobny kalkulator kosztu i wydajności z krótką wersją w artykule. B — tylko przykład i suwaki w artykule.
4. A — ćwiczenie z danymi z kolejnych krawędzi i rozrzutem wyników. B — sam przykład 12 części.

Zatwierdzono 1A, 2A, 3A, 4A. Dalej L09 · Drgania przy skrawaniu.

[Powrót do planu](#decyzje) · [Rejestr zadań](#nowe)

---

<a id="raport-07-L09"></a>

## Źródło 07.L09

GCat-07-L09-Drgania-przy-skrawaniu.md

### GCat · 07 · L09 · Drgania przy skrawaniu

18 grudnia 2026 · Zatwierdzono 1A, 2A, 3A, 4A · [Strona](https://gcat.pl/technologia/proces/drgania) · [Tekst źródłowy 5105c8e1](https://github.com/mtkittles/GCat/blob/5105c8e12faa8c8c01f18c4c870afb7f17c2996b/content/technologia/proces/drgania.mdx)

#### Co zostawić i jak poprowadzić lekcję

Zostawić podział zjawisk, przykład 1000 Hz, suwak oraz ostrzeżenie przed mechanicznym obniżaniem prędkości. Przenieść kontrolę zamocowania i ostrza przed wzory. Po L08 wyjaśnić, że opłacalne warunki skrawania wymagają także stabilnej pracy. W L09 uczyć interpretacji drgań. W L10 zebrać diagnostykę różnych przyczyn wad i odsyłać tutaj po wyjaśnienie mechanizmu.

**Proponowany początek**

> Po wydłużeniu wysięgu freza na ściance kieszeni pojawiły się regularne ślady. Słychać też wyraźny ton. Czy wystarczy zmniejszyć obroty? Zacznij od sprawdzenia, co zmieniło się w układzie narzędzia i przedmiotu. Sam wygląd powierzchni nie rozstrzyga, co wzbudza drgania.

Kolejność lekcji obejmuje obserwację, kontrolę zamocowania i narzędzia po bezpiecznym zatrzymaniu, dwa mechanizmy, regenerację, dwa przypadki warsztatowe, odczyt mapy, pomiar i ćwiczenie. Sprzężenie postaci drgań i metody aktywne przenieść do rozwinięcia.

#### Korekty techniczne przed publikacją

1. **Rozpoznanie.** Usunąć zdanie „Po tym można je odróżnić przy pomiarze”. Wymuszenie okresowe może mieć wiele harmonicznych. Gdy jedna z nich przypada blisko rezonansu, odpowiedź może być duża. Porównać widmo z częstotliwością obrotową i częstotliwością przejścia ostrzy oraz ich harmonicznymi w dwóch zarejestrowanych próbach. Pojedynczy pik przy częstotliwości własnej nie przesądza o mechanizmie.
2. **Warstwa skrawana.** Dla uproszczonego modelu jednowymiarowego i przyjętego zwrotu osi zapisać h(t) = h₀(t) + Δh(t), gdzie Δh(t) = x(t − τ) − x(t). Przemieszczenie względne narzędzia i przedmiotu rozpatrujemy w kierunku pomiaru grubości. h to grubość warstwy skrawanej przed odkształceniem. Przy toczeniu jednym ostrzem τ = 60/n, przy frezowaniu z równą podziałką τ = 60/(zn), czas w sekundach dla n w obr/min. Dla nierównej podziałki odstępy czasowe są różne.
3. **Faza.** Dwa identyczne przebiegi zgodne w fazie dają Δh = 0. Przesunięcie fazowe może zmieniać grubość warstwy. O narastaniu drgań decyduje bilans energii dostarczanej i rozpraszanej w cyklu. Zastąpić kategoryczne stwierdzenia o wygasaniu i narastaniu.
4. **Test młotkowy.** Młotek mierzy siłę wymuszenia, a akcelerometr mierzy przyspieszenie. Iloraz odpowiedzi i wymuszenia w dziedzinie częstotliwości daje charakterystykę FRF. Parametry modalne szacuje się z pomiaru. Do obliczenia mapy potrzeba także modelu sił, danych o narzędziu i zaangażowaniu ostrzy. Przy podatnej ściance uwzględnić dynamikę przedmiotu.
5. **Mapa.** Dla frezowania podpisać n [obr/min] i aₚ [mm] przy zadanym aₑ, wysięgu, narzędziu, materiale i zamocowaniu. Obszar poniżej granicy opisać jako stabilny względem drgań regeneracyjnych w danym modelu. Drgania wymuszone nadal mogą występować. Tłumienie procesowe przy małej prędkości skrawania może zwiększyć stabilność. Unikać obietnicy poprawy przy każdym spadku obrotów.
6. **Podziałka.** Rzadka oznacza większe odstępy i zwykle mniej ostrzy przy tej samej średnicy. Nierównomierna oznacza różne kąty między kolejnymi ostrzami. Usunąć wspólne objaśnienie „czyli mniej ostrzy w materiale”.
7. **Zakres porad.** Regułę średnicy większej o 20–50% ograniczyć do odpowiedniego przypadku frezowania czołowego. Nie stosować do pełnego rowka. Przy cienkiej ściance zaznaczyć kierunek najmniejszej sztywności. Oddzielić podatność prawidłowo zamocowanego elementu od luzu. Przy luzie przerwać pracę i usunąć problem z mocowaniem. Zmiana kierunku frezowania nie usuwa luzu.

#### Dwa przypadki warsztatowe

- Frezowanie kieszeni. Porównać wysięg i bicie z poprzednim ustawieniem, obejrzeć ostrza, ustalić czy ślady występują tylko przy cienkiej ściance. Dla zmiany n pokazać wpływ na v_c oraz v_f przy stałym f_z. Odesłać do istniejącej lekcji o biciu i wysięgu.
- Wytaczanie. Jeżeli ślady nasiliły się po zwiększeniu wysięgu wytaczaka, zacząć od możliwości skrócenia wysięgu i sprawdzenia osadzenia trzonka. Omówić wpływ promienia naroża na siłę promieniową oraz na profil powierzchni przy tym samym posuwie. Odesłać do lekcji o nożu wewnętrznym i L07.

#### Rysunki i ćwiczenie

W [RegenerativeChatter](https://github.com/mtkittles/GCat/blob/main/src/components/technologia/figs-drgania.tsx) dwie sinusoidy o amplitudzie 8 i przesunięciu 1,6 rad dobrze pokazują zmienny odstęp. Obie mają stałą amplitudę, więc ilustracja pokazuje zmianę h, a nie wzrost amplitudy. Dodać dwie strzałki wymiarowe w miejscach małej i dużej grubości oraz przełącznik fazy 0 / 1,6 rad. Podpis „poprzedni obrót” dotyczy toczenia. Dla frezowania użyć „poprzednie ostrze”. Nie uzależniać odczytu od koloru.

Pozostałe trzy diagramy wymagają kontroli w przeglądarce. Na schemacie rodzajów drgań pokazać wymuszenie i sprzężenie zwrotne. Na mapie pokazać dwa punkty przy identycznym aₚ, zakres ważności i opis „schemat poglądowy”. Przy teście młotkowym podpisać oba sygnały, kierunki i przejście od FRF do modelu. Na telefonie sprawdzić etykiety, legendy i regulację suwaków. Zweryfikowano MDX i kod pierwszego omawianego SVG. Nie oceniono renderowania witryny.

**Rozbudowa istniejącego suwaka**

Dla freza o równej podziałce, z = 4, fᵣ = 1000 Hz, k = 3 otrzymujemy n ≈ 5000 obr/min. Częstotliwość obrotowa to 83,33 Hz, częstotliwość przejścia ostrzy 333,33 Hz, a jej trzecia harmoniczna 1000 Hz. Zbieżność wskazuje możliwość rezonansu wymuszonego, choć amplitudy tej harmonicznej nie znamy. Nie oznaczać wyniku zielonym komunikatem o stabilności. Zmienić podpis na „Prędkość obrotowa do weryfikacji”. Dla limitu 6000 obr/min oznaczyć 7500 i 15 000 jako poza zakresem. Dodać przykład porównawczy z zapisanego widma przy 4800 obr/min, gdzie trzecia harmoniczna wynosi 960 Hz. Nie sugerować, że drugi wariant automatycznie jest lepszy.

**Język.** Zamiast „z wzoru” użyć „ze wzoru”, zamiast „przyłożenie ostrza” użyć „powierzchnia przyłożenia”, a „siła idzie osiowo” zastąpić przez „rośnie udział składowej osiowej siły”. Nazwiska i powtarzające się wprowadzenia bibliograficzne przenieść do przypisów.

#### Źródła do wdrożenia

- [Y. Altintas, Manufacturing Automation, rozdział 4, Machine Tool Vibrations](https://www.cambridge.org/core/books/abs/manufacturing-automation/machine-tool-vibrations/3E93CF14FF9379868D15E99CC52FFC10) — wymuszenia i harmoniczne.
- [Sandvik Coromant, Silent Tools, Application Guide](https://cdn2.sandvik.coromant.com/publications/c-1040-380_silenttools_application_guide_2e9f854a-f990-42be-aa54-1c471c8d7187.pdf) — podziałka, siły i wysięg.
- [T. Schmitz, materiały ASPE](https://mtrc.utk.edu/wp-content/uploads/sites/45/2024/11/Schmitz-sample-partitioning-extended.pdf) — charakterystyka dynamiczna i model sił.
- [Altintas i Budak, Analytical Prediction of Stability Lobes in Milling](https://www.sciencedirect.com/science/article/pii/S0007850607623427) — przewidywanie granic stabilności.

#### Decyzje

1. A — od objawu i kontroli do teorii. B — teoria na początku.
2. A — osobne przypadki frezowania i wytaczania. B — wspólna lista porad.
3. A — interaktywny rysunek z fazą i wymiarami. B — statyczny rysunek z wymiarami.
4. A — rozbudować suwak o harmoniczne i limit obrotów. B — poprawić opis i pozostawić sam wynik.

Zatwierdzono 1A, 2A, 3A, 4A. Dalej L10 · Diagnostyka problemów skrawania.

[Powrót do planu](#decyzje) · [Rejestr zadań](#nowe)

---

<a id="raport-07-L10"></a>

## Źródło 07.L10

GCat-07-L10-Diagnostyka-problemow-skrawania.md

### GCat · 07 · L10 · Diagnostyka problemów skrawania

18 grudnia 2026 · Projekt zatwierdzony · 1A, 2A, 3A, 4A · [Katalog](https://gcat.pl/technologia/proces)

W planie działu L10 jest nowym modułem. Dokument określa treść, przebieg ćwiczeń i kryteria odbioru. Brak gotowych ekranów i rysunków do oceny wizualnej. Bez wdrożenia.

#### Rola i miejsce

Ostatnia lekcja po drganiach. Na karcie działu dodatkowy skrót „Rozpoznaj problem” dla operatora, który chce zacząć od objawu. Powrót z lekcji szczegółowej zachowuje wybrany przypadek i odpowiedzi. Toczenie obejmuje także wytaczanie. Frezowanie obejmuje powierzchnie płaskie, ścianki i kieszenie. Inne metody można dopisać do wspólnej bazy po opracowaniu przypadków.

#### Tekst pierwszego ekranu

> **Co zauważasz podczas obróbki?**
>
> Wybierz rodzaj obróbki i zaznacz objaw. Kilka pytań pomoże Ci ustalić, co sprawdzić w pierwszej kolejności. Jeśli brakuje pomiaru, wybierz „Nie wiem”.

Najpierw dwa przyciski „Toczenie” i „Frezowanie”. Dalej osiem krótkich opisów. Na telefonie jedno pytanie na ekranie, przyciski „Wstecz” i „Zmień objaw”. Przy zagrożeniu, podejrzeniu poluzowania lub złamania narzędzia przerwać obróbkę zgodnie z procedurą stanowiska. Oględziny prowadzić po bezpiecznym zatrzymaniu i zabezpieczeniu przed uruchomieniem. Wyłączyć propozycje prób do czasu wyjaśnienia problemu.

#### Osiem wejść do diagnostyki

| Co widzi użytkownik | Pierwsze rozróżnienie | Co sprawdzić | Dalej |
|---|---|---|---|
| Na powierzchni są fale lub rysy | Ślady regularne czy pojedyncze? | Rozstaw śladów, stan ostrza i drogę wióra | L02, L05, L09 |
| Wymiar zmienia się w serii | Skok czy stopniowy trend? | Metodę pomiaru, temperaturę, historię korekcji i stan krawędzi | L04, L07 |
| Obróbka jest głośniejsza, pojawiły się drgania | W całym przejściu czy lokalnie? | Zmianę wysięgu, podparcie i miejsce występowania | L03, L09 |
| Ostrze szybko się zużywa | Która powierzchnia i po jakim czasie skrawania? | Zdjęcie ze skalą, czas pracy i kryterium wymiany | L07, L08 |
| Krawędź się wykrusza | Jedno ostrze czy kilka? | Po zabezpieczeniu stanowiska stan gniazda, osadzenie i historię przerw w skrawaniu | L03, L07 |
| Wióry owijają się lub zalegają | Długi wiór przy toczeniu czy zaleganie w kieszeni? | Zakres pracy łamacza lub drogę odprowadzania wiórów | L01, L02, L06A |
| Na krawędzi widać przyklejony materiał | Osad czy ubytek materiału ostrza? | Widok krawędzi i powierzchni natarcia w powiększeniu | L05, L07 |
| Ciecz się pieni, pojawił się osad lub zapach | Co się zmieniło po uzupełnieniu zbiornika? | Rejestr kontroli cieczy i kartę produktu | L06B |

#### Ćwiczenie 1 · Toczenie zewnętrzne

**Dane dydaktyczne.** Średnica 30,000 ± 0,020 mm. Kolejne wyniki 30,004 / 30,009 / 30,014 / 30,019 mm. Przyrost wynosi 5 µm na część, do górnej granicy ostatniemu wynikowi pozostaje 1 µm. To odległość od granicy, nie ocena zgodności przy nieznanej niepewności.

1. Czy pomiary wykonano tą samą metodą, w tym samym przekroju i w porównywalnych warunkach cieplnych? Jeśli brak danych, ustalić warunki i powtórzyć pomiar zgodnie z planem kontroli.
2. Czy w tym czasie wprowadzono korekcję albo zmieniono zamocowanie? Sprawdzić historię zmian i powiązać ją z numerami części.
3. Jeżeli trend się potwierdza, porównać stan ostrza ze zdjęciem odniesienia i czasem skrawania. Sprawdzić też wpływ temperatury układu.

**Komunikat wyniku.** „Średnica rośnie. Ostatni pomiar jest o 0,001 mm poniżej górnej granicy. Sprawdź wynik według planu kontroli przed decyzją o kontynuacji serii.” Bez automatycznej korekcji X, prognozowania braków lub arbitralnego przypisania winy ostrzu.

#### Ćwiczenie 2 · Frezowanie kieszeni

Po zmianie oprawki na ściance pojawiły się regularne ślady. Pytanie otwierające „Czy ślady występują na wszystkich ściankach?”

- Tylko na cienkiej ściance. Zaznaczyć obszar na schemacie, sprawdzić podparcie i kierunek działania siły. Porównać z grubszą ścianką obrabianą tym samym zestawem.
- Na wszystkich. Porównać wysięg z poprzednim ustawieniem, skontrolować osadzenie i bicie oraz rozkład śladów zużycia na ostrzach.
- Nie wiem. Pokazać schemat z czterema polami do oznaczenia. Przejść do porównania powierzchni na gotowym przedmiocie.

**Komunikat wyniku.** „Występowanie śladów tylko na cienkiej ściance wskazuje, gdzie zacząć kontrolę. Sam rozstaw śladów nie wystarcza do rozpoznania drgań samowzbudnych.” Odnośniki do L03 i L09. W wypadku korekty porównać wyniki w tym samym miejscu, odnotowując jedną zmianę naraz.

#### Widok wyniku i ilustracje

Jedna najbliższa kontrola, jej uzasadnienie, brakujące dane, opcjonalne pozostałe przyczyny i odnośnik do właściwego fragmentu lekcji. Po kontroli wybór „Potwierdzone”, „Wykluczone” lub „Brak danych”. Nie podawać procentów pewności. Gdy niczego nie rozstrzygnięto, wyświetlić podsumowanie dla technologa.

- W toczeniu wykres średnicy względem numeru części, z jednostką, obiema granicami i wartościami dostępnymi jako tabela. Nie rysować domyślnej linii trendu poza ostatnim pomiarem.
- We frezowaniu rzut kieszeni z możliwością zaznaczenia ścianek i podpisem grubości. Zaznaczenie wyróżnić także obrysem. Dodać równoważny wybór tekstowy.
- Wykorzystać wspólny atlas L05 i L07. Zdjęcie ze skalą, kierunkiem obserwacji i opisem alternatywnym. Oznaczenia pokazać po wyborze „Pokaż, na co patrzeć”. W L10 nie kopiować atlasu ani suwaka harmonicznych.
- Objawy związane z cieczą przekazują kontekst do L06B. Bez rekomendowania dodatków chemicznych na podstawie zapachu.

#### Kryteria odbioru

Każda ścieżka dopuszcza brak pomiaru i prowadzi do konkretnej kontroli. Zmiana odpowiedzi usuwa niepasujące wnioski. Cofnięcie zachowuje wcześniejsze odpowiedzi. Na ekranie o szerokości 360 px pytania i wykresy pozostają czytelne. Sprawdzić obsługę klawiaturą i przejście do źródła oraz powrót. Odróżnić przypadek szkoleniowy od rzeczywistych danych operatora.

#### Podstawa techniczna

- [Seco Tools, Overcome the ongoing challenges of long-reach machining](https://www.secotools.com/article/overcome_the_ongoing_challenges_of_long_reach_mach) — zależności między kontrolą wióra, siłami i drganiami w wytaczaniu.
- [Seco Tools, Tribological wear analysis](https://www.secotools.com/article/tribological_wear_analysis) — identyfikacja narostu.
- [Y. Altintas, Manufacturing Automation, rozdział 4](https://www.cambridge.org/core/books/abs/manufacturing-automation/machine-tool-vibrations/3E93CF14FF9379868D15E99CC52FFC10) — wymuszenia okresowe i drgania samowzbudne.

Przykłady liczbowe i układ interfejsu są autorskimi propozycjami dla GCat.

#### Rozpatrzone warianty

1. A — lekcja końcowa i skrót z katalogu. B — tylko lekcja końcowa.
2. A — osiem grup objawów. B — na start cztery grupy, powierzchnia, wymiar, drgania i zużycie.
3. A — pytania zadawane pojedynczo, z opcją „Nie wiem”. B — formularz na jednym ekranie.
4. A — dwa ćwiczenia z interaktywnymi rysunkami. B — jeden wspólny przykład z ilustracją.

Łukasz zatwierdził 1A, 2A, 3A, 4A.

[Powrót do planu](#decyzje) · [Rejestr zadań](#nowe)

---

<a id="raport-08"></a>

## Źródło 08

GCat-08-Mocowanie.md

### GCat · 08 · Mocowanie

18 grudnia 2026 · [Katalog](https://gcat.pl/technologia/mocowanie) · wersja 37c8d6e · układ zatwierdzony

#### Podsumowanie · 8/8 tematów zatwierdzonych

Z sześciu dotychczasowych podstron powstaje plan ośmiu lekcji. Nowe są 08.01 i 08.07. Uzgodniono treść i zalecenia. Zmiany w witrynie i odbiór techniczny pozostają otwarte.

1. W pierwszej kolejności poprawić wnioski o dopuszczalnej sile mocowania, odróżnić zacisk zewnętrzny od rozprężnego, poprawić styk kła z nakiełkiem, rysunki złączy i legendę mimośrodu.
2. Ujednolicić odczyt czujnika w 08.03, 08.04 i 08.08, zachowując różne wielkości mierzone. Rozdzielić warunki pomiaru z katalogu w 08.06, geometrię zamocowania w 08.07 i model ugięcia w 08.08.
3. Po wdrożeniu sprawdzić w przeglądarce rysunki, obsługę klawiaturą i dotykiem, małe wyniki kalkulatorów, przejścia między lekcjami oraz filtry po powrocie do katalogu.

#### Ocena katalogu

Sprawdzono stronę w ciemnym motywie na komputerze, widok sześciu kart i filtr toczenia. Wszystkie karty mają status szkicu. Obecne dwa rzędy już grupują narzędzia i przedmioty. Po zmianie szerokości lub filtrowaniu znika wskazówka wynikająca z położenia. Dodać dwa śródtytuły i ukrywać puste grupy. Zachować schematy, pomarańczowe wyróżnienia i filtry. Nie dodawać kolejnego menu.

Filtry pokazują 5 tematów dla frezowania, 5 dla wiercenia i 2 dla toczenia. Karty mogą mieć kilka oznaczeń. Po wyborze toczenia pozostają „Bicie i wysięg narzędzia” i „Uchwyty tokarskie, tuleje zaciskowe i kieł”. Poziom podstawowy jest niedostępny. Powrót do wszystkich operacji przywraca sześć kart.

**Proponowany opis pod nagłówkiem**

> Zobacz, jak ustalić położenie przedmiotu i zamocować go do obróbki. Dowiedz się, jak dobrać oprawkę, sprawdzić bicie narzędzia i ocenić wpływ wysięgu na jego ugięcie.

#### Plan nauki i gotowe opisy

Numery wskazują proponowaną kolejność po zmianach. Zachować adresy sześciu istniejących artykułów. Najpierw wspólne podstawy, potem wybór grupy. Dwa nowe tematy oznaczono w tabeli.

| Nr | Karta | Pytanie otwierające |
|---|---|---|
| 08.01 | Ustalanie, mocowanie i podparcie · nowa | Co wyznacza położenie przedmiotu, co go dociska i gdzie potrzebne jest dodatkowe podparcie? |
| 08.02 | [Ustalanie i mocowanie przedmiotu według zasady 3-2-1](https://gcat.pl/technologia/mocowanie/bazowanie-i-mocowanie-przedmiotu) | Gdzie rozmieścić podpory, opory i dociski przy obróbce prostopadłościanu? |
| 08.03 | [Imadło maszynowe](https://gcat.pl/technologia/mocowanie/imadlo-maszynowe) | Jak ustawić imadło czujnikiem i sprawdzić, czy przedmiot przylega do podkładek równoległych? |
| 08.04 | [Uchwyty tokarskie i podparcie kłem](https://gcat.pl/technologia/mocowanie/uchwyty-tokarskie-i-kiel) | Kiedy wybrać uchwyt szczękowy, kiedy tuleję zaciskową i jaką funkcję pełni kieł konika? |
| 08.05 | [Połączenie oprawki z wrzecionem](https://gcat.pl/technologia/mocowanie/zlacza-wrzeciona) | Które powierzchnie stykają się w połączeniach SK, BT, HSK i Capto? |
| 08.06 | [Oprawki do narzędzi z chwytem walcowym](https://gcat.pl/technologia/mocowanie/oprawki-narzedziowe) | Jak działają oprawki ER, Weldon, hydrauliczne i termokurczliwe? Którą wybrać do danej operacji? |
| 08.07 | Mocowanie noża tokarskiego i wytaczaka · nowa | Jak zamocować oprawkę w głowicy, sprawdzić położenie ostrza względem osi wrzeciona i ocenić wysięg? |
| 08.08 | [Bicie i wysięg narzędzia](https://gcat.pl/technologia/mocowanie/bicie-i-wysieg) | Jak bicie wpływa na obciążenie poszczególnych ostrzy freza? Jak zmienia się ugięcie po zwiększeniu wysięgu? |

Ścieżka frezowania prowadzi przez 01, 02, 03, 05, 06 i 08. Toczenie prowadzi przez 01, 04, 07 i część 08 o wysięgu. W 08.08 oddzielić bicie obracającego się freza od ugięcia nieruchomego wytaczaka. Nie przenosić zasad dla bryły pryzmatycznej wprost na wałek.

#### Co pokazać tylko raz

- 08.01 wyjaśnia funkcje na dwóch przykładach. 08.02 rozwija układ 3-2-1 oraz dobór alternatyw dla imadła. Teorię baz i błędów ustalenia pozostawić w „Procesie technologicznym”.
- W „Narzędziach” zachować geometrię noża, a w „Płytkach ISO” odczytywanie oznaczeń oprawki. 08.07 ma pokazać osadzenie i kontrolę ustawienia na obrabiarce.
- W 08.08 omówić miejsce pomiaru i długość wysięgu. Do obliczeń ugięcia, drgań i diagnostyki odsyłać odpowiednio do 07 L03, L09 i L10. Nie tworzyć drugiego kalkulatora.
- W opisie karty tokarskiej rozdzielić zacisk i podparcie. Sformułowanie o spadku siły zacisku wraz z obrotami wymaga podania rodzaju uchwytu i warunków w lekcji. Przed zmianą norm sprawdzić zakres. DIN Media oznacza DIN EN 1550 i DIN EN 16156 jako aktualne. Sam numer nowszego wydania nie uzasadnia zamiany.

#### Rysunki, tekst i interakcja

1. Na karcie oprawek widać przekroje ER i Weldon, a z dwóch dolnych zostają głównie nazwy. Przygotować osobną miniaturę z dwoma pełnymi przekrojami. Porównanie czterech zachować w artykule. W podpisie termokurczu wskazać moment chłodzenia.
2. Na karcie złączy warto zachować zestawienie przekrojów. Górna część pierwszego rysunku dochodzi do krawędzi. Dodać margines. Na karcie bicia zwiększyć odstęp dolnego wymiaru od ramki.
3. Na trzech kartach przedmiotu cyfry odsyłają do niewidocznych w miniaturze objaśnień. Usunąć je w podglądzie lub zastąpić krótkimi podpisami. W imadle wyróżnić szczękę stałą i podkładki, w toczeniu uchwyt i kieł, przy 3-2-1 trzy grupy kontaktów.
4. Wyrównać „Czytaj” do dolnej krawędzi kart. Pełne wykazy norm przenieść do lekcji. Na karcie można pozostawić liczbę norm. Sprawdzić również nazwę linku w czytniku ekranu, dziś obejmuje cały opis i metadane.
5. W 08.01 umieścić przełącznik „Kostka w imadle / Wałek w uchwycie”. Po wybraniu elementu użytkownik określa jego funkcję i otrzymuje opis kontaktu. Szczęka stała może ustalać położenie, ruchoma dociskać. Dla wałka pokazać uchwyt i podparcie kłem. Dopuścić kilka funkcji jednego elementu. Nie przedstawiać schematu jako doboru siły zacisku.

#### Kontrole i źródła

Nadal otwarte są widok telefonu, jasny motyw, obsługa klawiaturą, powrót z filtrami i weryfikacja treści oraz rysunków wewnątrz artykułów. Nie zmieniano witryny.

- [Carr Lane, Locating & Clamping Principles for Jig & Fixture Design](https://www.carrlane.com/engineering-resources/fixture-design-principles/locating-clamping-principles/ctl) — ustalanie, docisk i zasada 3-2-1.
- [DIN EN 1550](https://www.dinmedia.de/en/standard/din-en-1550/110569346) i [DIN EN 16156](https://www.dinmedia.de/en/standard/din-en-16156/383387193) — status w katalogu DIN Media. Nie badano zgodności z pełnym tekstem norm.

#### Rozpatrzone warianty

1. A — wspólne podstawy i dwie grupy kart. B — jedna lista.
2. A — dwie nowe lekcje, łącznie osiem. B — rozszerzyć sześć obecnych.
3. A — osobne uproszczone miniatury. B — skalować pełne rysunki.
4. A — przełączany schemat dwóch zamocowań. B — dwa rysunki statyczne.

Zatwierdzono 1A, 2A, 3A, 4A.

08.01 · Zatwierdzono 1A, 2A, 3A, 4A. Zagadka 20/19 mm, przesunięcie kostki, dwa widoki każdego układu i pytania przy schematach. Rozbudowa prototypu pozostaje do wdrożenia. GCat-08-01-Ustalanie-mocowanie-i-podparcie.md · [GCat-08-01-Zamocowania.html](prototypy/GCat-08-01-Zamocowania.html)

08.02 · GCat-08-02-Ustalanie-3-2-1.md · Zatwierdzono 1A, 2A, 3A, 4A. Sześć stopni swobody i przypis o zwrotach, powiązanie rzutów z modelem 3D, interaktywny przykład zadzioru, alternatywne mocowania i obliczenia w rozwinięciu.

08.03 · GCat-08-03-Imadlo-maszynowe.md · Zatwierdzono 1A, 2A, 3A, 4A. Zagadka pomiarowa, interaktywny czujnik z trzema przebiegami, rysunki błędów mocowania i obliczenia w rozwinięciu.

08.04 · GCat-08-04-Uchwyty-tokarskie-i-podparcie-klem.md · Zatwierdzono 1A, 2A, 3A, 4A. Pomiar bicia po przełożeniu, przekrój nakiełka i widok czołowy, model chwytu zewnętrznego i wewnętrznego, porównanie sposobów podparcia.

08.05 · GCat-08-05-Zlacza-wrzeciona.md · Zatwierdzono 1A, 2A, 3A, 4A. SK40 i BT40, interaktywny przekrój, ćwiczenie o zbieżności i kołnierze, historia i badania w rozwinięciu.

08.06 · GCat-08-06-Oprawki-narzedziowe.md · Zatwierdzono 1A, 2A, 3A, 4A. Pięć przekrojów, osobne tabele zastosowań i danych pomiarowych, interaktywny dobór oraz punkty pomiaru bicia.

08.07 · GCat-08-07-Mocowanie-noza-i-wytaczaka.md · Zatwierdzono 1A, 2A, 3A, 4A. Problem po planowaniu, model 3D i wysokość ostrza, regulacja wysięgu i długości zamocowania, VDI i BMT oraz lista kontrolna.

08.08 · GCat-08-08-Bicie-i-wysieg.md · Zatwierdzono 1A, 2A, 3A, 4A. Jedna lekcja z dwiema częściami, czujnik i tory ostrzy, procentowe porównanie ugięcia oraz próba freza Ø10 mm bez reguły 10% w treści głównej.

[Powrót do planu](#decyzje) · [Rejestr zadań](#nowe)

---

<a id="raport-08-01"></a>

## Źródło 08.01

GCat-08-01-Ustalanie-mocowanie-i-podparcie.md

### GCat · 08.01 · Ustalanie, mocowanie i podparcie

18 grudnia 2026 · Projekt lekcji zatwierdzony · Poziom podstawowy · Frezowanie i toczenie

[Prototyp interaktywny](prototypy/GCat-08-01-Zamocowania.html) · [Katalog](https://gcat.pl/technologia/mocowanie)

#### Proponowana treść

**Dlaczego otwór w drugiej części wypadł bliżej krawędzi?**

Dwie identyczne kostki obrabiasz w tym samym imadle. Program i położenie zera przedmiotu w układzie maszyny pozostają bez zmian. Obie kostki są mocno zaciśnięte, ale drugą przed zaciśnięciem przesunięto o 1 mm wzdłuż szczęk. Co stanie się z odległością osi otworu od lewej krawędzi?

##### Trzy pytania przed obróbką

- **Ustalanie.** Co wyznacza położenie przedmiotu względem przyrządu? W naszym imadle są to podkładki równoległe, szczęka stała i opór boczny.
- **Mocowanie.** Co utrzymuje przedmiot w ustalonym położeniu podczas obróbki? W tym przykładzie szczęka ruchoma dociska kostkę do szczęki stałej.
- **Podparcie.** Co przejmuje obciążenie i ogranicza ugięcie? Podkładki pod kostką przenoszą obciążenie i jednocześnie wyznaczają jej wysokość. Dodatkowa podpora może służyć wyłącznie do ograniczenia odkształcenia już ustalonego przedmiotu.

##### Frezowanie · kostka w imadle

Załóżmy, że oś otworu leży 20 mm od lewej krawędzi pierwszej kostki. Drugą kostkę przesunięto o 1 mm w prawo. Wiertło trafia w to samo miejsce względem stołu, więc odległość od lewej krawędzi wynosi teraz **19 mm**. Przesunięcie kostki w lewo dałoby 21 mm. Pomijamy pozostałe odchyłki. Opór boczny pozwala powtarzalnie ustalać położenie kolejnych kostek wzdłuż szczęk, jeśli powierzchnie prawidłowo do siebie przylegają.

**Do rozwinięcia.** Ustalenie części w imadle i ustawienie układu współrzędnych przedmiotu to dwie czynności. W przykładzie zachowaliśmy tę samą korekcję układu i orientację osi. Jeżeli położenie każdej kolejnej części mierzymy osobno i aktualizujemy układ, wynik może być inny.

##### Toczenie · wałek w uchwycie

W pokazanym uchwycie samocentrującym szczęki centrują wałek i zaciskają go na powierzchni walcowej. Lewe czoło przylega do oporu osiowego. To on określa głębokość wsunięcia wałka. Z drugiej strony kieł konika współpracuje z nakiełkiem i ogranicza ugięcie wysuniętej części.

**Pytanie kontrolne.** Czy dwa wałki tej samej długości, zaciśnięte na tej samej średnicy, muszą wystawać z uchwytu na tę samą długość? Nie. Trzeba jeszcze ustalić ich położenie wzdłuż osi. Na rysunku służy do tego opór osiowy. To jeden z możliwych układów. Przy toczeniu w kłach rola kłów jest inna.

#### Rysunki i odbiór

W prototypie zastosowano dwa schematy SVG z przyciskami, podświetleniem i pytaniem dla każdego zamocowania. Kostka jest pokazana z góry, podkładki linią przerywaną. Widok wzdłużny wałka upraszcza szczęki do obrysu strefy chwytu. Nie służy do odczytu ich liczby. Odpowiedzi można wybierać też przyciskami tekstowymi.

Proponowane rozwinięcie po akceptacji obejmuje przełącznik przesunięcia −1 / 0 / +1 mm z nieruchomą osią otworu i zmiennym wymiarem 21 / 20 / 19 mm. Pokazać je jako trzy warianty położenia przed zaciśnięciem bez oporu. Wariant z oporem pokazać osobno. Przykład liczbowy jest obecnie w tekście. W wersji docelowej dodać widok z boku pokazujący kontakt z podkładkami i widok czołowy szczęk.

Przetestowano logikę siedmiu odpowiedzi i podświetleń poza przeglądarką oraz obejrzano osobno oba schematy. Do sprawdzenia pozostają pełny widok przeglądarkowy, klawiatura i obsługa dotykiem. Witryna pozostaje bez zmian.

#### Podział materiału

W 08.02 rozwinąć sześć stopni swobody i zasadę 3-2-1. W 08.03 pokazać ustawienie imadła i kontrolę przylegania. W 08.04 omówić rodzaje uchwytów i sposoby podparcia wałka. W 08.01 pominąć wzory na siłę zacisku i uniwersalne limity wysięgu.

#### Źródła

- [Carr Lane, Locating & Clamping Principles for Jig & Fixture Design](https://www.carrlane.com/engineering-resources/fixture-design-principles/locating-clamping-principles/ctl) — funkcje elementów ustalających i docisków.
- [MIT, Introduction to the Mill](https://ocw.mit.edu/courses/2-670-mechanical-engineering-tools-january-iap-2004/69ddc43986801c51a7fbfa97d6b5b63f_mill.pdf) — imadło i podkładki równoległe.
- [Haas, Lathe Chatter, TG0092](https://legacy-aem.haascnc.com/service/troubleshooting-and-how-to/troubleshooting/lathe-chatter---troubleshooting.html) — podparcie przedmiotu a drgania. Przykład 20 mm jest autorski.

#### Decyzje

1. A — otwarcie zagadką 20/19 mm. B — definicje na początku.
2. A — dodać zmianę położenia kostki i wymiaru. B — zachować przykład liczbowy w tekście.
3. A — uzupełnić schematy o drugi widok każdego układu. B — pozostawić jeden widok.
4. A — dwa krótkie pytania przy schematach. B — wspólny quiz na końcu.

Zatwierdzono 1A, 2A, 3A, 4A. Dodatkowe widoki i zmiana położenia kostki pozostają do wdrożenia.

[Powrót do planu](#decyzje) · [Rejestr zadań](#nowe)

---

<a id="raport-08-02"></a>

## Źródło 08.02

GCat-08-02-Ustalanie-3-2-1.md

### GCat · 08.02 · Ustalanie i mocowanie przedmiotu według zasady 3-2-1

18 grudnia 2026 · Raport zatwierdzony · [Artykuł](https://gcat.pl/technologia/mocowanie/bazowanie-i-mocowanie-przedmiotu) · [Źródło MDX, odczyt 58b30bb4](https://github.com/mtkittles/GCat/blob/main/content/technologia/mocowanie/bazowanie-i-mocowanie-przedmiotu.mdx) · [Rysunek Locate321](https://github.com/mtkittles/GCat/blob/main/src/components/technologia/figs-mocowanie.tsx)

#### Najpilniejsza korekta

Usunąć zapewnienie, że 240 N wystarczy do lekkiego wykańczania. Dane opisują uproszczone oszacowanie odporności na przesuw. Bez obciążeń konkretnego zabiegu, ich kierunku, ramienia, ryzyka oderwania, danych mocowania i rzeczywistych warunków styku nie da się potwierdzić przydatności zestawu. Obecny tytuł suwaka sugeruje gotową wartość dopuszczalną.

**Proponowany tekst do publikacji**

> Załóżmy, że efektywne pole objęte podciśnieniem wynosi 30 000 mm², a różnica ciśnień 0,08 MPa. Otrzymujemy 2400 N docisku. Dla przyjętego współczynnika tarcia 0,2 granica poślizgu w uproszczonym modelu wynosi 480 N. Po uwzględnieniu współczynnika bezpieczeństwa 2 otrzymujemy 240 N. Wynik dotyczy przesuwu równolegle do płyty przy podanych założeniach. Do oceny konkretnej operacji potrzebne są również dane o siłach i momentach oraz wymagania producenta mocowania.

Pole efektywne zależy od uszczelnienia i geometrii. Zastąpić automatyczne pole całej części wejściem A_eff, a × b pozostawić jako opcję dla prostokątnego obszaru uszczelnionego. Rozróżnić powierzchnię mokrą i zaolejoną. Współczynniki z przykładów przenoszenia przedmiotów wymagają potwierdzenia dla obróbki. Wskazać, że przewidziane do tego opory mogą przejmować część obciążenia bocznego. Dla płyty magnetycznej rachunki 160 × 50 = 8000 N i 15–30% z 8000 N są arytmetycznie poprawne. Nie łączyć danych MPI i SAV w prognozę dla konkretnego modelu. Zweryfikować osobno obie karty katalogowe przed publikacją. W tabeli rozróżnić szerokość szczęk od maksymalnego rozwarcia imadła.

#### Proponowany przebieg lekcji

1. Wrócić do kostki z 08.01. Zadać pytanie „Kostka przylega do spodu i boku przyrządu. Co jeszcze może się zmienić przy wkładaniu kolejnej sztuki?”.
2. Pokazać trzy kolejne grupy styków A, B i C na istniejącym modelu 3D. Na końcu pokazać docisk i wyjaśnić potrzebę zachowania kontaktu.
3. Porównać dwa rozstawy oporów i omówić wpływ zadzioru.
4. Pokazać błąd nadmiernego ustalenia i odróżnić dodatkową podporę od czwartego sztywnego punktu ustalającego.
5. Krótko powiązać fizyczne ustalenie z G54. Tabelę metod mocowania i kalkulator pozostawić w rozwinięciu na końcu. Nie dodawać dziewiątej lekcji.

#### Sześć stopni swobody

> Swobodna bryła sztywna w przestrzeni ma sześć stopni swobody. Może się przesuwać wzdłuż trzech osi i obracać wokół każdej z nich. Każdy ruch ma dwa zwroty. Trzy podpory pod kostką, dwa opory przy jej boku oraz jeden opór przy czole wyznaczają jej położenie i orientację. Dociski utrzymują kontakt z tymi elementami podczas obróbki.

W materiałach Carr Lane przeciwne zwroty liczone są oddzielnie. Ich schemat 9 + 3 można zachować w przypisie do strzałek. Nie łączyć tego licznika z liczbą niezależnych współrzędnych. Styk jednostronny sam nie zapobiega odsunięciu. Poniższe zestawienie opisuje niezależne ograniczenia przy zachowanym kontakcie, prostopadłych bazach i właściwym rozmieszczeniu punktów.

| Grupa | Położenie styków | Co grupa dodatkowo wyznacza | Pozostaje |
|---|---|---|---|
| A | Trzy niewspółliniowe punkty na spodzie XY | Z, obrót wokół X i Y | X, Y, obrót wokół Z |
| B | Dwa punkty na boku XZ, rozstawione wzdłuż X | Y i obrót wokół Z | X |
| C | Jeden punkt na czole YZ | X | Położenie i orientacja wyznaczone |

W modelu stosować licznik 6 → 3 → 1 → 0 z podpisem „Pozostałe stopnie swobody przy zachowaniu kontaktu”. Ostatni krok „Docisk” ma wyjaśniać utrzymanie styku. Wynik 0 nie potwierdza jeszcze odpowiedniej siły mocowania.

#### Ocena rysunków

Porównano współrzędne w kodzie SVG. Po odjęciu przesunięcia 180 jednostek dolne podpory w rzucie z góry mają współrzędne poziome 52, 142 i 97, identyczne z widokiem z przodu. Trzecia podpora leży w głębi. Rysunki poprawnie odwzorowują trójkąt podparcia. Docisk wzdłuż X jest widoczny w obu rzutach i oznacza tę samą siłę.

- Zastąpić numery etapów 1, 2, 3 symbolami grup A, B, C z liczebnością styków. Obecnie 1 wskazuje grupę trzech podpór, co może sugerować liczbę punktów.
- Dodać osie XZ z przodu i XY z góry. Wyjaśnić kreskowane symbole i podświetlać równocześnie ten sam styk w obu widokach.
- Wykorzystać obecne tryby „Przestalenie” oraz „Oparcia za blisko”. Dodać wyjaśnienie „Nadmiarowe ustalenie” i zaznaczyć, który styk traci kontakt. Wąski rozstaw zwiększa wrażliwość na błąd, lecz sam nie przesądza o kołysaniu.
- W imadle rzeczywiste szczęki i podkładki mają kontakt rozłożony. Układ punktowy stanowi model dydaktyczny.

#### Przykład liczbowy i korekta języka

W widoku z góry oznaczyć opory B1 i B2. Założyć obrót wokół B1, zadzior δ przy B2, rozstaw L oraz odległość x od B1 do przekroju kontrolnego. Dla małych kątów α ≈ δ/L w radianach i Δ ≈ xδ/L. Długość całej kostki jest odpowiednia tylko wtedy, gdy rzeczywiście odpowiada ramieniu x.

| δ | x | L | Δ |
|---|---|---|---|
| 0,05 mm | 80 mm | 12 mm | 0,333 mm |
| 0,05 mm | 80 mm | 60 mm | 0,067 mm |

Pięciokrotny stosunek wynika z wartości przed zaokrągleniem. Na ilustracji pokazać wymiar x oraz ostrzeżenie o wyolbrzymieniu przesunięcia.

- „G54 mierzy się raz” zastąpić przez „G54 wybiera zapisany układ współrzędnych przedmiotu. Przy powtarzalnym ustaleniu kolejnych części można korzystać z tego samego ustawienia po potwierdzeniu jego poprawności zgodnie z planem kontroli”.
- „Odlew albo pręt z walcowni nie da powtarzalnej bazy” zastąpić przez „Na powierzchni surowej nierówności i zmienność kształtu mogą pogorszyć powtarzalność ustalenia”.
- „Cztery podpory” doprecyzować jako cztery stałe podpory o niezależnie narzuconej wysokości. Dodatkowa podpora dopasowana po ustaleniu może ograniczać ugięcie, jeśli nie zmienia położenia części.
- „Docisk nie wygina” zastąpić przez „Docisk skierowany na podparcie ogranicza ryzyko odkształcenia”.

#### Źródła i ograniczenia

- [Lynch i Park, Modern Robotics, rozdział 2.1](https://modernrobotics.northwestern.edu/nu-gm-book-resource/2-1-degrees-of-freedom-of-a-rigid-body/) — niezależne współrzędne bryły.
- [Carr Lane, Locating & Clamping Principles](https://www.carrlane.com/engineering-resources/fixture-design-principles/locating-clamping-principles/ctl) — konwencja dwunastu zwrotów, rozmieszczenie styków i docisk.
- [Schmalz, instrukcja 30.30.01.03560, s. 13–15](https://media.schmalz.com/MAM_Library/Dokumente/Montageanleitung/30/3030/303001/30300103560/2fa006c75f76_MONT_30.30.01.03560_en-EN.pdf#page=13) — ograniczenia mocowania i opory boczne.

Przejrzano MDX i kod rysunku 2D. Do odbioru pozostaje działanie trybów 3D, suwaków i wygląd podstrony na telefonie. Nie zmieniano witryny.

#### Decyzje

1. A — sześć stopni swobody w lekcji, dwanaście zwrotów w przypisie. B — wyłącznie sześć stopni swobody.
2. A — powiązać oba rzuty z istniejącym modelem 3D. B — dodać osie i podpisy tylko na rysunku 2D.
3. A — interaktywny przykład zadzioru i rozstawu. B — dwa statyczne warianty.
4. A — metody alternatywne i obliczenia w rozwinięciu. B — pozostawić w głównym tekście po korekcie.

Łukasz zatwierdził 1A, 2A, 3A, 4A. Wdrożenie pozostaje otwarte.

[Powrót do planu](#decyzje) · [Rejestr zadań](#nowe)

---

<a id="raport-08-03"></a>

## Źródło 08.03

GCat-08-03-Imadlo-maszynowe.md

### GCat · 08.03 · Imadło maszynowe

18 grudnia 2026 · Audyt zatwierdzony · [Strona](https://gcat.pl/technologia/mocowanie/imadlo-maszynowe) · [MDX 990fb913](https://github.com/mtkittles/GCat/blob/main/content/technologia/mocowanie/imadlo-maszynowe.mdx) · [Rysunki ViseParts i ViseIndicate](https://github.com/mtkittles/GCat/blob/main/src/components/technologia/figs-mocowanie.tsx)

#### Najpilniejsza poprawka przed publikacją

Usunąć zdania przesądzające, że 54 N·m wystarcza do obróbki stali, a dla aluminium potrzeba około 81 N·m. Są tu dwa niezależne problemy. Tabela zawiera pominięty punkt pośredni. Ponadto samo porównanie wyniku modelu tarcia z siłą zacisku nie potwierdza bezpieczeństwa operacji.

| Moment w instrukcji 3400V | Moment po przeliczeniu | Siła w instrukcji | Siła po przeliczeniu |
|---|---|---|---|
| 40 lbf·ft | 54,2 N·m | 4650 lbf | 20,7 kN |
| 50 lbf·ft | 67,8 N·m | 6250 lbf | 27,8 kN |
| 60 lbf·ft | 81,3 N·m | 7500 lbf | 33,4 kN |

Źródło tabeli to Kurt 3400V, wydanie z 9 maja 2024, s. 4. W artykule podano 4673 lbf dla 40 lbf·ft. Jeśli autor korzysta z innego wydania, należy wskazać je i uzgodnić cały zestaw danych. Tabela dotyczy śruby zaciskającej przedmiot w tym modelu. Nie podaje momentu dla śrub mocujących korpus do stołu.

##### Tekst do wstawienia pod obliczeniami

> Przyjmijmy, że przesunięciu przedmiotu wzdłuż szczęk przeciwdziała tarcie. W przykładzie uwzględniamy jeden czynny styk. Przy składowej siły równoległej do szczęk 1500 N i współczynniku bezpieczeństwa 2 otrzymujemy 15,8 kN dla μ = 0,19 oraz 25,0 kN dla μ = 0,12. Wyniki pokazują wpływ przyjętego tarcia. Dobór mocowania wymaga także oceny kierunków sił, momentu wywracającego, ryzyka uniesienia i odkształcenia części oraz ograniczeń konkretnego imadła.

Rachunek F = S·F∥/μ jest arytmetycznie poprawny. Zdefiniować F jako wymaganą siłę normalną w przyjętym modelu jednego styku. W rzeczywistym układzie udział obu szczęk zależy od obciążeń i warunków kontaktu. Nie wprowadzać automatycznego dzielenia przez dwa. Współczynniki traktować jako założenia przykładu. Zmiana materiału i środka smarującego jednocześnie nie izoluje wpływu samego chłodziwa. Zmienić podpis suwaka na „Jak tarcie wpływa na obliczoną siłę zacisku?”. Bez automatycznej rekomendacji momentu. Przyciski kontrolne dla 0,19 i 0,12 powinny zwrócić odpowiednio 15 789 N i 25 000 N.

#### Lekcja dla operatora

**Proponowany opis karty**

> Jak ustawić szczękę stałą równolegle do osi X, sprawdzić przyleganie części do podkładek i odczytać z tabeli producenta siłę zacisku?

**Otwarcie**

> Na obu końcach szczęki czujnik wskazuje zero. W połowie przejazdu wskazówka wychyla się o 0,03 mm. Czy można uznać ustawienie za poprawne?

1. Nazwać części imadła. Oddzielić wyposażenie i przedmiot od samego mechanizmu. Wskazać osobno śruby mocujące korpus i śrubę przesuwającą szczękę.
2. Przygotować ustawienie według instrukcji obrabiarki i przyrządu. Uwzględnić czystość stołu, podstawy i powierzchni pomiarowej, przestrzeń dla narzędzia, zakres przejazdu oraz bezpieczne położenie nieruchomego wrzeciona. Procedurę z lewą śrubą jako osią obrotu opisać jako przykład montażu CIMCO.
3. Pokazać ruch względny końcówki wzdłuż roboczej powierzchni płyty szczęki stałej przy zachowaniu kontaktu na stałej wysokości. Obserwować cały przejazd. Korekty ustawienia oddzielić od ruchu osi. Po końcowym zamocowaniu korpusu powtórzyć kontrolę. Rozróżnić korektę położenia korpusu w przykładzie CIMCO od niedopuszczalnego dobijania rękojeści.
4. Porównać zakres wskazań z wymaganiem dla określonej długości. W ćwiczeniu CIMCO podano 0,001 cala, czyli 0,0254 mm na pełnej szerokości szczęki. Nie wprowadzać tej wartości jako ogólnej tolerancji dla każdego zadania.
5. Przy osadzaniu części zaznaczyć styki ze szczęką stałą, podkładkami i oporem. Po zaciśnięciu sprawdzić przyleganie zgodnie z procedurą stanowiska i dostęp narzędzia. Odwołać się do 08.01 i 08.02. Zalecenia dotyczące przekładki i wysokości chwytu przypisać do właściwej instrukcji. Tekst łączy modele HDL6, DL640 i 3400V.
6. Wyjaśnić, że G54 wybiera zapisany układ współrzędnych przedmiotu. W pokazanej orientacji szczęka stała daje odniesienie w Y, podkładki w Z, a opór w X. Powtarzalność osadzenia sprawdzić według planu kontroli. Samo wybranie G54 nie weryfikuje położenia kolejnej sztuki.
7. Tabelę momentu i model tarcia umieścić w rozwinięciu. Obliczenia w 08.02 dotyczą płyty podciśnieniowej, tutaj źródłem docisku jest mechanizm imadła.

#### Rysunki i ćwiczenie

**Przekrój.** Na rysunku wymiar h biegnie od y = 60 do y = 78, czyli do krawędzi płyty szczękowej. Najwyższa powierzchnia korpusu szczęki jest na y = 66. Należy podpisać h jako wystawanie ponad płytę szczękową. Rysunek nie potwierdza prześwitu dla freza i oprawki. Przenieść strzałkę Fsp z przestrzeni ponad szczęką na wysokość kontaktu z przedmiotem, zaznaczyć zwrot reakcji szczęki stałej. Zamiast jednej szerokiej podkładki pokazać dwie rozdzielone podkładki w typowym ustawieniu lub wyraźnie podpisać uproszczenie.

**Widok z góry.** Zostawić pozycję początkową i końcową czujnika. Dodać trzeci odczyt, jednostkę mm, długość przejazdu i opis „ruch końcówki względem szczęki”. Rozróżnić strzałkę ruchu względnego od kierunku fizycznego ruchu stołu. Przy końcach nie wymagać idealnego zera.

**Proponowany widget.** Przesuwany czujnik, wykres i odczyty z całej drogi 100 mm. Trzy zestawy symulowane przy dopuszczonym w zadaniu rozstępie 0,020 mm. Wartości w tabeli są próbkami przebiegu, którego ekstrema w tych przykładach przypadają w podanych punktach.

| Przypadek | 0 mm | 50 mm | 100 mm | Maks. − min. | Interpretacja |
|---|---:|---:|---:|---:|---|
| A | 0,000 | +0,020 | +0,040 | 0,040 | Sprawdzić orientację imadła i powtórzyć pomiar |
| B | 0,000 | +0,030 | 0,000 | 0,030 | Sprawdzić powierzchnię, kontakt końcówki i powtarzalność odczytu |
| C | −0,005 | +0,005 | 0,000 | 0,010 | Spełnia warunek ćwiczenia |

Różnica końcowa wskazuje trend, a rozstęp opisuje całkowitą zmianę wskazań. Sam przebieg B nie rozstrzyga o przyczynie. Nie utożsamiać rozstępu z czystym błędem kątowym.

#### Język

- „Kręci się ją rękojeścią na sześciokącie” → „Obracając rękojeść, przesuwasz szczękę ruchomą”.
- „Mocować przedmiot naprzeciw siebie” → „Umieść przedmiot pośrodku szerokości szczęk”, z zastrzeżeniem typu imadła.
- „Imadło nie sprawdzone po dokręceniu” → „Brak ponownej kontroli po dokręceniu”.
- „Przejedź stołem w X” → „Wykonaj przejazd pomiarowy wzdłuż osi X”.

#### Źródła i zakres

- [Kurt 3400V, s. 4](https://www.kurtworkholding.com/wp-content/uploads/2024/05/Kurt-3400V_Manual_2024-05-09.pdf#page=4) — tabela momentu i siły.
- [CIMCO CNC Handbook, Install Vise](https://docs.cimco.com/en/docs/cnc-handbook/1/appendices/cnc-milling-work-holding-examples/project-1-install-vise/) — etapy montażu i końcowa kontrola na pełnej szerokości szczęki.
- [Carr Lane, Machining Operations & Fixture Layout](https://www.carrlane.com/engineering-resources/technical-information/power-workholding/design-information/machining-operations-fixture-layout) — przenoszenie obciążeń przez opory.

Sprawdzono tekst MDX, kod obu rysunków SVG i rachunki. Wygląd na telefonie, działanie suwaków i przypisanie pozostałych danych do konkretnych wydań instrukcji wymagają sprawdzenia. Bez wdrożenia.

#### Decyzje

1. A — rozpocząć od zagadki z czujnikiem. B — rozpocząć od budowy.
2. A — interaktywny przejazd i trzy przebiegi. B — statyczny rysunek i tabela.
3. A — dodać widok poprawnego przylegania i uniesienia części. B — poprawić tylko istniejący przekrój.
4. A — obliczenia i tabela w rozwinięciu. B — w tekście głównym. W obu wariantach usunąć zalecenie 81 N·m.

Łukasz zatwierdził 1A, 2A, 3A, 4A. Wdrożenie pozostaje otwarte.

[Powrót do planu](#decyzje) · [Rejestr zadań](#nowe)

---

<a id="raport-08-04"></a>

## Źródło 08.04

GCat-08-04-Uchwyty-tokarskie-i-podparcie-klem.md

### GCat · 08.04 · Uchwyty tokarskie i podparcie kłem

18 grudnia 2026 · Zatwierdzono · [Strona](https://gcat.pl/technologia/mocowanie/uchwyty-tokarskie-i-kiel) · [Tekst MDX 701dd632](https://github.com/mtkittles/GCat/blob/main/content/technologia/mocowanie/uchwyty-tokarskie-i-kiel.mdx) · [Schemat ChuckTailstock](https://github.com/mtkittles/GCat/blob/main/src/components/technologia/figs-mocowanie.tsx)

#### Decyzja redakcyjna

Zachować jedną lekcję w planie ośmiu tematów. Na początku pokazać wybór uchwytu i podparcia. Szczegółowe obliczenia SCHUNK przenieść do rozwinięcia. Rozdzielić trzy pytania operatora. Co centruje i zaciska wałek? Co określa jego położenie osiowe? Co ogranicza ugięcie? Odwołać się do schematu z 08.01 i przejść od razu do drugiego zamocowania.

**Opis karty**

> Porównaj uchwyt szczękowy z tulejkowym. Sprawdź, jak obroty wpływają na siłę zacisku i kiedy warto rozważyć podparcie wałka kłem.

**Otwarcie**

> Po obróbce pierwszego końca wałka odwracasz go i zaciskasz na gotowym czopie. Czujnik wskazuje bicie. Co sprawdzisz, zanim rozpoczniesz toczenie drugiego końca?

#### Kolejność nauki

1. Mocowanie za powierzchnię zewnętrzną i rozprężne w otworze. Pokazać obie sytuacje w widoku od czoła.
2. Uchwyt trzyszczękowy samocentrujący i uchwyt tulejkowy. Dodać krótki odnośnik do uchwytu czteroszczękowego z niezależnym przesuwem szczęk. Rozróżnić liczbę szczęk od sposobu ich sterowania.
3. Szczęki bazowe i nakładane, twarde oraz miękkie. Zilustrować styk na powierzchni gotowego czopa. Objaśnić funkcję pierścienia do wytaczania szczęk oraz wpływ obciążenia podczas przygotowania. Położenie robocze i dopuszczalny skok wynikają z instrukcji konkretnego uchwytu.
4. Ponowne zamocowanie i kontrola bicia. Zdefiniować powierzchnię kontrolną, przekrój, wysięg i punkt odniesienia. Rozróżnić pojedynczy odczyt bicia, powtarzalność serii zamocowań oraz wymaganie współosiowości z dokumentacji.
5. Wałek wysunięty z uchwytu, podparty kłem oraz podparty podtrzymką. W krótkim rozwinięciu odróżnić toczenie między kłami z osobnym przenoszeniem momentu. Nie przedstawiać kła konika jako zamiennika uchwytu.
6. Zależność siły od prędkości, przykład SCHUNK, ograniczenie obrotów i odnośniki do kodów. Nie powielać wprowadzenia do drgań z 07 L09.

#### Korekty techniczne

| Obecny przekaz | Proponowana zmiana |
|---|---|
| „Siła zacisku maleje z obrotami” | W modelu SCHUNK przy chwycie zewnętrznym siła odśrodkowa szczęk zmniejsza skuteczną siłę zacisku, a przy rozprężaniu w otworze ją zwiększa. W obu przypadkach obowiązują ograniczenia zestawu. |
| „Przy nich całą obróbkę robi się w jednym zamocowaniu” | Przy szczękach twardych także można ponownie zamocować przedmiot. Jeśli dwa czopy mają wspólne wymaganie geometryczne, warto rozważyć obróbkę w jednym zamocowaniu i zaplanować kontrolę po przełożeniu. |
| „Duża dokładność” szczęk miękkich | Wytoczenie pod konkretną średnicę ułatwia uzyskanie odpowiedniego styku. Wynik należy sprawdzić. |
| TIR jako wartość powtarzalności | Podać oryginalną miarę, warunki badania i źródło produktu. Bez tych informacji usunąć ranking dokładności. Przeliczenia 0,0006–0,0012 cala = 15,24–30,48 µm i 0,0005 cala = 12,7 µm są poprawne. |
| Tuleja zawsze dłuższa, do 76 mm i niewrażliwa na obroty | Porównać zakres zacisku danej tulei, przelot uchwytu, zabudowę w osi Z i dane prędkości konkretnego systemu. 76 mm nie jest granicą technologiczną dla wszystkich tulei. |
| Podpierać zawsze po przekroczeniu L/D = 2,5–5 | Usunąć zbiorczy próg. Podawać oddzielnie założenia źródeł. Smukłość jest przesłanką do oceny sztywności, a ugięcie występuje także przy mniejszym wysięgu. Znaczenie mają przekrój, materiał, obciążenie i wymagana dokładność. |
| „Zacisk sprawdzony ręką” | Usunąć. Przywołać pomiar siły właściwym przyrządem i instrukcję producenta. |
| „Ręczny konik i program” | Zachować ostrzeżenie dla M21 w opisanej konfiguracji Haas. Ruch programowy może chwilowo odebrać podparcie. Nie przypisywać tych kodów wszystkim tokarkom. |

#### Kontrola obliczeń i suwaka

W przykładzie przyjęto sumę momentów odśrodkowych szczęk 2,668 kg·m i n = 1200 obr/min. Jednostka kg·m opisuje sumę iloczynów mas i promieni środków masy, a nie moment siły w N·m.

| Dane | Siła odśrodkowa wszystkich szczęk |
|---|---:|
| 2,668 kg·m, pełne π | 42 131 N |
| 2,668 kg·m, wpisane w artykule 3,14 | 42 089 N |
| Wartość początkowa suwaka 2,7 kg·m, pełne π | 42 637 N |

W zapisie zastąpić 3,14 symbolem π. Umożliwić wpisanie 2,668 i dodać przycisk „Wczytaj przykład SCHUNK”. Obecny krok 0,1 nie pozwala na taki wybór. W samej instrukcji pośrednio widnieje 2,667, a w podstawieniu 2,668. Dla zgodności z opublikowanym wynikiem podać jawnie wartość używaną w podstawieniu. Dla Fsp = 4500 N i Ssp = 1,5 otrzymujemy po zaokrągleniu 69 947 N wymaganej siły początkowej. To wynik zadania producenta. Nie przeliczać go na nastawę ciśnienia hydraulicznego.

Rozdzielić wykres skutecznej siły zacisku przy ustalonej sile początkowej od obliczania wymaganej siły początkowej. Znaki są przeciwne, ponieważ inna jest niewiadoma. Na wykresie skutecznej siły dla przyjętego modelu zewnętrznego odjąć siłę odśrodkową, a dla wewnętrznego ją dodać. Wzór na wymaganą siłę początkową z artykułu ma poprawną kolejność znaków. Obok symbolu Fc dodać „siła odśrodkowa szczęk”, aby odróżnić go od głównej siły skrawania z działu 07.

**Bezpieczeństwo.** Zakres suwaka nie jest zakresem dopuszczalnej pracy. Nie pokazywać ujemnej wartości jako fizycznego zacisku. Po wyczerpaniu siły zatrzymać krzywą i wyświetlić ostrzeżenie. Nie oznaczać pozostałych punktów jako bezpiecznych. Przytoczone 67% opisać jako ograniczenie wskazane przez SCHUNK w instrukcji ROTA G. Nie wyprowadzać z niego samodzielnie limitu obrotów. Przy G96 zachować odnośnik do ograniczenia prędkości właściwego dla sterowania. Do weryfikacji każdorazowo pozostaje cała konfiguracja uchwytu, szczęk, przedmiotu, wrzeciona i ewentualnego podparcia.

#### Rysunek i ćwiczenia

W kodzie SVG wałek kończy się przy x = 292. Wierzchołek trójkąta nakiełka i czubek kła mają x = 300. Nakiełek narysowano na zewnątrz prostej powierzchni czołowej. Zmiana samego położenia symbolu nie wystarczy.

- Zmienić kontur kreskowanego wałka i wykonać w nim rzeczywiste wcięcie po stronie x < 292. Pokazać przyleganie stożków na powierzchniach bocznych i luz przy wierzchołku. Dodać powiększenie przekroju.
- Zachować wymiar L od czoła szczęk do końca wałka. Dla przykładu ze stałą średnicą wyjaśnić D. Po podparciu nie nazywać L długością swobodnego wspornika.
- Dodać widok od czoła z trzema szczękami co 120°. Zaznaczyć, czy strzałka dotyczy jednej szczęki, czy suma sił występuje wyłącznie w opisie. Na bocznym schemacie uproszczonym nie sugerować przekroju przez dwie przeciwległe szczęki uchwytu trzyszczękowego.

**Ćwiczenie pomiarowe.** Dla tego samego przekroju czopa użytkownik odczytuje −0,008 mm i +0,012 mm jako skrajne wskazania w pełnym obrocie. Rozstęp wskazań wynosi 0,020 mm = 20 µm. Pytanie „Czy jeden taki pomiar wystarcza do oceny powtarzalności uchwytu?”. Odpowiedź wymaga odróżnienia wyniku pojedynczej próby od serii ponownych zamocowań i porównania w tych samych warunkach. Nie wnioskować o współosiowości całego wałka z jednego przekroju.

#### Podstawa i ograniczenia

- [SCHUNK ROTA G, 0889009, dział 3.3](https://d16vz4puxlsxm1.cloudfront.net/asset/076200133045-Prod/document_dpfuhbpt1l7cn75srpfdkjq101/ROTA%20G%20Operating%20Manual.pdf#page=22) — kierunki sił, przykład i ograniczenia.
- [Haas, Lathe Operator’s Manual NGC 2025, sekcja 8.1.11](https://www.haascnc.com/content/dam/haascnc/en/service/manual/operator/english---lathe-ngc---operator%27s-manual---2025.pdf#page=471) — M21 i M22.
- [Haas, TG0092](https://www.haascnc.com/pl/service/troubleshooting-and-how-to/troubleshooting/lathe-chatter---troubleshooting.html) — podparcie a drgania.

Sprawdzono MDX, kod SVG i przeliczenia. Nie wykonano testu suwaka w przeglądarce ani kontroli na telefonie. Nie potwierdzono oryginalnej metody pomiarowej ATS, pełnych tekstów norm ani zgodności każdego wariantu obrabiarki. Witryna pozostaje bez zmian.

#### Decyzje

1. A — zacząć od ponownego zamocowania i pomiaru bicia. B — zacząć od rodzajów uchwytów.
2. A — powiększenie styku kła i widok czołowy z trzema szczękami. B — poprawić tylko przekrój.
3. A — przełączany wykres chwytu zewnętrznego i wewnętrznego. B — poprawić tylko obecny suwak.
4. A — porównać uchwyt bez podparcia, z kłem i z podtrzymką, a toczenie między kłami pokazać w rozwinięciu. B — ograniczyć porównanie do wałka z kłem i bez kła.

Łukasz zatwierdził 1A, 2A, 3A, 4A. Wdrożenie pozostaje otwarte.

[Powrót do planu](#decyzje) · [Rejestr zadań](#nowe)

---

<a id="raport-08-05"></a>

## Źródło 08.05

GCat-08-05-Zlacza-wrzeciona.md

### GCat · 08.05 · Połączenie oprawki z wrzecionem

18 grudnia 2026 · Zatwierdzono · [Artykuł](https://gcat.pl/technologia/mocowanie/zlacza-wrzeciona) · [MDX db880e89](https://github.com/mtkittles/GCat/blob/main/content/technologia/mocowanie/zlacza-wrzeciona.mdx) · [Schemat SpindleInterfaces](https://github.com/mtkittles/GCat/blob/main/src/components/technologia/figs-mocowanie.tsx)

#### Cel i proponowany początek

**Opis karty**

> Porównaj złącza SK, BT, HSK i Coromant Capto. Zobacz, które powierzchnie stykają się po zaciśnięciu oprawki i co sprawdzić przed jej doborem do wrzeciona.

**Pierwsze pytanie**

> Na stole leżą dwie oprawki oznaczone SK40 i BT40. Obie mają stożek 7:24. Czy na tej podstawie możesz zamienić jedną na drugą?

> Sama zbieżność i oznaczenie wielkości nie przesądzają o zgodności. Sprawdź w dokumentacji obrabiarki typ i wielkość złącza, wykonanie kołnierza, współpracę z chwytakiem zmieniacza i zabierakami oraz wymagany trzpień zaciągowy. Warianty dopuszczone przez producenta oceniaj jako komplet.

Wstęp zilustrować zespołem wrzeciono → oprawka → frez. Wyróżnić styk wrzeciona z oprawką. Drugą stronę oprawki podlinkować do 08.06, tam umieścić dobór ER, Weldon, oprawki hydraulicznej i termokurczliwej. Pomiar bicia pozostaje w 08.08.

#### Korekty techniczne

| Zagadnienie | Zalecenie |
|---|---|
| Rodziny złączy | „W tej lekcji porównamy trzy rodziny złączy”. SK i BT to warianty 7:24. Nie sugerować, że każda frezarka ma jedno z trzech opisanych rozwiązań. |
| Mechanizm zacisku | Dla typowego SK/BT z automatyczną wymianą wyjaśnić, że mechanizm zaciskowy wrzeciona chwyta trzpień zaciągowy i wciąga oprawkę do gniazda. Oddzielić centrowanie, zacisk osiowy i przenoszenie momentu. |
| BIG-PLUS | Pokazać wspólnie oprawkę i wrzeciono. Jednoczesny styk stożka i czoła wymaga odpowiedniej pary. Dopuszczone przez producenta użycie elementu standardowego nie oznacza uzyskania podwójnego styku. |
| HSK | W tabeli rozdzielić „mechanizm zacisku” od „przenoszenia momentu”. Samo określenie „cięgno” przy E i „cięgno, segmenty” przy A wprowadza pozorną różnicę. Pokazać zacisk od wewnątrz. Szczegóły zależą od wykonania. Nie utożsamiać E i EB. |
| Capto | Nazwa handlowa Coromant Capto i znormalizowane złącze wielokątne mają różne role w opisie. Na rysunku pokazać zaokrąglony profil trójpłatowy, styk czołowy i kształtowe przenoszenie momentu. Zastosowania modułowe pozostawić jako rozwinięcie. |
| G43 i H | Po zmianie zespołu sprawdzić długość i odpowiedni wpis w tabeli narzędzi. W omawianym sposobie programowania G43 włącza kompensację długości, a adres H wybiera jej rejestr. Wskazać sterowanie. Nie używać zwrotu „zmierzyć korektor H”. |

#### Rysunek · poprawki do kodu SVG

Zachować wspólny przekrój osiowy, przekrój poprzeczny i pomarańczowe pola styku. Obecny podpis informuje o poglądowych proporcjach. Poniższe uwagi odnoszą się do tego, co ma wyjaśniać schemat.

1. W SK/BT czoło wrzeciona ma y = 70, kołnierz y = 75. Krawędź gniazda biegnie od promienia 13 przy y = 16 do 21 przy y = 70, a krawędź oprawki osiąga 21 dopiero przy y = 75. Na wysokości czoła różnica wynosi ok. 0,68 jednostki SVG na stronę. Pomarańczowa linia biegnie do kołnierza przez szczelinę. Zbudować profil gniazda i chwytu na wspólnych punktach styku. Wystającą część chwytu narysować osobno, bez wyróżnienia styku.
2. Trzpień w SK/BT sięga y = −4. Zapewnić margines u góry i sprawdzić kadrowanie miniatury. Widać ryzyko ucięcia, a nie potwierdzony błąd na każdym ekranie.
3. Dla HSK oraz Capto kod przyjmuje te same promienie 21 i 17 oraz długość 32. Oba zarysy mają więc tę samą zmianę szerokości 8/32. Zastosować osobne profile. Dla stożka kołowego można obliczać zmianę promienia jako L·C/2. Profil wielokątny Capto oprzeć na przekroju producenta z określoną orientacją. Powiększenie różnic oznaczyć.
4. Generowany profil poprzeczny Capto ma lokalne wklęśnięcia między płatami. Zastąpić go obrysem o wypukłych bokach. W przekroju HSK pokazać pustą przestrzeń innym wypełnieniem niż materiał.
5. Dodać przełącznik „Standardowe 7:24 / BIG-PLUS”. W tej samej skali pokazać szczelinę albo kontakt kołnierza. Zastosować również podpisy tekstowe.

#### Przebieg lekcji i ćwiczenie

1. Zagadka SK40 i BT40. W dwóch detalach kołnierza wskazać różnice i wymagania dokumentacji.
2. Jak odczytać zbieżność? Dla stożka kołowego C = (D − d)/L. Przy umownej długości 24 mm zbieżność 7:24 oznacza zmianę średnicy o 7 mm. Nie jest to kąt 7° ani zmiana promienia o 7 mm.
3. Porównanie standardowego 7:24 z BIG-PLUS, następnie HSK i Capto. W każdym przypadku trzy przyciski „Centrowanie”, „Zacisk” i „Przenoszenie momentu”. Na telefonie jeden duży przekrój zamiast trzech małych obok siebie.
4. Pytanie „Po czym poznasz podwójny styk?”. Odpowiedź wymaga wskazania obu powierzchni i zgodnego wykonania pary. Nie proponować samodzielnych prób zamiany oprawek w obrabiarce.
5. Podsumowanie w tabeli i odnośnik do 08.06. Historię, odmiany HSK oraz wyniki badań umieścić w rozwinięciu.

#### Liczby i normy

Sandvik w broszurze „Coupling comparison” przytacza badanie WZL z 2009 r. W porównaniu C6 z HSK-A 63 stosunek wartości momentu w badaniu odporności na skręcanie wyniósł 2,29, a stosunek sztywności złącza przy zginaniu 1,65. Pozostawić dokładne oznaczenia, źródło i warunki odniesienia. Nie przeliczać ich na dopuszczalne momenty pracy ani wynik dla całej obrabiarki. Stwierdzenia o dwukrotnym zacisku i pięciokrotnej sztywności HSK względem 7:24 usunąć z głównego tekstu do czasu podania konkretnych porównywanych wykonań i warunków.

ISO 12164-1:2023 wymienia typy A, AB, C, CB i EB. Dla HSK-E pozostawić oddzielne odwołanie do DIN 69893-5:2024-05 i dodać je do metadanych. ISO 26623-1:2020 dotyczy wymiarów i oznaczeń chwytów. Informacje o gniazdach i mechanizmach uzasadniać osobno. Sprawdzono publiczne opisy norm, bez oceny zgodności wymiarowej według ich pełnej treści.

#### Źródła i odbiór

- [BIG DAISHOWA, BIG-PLUS Dual Contact](https://catalog.bigdaishowa.com/view/987237610) — współpraca wrzeciona i oprawki.
- [Sandvik Coromant, Coupling comparison](https://cdn2.sandvik.coromant.com/files/a53b485b-be0f-019d-8100-3f0d1619b9fa/41a1ea28-68bd-444e-a71d-7442975ae940/c-2940-133.pdf) — typy i porównanie WZL.
- [Meusburger, Tool holders](https://www.meusburger.com/en-gb/tool-holders-overview-of-the-most-important-connections) — rodziny chwytów.
- [ISO 12164-1:2023](https://www.iso.org/standard/77916.html) · [DIN 69893-5](https://www.dinmedia.de/en/standard/din-69893-5/378149482) · [ISO 26623-1:2020](https://www.iso.org/standard/72968.html).

Przejrzano MDX i kod SpindleInterfaces. Do odbioru pozostają faktyczne kadrowanie artykułu na telefonie, czytelność małych podpisów, obsługa proponowanego porównania i kontrola danych wymiarowych z rysunkami producenta. Bez zmian w serwisie.

#### Decyzje

1. A — zacząć od pytania o SK40 i BT40. B — zacząć od przeglądu rodzin.
2. A — przełączany schemat styku i funkcji złącza. B — poprawiona ilustracja statyczna.
3. A — dodać ćwiczenie o zbieżności i przekroje kołnierzy. B — ograniczyć się do tabeli.
4. A — wyniki badań i historia w rozwinięciu. B — w głównym tekście z opisem ograniczeń.

Łukasz zatwierdził 1A, 2A, 3A, 4A. Wdrożenie pozostaje otwarte.

[Powrót do planu](#decyzje) · [Rejestr zadań](#nowe)

---

<a id="raport-08-06"></a>

## Źródło 08.06

GCat-08-06-Oprawki-narzedziowe.md

### GCat · 08.06 · Oprawki do narzędzi z chwytem walcowym

18 grudnia 2026 · Audyt zatwierdzony · [Artykuł](https://gcat.pl/technologia/mocowanie/oprawki-narzedziowe) · [MDX 86436e15](https://github.com/mtkittles/GCat/blob/main/content/technologia/mocowanie/oprawki-narzedziowe.mdx) · [Rysunek ChuckTypes](https://github.com/mtkittles/GCat/blob/main/src/components/technologia/figs-mocowanie.tsx)

#### Wniosek

Zachować jedną lekcję i wybór według operacji. Artykuł i tabela obejmują pięć rozwiązań, a opis i przekrój cztery. Dodać oprawkę mechaniczną do ciężkiego frezowania (Power Milling Chuck) do grafiki i opisu. Najpierw pokazać ograniczenia chwytu, następnie wymagania zabiegu, na końcu dane modeli. Nie powtarzać materiału o złączach wrzeciona z 08.05 ani pełnej procedury pomiaru bicia z 08.08.

**Opis karty**

> Jak zamocować frez lub wiertło z chwytem walcowym? Porównaj pięć sposobów zacisku i sprawdź, jak średnica chwytu, dostęp do powierzchni oraz wymagane bicie wpływają na wybór oprawki.

**Otwarcie**

> Masz dwa frezy o średnicy części skrawającej 10 mm. Jeden ma gładki chwyt Ø10 mm, drugi chwyt Ø12 mm ze spłaszczeniem Weldon. Którą średnicę sprawdzisz przed doborem tulejki?

Odpowiedź powinna rozdzielić średnicę części skrawającej i chwytu. W drugim przypadku trzeba dodatkowo sprawdzić, czy konkretna oprawka dopuszcza chwyt ze spłaszczeniem. Sam wymiar nie przesądza o zgodności.

#### Poprawki do treści i tabeli

| Temat | Zalecenie |
|---|---|
| ER | Zachować przykład Ø12,2 mm i zakres 11–12 mm. Pokazać odczyt oznaczenia rzeczywistej tulejki. Nie wyprowadzać zakresu z samej nazwy rodziny. Dla standardowych ER REGO-FIX zilustrować najpierw osadzenie tulejki w mimośrodowym pierścieniu nakrętki. Producent zaleca w miarę możliwości pełną długość chwytu w tulejce, minimum 2/3 jej długości. Nie przenosić tej zasady na pozostałe systemy. |
| Weldon | Usunąć kategoryczne „oprawka niewyważona”. Śruba boczna wprowadza asymetrię, ale HAIMER oferuje wyważane wykonania Weldon. Podana przy klasie wyważenia prędkość odniesienia nie jest automatycznie dopuszczalną prędkością zespołu. Bicie i niewyważenie to różne wielkości. |
| Hydrauliczna | W diagramie pokazać odkształcenie cienkiej ścianki i strefę docisku. Zamiast uniwersalnej kontroli ciśnienia oleju wskazać kontrolę zdolności mocowania zgodną z instrukcją modelu. SCHUNK oferuje sprawdzian TENDO. Nie sugerować ingerencji operatora w układ hydrauliczny. |
| Termokurczliwa | Zachować h6 dla opisanych wykonań z dokumentacji. Wymagania średnicy, materiału chwytu oraz cyklu nagrzewania przypisać do produktu. Otwór powiększa się przy nagrzaniu, a po ostygnięciu powstaje połączenie wciskowe. |
| Mechaniczna do ciężkiego frezowania | Użyć nazwy Power Milling Chuck. Pokazać nakrętkę, elementy igiełkowe i zewnętrzną powierzchnię stożkową korpusu. Zastąpić ogólną ocenę „większe bicie niż w tulejkowej” danymi konkretnego wykonania. Seco podaje do 5 µm przy 3 × D. |
| G43 i H | Po ponownym zamocowaniu sprawdzić długość zespołu i właściwy wpis w tabeli narzędzi, zgodnie ze sterowaniem. Podlinkować wcześniejsze wyjaśnienie z 08.05. |

#### Jak porównywać bicie

Rozdzielić tabelę zastosowań od danych katalogowych. Nagłówki drugiej tabeli powinny obejmować producenta, model i wykonanie, wielkość mierzoną, odległość od czoła, znaczenie D w danej karcie, długość oprawki, warunki badania i źródło. Rozdzielić bicie tulejki, trzpienia kontrolnego oraz ostrzy gotowego zespołu. Zostawić brak danych, gdy producent nie podaje warunków.

- Dla CoroChuck 930 instrukcja rozróżnia warianty i długości LF, w tym 7 i 10 µm. Przy odległości 2,5 × DC pojawia się limit 50 mm. Wartość poniżej 4 µm wymaga wskazania konkretnego wykonania i warunków. Nie stosować jej jako właściwości całej rodziny.
- Przy przykładzie termokurczliwym 3 µm przy 3 × D zachować odnośnik do modelu albo usunąć liczbę do czasu weryfikacji. Nie wyliczać wartości w innym przekroju przez proporcję.
- „Bicie ponad normę” zmienić na „Kiedy sprawdzić bicie zespołu?”. Zalecenie producenta dla określonej operacji nie stanowi uniwersalnej tolerancji odbioru. 0,02 mm to 20 µm.
- Usunąć sortowanie tekstowej kolumny bicia. Oddzielić przenoszenie momentu od zabezpieczenia przed osiowym wysunięciem narzędzia.

**Ćwiczenie.** Przyjmijmy, że obie karty definiują D jako średnicę tego samego trzpienia kontrolnego Ø12 mm. Pomiar przy 2,5 × D wypada 30 mm od czoła, a przy 3 × D wypada 36 mm od czoła. Użytkownik przesuwa czujnik pomiędzy tymi przekrojami. Pytanie „Czy same liczby wystarczą do porównania oprawek?”. Prawidłowa odpowiedź wymaga sprawdzenia wspólnej metody, przekroju i badanego zespołu. Nie symulować wskazania w µm bez modelu błędu.

#### Rysunki

1. ER. W kodzie przy x = 84 promień gniazda w jednostkach SVG wynosi 23, a promień tulejki około 20,94. Skośne krawędzie stykają się tylko na początku. W widoku po zaciśnięciu oprzeć obie powierzchnie na wspólnej geometrii. Pokazać kontakt nakrętki z tulejką oraz dodatkowy widok nacięć.
2. Weldon. Śruba trafia w środek spłaszczenia. Zachować przekrój i dodać widok od czoła z reakcją na przeciwległej ściance gniazda.
3. Hydrauliczna. Wyjaśnić, że dwa pola w przekroju symbolizują strefę hydrauliczną. Wyróżnić także ściankę przenoszącą nacisk na chwyt.
4. Termokurczliwa. Zamiast samej linii kontaktu pokazać dwa stany „Po nagrzaniu” i „Po ostygnięciu”. Zaznaczyć powiększenie luzu na ilustracji.
5. Mechaniczna. Dorysować osobny przekrój. Zmienić legendę „element zaciskający” na podpis zależny od schematu, ponieważ komora olejowa i powierzchnia styku pełnią różne funkcje.

Na telefonie pokazywać jeden duży schemat z wyborem typu. Na komputerze umożliwić porównanie dwóch. W katalogu zachować uzgodnioną uproszczoną miniaturę. Poprzedni przegląd katalogu wykazał ucięcie dolnego rzędu.

#### Propozycja interaktywnego doboru

Użytkownik wskazuje operację, średnicę i wykonanie chwytu, wymagania dotyczące bicia, dostęp do obrabianej powierzchni i dostępność nagrzewnicy. Wynik pokazuje najwyżej dwa warianty z uzasadnieniem oraz warunki do weryfikacji. Gdy brakuje kluczowych danych, wyświetlić pytanie o brakujący wymiar lub kartę oprawki. Bez automatycznego zatwierdzania obrotów, momentu dokręcania lub zgodności zespołu.

Przypadki testowe obejmują wiercenie w małej serii z częstą zmianą średnic, zgrubne frezowanie narzędziem ze spłaszczeniem oraz wykańczanie głębokiej kieszeni z ograniczonym dostępem. Dla trzeciego przypadku sprawdzić obrys całej oprawki. Wysięg i ugięcie rozwinąć w 08.08.

#### Podstawa i ograniczenia

- [REGO-FIX, standardowe tulejki ER](https://us.rego-fix.com/en/products/collets/standard?system=ER) — montaż, zakres i długość osadzenia.
- [HAIMER, Tool Holders, s. 165 PDF](https://www.haimer.com/shop/catalog/downloads/files/Tool-holders/Tool-holders_US.pdf#page=165) — wyważana oprawka Weldon.
- [Sandvik Coromant, CoroChuck 930](https://cdn2.sandvik.coromant.com/files/a53b485b-be0f-019d-8100-3f0d1619b9fa/c23c14bb-94e1-4792-81db-841964ee151c/corochuck-930-92927.pdf#page=1) — bicie, długości i rodzaje chwytów.
- [SCHUNK, TENDO](https://schunk.com/us/en/tool-clamping-technology/accessories/spare-parts/tendo-clamping-force-test-piece/c/PGR_5026) — kontrola mocowania.
- [HAIMER, PSC](https://haimer.com/shop/catalog/downloads/files/PSC-Aufnahmen/PSC-Aufnahmen_US.pdf#page=17) — przykład h6.
- [Seco, Power Milling Chucks](https://www.secotools.com/article/power_milling_chucks?language=sk) — mechanizm i parametry.

Sprawdzono tekst MDX, geometrię SVG i wybrane dane producentów. Do sprawdzenia pozostają widok artykułu na telefonie, pełne normy i dokładne warunki pozostałych danych liczbowych. Na stronie niczego nie zmieniono.

#### Decyzje

1. A — pięć typów z osobnymi rysunkami. B — cztery przekroje i mechaniczna w rozszerzeniu.
2. A — oddzielna tabela zastosowań i oddzielne dane pomiarowe. B — jedna tabela bez liczb.
3. A — interaktywny dobór do trzech operacji. B — trzy opisane przykłady.
4. A — ćwiczenie z punktami pomiaru bicia. B — odnośnik do 08.08.

Łukasz zatwierdził 1A, 2A, 3A, 4A. Wdrożenie pozostaje otwarte.

[Powrót do planu](#decyzje) · [Rejestr zadań](#nowe)

---

<a id="raport-08-07"></a>

## Źródło 08.07

GCat-08-07-Mocowanie-noza-i-wytaczaka.md

### GCat · 08.07 · Mocowanie noża tokarskiego i wytaczaka

18 grudnia 2026 · Zatwierdzony projekt nowej podstrony · [Katalog](https://gcat.pl/technologia/mocowanie) · Toczenie · Poziom podstawowy z rozwinięciem

#### Opis karty

> Sprawdź, jak osadzić nóż w głowicy rewolwerowej, ocenić położenie ostrza względem osi wrzeciona i odróżnić wysięg wytaczaka od długości jego zamocowania.

#### Otwarcie do publikacji

> Po planowaniu na środku czoła wałka pozostał niewielki występ. Program przewidywał dojście do osi. Co sprawdzisz przed zmianą korekcji narzędzia?

W typowym planowaniu pełnego wałka jednym z możliwych powodów jest położenie czynnej krawędzi powyżej albo poniżej osi wrzeciona. Najpierw porównaj rzeczywiste osadzenie i orientację narzędzia z kartą ustawczą. Sprawdź stan naroża, wywołany numer narzędzia i korekcji oraz zaprogramowany koniec przejścia. Sam wygląd występu nie rozstrzyga o przyczynie.

#### 1. Od głowicy do ostrza

Dwa warianty jednego schematu. Nóż zewnętrzny ma trzonek prostokątny osadzony w gnieździe bloku narzędziowego. Wytaczak ma trzonek walcowy zamocowany w odpowiednim gnieździe, w tym przykładzie za pośrednictwem tulei rozciętej. Podpisać osobno głowicę rewolwerową, blok, trzonek, gniazdo płytki, płytkę i czynną krawędź. Nie nazywać kilku różnych elementów samym słowem „oprawka”.

W rozwinięciu pokazać po jednym przykładzie systemów VDI i BMT. Wyjaśnić, że określają sposób połączenia bloku z głowicą. Przekrój trzonka noża i średnica gniazda wytaczaka opisują inne połączenie. Szczegóły montażu zależą od wykonania głowicy i bloku.

#### 2. Nóż zewnętrzny

Na przykładzie noża do planowania pokazać czyste powierzchnie ustalające, właściwe przyleganie trzonka, kierunek pracy narzędzia i wolną przestrzeń obok szczęk. Rozróżnić śrubę mocującą płytkę od śrub mocujących trzonek. Nie podawać wspólnego momentu dokręcania dla różnych systemów.

W widoku od czoła oznaczyć oś wrzeciona i linię odniesienia przechodzącą przez jej środek. Pokazać trzy położenia czynnego punktu ostrza. Odchyłkę wysokości oznaczyć Δh w kierunku prostopadłym do płaszczyzny roboczej XZ w tym modelu. Rysunek musi uwzględniać położenie głowicy i orientację noża. Nie przypisywać znakowi Δh uniwersalnego skutku dla wszystkich konfiguracji.

**Ważne dla operatora.** W typowej tokarce dwuosiowej przesunięcie w X zmienia pozycję promieniową w płaszczyźnie roboczej. Nie usuwa mechanicznej odchyłki wysokości prostopadłej do tej płaszczyzny. Nie sugerować automatycznego przejazdu za oś ani wkładania przypadkowych podkładek. Kontrolę wykonać metodą przewidzianą dla maszyny i narzędzia. Rozróżnić pojedyncze źle osadzone narzędzie od problemu ustawienia bloku lub głowicy. Procedury serwisowej Haas dotyczącej osiowości gniazda nie przenosić do instrukcji dla operatora.

#### 3. Wytaczak

Na przekroju wzdłużnym zaznaczyć:

- D — średnicę trzonka w tym przykładzie,
- L — wysięg od przedniej granicy podparcia trzonka do czynnego naroża,
- Lz — długość trzonka rzeczywiście objętą mocowaniem,
- H — wymaganą głębokość obróbki,
- Dmin — minimalną średnicę otworu podaną dla danego narzędzia w katalogu.

Dmin nie jest średnicą trzonka. Sprawdzić również obrys główki, śruby i płytki oraz warunki wejścia w istniejący otwór. Pokazać kątowe ustawienie wytaczaka wokół jego osi według oznaczenia lub przyrządu właściwego dla systemu. Na rzucie poprzecznym pokazać potencjalny kontakt korpusu ze ścianką oraz miejsce na wióry.

Dobierać możliwie krótki wysięg zapewniający zasięg i prześwit. Zwiększenie średnicy trzonka może poprawić sztywność, ale ograniczyć przestrzeń dla wiórów. Rozdzielić zalecaną długość zamocowania od ograniczeń wysięgu. W przewodniku Sandvik dla mocowania w tulei występuje zalecenie Lz = 4D. Nie stosować go do wszystkich konstrukcji ani jako dopuszczalnego wysięgu.

##### Zadanie z rysunkiem

Dane przykładowe dla dwóch wariantów. D = 16 mm, H = 42 mm, przyjęty odstęp czoła tulei od czoła części przy najgłębszym położeniu ostrza 6 mm. Dla tej geometrii obie odległości odnoszą się do tego samego punktu ostrza. Wymagany wysięg wynosi co najmniej 48 mm. W zadaniu przyjęto niezależny warunek Lz ≥ 64 mm z przykładowej karty ustawienia.

| Wariant | L | L/D | Lz | Wynik kontroli geometrycznej |
|---|---:|---:|---:|---|
| A | 48 mm | 3,0 | 64 mm | Spełnia dwa podane warunki |
| B | 60 mm | 3,75 | 52 mm | Sięga do dna, lecz za krótki odcinek jest zamocowany |

W obu wariantach L + Lz = 112 mm. W tym modelu cały wsunięty odcinek pracuje w tulei. Pokazać to założenie przy suwaku. Przy wysunięciu o 12 mm rośnie zasięg i maleje długość zamocowania. Spełnienie obu warunków nie przesądza o dopuszczeniu zabiegu. Pozostają wymagania narzędzia, średnica i profil otworu, droga dojazdu i wycofania, obciążenie oraz przestrzeń dla wiórów.

#### 4. Kontrola przed obróbką

Po bezpiecznym zatrzymaniu i zabezpieczeniu maszyny zgodnie z jej instrukcją sprawdzić osadzenie, mocowanie oraz stan narzędzia. Przygotować kontrolę zgodności numeru pozycji, geometrii i korekcji. Weryfikacja obrysu obejmuje dojazd, obróbkę, wycofanie i indeksowanie głowicy, z uwzględnieniem sąsiednich narzędzi, uchwytu, szczęk i konika. Symulacja bez modeli tych elementów nie potwierdzi braku kolizji.

#### Rysunki, interakcje i odbiór

1. Przełącznik „Nóż zewnętrzny / Wytaczak” w istniejącym stylu GCat. Wykorzystać modele narzędzi z 04.15 i 04.16 po sprawdzeniu zgodności geometrii. Dodać blok, fragment głowicy i bryłę przedmiotu.
2. Ćwiczenie planowania. Przyciskami zmieniać Δh i obserwować tor punktu roboczego względem środka wałka. Zaznaczyć powiększenie odchyłki. Bez prognozy średnicy występu na podstawie samego Δh.
3. Ćwiczenie wytaczania. Oddzielne linie wymiarowe L, Lz i H. Przyciski A i B odtwarzają zadanie. Wynik opisać słowami także bez koloru. Na telefonie widoki przełączać, na komputerze umieścić obok siebie.
4. Sprawdzić, czy przesuw o 12 mm zmienia oba wymiary przeciwnie, czy przy L = 47 mm pojawia się informacja o niedostatecznym zasięgu oraz czy powrót do A przywraca 48 i 64 mm. Przy zmianie D nie przeliczać wymagań producenta bez odpowiedniej karty narzędzia.

#### Granice tematu

- [04.15 · Nóż zewnętrzny](https://gcat.pl/technologia/narzedzia/noz-tokarski-zewnetrzny) i [04.16 · Wytaczak](https://gcat.pl/technologia/narzedzia/noz-tokarski-wewnetrzny) omawiają budowę, dobór i parametry. Zachować tam programy. Dodanie drugiego programu tylko do pokazania zamocowania jest zbędne.
- 08.04 dotyczy mocowania przedmiotu. W 08.07 szczęki uchwytu stanowią granicę przestrzeni dostępnej dla narzędzia.
- [08.08 · Bicie i wysięg](https://gcat.pl/technologia/mocowanie/bicie-i-wysieg) rozwija obliczenia ugięcia. Tutaj wystarcza odczyt wymiarów i ocena geometrii.

#### Źródła

- [Goodheart-Willcox, The Lathe, rozdz. 14, rys. 14-71](https://www.g-w.com/assets/files/pdf/sampchap/9781649259790_Ch14.pdf#page=29) — wpływ wysokości ostrza na planowanie.
- [Seco Tools, Overcome the ongoing challenges of long-reach machining](https://www.secotools.com/article/overcome_the_ongoing_challenges_of_long_reach_mach) — kompromis między wysięgiem, średnicą trzonka i odprowadzaniem wiórów.
- [Sandvik Coromant, Threading Application Guide, s. 24](https://cdn2.sandvik.coromant.com/files/a53b485b-be0f-019d-8100-3f0d1619b9fa/5370939c-6de5-4b34-a938-2fa290a42316/c-2920-031.pdf#page=24) — przykład długości zamocowania w tulei.
- [Haas, Toolholder to Spindle Center Line, NGC](https://haascnc.com/service/troubleshooting-and-how-to/how-to/st-lathe---spindle-center-line---ngc.html) — zakres czynności serwisowych.

Sprawdzono zakres trzech powiązanych artykułów w repozytorium i rachunki przykładu. Projekt obejmuje opis ilustracji i interakcji. Nie wykonano modelu, testów przeglądarkowych ani zmian w serwisie.

#### Decyzje

1. A — otwarcie problemem po planowaniu. B — budowa głowicy na początku.
2. A — przełączany model i widok od czoła z Δh. B — dwa statyczne przekroje.
3. A — ćwiczenie z wysięgiem i długością zamocowania. B — tabela bez suwaka.
4. A — VDI i BMT w rozwinięciu oraz lista kontroli przed obróbką w lekcji. B — tylko lista kontroli.

Łukasz zatwierdził 1A, 2A, 3A, 4A. Wdrożenie pozostaje otwarte.

[Powrót do planu](#decyzje) · [Rejestr zadań](#nowe)

---

<a id="raport-08-08"></a>

## Źródło 08.08

GCat-08-08-Bicie-i-wysieg.md

### GCat · 08.08 · Bicie i wysięg narzędzia

18 grudnia 2026 · Zatwierdzono · [Artykuł](https://gcat.pl/technologia/mocowanie/bicie-i-wysieg) · [MDX 4617aa01](https://github.com/mtkittles/GCat/blob/main/content/technologia/mocowanie/bicie-i-wysieg.mdx) · [Rysunek RunoutOverhang](https://github.com/mtkittles/GCat/blob/main/src/components/technologia/figs-mocowanie.tsx)

#### Cel i tekst otwierający

Zachować jeden adres i dwa rozdziały z osobnymi ilustracjami. Bicie obserwujemy podczas obrotu. Ugięcie rozpatrujemy pod obciążeniem. Obydwa efekty mogą występować jednocześnie. W toczeniu ze stacjonarnym wytaczakiem do tego narzędzia odnosi się część o ugięciu. Pomiar bicia wałka po przełożeniu pozostaje w 08.04.

**Opis karty**

> Jak odczytać bicie promieniowe i rozpoznać nierówną pracę ostrzy freza? Porównaj też, jak zmienia się ugięcie narzędzia po zwiększeniu wysięgu lub średnicy.

**Pytanie na początek**

> Czujnik na trzpieniu kontrolnym wskazuje od −0,004 do +0,006 mm podczas jednego pełnego obrotu. Ile wynosi bicie? Czy z tych wskazań można ustalić przesunięcie osi?

Rozstęp wynosi 0,010 mm, czyli 10 µm. Jeśli przekrój jest idealnie kołowy, osie są równoległe, pomiar promieniowy jest prawidłowy i jedynym źródłem zmian jest mimośród, e = 5 µm. W rzeczywistym pomiarze trzeba uwzględnić m.in. kształt, pochylenie i błędy układu pomiarowego. Ponieważ zero czujnika jest umowne, sam odczyt maksymalny nie wystarcza.

#### 1. Bicie i praca ostrzy

- Zmienić legendę „bicie e” na „mimośród e — odległość między osiami w przekroju”. Obok dodać TIR = wskazanie maksymalne − minimalne. Zależność TIR = 2e umieścić wyłącznie przy modelu czystego mimośrodu na powierzchni walcowej.
- Rozdzielić pomiar na trzpieniu kontrolnym od porównania położeń krawędzi freza. Podawać powierzchnię, położenie przekroju, średnicę odniesienia i warunki. 2,5D oraz 3D są przykładami z kart producentów. Współrzędne punktu pomiarowego połączyć z ćwiczeniem 08.06.
- „Frez sześcioostrzowy pracuje jak trzyostrzowy” zastąpić zdaniem „Przy dużych różnicach promieni pracy część ostrzy może usuwać znacznie mniej materiału. O podziale obciążenia decydują również posuw na ostrze i warunki zazębienia”. Nie wyliczać liczby pracujących ostrzy z samego TIR.
- Krótko odróżnić bicie promieniowe od osiowego, podając przykład pomiaru na obwodzie i na czole. Nie mieszać z niewyważeniem.
- Zalecenie poniżej 0,02 mm opisywać wyłącznie w kontekście konkretnego zalecenia producenta. Nie stosować jako ogólnego kryterium odbioru. Nie przedstawiać 4D jako granicy wystąpienia drgań.

**Dane z próby.** W opisie badania BIG DAISHOWA dla czteroostrzowego freza węglikowego Ø10 mm droga skrawania wzrosła z 528 do 693 stóp, czyli o 31,25%, przy zmniejszeniu bicia z 15,24 do 2,032 µm. Obecne „około 30%” jest uzasadnione. Uogólnienie 10% na każde 2,54 µm usunąć z głównego tekstu. Nie służy do przewidywania trwałości. Wykres przed i po powinien pokazywać dwa punkty pomiarowe bez linii prognozy.

#### 2. Rysunki i interakcja

W kodzie SVG R = 46, e = 9 jednostek rysunku. Odległości czterech ostrzy od osi wrzeciona wynoszą 55, √2197 ≈ 46,87, 37 i 46,87. Etykiety R + e i R − e pasują do pokazanej orientacji. Okrąg przesunięty opisuje rozmieszczenie ostrzy w danej chwili. Każde ostrze podczas obrotu zakreśla własny tor wokół osi wrzeciona. Dla dyskretnych ostrzy ustawionych pod innymi kątami skrajne promienie mogą nie osiągać R ± e.

**Widget 1.** Dwa widoki „Trzpień kontrolny” i „Frez czteroostrzowy”. Pierwszy pokazuje wskazówkę, minimum, maksimum i TIR. W drugim należy obracać środek narzędzia oraz ostrza razem wokół osi wrzeciona, wyróżnić jedno ostrze i zostawić ślad jego toru. Dodać przycisk „Ustaw e = 0” i ręczny obrót. Ten sam moduł odczytów można współdzielić z 08.03, lecz tutaj zmienną jest kąt obrotu, a nie przesuw wzdłuż szczęki.

**Widget 2.** Po prawej stronie rysunku zachować zarys bez obciążenia, kierunek siły i wymiar ugięcia. Obecny grot siły kończy się przy x = 246, przed odchylonym narzędziem. Przywiązać grot do obrysu przy wolnym końcu. Ujednolicić F na rysunku i W we wzorze jako siłę poprzeczną F⊥ oraz L zamiast l. Jeśli schemat ma odtwarzać model, zastąpić krzywą poglądową linią ugięcia y(x) = F⊥ x²(3L − x)/(6EI). Dla x = 0 ma zerowe ugięcie i nachylenie, dla x = L daje wzór końcowy. Zachować adnotację o powiększeniu ugięcia.

#### 3. Wzór i weryfikacja rachunków

Prosty model obejmuje pręt o stałym przekroju, idealne utwierdzenie, małe ugięcia i siłę poprzeczną na swobodnym końcu. Używać E w N/mm² oraz I w mm⁴. I oznacza geometryczny moment bezwładności pola przekroju względem osi zginania. Dla pełnego koła I = πD⁴/64.

Dla freza rowkowanego D zastępujemy średnicą zastępczą. Gdy D = k·Dc, użycie samych średnic nominalnych w ilorazie wymaga tego samego k w obu wariantach, poza niezmienionym materiałem i obciążeniem. Współczynnik 0,7–0,8 dotyczy uproszczenia Mitsubishi dla freza. Nie przenosić automatycznie na wytaczak. Kanały wewnętrzne, przewężenia i podatność mocowania zmieniają rzeczywisty wynik.

| Zmiana | Ugięcie względem wyjściowego | Wniosek |
|---|---:|---|
| Ø10, L 30 → 40 mm | 2,3704× | wzrost o ok. 137% |
| Ø10 i L 30 → Ø12 i L 40 mm | 1,1431× | wzrost o ok. 14,3% |
| Ø10 → Ø12 przy stałym L = 40 mm | 0,4823× | spadek o ok. 51,8% |
| L 48 → 60 mm, ten sam trzonek | 1,9531× | wzrost o ok. 95,3% przy identycznym utwierdzeniu |

Ostatni wiersz to analiza samej zmiany L. W 08.07 rzeczywista długość zamocowania także maleje, a wariant B nie spełnia założonego warunku. Nie przedstawiać go jako dopuszczonego ustawienia. W przykładach producenta 0,2 × 8 = 1,6 mm. Dla dwukrotnej średnicy 25/16 = 1,5625 µm. Wyświetlić 1,56 µm lub 1,6 µm, mimo skrótu 1,5 µm w materiale źródłowym.

#### 4. Testy kalkulatora i granice działów

- Dla identycznych wariantów pokazać 1,00× i 0%. Dla dwukrotnego L wynik to 8×, dla dwukrotnego D to 0,0625×. Zachować cyfry znaczące dla małych wyników.
- Obecny zakres obejmuje L1 = 150, L2 = 10, D1 = 2 i D2 = 32 mm. Iloraz wynosi około 4,52 × 10⁻⁹. Przy dwóch miejscach po przecinku może pojawić się mylące 0,00×. Dodać zapis naukowy oraz komunikat o ograniczeniach modelu dla skrajnych proporcji. Zweryfikować faktyczne formatowanie w przeglądarce.
- Wykres porównawczy powinien startować od dwóch przykładów ze strony. Pokazywać zmianę procentową względem jawnie podpisanego wariantu 1. Nie przewidywać chropowatości, tolerancji wykonania ani stabilności dynamicznej na podstawie statycznego ugięcia.
- 07 L03 pozostaje miejscem dla sił i ogólnego kalkulatora. 07 L09 wyjaśnia drgania. 08.06 określa warunki pomiaru z katalogu, 08.07 — kontrolę zamocowania. Tutaj użytkownik interpretuje wynik i porównuje warianty.

#### Źródła i ograniczenia

- [Mitsubishi Materials, Cutting edge classification](https://www.mmc-carbide.com/permanent/courses/70/cutting-edge-classification.html) — model freza i przykład 25 µm.
- [MIT OpenCourseWare, End-loaded Cantilever](https://ocw.mit.edu/courses/1-050-solid-mechanics-fall-2004/fd4eff39aec922b8c07660006f40686e_pset04_11.pdf#page=2) — linia ugięcia.
- [Cutting Tool Engineering, Riding herd on runout](https://ctemag.com/articles/riding-herd-runout/) — warunki próby i drogi skrawania.
- [BIG DAISHOWA, How the Right Tool Holder Cuts Carbide Costs](https://www.bigdaishowa.com/en/blog/how-right-tool-holder-cuts-carbide-costs) — reguła poglądowa producenta.
- [Sandvik Coromant, Turning Handbook, s. 50](https://www.sandvik.coromant.com/api/publications/view?fileName=C-1020-18.pdf&url=92df68b7-b8c0-494d-b290-e27f540b5885.pdf#page=50) — orientacyjne wysięgi wytaczaków w zależności od konstrukcji i zastosowania.

Sprawdzono tekst MDX, kod SVG i obliczenia. Do odbioru pozostają faktyczny sposób zaokrąglania suwaka, czytelność i obsługa w przeglądarce oraz na telefonie. Bez zmian w serwisie.

#### Rozpatrzone warianty

1. A — jedna lekcja, dwie części z osobnymi rysunkami. B — dwie osobne podstrony.
2. A — interaktywny czujnik i tory ostrzy. B — poprawiony rysunek statyczny.
3. A — rozbudować suwak o procenty i przykłady. B — pozostać przy ilorazie z poprawioną precyzją.
4. A — zachować próbę freza Ø10 mm bez reguły 10% w treści głównej. B — przenieść obie informacje do rozwinięcia.

Łukasz zatwierdził 1A, 2A, 3A, 4A. Wdrożenie pozostaje otwarte.

[Powrót do planu](#decyzje) · [Rejestr zadań](#nowe)

---

<a id="raport-09"></a>

## Źródło 09

GCat-09-Materialy.md

### GCat · 09 · Materiały

18 grudnia 2026 · [Katalog](https://gcat.pl/technologia/materialy) · Układ zatwierdzony

#### Co zmienić najpierw

Na komputerze w ciemnym motywie katalog zaczyna się od materiałów narzędziowych. Dopiero druga karta pyta o materiał obrabiany. Dla ucznia odwrócić kolejność. Dla praktyka pozostawić bezpośredni dostęp do interaktywnego panelu grup materiałowych. Zostawić oba obecne adresy.

**Proponowany opis pod nagłówkiem**

> Zacznij od oznaczenia materiału na rysunku części. Sprawdź, jak jego stan i twardość wpływają na skrawanie, a potem porównaj materiały ostrzy do toczenia i frezowania.

#### Audyt katalogu

- Obie karty mają poziom podstawowy oraz oznaczenia toczenia, frezowania i wiercenia. Każda dostępna opcja obu filtrów obejmuje oba wyniki. Ukryć osobno każdy filtr, który nie zawęża listy. Gdy pojawią się różne zakresy, automatycznie przywrócić użyteczne filtry.
- Na karcie materiałów narzędziowych dół skali HV jest przycięty, a część nazw wymaga czytania pionowo. Użyć w miniaturze prostego zestawienia trzech ostrzy z poziomymi etykietami. Pełny wykres pozostawić w lekcji z wyraźnym opisem osi i skali.
- W miniaturze materiałów obrabianych liczby od 0 do 5000 nie mają widocznego opisu wielkości ani jednostki. Zastąpić miniaturę sześcioma polami z literami i krótkimi nazwami grup. Przy pełnym wykresie wyjaśnić, czy chodzi o k_c, czy o wartość odniesienia k_c1. Podać jednostkę N/mm² i warunki odniesienia.
- Skrócić tytuły i ujednolicić położenie „Czytaj”. W tytule „Vc na start” zastąpić przez „początkowa prędkość skrawania” w opisie. Przy dwóch kartach wykorzystać dwa równe pola. Po rozbudowie wybrać układ 2 × 2.
- Skrót „ciągliwość” wymaga sprawdzenia przy audycie wykresu. Jeżeli źródło opisuje toughness lub fracture toughness, dobrać odpowiednio termin odnoszący się do odporności na pękanie i wskazać miarę. Nie zamieniać tych pojęć automatycznie.

#### Propozycja czterech lekcji

| Nr | Karta i pochodzenie | Pytanie oraz ćwiczenie |
|---|---|---|
| 09.01 | [Materiały obrabiane i grupy zastosowań ISO](https://gcat.pl/technologia/materialy/materialy-obrabiane) · obecny adres | Co oznacza symbol na rysunku? Znajdź gatunek w panelu, sprawdź stan materiału, rozpoznaj grupę i odróżnij ją od oznaczenia producenta. |
| 09.02 | Skrawalność, twardość i struktura · wydzielić z 09.01 | Dlaczego dwa półfabrykaty tego samego gatunku mogą wymagać innych warunków? Porównaj stan dostawy, twardość i zachowanie wióra. |
| 09.03 | [Materiały narzędziowe — od HSS do PCD](https://gcat.pl/technologia/materialy/materialy-narzedziowe) · obecny adres | Jakie właściwości powinno mieć ostrze? Porównaj materiały przy skrawaniu ciągłym i przerywanym. W rozwinięciu zostaw mikrostrukturę węglika i źródła danych. |
| 09.04 | Od rysunku do doboru ostrza · nowe ćwiczenie | Dla wałka i kieszeni przejdź od oznaczenia materiału przez warunki obróbki do właściwej tabeli producenta. Uzasadnij wybór i wskaż brakujące dane. |

W 09.02 zachować adresy starych kotwic lub przekierować do właściwych rozdziałów. 09.04 wykorzystuje istniejące elementy serwisu. Nie tworzyć kolejnej kopii tabel parametrów.

#### Powtórzenia i odnośniki

Sprawdzono strukturę plików MDX materiałów obrabianych (4dd1d816), narzędziowych (3d1f02a7) oraz dwóch artykułów działu Płytki ISO.

- [Grupy materiałowe ISO 513](https://gcat.pl/technologia/plytki-iso/grupy-materialowe-iso-513) i materiały obrabiane osadzają ten sam wykres „tech-grupy-kc”. Pełny wykres z interpretacją zachować przy skrawalności w 09.02. W dziale 05 dać odnośnik przy przykładzie obliczeniowym. Tam pozostają numery i oznaczenia grup zastosowań.
- [Gatunki i powłoki](https://gcat.pl/technologia/plytki-iso/gatunki-i-powloki) już korzystają z panelu „materialy” otwartego na zakładce „Narzędzie”. Zachować tę funkcję. Rozszerzyć wspólny panel i przenosić wybrany gatunek, stan i operację przy przejściu między działami.
- W 09.03 wyjaśnić, z czego powstaje ostrze. W 05 pozostawić rozpoznawanie gatunków handlowych, powłok i zakresów zastosowania. W 06 pozostawić obliczenia obrotów i posuwu. W 07 pozostawić atlas zużycia i diagnostykę.
- ISO 513 opisuje klasyfikację i zastosowania twardych materiałów narzędziowych. Oddzielić grupę zastosowań od oznaczenia konkretnego stopu, np. 42CrMo4. Do odczytu parametrów potrzeba więcej informacji niż litera grupy.

#### Rozbudowa istniejącego panelu

Dodać wyszukiwanie po oznaczeniu i numerze materiału oraz porównanie maksymalnie dwóch pozycji. Pierwszy zestaw dydaktyczny może obejmować C45, 42CrMo4, stal 1.4301, EN-GJL-250, EN AW-6082, Inconel 718 i stal narzędziową po hartowaniu o podanej twardości. Włączyć przykłady do jednej bazy po weryfikacji oznaczeń. Nie zakładać pełnej równoważności nazw z różnych norm.

**Próba odbiorowa.** Użytkownik wybiera 42CrMo4, ale nie zna stanu dostawy. Panel wyświetla możliwe warianty i prosi o stan lub twardość. Po wybraniu toczenia prezentuje źródło danych dla konkretnego narzędzia. Po przełączeniu na frezowanie nie pozostawia wartości z toczenia. Jeśli brakuje właściwej tabeli, pokazuje brak danych. W drugim ćwiczeniu można użyć Inconelu 718 w dwóch udokumentowanych stanach. Nie wprowadzać prędkości z badań użytkownika bez kontekstu narzędzia, materiału i operacji.

#### Literatura i zakres

- [ISO 513:2012, zakres publiczny](https://www.iso.org/standard/59932.html) — znaczenie grup zastosowań.
- [Sandvik Coromant, Turning Handbook](https://www.sandvik.coromant.com/api/publications/view?fileName=C-1020-18.pdf&url=92df68b7-b8c0-494d-b290-e27f540b5885.pdf#page=2) — wybór materiału i warunki obróbki.

Sprawdzono wygląd katalogu na komputerze w trybie ciemnym oraz zakres i wspólne elementy artykułów. Osobna kontrola obliczeń, wartości katalogowych, rysunków wewnątrz lekcji i telefonu pozostaje do wykonania. Bez zmian w serwisie.

#### Rozpatrzone warianty

1. A — najpierw materiał obrabiany. B — zachować obecną kolejność.
2. A — cztery lekcje z ćwiczeniem. B — dwa artykuły z rozdziałami.
3. A — wyszukiwanie i porównanie w obecnym panelu. B — sam wybór grup.
4. A — proste miniatury i filtry tylko przydatne. B — pełne wykresy po poprawie kadrowania i opisu osi.

Łukasz zatwierdził 1A, 2A, 3A, 4A.

09.01 · GCat-09-01-Materialy-obrabiane.md · Zatwierdzono 1A, 2A, 3A, 4A.

09.02 · GCat-09-02-Skrawalnosc.md · Zatwierdzono 1A, 2A, 3A, 4A.

09.03 · GCat-09-03-Materialy-narzedziowe.md · Zatwierdzono 1A, 2A, 3A, 4A i przekrój płytki.

09.04 · GCat-09-04-Od-rysunku-do-doboru-ostrza.md · Opracowano ćwiczenia z wałkiem i kieszenią. Szczegóły do weryfikacji przy wdrożeniu.

Etap 01–09 podsumowany. Dalszy audyt wstrzymany do powrotu Łukasza. Bez wdrożenia i odbioru.

[Powrót do planu](#decyzje) · [Rejestr zadań](#nowe)

---

<a id="raport-09-01"></a>

## Źródło 09.01

GCat-09-01-Materialy-obrabiane.md

### GCat · 09.01 · Materiały obrabiane i grupy zastosowań ISO

18 grudnia 2026 · [Lekcja](https://gcat.pl/technologia/materialy/materialy-obrabiane) · Zatwierdzono 1A, 2A, 3A, 4A

#### Cel i kolejność

Po lekcji operator powinien umieć znaleźć właściwy wiersz w katalogu i rozpoznać, kiedy brakuje danych do wyboru parametrów. Zostawić istniejący panel z podziałem na operacje i odnośniki do narzędzi. Zacząć od przykładu z dokumentacji, potem pokazać sześć grup, panel, źródło i jedno ćwiczenie.

Proponowany wstęp do publikacji

> Na rysunku wałka widzisz oznaczenie 42CrMo4. Sprawdź, w jakim stanie materiał trafi do obróbki. Jeśli rysunek podaje tylko gatunek, zajrzyj do dokumentacji półfabrykatu. Odszukaj stan obróbki cieplnej i twardość. Następnie wybierz operację i sprawdź, który wiersz tabeli producenta odpowiada Twojemu materiałowi i narzędziu.

#### Najpilniejsza korekta danych

W opisie lekcji i w src/lib/materialy.ts dla poniższych przypadków przewidziano komunikat o braku danych w tabeli wierteł. W src/lib/machining.ts istnieją równocześnie liczbowe pola vcDrill. Wartości poniżej służą wyłącznie do identyfikacji rekordów w kodzie. Ich pochodzenie wymaga sprawdzenia.

| Materiał | Grupa w danych ISCAR | Zapis vcDrill [m/min] |
|---|---|---|
| CuZn39Pb3 | 26 | 110–242 |
| Cu-ETP | 28 | 88–198 |
| Inconel 718 | 34 | 11–26 |

Sprawdzić również przypisanie zakresu grupy 7 do 6 i odczyt na granicy wierszy 18 i 19. Oba założenia opisano w kodzie. Do weryfikacji z oryginalną tabelą oznaczyć je jako niepotwierdzone.

Każdy zakres powinien mieć wspólny dla panelu i kalkulatora rekord obejmujący gatunek, stan, twardość, operację, rodzinę narzędzia, gatunek materiału ostrza, warunki oraz źródło z numerem tabeli lub strony. IC908 określa gatunek materiału narzędziowego. Dodać oznaczenie właściwej serii wierteł. Jeśli wartość pochodzi z innej tabeli, wyświetlić ją z własnym źródłem i warunkami.

| Status | Zachowanie |
|---|---|
| Potwierdzono w tabeli | Pokaż zakres i źródło. Przenieś wartość wybraną przez użytkownika lub wskazaną przez producenta jako startową. |
| Odczyt niepewny | Wyjaśnij wątpliwość i wyłącz automatyczne podstawienie. |
| Brak danych w tej tabeli | Pokaż komunikat i umożliw wybór innego źródła lub wpisanie własnej wartości. |

Test odbioru — przejdź z toczenia Inconelu 718 na wiercenie w tabeli bez danych. Pole prędkości i wynik obrotów powinny się wyczyścić. Sprawdź też wejście bezpośrednio do kalkulatora i zmianę materiału. Powtórz dla miedzi i mosiądzu.

#### Merytoryka i redakcja

- Zastąpić „Teoria” nagłówkiem „Jak znaleźć materiał w katalogu?”. Zdanie „Numer grupy stoi w zakładce…” zmienić na „Numer grupy ISCAR znajdziesz obok twardości w zakładce «Parametry»”.
- Rozróżnić oznaczenie gatunku, stan konkretnego półfabrykatu, grupę zastosowań ISO 513 i numer grupy w tabeli ISCAR. ISO 513 klasyfikuje twarde materiały skrawające według zastosowań. Pełny opis oznaczeń zostawić w [lekcji o płytkach](https://gcat.pl/technologia/plytki-iso/grupy-materialowe-iso-513).
- Skrót „M – stal nierdzewna” wymaga przypisu. GCat w opisie P ujmuje stale ferrytyczne i martenzytyczne. W tabeli CoroMill Dura wiersz z kodem MC P5.0.Z.AN znajduje się pod literą M w kolumnie ISO. Pokazywać osobno nazwy kolumn i oznaczenia właściwe dla używanej tabeli. Unikać automatycznego przypisania po pierwszej literze kodu MC.
- Usunąć rozszerzenie zalecenia ISCAR dotyczącego środka zakresu na toczenie i frezowanie. Proponowany tekst „Wybierz operację i sprawdź, dla jakiego narzędzia producent podał zakres prędkości skrawania. Jeśli wskazał wartość początkową, sprawdź też warunki jej stosowania”.
- Skrawalność, wpływ twardości i struktury oraz diagram tech-grupy-kc przenieść do 09.02. Tutaj wystarczy krótki przykład pokazujący, kiedy stan materiału zmienia wybór wiersza.

#### Rysunki i panel

Zachować matrycę sześciu grup. Każde pole powinno mieć literę i nazwę czytelną bez rozpoznawania koloru. Nad zakładkami umieścić wyszukiwarkę oraz opis wybranego materiału ze stanem i twardością. Porównanie dwóch gatunków powinno zachowywać tę samą operację i wskazywać różnice w narzędziach.

Na paskach prędkości oznaczyć oba końce zakresu i jednostkę v_c [m/min]. Znacznik startu pokazać wyłącznie z zaleceniem producenta dla wybranych warunków. Na telefonie sprawdzić, czy źródło i komunikat o braku danych są widoczne bez rozwijania dodatkowej zakładki.

#### Ćwiczenie

> Wybrano Inconel 718 w stanie utwardzonym, 350 HB według przykładowej karty GCat. W zakładce toczenia widzisz zakres prędkości. Po zmianie na wiercenie pojawia się „Brak danych w tej tabeli”. Skąd weźmiesz prędkość do obliczenia obrotów?

Odpowiedź — odszukaj dane producenta dla konkretnego wiertła, materiału i warunków. Zakres toczenia dotyczy innej operacji. Twardość 350 HB opisuje wybrany przykład.

#### Podstawa i granice kontroli

- [ISO 513, zakres normy](https://www.iso.org/standard/59932.html)
- [ISCAR, Drilling Handbook, tabela dla IC908](https://www.iscar.com/Catalogs/Publication/Reference_Guide/english_1/Drilling_Handbook/Drilling%20Handbook-for%20web.pdf#page=90)
- [Sandvik Coromant, CoroMill Dura, kolumny ISO i MC No.](https://cdn.sandvik.coromant.com/files/en-gb/products/coromill-dura/documents/coromill-dura-cutting-data.pdf#page=2)

Przegląd treści MDX, definicji grafik w figs-materialy.tsx i dwóch plików danych w repozytorium mtkittles/GCat. Nie potwierdzono zachowania kalkulatorów w działającej witrynie, widoku mobilnego ani wszystkich wartości katalogowych. Bez zmian w serwisie.

#### Rozpatrzone warianty

1. A — przykład z rysunku na początku. B — najpierw sześć grup.
2. A — trzy statusy i blokada automatycznego wstawiania niepotwierdzonych danych. B — ukrycie niepotwierdzonych rekordów.
3. A — ćwiczenie z Inconelem 718 i brakiem danych. B — standardowy dobór dla C45.
4. A — szczegóły skrawalności i wykres w 09.02. B — pozostawić również skrót z wykresem w 09.01.

[Powrót do planu](#decyzje) · [Rejestr zadań](#nowe)

---

<a id="raport-09-02"></a>

## Źródło 09.02

GCat-09-02-Skrawalnosc.md

### GCat · 09.02 · Skrawalność, twardość i struktura materiału

18 grudnia 2026 · Zatwierdzono 1A, 2A, 3A, 4A · [Obecny rozdział](https://gcat.pl/technologia/materialy/materialy-obrabiane#skrawalnosc)

#### Cel i proponowany początek

> Podczas toczenia obciążenie wrzeciona jest niewielkie, ale długi wiór owija się wokół przedmiotu. Czy ten materiał dobrze się skrawa? Z punktu widzenia odprowadzania wiórów masz problem. Żeby ocenić cały proces, sprawdź też trwałość ostrza, siły skrawania i jakość powierzchni.

Wskazanie obciążenia wrzeciona jest tu obserwacją operatora. Nie zastępuje pomiaru siły skrawania. Po przykładzie pokazać kryteria oceny, stan materiału, mikrostrukturę, animację i dopiero potem porównanie liczbowe. Odesłać do panelu 09.01 po dane konkretnego narzędzia.

#### Najpierw poprawić animację i tabelę

Na komputerze przełączono stal niestopową na stop tytanu. Zmieniły się rysunek, zaznaczenie i opis. Zachować wybór materiału, strzałkę ruchu względnego i możliwość zatrzymania. Poprawić treść.

- W dwóch miejscach usunąć samodzielną wskazówkę „chłodziwo pod ciśnieniem 100–1000 bar”. Zakres specjalistycznych zastosowań może zostać odczytany jako nastawa. Przed podaniem liczby wskazać konkretną operację, system, ograniczenia i instrukcję producenta. Proponowany tekst „Sprawdź, czy strumień chłodziwa dociera do strefy skrawania. Ciśnienie i przepływ dobierz według dokumentacji narzędzia i obrabiarki, z uwzględnieniem ograniczeń całego układu”.
- W wariancie tytanu rozdzielić pola. „Wiór — może mieć budowę segmentową”. „Ciepło — niewielka przewodność cieplna stopu sprzyja wzrostowi temperatury w pobliżu krawędzi skrawającej”. „Co sprawdzić — doprowadzenie chłodziwa i stan ostrza”.
- Rozróżnić narost i podwyższoną temperaturę. Obecna legenda łączy oba zjawiska. Narost zaznaczyć obrysem z podpisem, a strefę cieplną półprzezrocznym polem. Objaśnić, że schemat przedstawia przykład, a kształt wióra zależy też od warunków skrawania.

#### Wykresy i rysunki

1. **Względny wskaźnik prędkości skrawania kᵥ**. Zachować pomarańczowe przedziały i linię C45 = 1. Dopisać „skala logarytmiczna” i „kᵥ [–]”. Na komputerze linia odniesienia przecina opis 0,40–0,60. Umieścić liczby w osobnej kolumnie, a długie nazwy stali zawijać. W wąskim widoku nazwa i wynik nad paskiem.
2. **Żeliwo szare i sferoidalne**. Prosty schemat dobrze różnicuje grafit płatkowy i kulkowy. Zachować oba obrazy i informację, że to schemat. Zastąpić „wiór ciągły” przez „wiór może być dłuższy”. Usunąć z grafiki „ok. 30% gorsza”. Liczbę można przytoczyć tylko z kryterium, materiałami i warunkami porównania. Analogicznie potraktować kategoryczne porównanie sił w tekście. Uwzględnić wpływ osnowy i twardości.
3. **Właściwa siła skrawania k_c1 [N/mm²]**. Przenieść z 09.01 do rozwijanego objaśnienia. Podać referencyjną grubość warstwy skrawanej 1 mm oraz odróżnić k_c1 od k_c dla rzeczywistej grubości i od siły F_c [N]. Odsyłać do lekcji obliczeniowej. Nie tworzyć rankingu skrawalności z jednej wielkości.

#### Merytoryka i redakcja

- C45 jest wzorcem w przytoczonym zestawieniu. Wskaźnik kᵥ porównuje prędkości przy tej samej założonej trwałości ostrza i porównywalnych warunkach próby. Dopiero dla tego kryterium interpretować wynik powyżej 1. Wskaźniki siły lub chropowatości mają własne definicje.
- Rachunki dla 150 m/min są poprawne. Wystarczy jeden przykład 0,4 × 150 = 60 i 0,6 × 150 = 90 m/min. Podpisać „Przykład obliczeniowy przy umownie przyjętej prędkości dla C45”. Nie przekazywać wyniku do kalkulatora jako zalecenia.
- Rozdzielić twardość półfabrykatu w chwili skrawania od wymagania dla gotowej części. Przykład 42CrMo4 przed obróbką cieplną i po niej. Przy granicach HRC wskazać tabelę producenta. Uzgodnić występujące w GCat wartości 45 i ok. 48 HRC, opisując zakres stosowania każdej z nich. Usunąć automatyczną regułę wyboru „twardszego ostrza” po przekroczeniu 450 HB.
- Listę pierwiastków skrócić. Pokazać przykład stali automatowej i rolę wtrąceń siarczkowych. Wpływ składu rozpatrywać wraz ze strukturą i stanem materiału.
- „Metale nieżelazne mają własne kłopoty” zastąpić konkretnym przykładem. „Podczas frezowania cienka ścianka aluminiowa może uginać się pod działaniem sił skrawania. Jej wymiar zmienia się także wraz z temperaturą”. Rozdzielić ugięcie i rozszerzalność cieplną.

#### Ćwiczenie końcowe

Rysunek wałka 42CrMo4 określa twardość po końcowej obróbce cieplnej. Toczenie zgrubne zaplanowano wcześniej. Z której wartości skorzystasz w katalogu? Sprawdź stan dostawy oraz dokumentację operacji poprzedzających toczenie. Dobierz wiersz odpowiadający stanowi materiału w chwili skrawania. Jeśli go nie znasz, wskaż brakującą informację.

#### Źródła i zakres

- [Zaleski i Matuszak, podręcznik Politechniki Lubelskiej, rozdział 6](https://bc.pollub.pl/Content/12886/PDF/ubytkowa.pdf#page=102) — kryteria i wzorce.
- [Sandvik Coromant, Heat resistant super alloys](https://cdn.sandvik.coromant.com/files/sitecollectiondocuments/downloads/global/technical%20guides/en-gb/c-2920-034.pdf#page=121) — oznaczenia siły właściwej.
- [Sandvik Coromant, Turning Handbook](https://www.sandvik.coromant.com/api/publications/view?fileName=C-1020-18.pdf&url=92df68b7-b8c0-494d-b290-e27f540b5885.pdf#page=11) — zalecenia chłodzenia w kontekście zastosowania.

Sprawdzono tekst źródłowy, ciemny widok komputerowy wykresu kᵥ i schematu żeliwa oraz zmianę materiału w animacji. Wykres k_c1 oceniono na podstawie podpisu i treści. Do sprawdzenia pozostają widok mobilny, pozostałe warianty animacji i pełna zgodność liczb z tabelami. Bez zmian w serwisie.

#### Rozpatrzone warianty

1. A — przykład z wiórem. B — najpierw definicje.
2. A — wykres kᵥ i jedno obliczenie. B — pełny blok obliczeń.
3. A — poprawić istniejącą animację. B — dodać także porównanie dwóch animacji obok siebie.
4. A — zadanie 42CrMo4. B — zadanie z interpretacji kᵥ.

[Powrót do planu](#decyzje) · [Rejestr zadań](#nowe)

---

<a id="raport-09-03"></a>

## Źródło 09.03

GCat-09-03-Materialy-narzedziowe.md

### GCat · 09.03 · Materiały narzędziowe

18 grudnia 2026 · [Lekcja](https://gcat.pl/technologia/materialy/materialy-narzedziowe) · Zatwierdzono 1A, 2A, 3A, 4A i interaktywny przekrój płytki

#### Cel i proponowany wstęp

> Masz wykonać dwa wałki z tej samej stali o twardości 50 HRC. Jeden ma gładką powierzchnię, drugi ma już wyfrezowany rowek wpustowy. Podczas toczenia drugiego wałka ostrze przy każdym obrocie wychodzi z materiału i ponownie w niego wchodzi. Jak sprawdzisz, czy ta sama płytka nadaje się do obu operacji?

Cel — rozpoznać rodzinę materiału ostrza i wskazać, jakie warunki trzeba sprawdzić w katalogu. Pełny dobór pozostawić do 09.04.

#### Korekty przed publikacją

1. **Przykład 50 HRC.** W akapicie podano PCBN od 55 HRC, po czym wskazano go dla 50 HRC. Według zakresów przytoczonych w tym przykładzie 50 HRC mieści się tylko w zakresie ceramiki. Z samych tych przedziałów nie da się ustalić wszystkich dopuszczalnych narzędzi. Rozdzielić toczenie i frezowanie. OSG opisuje frez węglikowy WXS-LN-EBD do 65 HRC. Dotyczy to wskazanej serii i operacji.
2. **Reguła +20 HRC.** Podręcznik podaje taką wskazówkę. Zostawić ewentualnie w przypisie historyczno-dydaktycznym. Usunąć z wniosków i z rachunku 50 + 20 = 70 HRC. Nie wyprowadzać twardości ostrza na gorąco z twardości przedmiotu. W zestawieniu pozostawić oryginalne skale HRC i HV z obciążeniem, bez bezpośredniego odejmowania lub porównywania liczb.
3. **Skrawanie przerywane.** Zastąpić „Twardy znaczy kruchy” zdaniem „Przy skrawaniu przerywanym sprawdź odporność krawędzi na wykruszenia i zalecany zakres zastosowań gatunku”. Sandvik przewiduje CB7125 i CB7135 do średnich i ciężkich przerw w toczeniu. Sumitomo opisuje BN350 jako gatunek do ciężkiego skrawania przerywanego. To przykłady katalogowe, bez rekomendacji dla wałka z zadania.
4. **Temperatura.** Poprawić treść, wzór i podpis. Zgodnie z rys. 6 Vornberger i in. podane maksima są obliczone z uwzględnieniem geometrii krawędzi. Tekst do wstawienia „W badaniu gatunku HH przy skrawaniu ciągłym zwiększono prędkość ze 120 do 180 m/min. Obliczona temperatura maksymalna na krawędzi wzrosła z 671 do 715 °C, czyli o 44 °C”. Autorzy podają też 7%. Pominąć ten iloraz temperatur w °C, ponieważ wynik zależy od umownego zera skali. Dla temperatury bezwzględnej 44 / 944,15 daje ok. 4,7%. Także ten procent jest zbędny w lekcji podstawowej.
5. **Węgliki.** „Dwa parametry ustawiają gatunek” zastąpić przez „Na właściwości podłoża WC–Co wpływają między innymi wielkość ziaren WC i udział kobaltu”. Porównanie 1975 i 1460 HV10 daje ok. 35% względem drugiej wartości. Zmieniały się jednocześnie udział Co i wielkość ziarna. Opisać wynik jako porównanie dwóch gatunków. W głównej lekcji wystarczy przykład ze stałym udziałem Co.
6. **Spójność tabeli.** Tekst podaje do 10 000 HV dla PCD, tabela do 12 000 HV. Przytoczyć jedno źródło z zakresem i warunkami lub opisać osobno oba zestawienia. Zakresy węglika i cermetalu w tabeli pokrywają się. Zmienić końcowy wniosek o bezwzględnej kolejności twardości na opis ogólnej tendencji.

#### Język i kolejność

- Zamiast zdania o Wikipedii i pracy studentów wprowadzić obserwację „Przy toczeniu gładkiego wałka zwróć uwagę na zużycie ostrza. Gdy w powierzchni są rowki, sprawdź również ryzyko wykruszeń”. Bibliografię przenieść pod tekst.
- Rozdzielić ciągliwość, czyli zdolność do odkształcenia plastycznego przed pęknięciem, od odporności na pękanie. Przy objaśnianiu skutków dla operatora używać określenia „odporność krawędzi na wykruszenia”.
- Po przykładzie pokazać przekrój płytki. Podłoże WC–Co tworzy korpus, TiN jest przykładem materiału powłoki, PVD to metoda nanoszenia, a symbol gatunku handlowego identyfikuje konkretny wariant w katalogu producenta. Mechanizmy i rodzaje warstw omówić przez odnośnik do [Gatunków i powłok](https://gcat.pl/technologia/plytki-iso/gatunki-i-powloki).
- Następnie mapa i rodziny. Zacząć od węglika i HSS, dalej cermetal, ceramika, PCBN i PCD. Objaśnić CBN jako regularny azotek boru, PCBN jako materiał polikrystaliczny. Tabelę symboli ISO 513 pozostawić jako rozwijaną ściągę. Grupy zastosowań odesłać do 09.01.
- Skrócić „Twardość twardych składników ostrzy” do „Twardość składników ostrza”. Wyraźnie oddzielić twardość składnika od twardości spieku.

#### Rysunki i interakcja

- **Mapa.** Na komputerze po wyborze CBN karta zmienia treść. Zostawić przyciski i pomarańczowe wyróżnienie. Skala logarytmiczna i umowny charakter osi poziomej są już objaśnione pod mapą. Zmienić pionowe nazwy na poziome skróty z pełną nazwą w karcie. Przenieść informację o umownym porządku bliżej osi. Nie nadawać tej osi znaczenia ilościowego.
- **Temperatura.** Czerwony pas przechodzi przez wszystkie słupki, choć opisuje jedno badanie węglika. Przenieść go do osobnej ilustracji dwóch punktów dla HH. Nie łączyć temperatury maksymalnej krawędzi i orientacyjnych temperatur pracy w jeden próg. Przy CBN zostawić pojedynczy znak „>”.
- **WC–Co.** Zachować dwa przekroje obok siebie. Wspólny podpis „Oba przykłady zawierają 6% masowych Co. Wielkość ziaren pokazano schematycznie”. Wyjaśnić, że powierzchnia koloru spoiwa na ilustracji nie określa udziału masowego.
- **Ćwiczenie na istniejącej mapie.** Po wybraniu wałka z rowkiem zapytać, jakiego zapisu szukać w katalogu. Odpowiedź „Zakres twardości obrabianej stali, dopuszczalny stopień przerwania skrawania i przygotowanie krawędzi”. Dla frezowania użyć drugiej karty z pytaniem, czy ograniczenie z tabeli płytek tokarskich można przenieść na frez monolityczny. Odpowiedź „Sprawdź dane konkretnej serii frezów”.

#### Źródła i zakres kontroli

- [Zaleski i Matuszak, podręcznik Politechniki Lubelskiej, s. 34](https://bc.pollub.pl/Content/12886/PDF/ubytkowa.pdf#page=34)
- [Vornberger i in., Materials 2020, rys. 6](https://www.mdpi.com/1996-1944/13/20/4571)
- [OSG, WXS-LN-EBD](https://www.osg.co.jp/en/media_dl/shape_it/file/shapeit_2019_summer.pdf#page=20)
- [Sandvik Coromant, CB7125 i CB7135](https://videos.sandvik.coromant.com/hard-part-turning-with-cb7125-and)
- [Sumitomo, katalog gatunków CBN](https://www.sumitool.com/en/downloads/cutting-tools/general-catalog/assets/pdf/a.pdf#page=33)

Sprawdzono tekst MDX, mapę na komputerze w trybie ciemnym, wybór CBN, wykres temperatury i widoczną część schematu WC–Co. Bez testu mobilnego, weryfikacji każdej karty i pełnej kontroli oznaczeń z płatnym tekstem normy. Bez zmian na stronie.

#### Rozpatrzone warianty

1. A — wałek gładki i wałek z rowkiem. B — wstęp od klasyfikacji.
2. A — usunąć rachunek +20 HRC, zachować wskazówkę w przypisie. B — pominąć regułę całkowicie.
3. A — osobny przykład temperatury HH. B — oznaczenie tylko na słupku węglika.
4. A — ćwiczenie z toczenia i krótkie pytanie o frezowanie. B — tylko toczenie.

[Powrót do planu](#decyzje) · [Rejestr zadań](#nowe)

---

<a id="raport-09-04"></a>

## Źródło 09.04

GCat-09-04-Od-rysunku-do-doboru-ostrza.md

### GCat · 09.04 · Od rysunku do doboru ostrza

18 grudnia 2026 · Nowa lekcja końcowa · Projekt do wdrożenia po weryfikacji technicznej

Zakres wałka i kieszeni wynika z zaakceptowanego układu działu. Wymiary, przebieg zadania i wybór katalogów są propozycją redakcyjną. Lekcja nie ma jeszcze opublikowanego ekranu. Proponowany adres względny `/technologia/materialy/od-rysunku-do-doboru-ostrza`.

#### Tekst dla ucznia

Na rysunku znajdziesz materiał części i jej wymiary. Żeby wybrać ostrze, musisz jeszcze wiedzieć, w jakim stanie materiał trafi na obrabiarkę i co zostało do wykonania. Przejdź przez dwa przykłady. W każdym wskaż narzędzie, uzasadnij wybór i zapisz, które informacje trzeba jeszcze sprawdzić w katalogu.

##### 1. Toczenie wałka · kiedy ostrze przestaje skrawać?

Masz przetoczyć odcinek wałka ze stali 42CrMo4 z Ø42 do Ø40 mm na długości 45 mm. Na rysunku widzisz wymaganie 50 HRC po końcowej obróbce cieplnej. W karcie operacji zapisano, że toczysz wcześniej. Świadectwo partii podaje 220 HBW. Dla uproszczenia przyjmij jedno przejście i brak dalszego naddatku na tym odcinku. To przykład dydaktyczny.

**Której twardości szukasz w tabeli?**

- 50 HRC — wróć do kolejności operacji. Ta wartość dotyczy późniejszego stanu części.
- 220 HBW — poprawnie, jeżeli stan materiału od dostawy nie uległ zmianie. Sprawdź jeszcze zgodność gatunku i stanu z opisem wiersza.
- Brakuje danych — wybierz tę odpowiedź, jeśli po dostawie materiał poddano obróbce cieplnej i nie znasz jej wyniku.

**Jaką głębokość skrawania wpiszesz do karty doboru?**

Przy toczeniu wzdłużnym zdejmujesz warstwę po promieniu. Dla jednego przejścia aₚ = (42 − 40) / 2 = **1 mm**. Zmiana średnicy wynosi 2 mm. W symulatorze programującym X średnicowo docelowa współrzędna wynosi X40 przy osi wałka w X0.

**Wariant A · pełny obwód.** Rozpocznij od rodziny płytek z węglika powlekanego do toczenia stali. W katalogu Sandvik przykładem gatunku do dalszego sprawdzenia jest GC4425. Odszukaj płytkę zgodną z oprawką. Sprawdź kierunek pracy, dostęp do powierzchni, promień naroża i pole pracy łamacza przy aₚ = 1 mm oraz wybranym posuwie na obrót. Sam symbol GC4425 nie określa kształtu płytki ani łamacza.

**Wariant B · przez obrabiany odcinek biegnie już rowek wpustowy.** Dno rowka leży poniżej powierzchni Ø40. Przy każdym obrocie ostrze wyjdzie z materiału i ponownie się w niego zagłębi. W katalogu sprawdź dopuszczalny stopień przerwania skrawania, przygotowanie krawędzi i zalecenia dla stabilności układu. Uzasadnioną odpowiedzią może być pozostawienie tego samego gatunku, jeżeli producent dopuszcza oba przypadki.

**Wynik do zapisania.** Toczenie zewnętrzne, 42CrMo4 w stanie z bieżącej operacji, 220 HBW, aₚ = 1 mm, wariant A lub B, rodzina węglików powlekanych. Do wyboru pełnego oznaczenia brakuje m.in. kodu oprawki, wymagań powierzchni oraz posuwu do sprawdzenia łamacza. Jeśli nie znasz tych danych, zapisz, czego brakuje.

##### 2. Frezowanie kieszeni · czy największy frez będzie najlepszy?

W płycie z tej samej partii stali wykonano już obróbkę zgrubną kieszeni. Masz wykończyć jej pionowe ściany. Wymiary końcowe w rzucie z góry to 50 × 30 mm, głębokość 12 mm, cztery wewnętrzne naroża R6. Na prostych ścianach pozostało po 0,3 mm materiału. Dno jest gotowe. Porównaj frezy walcowo-czołowe Ø8, Ø12 i Ø16 mm.

**Którym narzędziem zaczniesz sprawdzanie katalogu?**

| Frez | Promień freza | Promień toru środka przy R6 | Wniosek |
|---|---|---|---|
| Ø16 | 8 mm | Brak możliwego toru | Narzędzie jest za duże do wykończenia R6. Może pracować w szerszej części kieszeni. |
| Ø12 | 6 mm | 0 mm | Geometrycznie mieści się na granicy. Przy zmianie kierunku rośnie zaangażowanie ostrzy. Brak miejsca na płynny łuk środka o dodatnim promieniu. |
| Ø8 | 4 mm | 2 mm | Najlepszy kandydat z tych trzech do sprawdzenia w katalogu. Środek freza może przejść po łuku R2. |

Dla idealnego obrysu wewnętrznego promień toru środka wynosi R części − D/2. Na rysunku części pozostaje R6. Przy programowaniu konturu z korekcją promienia nie odejmuj promienia freza po raz drugi.

Sandvik w poradniku wykańczania naroży zaleca średnicę do 1,5 × R części. Dla R6 to 9 mm. Ø8 spełnia to zalecenie. Jest to wskazówka technologiczna dla opisanej strategii. Granica geometryczna wynosi tutaj 12 mm.

**Której kolumny tabeli potrzebujesz?** Dla jednego przejścia na pełnej wysokości ścianki i freza Ø8 otrzymujesz na prostym odcinku aₚ/D = 12/8 = 1,5 oraz aₑ/D = 0,3/8 = 0,0375, czyli 3,75%. W pokazanej tabeli CoroMill Dura na stronie 1 kolumna aₚ = 1,5D dotyczy aₑ = 0,1D. To 0,8 mm dla tego freza. Zgadza się tylko jeden warunek. Sprawdź zalecenia producenta dla właściwego zakresu i sposobu prowadzenia narzędzia. W narożu uwzględnij rzeczywisty naddatek po obróbce zgrubnej.

**Wynik do zapisania.** Kandydatem jest frez monolityczny węglikowy Ø8 do stali. Potwierdź użyteczną długość części skrawającej, maksymalną głębokość, prześwit oprawki, wysięg, geometrię naroża przy dnie i liczbę czynnych ostrzy. Sprawdź, czy obróbka całej wysokości jest dopuszczalna. Jeżeli wymaga podziału, przelicz aₚ dla pojedynczego przejścia.

##### 3. Sprawdź się

1. Po obróbce cieplnej wałek wraca na tokarkę. Co zmieniasz w karcie? Ponownie określasz stan materiału i jego twardość, zakres operacji, naddatek i warunki kontaktu. Poprzedni wybór wymaga ponownego potwierdzenia.
2. Konstruktor zmienia R6 na R4. Czy Ø8 nadal daje płynny łuk środka w narożu? Nie. Promień toru spada do zera. Dla wskazanego zalecenia 1,5 × R rozważ Ø6 lub mniejszy i sprawdź jego zasięg.
3. Czy można obliczyć obroty na podstawie samego gatunku stali i średnicy? Brakuje uzasadnionej prędkości skrawania dla danego narzędzia i warunków.

**Zakończenie.** Potrafisz wskazać kandydata, odrzucić niewłaściwą geometrię i nazwać brakujące dane. Otwórz [panel materiałów](https://gcat.pl/technologia/materialy/materialy-obrabiane), a po ustaleniu parametrów przejdź do [obrotów](https://gcat.pl/technologia/obliczenia/predkosc-skrawania) i [posuwu](https://gcat.pl/technologia/obliczenia/posuw).

#### Specyfikacja dla wykonawcy

- Dwie zakładki „Wałek” i „Kieszeń”. Najpierw pokazać rysunek i pytanie. Wyjaśnienie wyświetlać po wyborze. Każdy krok ma odpowiedź „Brakuje danych” i wyjaśnienie, kiedy jest właściwa. Pozwolić wrócić i zmienić odpowiedź. Bez punktów za zgadywanie prędkości.
- Wałek pokazać z boku z osią i dwiema średnicami oraz w przekroju poprzecznym z przełącznikiem rowka. Zaznaczyć warstwę 1 mm po jednej stronie, a wymiar Ø na całej średnicy. Wyraźnie oddzielić stan bieżący od końcowego.
- Kieszeń pokazać w rzucie XY z obrysem, okręgiem freza i linią toru jego środka. Osobny przekrój pokazuje głębokość. Podpisać R części i R toru. Dla Ø16 zaznaczyć pozostający materiał przy dojściu stycznym do ścian. Nie rysować ujemnego promienia. Dla Ø12 pokazać punkt. Przy Ø8 narysować łuk styczny do obu odcinków toru.
- Wykorzystać istniejące widoki GCat „strong” do demonstracji geometrii po sprawdzeniu możliwości symulatora. Każdy nowy zabieg ma osobny przykład. Jeżeli symulator nie odwzorowuje rowka lub zmiennego obciążenia, użyć schematu i opisać granicę modelu. Żadna animacja nie potwierdza braku kolizji.
- Wspólny panel przekazuje materiał, stan, operację, geometrię i źródło. Użytkownik może przejść do katalogu bez parametrów. Automatyczne przekazanie liczb wymaga zgodności warunków i potwierdzonych danych. Zmiana operacji, stanu, średnicy lub zaangażowania unieważnia zależne wyniki. Nie tworzyć osobnej bazy parametrów.
- Testy odbioru obejmują zmianę A → B, 220 HBW → stan nieznany, R6 → R4, Ø8 → Ø12 → Ø16 → Ø8, brak źródła, cofnięcie i reset. Sprawdzić klawiaturę, telefon 320–390 px, zoom 200% i tekst alternatywny podający wszystkie dane zadania. Na końcu uczeń powinien umieć podać wybór, uzasadnienie oraz warunek ponownej weryfikacji.

#### Literatura i katalogi do podpięcia

- [Sandvik Coromant, gatunek GC4425](https://www.sandvik.coromant.com/en-gb/tools/turning-tools/internal-turning-tools/coroturn-pi) — charakterystyka gatunku, bez przenoszenia oprawki wewnętrznej do toczenia zewnętrznego.
- [Sandvik Coromant, Turning Handbook](https://www.sandvik.coromant.com/api/publications/view?fileName=C-1020-18.pdf&url=92df68b7-b8c0-494d-b290-e27f540b5885.pdf) — dobór płytki i warunki pracy.
- [Sandvik Coromant, Milling inside corners](https://www.sandvik.coromant.com/hu-hu/knowledge/milling/milling-inside-corners) — średnica i zaangażowanie w narożu.
- [CoroMill Dura, tabela warunków skrawania](https://cdn.sandvik.coromant.com/files/en-gb/products/coromill-dura/documents/coromill-dura-cutting-data.pdf#page=1) — przykład czytania nagłówka kolumny. Bez przypisania konkretnych nastaw do zaprojektowanego ćwiczenia.

[Powrót do planu](#decyzje) · [Rejestr zadań](#nowe)

---

<a id="raport-07-01"></a>

## Źródło 07.01

**Archiwum · pierwotna karta.** Stosować łącznie z docelowymi lekcjami L01–02 lub L07.

### GCat · 07.01 · Wiór i jego rodzaje

18 grudnia 2026 · [Lekcja](https://gcat.pl/technologia/proces/wior) · [MDX 19f82620](https://github.com/mtkittles/GCat/blob/main/content/technologia/proces/wior.mdx) · order 10 · szkic

#### Najważniejsza zmiana

Zachować pierwsze miejsce w katalogu. Zacząć od obserwacji, dopiero potem wprowadzić model. Dziś przed pierwszą poradą dla tokarza uczeń przechodzi przez bilans cieplny, dwa rachunki i kilka klasyfikacji. Pole „frezowanie” prowadzi do tekstu bez osobnego przykładu frezowania.

**P0 · zabezpieczyć przykład zbierania wióra.** Opis wióra z jednego obrotu nie zawiera polecenia sięgania do maszyny, ale początkujący może próbować oddzielić próbkę w ruchu. Przed rachunkiem i przy pierwszym ostrzeżeniu dodać tekst.

> W przykładzie korzystasz z gotowych danych. Nie chwytaj wióra i nie próbuj odcinać go przy obracającym się przedmiocie. Jeśli wiór oplata detal, zatrzymaj obróbkę zgodnie z instrukcją maszyny. Usuń wióry dopiero po ustaniu ruchu i zabezpieczeniu przed ponownym rozruchem, odpowiednim przyrządem.

#### P1 · gotowy początek i ćwiczenia

> Wiór to materiał oddzielony przez ostrze. Zobacz, czy swobodnie opuszcza strefę skrawania. Długa wstęga może owinąć się wokół wałka i zarysować gotową powierzchnię. Kształt i barwa wióra są wskazówką. Sprawdź również stan ostrza, powierzchnię i wymiar części.

1. **Toczenie stali.** Uzupełnić brakujące B. „A oznacza nieregularną, splątaną wstęgę. B to długi, regularny wiór, który także może utrudniać odprowadzanie. C i D są korzystne w pokazanym przykładzie toczenia stali. Przy E zwróć uwagę na rozprysk i ślady drgań”. Liter nie przenosić na żeliwo i frezowanie. „Obszar się zawęża” zmienić na „w przykładach producenta zwykle się zawęża”. Przy A sprawdź parę posuw–głębokość na wykresie [łamacza](https://gcat.pl/technologia/plytki-iso/lamacze-wiora), zanim zmienisz prędkość.
2. **Frezowanie.** Wstawić „Ząb frezu wchodzi w materiał i z niego wychodzi. Krótki wiór jest tu naturalny. Gdy wióry zalegają w kieszeni, następny ząb może przeciąć je ponownie. Sprawdź odprowadzanie wiórów i ślady na dnie”. Połączyć z [06.03](https://gcat.pl/technologia/obliczenia/grubosc-wiora). Tam wylicza się grubość warstwy przed oddzieleniem. Tutaj mierzy się także powstały wiór.
3. **Wiercenie.** Zachować sześć form. Zmienić „Wiór w wiertle musi wyjść rowkiem” na „Rowek wiórowy odprowadza wiór z otworu”. Podpis „segmentowy” wyjaśnić lokalnie jako odcinek złamanej spirali. Schodki w strukturze wióra z obróbki tytanu opisują inne zjawisko.

#### P1 · korekta wzorów i sprawdzenie liczb

> Porównaj tę samą porcję materiału. Przy stałej gęstości i bez ubytku materiału A₀L₀ = A₁L₁. Stąd ΛA = A₁/A₀ = L₀/L₁. Grubości opisuje Λh = hch/h. Dla przekrojów prostokątnych ΛA = (bch/b)·Λh. Oba współczynniki są równe, gdy szerokość się nie zmienia. Z masy m, gęstości ρ i długości L₁ obliczysz średni przekrój A₁ = m/(ρL₁). Użyj spójnych jednostek, np. g, g/mm³ i mm.

Sama masa i gęstość dają objętość. Dla bch/b = 1,10 i Λh = 2,5 otrzymujemy ΛA = 2,75. Ten kontrprzykład powinien zastąpić zdanie „Wiór krótszy o tyle samo razy jest grubszy”.

- h = 0,20 mm i hch = 0,50 mm → Λh = 2,50, r = 0,40. W modelu ortogonalnym tan φ = r cos γ / (1 − r sin γ). Dla γ = 10° wynik 0,423327 → 22,944° → 23°. Rachunek poprawny. „Z współczynnika” → „Ze współczynnika”. Zamiast „zawsze mniejszy” dać „dla spęczonego wióra o hch > h mamy 0 < r < 1”.
- Ø50 mm → przy pominięciu posuwu πD = 157,080 mm, po podzieleniu przez 63 mm wychodzi 2,4933. Z liczb strony 157/63 = 2,4921. Oba dają 2,5 do jednego miejsca. Podpisać ΛA i zaznaczyć przybliżenie. Dwa niezależne zestawy danych zgadzają się po zaokrągleniu.
- „Większy kąt […] mniejsze odkształcenie” ograniczyć do porównania przy stałym kącie natarcia w typowym zakresie przykładu. Usunąć wniosek o sile i cieple z samego Λ. Kąt ścinania opisać względem kierunku skrawania. Płaszczyzna jest uproszczeniem strefy o pewnej grubości.
- 1,1–1,3 oraz 10–11 odnoszą się u autorów do przekrojów. Oznaczyć je jako przykłady, poza zakresem obecnych suwaków przy stałej szerokości. Oszacowanie ponad 99,5% dotyczy zamiany pracy w ciepło. Tylko część odbiera wiór. Relację temperatur 1,5–2 i częstotliwość odrywania narostu zostawić w rozwinięciu z warunkami źródła. „Pogarsza chropowatość” → „może zwiększyć chropowatość i zmienić wymiar części”.

#### P2 · ilustracje i test przeglądarkowy

W oknie 1363 px odczytano pięć SVG, dwa bloki wzorów i tabelę. Pierwszy rysunek ma pięć oznaczeń. Nazwać trzy główne obszary przed numerowaną legendą. Na drugim rozwinąć α jako kąt przyłożenia i pokazać hch prostopadle do kierunku spływu wióra. Przy narostach dodać podpis, który rozróżnia materiał przywarty i ubytek ostrza. Cztery rysunki postaci wióra zostawić nad tabelą Sumitomo, tabelę schować pod „Inna klasyfikacja”. Słowo „ścinany” ma w tych podziałach różny zakres.

| γ | r | φ z rachunku | Odczyt ze strony | Λh na stronie |
|---|---|---|---|---|
| 10° | 0,40 | 22,94° | 23° | 2,5 |
| 10° | 0,70 | 38,12° | 38° | 1,4 |
| −8° | 0,70 | 32,28° | 32° | 1,4 |
| −8° | 0,25 | 13,45° | 13° | 4,0 |

Sprawdzono rzeczywiste zmiany klawiszami End i Home. Wynik 38° wykracza poza opisany przedział typowy 10–35°. Dopisać „przedział orientacyjny” i przycisk „Wróć do przykładu”. Etykiety dostępne γ i r rozwinąć słownie. Zrzut ekranu przekroczył limit czasu. Pozycja grotów i brak kolizji tekstów wymagają kontroli wizualnej, również przy 320 i 390 px. Testować zawijanie legend, obsługę dotykiem, przewijanie wyłącznie tabeli i powrót fokusu z powiększenia. Nie stwierdzono modelu 3D ani G-kodu. W obecnym symulatorze można pokazać jedno przejście wzdłużne i przejście frezu przez kieszeń. Nie wnioskować o kształcie wióra z samego toru. Programu nie uruchamiano.

#### Weryfikacja

[K. Zaleski, J. Matuszak, Podstawy obróbki ubytkowej](https://bc.pollub.pl/Content/12886/PDF/ubytkowa.pdf#page=43), s. 43–45 i 57–59, wpływ warunków skrawania na wiór, narost i przebieg zużycia. [Sandvik Coromant, Turning Handbook](https://www.sandvik.coromant.com/api/publications/view?fileName=C-1020-18.pdf&url=92df68b7-b8c0-494d-b290-e27f540b5885.pdf#page=9), PDF s. 9, zakres pracy łamacza zależny od posuwu i głębokości. Bilans cieplny w tym samym podręczniku, s. 50–52.

- [MSU ME477](https://www.egr.msu.edu/~pkwon/me477/machining.pdf#page=2), PDF s. 2, model ortogonalny. Kąt natarcia oznaczono tam α, w GCat γ.
- [Mitsubishi Materials C009B, PDF s. 8](https://data.mmc-carbide.com/5916/5837/2554/catalog_c009b_r_technical_data.pdf#page=8) oraz [s. 34](https://data.mmc-carbide.com/5916/5837/2554/catalog_c009b_r_technical_data.pdf#page=34), A–E i wióry z wiercenia.
- [CCOHS, Lathes, s. 2](https://www.ccohs.ca/oshanswers/safety_haz/metalworking/lathes.pdf#page=2), usuwanie wiórów po zatrzymaniu. Nie zweryfikowano niezależnie wydania Sumitomo s. 1245 ani konkretnych stron ćwiczenia Łozaka.

#### Pytania i zatwierdzone decyzje

1. Co otwiera lekcję? A wzór, B sytuacja przy tokarce, C tabela. **B** daje kryterium obserwacji przed teorią.
2. Jak uczyć spęczenia? A jeden symbol, B wyłącznie masa, C dwa ilorazy i warunek równości. **C** usuwa błąd przy zmianie szerokości.
3. Co dodać? A nowy model 3D, B reset suwaków i krótki przykład frezowania, C osobny kalkulator. **B** wykorzystuje działające sterowanie i uzupełnia brak w filtrze.

Dalej · [07.02 Zużycie ostrza](https://gcat.pl/technologia/proces/zuzycie-ostrza).

[Powrót do planu](#decyzje) · [Rejestr zadań](#nowe)

---

<a id="raport-07-02"></a>

## Źródło 07.02

**Archiwum · pierwotna karta.** Stosować łącznie z docelowymi lekcjami L01–02 lub L07.

### GCat · 07.02 · Zużycie ostrza

18 grudnia 2026 · [Lekcja](https://gcat.pl/technologia/proces/zuzycie-ostrza) · [MDX fc7b137c](https://github.com/mtkittles/GCat/blob/main/content/technologia/proces/zuzycie-ostrza.mdx) · order 20 · szkic

#### P1 · zmienić przykład przed publikacją

Największe ryzyko to odczytanie wyniku 24 min jako potwierdzonej trwałości lub czasu bezpiecznej pracy. Dwa pomiary nie wykazują, że oba należą do fazy ustalonej. ISO 3685:1993 na s. 14 wymaga co najmniej pięciu punktów na krzywej i wyklucza wyznaczanie trwałości przez ekstrapolację wykresu zużycia. To istotne, bo lekcja bezpośrednio poprzedza [07.03](https://gcat.pl/technologia/proces/trwalosc-ostrza), gdzie czas ma posłużyć do dalszych obliczeń.

**Rachunek obecny.** (0,18 − 0,08)/(12 − 2) = 0,010 mm/min. Do progu brakuje 0,12 mm. Przy założeniu dokładnie stałego tempa byłoby to kolejne 12 min, razem 24 min. Zachować jedynie pierwsze działanie jako średnie tempo między pomiarami. Pokazać, że późniejszy wzrost może być szybszy.

**Tekst do wstawienia**

> Obserwujesz tę samą krawędź noża tokarskiego. Pasmo zużycia w strefie B jest równomierne. Dla tej próby przyjęto granicę VBB = 0,30 mm. Czas oznacza wyłącznie czas skrawania. Dane są przykładowe.

| Czas skrawania [min] | 2 | 7 | 12 | 17 | 22 |
|---|---:|---:|---:|---:|---:|
| VBB [mm] | 0,08 | 0,13 | 0,18 | 0,24 | 0,32 |

> Granicę osiągnięto między 17. a 22. minutą. Przybliżenie liniowe między sąsiednimi pomiarami daje 17 + (0,30 − 0,24)/(0,32 − 0,24) × 5 = 20,75 min, czyli 20 min 45 s. To oszacowanie na podstawie danych z próby. W produkcji termin wymiany ustala się z uwzględnieniem wymiaru, powierzchni i ryzyka uszkodzenia.

Przykład ilustruje interpolację. Nie jest pełną próbą normową. Dodać test interakcji — po ukryciu ostatniego punktu zamiast wyniku pokazać „Nie zarejestrowano osiągnięcia progu”. Dla trafienia dokładnie w próg zwrócić czas pomiaru. Nie łączyć odczytów sprzed i po zmianie krawędzi.

#### P1 · pomiar i granice zastosowania

- Skrócić dwa wystąpienia 0,3/0,6 mm do jednej ramki. „W badaniu trwałości jednoostrzowego noża tokarskiego przy regularnym zużyciu stosuje się m.in. średnią szerokość pasma w strefie B, VBB = 0,30 mm. Przy zużyciu nieregularnym przykładowym kryterium jest maksymalna szerokość w tej strefie, VBBmax = 0,60 mm. Nie są to dwa kolejne alarmy”. Nie przenosić ich automatycznie na frezy, wiertła ani każdą operację toczenia. Tabela HSS 0,2–1, węgliki 0,3–0,5 i ceramika 0,15–0,3 mm zgadza się z podręcznikiem. Podpisać „Przykłady z literatury, poza kryteriami konkretnej próby”.
- „Mierz w tym samym miejscu” zastąpić przez „Porównuj tę samą strefę tej samej krawędzi. Mierz od pierwotnego położenia głównej krawędzi, prostopadle do niej w płaszczyźnie krawędzi skrawającej. Dla VBB oceń średnią szerokość pasma w B, dla VBBmax znajdź największą. Naroże C i karb N oceniaj oddzielnie”. Zachować tę samą skalę, oświetlenie i orientację zdjęć. Własną obserwację prowadzić po bezpiecznym zatrzymaniu zgodnie z instrukcją maszyny.
- Na przekroju natarcia rozwinąć „położenie, np. KB”. **KT** oznacza największą głębokość krateru, **KM** odległość do miejsca tej głębokości, **KB** sięga do tylnej granicy krateru, **KF** do przedniej. Odległości mierzy się od pierwotnej krawędzi. Dodać linię odniesienia i widok z góry. Wyjaśnić różnicę między VBmax na rysunku a VBBmax w tekście, używając konsekwentnie drugiego dla strefy B.

#### P1 · tolerancja i korekcja

Zdanie o wymianie dopiero po wyjściu z tolerancji zastąpić następująco.

> Przy wykańczaniu kontroluj trend wymiaru. Reaguj, zanim kolejna część przekroczy granicę tolerancji. Sprawdź stan krawędzi i pomiar. Korekcję wprowadzaj według procedury stanowiska. Pękniętej płytki nie kompensuj korektorem.

Dla ilustracyjnego przekroju Δr ≈ 0,30 tan 6° = 0,03153 mm, |Δd| ≈ 0,06306 mm. Wartość 0,06 mm jest poprawna po zaokrągleniu, ale pośrednie 0,032 daje 0,064. Zaokrąglać dopiero na końcu. Ten model zakłada cofnięcie w kierunku promieniowym, stały kąt i brak innych zmian. Średnie VBB nie mierzy wprost cofnięcia naroża. Nie wyprowadzać z niego nastawy sterowania.

> Dla wałka Ø40,000 ±0,025 mm wykonanego początkowo w środku pola pozostaje 0,025 mm do górnej granicy. Jeśli krawędź cofnie się promieniowo o 0,03153 mm, w uproszczonym modelu otrzymamy Ø40,063 mm, o 0,038 mm ponad granicę. Przy wytaczaniu analogiczne cofnięcie zmniejsza średnicę otworu.

Rozróżnić szerokość pola 0,050 mm od odchyłki ±0,050 mm. Zostawić [ISO 286](https://gcat.pl/technologia/proces-technologiczny/tolerancje-iso-286). W tym przykładzie nie ma G-kodu. W obecnym symulatorze GCat planować wyłącznie porównanie dwóch torów X po sprawdzeniu trybu średnicowego. Nie zakładać modelowania zużycia ani obsługi korektorów.

#### P2 · od objawu do kontroli

Po [07.01](https://gcat.pl/technologia/proces/wior) pokazać najpierw osiem form, potem pomiar, mechanizmy i tabelę. Tekst otwierający „Wygląd ostrza podpowiada, co sprawdzić. Najpierw ustal, czy na krawędzi przybyło materiału, czy go ubyło. Porównaj ślad z warunkami obróbki”. Zastąpić „zużycie przyłożenia jest pożądane” przez „Równomierne, stopniowe zużycie powierzchni przyłożenia zwykle łatwiej kontrolować”. „Zużycia nagłego nie opisuje żadna krzywa” → „Dotychczasowy trend VBB może nie zapowiedzieć wykruszenia”.

| Objaw | Treść do tabeli decyzji |
|---|---|
| Pasmo na przyłożeniu | Sprawdź prędkość i skalę zużycia. Zwiększenie posuwu rozważ tylko po potwierdzeniu zbyt małego posuwu w danej aplikacji. |
| Krater | Ubytek na powierzchni natarcia może mieć kilka mechanizmów, w tym dyfuzję. Przy nadmiernej prędkości rozważ jej obniżenie. Usuń sprzeczność między „wyrywaniem” i jedyną reakcją chemiczną. |
| Narost | Przywiera materiał części. Przy odrywaniu może zabrać fragment ostrza. Sprawdź zakres prędkości i geometrię. Nie powtarzaj pełnej definicji z 07.01. |
| Karb | Sprawdź linię głębokości skrawania, umocnienie warstwy i naskórek. Sam ślad nie rozstrzyga przyczyny. |
| Odkształcenie plastyczne | Oceń obciążenie i odporność gatunku na odkształcenie w wysokiej temperaturze. Sama twardość nie wystarcza do doboru. |
| Pęknięcia cieplne | Przy frezowaniu sprawdź cykliczne nagrzewanie i sposób podawania cieczy. Dobierz pracę na sucho lub stabilne chłodzenie do narzędzia i materiału. Usuń bezwarunkową poradę o nadmuchu. |
| Wykruszenie lub pęknięcie | Sprawdź sztywność, bicie, wysięg i wejście w materiał. Większy promień naroża może zwiększyć siłę promieniową przy podatnym wytaczadle. |
| Łuszczenie | Odróżnij promień naroża od zaokrąglenia samej krawędzi. Zalecenie konkretnej zmiany pozostaw przy wybranym gatunku i zastosowaniu po potwierdzeniu katalogowym. |

Dla frezu dodać przykład „Jeden ząb ma wykruszenie, pozostałe są podobnie zużyte. Sprawdź osadzenie i bicie przed zmianą posuwu na ząb”. Dla wiercenia wystarczy odsyłacz do 06.07 i rozróżnienie krawędzi wewnętrznej oraz zewnętrznej w wiertle składanym. Połączyć z istniejącymi lekcjami [Drgania](https://gcat.pl/technologia/proces/drgania) i [Chłodzenie](https://gcat.pl/technologia/proces/chlodzenie).

#### Interfejs i odbiór

W przeglądarce przy 1363 px stwierdzono cztery SVG i dwie tabele. Kliknięcie VBB otwiera definicję VB bez wskazania strefy B. Dodać lokalne objaśnienie „VBB — średnia szerokość pasma zużycia w strefie B [mm]”. Na wykresie „prędkość, temperatura” rozdzielić zmienną osi od komentarza o temperaturze, podpisać charakter jakościowy. W diagramie zaleceń sześć wierszy wobec ośmiu w tabeli. Nagłówek „gatunek” obejmuje „ostrą krawędź”. Zmienić na „gatunek lub geometria” i oznaczyć skrót jako wybór przykładów. Strzałki uzupełnić słowami. Zmienić nagłówek jednostki z wyświetlanego „MM” na „mm”.

Rysunek ośmiu form ma 632 × 920 px w DOM. Na telefonie sprawdzić podział na pojedyncze powiększalne pary, widoczność C/B/N i opis KT. Przy 320 i 390 px wiersz tabeli ma zachować nazwę objawu przy czytaniu zalecenia. Sprawdzić Escape, fokus, dotyk i kontrast w obu motywach. Ocena podpisów i wymiarów oparta na DOM. Bez potwierdzenia kadrowania na zrzucie, testu telefonu, mikroskopu, 3D ani maszyny.

#### Źródła i ograniczenia

- [ISO 3685:1993](https://www.iteh.eu/catalog/standards/iso/0383ad8d-9a6e-4772-ba62-c9ec0fb4d881/iso-3685-1993), pkt 1 i 8, badania trwałości noży tokarskich jednoostrzowych. [Tekst ISO, s. 11–14, rys. 8 i wykresy 9–10](https://normfile.com/iso/ISO%203685-1993%20PDF.pdf#page=17). Wersja angielska. Nie potwierdzono oznaczenia i statusu polskiego wydania PN ani konkretnej publikacji Dobrzyńskiego i Marszałka.
- [Zaleski i Matuszak, Podstawy obróbki ubytkowej](https://bc.pollub.pl/Content/12886/PDF/ubytkowa.pdf#page=57), s. 56–61, wskaźniki, rys. 4.9, kryteria i trwałość wymiarowa. Przeliczenie Δr jest analizą założonego modelu GCat.
- [Mitsubishi Materials C009B](https://data.mmc-carbide.com/5916/5837/2554/catalog_c009b_r_technical_data.pdf#page=51), PDF s. 51, przyczyny i środki zaradcze. [Sandvik, frezowanie na sucho i z cieczą](https://www.sandvik.coromant.com/hu-hu/knowledge/milling/dry-milling-or-with-cutting-fluid), sekcja Thermal cracks, HTML bez paginacji. Nie potwierdzono uniwersalności zmian promienia przy łuszczeniu.

#### Pytania i zatwierdzone decyzje

1. Jak liczyć czas? A ekstrapolacja, B interpolacja pięciu pomiarów obejmujących próg, C usunięcie rachunku. **B** uczy korzystania z pomiarów i granic modelu.
2. Jak uczyć diagnostyki? A mechanizm na początku, B zdjęcie i automatyczna nastawa, C objaw, kontrola i jedna warunkowa zmiana. **C** uwzględnia wiele możliwych przyczyn.
3. Co z wymiarem? A korektor z VBB, B przykład z polem tolerancji i pomiarem, C pominąć. **B** pokazuje różnicę między granicą zużycia a wymaganiem rysunku.

Następny temat · 07.03 Trwałość ostrza. Sprawdzić powiązanie definicji T z pomiarem i założeniami równania Taylora.

[Powrót do planu](#decyzje) · [Rejestr zadań](#nowe)
