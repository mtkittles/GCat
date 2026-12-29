# Przegląd szkiców — Proces skrawania

Plik generowany: `npm run przeglad:szkice`. Artykułów w stanie „szkic”: 11. Spis i instrukcja: [README](README.md).

### Jak powstaje wiór

[Strona](https://gcat.pl/technologia/proces/powstawanie-wiora) · [Edytor](https://gcat.pl/edytor/technologia/proces/powstawanie-wiora) · dodano 2026-12-19 · poziom 1

**Źródła (9)**

- Kazimierz Zaleski, Marian Łozak: Laboratorium obróbki wiórowej, ściernej i erozyjnej (Politechnika Lubelska, Lublin 1998, ISBN 83-87270-24-5) — [otwórz](https://rock.pollub.pl/bitstreams/104ee67c-cdff-40e1-9c1b-275639a34985/download)  
  potwierdza: strefy odkształceń w obszarze skrawania, płaszczyzna ścinania pod kątem φ; współczynnik spęczenia z przekrojów albo długości
- Kazimierz Zaleski, Jakub Matuszak: Podstawy obróbki ubytkowej (Politechnika Lubelska, Lublin 2016, ISBN 978-83-7947-224-6) — [otwórz](https://bc.pollub.pl//Content/12886/PDF/ubytkowa.pdf)  
  potwierdza: współczynnik spęczenia wióra z przekrojów, dla żeliwa ok. 1,1–1,3, dla aluminium ok. 10–11
- Michigan State University, College of Engineering (slajdy kursu ME 478): Material Removal Processes: Theory of Metal Machining — [otwórz](https://www.egr.msu.edu/~pkwon/me478/machining.pdf)  
  potwierdza: współczynnik grubości wióra r; tg φ = r cos γ / (1 − r sin γ); φ zwykle 10–35°; model Merchanta
- Dr Saqib, King Saud University: Mechanics of Metal Cutting — Lecture 3 — [otwórz](https://faculty.ksu.edu.sa/sites/default/files/lecture-03-mechanics_of_metal_cutting_-_dr_saqib.pdf)  
  potwierdza: założenia modelu ortogonalnego; równanie Merchanta i kąt tarcia β, μ = tg β
- Robert Čep, Miroslav Nešlušan, Branimir Barišić: Chip Formation Analysis during Hard Turning (Strojarstvo 50(6), 337–346, 2008) — [otwórz](https://hrcak.srce.hr/file/63729)  
  potwierdza: toczenie zahartowanej stali 100Cr6 o twardości 62 HRC: wiór segmentowy, cieńszy od warstwy skrawanej
- Canadian Centre for Occupational Health and Safety: Metalworking Machines – Lathes — zasady bezpiecznej pracy — [otwórz](https://www.ccohs.ca/oshanswers/safety_haz/metalworking/lathes.pdf)  
  potwierdza: wióry usuwa się dopiero po zatrzymaniu tokarki, odkurzaczem, szczotką albo zgarniaczem
- F. C. Sousa e Silva, C. G. do Nascimento, L. L. T. Vaughan, F. J. R. Cangue, J. A. G. de Sousa: Monitoring coated carbide tool wear via chip analysis in high-temperature machining (Matéria (Rio de Janeiro), vol. 30, 2025) — [otwórz](https://new.scielo.br/j/rmat/a/5htCdW8FxBBQvkvg54RKgjg/?lang=en)  
  potwierdza: toczenie SAE 304 na sucho płytkami z powłoką TiN: grubość wióra rośnie ze zużyciem ostrza
- Suresh Palanisamy, Stuart D. McDonald, Matthew S. Dargusch: Effects of coolant pressure on chip formation while turning Ti6Al4V alloy (International Journal of Machine Tools and Manufacture 49(9), 739–743, 2009) — [otwórz](https://doi.org/10.1016/j.ijmachtools.2009.02.010)  
  potwierdza: toczenie Ti6Al4V, chłodziwo 6 bar: długość wióra średnio 30 mm przy nowej płytce i 210 mm pod koniec trwałości
- Havva Demirpolat, Rüstem Binali, Abhishek D. Patange, Sujit S. Pardeshi, Sakthivel Gnanasekaran: Comparison of Tool Wear, Surface Roughness, Cutting Forces, Tool Tip Temperature, and Chip Shape During Sustainable Turning of Bearing Steel (Materials 16(12), 4408, 2023) — [otwórz](https://doi.org/10.3390/ma16124408)  
  potwierdza: toczenie stali łożyskowej AISI 52100: kształt wióra zależy od parametrów i sposobu chłodzenia (na sucho, MQL)

**Do sprawdzenia**

- [ ] Wartości liczbowe zgodne ze źródłami (14 miejsc):
  - Dlaczego wiór ma 0,50 mm grubości, skoro ostrze oddziela warstwę o grubości 0,20 mm?
  - Dane z początku lekcji, przyjęte do rachunku: h = 0,20 mm i hch = 0,50 mm.
  - Zaleski i Matuszak podają spęczenie liczone z przekrojów: dla żeliwa około 1,1–1,3, dla aluminium nawet 10–11.
  - Przy toczeniu zahartowanej stali 100Cr6 (62 HRC) Čep i współautorzy opisali wióry cieńsze od warstwy skrawanej.
  - Przyjmij, że wiór jest dwa razy grubszy i o 10% szerszy od warstwy.
  - Wiór ma 45,5% długości warstwy, a nie 50%.
  - Dla danych z tej lekcji (Λh = 2,50) i tej samej szerszej wstęgi wychodzi 36,4%.
  - Gotowe dane: wałek ⌀50 mm, wiór z jednego obrotu ma 63 mm.
  - Gdy wiór jest o 10% szerszy, spęczenie z przekrojów jest większe:
  - Dla r = 0,40 i γ = 10°:
  - Wynik mieści się w zakresie 10–35°, który MSU podaje jako typowy.
  - Dla γ = 10° i przyjętego β = 30°:
  - Wyniki 23° i 35° nie są sprzeczne.
  - Przy toczeniu tytanu Ti6Al4V z chłodziwem pod ciśnieniem 6 bar wydłużał się: średnio z 30 mm przy nowej płytce do 210 mm pod koniec jej trwałości.
- [ ] Wzory (10): oznaczenia i jednostki jak w źródle, przykład liczbowy przeliczony.
- [ ] Rysunki (3): zgodne z tekstem, oznaczenia jak w treści.
- [ ] Język: zrozumiały dla operatora, bez skrótów bez objaśnienia.
- [ ] **Decyzja:** na końcu artykułu „Oznacz jako sprawdzony” (tryb edycji) albo uwagi do poprawy.

### Rodzaje i postacie wiórów

[Strona](https://gcat.pl/technologia/proces/wior) · [Edytor](https://gcat.pl/edytor/technologia/proces/wior) · dodano 2026-11-29 · poziom 1

**Źródła (17)**

- Kazimierz Zaleski, Jakub Matuszak: Podstawy obróbki ubytkowej (Politechnika Lubelska, Lublin 2016, ISBN 978-83-7947-224-6) — [otwórz](https://bc.pollub.pl//Content/12886/PDF/ubytkowa.pdf)  
  potwierdza: wióry odrywane i ścinane (elementowe, schodkowe, ciągłe); narost przy materiałach plastycznych w zakresie prędkości, zrywany z częstotliwością kilku do kilkudziesięciu Hz
- Michigan State University, College of Engineering (slajdy kursu ME 478): Material Removal Processes: Theory of Metal Machining — [otwórz](https://www.egr.msu.edu/~pkwon/me478/machining.pdf)  
  potwierdza: wiór nieciągły, ciągły, ciągły z narostem, segmentowy i warunki ich powstawania
- Sandvik Coromant: Wear on cutting edges — formy zużycia ostrza i ich przyczyny (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-gb/knowledge/materials/wear-on-cutting-edges)  
  potwierdza: narost przez zgrzewanie wióra z płytką, materiały skłonne do adhezji, mała prędkość sprzyja narostowi
- Sumitomo Electric Hardmetal: General Catalog 2025–2026 — Technical Guidance: Chip Control and Countermeasures, Turning Edition — [otwórz](https://online.flippingbook.com/view/410142785/1245/)  
  potwierdza: rodzaje powstawania wióra: ciągły (flowing) — wiór ciągły, dobra powierzchnia, toczenie stali i stopów lekkich; ścinany (shearing) — wiór ścinany i oddzielany pod kątem ścinania, stal i stal nierdzewna przy małej prędko…
- Mitsubishi Materials: Chip control for turning — warunki łamania wióra przy toczeniu stali (typy A–E), wpływ prędkości i chłodziwa (informacja techniczna producenta) — [otwórz](https://mitsubishicarbide.net/contents/mhg/ru/html/product/technical_information/information/kirikuzu.html)  
  potwierdza: typy wióra A–E przy toczeniu stali; większa prędkość zawęża obszar łamania wióra; chłodziwo zmienia obszar łamania
- Sandvik Coromant: How to achieve good component quality in turning — wiór, kąt przystawienia, chropowatość, płytki wiper (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-gb/knowledge/general-turning/how-to-achieve-good-component-quality-in-turning)  
  potwierdza: trzy sposoby łamania wióra: samoczynnie, o narzędzie, o przedmiot
- Mitsubishi Materials: Drill features and specification — drilling chips: rodzaje wiórów przy wierceniu (informacja techniczna producenta) — [otwórz](https://www.mitsubishicarbide.net/contents/mhg/de/html/product/technical_information/information/drill_terminology_chips.html)  
  potwierdza: wióry przy wierceniu: stożkowy spiralny (materiał ciągliwy, mały posuw), długi (owija się wokół wiertła), wachlarzowy (duży posuw), segmentowy (dobre odprowadzenie), zygzakowaty (zapycha rowki), igłowy (drgania albo mat…
- Sandvik Coromant: Milling troubleshooting — drgania, bicie, zużycie (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-gb/knowledge/milling/troubleshooting-milling)  
  potwierdza: ponowne skrawanie wiórów przy rowkach i kieszeniach, zwłaszcza głębokich; pomaga skierowane chłodziwo albo sprężone powietrze
- Canadian Centre for Occupational Health and Safety: Metalworking Machines – Lathes — zasady bezpiecznej pracy — [otwórz](https://www.ccohs.ca/oshanswers/safety_haz/metalworking/lathes.pdf)  
  potwierdza: wióry usuwa się dopiero po zatrzymaniu tokarki, odkurzaczem, szczotką albo zgarniaczem
- Mitsubishi Materials: Advanced workpiece materials — kurs e-learningowy producenta, rozdziały Classification i Group P…Group H — [otwórz](https://www.mmc-carbide.com/permanent/courses/78/classification.html)  
  potwierdza: opis wióra w grupach materiałów: stal ciągły, żeliwo szare łamliwe, żeliwo sferoidalne ciągły, stal nierdzewna ciągły
- Chun Liu, Min Wan, Weihong Zhang, Yun Yang: Chip Formation Mechanism of Inconel 718: A Review of Models and Approaches (Chinese Journal of Mechanical Engineering 34:34, 2021) — [otwórz](https://link.springer.com/article/10.1186/s10033-021-00552-9)  
  potwierdza: Inconel 718: wióry segmentowe w szerokim zakresie prędkości i posuwów, przy małej prędkości i posuwie wiór ciągły
- Robert Čep, Miroslav Nešlušan, Branimir Barišić: Chip Formation Analysis during Hard Turning (Strojarstvo 50(6), 337–346, 2008) — [otwórz](https://hrcak.srce.hr/file/63729)  
  potwierdza: toczenie 100Cr6 o twardości 62 HRC: wióry segmentowe, cienkie i długie, przy mniejszej prędkości słabsza segmentacja
- University of Cambridge, Phase Transformations Group: Oxide on Steel and Tempering Colours — [otwórz](https://www.phase-trans.msm.cam.ac.uk/2008/Oxide/Oxide.html)  
  potwierdza: barwy nalotowe stali jako interferencja światła w cienkiej warstwie tlenku, zależna od grubości warstwy
- H. Klippel, S. Süssmaier, M. Kuffa, K. Wegener (ETH Zürich, IWF): Dry Cutting Experiments Database Ti6Al4V and Ck45 (arXiv 2209.04197) — [otwórz](https://arxiv.org/pdf/2209.04197)  
  potwierdza: Ck45, skrawanie na sucho: temperatura wióra oszacowana z barwy, ok. 200–360 °C
- S. Kesriklioglu: Ineffectiveness of flood cooling in reducing cutting temperatures during continuous machining (International Journal of Advanced Manufacturing Technology 122, 3957–3968, 2022) — [otwórz](https://link.springer.com/article/10.1007/s00170-022-10093-7)  
  potwierdza: barwa wióra może nie być wiarygodnym wskaźnikiem temperatury skrawania
- Luca Pagani, Paolo Parenti, Salvatore Cataldo, Paul J. Scott, Massimiliano Annoni: Indirect cutting tool wear classification using deep learning and chip colour analysis (International Journal of Advanced Manufacturing Technology 111, 1099–1114, 2020) — [otwórz](https://doi.org/10.1007/s00170-020-06055-6)  
  potwierdza: toczenie 25CrMo4: klasyfikacja zużycia ostrza z barwy wióra; barwa mocno zależy od materiału i parametrów, metoda dla stabilnej produkcji
- Shao-Hsien Chen, Zhi-Rong Luo: Study of using cutting chip color to the tool wear prediction (International Journal of Advanced Manufacturing Technology 109, 823–839, 2020) — [otwórz](https://doi.org/10.1007/s00170-020-05354-2)  
  potwierdza: frezowanie czołowe stali nierdzewnej na formy: barwa wióra przesuwa się wraz ze zużyciem ostrza

**Do sprawdzenia**

- [ ] Wartości liczbowe zgodne ze źródłami (2 miejsca):
  - Tabela: H · 100Cr6, 62 HRC · segmentowy, cienki i długi
  - W badaniach skrawania stali Ck45 na sucho z barwy oszacowano temperaturę wióra na około 200–360 °C (ETH Zürich).
- [ ] Stanowcze sformułowania — czy źródło je potwierdza, czy złagodzić (1 zdanie):
  - Usuń wióry odpowiednim przyrządem, nigdy gołymi rękami, dopiero gdy ustanie ruch, a maszyna jest zabezpieczona przed ponownym rozruchem.
- [ ] Rysunki (4): zgodne z tekstem, oznaczenia jak w treści.
- [ ] Język: zrozumiały dla operatora, bez skrótów bez objaśnienia.
- [ ] **Decyzja:** na końcu artykułu „Oznacz jako sprawdzony” (tryb edycji) albo uwagi do poprawy.

### Siły skrawania

[Strona](https://gcat.pl/technologia/proces/sily-skrawania) · [Edytor](https://gcat.pl/edytor/technologia/proces/sily-skrawania) · dodano 2026-12-19 · poziom 2

**Źródła (17)**

- Kistler: Cutting forces in turning operations (strona producenta siłomierzy) — [otwórz](https://www.kistler.com/NL/de/zerspankraefte-beim-drehen/C00000103)  
  potwierdza: Fc styczna i zwykle największa, poza toczeniem na twardo; wypadkowa jako suma wektorowa Fc, Ff i Fp
- Edmund Isakov: Calculated forces when turning (Cutting Tool Engineering, 2/2013) — [otwórz](https://ctemag.com/?p=97466)  
  potwierdza: stal 4140, obróbka zgrubna: posuwowa 0,43–0,44, promieniowa 0,17–0,19 siły stycznej
- Kazimierz Zaleski, Marian Łozak: Laboratorium obróbki wiórowej, ściernej i erozyjnej (Politechnika Lubelska, Lublin 1998, ISBN 83-87270-24-5) — [otwórz](https://rock.pollub.pl/bitstreams/104ee67c-cdff-40e1-9c1b-275639a34985/download)  
  potwierdza: strefy odkształceń w obszarze skrawania
- Janez Gradišek, Martin Kalveram, Klaus Weinert: Mechanistic identification of specific force coefficients for a general end mill (International Journal of Machine Tools & Manufacture 44, 401–414, 2004) — [otwórz](https://web.fs.uni-lj.si/lasin/www/~gradisek/gradisek2004.pdf)  
  potwierdza: siły styczna, promieniowa i osiowa zęba; współczynniki dla AlMgSi0,5 i freza ⌀8
- Mitsubishi Materials: General Drilling Knowledge — kurs e-learningowy producenta — [otwórz](https://www.mmc-carbide.com/permanent/courses/68/general-drilling-knowledge.html)  
  potwierdza: ścin daje 50–70% siły osiowej; przy osi kąt natarcia jest ujemny
- Sandvik Coromant: How to achieve good component quality in turning — wiór, kąt przystawienia, chropowatość, płytki wiper (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-gb/knowledge/general-turning/how-to-achieve-good-component-quality-in-turning)  
  potwierdza: kąt przystawienia bliski 90° kieruje siły osiowo i ogranicza zginanie przedmiotu
- Sandvik Coromant: Entering angle and chip thickness in milling — kąt przystawienia i grubość wióra przy frezowaniu (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-us/knowledge/milling/entering-angle-and-chip-thickness)  
  potwierdza: mniejszy kąt przystawienia daje większe siły osiowe; 90° nie obciąża przedmiotu osiowo
- Sandvik Coromant: How to reduce vibration in milling — wysięg, sztywność mocowania, kierunek sił (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-us/knowledge/milling/vibration)  
  potwierdza: cienkie ścianki — duży kąt przystawienia
- H. Klippel, S. Süssmaier, M. Kuffa, K. Wegener (ETH Zürich, IWF): Dry Cutting Experiments Database Ti6Al4V and Ck45 (arXiv 2209.04197) — [otwórz](https://arxiv.org/pdf/2209.04197)  
  potwierdza: model Kienzlego Fc = kc1.1 · b · h^(1−mc): siła rośnie liniowo z szerokością warstwy, z grubością potęgowo
- A. P. Starostin, V. F. Pegashkin: Non-rigid shaft processing with pre-emphasis of tool trajectory on CNC machines (Journal of Physics: Conference Series 1515, 022067, 2020) — [otwórz](https://elar.urfu.ru/bitstream/10995/92614/1/10.1088-1742-6596-1515-2-022067.pdf)  
  potwierdza: smukły wałek w kłach odsuwa się od noża, średnica rośnie, powstaje baryłka; wpływ podatności konika i wrzeciennika
- Mohanad Kadhim Mejbel, Isam Tareq Abdullah, Nabil Kadhim Taieh: Thin Wall Manufacturing Improvement using Novel Simultaneous Double-Sided Cutter Milling Technique (International Journal of Automotive and Mechanical Engineering 19(1), 9519–9529, 2022) — [otwórz](https://journal.ump.edu.my/ijame/article/download/6572/1758)  
  potwierdza: cienka ścianka ugina się, po odejściu freza wraca i zostaje nadmiar materiału
- Kistler: Rotating dynamometers: piezo vs. strain gauge technology (strona producenta) — [otwórz](https://www.kistler.com/DE/en/rotating-dynamometers-piezo-vs.-strain-gauge-technology/C00000576)  
  potwierdza: próbkowanie 10 000 Hz w siłomierzach piezoelektrycznych i zwykle 1500–2500 Hz w tensometrycznych
- Wandong Song, Jingjie Zhang, Guangchun Xiao, Mingdong Yi, Zhaoqiang Chen, Li Wang, Jun Chen, Chonghai Xu: Accurate Cutting-Force Measurement with Smart Tool Holder in Lathe (Sensors 23(9), 4419, 2023) — [otwórz](https://pmc.ncbi.nlm.nih.gov/articles/PMC10181587)  
  potwierdza: czujnik piezoelektryczny nie mierzy dokładnie siły stałej; tensometry do sygnałów o małej częstotliwości
- Dr Saqib, King Saud University: Mechanics of Metal Cutting — Lecture 3 — [otwórz](https://faculty.ksu.edu.sa/sites/default/files/lecture-03-mechanics_of_metal_cutting_-_dr_saqib.pdf)  
  potwierdza: koło sił Merchanta: F, N, Fs, Fn z sił Fc i Ft oraz kątów natarcia i ścinania; μ = tg β
- Mitsubishi Materials: End milling — Cutting edge classification: średnica a ugięcie (kurs techniczny) — [otwórz](https://www.mmc-carbide.com/permanent/courses/70/cutting-edge-classification.html)  
  potwierdza: ugięcie pręta utwierdzonego, y = W · l³ / (3 · E · I)
- ISCAR: Milling Applications and Cutter Basics Guide — symbole, geometria freza, podziałka kątowa — [otwórz](https://www.iscar.com/Catalogs/Publication/english_1/Milling_Applications_and_Cutter_Basics_Guide/Milling_Applications_and_Cutter_Basics_Guide.pdf)  
  potwierdza: kierunek i kąt linii śrubowej wpływają na siłę osiową, która wciska frez we wrzeciono albo go wyciąga; składowe Ft, Fr i Fa
- Bianco Gianfranco (strona producenta): Basic of milling — [otwórz](https://www.biancogianfranco.com/Agg%20Area%20UK/Milling%20cutters/%282%29%20-%20Basic%20of%20milling.pdf)  
  potwierdza: zgodny kierunek cięcia i linii śrubowej: siła osiowa wyciąga frez z gniazda wrzeciona

**Do sprawdzenia**

- [ ] Wartości liczbowe zgodne ze źródłami (8 miejsc):
  - Dla danych przyjętych do rachunku, 400 N, 300 N i 0 N, wychodzi 500 N, a nie 700 N:
  - Toczenie: kąt bliski 90° kieruje siłę wzdłuż osi i ogranicza zginanie wałka (Sandvik Coromant).
  - Kąt 90° prawie nie obciąża przedmiotu wzdłuż osi, dlatego stosuje się go przy cienkich ściankach i dnach.
  - Przykład z grafiki, dane przyjęte do rachunku: F = 100 N, L = 40 mm, d = 10 mm, E = 210 000 N/mm².
  - Podpis: Moment bezwładności; Ugięcie, około 20,7 µm
  - W oprawkach obrotowych Kistler podaje dla niego zwykle 1500–2500 próbek na sekundę, a dla własnych piezoelektrycznych 10 000.
  - Dla danych z grafiki o posuwie: kc1 = 1500 N/mm², mc = 0,29, b = 2 mm i h = 0,2 mm.
  - Dla danych z grafiki i γ = 10°:
- [ ] Stanowcze sformułowania — czy źródło je potwierdza, czy złagodzić (2 zdania):
  - To jedna z możliwych przyczyn, a nie jedyna.
  - Zawsze ustal, czy rysunek pokazuje siły na narzędzie, czy na przedmiot.
- [ ] Wzory (8): oznaczenia i jednostki jak w źródle, przykład liczbowy przeliczony.
- [ ] Rysunki (10): zgodne z tekstem, oznaczenia jak w treści.
- [ ] Język: zrozumiały dla operatora, bez skrótów bez objaśnienia.
- [ ] **Decyzja:** na końcu artykułu „Oznacz jako sprawdzony” (tryb edycji) albo uwagi do poprawy.

### Ciepło i temperatura przy skrawaniu

[Strona](https://gcat.pl/technologia/proces/cieplo-i-temperatura) · [Edytor](https://gcat.pl/edytor/technologia/proces/cieplo-i-temperatura) · dodano 2026-12-19 · poziom 2

**Źródła (17)**

- Kazimierz Zaleski, Jakub Matuszak: Podstawy obróbki ubytkowej (Politechnika Lubelska, Lublin 2016, ISBN 978-83-7947-224-6) — [otwórz](https://bc.pollub.pl//Content/12886/PDF/ubytkowa.pdf)  
  potwierdza: ponad 99,5% pracy skrawania zamienia się w ciepło; źródła i odbiorcy ciepła; temperatura na natarciu 1,5–2 razy wyższa niż na przyłożeniu
- F. Akbar, P. T. Mativenga, M. A. Sheikh: An evaluation of heat partition in the high-speed turning of AISI/SAE 4140 steel with uncoated and TiN-coated tools (Proc. IMechE Part B 222(7), 759–771, 2008) — [otwórz](https://core.ac.uk/download/74189554.pdf)  
  potwierdza: stal 4140, węglik: udział ciepła płynącego do narzędzia zmienia się z prędkością i powłoką
- Seco Tools: Managing thermal loads in milling processes (strona producenta) — [otwórz](https://www.secotools.com/article/managing_thermal_loads_in_milling_processes)  
  potwierdza: toczenie ciągłe grzeje równomiernie, przy frezowaniu ostrze na przemian nagrzewa się i stygnie; wiór odbiera większość ciepła
- Sandvik Coromant: Precision coolant advantages for machining aerospace materials (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-us/industry-solutions/aerospace/aero-knowledge/precision-coolant-advantages-for-aerospace)  
  potwierdza: prędkość skrawania wpływa na temperaturę bardziej niż inne czynniki
- Sandvik Coromant: How to apply coolant and cutting fluid in turning — chłodziwo precyzyjne nad i pod płytką, obróbka na sucho (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-gb/knowledge/general-turning/how-to-apply-coolant-and-cutting-fluid-in-turning)  
  potwierdza: różnica między zwykłym zalewaniem a chłodziwem precyzyjnym kierowanym na strefę skrawania od strony natarcia
- Sandvik Coromant: Precision coolant advantages for machining aerospace materials (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-gb/industry-solutions/aerospace/aero-knowledge/precision-coolant-advantages-for-aerospace)  
  potwierdza: strumień tworzy klin hydrauliczny między płytką a wiórem, skraca styk i obniża temperaturę
- Scott Smith, Bethany A. Woody, David A. Tursky, William E. Barkman: Measurement of Tool Temperature Using Thermal Imaging in Interrupted Cut Turning (ASME MSEC2009-84243, 2009) — [otwórz](https://impact.ornl.gov/en/publications/measurement-of-tool-temperature-using-thermal-imaging-in-interrup/)  
  potwierdza: temperatura styku w toczeniu ciągłym rośnie i potem się utrzymuje
- Piotr Cichosz, Paweł Karolczak, Kamil Waszczuk: Review of Cutting Temperature Measurement Methods (Materials 16(19), 6365, 2023) — [otwórz](https://pmc.ncbi.nlm.nih.gov/articles/PMC10573455)  
  potwierdza: termopary naturalne i sztuczne, pirometria i termowizja: co mierzą i skąd biorą się błędy
- Thejas T. Menon, Viswanathan Madhavan: Infrared Thermography of the Chip-Tool Interface through Transparent Cutting Tools — [otwórz](https://www.nist.gov/publications/infrared-thermography-chip-tool-interface-through-transparent-cutting-tools)  
  potwierdza: obserwacja styku wióra z narzędziem przez przezroczyste ostrze
- ISO: Geometrical product specifications (GPS) — Standard reference temperature for the specification of geometrical and dimensional properties (4, 2022) — [otwórz](https://standards.iteh.ai/catalog/standards/iso/2b58e35d-b8a2-43ab-a3d2-0d321e6abe99/iso-1-2022)  
  potwierdza: temperatura odniesienia wymiarów 20 °C
- MFGRobots (zestawienie danych): C45 (1.0503) material data — [otwórz](https://www.mfgrobots.com/Article/material/metal/37902.html)  
  potwierdza: C45: gęstość, przewodność, ciepło właściwe, rozszerzalność
- Swiss Steel Group: Datasheet 1.4301 (X5CrNi18-10) — [otwórz](https://www.swisssteel-group.com/content-media/documents/Data-Sheets/Stainless-Steel/Datenblatt_4301_UK.pdf)  
  potwierdza: 1.4301: gęstość, przewodność, ciepło właściwe, rozszerzalność
- MFGRobots (zestawienie danych): EN-GJL-250 (EN-JL1040) material data — [otwórz](https://www.mfgrobots.com/Article/material/metal/39356.html)  
  potwierdza: EN-GJL-250: przewodność, ciepło właściwe, rozszerzalność
- Kippwerk: EN-GJL-250 (strona materiału) — [otwórz](https://www.kippwerk.de/en/en-gjl-250)  
  potwierdza: EN-GJL-250: gęstość
- Hydro: Alloy data sheet EN AW-6082 — [otwórz](https://hydro.com/globalassets/08-about-hydro/hydro-worldwide/austria/nenzing/alloy-data-sheets/hydro-en-aw-6082.pdf)  
  potwierdza: EN AW-6082 T6: gęstość, przewodność, ciepło właściwe, rozszerzalność
- Special Metals: INCONEL alloy 718 — technical bulletin — [otwórz](https://aerospacemetals.com/wp-content/uploads/2023/08/Special-Metals-INCONEL%C2%AE-Alloy-718.pdf)  
  potwierdza: Inconel 718: gęstość, przewodność, ciepło właściwe, rozszerzalność
- Lucefin Group: 100Cr6 (1.3505) — technical card — [otwórz](https://lucefin.com/oaleekso/files_mf/1523536908100Cr6.pdf)  
  potwierdza: 100Cr6: właściwości fizyczne, karta bez stanu cieplnego

**Do sprawdzenia**

- [ ] Wartości liczbowe zgodne ze źródłami (9 miejsc):
  - Ustaw odczyt 100,010 mm.
  - Zaleski i Matuszak podają, że ponad 99,5% pracy skrawania zamienia się w ciepło.
  - Według Zaleskiego i Matuszaka temperatura na natarciu jest 1,5–2 razy wyższa niż na przyłożeniu.
  - Do narzędzia płynęło około 41% ciepła ze styku przy 100 m/min i około 17% przy 395 m/min.
  - Przy 1200 obr/min jeden obrót trwa 0,05 s.
  - Wałek ma w 20 °C średnicę 100 mm.
  - Podpis: Przyrost średnicy w mm, czyli 28,75 µm; Średnica na ciepło w mm
  - Przy szerokiej tolerancji, na przykład ±0,2 mm, ta zmiana rzadko decyduje.
  - Przy ±0,015 mm zajmuje prawie całą tolerancję, czyli 30 µm.
- [ ] Wzory (5): oznaczenia i jednostki jak w źródle, przykład liczbowy przeliczony.
- [ ] Rysunki (5): zgodne z tekstem, oznaczenia jak w treści.
- [ ] Język: zrozumiały dla operatora, bez skrótów bez objaśnienia.
- [ ] **Decyzja:** na końcu artykułu „Oznacz jako sprawdzony” (tryb edycji) albo uwagi do poprawy.

### Tarcie i narost na ostrzu

[Strona](https://gcat.pl/technologia/proces/tarcie-i-narost) · [Edytor](https://gcat.pl/edytor/technologia/proces/tarcie-i-narost) · dodano 2026-12-19 · poziom 2

**Źródła (16)**

- Kazimierz Zaleski, Jakub Matuszak: Podstawy obróbki ubytkowej (Politechnika Lubelska, Lublin 2016, ISBN 978-83-7947-224-6) — [otwórz](https://bc.pollub.pl//Content/12886/PDF/ubytkowa.pdf)  
  potwierdza: narost przy materiałach plastycznych w określonym zakresie prędkości, zrywany od kilku do kilkudziesięciu razy na sekundę, pogarsza chropowatość
- Xiaoqi Song, Weiming He, Tohru Ihara: Predicting periodic evolution of BUE formation mechanisms during machining ductile material using damage mechanics (Mechanical Engineering Journal 3(6), 15-00534, 2016) — [otwórz](https://www.jstage.jst.go.jp/article/mej/3/6/3_15-00534/_article/-char/en)  
  potwierdza: A6063 i stal niskowęglowa: narost tylko w wąskim zakresie małych prędkości, zanika ze wzrostem prędkości, cykl okresowy
- M. S. Carrilero i in.: A SEM and EDS insight into the BUL and BUE differences in the turning processes of AA2024 Al–Cu alloy (International Journal of Machine Tools and Manufacture 42, 215–220, 2002) — [otwórz](https://bibrepo.uca.es/articuloscientificos/31847808.pdf)  
  potwierdza: stop AA2024: narost przy krawędzi, warstwa przywartego materiału dalej na natarciu
- Seco Tools: Adhesive wear (strona producenta) — [otwórz](https://www.secotools.com/article/122073)  
  potwierdza: przywieranie pod naciskiem i w podwyższonej temperaturze; oderwanie może zabrać fragmenty krawędzi
- Seco Tools: Built-up edge (strona producenta) — [otwórz](https://www.secotools.com/article/21481)  
  potwierdza: narastające warstwy zmieniają zarys i mogą się oderwać; większa prędkość i ostrzejsze narzędzie
- Sandvik Coromant: Wear on cutting edges — formy zużycia ostrza i ich przyczyny (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-gb/knowledge/materials/wear-on-cutting-edges)  
  potwierdza: narost: mała prędkość, stal niskowęglowa, stal nierdzewna i aluminium
- Mitsubishi Materials: Advanced workpiece materials — kurs: Types of cutting edge damage and solutions — [otwórz](https://www.mmc-carbide.com/permanent/courses/78/causes-of-tool-damage.html)  
  potwierdza: narost: większa prędkość, większy kąt natarcia, ciecz o dobrym smarowaniu
- Sandvik Coromant: Troubleshooting for thread turning (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-gb/knowledge/threading/thread-turning/troubleshooting-thread-turning)  
  potwierdza: narost i wykruszenie krawędzi często występują razem
- Benattia Bloul, Hélène Chanal, Merzouk Meziane: Study of the influence of cutting parameters on tool wear and the state of the machined surface (Advances in Mechanical Engineering 16(9), 2024) — [otwórz](https://journals.sagepub.com/doi/10.1177/16878132241273550)  
  potwierdza: narost powoduje niedokładność wymiaru i gorszą powierzchnię; sam nie jest zużyciem ostrza
- Geoffrey Boothroyd, Winston A. Knight: Fundamentals of Machining and Machine Tools (2, Marcel Dekker, 1989)  
  potwierdza: wpływ narostu na zużycie i trwałość ostrza
- Sandvik Coromant: Milling troubleshooting — drgania, bicie, zużycie (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-gb/knowledge/milling/troubleshooting-milling)  
  potwierdza: narost przy frezowaniu: większa prędkość, wyłączona ciecz, ostra płytka z gładkim natarciem, geometria dodatnia
- Sandvik Coromant: How to do milling in different materials — stal nierdzewna: pęknięcia termiczne, narost, frezowanie na sucho (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-gb/knowledge/milling/milling-different-materials)  
  potwierdza: aluminium: ciecz stosuje się, żeby uniknąć mazania materiału na krawędziach i poprawić powierzchnię
- Seco Tools: What is N material group? (strona producenta) — [otwórz](https://secotools.com/article/118885)  
  potwierdza: aluminium: duża prędkość, ostra geometria i emulsja przeciw narostowi
- Emre Özlü, Erhan Budak: Experimental Analysis and Modeling of Orthogonal Cutting Using Material and Friction Models (4th Int. Conf. on Design and Production of Machines and Dies/Molds, Cesme, 2007) — [otwórz](https://core.ac.uk/download/11739344.pdf)  
  potwierdza: strefa przylegania ze stałym naprężeniem stycznym i strefa poślizgu z tarciem Coulomba
- Tianfeng Zhou, Ying Wang, Benshuai Ruan, Zhiqiang Liang, Xibin Wang: Modeling of the minimum cutting thickness in micro cutting with consideration of the friction around the cutting zone (Frontiers of Mechanical Engineering 15(1), 81–88, 2020) — [otwórz](https://link.springer.com/content/pdf/10.1007/s11465-019-0561-y.pdf)  
  potwierdza: model Zoreva: w strefie przylegania naprężenie styczne równe wytrzymałości na ścinanie
- J. T. Mathews, H. Chawla, D. Sagapuram: On the Nature of Contact Friction and Stress Distribution in Cutting: In situ Photoelastic Study (Tribology Letters 73, 95, 2025) — [otwórz](https://link.springer.com/article/10.1007/s11249-025-02026-8)  
  potwierdza: pomiar naprężeń na natarciu: trzy strefy, tarcie Coulomba tylko przy końcu styku

**Do sprawdzenia**

- Wartości liczbowe: brak w tekście.
- [ ] Wzory (2): oznaczenia i jednostki jak w źródle, przykład liczbowy przeliczony.
- [ ] Rysunki (5): zgodne z tekstem, oznaczenia jak w treści.
- [ ] Język: zrozumiały dla operatora, bez skrótów bez objaśnienia.
- [ ] **Decyzja:** na końcu artykułu „Oznacz jako sprawdzony” (tryb edycji) albo uwagi do poprawy.

### Zużycie ostrza

[Strona](https://gcat.pl/technologia/proces/zuzycie-ostrza) · [Edytor](https://gcat.pl/edytor/technologia/proces/zuzycie-ostrza) · dodano 2026-11-29 · poziom 2

**Źródła (9)**

- Kazimierz Zaleski, Jakub Matuszak: Podstawy obróbki ubytkowej (Politechnika Lubelska, Lublin 2016, ISBN 978-83-7947-224-6) — [otwórz](https://bc.pollub.pl//Content/12886/PDF/ubytkowa.pdf)  
  potwierdza: zużycie mechaniczne, adhezyjne, dyfuzyjne, chemiczne i cieplne; wskaźniki VBB, VBmax, VBC, VBN, KF, KT, KM, KB, KE mierzone od pierwotnego położenia krawędzi, wg PN-ISO 3685:1996; kryterium VBB zależne od materiału ostr…
- Michał Dobrzyński, Piotr Marszałek (Politechnika Gdańska): Wybrane aspekty zużycia ostrzy skrawających wykonanych z PcBN (Postępy Nauki i Techniki nr 6, 2011) — [otwórz](https://yadda.icm.edu.pl/baztech/element/bwmeta1.element.baztech-article-BPL2-0024-0006/c/httppnt_pollub_plpdfnr606.pdf)  
  potwierdza: PN-ISO 3685 określa sposób pomiaru; VBB = 0,3 mm przy regularnym paśmie, VBBmax = 0,6 mm przy nieregularnym, w strefie B
- Sandvik Coromant: Wear on cutting edges — formy zużycia ostrza i ich przyczyny (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-gb/knowledge/materials/wear-on-cutting-edges)  
  potwierdza: zużycie przyłożenia — najczęstsze i pożądane, przewidywalna trwałość; krater osłabia krawędź; narost — zgrzewanie wióra, materiały skłonne do adhezji, mała prędkość sprzyja; karb — adhezja i umocniona warstwa na linii g…
- Mitsubishi Materials: Advanced workpiece materials — kurs: Types of cutting edge damage and solutions — [otwórz](https://www.mmc-carbide.com/permanent/courses/78/causes-of-tool-damage.html)  
  potwierdza: zużycie normalne (przyłożenie i natarcie, ścieranie) i nienormalne (nagłe); przyczyny i środki zaradcze: przyłożenie, krater, narost, karb, wykruszenie, pęknięcie, odkształcenie plastyczne, pęknięcia termiczne, łuszczen…
- King Saud University: Lecture 02, Part 2 — Tool wear and tool life (slajdy wykładu na podstawie podręcznika, rozdz. 21) — [otwórz](https://faculty.ksu.edu.sa/sites/default/files/Lecture-02-Part-2-Tool%20wear%20and%20tool%20life.pdf)  
  potwierdza: VB — średnia szerokość pasma zużycia przyłożenia; największa głębokość krateru KT w miejscu najwyższej temperatury styku wiór–narzędzie
- ISO: ISO 3685:1993 Tool-life testing with single-point turning tools (2. wydanie, 1993-11-15) — [otwórz](https://cdn.standards.iteh.ai/samples/9151/fa7bcfc3345a409091210d0fafe0676d/ISO-3685-1993.pdf)  
  potwierdza: kryterium trwałości — ustalona wartość miary zużycia albo wystąpienie zjawiska; co najmniej pięć punktów na krzywej zużycia, bez wyznaczania trwałości przez ekstrapolację
- Kennametal: Troubleshooting Indexable Milling; Essential Tips for Troubleshooting Indexable Milling — [otwórz](https://www.kennametal.com/us/en/resources/technical-tips/milling/troubleshooting-indexable-milling.html)  
  potwierdza: zwykłe pasmo jest gładkie, wykruszenie poszarpane; przy wykruszeniu sprawdzić sztywność i zamocowanie; zmieniać jedną rzecz naraz; płytki frezarskie obracane zgrubnie przy 0,38–0,50 mm
- Sandvik Coromant: Milling troubleshooting — drgania, bicie, zużycie (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-gb/knowledge/milling/troubleshooting-milling)  
  potwierdza: bicie narzędzia jako przyczyna nierównego zużycia; pęknięcia cieplne
- ISCAR: Insert Wear Problems and Solutions: ISO Turn — [otwórz](https://www.iscar.com/products.aspx/countryid/3/productid/12344)  
  potwierdza: karb: zmienna głębokość skrawania, mniejszy kąt przystawienia; krater i przyłożenie: mniejsza prędkość

**Do sprawdzenia**

- [ ] Wartości liczbowe zgodne ze źródłami (10 miejsc):
  - VBB = 0,30 mm, a przy nierównym VBBmax = 0,60 mm (PN-ISO 3685).
  - Tabela: stal szybkotnąca · ok. 0,2–1
  - Tabela: węgliki spiekane · ok. 0,3–0,5
  - Tabela: ceramika · ok. 0,15–0,3
  - Dla płytek frezarskich Kennametal zaleca przy obróbce zgrubnej obrócenie płytki, gdy pasmo ma 0,38–0,50 mm.
  - Pasmo w strefie B jest równe, a dla tej próby przyjęto granicę VBB = 0,30 mm.
  - Wałek i otwór ⌀40,000 ±0,025 mm wykonano początkowo w środku przedziału tolerancji.
  - Kąt przyłożenia α = 6°, pasmo VBB = 0,30 mm.
  - Wałek wychodzi 0,038 mm ponad granicę, choć ostrze dopiero osiąga VBB = 0,30 mm.
  - Tolerancja to 0,050 mm, ale od środka do granicy jest tylko 0,025 mm.
- [ ] Stanowcze sformułowania — czy źródło je potwierdza, czy złagodzić (1 zdanie):
  - Większy promień naroża nie zawsze pomaga.
- [ ] Wzory (2): oznaczenia i jednostki jak w źródle, przykład liczbowy przeliczony.
- [ ] Rysunki (7): zgodne z tekstem, oznaczenia jak w treści.
- [ ] Język: zrozumiały dla operatora, bez skrótów bez objaśnienia.
- [ ] **Decyzja:** na końcu artykułu „Oznacz jako sprawdzony” (tryb edycji) albo uwagi do poprawy.

### Trwałość ostrza

[Strona](https://gcat.pl/technologia/proces/trwalosc-ostrza) · [Edytor](https://gcat.pl/edytor/technologia/proces/trwalosc-ostrza) · dodano 2026-11-29 · poziom 2

**Źródła (14)**

- ISO: ISO 3685:1993 Tool-life testing with single-point turning tools (2. wydanie, 1993-11-15) — [otwórz](https://cdn.standards.iteh.ai/samples/9151/fa7bcfc3345a409091210d0fafe0676d/ISO-3685-1993.pdf)  
  potwierdza: kryterium trwałości — ustalona wartość miary zużycia albo wystąpienie zjawiska; trwałość — czas skrawania potrzebny do osiągnięcia kryterium
- King Saud University: Lecture 02, Part 2 — Tool wear and tool life (slajdy wykładu na podstawie podręcznika, rozdz. 21) — [otwórz](https://faculty.ksu.edu.sa/sites/default/files/Lecture-02-Part-2-Tool%20wear%20and%20tool%20life.pdf)  
  potwierdza: trzy okresy krzywej zużycia przyłożenia: szybki przyrost na początku, przyrost w stałym tempie, gwałtowny wzrost aż do zniszczenia krawędzi; wymiana narzędzia, gdy pogarsza się powierzchnia, rosną siły albo temperatura
- D. Johansson, S. Hägglund, V. Bushlya, J.-E. Ståhl: Assessment of Commonly used Tool Life Models in Metal Cutting, Procedia Manufacturing 11 (2017) 602–609 — [otwórz](https://lup.lub.lu.se/search/files/61985840/Assessment_of_different_tool_life_models_submitted_manuscript.pdf)  
  potwierdza: równanie Taylora vc · T^m = CT; stałe m i CT wyznacza się z pomiarów; model ma dwie stałe i nie uwzględnia grubości wióra; średni błąd 17,9%; stosować ostrożnie, w wąskim zakresie parametrów
- Sandvik Coromant: Wear on cutting edges — formy zużycia ostrza i ich przyczyny (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-gb/knowledge/materials/wear-on-cutting-edges)  
  potwierdza: zużycie przyłożenia daje przewidywalną i stabilną trwałość
- Kazimierz Zaleski, Jakub Matuszak: Podstawy obróbki ubytkowej (Politechnika Lubelska, Lublin 2016, ISBN 978-83-7947-224-6) — [otwórz](https://bc.pollub.pl//Content/12886/PDF/ubytkowa.pdf)  
  potwierdza: okres trwałości jako czas skrawania do kryterium; żywotność jako suma okresów trwałości do zużycia całego ostrza; wykładnik s od 1,25 do 12: stal szybkotnąca ok. 8, węgliki ok. 5, ceramika ok. 2
- Andrzej Jardzioch, Agnieszka Terelak-Tymczyna, Piotr Pawlukowicz (ZUT Szczecin): Balansowanie linii produkcyjnej z wykorzystaniem wskaźników techniczno-ekonomicznych (Mechanik 8–9/2015, s. 469–478, DOI 10.17814/mechanik.2015.8-9.458) — [otwórz](https://www.mechanik.media.pl/pliki/do_pobrania/artykuly/22/55_469_478.pdf)  
  potwierdza: trwałość maksymalnej wydajności Tw = τ(s − 1)tz i trwałość ekonomiczna Te = τ(s − 1)(tz + Kn/Ko); tz czas wymiany ostrza, Kn koszt narzędzia, Ko koszt obrabiarki na okres trwałości
- Industrial Press: Machinery's Handbook, 31st Edition — Machining Econometrics (s. 1212–1214) — [otwórz](https://online.flippingbook.com/view/954192180/1365)  
  potwierdza: trwałość ekonomiczna rośnie z kosztem ostrza i maleje ze stawką maszyny; prędkość ekonomiczna z równania Taylora
- Purdue University, School of Mechanical Engineering (ME 363): Exam 1 equation sheet (2014) — [otwórz](https://engineering.purdue.edu/ME363/public-web/exam1_eq_2014.pdf)  
  potwierdza: trwałość minimalnego kosztu (1/n − 1)(Tc + Ct/Co)
- Industrial Press: Machinery's Handbook, 31st Edition: Influence of Cutting Speed on Tool Life (strony elektroniczne 1350–1351) — [otwórz](https://online.flippingbook.com/view/954192180/1350)  
  potwierdza: prosta w skali logarytmicznej, C przy T = 1 min, wykładnik z dwóch punktów; stałe dla jednego posuwu, głębokości i geometrii
- Université de Mons: Praca o polityce wymiany ostrzy skrawających (IFAC-PapersOnLine, 2020; tytuł opisowy) — [otwórz](https://orbi.umons.ac.be/bitstream/20.500.12907/25689/1/1-s2.0-S240589632030183X-main.pdf)  
  potwierdza: rozrzut trwałości prowadzi do ostrożnych czasów wymiany albo do braków
- Zydrunas Vagnorius, Marvin Rausand, Knut Sørby: Determining optimal replacement time for metal cutting tools (European Journal of Operational Research 206(2), 407–416, 2010) — [otwórz](https://doi.org/10.1016/j.ejor.2010.03.023)  
  potwierdza: rozrzut trwałości: wczesna wymiana podnosi koszt narzędzi, późna grozi uszkodzeniem części
- Carmen Elena Patiño Rodriguez, Gilberto Francisco Martha de Souza: Reliability concepts applied to cutting tool change time (Reliability Engineering & System Safety 95(8), 866–873, 2010) — [otwórz](https://doi.org/10.1016/j.ress.2010.03.005)  
  potwierdza: czas wymiany z rozkładu trwałości i wymaganej niezawodności
- Geoffrey Boothroyd, Winston A. Knight: Fundamentals of Machining and Machine Tools (2, Marcel Dekker, 1989)  
  potwierdza: koszt krawędzi jako cena płytki przez średnią liczbę użytych krawędzi
- Industrial Press: Machinery's Handbook, 31st Edition: Cost per Edge, Tools with Inserts (strona elektroniczna 1371) — [otwórz](https://online.flippingbook.com/view/954192180/1371)  
  potwierdza: w praktyce przyjmuje się wykorzystanie 3 z 4 krawędzi

**Do sprawdzenia**

- [ ] Wartości liczbowe zgodne ze źródłami (13 miejsc):
  - Przy 200 m/min krawędź skrawała przez 20 minut.
  - Po zwiększeniu prędkości do 250 m/min osiągnęła ten sam próg zużycia po 8 minutach.
  - Przy kącie zaangażowania 180° i stałych obrotach punkt krawędzi jest w materiale przez połowę obrotu.
  - Kąt 180° i 3000 obr/min, wartości przyjęte do rachunku:
  - Dwie próby: 200 m/min i 20 min oraz 250 m/min i 8 min.
  - Osobny przykład, m = 0,25 i prędkość większa o 20%.
  - Zostaje ok. 48% trwałości:
  - Podpis: Prędkość większa o 20%
  - Przy 200 m/min część kosztuje 5,85 zł i zajmuje średnio 1,65 min.
  - Przy 250 m/min kosztuje 6,30 zł i zajmuje 1,50 min.
  - Model przewiduje najniższy koszt przy ok. 203 m/min.
  - Największą wydajność przewiduje przy ok. 266 m/min, czyli poza zakresem prób 200–250 m/min.
  - W pracy Johanssona i współautorów średni błąd modelu Taylora wyniósł 17,9%.
- [ ] Stanowcze sformułowania — czy źródło je potwierdza, czy złagodzić (1 zdanie):
  - Przez dwa punkty zawsze przechodzi prosta, więc zgodność z nimi nie potwierdza modelu.
- [ ] Wzory (9): oznaczenia i jednostki jak w źródle, przykład liczbowy przeliczony.
- [ ] Rysunki (5): zgodne z tekstem, oznaczenia jak w treści.
- [ ] Język: zrozumiały dla operatora, bez skrótów bez objaśnienia.
- [ ] **Decyzja:** na końcu artykułu „Oznacz jako sprawdzony” (tryb edycji) albo uwagi do poprawy.

### Drgania przy skrawaniu

[Strona](https://gcat.pl/technologia/proces/drgania) · [Edytor](https://gcat.pl/edytor/technologia/proces/drgania) · dodano 2026-11-29 · poziom 2

**Źródła (11)**

- Sandvik Coromant: Milling troubleshooting — drgania, bicie, zużycie (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-gb/knowledge/milling/troubleshooting-milling)  
  potwierdza: drgania: sprawdzić zużycie, bicie oprawki i mocowanie narzędzia; mniejszy wysięg i ap; podziałka rzadka i nierówna; frezowanie przeciwbieżne jako próba w głębokim rowku
- Sandvik Coromant: How to reduce vibration in milling — wysięg, sztywność mocowania, kierunek sił (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-us/knowledge/milling/vibration)  
  potwierdza: źródła drgań: narzędzie, oprawka, maszyna, przedmiot, mocowanie; najkrótsze narzędzie; wysięg ponad 4 × średnica; Dc o 20–50% większe od ae przy frezowaniu czołowym; podziałka rzadka lub nierówna; długi wysięg — mały ką…
- Tony Schmitz (University of Tennessee): Milling Stability Modeling by Sample Partitioning with Chatter Frequency-Based Test Point Selection (Journal of Manufacturing and Materials Processing 8, 109, 2024) — [otwórz](https://par.nsf.gov/servlets/purl/10543727)  
  potwierdza: wejścia modelu: FRF końcówki narzędzia i współczynniki sił; test młotkowy i parametry postaci; widmo próby stabilnej zawiera tylko przejścia ostrzy i wielokrotności, przy drganiach samowzbudnych pojawia się inna częstot…
- Scott Smith (UNC Charlotte), Cutting Tool Engineering: Finding harmony in stable cutting (15.12.2010) — [otwórz](https://ctemag.com/?p=96505)  
  potwierdza: bicie daje składową o częstotliwości obrotowej; częstotliwość drgań samowzbudnych blisko częstotliwości własnej, ale nierówna; zadane i rzeczywiste obroty mogą się różnić
- Yusuf Altintas, Gabor Stepan, Erhan Budak, Tony Schmitz, Zekai Murat Kilic: Chatter Stability of Machining Operations (Journal of Manufacturing Science and Engineering 142(11), 110801, 2020) — [otwórz](https://mtrc.utk.edu/wp-content/uploads/sites/45/2020/08/manu_142_11_110801.pdf)  
  potwierdza: grubość dynamiczna h = h₀ − [r(t) − r(t − T)] (wzór 1); graniczna głębokość z rzeczywistej części FRF (wzór 12); największe głębokości stabilne w pobliżu częstotliwości własnej i jej całkowitych ułamków; tłumienie proce…
- Tamás Insperger, Janez Gradišek, Martin Kalveram, Gábor Stépán, Klaus Winert, Edvard Govekar: Machine Tool Chatter and Surface Location Error in Milling Processes (Journal of Manufacturing Science and Engineering 128, s. 913–920, 2006) — [otwórz](https://mm.bme.hu/~stepan/mm/journal2006/insperger_etal_ASME_JMSE.pdf)  
  potwierdza: duży błąd położenia powierzchni przy obrotach rezonansowych mimo braku drgań samowzbudnych; w pobliżu tych obrotów błąd może być mały
- E. Shamoto (Nagoya University): Mechanism and Suppression of Chatter Vibrations in Cutting — Denki Seiko (Electric Furnace Steel) 82 (2011), nr 2 — [otwórz](https://www.daido.co.jp/common/pdf/pages/technology/journal/backno/2011/82_2/06_technical_review.pdf)  
  potwierdza: drgania wymuszone i samowzbudne (regeneracyjne, sprzężenie postaci); środki przy toczeniu; nierówna podziałka i zmiana obrotów mało skuteczne przy sprzężeniu postaci
- Modern Machine Shop (rysunki: Tony Schmitz): How to Stabilize Machining With Tap Testing — [otwórz](https://www.mmsonline.com/articles/how-to-stabilize-machining-with-tap-testing)  
  potwierdza: test młotkowy z czujnikiem siły i akcelerometrem; częstotliwość własna, sztywność i tłumienie z charakterystyki częstotliwościowej
- Haoqi Dong, Yulei Ji, Xinzhi Wang, Qingzhen Bi i in.: Stability analysis of thin-walled parts end milling considering cutting depth regeneration effect (The International Journal of Advanced Manufacturing Technology 113, s. 3319–3328, 2021) — [otwórz](https://link.springer.com/10.1007/s00170-021-06610-9)  
  potwierdza: mała sztywność cienkich ścianek w kierunku normalnym do powierzchni
- Mitsubishi Materials: Basic Turning — kurs e-learningowy producenta, rozdział Vibrations and cutting resistance of boring bars — [otwórz](https://www.mmc-carbide.com/permanent/courses/75/vibrations-and-cutting-resistance-of-boring-bars.html)  
  potwierdza: wytaczak: krótszy wysięg, większa średnica trzonka; przy drganiach mniejszy promień naroża
- Andrzej Weremczuk, Katedra Mechaniki Stosowanej, Politechnika Lubelska: Drgania w procesie skrawania (prezentacja) — [otwórz](https://citt.pollub.pl/fcp/BPREgARcJNScXKxEMUA9DAGltVyVUFDFqUVJWazkALV96cypSPhRaWXI0D1ZUShtGPlY7MRk8VhIgXFdYVmsjBzRWenMzQDUBJwo0ZllWTllBB1kVNg/_users/code_uMh07BgoCIwQTGxQEB1dPRyc/prezentaje_rid/drgania_w_procesie_skrawania-1.pdf)  
  potwierdza: metody aktywne i bierne ograniczania drgań

**Do sprawdzenia**

- [ ] Wartości liczbowe zgodne ze źródłami (4 miejsca):
  - Dla freza ⌀10 z 4 ostrzami i posuwu fz = 0,05 mm (wartości przyjęte do rachunku):
  - Pomiar dał 1000 Hz, frez ma 4 ostrza, k = 3.
  - Według Sandvik Coromant przy frezach drgania są wyraźniejsze od ok. 4 × średnica.
  - Średnica głowicy: przy frezowaniu czołowym o 20–50% większa od szerokości skrawania ae.
- [ ] Stanowcze sformułowania — czy źródło je potwierdza, czy złagodzić (1 zdanie):
  - Mniejsze obroty nie zawsze pomagają.
- [ ] Wzory (3): oznaczenia i jednostki jak w źródle, przykład liczbowy przeliczony.
- [ ] Rysunki (6): zgodne z tekstem, oznaczenia jak w treści.
- [ ] Język: zrozumiały dla operatora, bez skrótów bez objaśnienia.
- [ ] **Decyzja:** na końcu artykułu „Oznacz jako sprawdzony” (tryb edycji) albo uwagi do poprawy.

### Chłodzenie i smarowanie podczas obróbki

[Strona](https://gcat.pl/technologia/proces/chlodzenie) · [Edytor](https://gcat.pl/edytor/technologia/proces/chlodzenie) · dodano 2026-11-29 · poziom 1

**Źródła (19)**

- Sandvik Coromant: How to apply coolant and cutting fluid in turning — chłodziwo precyzyjne nad i pod płytką, obróbka na sucho (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-gb/knowledge/general-turning/how-to-apply-coolant-and-cutting-fluid-in-turning)  
  potwierdza: chłodziwo precyzyjne nad płytką obniża temperaturę i poprawia kontrolę wióra, przy wysokim ciśnieniu pomaga łamać wiór; pod płytką skuteczne już przy niskim ciśnieniu, wyższe ciśnienie bardziej wydłuża trwałość; obróbka…
- Sandvik Coromant: Precision coolant advantages for machining aerospace materials (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-gb/industry-solutions/aerospace/aero-knowledge/precision-coolant-advantages-for-aerospace)  
  potwierdza: klin hydrauliczny między płytką a wiórem, krótszy styk
- Sandvik Coromant: Precision coolant advantages for machining aerospace materials (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-us/industry-solutions/aerospace/aero-knowledge/precision-coolant-advantages-for-aerospace)  
  potwierdza: strumienie cieczy kierowane pod wysokim ciśnieniem w narzędziach do materiałów trudnoobrabialnych; prędkość skrawania wpływa na temperaturę bardziej niż inne czynniki
- Sandvik Coromant: Dry milling or with cutting fluid — pęknięcia termiczne, frezowanie na sucho (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-us/knowledge/milling/dry-milling-or-with-cutting-fluid)  
  potwierdza: frezowanie przerywane, temperatura ostrza zmienia się od ok. 1000 °C do stanu zimnego; frezowanie na sucho wydłuża trwałość krawędzi; zgrubnie na sucho, na mokro — obficie
- Sandvik Coromant: How to do milling in different materials — stal nierdzewna: pęknięcia termiczne, narost, frezowanie na sucho (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-gb/knowledge/milling/milling-different-materials)  
  potwierdza: stal austenityczna i duplex: zgrubnie na sucho przeciw pęknięciom termicznym; wykańczająco ciecz albo mgła / minimalne smarowanie bywa potrzebne dla powierzchni; aluminium: ciecz stosuje się przeciw mazaniu na krawędzia…
- Sandvik Coromant: Milling troubleshooting — drgania, bicie, zużycie (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-gb/knowledge/milling/troubleshooting-milling)  
  potwierdza: narost przy frezowaniu — większa vc, wyłączyć ciecz; pęknięcia termiczne — skrawanie przerywane i zmienne doprowadzenie cieczy
- Sandvik Coromant: Troubleshooting in turning — kontrola wióra, chropowatość, zadziory (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-us/knowledge/general-turning/troubleshooting-turning)  
  potwierdza: pęknięcia termiczne — wyłączyć chłodziwo albo podawać je obficie, żeby temperatura była równa
- ISCAR: Milling Inserts Wear Problems and Solutions — przyczyny i środki zaradcze (strona producenta) — [otwórz](https://www.iscar.com/products.aspx/countryid/1/productid/12356)  
  potwierdza: pęknięcia termiczne — zmiany temperatury, skrawanie przerywane, zmienne podawanie cieczy; zwiększyć wyraźnie podawanie cieczy albo ją wyłączyć
- Kazimierz Zaleski, Jakub Matuszak: Podstawy obróbki ubytkowej (Politechnika Lubelska, Lublin 2016, ISBN 978-83-7947-224-6) — [otwórz](https://bc.pollub.pl//Content/12886/PDF/ubytkowa.pdf)  
  potwierdza: ciecze obróbkowe olejowe, emulsyjne i syntetyczne; minimalne smarowanie jako odmiana chłodzenia
- Master Fluid Solutions: Technical Bulletin 110 — Coolant concentrate, working solutions, Brix factors — [otwórz](https://www.masterfluids.com/na/en-us/technical-information/tb.php?tbid=110)  
  potwierdza: rodzaje koncentratów według udziału oleju
- Unist, Ford (prezentacja IMTS 2018): Minimum Quantity Lubrication (MQL): Benefits and Lessons Learned for Production Implementation — [otwórz](https://mys.mapyourshow.com/mys_shared/imts18/handouts/IMTS46Ford%20Unist%20IMTS%202018.pdf)  
  potwierdza: DIN 69090 do 50 ml/h, wyjątkowo do 150 ml/h; zadaniem jest smarowanie; mniej niż 2% cieczy zostaje na wiórach
- B. Boswell, M.N. Islam, I.J. Davies, Y.R. Ginting, A.K. Ong (Curtin University): A review identifying the effectiveness of minimum quantity lubrication (MQL) during conventional machining — [otwórz](https://core.ac.uk/download/195686123.pdf)  
  potwierdza: MQL jako obróbka prawie na sucho; zużycie od 10–100 ml/h do 2 l/h według różnych autorów
- Sandvik Coromant: Drilling tips (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-gb/knowledge/drilling/drilling-tips)  
  potwierdza: chłodzenie przez wiertło przy otworach głębszych niż 3 × D i materiałach dających długi wiór; z zewnątrz przy płytkich otworach i dobrym wiórze; wiercenie na sucho zwykle niezalecane
- ISCAR: General Drilling Handbook, s. 36 — [otwórz](https://www.iscar.com/Catalogs/Publication/english_1/Drilling_Handbook/Drilling_Handbook_flipview/files/basic-html/page38.html)  
  potwierdza: doprowadzenie przez kanały w wiertle, centralny albo skręcone
- Leon Proud, Nikolaos Tapoglou, Tom Slatter: A Review of CO2 Coolants for Sustainable Machining (Metals 12(2), 283, 2022) — [otwórz](https://eprints.whiterose.ac.uk/183324/)  
  potwierdza: CO₂ jako czynnik chłodzący, łączenie z MQL
- Nikolaos Tapoglou, Maureen I. Aceves Lopez, Ian Cook, Christopher M. Taylor: Investigation of the influence of CO2 cryogenic coolant application on tool wear (Procedia CIRP 63, 745–749, 2017) — [otwórz](https://eprints.whiterose.ac.uk/id/eprint/121344/1/1-s2.0-S2212827117306650-main.pdf)  
  potwierdza: wrzenie azotu ok. −197 °C i CO₂ ok. −78 °C; różny mechanizm chłodzenia; wymagane środki bezpieczeństwa
- Science and Technology Facilities Council (UK): SC03: cryogenic materials, Appendix 2 — [otwórz](https://www.she.stfc.ac.uk/Pages/SC03-Appendix-2.aspx)  
  potwierdza: gaz wypiera tlen; wentylacja, czujniki tlenu i ocena ryzyka
- Health and Safety Executive (UK): About metalworking fluids: health risks — [otwórz](https://www.hse.gov.uk/metalworking/about.htm)  
  potwierdza: mgła cieczy może wywołać astmę zawodową, kontakt ze skórą jej zapalenie
- Sandvik Coromant: CoroMill QD: High-security groove milling (C-1040:107) — [otwórz](https://cdn2.sandvik.coromant.com/files/a53b485b-be0f-019d-8100-3f0d1619b9fa/b951222c-41db-410d-b249-e6aa80b7a70e/c-1040-107.pdf)  
  potwierdza: głębokie i wąskie rowki: główną trudnością jest odprowadzanie wiórów, ciecz doprowadzona przez frez je wypłukuje

**Do sprawdzenia**

- [ ] Wartości liczbowe zgodne ze źródłami (4 miejsca):
  - Koncentrat z 50% oleju, rozcieńczony do 6%, daje ciecz z 3% oleju (wartości przyjęte do rachunku).
  - Sandvik Coromant zaleca doprowadzenie przez wiertło przy otworach głębszych niż 3 × D i przy materiałach, które dają długi wiór.
  - Na wiórach zostaje mniej niż 2% cieczy, więc są prawie suche.
  - Tabela: przez wiertło powyżej 3 × D · zalecenie producenta: Sandvik Coromant
- [ ] Rysunki (5): zgodne z tekstem, oznaczenia jak w treści.
- [ ] Język: zrozumiały dla operatora, bez skrótów bez objaśnienia.
- [ ] **Decyzja:** na końcu artykułu „Oznacz jako sprawdzony” (tryb edycji) albo uwagi do poprawy.

### Przygotowanie i kontrola cieczy obróbkowych

[Strona](https://gcat.pl/technologia/proces/kontrola-cieczy) · [Edytor](https://gcat.pl/edytor/technologia/proces/kontrola-cieczy) · dodano 2026-12-19 · poziom 1

**Źródła (18)**

- Master Fluid Solutions: Technical Bulletin 110 — Coolant concentrate, working solutions, Brix factors — [otwórz](https://www.masterfluids.com/na/en-us/technical-information/tb.php?tbid=110)  
  potwierdza: stężenie = odczyt × współczynnik; współczynniki od 0,9 do 3,4; najpierw woda, potem koncentrat
- Master Fluid Solutions: Technical information: FAQs — [otwórz](https://www.masterfluids.com/eu/en/technical-information/faqs.php)  
  potwierdza: dolewka słabsza od stężenia roboczego, bo paruje woda: 2,5–3% przy 5%; bakterie beztlenowe, olej obcy, piana
- FUCHS Oil Corporation (PL): Basics of using water-based coolants for machine cutting (instrukcja) — [otwórz](https://www.fuchs.com/fileadmin/pl/CEE/FUCHS_metalworking_fluids_instructions.pdf)  
  potwierdza: dolewka zwykle 1/3–1/2 stężenia początkowego; nie dolewać samej wody; koncentrat do wody
- MSC Industrial Supply: 19 Hacks to Optimize Metalworking Fluids — [otwórz](https://www.mscdirect.com/knowledge-center/articles/hacks-to-optimize-metalworking-fluids)  
  potwierdza: przy aluminium więcej cieczy ubywa z wiórami, więc dolewka musi być mocniejsza
- Blaser Swisslube: Measuring the coolant concentration — [otwórz](https://blaser.com/measuring-the-coolant-concentration/)  
  potwierdza: zerowanie wodą, współczynnik produktu, rozmyta granica przy niestabilnej emulsji albo oleju obcym
- Hoffmann Group: Karta danych: refraktometr ręczny DIGITAL 084321 — [otwórz](https://cdn.hoffmann-group.com/dsh/pl-PL/dsh_pl-pl_1047298.pdf)  
  potwierdza: refraktometr tylko do cieczy mieszających się z wodą
- Greg Foltz, Milacron Inc.: Uzdatnianie wody do cieczy obróbkowych (tytuł opisowy) (Cutting Tool Engineering, 10/2003) — [otwórz](https://www.ctemag.com/sites/www.ctemag.com/files/archive_pdf/0310-treatmfws.pdf)  
  potwierdza: miękka woda sprzyja pianie, twarda tworzy nierozpuszczalne osady, sole sprzyjają korozji
- FUCHS: Understanding and Managing Foam in Metalworking Fluids (MWF) — [otwórz](https://www.fuchs.com/us/en/understanding-and-managing-foam-in-metalworking-fluids-mwf/)  
  potwierdza: przyczyny piany: zassane powietrze, kawitacja, poziom w zbiorniku, wysokie ciśnienie i przepływ, jakość wody
- Castrol, publikacja MSC Industrial Supply: White paper: troubleshooting the most common problems with metalworking fluids — [otwórz](https://www.mscdirect.com/knowledge-center/articles/white-paper-troubleshooting-most-common-problems-metalworking-fluids)  
  potwierdza: wysokie stężenie i miękka woda jako przyczyny piany; korozja, osad i zapach
- Health and Safety Executive (UK): Bacterial contamination (metalworking fluids) — [otwórz](https://www.hse.gov.uk/metalworking/bacterial.htm)  
  potwierdza: test zanurzeniowy raz w tygodniu; progi 10⁴ i 10⁶ CFU/ml i działania
- Health and Safety Executive (UK): COSHH essentials MW5: Managing sumps and bacterial contamination — [otwórz](https://www.hse.gov.uk/PUBNS/guidance/mw5.pdf)  
  potwierdza: cotygodniowy pomiar stężenia i pH, olej obcy poniżej 2%, zapisy przez co najmniej pięć lat, rękawice tylko przy wyłączonej maszynie
- Health and Safety Executive (UK): About metalworking fluids: health risks — [otwórz](https://www.hse.gov.uk/metalworking/about.htm)  
  potwierdza: zapalenie skóry, astma zawodowa i alergiczne zapalenie pęcherzyków płucnych od mgły cieczy
- Master Fluid Solutions: Technical Bulletin 032: Concentration Control of Coolants (2019) — [otwórz](https://www.masterfluids.com/ap/en-ap/technical-information/technical-bulletin.php?tbid=032)  
  potwierdza: olej obcy zawyża odczyt refraktometru; za wysokie stężenie — osady i zapalenie skóry
- FUCHS Lubricants Co.: Coolant Management Guide (01/2020) — [otwórz](https://www.fuchs.com/us/en/products/download-center/download/file/208215-COOLANT-MANAGEMENT-GUIDE/#page=6)  
  potwierdza: na pryzmat tylko emulsja bez wolnego oleju; za wysokie stężenie — piana i podrażnienie skóry
- FUCHS: Monitoring of cutting fluids — [otwórz](https://www.fuchs.com/za/en/company/news/news-entry/3923-monitoring-of-cutting-fluids/)  
  potwierdza: próbka w czystym naczyniu, nadmiar oleju obcego rozmywa granicę
- Occupational Safety and Health Administration (USA): Metalworking Fluids: Safety and Health Best Practices Manual — [otwórz](https://www.osha.gov/metalworking-fluids/manual)  
  potwierdza: za wysokie stężenie — zapalenie skóry, pienienie i duże osady
- T. J. Bierma, F. L. Waterstraat: Total Cost of Ownership for Metalworking Fluids (2004) — [otwórz](https://core.ac.uk/download/4812386.pdf)  
  potwierdza: koszt cieczy to zakup oraz koszty ukryte: dolewki, czyszczenie zbiorników, utylizacja i praca; postój i zużycie narzędzi liczone osobno
- Master Fluid Solutions: How to Calculate the Total Cost of Ownership of Advanced Cutting Fluids — [otwórz](https://www.masterfluids.com/blog/2022/08/25/how-to-calculate-the-total-cost-of-ownership-of-advanced-cutting-fluids/)  
  potwierdza: zakup w skali roku, praca, czyszczenie zbiornika i odbiór zużytej cieczy jako składniki kosztu

**Do sprawdzenia**

- [ ] Wartości liczbowe zgodne ze źródłami (7 miejsc):
  - Pusty zbiornik na 200 l, stężenie docelowe 6%.
  - Master Fluid Solutions podaje 2,5–3% przy stężeniu roboczym 5%, a FUCHS 1/3–1/2 stężenia początkowego.
  - Zostało 160 l o stężeniu 5%.
  - Cel to 200 l i 6%.
  - Gdyby dolać 40 l o stężeniu 2,5%, w zbiorniku byłoby tylko 4,5%:
  - Zbiornik 200 l o stężeniu 6%, koncentrat po 25 zł za litr, woda po 15 zł za m³.
  - Dolewka to 40 l na tydzień o stężeniu 3%, przez 48 tygodni.
- [ ] Stanowcze sformułowania — czy źródło je potwierdza, czy złagodzić (1 zdanie):
  - Wióry usuwaj przy zatrzymanej maszynie i nigdy gołymi rękami.
- [ ] Wzory (7): oznaczenia i jednostki jak w źródle, przykład liczbowy przeliczony.
- [ ] Rysunki (3): zgodne z tekstem, oznaczenia jak w treści.
- [ ] Język: zrozumiały dla operatora, bez skrótów bez objaśnienia.
- [ ] **Decyzja:** na końcu artykułu „Oznacz jako sprawdzony” (tryb edycji) albo uwagi do poprawy.

### Diagnostyka problemów skrawania

[Strona](https://gcat.pl/technologia/proces/diagnostyka) · [Edytor](https://gcat.pl/edytor/technologia/proces/diagnostyka) · dodano 2026-12-21 · poziom 2

**Źródła (6)**

- Yusuf Altintas, Gabor Stepan, Erhan Budak, Tony Schmitz, Zekai Murat Kilic: Chatter Stability of Machining Operations (Journal of Manufacturing Science and Engineering 142(11), 110801, 2020) — [otwórz](https://mtrc.utk.edu/wp-content/uploads/sites/45/2020/08/manu_142_11_110801.pdf)  
  potwierdza: drgania wymuszone i samowzbudne; zmienna dynamika cienkich ścianek
- Seco Tools: Overcome the ongoing challenges of long-reach machining (03.2019) — [otwórz](https://www.secotools.com/article/89275)  
  potwierdza: sztywność układu jako podstawa ograniczania drgań; zużyte narzędzie jako źródło drgań
- Seco Tools: Tool Wear Patterns & How to optimize them — [otwórz](https://www.secotools.com/article/122073)  
  potwierdza: narost jako przywarty materiał przedmiotu; po oderwaniu wykrusza krawędź
- Sandvik Coromant: How to apply boring — [otwórz](https://www.sandvik.coromant.com/en-us/knowledge/boring/how-to-apply-boring)  
  potwierdza: długie wióry zalegają w otworze, pogarszają powierzchnię i mogą zniszczyć płytkę
- Sandvik Coromant: Milling troubleshooting — drgania, bicie, zużycie (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-gb/knowledge/milling/troubleshooting-milling)  
  potwierdza: drgania: zużycie, bicie oprawki i mocowanie narzędzia
- Haoqi Dong, Yulei Ji, Xinzhi Wang, Qingzhen Bi i in.: Stability analysis of thin-walled parts end milling considering cutting depth regeneration effect (The International Journal of Advanced Manufacturing Technology 113, s. 3319–3328, 2021) — [otwórz](https://link.springer.com/10.1007/s00170-021-06610-9)  
  potwierdza: mała sztywność cienkich ścianek w kierunku normalnym

**Do sprawdzenia**

- [ ] Wartości liczbowe zgodne ze źródłami (2 miejsca):
  - Średnica wałka ma wymiar 30,000 ± 0,020 mm.
  - Kolejne wyniki rosną o 5 µm na część, a ostatniemu brakuje 1 µm do górnej granicy.
- [ ] Rysunki (3): zgodne z tekstem, oznaczenia jak w treści.
- [ ] Język: zrozumiały dla operatora, bez skrótów bez objaśnienia.
- [ ] **Decyzja:** na końcu artykułu „Oznacz jako sprawdzony” (tryb edycji) albo uwagi do poprawy.
