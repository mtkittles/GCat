# Przegląd szkiców — Mocowanie

Plik generowany: `npm run przeglad:szkice`. Artykułów w stanie „szkic”: 8. Spis i instrukcja: [README](README.md).

### Ustalanie, mocowanie i podparcie

[Strona](https://gcat.pl/technologia/mocowanie/ustalanie-mocowanie-i-podparcie) · [Edytor](https://gcat.pl/edytor/technologia/mocowanie/ustalanie-mocowanie-i-podparcie) · dodano 2026-12-22 · poziom 1

**Źródła (8)**

- Carr Lane Mfg.: Guide To Locating & Clamping Principles — stopnie swobody, bazowanie 3-2-1, zasady mocowania (strona producenta) — [otwórz](https://www.carrlane.com/engineering-resources/fixture-design-principles/locating-clamping-principles)  
  potwierdza: elementy ustalające wyznaczają położenie przedmiotu, docisk utrzymuje kontakt z nimi; siły skrawania mają iść w oparcia
- Washington State Board for Community and Technical Colleges (SBCTC): Introduction to Machining, rozdz. 9 cz. 2: Manual Vertical Milling Machines (podręcznik otwarty, CC BY 4.0) — [otwórz](https://openwa.pressbooks.pub/machining1/?p=691)  
  potwierdza: szczęka stała daje powierzchnię prostopadłą do podstawy; szczęka ruchoma dociska przedmiot do szczęki stałej
- University of Toronto, Mechanical & Industrial Engineering: Introduction to Machining, Module 2: The Mill (materiał warsztatu wydziałowego) — [otwórz](https://www.mie.utoronto.ca/wp-content/uploads/2016/10/MODULE-2-The-Mill.pdf)  
  potwierdza: podkładki równoległe unoszą przedmiot ponad prowadnice szczęk imadła
- University of Wisconsin–Madison, ECB Shops: Intermediate Training — Mill Part 1: Squaring Flat Stock (instrukcja warsztatu) — [otwórz](https://kb.wisc.edu/engr/teamlab/142546)  
  potwierdza: przedmiot na podkładkach, obrobiona krawędź przy szczęce stałej, po zaciśnięciu dobity młotkiem z miękkim bijakiem
- B. Taylor, Cutting Tool Engineering: The chuck stops here (2020-05-18) — [otwórz](https://ctemag.com/node/35454)  
  potwierdza: opór w uchwycie daje powtarzalne położenie części w osi Z i pomaga zamocować ją prosto w szczękach
- Travers Tool: How To Choose & Use A Work Stop For Your Lathe (poradnik dystrybutora) (2021-11-09) — [otwórz](https://solutions.travers.com/metalworking-machining/turning/how-to-choose-use-a-work-stop-for-your-lathe)  
  potwierdza: opór pozwala wracać z kolejnymi sztukami do tego samego położenia
- L. Luminoso, Canadian Metalworking: Finding the right support in long-part turning (2024-01-04) — [otwórz](https://cimindustry.com/canadianmetalworking/article/metalworking/finding-the-right-support-in-long-part-turning)  
  potwierdza: konik podpiera koniec długiego przedmiotu; kieł obrotowy obraca się razem z przedmiotem
- Haas Automation: Lathe Chatter — Troubleshooting, TG0092 (poradnik serwisowy) — [otwórz](https://www.haascnc.com/service/troubleshooting-and-how-to/troubleshooting/lathe-chatter---troubleshooting.html)  
  potwierdza: niepodparty przedmiot drga; nakiełek wierci się nawiertakiem 60°, żeby kieł dobrze w nim usiadł

**Do sprawdzenia**

- [ ] Wartości liczbowe zgodne ze źródłami (9 miejsc):
  - Obie kostki są mocno zaciśnięte, ale drugą przed zaciśnięciem przesunięto o 1 mm wzdłuż szczęk.
  - Więcej o tym w lekcji Ustalanie według zasady 3-2-1.
  - Kostka ma wymiary 100 × 60 × 40 mm.
  - Załóżmy, że oś otworu leży 20 mm od lewej krawędzi pierwszej kostki.
  - Drugą kostkę przesunięto o 1 mm w prawo.
  - Wiertło trafia w to samo miejsce względem stołu, więc odległość od lewej krawędzi wynosi teraz 19 mm.
  - Przesunięcie kostki w lewo dałoby 21 mm.
  - Nakiełek wierci się nawiertakiem 60°, żeby kieł dobrze w nim usiadł.
  - Zasada 3-2-1 i dobór miejsc styku: Ustalanie według zasady 3-2-1.
- [ ] Rysunki (3): zgodne z tekstem, oznaczenia jak w treści.
- [ ] Język: zrozumiały dla operatora, bez skrótów bez objaśnienia.
- [ ] **Decyzja:** w edytorze pole „Stan” → „Sprawdzony” i „Opublikuj” — albo uwagi do poprawy.

### Ustalanie i mocowanie przedmiotu według zasady 3-2-1

[Strona](https://gcat.pl/technologia/mocowanie/bazowanie-i-mocowanie-przedmiotu) · [Edytor](https://gcat.pl/edytor/technologia/mocowanie/bazowanie-i-mocowanie-przedmiotu) · dodano 2026-12-08 · poziom 2

**Źródła (10)**

- Politechnika Rzeszowska (e-learning): Zasady ustalania przedmiotów do obróbki — podział baz wg PN-83/M-01250 (slajdy wykładu) — [otwórz](https://e-learning.prz.edu.pl/mod/resource/view.php?id=51992)  
  potwierdza: 6 stopni swobody — 3 przesunięcia i 3 obroty; przestalenie zwiększa błąd wykonania partii
- Carr Lane Mfg.: Guide To Locating & Clamping Principles — stopnie swobody, bazowanie 3-2-1, zasady mocowania (strona producenta) — [otwórz](https://www.carrlane.com/engineering-resources/fixture-design-principles/locating-clamping-principles)  
  potwierdza: 12 kierunków ruchu, przeciwne zwroty liczone osobno; 3 podpory na płaszczyźnie głównej, 2 oparcia na drugiej, 1 na końcu — razem 9 stopni, pozostałe 3 blokuje docisk; oparcia na powierzchniach obrobionych, jak najdalej…
- Carr Lane Mfg.: Clamp strap — kalkulator siły docisku łapy (strona producenta) — [otwórz](https://www.carrlane.com/engineering-resources/technical-design-information/clamp-strap)  
  potwierdza: siła docisku łapy z średnicy śruby, momentu dokręcenia, tarcia i proporcji ramion
- Magnetic Products Inc.: Rare Earth Compact Milling Chuck — karta katalogowa i instrukcja (producent) — [otwórz](https://www.zoro.com/static/cms/enhanced_pdf/Magnetic Products Inc_CMCxxSeriesxxMillingxxchuckxxdataxxsheet.pdf)  
  potwierdza: siła trzymania 160 N/cm²; przedmiot musi przechodzić przez bieguny N i S; przy krawędziach płyty siła mniejsza
- SAV: Instrukcja płyty elektropermanentnej SAV 243.40 — siły trzymania (manualslib) — [otwórz](https://www.manualslib.com/manual/3222197/Sav-243-40.html?page=16)  
  potwierdza: siła trzymania prostopadle do płyty; siła ścinająca 15–30% siły trzymania, zależnie od chropowatości; minimalna grubość przedmiotu względem podziałki biegunów
- Eclipse Magnetics: Magnetic workholding brochure — szczelina powietrzna, minimalna grubość przedmiotu (katalog producenta) — [otwórz](https://www.eclipsemagnetics.com/site/assets/files/2396/magnetic_workholding_brochure.pdf)  
  potwierdza: szczelina powietrzna zmniejsza siłę; pełną siłę daje przedmiot o minimalnej grubości; rodzaj materiału zmienia siłę
- Wikipedia: Vacuum table (hasło encyklopedyczne) — [otwórz](https://en.wikipedia.org/wiki/Vacuum_table)  
  potwierdza: ciśnienie atmosferyczne dociska przedmiot i zwiększa tarcie; na poziomie morza do ok. 14 psi; mocuje materiały niemagnetyczne
- CNCCookbook: Total Guide to CNC Router Vacuum Tables (poradnik) — [otwórz](https://s3.amazonaws.com/s3.cnccookbook.com/CCCNCVacuumTable.html)  
  potwierdza: przedmiot zrywa siła boczna i siła do góry; boczną przenosi tarcie
- J. Schmalz GmbH: Vacuum Block CMB-HD — instrukcja: mocowanie do obróbki, siła docisku i tarcia, opory boczne (01, 08/23) — [otwórz](https://media.schmalz.com/MAM_Library/Dokumente/Montageanleitung/30/3030/303001/30300103560/2fa006c75f76_MONT_30.30.01.03560_en-EN.pdf)  
  potwierdza: nie każdą obróbkę da się wykonać z mocowaniem podciśnieniowym; docisk z różnicy ciśnień i pola, tarcie μ · FN, wynik teoretyczny sprawdza się próbą; chłodziwo zmniejsza tarcie; opory boczne przejmują część obciążenia
- Schmalz: Theoretical Holding Force of a Suction Cup — współczynniki tarcia i bezpieczeństwa (strona producenta) — [otwórz](https://www.schmalz.com/en/vacuum-knowledge/the-vacuum-system-and-its-components/system-design-calculation-example/theoretical-holding-force-of-a-suction-cup)  
  potwierdza: μ 0,2–0,3 dla powierzchni mokrych, 0,1–0,3 dla naoliwionych; sprawdzić próbą; współczynnik bezpieczeństwa co najmniej 1,5, przy naoliwionych 2,0 lub więcej

**Do sprawdzenia**

- [ ] Wartości liczbowe zgodne ze źródłami (12 miejsc):
  - Ta lekcja opisuje zasadę 3-2-1 na tej samej kostce 100 × 60 × 40 mm.
  - Oparcie B1 stoi 20 mm od lewego czoła.
  - Przy oparciu B2 został zadzior δ = 0,05 mm, więc kostka obraca się wokół B1.
  - Kontrolowany przekrój to prawe czoło, x = 80 mm od B1.
  - Podpis: Oparcia 12 mm od siebie; Oparcia 60 mm od siebie
  - Zasada 3-2-1 w imadle.
  - W karcie jednej płyty MPI to 160 N/cm².
  - Przy pełnym styku i 50 cm² daje to 8000 N.
  - Dla innej płyty SAV podaje, że siła w bok wynosi 15–30% siły trzymania, zależnie od chropowatości.
  - Na poziomie morza daje to do ok. 14 psi (ok. 0,1 MPa).
  - Załóżmy, że pole efektywne wynosi 30 000 mm², a różnica ciśnień 0,08 MPa.
  - Schmalz podaje dla przyssawek μ = 0,2–0,3 przy powierzchni mokrej i 0,1–0,3 przy naoliwionej.
- [ ] Stanowcze sformułowania — czy źródło je potwierdza, czy złagodzić (1 zdanie):
  - Imadło to nie jedyny przyrząd.
- [ ] Wzory (4): oznaczenia i jednostki jak w źródle, przykład liczbowy przeliczony.
- [ ] Rysunki (3): zgodne z tekstem, oznaczenia jak w treści.
- [ ] Język: zrozumiały dla operatora, bez skrótów bez objaśnienia.
- [ ] **Decyzja:** w edytorze pole „Stan” → „Sprawdzony” i „Opublikuj” — albo uwagi do poprawy.

### Imadło maszynowe

[Strona](https://gcat.pl/technologia/mocowanie/imadlo-maszynowe) · [Edytor](https://gcat.pl/edytor/technologia/mocowanie/imadlo-maszynowe) · dodano 2026-12-08 · poziom 1

**Źródła (10)**

- Kurt Workholding: HDL6 Operating Instruction Manual — płyty szczęk (instrukcja producenta, pobrana z Haas) — [otwórz](https://www.haascnc.com/content/dam/haascnc/ecommerce-assets/setup-manuals/Kurt-HDL6_Manual_2024-05-10.pdf)  
  potwierdza: zawsze mocować przez płyty szczęk; bez nich uszkadza się powierzchnię szczęk, co obniża dokładność i powtarzalność
- Kurt Workholding: DL640 Operating Instructions — zasady mocowania w imadle (instrukcja producenta, manualslib) — [otwórz](https://www.manualslib.com/manual/1019572/Kurt-Dl640.html?page=14)  
  potwierdza: mocować naprzeciw siebie albo z przekładką; tylko rękojeść z kompletu albo klucz dynamometryczny; bez przedłużek i młotka; przy podkładkach dół przedmiotu na wysokości górnej powierzchni szczęki ruchomej albo niżej, ina…
- Kurt Workholding: 3400V Series Vise — tabela siły mocowania od momentu na rękojeści, mocowanie jednostronne (instrukcja producenta) (9.05.2024) — [otwórz](https://www.kurtworkholding.com/wp-content/uploads/2024/05/Kurt-3400V_Manual_2024-05-09.pdf)  
  potwierdza: tabela siły mocowania od momentu na rękojeści: 40 ft-lb — 4650 lb, 50 ft-lb — 6250 lb, 60 ft-lb — 7500 lb (s. 4); przy mocowaniu jednostronnym przedmiot zastępczy po drugiej stronie; gdy potrzeba większej siły — większe…
- CIMCO: CNC Book, Project 1: Install Vise — ustawienie imadła równolegle do osi X czujnikiem (podręcznik) — [otwórz](https://www.cimco.com/docs/cncbook/en/AppxA_Project01.html)  
  potwierdza: lewa śruba mocno, prawa lekko; czujnik na szczęce stałej, przejazd w X, stukanie gumowym młotkiem; dokręcić prawą, potem lewą, sprawdzić ponownie; w ćwiczeniu końcowa kontrola 0,001″ na pełnej szerokości szczęki
- Travers Tool: How to tram a vise on your milling machine (poradnik dystrybutora) — [otwórz](https://solutions.travers.com/how-to-tram-a-vise-on-your-milling-machine)  
  potwierdza: po dokręceniu ponownie przejechać czujnikiem wzdłuż szczęki i sprawdzić, czy imadło się nie przesunęło
- Carr Lane Mfg.: Guide To Calculating Clamping Force — przykład z tarciem, współczynnik bezpieczeństwa (strona producenta) — [otwórz](https://www.carrlane.com/engineering-resources/fixture-design-priciples/clamping-force)  
  potwierdza: przypadek bez oparć — całą siłę skrawania przenosi tarcie; μ = 0,19; współczynnik bezpieczeństwa 2:1; zbyt duża siła szkodzi tak jak zbyt mała
- Enerpac: Workholding Clamping Cylinders — obliczanie siły mocowania z siły skrawania i tarcia (strona producenta) — [otwórz](https://www.enerpac.com/en-US/resources/education/workholding-clamping-cylinders)  
  potwierdza: siła mocowania z siły skrawania i współczynnika tarcia; k = 0,12 dla aluminium w chłodziwie; współczynnik bezpieczeństwa 1,5
- Carr Lane Mfg.: Guide To Locating & Clamping Principles — stopnie swobody, bazowanie 3-2-1, zasady mocowania (strona producenta) — [otwórz](https://www.carrlane.com/engineering-resources/fixture-design-principles/locating-clamping-principles)  
  potwierdza: siły skrawania mają iść w oparcia, a docisk w stronę oparć albo najmocniejszej części przyrządu
- Washington State Board for Community and Technical Colleges (SBCTC): Introduction to Machining, rozdz. 9 cz. 2: Manual Vertical Milling Machines (podręcznik otwarty, CC BY 4.0) — [otwórz](https://openwa.pressbooks.pub/machining1/?p=691)  
  potwierdza: szczęka stała daje powierzchnię prostopadłą do podstawy; szczęka ruchoma dociska przedmiot do szczęki stałej; przedmiot dobija się do podkładek młotkiem z miękkim bijakiem
- University of Wisconsin–Madison, ECB Shops: Intermediate Training — Mill Part 1: Squaring Flat Stock (instrukcja warsztatu) — [otwórz](https://kb.wisc.edu/engr/teamlab/142546)  
  potwierdza: obrobiona krawędź przy szczęce stałej; po zaciśnięciu przedmiot dobity młotkiem z miękkim bijakiem

**Do sprawdzenia**

- [ ] Wartości liczbowe zgodne ze źródłami (6 miejsc):
  - W połowie przejazdu wskazówka wychyla się o 0,03 mm.
  - Wskazania 0,00, +0,03 i 0,00 mm dają rozstęp 0,03 mm mimo zer na końcach.
  - W ćwiczeniu CIMCO podano 0,001 cala, czyli 0,0254 mm na pełnej szerokości szczęki.
  - Warunek 0,020 mm na 100 mm na rysunku jest przyjęty do ćwiczenia.
  - Kostka 100 × 60 × 40 mm z lekcji Ustalanie, mocowanie i podparcie leży na dwóch podkładkach i przylega do szczęki stałej.
  - Przykład (wartości przyjęte do rachunku): składowa 1500 N, współczynnik bezpieczeństwa 2 jak u Carr Lane.
- [ ] Stanowcze sformułowania — czy źródło je potwierdza, czy złagodzić (1 zdanie):
  - Kurt Workholding zaleca mocować zawsze przez płyty szczęk.
- [ ] Wzory (2): oznaczenia i jednostki jak w źródle, przykład liczbowy przeliczony.
- [ ] Rysunki (4): zgodne z tekstem, oznaczenia jak w treści.
- [ ] Język: zrozumiały dla operatora, bez skrótów bez objaśnienia.
- [ ] **Decyzja:** w edytorze pole „Stan” → „Sprawdzony” i „Opublikuj” — albo uwagi do poprawy.

### Uchwyty tokarskie, tuleje zaciskowe i kieł

[Strona](https://gcat.pl/technologia/mocowanie/uchwyty-tokarskie-i-kiel) · [Edytor](https://gcat.pl/edytor/technologia/mocowanie/uchwyty-tokarskie-i-kiel) · dodano 2026-11-29 · poziom 2

**Źródła (13)**

- M. Minton, M. Sullivan (ATS Workholding), Modern Machine Shop: When To Use A Collet Chuck — [otwórz](https://mmsonline.com/articles/when-to-use-a-collet-chuck)  
  potwierdza: uchwyt trzyszczękowy z napędem to standard tokarki CNC; siła odśrodkowa rośnie z kwadratem obrotów i odciąga szczęki, w uchwycie tulejkowym nie ma istotnego wpływu; uchwyt tulejkowy ma węższy zakres średnic, jest dłuższ…
- CNCCookbook: Lathe Workholding — porównanie uchwytów (dokładność, powtarzalność, wygoda) — [otwórz](https://s3.amazonaws.com/s3.cnccookbook.com/MTLatheHolding.htm)  
  potwierdza: uchwyt trzyszczękowy ze szczękami twardymi — mała dokładność i powtarzalność, duża wygoda; ze szczękami miękkimi — duża dokładność i powtarzalność; przy szczękach twardych całą obróbkę w jednym zamocowaniu
- Modern Machine Shop: Accurately Mounting Jaws On Three-Jaw Chucks — [otwórz](https://mmsonline.com/columns/accurately-mounting-jaws-on-three-jaw-chucks)  
  potwierdza: szczęki ustawia się tak, żeby zaciskały przedmiot w połowie skoku; przy szczękach miękkich trzeba uwzględnić materiał zdjęty przy ich toczeniu
- Haas Automation: HJB Jaw Boring Ring — technical details (PDF) — [otwórz](https://www.haascnc.com/content/dam/haascnc/ecommerce-assets/linedrawings/lathe_workholding/lathe-boring-rings/technical-details/(05-0510%20to%2005-0515)%20HJB%20jaw%20boring%20ring%20tech%20details.pdf)  
  potwierdza: pierścień do toczenia szczęk miękkich; zacisk zewnętrzny i wewnętrzny, dokładne ustawienie szczęk
- SCHUNK: ROTA-G — Montage- und Betriebsanleitung (instrukcja uchwytu ręcznego): siła zacisku i siła odśrodkowa wg VDI 3106 — [otwórz](https://www.manualslib.de/manual/838898/Schunk-Rota-G.html?page=14)  
  potwierdza: Fsp = Fspz · Sz, Fsp0 = Ssp · (Fsp ± Fc), Fc = ΣMc · (π · n / 30)², Mc = mB · rs; Sz ≥ 1,5 i Ssp ≥ 1,5 wg VDI 3106; + przy zacisku z zewnątrz, − od wewnątrz; Fsp0 nie większa od siły wybitej na uchwycie; przykład 3000 N…
- SCHUNK: Manual chuck ROTA-S plus 2.0 — Translation of the original manual: siła zacisku, siła odśrodkowa, VDI 3106 i DIN EN 1550 — [otwórz](https://cdn.mscdirect.com/global/images/ProductDataSheet/pds_rota-splus20operatingmanual_manual%20data%20sheet.pdf)  
  potwierdza: siła początkowa Fsp0 na postoju; siła odśrodkowa zmniejsza ją przy zacisku z zewnątrz i zwiększa przy rozprężaniu; siła odśrodkowa najwyżej 67% siły początkowej (DIN EN 1550)
- OPTIMUM Maschinen: Optiturn TU 2506V — instrukcja obsługi: siła odśrodkowa szczęk uchwytu (DIN EN 1550) — [otwórz](https://www.manualslib.de/manual/928968/Optimum-Optiturn-Tu-2506Vb.html?page=116)  
  potwierdza: DIN EN 1550 — siła odśrodkowa najwyżej 67% siły zacisku na postoju; przykład uchwytu K11-125 — 17 kN na postoju, 4,4 kN siły odśrodkowej przy 3800 obr/min, zostaje 12,6 kN
- VDI: VDI 3106 — Ermittlung der zulässigen Drehzahl von Drehfuttern (Backenfuttern) (2004-04) — [otwórz](https://www.din.de/en/wdc-beuth:din21:71770471/toc-9555184/download)  
  potwierdza: tytuł i zakres: wyznaczanie dopuszczalnych obrotów uchwytów szczękowych, statyczna i dynamiczna siła zacisku
- L. Luminoso, Canadian Metalworking: Finding the right support in long-part turning (2024-01-04) — [otwórz](https://cimindustry.com/canadianmetalworking/article/metalworking/finding-the-right-support-in-long-part-turning)  
  potwierdza: przy L/D ponad 2,5 może być potrzebne podparcie (DMG MORI), niektórzy dopuszczają do 5:1; konik podpiera koniec, kieł obrotowy obraca się z przedmiotem i pozwala na większe obroty; podtrzymka przeszkadza w toczeniu zewn…
- J. Cooper, B. DeRuntz: The Relationship Between the Workpiece Extension Length/Diameter Ratio and Surface Roughness in Turning Applications, Journal of Industrial Technology (NAIT) (2007) — [otwórz](https://iastatedigitalpress.com/jtmae/article/14213/galley/12977/view)  
  potwierdza: reguła 3–5:1 przy toczeniu wzdłużnym bez podparcia (Kennametal)
- Sandvik Coromant: Turning tool set-up (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-us/knowledge/general-turning/tool-set-up)  
  potwierdza: krótki wysięg narzędzia przeciw drganiom; podparcie przeciwwrzecionem albo konikiem, jeśli maszyna je ma
- Haas Automation: Lathe Chatter — Troubleshooting, TG0092 (poradnik serwisowy) — [otwórz](https://www.haascnc.com/service/troubleshooting-and-how-to/troubleshooting/lathe-chatter---troubleshooting.html)  
  potwierdza: niepodparty przedmiot drga; przedmiot może się przesuwać w uchwycie przy źle wytoczonych szczękach miękkich, brudzie albo zadziorach
- Haas Automation: M21 / M22 Tailstock Advance/Retract (Optional) — opis kodu M tokarki — [otwórz](https://www.haascnc.com/service/codes-settings.type=mcode.machine=lathe.value=M21.html)  
  potwierdza: M21 i M22 — konik do przodu i do tyłu (opcja); nie używać M21, gdy konik ustawiono ręcznie, bo odjedzie i wróci, a przedmiot może wypaść; docisk ustawia się na zaworach albo w ustawieniu maszyny

**Do sprawdzenia**

- [ ] Wartości liczbowe zgodne ze źródłami (9 miejsc):
  - Tu czujnik dotyka otworu ⌀26, 5 mm od czoła.
  - Skrajne wskazania w pełnym obrocie wynoszą −0,008 mm i +0,012 mm.
  - Rozstęp to 0,020 mm, czyli 20 µm.
  - SCHUNK i OPTIMUM podają za normą DIN EN 1550, że siła odśrodkowa może sięgać najwyżej 67% początkowej siły zacisku.
  - W przykładzie OPTIMUM uchwyt ⌀125 mm zaciska z zewnątrz siłą 17 kN na postoju.
  - Przy 3800 obr/min siła odśrodkowa szczęk wynosi 4,4 kN, więc zostaje 12,6 kN.
  - Kennametal: reguła 3–5:1 dla toczenia wzdłużnego bez podparcia.
  - Wałek ⌀40 × 120 z lekcji o ustalaniu wystaje z uchwytu na 80 mm.
  - Przykład z instrukcji SCHUNK: siła skrawania 3000 N, suma ΣMc = 2,668 kg·m, obroty 1200 obr/min, zacisk z zewnątrz.
- [ ] Wzory (2): oznaczenia i jednostki jak w źródle, przykład liczbowy przeliczony.
- [ ] Rysunki (4): zgodne z tekstem, oznaczenia jak w treści.
- [ ] Język: zrozumiały dla operatora, bez skrótów bez objaśnienia.
- [ ] **Decyzja:** w edytorze pole „Stan” → „Sprawdzony” i „Opublikuj” — albo uwagi do poprawy.

### Złącza oprawki z wrzecionem

[Strona](https://gcat.pl/technologia/mocowanie/zlacza-wrzeciona) · [Edytor](https://gcat.pl/edytor/technologia/mocowanie/zlacza-wrzeciona) · dodano 2026-11-29 · poziom 2

**Źródła (8)**

- Sandvik Coromant (Machinery): Interface choice — moment i zginanie w złączach wrzeciono–oprawka (artykuł w Machinery na podstawie materiałów Sandvik Coromant) — [otwórz](https://www.machinery.co.uk/content/features/interface-choice)  
  potwierdza: stożek 7:24 od 1927 r., w latach 60. rowek chwytaka i trzpień, odmiany MAS-BT, ISO/DIN, CAT-V; wady 7:24 — mała sztywność na zginanie i ograniczone obroty z powodu małej siły zacisku trzpieniem i braku styku czoła; BIG-…
- Sandvik Coromant: Coromant Capto® system – the original (folder) (2010.06) — [otwórz](https://cdn2.sandvik.coromant.com/files/a53b485b-be0f-019d-8100-3f0d1619b9fa/41a1ea28-68bd-444e-a71d-7442975ae940/c-2940-133.pdf)  
  potwierdza: porównanie złączy: 7:24 (ISO 7388/1, DIN 69871) — trzpień i zabieraki; HSK-A — stożek 1:10 ze stykiem czoła, cięgno, zabieraki; Capto — stożek 1:20 ze stykiem czoła, samohamowny, moment przenosi wielokąt, gwintowany otw…
- Meusburger: Tool holder standards — SK (ISO 7388-1/-2), HSK (ISO 12164), PSC (ISO 26623) (strona producenta) — [otwórz](https://www.meusburger.com/da-dk/tool-holders-overview-of-the-most-important-connections)  
  potwierdza: SK wg ISO 7388-1 (dawniej DIN 69871), BT wg ISO 7388-2 (dawniej JIS B 6339) różni się m.in. kołnierzem, rowkiem chwytaka i rowkami zabieraków; zacisk zawsze przez trzpień, gniazdo centruje stożek bez styku czoła; wielko…
- BIG DAISHOWA: BIG-PLUS Dual Contact Spindle System (katalog producenta) — [otwórz](https://catalog.bigdaishowa.com/view/987237610/)  
  potwierdza: wrzeciono i oprawka BIG-PLUS wykonane tak, że szczelina między czołem wrzeciona a kołnierzem zamyka się razem ze stykiem stożka; oprawka standardowa we wrzecionie BIG-PLUS i odwrotnie pracuje, ale bez jednoczesnego styku
- ISO: ISO 12164-1 — Hollow taper interface with flange contact surface — Part 1: Shanks — Dimensions — [otwórz](https://knowledge.bsigroup.com/products/hollow-taper-interface-with-flange-contact-surface-shanks-dimensions)  
  potwierdza: ISO 12164-1:2023 wymienia typy A, AB, C, CB i EB; HSK forma A z rowkowanym kołnierzem do automatycznej wymiany, forma C bez rowka do wymiany ręcznej; moment przez zabieraki na końcu chwytu i tarcie
- DIN: DIN 69893-5 — Kegel-Hohlschäfte mit Plananlage — Teil 5: Form E — Maße und Ausführung (2024-05) — [otwórz](https://www.din.de/en/getting-involved/standards-committees/fws/publications/wdc-beuth:din21:378149482)  
  potwierdza: HSK forma E do szybkoobrotowych wrzecion, moment przenoszony tarciem, wymiana automatyczna
- ISCAR: HSK DIN 69893 (ISO 12164-1) — wymiary chwytów HSK-A i zalety styku stożka i czoła (strona katalogu, PDF) — [otwórz](https://www.iscar.com/eCatalog/Ecat/datafileENM/INFO/1352.pdf)  
  potwierdza: wielkości HSK-A 40, 50, 63, 80, 100 (średnica kołnierza d1); styk stożka i czoła, do obróbki szybkościowej, małe bicie, duża sztywność
- ISO: ISO 26623-1 — Polygonal taper interface with flange contact surface — Part 1: Dimensions and designation of shanks (2020 (wydanie 3)) — [otwórz](https://www.iso.org/standard/72968.html)  
  potwierdza: stożek wielokątny ze stykiem czoła, kołnierz z rowkiem do automatycznej wymiany; zacisk segmentami w rowku albo śrubą centralną; moment przenoszony kształtem

**Do sprawdzenia**

- [ ] Wartości liczbowe zgodne ze źródłami (7 miejsc):
  - Meusburger podaje, że SK opisuje ISO 7388-1 (dawniej DIN 69871), a BT ISO 7388-2 (dawniej JIS B 6339).
  - ISO 12164-1:2023 wymienia typy A, AB, C, CB i EB.
  - Formę E opisuje osobno DIN 69893-5; nie jest tym samym co EB.
  - Wymiary i oznaczenia chwytu opisuje ISO 26623-1.
  - Zapis 7:24 oznacza zmianę średnicy o 7 mm na 24 mm długości.
  - To nie jest kąt 7° ani zmiana promienia o 7 mm.
  - Podpis: Trzy funkcje złącza według Meusburger, BIG DAISHOWA, ISO 12164-1, DIN 69893-5 i Sandvik Coromant
- [ ] Rysunki (2): zgodne z tekstem, oznaczenia jak w treści.
- [ ] Język: zrozumiały dla operatora, bez skrótów bez objaśnienia.
- [ ] **Decyzja:** w edytorze pole „Stan” → „Sprawdzony” i „Opublikuj” — albo uwagi do poprawy.

### Oprawki do narzędzi z chwytem walcowym

[Strona](https://gcat.pl/technologia/mocowanie/oprawki-narzedziowe) · [Edytor](https://gcat.pl/edytor/technologia/mocowanie/oprawki-narzedziowe) · dodano 2026-11-29 · poziom 2

**Źródła (14)**

- Sandvik Coromant: Chuck selection — porównanie oprawek hydraulicznych, termokurczliwych, mechanicznych, ER i Weldon (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-us/knowledge/machine-tooling-solutions/tooling-considerations/chuck-selection)  
  potwierdza: tabela: pewność trzymania i przenoszenie momentu — hydrauliczna i termokurczliwa bardzo dobre, mechaniczna dobre, ER dopuszczalne, Weldon bardzo dobre; termokurczliwa — dobry dostęp, małe bicie, średnia do dużej siła za…
- REGO-FIX: ER standard collets — DIN 6499-B / ISO 15488 (strona produktu) — [otwórz](https://us.rego-fix.com/en/products/collets/standard?system=ER)  
  potwierdza: DIN 6499-B / ISO 15488; chwytu ⌀12,2 mm nie zaciska się w tulejce 12–11 mm; narzędzie możliwie na pełną długość tulejki, nie mniej niż 2/3; montaż tulejki w pierścieniu nakrętki
- REGO-FIX: ER System — ulotka systemu (PDF) — [otwórz](https://us.rego-fix.com/system/files/docs/2026-09/ER_Flyer_ENG.pdf)  
  potwierdza: zakres zacisku 0,5–2,0 mm; bicie TIR tulejki standardowej ≤ 10 µm i ER-UP ≤ 5 µm przy 3 × D; dokładność zależy od korpusu, tulejki i nakrętki; montaż: rowek tulejki w mimośrodowy pierścień nakrętki
- Kennametal: ER Standard Collets • Metric (karta produktu 11ER010M) — [otwórz](https://kennametal.com/hu/en/products/p.er-standard-collets-metric.1025778.html)  
  potwierdza: zakres zacisku ER8 i ER11 0,5 mm, ER16–ER40 1 mm
- SCHUNK: WELDON end mill holders (strona produktu) — [otwórz](https://schunk.com/de/en/tools/toolholder-quickfinder/weldon/c/PGR_4928)  
  potwierdza: chwyt walcowy z boczną płaszczyzną wg DIN 1835 B i DIN 6535 HB, śruba zaciskowa nie pozwala narzędziu obrócić się ani wysunąć
- HAIMER: Tool Holders — katalog, oprawka Weldon (PDF, s. 165) — [otwórz](https://www.haimer.com/shop/catalog/downloads/files/Tool-holders/Tool-holders_US.pdf#page=165)  
  potwierdza: oprawki Weldon wyważane, G2,5 przy 25 000 obr/min albo U < 1 g·mm (SK50: 22 000 obr/min)
- Seco Tools: Tool Holders provide the vital link to Machining productivity (artykuł producenta) (11/2019) — [otwórz](https://www.secotools.com/article/109981)  
  potwierdza: Weldon — sztywna, duży moment, do frezowania zgrubnego, chwyt bez dokładnej współosiowości; hydrauliczna — smukła, małe bicie, rozwiercanie, wiercenie i lekkie frezowanie przy dużych obrotach, wrażliwa na duże siły prom…
- Sandvik Coromant: CoroChuck® 930 — oprawka hydrauliczna wysokiej dokładności (strona produktu) — [otwórz](https://www.sandvik.coromant.com/en-gb/tools/tooling-systems/machining-centres-tooling/corochuck-930)  
  potwierdza: oprawka hydrauliczna zaciskana kluczem dynamometrycznym
- Sandvik Coromant: CoroChuck® 930 — technical specifications (PDF) — [otwórz](https://cdn2.sandvik.coromant.com/files/a53b485b-be0f-019d-8100-3f0d1619b9fa/c23c14bb-94e1-4792-81db-841964ee151c/corochuck-930-92927.pdf)  
  potwierdza: bicie maksymalne 4, 7 i 10 µm przy 2,5 × DC, najwyżej 50 mm, zależnie od wykonania i długości LF; moment badany na chwycie h6
- SCHUNK: TENDO clamping force test piece (strona produktu) — [otwórz](https://schunk.com/in/en/tool-clamping-technology/accessories/spare-parts/tendo-clamping-force-test-piece/c/PGR_5026)  
  potwierdza: sprawdzian wkładany co najmniej na minimalną głębokość zacisku, śruba do oporu; siła zacisku niewystarczająca, gdy sprawdzian da się wyciągnąć dwoma palcami
- HAIMER: Shrink Fit Chuck Standard Version, DIN ISO 7388-1, SK40 (karta produktu) — [otwórz](https://shop.haimer.com/en/Shrink-Fit-Chuck-Standard-Version-DIN-ISO-7388-1-SK40/1-WA-2-051000-3-051010-4-051000-5-051005)  
  potwierdza: chwyt h6, narzędzia z HSS i węglika spiekanego
- ISCAR: Shrink fit — Induction Heating Unit (strona katalogu, PDF) — [otwórz](https://www.iscar.com/eCatalog/Ecat/datafileENM/INFO/2328.pdf)  
  potwierdza: chwyt h6; zakres węglik 3–32 mm, HSS i stal 6–32 mm; rozszerzanie ok. 5–12 s, chłodzenie ok. 30–90 s
- Seco Tools: Power Milling Chucks (artykuł producenta) — [otwórz](https://rc.secotools.com/article/67161)  
  potwierdza: nakrętka z łożyskiem igiełkowym na małym zewnętrznym stożku korpusu, dokręcana do styku z korpusem; bicie do 5 µm przy 3 × d; tulejki redukcyjne 6–25 mm; obróbka zgrubna i wykańczająca; chwyty walcowe i Weldon
- Sandvik Coromant: Milling troubleshooting — drgania, bicie, zużycie (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-gb/knowledge/milling/troubleshooting-milling)  
  potwierdza: bicie narzędzia: zmniejszyć poniżej 0,02 mm, sprawdzić uchwyt i tulejkę

**Do sprawdzenia**

- [ ] Wartości liczbowe zgodne ze źródłami (19 miejsc):
  - Masz dwa frezy o średnicy części skrawającej 10 mm.
  - Jeden ma gładki chwyt ⌀10 mm, drugi chwyt ⌀12 mm ze spłaszczeniem Weldon.
  - Zakres zacisku odczytujesz z oznaczenia konkretnej tulejki, na przykład 12–11.
  - Kennametal podaje zakres 0,5 mm dla ER8 i ER11 oraz 1 mm dla ER16–ER40.
  - REGO-FIX podaje dla swojego systemu zakresy od 0,5 do 2,0 mm.
  - Chwytu ⌀12,2 mm nie zaciśniesz w tulejce 12–11 mm.
  - Producenci oferują jednak wykonania wyważane: HAIMER podaje dla oprawek Weldon klasę G2,5 przy 25 000 obr/min.
  - Cykl nagrzewania zależy od nagrzewnicy: dla urządzenia ISCAR rozszerzanie trwa ok. 5–12 s, a chłodzenie ok. 30–90 s.
  - Seco podaje bicie do 5 µm przy 3 × D oraz zastosowanie do frezowania zgrubnego i wykańczającego.
  - Z tulejkami redukcyjnymi jedna oprawka przyjmuje chwyty od 6 do 25 mm.
  - Tabela: REGO-FIX, tulejka ER standardowa · bicie TIR tulejki · 3 × D · brak danych · nie dotyczy · brak danych · ≤ 10 µm
  - Tabela: REGO-FIX, tulejka ER-UP · bicie TIR tulejki · 3 × D · brak danych · nie dotyczy · brak danych · ≤ 5 µm
  - Tabela: Sandvik Coromant, CoroChuck 930 · bicie maksymalne; obiekt: brak danych · 2,5 × DC, najwyżej 50 mm · DC, oznaczenie z karty · LF ≤ 125 mm · brak danych · 4 µm
  - Tabela: CoroChuck 930 P i S · bicie maksymalne; obiekt: brak danych · 2,5 × DC, najwyżej 50 mm · DC, oznaczenie z karty · LF < 190 mm · brak danych · 7 µm
  - Tabela: CoroChuck 930 P i S · bicie maksymalne; obiekt: brak danych · 2,5 × DC, najwyżej 50 mm · DC, oznaczenie z karty · LF > 190 mm · brak danych · 10 µm
  - Tabela: Seco Tools, Power Milling Chuck · bicie; obiekt: brak danych · 3 × D · brak danych · brak danych · brak danych · do 5 µm
  - Przyjmijmy, że obie karty definiują D jako średnicę tego samego trzpienia kontrolnego ⌀12 mm.
  - Chwytu ⌀12,2 mm nie zaciśniesz w tulejce 12–11 mm.
  - Sandvik Coromant zaleca przy frezowaniu zmniejszyć bicie narzędzia poniżej 0,02 mm, czyli 20 µm, i sprawdzić uchwyt oraz tulejkę.
- [ ] Rysunki (4): zgodne z tekstem, oznaczenia jak w treści.
- [ ] Język: zrozumiały dla operatora, bez skrótów bez objaśnienia.
- [ ] **Decyzja:** w edytorze pole „Stan” → „Sprawdzony” i „Opublikuj” — albo uwagi do poprawy.

### Mocowanie noża tokarskiego i wytaczaka

[Strona](https://gcat.pl/technologia/mocowanie/mocowanie-noza-i-wytaczaka) · [Edytor](https://gcat.pl/edytor/technologia/mocowanie/mocowanie-noza-i-wytaczaka) · dodano 2026-12-22 · poziom 1

**Źródła (9)**

- Project Gutenberg (książka w domenie publicznej): Elementary lathe practice, rozdz. o planowaniu końców wałka — [otwórz](https://gutenberg.org/cache/epub/76925/pg76925-images.html)  
  potwierdza: nóż przy planowaniu zostawia wypukłość przy środku; nóż nad osią nie skrawa w środku, pod osią skrawa źle
- OTMT / Grizzly (instrukcja tokarki stołowej): SC4 Lathe — instrukcja obsługi, ustawienie wysokości noża (s. 23) — [otwórz](https://www.manualslib.com/manual/640479/Otmt-Sc4.html?page=23)  
  potwierdza: ostrze za wysoko albo za nisko zostawia mały występ w środku czoła; planowanie pozwala sprawdzić wysokość ostrza
- Seco Tools: Overcome the ongoing challenges of long-reach machining (03.2019) — [otwórz](https://www.secotools.com/article/89275)  
  potwierdza: wytaczak możliwie krótki, ale sięgający całego otworu; średnica możliwie duża, która mieści się w otworze i zostawia miejsce na wióry
- Sandvik Coromant: Turning tool set-up (strona wiedzy producenta) — [otwórz](https://sandvik.coromant.com/en-gb/knowledge/general-turning/tool-set-up)  
  potwierdza: przy długim wysięgu zalecana długość zamocowania 4 × średnica trzonka; tuleje EasyFix ustawiają wysokość ostrza zatrzaskiem w rowku trzonka
- Sandvik Coromant: Thread turning tool set-up (strona wiedzy producenta) — [otwórz](https://sandvik.coromant.com/en-us/knowledge/threading/thread-turning/thread-turning-tool-set-up)  
  potwierdza: zalecana długość zamocowania 2,5–5 × średnica trzonka, zależnie od konstrukcji wytaczaka
- Sandvik Coromant (Government Veterans): Indexable Boring Bar A16R-SDUCR07, CoroTurn 107 — [otwórz](https://govets.com/sandvik-310-49440597.html)  
  potwierdza: wytaczak A16R-SDUCR 07: trzonek ⌀16, Dmin 20
- ISCAR: Threading Handbook, s. 89: VDI DIN 69880 — [otwórz](https://iscar.com/Catalogs/flipview/reference-user-guides/Threading_Handbook/files/basic-html/page89.html)  
  potwierdza: VDI DIN 69880: szybka wymiana oprawek w głowicy tarczowej, prosty chwyt i styk czołowy kołnierza
- Nova Grup (dystrybutor oprawek): BMT Live — instrukcja montażu oprawki na głowicy — [otwórz](https://ngt.novagrup.ro/userfiles/fdebc878-00d3-420b-9067-cc212a362ef1/prod_files/BMT LIVE INSTRUCTION.pdf)  
  potwierdza: oprawka BMT przykręcona śrubami wprost do głowicy, przed montażem czysta powierzchnia styku
- The Machinist (artykuł gościnny): BMT tool disc & holders (2018-12-15) — [otwórz](https://www.themachinist.in/products/4952/bmt-tool-disc-holders)  
  potwierdza: oprawka BMT przylega do czoła tarczy, cztery śruby i cztery wpusty

**Do sprawdzenia**

- [ ] Wartości liczbowe zgodne ze źródłami (14 miejsc):
  - Przykład pochodzi z tulei z kart noży tokarskich: pręt ⌀40, wysięg 60 mm, nóż CNMG 120408 i wytaczak ⌀16 w otworze ⌀26.
  - D: średnica trzonka, tu 16 mm,
  - H: wymagana głębokość obróbki, tu 30 mm,
  - Dmin: najmniejsza średnica otworu dla danego narzędzia z katalogu, tu 20 mm.
  - Sandvik Coromant podaje dla tulei zalecaną długość zamocowania 4 × D.
  - W poradniku gwintowania ten sam producent podaje 2,5–5 × D, zależnie od konstrukcji wytaczaka.
  - Otwór ma głębokość 30 mm.
  - Odstęp czoła tulei od czoła części przy najgłębszym położeniu ostrza wynosi 5 mm.
  - Wymagany wysięg to więc co najmniej 35 mm.
  - Z karty ustawienia przyjmujemy niezależny warunek Lz ≥ 64 mm.
  - Tabela: A · 35 mm · 2,19 · 64 mm · spełnia oba podane warunki
  - Tabela: B · 47 mm · 2,94 · 52 mm · sięga do dna, ale za krótki odcinek jest zamocowany
  - W obu wariantach L + Lz = 99 mm, bo cały wsunięty odcinek pracuje w tulei.
  - Wysunięcie o 12 mm zwiększa zasięg i zmniejsza długość zamocowania.
- [ ] Rysunki (3): zgodne z tekstem, oznaczenia jak w treści.
- [ ] Język: zrozumiały dla operatora, bez skrótów bez objaśnienia.
- [ ] **Decyzja:** w edytorze pole „Stan” → „Sprawdzony” i „Opublikuj” — albo uwagi do poprawy.

### Bicie i wysięg narzędzia

[Strona](https://gcat.pl/technologia/mocowanie/bicie-i-wysieg) · [Edytor](https://gcat.pl/edytor/technologia/mocowanie/bicie-i-wysieg) · dodano 2026-11-29 · poziom 2

**Źródła (10)**

- BIG DAISHOWA: The One Tenth = 10% Rule and the Effects of Runout (artykuł producenta) — [otwórz](https://www.bigdaishowa.com/node/1498)  
  potwierdza: przy biciu jedno ostrze pracuje więcej, pozostałe mniej; węglik bardziej wrażliwy niż HSS; reguła producenta: 0,0001″ bicia zmienia trwałość o ok. 10%; przy narzędziach 3/4″ i większych 0,0005″ może nie szkodzić, mniejs…
- BIG DAISHOWA: Combat Rising Carbide Costs with Better Tool Holders (artykuł producenta) — [otwórz](https://www.bigdaishowa.com/en/node/1652)  
  potwierdza: frez VHM ⌀10, 4 ostrza: bicie z 0,0006″ do 0,00008″ — droga skrawania dłuższa o ok. 30%
- Sandvik Coromant: Milling troubleshooting — drgania, bicie, zużycie (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-gb/knowledge/milling/troubleshooting-milling)  
  potwierdza: bicie: nierówne zużycie naroży, krótka trwałość, zła powierzchnia; zmniejszyć poniżej 0,02 mm, sprawdzić uchwyt i tulejkę
- Sandvik Coromant: CoroChuck® 930 — oprawka hydrauliczna wysokiej dokładności (strona produktu) — [otwórz](https://www.sandvik.coromant.com/en-gb/tools/tooling-systems/machining-centres-tooling/corochuck-930)  
  potwierdza: bicie oprawki podane w odległości 2,5 × DC
- Seco Tools: Tool Holders provide the vital link to Machining productivity (artykuł producenta) (11/2019) — [otwórz](https://www.secotools.com/article/109981)  
  potwierdza: bicie oprawki termokurczliwej podane przy 3 × D
- Mitsubishi Materials: End milling — Cutting edge classification: średnica a ugięcie (kurs techniczny) — [otwórz](https://www.mmc-carbide.com/permanent/courses/70/cutting-edge-classification.html)  
  potwierdza: ugięcie y = W · ℓ³ / (3 · E · I), I = π · D⁴ / 64, D = (0,7–0,8) · D1; ugięcie odwrotnie proporcjonalne do czwartej potęgi średnicy, dwa razy większa średnica — 1/16; przykład 25 µm → ok. 1,5 µm
- Mitsubishi Materials: End milling — Length of cut: Flute length and overhang (kurs techniczny) — [otwórz](https://www.mmc-carbide.com/permanent/courses/70/length-of-cut.html)  
  potwierdza: ugięcie proporcjonalne do sześcianu wysięgu, dwa razy dłuższy wysięg — 8 razy większe ugięcie, przykład frez HSS 0,2 mm → 1,6 mm; część robocza tylko trochę dłuższa od obrabianej głębokości
- Sandvik Coromant: How to reduce vibration in milling — wysięg, sztywność mocowania, kierunek sił (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-us/knowledge/milling/vibration)  
  potwierdza: najkrótsze narzędzie; przy wysięgu ponad 4 × średnica frezy tłumione
- University of Cambridge, DoITPoMS: Beam deflection during cantilever bending — [otwórz](https://www.doitpoms.ac.uk/tlplib/thermal-expansion/derivation1.php)  
  potwierdza: pręt utwierdzony, siła na końcu: y = F·x²(3L − x)/(6EI), na końcu F·L³/(3EI)
- Sandvik Coromant: Turning application guide — największy zalecany wysięg wytaczaków stalowych, węglikowych i tłumionych (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-gb/turning-appl-guide)  
  potwierdza: wytaczak węglikowy ma ok. 2,5 razy większą sztywność statyczną niż stalowy przy tym samym wysięgu; największy wysięg przy toczeniu: stalowy 4 × BD, węglikowy 6 × BD

**Do sprawdzenia**

- [ ] Wartości liczbowe zgodne ze źródłami (17 miejsc):
  - Czujnik na trzpieniu kontrolnym ⌀12 wskazuje od −0,004 do +0,006 mm podczas jednego pełnego obrotu.
  - Rozstęp wskazań wynosi 0,010 mm, czyli 10 µm.
  - Jeśli przekrój jest idealnie kołowy, osie są równoległe, a jedynym źródłem zmian jest mimośród, to e = 5 µm.
  - Sandvik Coromant przy 2,5 × DC, a Seco Tools przy 3 × D.
  - Sandvik Coromant przy problemach z frezowaniem zaleca zmniejszyć bicie poniżej 0,02 mm.
  - W próbie BIG DAISHOWA frez z węglika ⌀10 mm o czterech ostrzach po zmniejszeniu bicia z 0,0006″ do 0,00008″ (z 15,24 do 2,03 µm) przeszedł drogę dłuższą o około 30%.
  - Współczynnik 0,7–0,8 dotyczy uproszczenia Mitsubishi dla freza; nie przenoś go na wytaczak.
  - Tabela: ⌀10, L 30 → 40 mm · 2,3704× · wzrost o ok. 137%
  - Tabela: ⌀10 i L 30 → ⌀12 i L 40 mm · 1,1431× · wzrost o ok. 14,3%
  - Tabela: ⌀10 → ⌀12 przy stałym L = 40 mm · 0,4823× · spadek o ok. 51,8%
  - Tabela: L 48 → 60 mm, ten sam trzonek · 1,9531× · wzrost o ok. 95,3% przy tym samym utwierdzeniu
  - Przykłady Mitsubishi Materials: frez HSS ugina się o 0,2 mm, a wysięg rośnie dwa razy.
  - Frez z węglika ugina się o 25 µm, a średnica rośnie dwa razy.
  - Sandvik Coromant przy wysięgu ponad 4 × średnicy zaleca frezy tłumione.
  - Wytaczak z węglika ma według tego producenta około 2,5 razy większą sztywność statyczną niż stalowy przy tym samym wysięgu.
  - Orientacyjne wysięgi wytaczaków zależą od konstrukcji i zastosowania: Sandvik Coromant podaje 4 × BD dla stalowych i 6 × BD dla węglikowych.
  - BIG DAISHOWA podaje regułę doświadczalną: każde 0,0001″ (ok. 2,5 µm) bicia zmienia trwałość o około 10%.
- [ ] Wzory (3): oznaczenia i jednostki jak w źródle, przykład liczbowy przeliczony.
- [ ] Rysunki (3): zgodne z tekstem, oznaczenia jak w treści.
- [ ] Język: zrozumiały dla operatora, bez skrótów bez objaśnienia.
- [ ] **Decyzja:** w edytorze pole „Stan” → „Sprawdzony” i „Opublikuj” — albo uwagi do poprawy.
