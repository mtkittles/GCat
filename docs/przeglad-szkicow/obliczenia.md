# Przegląd szkiców — Obliczenia

Plik generowany: `npm run przeglad:szkice`. Artykułów w stanie „szkic”: 8. Spis i instrukcja: [README](README.md).

### Prędkość skrawania i obroty wrzeciona

[Strona](https://gcat.pl/technologia/obliczenia/predkosc-skrawania) · [Edytor](https://gcat.pl/edytor/technologia/obliczenia/predkosc-skrawania) · dodano 2026-11-21 · poziom 1

**Źródła (10)**

- Sandvik Coromant: Formulas and definitions for milling — metric (arkusz wzorów z materiałów szkoleniowych) — [otwórz](https://cdn.sandvik.coromant.com/files/sitecollectiondocuments/services/metal-cutting-e-learning/formulas-and-definitions/formulas-and-deinitions-for-milling-metric-enu.pdf)  
  potwierdza: vc = π · Dcap · n / 1000 i n = vc · 1000 / (π · Dcap); Dcap — średnica skrawania na głębokości ap
- Sandvik Coromant: Turning formulas and definitions — wzory i definicje dla toczenia (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-gb/knowledge/machining-formulas-definitions/general-turning-formulas-definitions)  
  potwierdza: n = Vc · 1000 / (π · Dm); Dm — obrabiana średnica detalu
- Sandvik Coromant: Metalcutting Technical Guide, część D — Milling (wyciąg z katalogu) — [otwórz](https://dcngli4g50fhp.cloudfront.net/userfiles/ad/sandvik/documents/sandvik_5747275_catalog.pdf)  
  potwierdza: średnica efektywna freza kulistego De = √(D² − (D − 2 · ap)²)
- Sandvik Coromant: Drilling formulas and definitions — obroty, posuw na obrót i posuw minutowy przy wierceniu (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-us/knowledge/machining-formulas-definitions/drilling-formulas-definitions)  
  potwierdza: prędkość skrawania wiertła spada od pełnej na obwodzie do zera w osi
- Kazimierz Zaleski, Jakub Matuszak: Podstawy obróbki ubytkowej (Politechnika Lubelska, Lublin 2016, ISBN 978-83-7947-224-6) — [otwórz](https://bc.pollub.pl//Content/12886/PDF/ubytkowa.pdf)  
  potwierdza: prędkość skrawania vc = π · D · n / 1000
- A. Vornberger, T. Picker, J. Pötschke, M. Herrmann, B. Denkena, A. Krödel, A. Michaelis: Influence of Cemented Carbide Composition on Cutting Temperatures and Corresponding Hot Hardnesses (Materials 2020, 13(20), 4571, DOI 10.3390/ma13204571) — [otwórz](https://pmc.ncbi.nlm.nih.gov/articles/PMC7602276/)  
  potwierdza: temperatura krawędzi węglika 671 °C przy 120 m/min i 715 °C przy 180 m/min
- Sandvik Coromant: Precision coolant advantages for machining aerospace materials (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-us/industry-solutions/aerospace/aero-knowledge/precision-coolant-advantages-for-aerospace)  
  potwierdza: prędkość skrawania wpływa na temperaturę i zużycie bardziej niż inne czynniki
- R. Kuryjański: Obróbka skrawaniem i obrabiarki, Politechnika Warszawska, Warszawa (2011)  
  potwierdza: prędkość skrawania i prędkość obrotowa, wzór n = 1000 · vc / (π · D)
- Sandvik Coromant: Training Handbook — podręcznik szkoleniowy obróbki skrawaniem (2017.11) — [otwórz](https://api.dgisupply.ca/uploads/literature/0F05F3n1r0r00cFjfpG1mVHh5bNAluN3Ddh1FdO0.pdf)  
  potwierdza: przykłady: ⌀50 i ⌀80 mm przy 2000 obr/min; 400 m/min i ⌀100 mm daje 1274 obr/min
- FANUC: Series 0i-MODEL F — Operation and Maintenance Handbook (modele 0i-TF i 0i-MF) (01, 10/2016)  
  potwierdza: G96 S_ i G97 S_ — stała prędkość skrawania i jej wyłączenie; G50 S_ — ograniczenie maksymalnej prędkości wrzeciona w systemie A

**Do sprawdzenia**

- [ ] Wartości liczbowe zgodne ze źródłami (20 miejsc):
  - Ten sam frez przy tej samej Vc kręci się inaczej na średnicy 10 i 20 mm, więc obroty zawsze przelicza się z Vc i średnicy.
  - Frez ⌀10 mm pracuje na głębokości ap = 1 mm z Vc = 150 m/min.
  - Podpis: Średnica efektywna freza kulistego; Frez ⌀10 mm, ap = 1 mm
  - Podpis: Obroty dla Vc = 150 m/min na De; Prędkość na De przy obrotach liczonych z D = 10 mm
  - Przykłady prędkości skrawania: wałek ⌀50 mm przy 2000 obr/min i ten sam wałek toczony na ⌀80 mm przy tych samych obrotach.
  - Podpis: Wałek ⌀50 mm; Wałek ⌀80 mm
  - Przykłady obrotów: Vc = 400 m/min na ⌀100 mm i frez ⌀10 mm przy Vc = 150 m/min (wartość przyjęta do rachunku).
  - Podpis: Toczenie ⌀100 mm; Frez ⌀10 mm
  - Przykład: frez ⌀3 mm przy Vc = 150 m/min na wrzecionie o maksimum 10 000 obr/min.
  - Podpis: Obroty potrzebne do Vc = 150 m/min; Prędkość skrawania przy nmax = 10 000 obr/min
  - Vornberger i in. zmierzyli to na węgliku: przy 120 m/min krawędź miała 671 °C, przy 180 m/min 715 °C.
  - Przy stałych obrotach Vc na ⌀100 mm to 314 m/min, a na ⌀50 mm już 157 m/min.
  - Przy G96 sterowanie trzyma 200 m/min, dopóki obroty nie dojdą do limitu.
  - Granica wypada na średnicy ok. 21 mm.
  - Podpis: Średnica, na której obroty przy G96 S200 osiągają limit 3000 obr/min
  - Podpis: G50 S3000 — limit obrotów, G96 S200 — Vc 200 m/min, G97 S1000 — stałe obroty przed odjazdem.
  - 2. `G50 S3000` ustawia limit obrotów 3000 obr/min. `G96 S200 M03` włącza stałą prędkość skrawania 200 m/min, wrzeciono w prawo.
  - 5. `G00 Z2.` i `G00 X56.` odsuwają nóż od czoła i ustawiają go na średnicy 56 mm.
  - F0.25` toczy przejście wzdłużne na długości 30 mm. `G01 X62.` wyprowadza nóż ponad materiał.
  - 7. `G00 Z2.` odsuwa nóż, a `G97 S1000` przed odjazdem wraca do stałych obrotów 1000 obr/min.
- [ ] Stanowcze sformułowania — czy źródło je potwierdza, czy złagodzić (2 zdania):
  - Ten sam frez przy tej samej Vc kręci się inaczej na średnicy 10 i 20 mm, więc obroty zawsze przelicza się z Vc i średnicy.
  - Na frezarce adres S to zawsze obroty, a Vc przelicza się samemu albo w kalkulatorze.
- [ ] Wzory (7): oznaczenia i jednostki jak w źródle, przykład liczbowy przeliczony.
- [ ] Programy (1): parser i walidator przechodzą (sprawdza audyt) — oceń sens technologiczny: kolejność, dojazdy, parametry.
- [ ] Rysunki (4): zgodne z tekstem, oznaczenia jak w treści.
- [ ] Język: zrozumiały dla operatora, bez skrótów bez objaśnienia.
- [ ] **Decyzja:** w edytorze pole „Stan” → „Sprawdzony” i „Opublikuj” — albo uwagi do poprawy.

### Posuw na ostrze, na obrót i minutowy

[Strona](https://gcat.pl/technologia/obliczenia/posuw) · [Edytor](https://gcat.pl/edytor/technologia/obliczenia/posuw) · dodano 2026-11-29 · poziom 1

**Źródła (8)**

- Mitsubishi Materials: Formula for face milling — prędkość skrawania, posuw na ostrze, posuw stołu, czas skrawania (informacja techniczna producenta) — [otwórz](https://www.mmc-carbide.com/us/technical_information/formula/tec_milling_formula)  
  potwierdza: vf = fz × z × n i fz = vf ÷ (z × n); przykład: fz 0,1 mm, 10 płytek, 500 obr/min daje vf 500 mm/min
- Mitsubishi Materials: Formula for turning — prędkość skrawania, posuw, czas skrawania, teoretyczna chropowatość (informacja techniczna producenta) — [otwórz](https://www.mmc-carbide.com/en_jp/technical_information/formula/tec_turning_formula)  
  potwierdza: f = l ÷ n, gdzie l — droga skrawania na minutę; przykład: 500 obr/min i 120 mm/min daje f 0,24 mm/obr
- Sandvik Coromant: Formulas and definitions for milling — metric (arkusz wzorów z materiałów szkoleniowych) — [otwórz](https://cdn.sandvik.coromant.com/files/sitecollectiondocuments/services/metal-cutting-e-learning/formulas-and-definitions/formulas-and-deinitions-for-milling-metric-enu.pdf)  
  potwierdza: vf = fz × n × zc; zc — liczba ostrzy skrawających
- Sandvik Coromant: Drilling formulas and definitions — obroty, posuw na obrót i posuw minutowy przy wierceniu (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-us/knowledge/machining-formulas-definitions/drilling-formulas-definitions)  
  potwierdza: posuw minutowy przy wierceniu vf = fn · n
- Sandvik Coromant: Entering angle and chip thickness in milling — kąt przystawienia i grubość wióra przy frezowaniu (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-us/knowledge/milling/entering-angle-and-chip-thickness)  
  potwierdza: za cienki wiór — częsta przyczyna słabej wydajności frezowania
- Kazimierz Zaleski, Jakub Matuszak: Podstawy obróbki ubytkowej (Politechnika Lubelska, Lublin 2016, ISBN 978-83-7947-224-6) — [otwórz](https://bc.pollub.pl//Content/12886/PDF/ubytkowa.pdf)  
  potwierdza: prędkość posuwu vf = fr · n; posuw na ostrze fz = fr / z, gdzie fr — posuw na obrót
- Mitsubishi Materials: Formula for turning — prędkość skrawania, posuw, czas skrawania, teoretyczna chropowatość (informacja techniczna producenta) — [otwórz](https://www.mmc-carbide.com/en_jp/technical_information/formula/tec_turning_formula)  
  potwierdza: teoretyczna wysokość nierówności h = f² / (8 · rε) · 1000 [µm]
- FANUC: Series 0i-MODEL F — Operation and Maintenance Handbook (modele 0i-TF i 0i-MF) (01, 10/2016)  
  potwierdza: G94 i G95 na frezarce; G98 i G99 na tokarce w systemie A, G94 i G95 w systemach B i C; na frezarce G98 i G99 to poziom powrotu w cyklach

**Do sprawdzenia**

- [ ] Wartości liczbowe zgodne ze źródłami (11 miejsc):
  - Przykład Mitsubishi Materials: głowica z 10 płytkami, 500 obr/min, posuw na ostrze 0,1 mm.
  - Przykład Mitsubishi Materials: wrzeciono 500 obr/min, narzędzie przesuwa się o 120 mm na minutę.
  - Żeby wrócić do 0,10 mm na ostrze, trzeba podwoić F do 800 mm/min.
  - Płytka z promieniem 0,8 mm toczy z posuwem 0,2 i 0,1 mm/obr.
  - Podpis: Posuw 0,2 mm/obr; Posuw 0,1 mm/obr
  - Wiertło ⌀10 mm, Vc = 80 m/min, fn = 0,2 mm/obr.
  - Przy kącie przystawienia mniejszym niż 90° i przy frezowaniu bokiem wiór jest cieńszy niż fz.
  - Program frezuje rowek frezem ⌀8 mm o trzech ostrzach.
  - Prędkość skrawania 120 m/min i posuw na ostrze 0,04 mm to wartości przyjęte do rachunku, a nie zalecenie.
  - Podpis: Obroty freza ⌀8 mm; Posuw minutowy
  - Podpis: Rowek szerokości 8 mm i głębokości 2 mm, F z przeliczenia posuwu na ostrze.
- [ ] Wzory (9): oznaczenia i jednostki jak w źródle, przykład liczbowy przeliczony.
- [ ] Programy (1): parser i walidator przechodzą (sprawdza audyt) — oceń sens technologiczny: kolejność, dojazdy, parametry.
- [ ] Rysunki (4): zgodne z tekstem, oznaczenia jak w treści.
- [ ] Język: zrozumiały dla operatora, bez skrótów bez objaśnienia.
- [ ] **Decyzja:** w edytorze pole „Stan” → „Sprawdzony” i „Opublikuj” — albo uwagi do poprawy.

### Grubość wióra i pocienienie

[Strona](https://gcat.pl/technologia/obliczenia/grubosc-wiora) · [Edytor](https://gcat.pl/edytor/technologia/obliczenia/grubosc-wiora) · dodano 2026-11-29 · poziom 2

**Źródła (10)**

- Sandvik Coromant: Entering angle and chip thickness in milling — kąt przystawienia i grubość wióra przy frezowaniu (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-us/knowledge/milling/entering-angle-and-chip-thickness)  
  potwierdza: przy kącie 90° fz = hex; mniejszy kąt przystawienia daje cieńszy wiór przy tym samym fz; współczynniki posuwu: 90° — 1,0, 75° — 1,0, 65° — 1,1, 45° — 1,4, 10° — 5,8 (45°: hex 0,15 mm → fz 0,21 mm); przy ae/DC poniżej 50…
- Sandvik Coromant: Metalcutting Technical Guide, część D — Milling (wyciąg z katalogu) — [otwórz](https://dcngli4g50fhp.cloudfront.net/userfiles/ad/sandvik/documents/sandvik_5747275_catalog.pdf)  
  potwierdza: fz = hex / sin κr — posuw na ostrze z grubości wióra
- Tungaloy: Slot Mills as a Machining Option — rozdz. 6: grubość wióra (hex, hm, ae/DC) i kalkulator (strona producenta) — [otwórz](https://tungaloy.com/whats-new/slotmill_tips/)  
  potwierdza: hex = 2 × fz × √((ae/DC) × (1 – ae/DC)) dla frezowania obwodowego; przy rowku hex = fz; zbyt cienki wiór — tarcie zamiast skrawania, hałas, przypalenia, szybsze zużycie, gorsza powierzchnia; przy ae/DC poniżej 10% posuw…
- Kazimierz Zaleski, Jakub Matuszak: Podstawy obróbki ubytkowej (Politechnika Lubelska, Lublin 2016, ISBN 978-83-7947-224-6) — [otwórz](https://bc.pollub.pl//Content/12886/PDF/ubytkowa.pdf)  
  potwierdza: grubość warstwy skrawanej h = f · sin κr, szerokość b = ap / sin κr, pole przekroju AD = h · b = f · ap
- Industrial Press: Machinery's Handbook, 31st Edition — Mean Chip Thickness hm and Equivalent Chip Thickness — [otwórz](https://online.flippingbook.com/view/954192180/1380/)  
  potwierdza: kąt przyporu przy frezowaniu bokiem cos AE = 1 − 2 · (ar/D)
- arXiv 2209.04197: Dry Cutting Experiments Database Ti6Al4V and Ck45 — model siły Kienzlego — [otwórz](https://arxiv.org/pdf/2209.04197)  
  potwierdza: model Kienzlego Fc = kc1.1 · b · h^(1−mc); kc1.1 przy b = h = 1 mm
- Sandvik Coromant: Specific cutting force — właściwa siła skrawania kc1 (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-gb/knowledge/materials/specific-cutting-force)  
  potwierdza: kc1 — siła dla wióra o przekroju 1 mm² i grubości 1 mm; cieńszy wiór daje większe kc
- Sandvik Coromant: Turning formulas and definitions — wzory i definicje dla toczenia (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-gb/knowledge/machining-formulas-definitions/general-turning-formulas-definitions)  
  potwierdza: mc — stała zależna od materiału, jako wartość ogólną przyjmuje się 0,29
- ISCAR: Material groups according to DIN / ISO 513 and VDI 3323 — tabela grup 1–41 z kc1 i mc (wyciąg z katalogu) — [otwórz](https://www.iscar.com/lms/wp-content/uploads/2021/04/Materials-group.pdf)  
  potwierdza: kc1 stali niestopowej 1350–1900 N/mm²
- Sandvik Coromant: Metal cutting training handbook — część Turning: kąt przystawienia a grubość wióra (2017.11) — [otwórz](https://api.dgisupply.ca/uploads/literature/0F05F3n1r0r00cFjfpG1mVHh5bNAluN3Ddh1FdO0.pdf)  
  potwierdza: przy toczeniu z kątem przystawienia 45° hex ≈ fn · 0,71

**Do sprawdzenia**

- [ ] Wartości liczbowe zgodne ze źródłami (24 miejsca):
  - Są równe przy frezie o kącie przystawienia 90°, który pracuje na co najmniej połowie średnicy.
  - Przy kącie 90° krawędź stoi prostopadle do kierunku posuwu i hex = fz.
  - Tak samo jest przy toczeniu: według podręcznika Sandvik Coromant przy kącie 45° wiór ma około 0,71 posuwu na obrót.
  - Podpis: Posuw na ostrze przy kącie przystawienia mniejszym niż 90°
  - Przykład z tabeli Sandvik Coromant: głowica 45°, grubość wióra 0,15 mm.
  - Współczynnik dla 45° wynosi 1,4.
  - Podpis: Głowica 45°
  - Przykład Sandvik Coromant: frez ⌀20 mm, ae = 2 mm, czyli 10% średnicy, wymagana grubość wióra 0,1 mm.
  - Posuw rośnie więc o około 70% w stosunku do posuwu przy pełnej grubości wióra.
  - Toczenie z f = 0,4 mm/obr i ap = 2 mm nożem 90° i nożem 45°.
  - Podpis: Nóż 90°: h i b [mm]; Nóż 45°: grubość h [mm]; Nóż 45°: szerokość b [mm]; Pole przekroju w obu przypadkach [mm²]
  - Zmienia się tylko kształt warstwy: przy 45° jest cieńsza i rozłożona na dłuższej krawędzi.
  - Frez ⌀20 mm z poprzedniego przykładu pracuje na ae = 2 mm, a potem na ae = 10 mm.
  - Podpis: ae = 2 mm; Kąt przyporu; ae = 10 mm; Kąt przyporu
  - Przy ae = 2 mm ostrze skrawa przez ok. 10% obrotu, czyli 36,9° z 360°.
  - Sandvik Coromant definiuje kc1 jako siłę dla wióra o przekroju 1 mm² i grubości 1 mm i podaje, że cieńszy wiór ma większe kc.
  - Dalej toczenie z f = 0,4 mm/obr i ap = 2 mm.
  - Przyjęto kc1 = 1500 N/mm², z zakresu ISCAR dla stali niestopowej, i mc = 0,29, wartość ogólną Sandvik Coromant.
  - Podpis: Nóż 90°: kc [N/mm²]; Nóż 90°: Fc [N]; Nóż 45°: kc [N/mm²]; Nóż 45°: Fc [N]
  - Przy tym samym przekroju nóż 45° potrzebuje o ok. 11% większej siły.
  - Przy obu korektach naraz, czyli głowicy 45° pracującej wąskim pasem, współczynniki się mnożą.
  - Przy rowku i przy ae od połowy średnicy w górę frez 90° daje hex = fz.
  - Przy ae poniżej 10% średnicy posuw często trzeba zwiększyć kilkukrotnie.
  - Nóż 95° daje wiór prawie tak gruby jak posuw, nóż 45° około 0,71 posuwu (patrz Teoria).
- [ ] Wzory (10): oznaczenia i jednostki jak w źródle, przykład liczbowy przeliczony.
- [ ] Rysunki (5): zgodne z tekstem, oznaczenia jak w treści.
- [ ] Język: zrozumiały dla operatora, bez skrótów bez objaśnienia.
- [ ] **Decyzja:** w edytorze pole „Stan” → „Sprawdzony” i „Opublikuj” — albo uwagi do poprawy.

### Czas maszynowy

[Strona](https://gcat.pl/technologia/obliczenia/czas-maszynowy) · [Edytor](https://gcat.pl/edytor/technologia/obliczenia/czas-maszynowy) · dodano 2026-11-29 · poziom 1

**Źródła (7)**

- Politechnika Rzeszowska (e-learning, slajdy wykładu): Naddatki obróbkowe i normowanie czasu — struktura normy czasu (slajdy wykładu) — [otwórz](https://e-learning.prz.edu.pl/mod/resource/view.php?id=48474)  
  potwierdza: tk = tpz/n + tj + tpt; tj = tw + tu; tw = tg + tp; tu = to + tf; definicje czasu głównego, pomocniczego, uzupełniającego i przygotowawczo-zakończeniowego
- Radosław Morek (MorekTECH): Określanie czasu maszynowego — czas główny (artykuł w serwisie; za: Wołk, Normowanie czasu pracy na obrabiarkach, WNT 1972, i Feld, WNT 2000) — [otwórz](https://procestechnologiczny.com.pl/?p=4581)  
  potwierdza: droga L = l + ld + lw; wybieg przy toczeniu 1–5 mm, przy wierceniu przelotowym 1–3 mm, przy toczeniu do odsadzenia bez wybiegu; czas uzupełniający przyjęty 12% czasu wykonania
- Mitsubishi Materials: Formula for turning — prędkość skrawania, posuw, czas skrawania, teoretyczna chropowatość (informacja techniczna producenta) — [otwórz](https://www.mmc-carbide.com/en_jp/technical_information/formula/tec_turning_formula)  
  potwierdza: Tc = lm ÷ l, l = f × n; przykład: lm 100 mm, n 1000 obr/min, f 0,2 mm/obr daje l 200 mm/min i Tc 0,5 min = 30 s
- Mitsubishi Materials: Formula for face milling — prędkość skrawania, posuw na ostrze, posuw stołu, czas skrawania (informacja techniczna producenta) — [otwórz](https://www.mmc-carbide.com/us/technical_information/formula/tec_milling_formula)  
  potwierdza: Tc = L ÷ vf, L = l + DC (długość przedmiotu plus średnica freza); przykład żeliwo FC200: frez ⌀200, 16 płytek, 200 obr/min, fz 0,25 mm, długość 300 mm — vf 800 mm/min, L 500 mm, Tc 0,625 min
- Sandvik Coromant: Metalcutting Technical Guide, część D — Milling (wyciąg z katalogu) — [otwórz](https://dcngli4g50fhp.cloudfront.net/userfiles/ad/sandvik/documents/sandvik_5747275_catalog.pdf)  
  potwierdza: Tc = lm / vf — czas skrawania przy frezowaniu
- Sandvik Coromant: Turning formulas and definitions — wzory i definicje dla toczenia (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-gb/knowledge/machining-formulas-definitions/general-turning-formulas-definitions)  
  potwierdza: Tc = lm / (fn · n) — czas skrawania przy toczeniu
- FANUC: Series 0i-MODEL F — Operation and Maintenance Handbook (modele 0i-TF i 0i-MF) (01, 10/2016)  
  potwierdza: G96 S_ i G97 S_ — stała prędkość skrawania i stałe obroty; G50 S_ — ograniczenie prędkości wrzeciona w systemie A

**Do sprawdzenia**

- [ ] Wartości liczbowe zgodne ze źródłami (14 miejsc):
  - Wybieg przy toczeniu przyjmuje się w granicach 1–5 mm, przy wierceniu otworu przelotowego 1–3 mm.
  - Przykład: długość 100 mm, 1000 obr/min, posuw 0,2 mm/obr.
  - Przykład: żeliwo, głowica ⌀200 mm z 16 płytkami, 200 obr/min, posuw na ostrze 0,25 mm, przedmiot długości 300 mm.
  - Wałek ma naddatek 4 mm na promieniu, a głębokość skrawania wynosi 2 mm, więc nóż robi dwa przejścia.
  - Długość toczenia 60 mm do odsadzenia, dobieg 2 mm, posuw 0,25 mm/obr, 1200 obr/min.
  - Czoło ⌀100 mm, G96 S200, limit 3000 obr/min, posuw 0,2 mm/obr.
  - Limit wypada na promieniu ok. 10,6 mm.
  - Czas uzupełniający to 12% czasu wykonania, jak w przykładzie MorekTECH.
  - Obroty 1200 obr/min i posuw 0,25 mm/obr to wartości przyjęte do rachunku.
  - Nóż zaczyna 2 mm przed czołem, więc droga wynosi 62 mm.
  - Podpis: Przejście wzdłużne z dobiegiem 2 mm
  - Podpis: Jedno przejście wzdłużne na ⌀36 mm, długość toczenia 60 mm plus dobieg 2 mm.
  - 2. `T0101` wybiera nóż z korekcją 1. `G97 S1200 M03` włącza stałe obroty 1200 obr/min.
  - Z2.` i `G00 X36.` ustawiają nóż ruchem szybkim 2 mm przed czołem, na średnicy 36 mm.
- [ ] Wzory (10): oznaczenia i jednostki jak w źródle, przykład liczbowy przeliczony.
- [ ] Programy (1): parser i walidator przechodzą (sprawdza audyt) — oceń sens technologiczny: kolejność, dojazdy, parametry.
- [ ] Rysunki (4): zgodne z tekstem, oznaczenia jak w treści.
- [ ] Język: zrozumiały dla operatora, bez skrótów bez objaśnienia.
- [ ] **Decyzja:** w edytorze pole „Stan” → „Sprawdzony” i „Opublikuj” — albo uwagi do poprawy.

### Wydajność skrawania Q

[Strona](https://gcat.pl/technologia/obliczenia/wydajnosc-skrawania) · [Edytor](https://gcat.pl/edytor/technologia/obliczenia/wydajnosc-skrawania) · dodano 2026-11-29 · poziom 1

**Źródła (6)**

- Sandvik Coromant: Turning formulas and definitions — wzory i definicje dla toczenia (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-gb/knowledge/machining-formulas-definitions/general-turning-formulas-definitions)  
  potwierdza: Q = vc · ap · fn [cm³/min]; Pc = vc · ap · fn · kc / (60 · 10³) [kW]
- Mitsubishi Materials: Formulae for cutting power — wzór na moc przy toczeniu, tabela Kc w zależności od posuwu, przykład (informacja techniczna producenta) — [otwórz](https://www.mmc-carbide.com/us/technical_information/formula/tec_turning_cutting_power_formula)  
  potwierdza: przykład: stal miękka, vc 120 m/min, ap 3 mm, f 0,2 mm/obr, Kc 3100 MPa
- Kazimierz Pluciński, Jan Gąsienica-Samek (Wojskowa Akademia Techniczna): Ocena skrawalności metali przy toczeniu za pomocą wskaźnika wydajności właściwej skrawania (1984, s. 32–41 (plik z Biblioteki Cyfrowej Politechniki Śląskiej)) — [otwórz](https://delibra.bg.polsl.pl//Content/47474/BCPS_51849_1984_Ocena-skrawalnosci-m.pdf)  
  potwierdza: wydajność właściwa skrawania — objętość zeskrawana na jednostkę mocy i czasu, cm³/(kW·min), jako wskaźnik skrawalności
- ISCAR: Material groups according to DIN / ISO 513 and VDI 3323 — tabela grup 1–41 z kc1 i mc (wyciąg z katalogu) — [otwórz](https://www.iscar.com/lms/wp-content/uploads/2021/04/Materials-group.pdf)  
  potwierdza: kc1 stali niestopowej 1350–1900, nierdzewnej 1875–2150, żeliwa 1150–1420, aluminium 700–800, stopów żaroodpornych 2600–3300, tytanu 1700–2110, materiałów hartowanych 4500–4700 N/mm²
- Sandvik Coromant: Formulas and definitions for milling — metric (arkusz wzorów z materiałów szkoleniowych) — [otwórz](https://cdn.sandvik.coromant.com/files/sitecollectiondocuments/services/metal-cutting-e-learning/formulas-and-definitions/formulas-and-deinitions-for-milling-metric-enu.pdf)  
  potwierdza: Q = ap × ae × vf / 1000 [cm³/min]
- ISCAR: Machining Calculations — wydajność Q przy toczeniu, frezowaniu i wierceniu, siła styczna, kc z korektą kąta natarcia, moc (ISCAR Learning Center) — [otwórz](https://www.iscar.com/lms/?p=25405)  
  potwierdza: Q przy toczeniu, frezowaniu i wierceniu; wiertło dwuostrzowe Q = π · d² / 4 · vf; spójne jednostki; przykład: frez ⌀250, 12 ostrzy, ap 5 mm, ae 180 mm, vc 120 m/min, fz 0,25 mm — n 153 obr/min, vf 459 mm/min, Q 413,1 cm…

**Do sprawdzenia**

- [ ] Wartości liczbowe zgodne ze źródłami (12 miejsc):
  - Przykład ISCAR: głowica ⌀250 mm z 12 ostrzami, ap = 5 mm, ae = 180 mm, Vc = 120 m/min, posuw na ostrze fz = 0,25 mm.
  - Toczenie z danymi z artykułu Moc i moment: Vc = 120 m/min, ap = 3 mm, posuw 0,2 mm/obr.
  - Wiercenie wiertłem ⌀10 mm z posuwem minutowym 200 mm/min (wartości przyjęte do rachunku).
  - Frez z ap = 5 mm i ae = 40 mm zbiera tyle samo co z ap = 20 mm i ae = 10 mm.
  - W obu przypadkach przekrój ma 200 mm².
  - Wiertło ⌀12 mm z artykułu Dobór parametrów wiercenia: Vc = 90 m/min, posuw 0,2 mm/obr, 2389 obr/min.
  - Wariant A: ap = 3 mm, ae = 30 mm, vf = 800 mm/min.
  - Wariant B: ap = 12 mm, ae = 6 mm, vf = 2000 mm/min.
  - Moc liczono dla kc = 2000 N/mm².
  - Wariant B jest dwa razy szybszy, ale potrzebuje dwa razy większej mocy: ok. 4,8 kW netto zamiast 2,4 kW.
  - Wymaga też freza o długości roboczej ponad 12 mm.
  - Toczenie z Q = 72 cm³/min i Kc = 3100 N/mm² z tabeli Mitsubishi Materials.
- [ ] Wzory (9): oznaczenia i jednostki jak w źródle, przykład liczbowy przeliczony.
- [ ] Rysunki (4): zgodne z tekstem, oznaczenia jak w treści.
- [ ] Język: zrozumiały dla operatora, bez skrótów bez objaśnienia.
- [ ] **Decyzja:** w edytorze pole „Stan” → „Sprawdzony” i „Opublikuj” — albo uwagi do poprawy.

### Moc i moment skrawania

[Strona](https://gcat.pl/technologia/obliczenia/moc-i-moment) · [Edytor](https://gcat.pl/edytor/technologia/obliczenia/moc-i-moment) · dodano 2026-11-29 · poziom 2

**Źródła (8)**

- Scott Smith (Cutting Tool Engineering): Spindle power and torque limitations (Cutting Tool Engineering, maj 2012) — [otwórz](https://www.ctemag.com/articles/spindle-power-and-torque-limitations)  
  potwierdza: moc i moment silnika wrzeciona jako ograniczenia; wykresy mocy i momentu od producenta obrabiarki; stały moment albo stały moment, a potem stała moc
- Sirris: Torque defines the real limit in machining — [otwórz](https://www.sirris.be/en/inspiration/torque-defines-real-limit-machining)  
  potwierdza: P = T · n / 9550; poniżej obrotów bazowych stały moment, powyżej stała moc i malejący moment; moment potrzebny do skrawania zależy od siły i średnicy, nie od obrotów
- Sandvik Coromant: Specific cutting force — właściwa siła skrawania kc1 (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-gb/knowledge/materials/specific-cutting-force)  
  potwierdza: kc1 — siła w kierunku skrawania dla wióra o przekroju 1 mm² i grubości 1 mm, różna w grupach materiałów; kc1 dla kąta natarcia 0°; dodatni kąt natarcia zmniejsza kc; cieńszy wiór — większe kc
- Sandvik Coromant: Metalcutting Technical Guide, część D — Milling (wyciąg z katalogu) — [otwórz](https://dcngli4g50fhp.cloudfront.net/userfiles/ad/sandvik/documents/sandvik_5747275_catalog.pdf)  
  potwierdza: kc = kc1 · hm^(−mc); moc ze sprawnością η
- ISCAR: Machining Calculations — wydajność Q przy toczeniu, frezowaniu i wierceniu, siła styczna, kc z korektą kąta natarcia, moc (ISCAR Learning Center) — [otwórz](https://www.iscar.com/lms/?p=25405)  
  potwierdza: kc = kc1 × hm^(−mc) × (1 − γ/100); przykład kc1 2450 N/mm², mc 0,23, hm 0,1 mm, γ 10° — kc 3745 N/mm²; moc frezowania P = a × b × kc × vf / (6 × 10⁷); przykład frez ⌀16, 4 ostrza, vc 120 m/min, fz 0,1 mm — n 2387 obr/mi…
- Sandvik Coromant: Turning formulas and definitions — wzory i definicje dla toczenia (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-gb/knowledge/machining-formulas-definitions/general-turning-formulas-definitions)  
  potwierdza: Pc = vc · ap · fn · kc / (60 · 10³) [kW]
- Sandvik Coromant: Formulas and definitions for milling — metric (arkusz wzorów z materiałów szkoleniowych) — [otwórz](https://cdn.sandvik.coromant.com/files/sitecollectiondocuments/services/metal-cutting-e-learning/formulas-and-definitions/formulas-and-deinitions-for-milling-metric-enu.pdf)  
  potwierdza: Pc = ae × ap × vf × kc / (60 × 10⁶) [kW]; Mc = Pc × 30 × 10³ / (π × n) [Nm]
- Mitsubishi Materials: Formulae for cutting power — wzór na moc przy toczeniu, tabela Kc w zależności od posuwu, przykład (informacja techniczna producenta) — [otwórz](https://www.mmc-carbide.com/us/technical_information/formula/tec_turning_cutting_power_formula)  
  potwierdza: Pc = ap × f × vc × Kc / (60 × 10³ × η); tabela Kc zależna od posuwu; przykład: stal miękka, vc 120 m/min, ap 3 mm, f 0,2 mm/obr, Kc 3100 MPa, η 0,8 — Pc 4,65 kW

**Do sprawdzenia**

- [ ] Wartości liczbowe zgodne ze źródłami (15 miejsc):
  - kc1 to siła w kierunku skrawania potrzebna do zebrania wióra o przekroju 1 mm² i grubości 1 mm.
  - Kąt natarcia γ. kc1 dotyczy płytki o kącie natarcia 0°.
  - Przykład ISCAR: kc1 = 2450 N/mm², mc = 0,23, grubość wióra 0,1 mm, kąt natarcia 10°.
  - Przykład Mitsubishi Materials: toczenie stali miękkiej, Vc = 120 m/min, ap = 3 mm, posuw 0,2 mm/obr.
  - Kc = 3100 MPa z tabeli dla tego posuwu, sprawność maszyny 0,8.
  - Przykład ISCAR: frez ⌀16 mm o 4 ostrzach, Vc = 120 m/min, fz = 0,1 mm, przekrój 4 × 9,5 mm, kc z poprzedniego przykładu.
  - Podpis: Posuw minutowy przy 2387 obr/min; Moc skrawania; Moment na wrzecionie
  - kc to siła na 1 mm² przekroju warstwy, więc siła skrawania przy toczeniu to kc razy ap razy fn.
  - Dane Mitsubishi Materials: Kc = 3100 N/mm², ap = 3 mm, posuw 0,2 mm/obr, toczenie na ⌀60 mm przy Vc = 120 m/min (średnica przyjęta do rachunku).
  - Podpis: Siła skrawania; Moment z siły; Obroty [obr/min]; Moment z mocy netto 3,72 kW
  - Dla danych Mitsubishi wychodzi 3,72 kW, a po podzieleniu przez sprawność 0,8 wychodzi 4,65 kW jak wyżej.
  - Te same parametry jak wyżej, ale średnica 200 mm.
  - Moc napędu ze sprawnością 0,8 to 4,65 kW, jak w przykładzie Mitsubishi.
  - Wrzeciono 11 kW z momentem 70 Nm poniżej 1500 obr/min przyjęto do rachunku.
  - Moc mieści się z dużym zapasem, ale wrzeciono daje tylko 70 Nm.
- [ ] Wzory (8): oznaczenia i jednostki jak w źródle, przykład liczbowy przeliczony.
- [ ] Rysunki (3): zgodne z tekstem, oznaczenia jak w treści.
- [ ] Język: zrozumiały dla operatora, bez skrótów bez objaśnienia.
- [ ] **Decyzja:** w edytorze pole „Stan” → „Sprawdzony” i „Opublikuj” — albo uwagi do poprawy.

### Dobór parametrów wiercenia

[Strona](https://gcat.pl/technologia/obliczenia/dobor-parametrow-wiercenia) · [Edytor](https://gcat.pl/edytor/technologia/obliczenia/dobor-parametrow-wiercenia) · dodano 2026-12-08 · poziom 2

**Źródła (7)**

- FANUC: Series 0i-MODEL F — Operation and Maintenance Handbook (modele 0i-TF i 0i-MF) (01, 10/2016)  
  potwierdza: G83 — wiercenie z wycofaniem do płaszczyzny R po każdym kroku Q; powrót ruchem szybkim do luzu d nad poprzednią głębokością, d z parametru
- Haas Automation: Mill Operator's Manual — G-codes — [otwórz](https://www.haascnc.com)  
  potwierdza: Q, płaszczyzna R i wycofanie w G83
- Sandvik Coromant: Formulas and definitions for drilling — metric (arkusz wzorów z materiałów szkoleniowych, s. H 81) — [otwórz](https://cdn.sandvik.coromant.com/files/sitecollectiondocuments/services/metal-cutting-e-learning/formulas-and-definitions/formulas-and-deinitions-for-drilling-metric-enu.pdf)  
  potwierdza: n = vc · 1000 / (π · Dc), vf = fn · n, Q = vc · Dc · fn / 4, Pc = vc · Dc · fn · kc / (240 · 10³), Mc = Pc · 30 · 10³ / (π · n), Ff ≈ 0,5 · kc · (Dc / 2) · fn · sin κr; jednostki
- Sandvik Coromant: Drilling formulas and definitions — obroty, posuw na obrót i posuw minutowy przy wierceniu (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-us/knowledge/machining-formulas-definitions/drilling-formulas-definitions)  
  potwierdza: prędkość skrawania wiertła z płytkami spada od pełnej wartości na obwodzie do zera w osi
- Sandvik Coromant: Turning formulas and definitions — wzory i definicje dla toczenia (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-gb/knowledge/machining-formulas-definitions/general-turning-formulas-definitions)  
  potwierdza: Tc = lm / (fn · n) — czas skrawania z długości i posuwu na obrót
- Sandvik Coromant: Specific cutting force — właściwa siła skrawania kc1 (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-gb/knowledge/materials/specific-cutting-force)  
  potwierdza: kc zależy od grupy materiału; cieńszy wiór — większe kc
- Sandvik Coromant: Metalcutting Technical Guide, część D — Milling (wyciąg z katalogu) — [otwórz](https://dcngli4g50fhp.cloudfront.net/userfiles/ad/sandvik/documents/sandvik_5747275_catalog.pdf)  
  potwierdza: moc pobierana przez napęd = moc netto podzielona przez sprawność η

**Do sprawdzenia**

- [ ] Wartości liczbowe zgodne ze źródłami (12 miejsc):
  - Przykład (wartości przyjęte do rachunku): wiertło z węglika ⌀12 mm, kąt wierzchołkowy 140°, Vc = 90 m/min, fn = 0,2 mm/obr, właściwy opór skrawania kc = 2000 N/mm².
  - Kąt przystawienia to połowa kąta wierzchołkowego: κr = 70°.
  - Otwór przelotowy w płytce 30 mm z wyjściem stożka to droga około 34 mm:
  - Otwór z programu niżej: Z−34, R2, Q10, posuw 478 mm/min.
  - Luz d = 1 mm i posuw szybki 10 m/min przyjęto do rachunku.
  - Wiertło wchodzi cztery razy, a droga posuwu rośnie z 36 do 39 mm.
  - Podpis: Cykl G81: sam posuw roboczy; Cykl G83: posuw roboczy i 165 mm ruchów szybkich
  - Przy Q = 5 mm wiertło wchodzi siedem razy i cykl trwa ok. 6,9 s, przy Q = 20 mm dwa razy i ok. 5,1 s.
  - Program wierci otwór ⌀12 mm przez płytkę grubości 30 mm cyklem G83, z wyprowadzeniem wióra co 10 mm.
  - Podpis: Otwór ⌀12 mm przez płytkę 30 mm: S i F z przykładu rachunkowego, cykl G83 z krokiem 10 mm.
  - 1. `T1 M06` wymienia narzędzie na wiertło ⌀12 mm. `G00 G43 H1 Z50.` włącza korekcję długości z rejestru H1.
  - F478` wierci krokami po 10 mm do Z−34 z posuwem 478 mm/min.
- [ ] Wzory (6): oznaczenia i jednostki jak w źródle, przykład liczbowy przeliczony.
- [ ] Programy (1): parser i walidator przechodzą (sprawdza audyt) — oceń sens technologiczny: kolejność, dojazdy, parametry.
- [ ] Rysunki (2): zgodne z tekstem, oznaczenia jak w treści.
- [ ] Język: zrozumiały dla operatora, bez skrótów bez objaśnienia.
- [ ] **Decyzja:** w edytorze pole „Stan” → „Sprawdzony” i „Opublikuj” — albo uwagi do poprawy.

### Dobór parametrów toczenia i wytaczania

[Strona](https://gcat.pl/technologia/obliczenia/dobor-parametrow-toczenia) · [Edytor](https://gcat.pl/edytor/technologia/obliczenia/dobor-parametrow-toczenia) · dodano 2026-12-08 · poziom 2

**Źródła (11)**

- Sandvik Coromant: How to choose correct turning insert — dobór płytki tokarskiej (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-gb/knowledge/general-turning/how-to-choose-correct-turning-insert)  
  potwierdza: obszar pracy każdej geometrii w układzie posuw–głębokość skrawania na podstawie akceptowalnego łamania wióra
- Sandvik Coromant: Troubleshooting in turning — kontrola wióra, chropowatość, zadziory (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-us/knowledge/general-turning/troubleshooting-turning)  
  potwierdza: długi wiór — za mały posuw lub głębokość dla geometrii; bardzo krótki, sklejony wiór — za duży posuw, skrócona trwałość albo pęknięcie płytki
- Mitsubishi Materials: Advanced Turning — kurs e-learningowy producenta, rozdziały Chip control, Factors affecting chip control, Functions of chip breakers, Basics of designing chip breakers — [otwórz](https://www.mmc-carbide.com/permanent/courses/75/chip-control.html)  
  potwierdza: większa prędkość zawęża obszar łamania wióra, chłodziwo go poszerza
- Mitsubishi Materials: Chip control for turning — warunki łamania wióra przy toczeniu stali (typy A–E), wpływ prędkości i chłodziwa (informacja techniczna producenta) — [otwórz](https://mitsubishicarbide.net/contents/mhg/ru/html/product/technical_information/information/kirikuzu.html)  
  potwierdza: typy wióra A–E: A splątany, B długi regularny, C i D dobre, E poniżej jednego zwoju, rozpryskiwanie
- Sandvik Coromant: How to improve tool life in turning — wpływ vc, fn i ap na trwałość, skutki za małych i za dużych wartości (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-gb/knowledge/general-turning/how-to-improve-tool-life-in-turning)  
  potwierdza: vc ma duży wpływ na trwałość ostrza, fn mniejszy, ap mały; skutki za małych i za dużych wartości vc, fn i ap
- Sandvik Coromant: How to achieve good component quality in turning — wiór, kąt przystawienia, chropowatość, płytki wiper (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-gb/knowledge/general-turning/how-to-achieve-good-component-quality-in-turning)  
  potwierdza: zaczynać od małego posuwu i zwiększać go dla łamania wióra; za mała vc daje słabą trwałość; głębokość skrawania większa niż promień naroża zmniejsza ugięcie promieniowe płytki; przy drganiach mniejszy promień naroża; pł…
- Sandvik Coromant: Turning formulas and definitions — wzory i definicje dla toczenia (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-gb/knowledge/machining-formulas-definitions/general-turning-formulas-definitions)  
  potwierdza: n = vc · 1000 / (π · Dm), Pc = vc · ap · fn · kc / (60 · 10³), Tc = lm / (fn · n)
- Mitsubishi Materials: Formula for turning — prędkość skrawania, posuw, czas skrawania, teoretyczna chropowatość (informacja techniczna producenta) — [otwórz](https://www.mmc-carbide.com/en_jp/technical_information/formula/tec_turning_formula)  
  potwierdza: h = f² / (8 · rε) · 1000 — teoretyczna wysokość nierówności [µm]
- Sandvik Coromant: Turning tool set-up (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-us/knowledge/general-turning/tool-set-up)  
  potwierdza: maksymalny zalecany wysięg wytaczaków stalowych, węglikowych i tłumionych przy toczeniu, toczeniu rowków i gwintów
- Mitsubishi Materials: Tool overhang and L/D — kurs e-learningowy producenta (toczenie) — [otwórz](https://www.mmc-carbide.com/permanent/courses/85/tool-overhand-and-ld.html)  
  potwierdza: L/D — wysięg od imaka do ostrza przez średnicę; wytaczak stalowy przy L/D ponad 4–5 skłonny do drgań, co ogranicza głębokość skrawania i posuw
- Sandvik Coromant: Silent Tools for turning — how to use: wysięg, długość mocowania (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-gb/tools/silent-tools/what-is-silent-tools/silent-tools-turning/how-to-use-silent-tools-turning)  
  potwierdza: wytaczaki tłumione przy wysięgu ponad 3 × D; długość mocowania co najmniej 4 × D

**Do sprawdzenia**

- [ ] Wartości liczbowe zgodne ze źródłami (24 miejsca):
  - Przykład (wartości przyjęte do rachunku): wałek ze stali ⌀60 mm, długość toczenia 50 mm, właściwy opór skrawania kc = 2000 N/mm².
  - Zgrubnie ap = 2 mm, fn = 0,3 mm/obr, Vc = 200 m/min.
  - Na gotowo płytka z rε = 0,4 mm i fn = 0,1 mm/obr.
  - Podpis: Obroty na ⌀60 mm; Moc netto przejścia zgrubnego; Czas przejścia zgrubnego
  - Dla rε 0,4 mm i fn 0,1 mm/obr wychodzi około 3,1 µm.
  - Przy przejściu wykańczającym ap = 0,5 mm, czyli więcej niż rε = 0,4 mm.
  - Według Mitsubishi Materials wytaczak stalowy przy L/D ponad 4–5 łatwo wpada w drgania, co ogranicza głębokość i posuw.
  - Dla stalowego tłumionego podano 7 × BD (krótka odmiana) i 10 × BD (długa).
  - Tabela: stal · 4 × BD · 3 × BD · 3 × BD
  - Tabela: węglik · 6 × BD · 5 × BD · 5 × BD
  - Tabela: stal, tłum. · 7–10 × BD · 5 × BD · 5 × BD
  - Tabela: węglik, tłum. · 14 × BD · 7 × BD · 7 × BD
  - Przykład (wartości przyjęte do rachunku): otwór głębokości 60 mm wymaga wysięgu około 65 mm.
  - Wytaczak stalowy ⌀16 mm daje 65 / 16 ≈ 4,1 × BD, czyli ponad granicę 4 × BD.
  - Wytaczak stalowy ⌀20 mm daje 3,25 × BD, jeśli otwór mieści ten trzonek.
  - Druga droga to wytaczak węglikowy ⌀16 mm.
  - Dla wytaczaków tłumionych Sandvik Coromant zaleca długość mocowania co najmniej 4 × D.
  - Program toczy wałek z pręta ⌀60 mm: dwa przejścia zgrubne po 2 mm i przejście wykańczające drugim nożem.
  - Podpis: Wałek ⌀51 z pręta ⌀60: dwa przejścia zgrubne ap 2 mm, F0.3; wykańczanie płytką rε 0,4 mm, ap 0,5 mm, F0.1.
  - 1. `T0101` wybiera nóż zgrubny z płytką CNMG 120408. `G50 S2500` ustawia limit obrotów 2500 obr/min.
  - 2. `G96 S200 M03` włącza stałą prędkość skrawania 200 m/min, `M08` włącza chłodziwo.
  - F0.3` toczą pierwsze przejście zgrubne: z ⌀60 na ⌀56, czyli ap = 2 mm.
  - 5. `T0202` wybiera nóż wykańczający z płytką DNMG 110404, czyli rε = 0,4 mm. `G96 S250 M03` zmienia prędkość skrawania na 250 m/min (wartość przyjęta do rachunku).
  - F0.1` toczą przejście wykańczające na ⌀51, ap = 0,5 mm.
- [ ] Wzory (2): oznaczenia i jednostki jak w źródle, przykład liczbowy przeliczony.
- [ ] Programy (1): parser i walidator przechodzą (sprawdza audyt) — oceń sens technologiczny: kolejność, dojazdy, parametry.
- [ ] Rysunki (2): zgodne z tekstem, oznaczenia jak w treści.
- [ ] Język: zrozumiały dla operatora, bez skrótów bez objaśnienia.
- [ ] **Decyzja:** w edytorze pole „Stan” → „Sprawdzony” i „Opublikuj” — albo uwagi do poprawy.
