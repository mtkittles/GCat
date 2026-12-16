# Przegląd szkiców — Tolerancje geometryczne

Plik generowany: `npm run przeglad:szkice`. Artykułów w stanie „szkic”: 6. Spis i instrukcja: [README](README.md).

### Ramka tolerancji, bazy i pole tolerancji

[Strona](https://gcat.pl/pomiar/tolerancje-geometryczne/ramka-tolerancji-i-bazy) · [Edytor](https://gcat.pl/edytor/technologia/tolerancje-geometryczne/ramka-tolerancji-i-bazy) · dodano 2026-12-16 · poziom 2

**Źródła (6)**

- Zbigniew Humienny: Podstawy nowoczesnej metrologii warsztatowej — rozdz. 4: Tolerancje geometryczne GDT/GPS (materiały studiów podyplomowych) (Politechnika Warszawska, 2010) — [otwórz](https://zasobyip2.ore.edu.pl/pl/publications/download/13557)  
  potwierdza: pola ramki od lewej: znak, wartość w mm, bazy główna, druga i trzecia; znak ⌀ — pole walcowe; wymiary teoretycznie dokładne w ramkach; pozycja otworu względem baz A, B, C; zamiana kolejności baz zmienia współrzędne otwo…
- ZEISS: Form and location tolerances (plakat ISO GPS) — [otwórz](https://qualityforum.zeiss.com/migration/images/164_b7bebd63b9157b13a3346b47708107dd.pdf)  
  potwierdza: strzałka na zarysie — powierzchnia albo tworząca, na przedłużeniu wymiaru — oś albo płaszczyzna środkowa; tak samo trójkąt bazy
- ISO: ISO 1101 Geometrical product specifications (GPS) — Geometrical tolerancing — Tolerances of form, orientation, location and run-out — [otwórz](https://www.din.de/de/mitwirken/normenausschuesse/natg/veroeffentlichungen/wdc-beuth:din21:153529563/toc-1898693/download)  
  potwierdza: zakres normy — tolerancje kształtu, kierunku, położenia i bicia
- ISO: ISO 5459:2024 Geometrical product specifications (GPS) — Geometrical tolerancing — Datums and datum systems (wyd. 3, 2024-10) — [otwórz](https://cdn.standards.iteh.ai/samples/87855/beb1d5de3e76428a93a438572d6be272/ISO-5459-2024.pdf)  
  potwierdza: bazy i układy baz; baza główna, druga i trzecia ograniczają kierunek i położenie w ustalonej kolejności
- Politechnika Rzeszowska (slajdy wykładu): Tolerancje geometryczne — wybrane przykłady z normy ISO 1101 (prezentacja Katedry Technik Wytwarzania i Automatyzacji) — [otwórz](https://slidetodoc.com/politechnika-rzeszowska-wydzia-budowy-maszyn-i-lotnictwa-katedra-2/)  
  potwierdza: podział tolerancji na grupy; baza jako teoretycznie idealny element geometryczny; pole płaskości — dwie płaszczyzny równoległe
- Hexagon Manufacturing Intelligence: PC-DMIS 2022.2 Help — How PC-DMIS Solves Datums (2022.2) — [otwórz](https://docs.hexagonmi.com/pcdmis/2022.2/en/helpcenter/mergedProjects/core/geometric_tolerances/How_PC-DMIS_Solves_Datums.htm)  
  potwierdza: tolerancja bez baz nie odbiera stopni swobody, każda kolejna baza odbiera następne

**Do sprawdzenia**

- [ ] Wartości liczbowe zgodne ze źródłami (3 miejsca):
  - Przykłady w tym artykule dotyczą płytki 80 × 50 mm z czterema otworami ⌀6.
  - W tym przykładzie otwór się nie przesunął, a jego współrzędna Y zmieniła się o 0,27 mm.
  - To więcej niż cała tolerancja pozycji ⌀0,2 mm.
- [ ] Rysunki (4): zgodne z tekstem, oznaczenia jak w treści.
- [ ] Język: zrozumiały dla operatora, bez skrótów bez objaśnienia.
- [ ] **Decyzja:** w edytorze pole „Stan” → „Sprawdzony” i „Opublikuj” — albo uwagi do poprawy.

### Tolerancje kształtu

[Strona](https://gcat.pl/pomiar/tolerancje-geometryczne/tolerancje-ksztaltu) · [Edytor](https://gcat.pl/edytor/technologia/tolerancje-geometryczne/tolerancje-ksztaltu) · dodano 2026-12-16 · poziom 2

**Źródła (9)**

- ZEISS: Form and location tolerances (plakat ISO GPS) — [otwórz](https://qualityforum.zeiss.com/migration/images/164_b7bebd63b9157b13a3346b47708107dd.pdf)  
  potwierdza: pola tolerancji: dwie proste albo walec ⌀ (prostoliniowość), dwie płaszczyzny (płaskość), dwa okręgi (okrągłość), dwa walce (walcowość); ocena Gaussa albo strefa minimalna
- Zbigniew Humienny: Podstawy nowoczesnej metrologii warsztatowej — rozdz. 4: Tolerancje geometryczne GDT/GPS (materiały studiów podyplomowych) (Politechnika Warszawska, 2010) — [otwórz](https://zasobyip2.ore.edu.pl/pl/publications/download/13557)  
  potwierdza: znak ⌀ przed wartością — pole walcowe
- Politechnika Rzeszowska (slajdy wykładu): Tolerancje geometryczne — wybrane przykłady z normy ISO 1101 (prezentacja Katedry Technik Wytwarzania i Automatyzacji) — [otwórz](https://slidetodoc.com/politechnika-rzeszowska-wydzia-budowy-maszyn-i-lotnictwa-katedra-2/)  
  potwierdza: grupa tolerancji kształtu — cztery tolerancje bez bazy
- Hexagon: PC-DMIS Help Center — Straightness (2022.2) — [otwórz](https://docs.hexagonmi.com/pcdmis/2022.2/en/helpcenter/mergedProjects/core/geometric_tolerances/Straightness.htm)  
  potwierdza: prostoliniowość osi — średnica najmniejszego walca z linią środkową; prostoliniowość tworzącej — odległość dwóch prostych, liczy się najgorsza linia
- FARO Technologies: How to Evaluate Flatness in GD&T (artykuł producenta) — [otwórz](https://www.faro.com/en/Resource-Library/Article/how-to-evaluate-flatness-in-gd-t)  
  potwierdza: płaszczyzny pola płaskości nie są ustawione względem niczego; płaszczyzna średnia albo strefa minimalna w CMM
- eFunda: GD&T — Cylindrical Specs — [otwórz](https://www.efunda.com/designstandards/gdt/cylindricalspecs.cfm)  
  potwierdza: okrągłość dotyczy każdego przekroju osobno; tolerancja promieniowa, której mikrometr nie sprawdza; obrót w kłach to bicie
- Modern Machine Shop: Approximating Geometry Measurement — [otwórz](https://mmsonline.com/columns/approximating-geometry-measurement)  
  potwierdza: trzy łuki z uchwytu trzyszczękowego i szlifowania bezkłowego; stała średnica w pomiarze dwupunktowym; pryzma 60° i mnożnik 3
- Modern Machine Shop: Size May Matter, But Form Counts Too — [otwórz](https://mmsonline.com/columns/size-may-matter-but-form-counts-too)  
  potwierdza: walcowość łączy okrągłość, prostoliniowość i zbieżność
- Keyence: International Industrial Standards and GD&T — [otwórz](https://www.keyence.com/ss/products/measure-sys/gd-and-t/basic/international.jsp)  
  potwierdza: ISO 8015 — zasada niezależności; ASME Y14.5 — zasada powłoki, wymiar ogranicza też kształt

**Do sprawdzenia**

- [ ] Wartości liczbowe zgodne ze źródłami (6 miejsc):
  - W pryzmie 60° błąd trzech łuków widać trzykrotnie powiększony.
  - Dla zarysu o trzech łukach w pryzmie o kącie 60° odchyłkę liczy się z różnicy wskazań czujnika przy pełnym obrocie:
  - Podpis: Okrągłość z pryzmy 60°, zarys o trzech łukach
  - Przykład (wartości przyjęte do rachunku): wskazania od −0,04 do 0,05 mm, tolerancja okrągłości 0,02 mm.
  - Odchyłka 0,03 mm jest większa od 0,02 mm, więc wałek jest niezgodny.
  - Różnica średnic owalu 0,04 mm oznacza odchyłkę okrągłości 0,02 mm.
- [ ] Stanowcze sformułowania — czy źródło je potwierdza, czy złagodzić (1 zdanie):
  - Trzy punkty zawsze leżą na okręgu i na płaszczyźnie, więc odchyłka wychodzi zero.
- [ ] Wzory (2): oznaczenia i jednostki jak w źródle, przykład liczbowy przeliczony.
- [ ] Rysunki (5): zgodne z tekstem, oznaczenia jak w treści.
- [ ] Język: zrozumiały dla operatora, bez skrótów bez objaśnienia.
- [ ] **Decyzja:** w edytorze pole „Stan” → „Sprawdzony” i „Opublikuj” — albo uwagi do poprawy.

### Tolerancje kierunku

[Strona](https://gcat.pl/pomiar/tolerancje-geometryczne/tolerancje-kierunku) · [Edytor](https://gcat.pl/edytor/technologia/tolerancje-geometryczne/tolerancje-kierunku) · dodano 2026-12-16 · poziom 2

**Źródła (7)**

- Plakat GD&T według DIN EN ISO 1101 (kopia HCMUTE): Geometrical tolerances — tolerance zones (2022) — [otwórz](https://fme.hcmute.edu.vn/Resources/Docs/SubDomain/fme/DIGI_LIB/poster_gd-t_2022_dina0_en.pdf)  
  potwierdza: pola równoległości, prostopadłości i nachylenia osi — walec ustawiony względem bazy, kąt teoretycznie dokładny
- Politechnika Rzeszowska (slajdy wykładu): Tolerancje geometryczne — wybrane przykłady z normy ISO 1101 (prezentacja Katedry Technik Wytwarzania i Automatyzacji) — [otwórz](https://slidetodoc.com/politechnika-rzeszowska-wydzia-budowy-maszyn-i-lotnictwa-katedra-2/)  
  potwierdza: grupa tolerancji kierunku; przykłady pól dla osi względem osi i osi względem płaszczyzny
- ZEISS: Form and location tolerances (plakat ISO GPS) — [otwórz](https://qualityforum.zeiss.com/migration/images/164_b7bebd63b9157b13a3346b47708107dd.pdf)  
  potwierdza: nachylenie — dwie płaszczyzny pod zadanym kątem do bazy; tolerancja kierunku ogranicza także płaskość albo prostoliniowość elementu
- R. Filipowski, Z. Lechniak, J. Zawora: Algorytmy i pomiary odchyłek równoległości i prostopadłości płaszczyzn i prostych w przestrzeni R3 na współrzędnościowej maszynie pomiarowej (2018) — [otwórz](https://yadda.icm.edu.pl/baztech/element/bwmeta1.element.baztech-d3fc71f7-5b24-40f6-acea-b96f6cb27a85/c/Filipowski_Algorytmy_1_2018.pdf)  
  potwierdza: przeliczanie odchyłki z mm/m na długość elementu; pola równoległości i prostopadłości płaszczyzn i osi; punkty bazy daleko od siebie
- GD&T Basics: Angularity — [otwórz](https://app.gdandtbasics.com/symbol/angularity)  
  potwierdza: nachylenie — pole o stałej szerokości w milimetrach; pomiar na liniale sinusowym; kierunek obejmuje płaskość
- FARO Technologies: How to Evaluate Flatness in GD&T (artykuł producenta) — [otwórz](https://www.faro.com/en/Resource-Library/Article/how-to-evaluate-flatness-in-gd-t)  
  potwierdza: pomiar od stołu bez wypoziomowania ocenia równoległość, a nie płaskość
- CNCCookbook: Beginner's Guide to GD&T: Flatness — [otwórz](https://s3.amazonaws.com/s3.cnccookbook.com/GD&T/GD&TFlatness.html)  
  potwierdza: równoległość wymaga bazy, płaskość nie; powierzchnia płaska może być nierównoległa

**Do sprawdzenia**

- [ ] Wartości liczbowe zgodne ze źródłami (6 miejsc):
  - Kąt jest dokładny: 0° przy równoległości, 90° przy prostopadłości i dowolny, zapisany w ramce, przy nachyleniu.
  - Powierzchnia mieszcząca się w polu równoległości 0,05 mm ma też płaskość nie gorszą niż 0,05 mm.
  - Przykład (wartości przyjęte do rachunku): ścianka ma 100 mm wysokości, czujnik przejechał 40 mm i pokazał różnicę 0,01 mm.
  - Tolerancja prostopadłości wynosi 0,02 mm.
  - Podpis: Odchyłka na wysokości 100 mm
  - Odczyt 0,01 mm wyglądał dobrze, ale cała ścianka przekracza tolerancję o 0,005 mm.
- [ ] Wzory (2): oznaczenia i jednostki jak w źródle, przykład liczbowy przeliczony.
- [ ] Rysunki (4): zgodne z tekstem, oznaczenia jak w treści.
- [ ] Język: zrozumiały dla operatora, bez skrótów bez objaśnienia.
- [ ] **Decyzja:** w edytorze pole „Stan” → „Sprawdzony” i „Opublikuj” — albo uwagi do poprawy.

### Tolerancje położenia

[Strona](https://gcat.pl/pomiar/tolerancje-geometryczne/tolerancje-polozenia) · [Edytor](https://gcat.pl/edytor/technologia/tolerancje-geometryczne/tolerancje-polozenia) · dodano 2026-12-16 · poziom 2

**Źródła (9)**

- Plakat GD&T według DIN EN ISO 1101 (kopia HCMUTE): Geometrical tolerances — tolerance zones (2022) — [otwórz](https://fme.hcmute.edu.vn/Resources/Docs/SubDomain/fme/DIGI_LIB/poster_gd-t_2022_dina0_en.pdf)  
  potwierdza: pola pozycji, współosiowości (także z osią wspólną A-B) i symetrii
- Politechnika Rzeszowska (slajdy wykładu): Tolerancje geometryczne — wybrane przykłady z normy ISO 1101 (prezentacja Katedry Technik Wytwarzania i Automatyzacji) — [otwórz](https://slidetodoc.com/politechnika-rzeszowska-wydzia-budowy-maszyn-i-lotnictwa-katedra-2/)  
  potwierdza: grupa tolerancji położenia; współosiowość — walec, symetria — dwie płaszczyzny symetryczne do bazy
- Zbigniew Humienny: Podstawy nowoczesnej metrologii warsztatowej — rozdz. 4: Tolerancje geometryczne GDT/GPS (materiały studiów podyplomowych) (Politechnika Warszawska, 2010) — [otwórz](https://zasobyip2.ore.edu.pl/pl/publications/download/13557)  
  potwierdza: wymiary teoretycznie dokładne w ramkach; pozycja otworu względem baz A, B, C; wymaganie maksimum materiału i wymiar wirtualny MMS − T dla otworu
- Wevolver: True Position in GD&T: Formula, Tolerance Zones, and MMC — [otwórz](https://www.wevolver.com/article/true-position-in-gdt-formula-tolerance-zones-and-mmc)  
  potwierdza: odchyłka pozycji 2·√(Δx² + Δy²); pole walca opisanego na kwadracie większe o 57%
- eFunda: GD&T — Bonus Tolerance — [otwórz](https://www.efunda.com/designstandards/gdt/2D_bonus_tol.cfm)  
  potwierdza: maksimum materiału otworu to najmniejszy otwór; większy otwór daje zapas położenia
- Wevolver: Symmetry GD&T: definition, application and measurement — [otwórz](https://www.wevolver.com/article/symmetry-gdt-definition-application-and-measurement)  
  potwierdza: połowa tolerancji z każdej strony bazy; punkty środkowe par punktów; ASME Y14.5-2018 zastępuje symetrię pozycją
- Keyence: Measuring Coaxiality — [otwórz](https://www.keyence.com/ss/products/measure-sys/gd-and-t/location-tolerance/coaxiality.jsp)  
  potwierdza: pomiar współosiowości na CMM — najpierw walec bazowy, potem mierzony
- ZEISS Quality Forum (wątek użytkowników): CMM runout reading different from hard gaging — [otwórz](https://qualityforum.zeiss.com/topic/22955-cmm-runout-reading-different-from-hard-gaging/)  
  potwierdza: błąd krótkiej bazy rośnie z odległością; baza wspólna z dwóch czopów
- J. Salsbury, Mitutoyo America: ASME Y14.5-2018 (2019) — [otwórz](https://www.mitutoyo.com/webfoo/wp-content/uploads/ASME_Y14.5-2018_Salsbury.pdf)  
  potwierdza: z ASME Y14.5-2018 usunięto współśrodkowość i symetrię

**Do sprawdzenia**

- [ ] Wartości liczbowe zgodne ze źródłami (14 miejsc):
  - Element przesunięty o 0,02 mm potrzebuje więc pola o szerokości 0,04 mm.
  - Przykład (wartości przyjęte do rachunku): otwór ma leżeć w X = 12 i Y = 10 mm.
  - Pomiar dał X = 12,03 i Y = 9,96 mm.
  - Tolerancja pozycji wynosi ⌀0,2 mm.
  - Odchyłka ⌀0,10 mm mieści się w ⌀0,2 mm, więc otwór jest zgodny.
  - Tolerancja ±0,07 mm w X i Y daje pole kwadratowe, którego przekątna ma ok. 0,2 mm.
  - Walec ⌀0,2 opisany na tym kwadracie ma pole większe o 57%.
  - Przyjmuje także otwory przesunięte tylko w jednej osi, np. o 0,09 mm, które kwadrat by odrzucił.
  - Przykład: otwór ⌀6 +0,1/0 z tolerancją pozycji ⌀0,2 Ⓜ, zmierzona średnica 6,06 mm (wartości przyjęte do rachunku).
  - Wymiar wirtualny 5,8 mm to średnica trzpienia, który wejdzie w każdy zgodny otwór.
  - Przy czopie 20 mm i elemencie oddalonym o 150 mm błąd 0,002 mm rośnie do 0,015 mm.
  - Program pokaże współosiowość ⌀0,03 mm na idealnym wałku.
  - Baza wspólna z dwóch czopów, w ramce zapisana jako A–B, zmniejsza ten błąd do ok. 0,002 mm.
  - Norma ASME Y14.5-2018 nie ma już współśrodkowości ani symetrii.
- [ ] Stanowcze sformułowania — czy źródło je potwierdza, czy złagodzić (1 zdanie):
  - Położenie nigdy nie wychodzi mniejsze od kierunku, a kierunek od kształtu.
- [ ] Wzory (3): oznaczenia i jednostki jak w źródle, przykład liczbowy przeliczony.
- [ ] Rysunki (5): zgodne z tekstem, oznaczenia jak w treści.
- [ ] Język: zrozumiały dla operatora, bez skrótów bez objaśnienia.
- [ ] **Decyzja:** w edytorze pole „Stan” → „Sprawdzony” i „Opublikuj” — albo uwagi do poprawy.

### Bicie promieniowe, osiowe i całkowite

[Strona](https://gcat.pl/pomiar/tolerancje-geometryczne/bicie) · [Edytor](https://gcat.pl/edytor/technologia/tolerancje-geometryczne/bicie) · dodano 2026-12-16 · poziom 2

**Źródła (7)**

- Plakat GD&T według DIN EN ISO 1101 (kopia HCMUTE): Geometrical tolerances — tolerance zones (2022) — [otwórz](https://fme.hcmute.edu.vn/Resources/Docs/SubDomain/fme/DIGI_LIB/poster_gd-t_2022_dina0_en.pdf)  
  potwierdza: pola bicia promieniowego, osiowego i całkowitego; pierścień, pasek na walcu, dwa walce, dwie płaszczyzny
- J.A. King (Cross Company): What is the difference between roundness, cylindricity, coaxiality, concentricity, runout and total runout? — [otwórz](https://www.crossco.com/wp-content/uploads/2018/01/Roundness-Cylindricity-Coaxiality-Concentricity-Runout-and-Total-Runout.pdf)  
  potwierdza: bicie łączy okrągłość i położenie osi; dla części okrągłej zostaje samo przesunięcie osi, dla współosiowej sama okrągłość
- Fractory: Total Runout (GD&T) Explained — [otwórz](https://fractory.com/?p=10842)  
  potwierdza: pomiar bicia całkowitego na pryzmach bez zerowania czujnika; bicie całkowite czoła obejmuje płaskość i prostopadłość
- eFunda: GD&T — Cylindrical Specs — [otwórz](https://www.efunda.com/designstandards/gdt/cylindricalspecs.cfm)  
  potwierdza: bicie sprawdza każdy przekrój osobno, całkowite całą długość; pomiar okrągłości w kłach to w rzeczywistości bicie
- Modern Machine Shop: Dimensional Collateral: Do Two Sines Equal a Cosine? — [otwórz](https://mmsonline.com/columns/dimensional-collateral-do-two-sines-equal-a-cosine)  
  potwierdza: mnożniki odczytu czujnika dźwigniowego ustawionego pod kątem
- Politechnika Rzeszowska (slajdy wykładu): Tolerancje geometryczne — wybrane przykłady z normy ISO 1101 (prezentacja Katedry Technik Wytwarzania i Automatyzacji) — [otwórz](https://slidetodoc.com/politechnika-rzeszowska-wydzia-budowy-maszyn-i-lotnictwa-katedra-2/)  
  potwierdza: tolerancje bicia jako osobna grupa z bazą
- ZEISS Quality Forum (wątek użytkowników): CMM runout reading different from hard gaging — [otwórz](https://qualityforum.zeiss.com/topic/22955-cmm-runout-reading-different-from-hard-gaging/)  
  potwierdza: krótka baza powiększa wynik bicia liczony na CMM

**Do sprawdzenia**

- [ ] Wartości liczbowe zgodne ze źródłami (6 miejsc):
  - Oś przesunięta o 0,01 mm raz podnosi powierzchnię o 0,01 mm, a pół obrotu dalej tyle samo ją obniża.
  - Czujnik pokaże 0,02 mm.
  - Przykład (wartości przyjęte do rachunku): mimośród 0,01 mm, okrągłość 0,015 mm, tolerancja bicia 0,05 mm.
  - Na modelu przy tych samych wartościach bicie wynosi ok. 0,03 mm.
  - Przy 30° trzeba go pomnożyć przez 0,87, a przy 10° przez 0,985.
  - Współśrodkowość, którą ASME Y14.5-2018 usunęła, na nowszych rysunkach często zastępuje właśnie bicie albo pozycja.
- [ ] Wzory (2): oznaczenia i jednostki jak w źródle, przykład liczbowy przeliczony.
- [ ] Rysunki (2): zgodne z tekstem, oznaczenia jak w treści.
- [ ] Język: zrozumiały dla operatora, bez skrótów bez objaśnienia.
- [ ] **Decyzja:** w edytorze pole „Stan” → „Sprawdzony” i „Opublikuj” — albo uwagi do poprawy.

### Profil linii i profil powierzchni

[Strona](https://gcat.pl/pomiar/tolerancje-geometryczne/profil) · [Edytor](https://gcat.pl/edytor/technologia/tolerancje-geometryczne/profil) · dodano 2026-12-16 · poziom 3

**Źródła (5)**

- Plakat GD&T według DIN EN ISO 1101 (kopia HCMUTE): Geometrical tolerances — tolerance zones (2022) — [otwórz](https://fme.hcmute.edu.vn/Resources/Docs/SubDomain/fme/DIGI_LIB/poster_gd-t_2022_dina0_en.pdf)  
  potwierdza: profil linii — dwie linie obejmujące okręgi o średnicy t w każdym przekroju; profil powierzchni — dwie powierzchnie obejmujące kule
- ISO: Geometrical product specifications (GPS) — Geometrical tolerancing — Profile tolerancing (2017) — [otwórz](https://webstore.ansi.org/preview-pages/ISO/preview_ISO+1660-2017.pdf)  
  potwierdza: norma o tolerowaniu profilu, uzupełnienie ISO 1101
- Hexagon: PC-DMIS Help Center — Profile of a Surface (2023.1) — [otwórz](https://docs.hexagonmi.com/pcdmis/2023.1/en/helpcenter/mergedProjects/core/geometric_tolerances/Profile_of_a_Surface.htm)  
  potwierdza: wynik jako dwa razy największe odchylenie; pole symetryczne; UZ; ocena z bazami i bez baz; rzadkie punkty zaniżają wynik
- ZEISS Quality Forum (wątek użytkowników): Default profile evaluation doubles my results — why? — [otwórz](https://qualityforum.zeiss.com/topic/19722-default-profile-evaluation-doubles-my-results-why/)  
  potwierdza: wynik podwojony i min/max w raportach różnych programów
- Z. Humienny, P. Zdrojewski: ISO GPS and ASME GD&T standards — differences and similarities (Polska Akademia Nauk, 2023) — [otwórz](https://czasopisma.pan.pl/Content/130314)  
  potwierdza: UZ — znak minus w głąb materiału, plus na zewnątrz; odpowiednik w ASME; różnica na ostrych krawędziach

**Do sprawdzenia**

- [ ] Wartości liczbowe zgodne ze źródłami (5 miejsc):
  - Przykład (wartości przyjęte do rachunku): odchylenia zmierzonych punktów wynoszą od −0,01 do +0,03 mm, tolerancja profilu 0,05 mm.
  - Rozstęp 0,04 mm wygląda na zgodny, ale profil 0,06 mm przekracza tolerancję.
  - Punkt leżący 0,03 mm nad zarysem jest poza polem, które sięga tylko 0,025 mm.
  - Przykład: zapis 0,2 UZ−0,05 daje pole o szerokości 0,2 mm ze środkiem 0,05 mm w głąb materiału.
  - Powierzchnia może leżeć od 0,05 mm nad zarysem do 0,15 mm pod nim.
- [ ] Wzory (2): oznaczenia i jednostki jak w źródle, przykład liczbowy przeliczony.
- [ ] Rysunki (2): zgodne z tekstem, oznaczenia jak w treści.
- [ ] Język: zrozumiały dla operatora, bez skrótów bez objaśnienia.
- [ ] **Decyzja:** w edytorze pole „Stan” → „Sprawdzony” i „Opublikuj” — albo uwagi do poprawy.
