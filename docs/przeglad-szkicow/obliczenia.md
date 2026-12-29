# Przegląd szkiców — Obliczenia

Plik generowany: `npm run przeglad:szkice`. Artykułów w stanie „szkic”: 9. Spis i instrukcja: [README](README.md).

### Prędkość skrawania i obroty wrzeciona

[Strona](https://gcat.pl/technologia/obliczenia/predkosc-skrawania) · [Edytor](https://gcat.pl/edytor/technologia/obliczenia/predkosc-skrawania) · dodano 2026-11-21 · poziom 1

**Źródła (10)**

- Sandvik Coromant: Formulas and definitions for milling — metric (arkusz wzorów z materiałów szkoleniowych) — [otwórz](https://cdn.sandvik.coromant.com/files/sitecollectiondocuments/services/metal-cutting-e-learning/formulas-and-definitions/formulas-and-deinitions-for-milling-metric-enu.pdf)  
  potwierdza: vc = π · Dcap · n / 1000 i n = vc · 1000 / (π · Dcap); Dcap — średnica skrawania na głębokości ap
- Sandvik Coromant: Turning formulas and definitions — wzory i definicje dla toczenia (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-gb/knowledge/machining-formulas-definitions/general-turning-formulas-definitions)  
  potwierdza: n = vc · 1000 / (π · Dm); Dm — obrabiana średnica detalu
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

- [ ] Wartości liczbowe zgodne ze źródłami (27 miejsc):
  - Przy tej samej prędkości skrawania frez ⌀10 mm potrzebuje dwa razy więcej obrotów niż frez ⌀20 mm.
  - Frez ⌀10 mm ma pracować z vc = 150 m/min (wartość przyjęta do rachunku).
  - Podpis: Obroty freza ⌀10 mm
  - W drugą stronę: porównaj dwa stopnie wałka, ⌀50 i ⌀80 mm, przy tych samych 2000 obr/min.
  - Podpis: Stopień ⌀50 mm; Stopień ⌀80 mm
  - Przykład: frez kulisty ⌀10 mm, ap = 1 mm, vc = 150 m/min.
  - Podpis: Średnica efektywna freza kulistego; Frez ⌀10 mm, ap = 1 mm
  - Podpis: Obroty liczone z De; vc na De, gdy obroty policzono z D = 10 mm
  - Przykład: frez ⌀3 mm, vc = 150 m/min, wrzeciono do 10 000 obr/min.
  - Podpis: Obroty potrzebne do vc = 150 m/min; Prędkość skrawania przy 10 000 obr/min
  - Na wykresie porównujesz dwie nastawy dla tego samego czoła ⌀100 mm: G97 S1000 oraz G96 S200 z limitem G50 S3000.
  - Na ⌀64 mm obie nastawy dają tę samą prędkość.
  - Dopiero na ⌀21 mm wrzeciono osiąga limit obrotów:
  - Podpis: Średnica, na której G96 S200 osiąga limit 3000 obr/min
  - Limit dobiera się do uchwytu, szczęk, detalu i zamocowania. 3000 obr/min w przykładzie to wartość przyjęta.
  - Dopiero przed odjazdem G97 S1000 ustala 1000 obr/min.
  - Założenia: tokarka Fanuc w systemie A, wymiary w mm, X w średnicach, posuw w mm/obr (G99), Z0 na gotowym czole, pręt ⌀60 mm z naddatkiem 1 mm na czole.
  - Tabela: ⌀56 mm, przejście wzdłużne, F0.25 · 1137 obr/min, 200 m/min, 284 mm/min · 1000 obr/min, 176 m/min, 250 mm/min
  - Tabela: ⌀21,2 mm, czoło, F0.15 · 3000 obr/min, 200 m/min, 450 mm/min · 1000 obr/min, 67 m/min, 150 mm/min
  - Tabela: ⌀10 mm, czoło, F0.15 · 3000 obr/min, 94 m/min, 450 mm/min · 1000 obr/min, 31 m/min, 150 mm/min
  - 2. `G50 S3000` ustawia limit obrotów. `G96 S200 M03` włącza stałą prędkość skrawania 200 m/min, wrzeciono w prawo.
  - Z2.` dojeżdża 2 mm przed czoło, poza średnicą pręta. `G00 Z0.` ustawia ostrze na poziomie gotowego czoła, 1 mm od materiału na promieniu.
  - Punkt programowany przechodzi 0,8 mm za oś, żeby naroże o promieniu 0,8 mm zebrało materiał w środku.
  - Od ⌀21,2 mm w odczycie jest „limit G50”.
  - 5. `G00 Z2.` i `G00 X56.` odsuwają nóż od czoła i ustawiają go na średnicy przejścia, czyli ap = 2 mm.
  - Od Z2 do Z−30 to 32 mm drogi, z czego 30 mm w materiale. `G01 X62.` wychodzi po czole stopnia.
  - W doświadczeniu Vornberger i współautorów po zwiększeniu vc ze 120 do 180 m/min maksymalna temperatura na krawędzi węglika wzrosła z 671 do 715 °C.
- [ ] Wzory (7): oznaczenia i jednostki jak w źródle, przykład liczbowy przeliczony.
- [ ] Programy (2): parser i walidator przechodzą (sprawdza audyt) — oceń sens technologiczny: kolejność, dojazdy, parametry.
- [ ] Rysunki (4): zgodne z tekstem, oznaczenia jak w treści.
- [ ] Język: zrozumiały dla operatora, bez skrótów bez objaśnienia.
- [ ] **Decyzja:** na końcu artykułu „Oznacz jako sprawdzony” (tryb edycji) albo uwagi do poprawy.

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

- [ ] Wartości liczbowe zgodne ze źródłami (20 miejsc):
  - Katalog podaje 0,04 mm na ostrze.
  - Przykład Mitsubishi Materials: głowica z 10 płytkami, 500 obr/min, posuw na ostrze 0,1 mm.
  - W drugą stronę: 500 obr/min i 120 mm/min (przykład Mitsubishi Materials).
  - Ustaw 2000 obr/min i 0,10 mm na ostrze, a potem zmień liczbę ostrzy z dwóch na cztery.
  - Między przejściami kolejnych ostrzy oś freza wciąż przesuwa się o 0,10 mm.
  - Po zmianie freza na czteroostrzowy na jedno ostrze przypada 0,05 mm.
  - Podpis: Dwie próby przy n = 2000 obr/min (wartości przyjęte do rachunku)
  - Żeby po wymianie freza zachować 0,10 mm na ostrze, z obliczeń wynika F800.
  - Przy prostym ostrzu i kącie przystawienia 90° największa grubość jest równa fz, jeśli frez pracuje na co najmniej połowie średnicy.
  - Frez ⌀10 mm na szerokości 1 mm i z fz = 0,10 mm daje najwyżej 0,06 mm.
  - Odpowiedź na pytanie z początku: frez ⌀8 mm o trzech ostrzach, vc = 120 m/min, fz = 0,04 mm (wartości przyjęte do rachunku).
  - Podpis: Obroty freza ⌀8 mm; Posuw minutowy
  - Założenia: G54 w narożu na górnej powierzchni, materiał X0–80, Y0–40, Z0 do −20, zaciski poza torem, oś freza prowadzona środkiem rowka (G40).
  - Podpis: Rowek szerokości 8 mm i głębokości 2 mm: F200 w powietrzu, F573 w materiale.
  - Do krawędzi freza zostaje 6 mm.
  - To 7 mm poza materiałem, czyli ok. 2,1 s.
  - Blok ma 100 mm i trwa ok. 10,5 s, choć materiał ma 80 mm.
  - Na frezarce Fanuc F przy G94 to mm/min, a przy G95 mm/obr.
  - Przykład: wiertło ⌀10 mm, vc = 80 m/min, fn = 0,2 mm/obr (wartości przyjęte do rachunku).
  - Podpis: Promień 0,8 mm, posuw 0,2 mm/obr; Promień 0,8 mm, posuw 0,1 mm/obr
- [ ] Wzory (7): oznaczenia i jednostki jak w źródle, przykład liczbowy przeliczony.
- [ ] Programy (1): parser i walidator przechodzą (sprawdza audyt) — oceń sens technologiczny: kolejność, dojazdy, parametry.
- [ ] Rysunki (4): zgodne z tekstem, oznaczenia jak w treści.
- [ ] Język: zrozumiały dla operatora, bez skrótów bez objaśnienia.
- [ ] **Decyzja:** na końcu artykułu „Oznacz jako sprawdzony” (tryb edycji) albo uwagi do poprawy.

### Grubość wióra i pocienienie

[Strona](https://gcat.pl/technologia/obliczenia/grubosc-wiora) · [Edytor](https://gcat.pl/edytor/technologia/obliczenia/grubosc-wiora) · dodano 2026-11-29 · poziom 2

**Źródła (10)**

- Sandvik Coromant: Entering angle and chip thickness in milling — kąt przystawienia i grubość wióra przy frezowaniu (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-us/knowledge/milling/entering-angle-and-chip-thickness)  
  potwierdza: przy kącie 90° fz = hex; mniejszy kąt przystawienia daje cieńszy wiór przy tym samym fz; współczynniki posuwu: 90° — 1,0, 75° — 1,0, 65° — 1,1, 45° — 1,4, 10° — 5,8 (45°: hex 0,15 mm → fz 0,21 mm); przy ae/DC poniżej 50…
- Sandvik Coromant: Metalcutting Technical Guide, część D — Milling (wyciąg z katalogu) — [otwórz](https://dcngli4g50fhp.cloudfront.net/userfiles/ad/sandvik/documents/sandvik_5747275_catalog.pdf)  
  potwierdza: fz = hex / sin κr — posuw na ostrze z grubości wióra
- Tungaloy: Slot Mills as a Machining Option — rozdz. 6: grubość wióra (hex, hm, ae/DC) i kalkulator (strona producenta) — [otwórz](https://tungaloy.com/whats-new/slotmill_tips/)  
  potwierdza: hex = 2 × fz × √((ae/DC) × (1 – ae/DC)) dla frezowania obwodowego; przy rowku hex = fz; zbyt cienki wiór — tarcie zamiast skrawania, hałas, przypalenia, szybsze zużycie, gorsza powierzchnia
- Kazimierz Zaleski, Jakub Matuszak: Podstawy obróbki ubytkowej (Politechnika Lubelska, Lublin 2016, ISBN 978-83-7947-224-6) — [otwórz](https://bc.pollub.pl//Content/12886/PDF/ubytkowa.pdf)  
  potwierdza: grubość warstwy skrawanej h = f · sin κr, szerokość b = ap / sin κr, pole przekroju AD = h · b = f · ap
- Industrial Press: Machinery's Handbook, 31st Edition — Mean Chip Thickness hm and Equivalent Chip Thickness — [otwórz](https://online.flippingbook.com/view/954192180/1380/)  
  potwierdza: kąt zaangażowania przy frezowaniu bokiem cos AE = 1 − 2 · (ar/D)
- H. Klippel, S. Süssmaier, M. Kuffa, K. Wegener (ETH Zürich, IWF): Dry Cutting Experiments Database Ti6Al4V and Ck45 (arXiv 2209.04197) — [otwórz](https://arxiv.org/pdf/2209.04197)  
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

- [ ] Wartości liczbowe zgodne ze źródłami (16 miejsc):
  - Przy prostym ostrzu o kącie przystawienia κr = 90° i frezie pracującym na co najmniej połowie średnicy hex = fz.
  - Przykład: frez ⌀20 mm, ae = 2 mm, katalog podaje już skorygowane 0,17 mm.
  - Kolejne dzielenie przez 0,6 dałoby 0,28 mm, a grubość warstwy 0,17 mm zamiast zamierzonych 0,10 mm.
  - Frez 90° pracujący bokiem.
  - Podpis: Współczynnik pocienienia; Grubość warstwy przy κr = 90°
  - Przykład Sandvik Coromant: frez ⌀20 mm, ae = 2 mm, docelowa grubość 0,1 mm.
  - Z rachunku wychodzi posuw większy o dwie trzecie, a po zaokrągleniu do 0,17 mm o 70%.
  - Przykład z tabeli Sandvik Coromant: głowica 45°, hex = 0,15 mm.
  - Podpis: Posuw na ostrze przy kącie mniejszym niż 90°
  - Podpis: Głowica 45°
  - Przykład. fn = 0,4 mm/obr i ap = 2 mm, nóż 45° (wartości przyjęte do rachunku).
  - Nóż 90° daje po prostu h = 0,4 mm i b = 2 mm.
  - Im cieńsza warstwa, tym większa siła na 1 mm² przekroju, czyli kc.
  - Przyjęto kc1 = 1500 N/mm², z zakresu ISCAR dla stali niestopowej, i mc = 0,29, wartość ogólną Sandvik Coromant.
  - Podpis: Nóż 90°, kc ≈ 1957 N/mm²; Nóż 45°, kc ≈ 2163 N/mm²
  - Przy tym samym polu przekroju model przewiduje wzrost głównej siły skrawania o 10,6%.
- [ ] Stanowcze sformułowania — czy źródło je potwierdza, czy złagodzić (1 zdanie):
  - Te dwie liczby bywają równe, ale nie zawsze.
- [ ] Wzory (9): oznaczenia i jednostki jak w źródle, przykład liczbowy przeliczony.
- [ ] Rysunki (5): zgodne z tekstem, oznaczenia jak w treści.
- [ ] Język: zrozumiały dla operatora, bez skrótów bez objaśnienia.
- [ ] **Decyzja:** na końcu artykułu „Oznacz jako sprawdzony” (tryb edycji) albo uwagi do poprawy.

### Czas przejścia i czas cyklu

[Strona](https://gcat.pl/technologia/obliczenia/czas-maszynowy) · [Edytor](https://gcat.pl/edytor/technologia/obliczenia/czas-maszynowy) · dodano 2026-11-29 · poziom 1

**Źródła (7)**

- Politechnika Rzeszowska (e-learning, slajdy wykładu): Naddatki obróbkowe i normowanie czasu — struktura normy czasu (slajdy wykładu) — [otwórz](https://e-learning.prz.edu.pl/mod/resource/view.php?id=48474)  
  potwierdza: tk = tpz/n + tj + tpt; tj = tw + tu; tw = tg + tp; tu = to + tf; definicje czasu głównego, pomocniczego, uzupełniającego i przygotowawczo-zakończeniowego
- Radosław Morek (MorekTECH): Określanie czasu maszynowego — czas główny (artykuł w serwisie; za: Wołk, Normowanie czasu pracy na obrabiarkach, WNT 1972, i Feld, WNT 2000) — [otwórz](https://procestechnologiczny.com.pl/?p=4581)  
  potwierdza: droga L = l + ld + lw; wybieg przy toczeniu 1–5 mm, przy wierceniu przelotowym 1–3 mm, przy toczeniu do odsadzenia bez wybiegu; czas uzupełniający przyjęty 12% czasu wykonania
- Mitsubishi Materials: Formula for turning — prędkość skrawania, posuw, czas skrawania, teoretyczna chropowatość (informacja techniczna producenta) — [otwórz](https://www.mmc-carbide.com/en_jp/technical_information/formula/tec_turning_formula)  
  potwierdza: Tc = lm ÷ l, l = f × n; przykład: lm 100 mm, n 1000 obr/min, f 0,2 mm/obr daje l 200 mm/min i Tc 0,5 min = 30 s
- Mitsubishi Materials: Formula for face milling — prędkość skrawania, posuw na ostrze, posuw stołu, czas skrawania (informacja techniczna producenta) — [otwórz](https://www.mmc-carbide.com/us/technical_information/formula/tec_milling_formula)  
  potwierdza: Tc = L ÷ vf, L = l + DC (długość przedmiotu plus średnica freza); przykład żeliwo FC200: frez ⌀200, 16 płytek, 200 obr/min, fz 0,25 mm, długość 300 mm, szerokość 100 mm — vf 800 mm/min, L 500 mm, Tc 0,625 min
- Sandvik Coromant: Metalcutting Technical Guide, część D — Milling (wyciąg z katalogu) — [otwórz](https://dcngli4g50fhp.cloudfront.net/userfiles/ad/sandvik/documents/sandvik_5747275_catalog.pdf)  
  potwierdza: Tc = lm / vf — czas skrawania przy frezowaniu
- Sandvik Coromant: Turning formulas and definitions — wzory i definicje dla toczenia (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-gb/knowledge/machining-formulas-definitions/general-turning-formulas-definitions)  
  potwierdza: Tc = lm / (fn · n) — czas skrawania przy toczeniu
- FANUC: Series 0i-MODEL F — Operation and Maintenance Handbook (modele 0i-TF i 0i-MF) (01, 10/2016)  
  potwierdza: G96 S_ i G97 S_ — stała prędkość skrawania i stałe obroty; G50 S_ — ograniczenie prędkości wrzeciona w systemie A

**Do sprawdzenia**

- [ ] Wartości liczbowe zgodne ze źródłami (16 miejsc):
  - Nóż pokonuje 62 mm.
  - Pierwsze 2 mm przejeżdża przed materiałem, a następne 60 mm toczy wałek.
  - Przy 1200 obr/min i posuwie 0,25 mm/obr pokonuje 300 mm w minutę, czyli 5 mm w sekundę.
  - Program toczy jedno przejście na wałku ⌀40 mm.
  - Podpis: Jedno przejście wzdłużne na ⌀36 mm: dobieg 2 mm, 60 mm toczenia i wyjazd po czole stopnia.
  - Tabela: `G01 Z-60.` · 62 mm · 12,4 s
  - Tabela: `G01 X42.` · 3 mm · 0,6 s
  - Tabela: Oba ruchy robocze · 65 mm · 13,0 s
  - Blok `G01 X42.` przesuwa nóż o 3 mm, bo X podaje średnicę.
  - Dolicza on ruchy szybkie z prędkością 20 m/min, przyjętą z góry.
  - Z2.` i `G00 X36.` ustawiają nóż 2 mm przed czołem, na średnicy 36 mm.
  - Naddatek 4 mm na promieniu i głębokość 2 mm to dwa przejścia.
  - Blok żeliwny 300 × 100 mm, głowica ⌀200 mm z 16 płytkami, 200 obr/min, posuw na ostrze 0,25 mm.
  - Z dodatkowymi 5 mm luzu z każdej strony droga rośnie do 510 mm, a czas do ok. 38 s.
  - Czoło ⌀100 mm, G96 S200, limit 3000 obr/min, posuw 0,2 mm/obr (wartości przyjęte do rachunku).
  - Czas uzupełniający to 12% czasu wykonania.
- [ ] Wzory (7): oznaczenia i jednostki jak w źródle, przykład liczbowy przeliczony.
- [ ] Programy (1): parser i walidator przechodzą (sprawdza audyt) — oceń sens technologiczny: kolejność, dojazdy, parametry.
- [ ] Rysunki (4): zgodne z tekstem, oznaczenia jak w treści.
- [ ] Język: zrozumiały dla operatora, bez skrótów bez objaśnienia.
- [ ] **Decyzja:** na końcu artykułu „Oznacz jako sprawdzony” (tryb edycji) albo uwagi do poprawy.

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

- [ ] Wartości liczbowe zgodne ze źródłami (13 miejsc):
  - Wyobraź sobie frez, który na prostym odcinku zbiera pas o głębokości 5 mm i szerokości 40 mm.
  - Przy posuwie 600 mm/min w minutę usunie 120 000 mm³, czyli 120 cm³ litego materiału.
  - Przekroje 5 × 40 mm i 20 × 10 mm mają po 200 mm², więc przy tym samym posuwie minutowym dają to samo Q.
  - Głowica ⌀250 mm z 12 ostrzami, ap = 5 mm, ae = 180 mm, vc = 120 m/min, posuw na ostrze fz = 0,25 mm.
  - Dane z artykułu Moc i moment: vc = 120 m/min, ap = 3 mm, posuw 0,2 mm/obr.
  - W artykule Czas przejścia i czas cyklu nóż toczy wałek z ⌀40 na ⌀36 mm na długości 60 mm i jest w materiale 12 s, czyli 0,2 min.
  - Wiertło ⌀12 mm, vc = 90 m/min, posuw 0,2 mm/obr.
  - Dla obu wariantów przyjmujemy kc = 2000 N/mm² i stałe warunki na całej drodze.
  - Czy frez dopuszcza ap = 12 mm: długość ostrza, luz za nią i wysięg.
  - Po przekształceniu widać, jaką objętość usuwasz w minutę przy mocy skrawania 1 kW.
  - Podpis: Moc netto; Wydajność na 1 kW [cm³/(kW·min)]
  - Podpis: Toczenie z Q = 72 cm³/min i kc = 3100 N/mm²
  - Wykres porównuje grupy materiałów dla referencyjnego kc1, czyli dla warstwy grubości 1 mm.
- [ ] Wzory (8): oznaczenia i jednostki jak w źródle, przykład liczbowy przeliczony.
- [ ] Rysunki (4): zgodne z tekstem, oznaczenia jak w treści.
- [ ] Język: zrozumiały dla operatora, bez skrótów bez objaśnienia.
- [ ] **Decyzja:** na końcu artykułu „Oznacz jako sprawdzony” (tryb edycji) albo uwagi do poprawy.

### Moc i moment skrawania

[Strona](https://gcat.pl/technologia/obliczenia/moc-i-moment) · [Edytor](https://gcat.pl/edytor/technologia/obliczenia/moc-i-moment) · dodano 2026-11-29 · poziom 2

**Źródła (10)**

- Scott Smith (Cutting Tool Engineering): Spindle power and torque limitations (Cutting Tool Engineering, maj 2012) — [otwórz](https://www.ctemag.com/articles/spindle-power-and-torque-limitations)  
  potwierdza: moc i moment silnika wrzeciona jako ograniczenia; wykresy mocy i momentu od producenta obrabiarki; stały moment albo stały moment, a potem stała moc
- Sirris: Torque defines the real limit in machining — [otwórz](https://www.sirris.be/en/inspiration/torque-defines-real-limit-machining)  
  potwierdza: P = T · n / 9550; poniżej obrotów bazowych stały moment, powyżej stała moc i malejący moment; moment potrzebny do skrawania zależy od siły i średnicy, nie od obrotów
- Mazak: Get to Know Your Spindle’s True Capabilities — wykres mocy i momentu, moc ciągła a ograniczona czasem (blog producenta obrabiarek) — [otwórz](https://www.mazak.com/us-en/news-media/useful-information/blog/Get-to-Know-Your-Spindle-s-True-Capabilities/)  
  potwierdza: moc i moment wrzeciona podaje się jako ciągłe albo ograniczone czasem; wykres pokazuje, ile i jak długo jest dostępne
- Modern Machine Shop: On Power, Torque, Speed and Hogging Titanium — moment przy małych obrotach i rola przekładni — [otwórz](https://mmsonline.com/articles/on-power-torque-speed-and-hogging-titanium)  
  potwierdza: silnik wrzeciona nie daje największego momentu w całym zakresie obrotów; przekładnia zamienia moc na moment przy małych obrotach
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
  potwierdza: Pc = ap × f × vc × Kc / (60 × 10³ × η); tabela Kc stali miękkiej: 3610, 3100, 2720, 2500, 2280 MPa dla f 0,1–0,2–0,3–0,4–0,6 mm/obr; przykład: stal miękka, vc 120 m/min, ap 3 mm, f 0,2 mm/obr, Kc 3100 MPa, η 0,8 — Pc 4,…

**Do sprawdzenia**

- [ ] Wartości liczbowe zgodne ze źródłami (24 miejsca):
  - Czy wrzeciono 11 kW poradzi sobie z toczeniem wałka ⌀200 mm?
  - Przy prędkości skrawania 120 m/min potrzebujesz ok. 191 obr/min.
  - W naszym przykładzie wrzeciono daje przy tych obrotach moment 70 Nm, co odpowiada mocy zaledwie 1,40 kW.
  - Skrawanie wymaga 186 Nm i 3,72 kW, więc przekraczasz możliwości napędu, choć na tabliczce jest 11 kW.
  - Właściwa siła skrawania kc mówi, ile niutonów przypada na 1 mm² przekroju warstwy.
  - Stal miękka z tabeli Mitsubishi Materials: kc = 3100 N/mm² dla posuwu 0,2 mm/obr, ap = 3 mm.
  - Średnice 60 i 200 mm przyjęto do rachunku.
  - Podpis: Siła skrawania; Moment na ⌀60 mm; Moment na ⌀200 mm
  - Mitsubishi podaje w tym przykładzie od razu 4,65 kW, czyli moc z uwzględnieniem sprawności.
  - Przy sprawności 80% moc na wejściu jest o 25% większa od mocy netto.
  - W przykładzie przyjęto 70 Nm i 11 kW na wyjściu wrzeciona, więc granica wypada przy ok. 1500 obr/min.
  - Podpis: To samo skrawanie przy vc = 120 m/min: ile potrzeba i ile daje wrzeciono
  - Tabela: Wielkość · ⌀60 mm · ⌀200 mm
  - Tabela: Obciążenie · 80% · 266%
  - Na ⌀200 mm brakuje i momentu, i mocy.
  - Na ⌀200 mm graniczne ap wynosi ok. 1,1 mm, bez żadnego zapasu.
  - Podpis: Granica momentu na ⌀200 mm; Moment przy ap = 1 mm
  - Wartość odniesienia kc1 dotyczy warstwy grubości 1 mm i kąta natarcia 0°.
  - W tabeli Mitsubishi dla tej samej stali przy posuwie 0,3 mm/obr kc spada do 2720 N/mm².
  - Siła rośnie wtedy o 32%, mimo że posuw wzrósł o połowę:
  - Podpis: Siła przy posuwie 0,3 mm/obr; Moment na ⌀60 mm, już ponad 70 Nm
  - ISCAR liczy frez ⌀16 mm o 4 ostrzach: vc = 120 m/min, fz = 0,1 mm, głębokość 4 mm, szerokość 9,5 mm.
  - Materiał ma kc1 = 2450 N/mm² i mc = 0,23, a kąt natarcia to 10°.
  - Średnia grubość warstwy 0,1 mm jest założeniem, nie wynika z samego fz.
- [ ] Wzory (8): oznaczenia i jednostki jak w źródle, przykład liczbowy przeliczony.
- [ ] Rysunki (2): zgodne z tekstem, oznaczenia jak w treści.
- [ ] Język: zrozumiały dla operatora, bez skrótów bez objaśnienia.
- [ ] **Decyzja:** na końcu artykułu „Oznacz jako sprawdzony” (tryb edycji) albo uwagi do poprawy.

### Dobór parametrów wiercenia

[Strona](https://gcat.pl/technologia/obliczenia/dobor-parametrow-wiercenia) · [Edytor](https://gcat.pl/edytor/technologia/obliczenia/dobor-parametrow-wiercenia) · dodano 2026-12-08 · poziom 2

**Źródła (7)**

- FANUC: Series 0i-MODEL F — Operation and Maintenance Handbook (modele 0i-TF i 0i-MF) (01, 10/2016)  
  potwierdza: G83 — wiercenie z wycofaniem do płaszczyzny R po każdym kroku Q; powrót ruchem szybkim do luzu d nad poprzednią głębokością, d z parametru
- FANUC: Operator's Manual (For Machining Center System) (01) — [otwórz](https://cncedu.hu/wp-content/uploads/2020/10/Fanuc-0i-Mate-MDUsers-Manual.pdf)  
  potwierdza: G83 — krok Q i powrót nad poprzednie dno, odstęp z parametru 5115
- Haas Automation: Mill Operator's Manual — G-codes — [otwórz](https://www.haascnc.com)  
  potwierdza: Q, płaszczyzna R i wycofanie w G83
- Sandvik Coromant: Formulas and definitions for drilling — metric (arkusz wzorów z materiałów szkoleniowych, s. H 81) — [otwórz](https://cdn.sandvik.coromant.com/files/sitecollectiondocuments/services/metal-cutting-e-learning/formulas-and-definitions/formulas-and-deinitions-for-drilling-metric-enu.pdf)  
  potwierdza: n = vc · 1000 / (π · Dc), vf = fn · n, Q = vc · Dc · fn / 4, Pc = vc · Dc · fn · kc / (240 · 10³), Mc = Pc · 30 · 10³ / (π · n), Ff ≈ 0,5 · kc · (Dc / 2) · fn · sin κr; jednostki
- Sandvik Coromant: Drilling formulas and definitions — obroty, posuw na obrót i posuw minutowy przy wierceniu (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-us/knowledge/machining-formulas-definitions/drilling-formulas-definitions)  
  potwierdza: prędkość skrawania wiertła z płytkami spada od pełnej wartości na obwodzie do zera w osi
- Sandvik Coromant: Specific cutting force — właściwa siła skrawania kc1 (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-gb/knowledge/materials/specific-cutting-force)  
  potwierdza: kc zależy od grupy materiału; cieńszy wiór — większe kc
- Sandvik Coromant: Metalcutting Technical Guide, część D — Milling (wyciąg z katalogu) — [otwórz](https://dcngli4g50fhp.cloudfront.net/userfiles/ad/sandvik/documents/sandvik_5747275_catalog.pdf)  
  potwierdza: moc pobierana przez napęd = moc netto podzielona przez sprawność η

**Do sprawdzenia**

- [ ] Wartości liczbowe zgodne ze źródłami (17 miejsc):
  - Wiercisz otwór ⌀12 mm przez płytę 30 mm.
  - W tym przykładzie przyjmujemy 90 m/min i 0,2 mm/obr.
  - Podpis: Obroty dla ⌀12 mm; Posuw minutowy
  - Dla kąta wierzchołkowego 140° stożek ma 2,18 mm.
  - Przy Z−34 wierzchołek jest 4 mm pod płytą, a pełna średnica wychodzi o 1,82 mm.
  - Podpis: Stożek wiertła 140°; Wyjście pełnej średnicy pod płytę
  - Dla kc = 2000 N/mm² i kąta przystawienia 70°:
  - Z0 leży na górnej powierzchni płyty, a ruch roboczy zaczyna się na R2, czyli 2 mm wyżej.
  - Do Z−34 jest więc 36 mm.
  - Luz ustawia parametr sterowania, w przykładzie to 1 mm.
  - Podpis: Od Z10 do powrotu na R2: F477, ruch szybki 10 m/min, bez rozpędzania osi
  - Tabela: G81 · 1 · 36 mm · 44 mm · 4,8 s
  - Tabela: G83 Q5 · 8 · 43 mm · 317 mm · 7,3 s
  - Tabela: G83 Q10 · 4 · 39 mm · 161 mm · 5,9 s
  - Tabela: G83 Q20 · 2 · 37 mm · 83 mm · 5,2 s
  - Przyjęto G54 w narożu płyty 60 × 40 mm, Z0 na górze i wolne miejsce pod otworem do Z−34.
  - Podpis: Otwór ⌀12 mm przez płytkę 30 mm: S i F z przykładu rachunkowego, cykl G83 z krokiem 10 mm.
- [ ] Wzory (7): oznaczenia i jednostki jak w źródle, przykład liczbowy przeliczony.
- [ ] Programy (1): parser i walidator przechodzą (sprawdza audyt) — oceń sens technologiczny: kolejność, dojazdy, parametry.
- [ ] Rysunki (3): zgodne z tekstem, oznaczenia jak w treści.
- [ ] Język: zrozumiały dla operatora, bez skrótów bez objaśnienia.
- [ ] **Decyzja:** na końcu artykułu „Oznacz jako sprawdzony” (tryb edycji) albo uwagi do poprawy.

### Dobór parametrów toczenia i wytaczania

[Strona](https://gcat.pl/technologia/obliczenia/dobor-parametrow-toczenia) · [Edytor](https://gcat.pl/edytor/technologia/obliczenia/dobor-parametrow-toczenia) · dodano 2026-12-08 · poziom 2

**Źródła (13)**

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
- Sandvik Coromant: Application guide: Silent Tools for turning — największy zalecany wysięg według rodzaju trzonka (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-gb/turning-appl-guide)  
  potwierdza: największy zalecany wysięg według rodzaju trzonka, wersja krótka 4–7 × BD i długa 7–10 × BD; tłumione typu 570-4C do rowków i gwintów; mocowanie skróconego 570-3C najwyżej 3 × BD
- Haas Automation: Lathe Programming Workbook — G96, G97 i bloki na początku i końcu pracy narzędzia — [otwórz](https://haascnc.com/content/dam/haascnc/en/service/reference/programming-workbooks/lathe---programming-workbook.pdf)  
  potwierdza: G97 z podanymi obrotami na początku i końcu pracy każdego narzędzia
- Mitsubishi Materials: Tool overhang and L/D — kurs e-learningowy producenta (toczenie) — [otwórz](https://www.mmc-carbide.com/permanent/courses/85/tool-overhand-and-ld.html)  
  potwierdza: L/D — wysięg od imaka do ostrza przez średnicę; wytaczak stalowy przy L/D ponad 4–5 skłonny do drgań, co ogranicza głębokość skrawania i posuw
- Sandvik Coromant: Silent Tools for turning — how to use: wysięg, długość mocowania (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-gb/tools/silent-tools/what-is-silent-tools/silent-tools-turning/how-to-use-silent-tools-turning)  
  potwierdza: wytaczaki tłumione przy wysięgu ponad 3 × D; długość mocowania co najmniej 4 × D

**Do sprawdzenia**

- [ ] Wartości liczbowe zgodne ze źródłami (31 miejsc):
  - Z pręta ⌀60 mm wykonamy czop ⌀51 mm na długości 50 mm.
  - Średnica zmaleje o 9 mm, więc na stronę mamy 4,5 mm naddatku.
  - W dwóch przejściach zgrubnych zbierzemy po 2 mm, a na wykończenie zostawimy 0,5 mm.
  - Gdy nóż pracuje na X56, jego punkt odniesienia jest 28 mm od osi.
  - Podpis: Pierwsze przejście: obroty na ⌀56 mm; Posuw minutowy; Czas od Z2 do Z−50
  - Podpis: Przejścia z programu; czas bloku od Z2 do Z−50, czyli 52 mm
  - Dla kc = 2000 N/mm² (wartość przyjęta) oba przejścia zgrubne wymagają tej samej siły i mocy.
  - Podpis: Siła skrawania; Moc netto; Moment na ⌀56 mm
  - Porównaj je z wykresem wrzeciona przy 1137 obr/min, jak w artykule Moc i moment.
  - Na wykończeniu płytka ma promień naroża 0,4 mm, a posuw 0,1 mm/obr.
  - Teoretyczna wysokość nierówności to ok. 3,1 µm.
  - Otwór ⌀30 mm powiększamy do ⌀32 mm przy vc = 120 m/min i posuwie 0,15 mm/obr (wartości przyjęte do rachunku).
  - Podpis: Głębokość skrawania; Obroty na ⌀32 mm; Posuw minutowy; Czas na 60 mm bez dobiegu
  - Najpierw sprawdź, czy kompletny wytaczak z płytką mieści się w otworze ⌀30 mm i zostawia miejsce na wióry.
  - Tabela: stal · 4 × BD · 3 × BD
  - Tabela: węglik · 6 × BD · 5 × BD
  - Tabela: tłumiony, krótki · 7 × BD · 5 × BD
  - Tabela: tłumiony, długi · 10 × BD · 5 × BD
  - Tabela: tłumiony z węglikiem · 14 × BD · 7 × BD
  - Przy trzonkach tłumionych wartość 5 × BD dla rowków i gwintów dotyczy typu 570-4C.
  - Otwór głębokości 60 mm wymaga wysięgu ok. 65 mm.
  - Trzonek ⌀16 mm daje L/BD = 4,06.
  - Dla stali to o 1 mm ponad zalecenie, czyli sygnał do sprawdzenia sztywności, a nie pewne drgania.
  - Trzonek ⌀20 mm daje 3,25, a węglikowy ⌀16 mm ma granicę 96 mm.
  - Trzonek zamocuj na długości co najmniej 4 × BD.
  - Wyjątkiem jest wytaczak tłumiony 570-3C w wersji krótkiej, skrócony do minimalnej długości.
  - Producent dopuszcza wtedy najwyżej 3 × BD, żeby zacisk nie objął mechanizmu tłumiącego.
  - Zacznie on działać dopiero poniżej ⌀25,5 mm przy S200 i ⌀31,8 mm przy S250, więc w tych przejściach nie ogranicza obrotów.
  - Podpis: Wałek ⌀51 z pręta ⌀60: dwa przejścia zgrubne ap 2 mm, F0.3; wykańczanie płytką rε 0,4 mm, ap 0,5 mm, F0.1.
  - 5. `T0202` wybiera nóż wykańczający z rε = 0,4 mm, a `G96 S250 M03` zmienia prędkość skrawania.
  - F0.1` toczą na gotowo, ap = 0,5 mm.
- [ ] Wzory (4): oznaczenia i jednostki jak w źródle, przykład liczbowy przeliczony.
- [ ] Programy (1): parser i walidator przechodzą (sprawdza audyt) — oceń sens technologiczny: kolejność, dojazdy, parametry.
- [ ] Rysunki (2): zgodne z tekstem, oznaczenia jak w treści.
- [ ] Język: zrozumiały dla operatora, bez skrótów bez objaśnienia.
- [ ] **Decyzja:** na końcu artykułu „Oznacz jako sprawdzony” (tryb edycji) albo uwagi do poprawy.

### Dobór parametrów frezowania

[Strona](https://gcat.pl/technologia/obliczenia/dobor-parametrow-frezowania) · [Edytor](https://gcat.pl/edytor/technologia/obliczenia/dobor-parametrow-frezowania) · dodano 2026-12-24 · poziom 2

**Źródła (3)**

- Sandvik Coromant: Formulas and definitions for milling — metric (arkusz wzorów z materiałów szkoleniowych) — [otwórz](https://cdn.sandvik.coromant.com/files/sitecollectiondocuments/services/metal-cutting-e-learning/formulas-and-definitions/formulas-and-deinitions-for-milling-metric-enu.pdf)  
  potwierdza: n = vc · 1000 / (π · D), vf = fz · n · zc, Q = ap · ae · vf / 1000; zc — liczba ostrzy skrawających
- Mitsubishi Materials: Formula for face milling — prędkość skrawania, posuw na ostrze, posuw stołu, czas skrawania (informacja techniczna producenta) — [otwórz](https://www.mmc-carbide.com/us/technical_information/formula/tec_milling_formula)  
  potwierdza: vf = fz × z × n i fz = vf ÷ (z × n)
- FANUC: Series 0i-MODEL F — Operation and Maintenance Handbook (modele 0i-TF i 0i-MF) (01, 10/2016)  
  potwierdza: frezarka: G94 — posuw na minutę, G95 — posuw na obrót

**Do sprawdzenia**

- [ ] Wartości liczbowe zgodne ze źródłami (12 miejsc):
  - Gdy ae jest równe połowie średnicy albo większe, największa grubość warstwy przy kącie przystawienia 90° równa się fz.
  - Dane: D = 20 mm, z = 4, vc = 150 m/min, fz = 0,05 mm, ap = 2 mm, ae = 10 mm.
  - Załóż, że wolno ustawić najwyżej 2000 obr/min.
  - To o 19% więcej, niż zakładał rachunek.
  - Porównaj 100 mm drogi w materiale.
  - Podpis: Te same 100 mm przy trzech parach S i F, bez rozpędzania osi
  - Podpis: Wydajność skrawania; Czas 100 mm drogi; Objętość z wydajności i czasu
  - Wynik zgadza się z objętością warstwy: 2 · 10 · 100 = 2000 mm³, czyli 2 cm³.
  - Oś frezu idzie po krawędzi Y0, więc zbiera pas szerokości 10 mm.
  - Podpis: Ten sam odcinek G01 w dwóch warstwach po 2 mm: S2387 F477, potem S2000 F400.
  - Y0.` ustawia frez 15 mm za prawym czołem, więc zagłębienie w Z odbywa się poza materiałem.
  - F477` przejeżdża 130 mm w 16,4 s.
- [ ] Wzory (4): oznaczenia i jednostki jak w źródle, przykład liczbowy przeliczony.
- [ ] Programy (1): parser i walidator przechodzą (sprawdza audyt) — oceń sens technologiczny: kolejność, dojazdy, parametry.
- [ ] Rysunki (1): zgodne z tekstem, oznaczenia jak w treści.
- [ ] Język: zrozumiały dla operatora, bez skrótów bez objaśnienia.
- [ ] **Decyzja:** na końcu artykułu „Oznacz jako sprawdzony” (tryb edycji) albo uwagi do poprawy.
