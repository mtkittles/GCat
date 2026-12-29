# Przegląd szkiców — Strategie obróbki

Plik generowany: `npm run przeglad:szkice`. Artykułów w stanie „szkic”: 4. Spis i instrukcja: [README](README.md).

### Obróbka zgrubna i wykańczająca

[Strona](https://gcat.pl/technologia/strategie/zgrubna-i-wykanczajaca) · [Edytor](https://gcat.pl/edytor/technologia/strategie/zgrubna-i-wykanczajaca) · dodano 2026-11-29 · poziom 2

**Źródła (4)**

- Sandvik Coromant: Profile milling — frezowanie kopiowe: płytki okrągłe, frezy z promieniem i frezy kuliste (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-us/knowledge/milling/profile-milling)  
  potwierdza: obróbkę dzieli się co najmniej na zgrubną (i wstępnie zgrubną), wstępnie wykańczającą i wykańczającą, czasem dokładną; stały naddatek to podstawa wydajności; płytki okrągłe i frezy z promieniem zgrubnie, frezy kuliste n…
- J. Ball (Seco Tools): Jay's Seco TechTalk: How much stock should you leave prior to your finish pass with Solid End Mills? — [otwórz](https://www.secotools.com/article/finish_stock_allowance_with_solid_end_mills)  
  potwierdza: naddatek na wykańczanie 1–2% średnicy freza wykańczającego, frez ½″ — nie więcej niż 0,005–0,010″; za duży naddatek pogarsza powierzchnię i trwałość; równy naddatek dzięki przejściom resztkowym i wstępnie wykańczającym;…
- FRAISA: NX face-finishing milling cutter — przykładowy przebieg obróbki kieszeni (prospekt, s. 5) — [otwórz](https://www.fraisa.com/assets/media/blaetterprospekt/nx-stirnschlichtfraeser/en/5)  
  potwierdza: kieszeń: po obróbce zgrubnej 0,25 mm na ścianie i dnie, po wstępnie wykańczającej 0,10 mm; dno wykańcza się przed ścianą
- Sandvik Coromant: How to achieve good component quality in turning — wiór, kąt przystawienia, chropowatość, płytki wiper (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-gb/knowledge/general-turning/how-to-achieve-good-component-quality-in-turning)  
  potwierdza: przy wykańczaniu chropowatość zależy od posuwu i promienia naroża

**Do sprawdzenia**

- [ ] Wartości liczbowe zgodne ze źródłami (16 miejsc):
  - Seco Tools podaje dla frezów pełnowęglikowych naddatek 1–2% średnicy freza wykańczającego.
  - Dla freza ½″ to nie więcej niż 0,005–0,010″ (ok. 0,13–0,25 mm).
  - Dla frezów poniżej ⌀3 mm Seco Tools zaleca średnio 2%, żeby ostrze miało co skrawać.
  - FRAISA w przykładowej kieszeni zostawia 0,25 mm po obróbce zgrubnej i 0,10 mm po wstępnie wykańczającej.
  - Tabela: po obróbce zgrubnej · 0,25 mm · 0,25 mm
  - Tabela: po obróbce wstępnie wykańczającej · 0,10 mm · 0,10 mm
  - Dla freza ⌀10 mm i górnej granicy 2%.
  - W programie poniżej frez zgrubny T1 obchodzi obrys powiększony o 0,2 mm na stronę.
  - Frez wykańczający T2 przechodzi po wymiarze 60 × 40 mm.
  - Podpis: Obrys 60 × 40 × 5 mm: frez zgrubny zostawia 0,2 mm, frez wykańczający idzie po wymiarze.
  - 3. `G41 D1 X4.8 Y4.8 F955` włącza korekcję promienia i dojeżdża do narożnika obrysu powiększonego o 0,2 mm.
  - Bloki `G01 Y45.`, `G01 X65.`, `G01 Y5.` i `G01 X5.` zbierają naddatek 0,2 mm.
  - R0.5` ustala głębokość przejścia 2 mm na stronę i odskok 0,5 mm.
  - 3. `G71 P10 Q20 U0.4 W0.1 F0.25` toczy zgrubnie kontur z bloków N10–N20 i zostawia 0,4 mm w średnicy oraz 0,1 mm w Z.
  - F0.1` w opisie konturu ustala posuw wykańczania 0,1 mm/obr.
  - Seco Tools zaleca dla małych frezów średnio 2% średnicy, żeby ostrze miało co skrawać.
- [ ] Wzory (2): oznaczenia i jednostki jak w źródle, przykład liczbowy przeliczony.
- [ ] Programy (2): parser i walidator przechodzą (sprawdza audyt) — oceń sens technologiczny: kolejność, dojazdy, parametry.
- [ ] Rysunki (1): zgodne z tekstem, oznaczenia jak w treści.
- [ ] Język: zrozumiały dla operatora, bez skrótów bez objaśnienia.
- [ ] **Decyzja:** na końcu artykułu „Oznacz jako sprawdzony” (tryb edycji) albo uwagi do poprawy.

### Wejście w materiał — rampa i helisa

[Strona](https://gcat.pl/technologia/strategie/wejscie-w-material) · [Edytor](https://gcat.pl/edytor/technologia/strategie/wejscie-w-material) · dodano 2026-11-29 · poziom 2

**Źródła (5)**

- Helical Solutions: Machining Guidebook — poradnik obróbki frezami trzpieniowymi (© 2016) — [otwórz](https://web.mae.ufl.edu/designlab/Advanced%20Manufacturing/Helical_Machining_Guidebook.pdf)  
  potwierdza: otwór wiercony wcześniej na pełną głębokość, 5–10% większy od średnicy freza — sposób najbezpieczniejszy; helisa — bezpieczna przy materiałach żelaznych, średnica helisy powyżej 110–120% średnicy freza; rampa — kąt na s…
- Sandvik Coromant: Ramping: two axis linear and circular (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-gb/knowledge/milling/milling-holes-cavities-pockets/ramping)  
  potwierdza: rampa kołowa (helisa) lepsza od liniowej: łagodniejsze skrawanie, mniejsze zagłębienie promieniowe, frezowanie współbieżne, lepszy odpływ wióra; największy otwór w jednej spirali Dm = 2 × D3, zostaje czop na dnie
- ISCAR: ISCAR's solutions for Heavy Machining 2022 — Milling hole by helical interpolation, ramp down milling (s. 27) — [otwórz](https://www.iscar.com/Catalogs/publication-2022/english-1/ISCARs-solutions-for-Heavy-Machining-2022/flipview-ISCARs-solutions-for-Heavy-Machining-2022/files/basic-html/page27.html)  
  potwierdza: skok helisy nie większy od APMX, kąt nie większy od RMPX; preferowane frezowanie współbieżne; fz mniejsze o 30–40%; przy rampie liniowej głębokość na przejście nie większa od APMX, kąt nie większy od RMPX
- J. Ball (Seco Tools): Helical Interpolate Like A Pro (Seco TechTalk) — [otwórz](https://secotools.com/article/125931)  
  potwierdza: kąt helisy przy interpolacji helikalnej 0,5–1°
- Tungaloy: Mastering Helical Milling: Complete Guide to Tool Selection, Ramping Angle Calculation, and Cutting Parameter Optimization — [otwórz](https://tungaloy.com/?p=747457)  
  potwierdza: L = (Dh − Dc) · π, kąt = atan(Ph / L), Ph = L · tan(kąt), posuw środka narzędzia = posuw na krawędzi · (Dh − Dc) / Dh; przykład Dh 50, Dc 10, Ph 5 — 125,7 mm i ok. 2,3°; sprawdzić zakres średnic, skok i kąt w danych nar…

**Do sprawdzenia**

- [ ] Wartości liczbowe zgodne ze źródłami (16 miejsc):
  - Wiertło robi otwór na pełną głębokość kieszeni, o 5–10% większy od średnicy freza.
  - Helical Solutions zaleca średnicę helisy większą niż 110–120% średnicy freza.
  - Sandvik Coromant podaje, że jedną spiralą da się zrobić otwór najwyżej o średnicy 2 × D3.
  - Helical Solutions proponuje na start 1–3° dla stali i materiałów twardych, a 3–10° dla materiałów nieżelaznych.
  - Seco Tools zaleca przy interpolacji helikalnej kąt 0,5–1°, czyli mniejszy niż kąty rampy z Helical Solutions.
  - ISCAR zaleca przy helisie posuw na ząb mniejszy o 30–40% i ten sam limit kąta i skoku co przy rampie.
  - Przykład Tungaloy: otwór ⌀50 mm, frez ⌀10 mm, skok 5 mm.
  - Program niżej robi kieszeń ⌀18 mm frezem ⌀10 mm ze skokiem 0,4 mm.
  - Posuw na krawędzi 600 mm/min przyjęto do rachunku.
  - Kąt 0,9° mieści się w zakresie Seco Tools.
  - Otwór ⌀18 mm jest mniejszy od 2 × 10 mm, więc na dnie nie zostaje czop.
  - Podpis: Kieszeń ⌀18 × 2 mm frezem ⌀10: pięć zwojów helisy po 0,4 mm i okrąg na dnie.
  - Y25.` ustawia środek freza 4 mm od środka kieszeni (X35 Y25), czyli na okręgu o średnicy 18 − 10 = 8 mm.
  - F267` robi pierwszy zwój: pełny okrąg przeciwnie do ruchu wskazówek zegara, 0,4 mm niżej, z posuwem środka freza 267 mm/min.
  - J0.` i kolejne bloki schodzą po 0,4 mm, aż `G03 X39.
  - Powyżej 2 × D3 zostaje czop na dnie (Sandvik Coromant).
- [ ] Wzory (3): oznaczenia i jednostki jak w źródle, przykład liczbowy przeliczony.
- [ ] Programy (1): parser i walidator przechodzą (sprawdza audyt) — oceń sens technologiczny: kolejność, dojazdy, parametry.
- [ ] Rysunki (1): zgodne z tekstem, oznaczenia jak w treści.
- [ ] Język: zrozumiały dla operatora, bez skrótów bez objaśnienia.
- [ ] **Decyzja:** na końcu artykułu „Oznacz jako sprawdzony” (tryb edycji) albo uwagi do poprawy.

### Frezowanie trochoidalne

[Strona](https://gcat.pl/technologia/strategie/frezowanie-trochoidalne) · [Edytor](https://gcat.pl/edytor/technologia/strategie/frezowanie-trochoidalne) · dodano 2026-11-29 · poziom 3

**Źródła (4)**

- Seco Tools: Trochoidal Slot Milling (Seco TechTalk) — [otwórz](https://secotools.com/article/125986)  
  potwierdza: tor spiralny z małą szerokością i dużą głębokością skrawania, rowek szerszy od freza — co najmniej o 60%; cienki wiór pozwala zwiększyć posuw; dokładność i trwałość lepsze niż przy frezowaniu pełną szerokością, ciepło r…
- Helical Solutions: Machining Guidebook — poradnik obróbki frezami trzpieniowymi (© 2016) — [otwórz](https://web.mae.ufl.edu/designlab/Advanced%20Manufacturing/Helical_Machining_Guidebook.pdf)  
  potwierdza: obróbka wysokowydajna — szerokość 7–30% średnicy, przy rowkach 10–15%, głębokość do 2 × D; stałe obciążenie narzędzia; praca i ciepło rozłożone na długość krawędzi; pocienienie wióra przy szerokości poniżej 50% D, wzór…
- Sandvik Coromant: Cutter path and chip formation in milling — wejście, łuk przyporu i wyjście ostrza, położenie freza (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-us/knowledge/milling/cutter-path-and-chip-formation)  
  potwierdza: przy frezowaniu rowka łuk przyporu 180° (ae = 100% DC); większy łuk — więcej ciepła w ostrzu, duże siły promieniowe
- Sandvik Coromant: Groove or slot milling — frezowanie rowków frezem tarczowym, frezem z długą krawędzią i frezem trzpieniowym (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-us/knowledge/milling/groove-or-slot-milling)  
  potwierdza: frezowanie trochoidalne rowków jako sposób na materiały trudnoobrabialne (stale twarde, stopy żaroodporne)

**Do sprawdzenia**

- [ ] Wartości liczbowe zgodne ze źródłami (13 miejsc):
  - Łuk przyporu ma wtedy 180°, siły promieniowe są duże, a do ostrza trafia dużo ciepła.
  - Rowek musi być szerszy od freza co najmniej o 60%.
  - Helical Solutions podaje dla obróbki wysokowydajnej szerokość skrawania 7–30% średnicy freza, a dla rowków 10–15%.
  - Głębokość może sięgać 2 × D, czyli większej części długości ostrzy.
  - Przykład z wartościami przyjętymi do rachunku: frez ⌀10 mm z 4 ostrzami, rowek 16 mm, krok 1,5 mm (15% średnicy), h_max 0,05 mm, 4775 obr/min.
  - Program niżej robi rowek 16 mm frezem ⌀10 na głębokości 10 mm.
  - Jedna pętla to podprogram O1000 w trybie przyrostowym G91: dwa łuki G03, z których drugi przesuwa środek pętli o 1,5 mm.
  - M98 wywołuje go 12 razy.
  - Podpis: Rowek 16 mm frezem ⌀10: 12 pętli po 1,5 mm na głębokości 10 mm.
  - 3. `M98 P1000 L12` wywołuje podprogram pętli 12 razy.
  - F1337` to przednia połowa pętli: półokrąg o promieniu 3 mm od Y20 do Y26.
  - I0.75 J-3.` wraca tylną połową do dołu pętli i przesuwa środek o 1,5 mm w X.
  - Seco Tools wymaga rowka szerszego od freza co najmniej o 60%.
- [ ] Wzory (2): oznaczenia i jednostki jak w źródle, przykład liczbowy przeliczony.
- [ ] Programy (1): parser i walidator przechodzą (sprawdza audyt) — oceń sens technologiczny: kolejność, dojazdy, parametry.
- [ ] Rysunki (1): zgodne z tekstem, oznaczenia jak w treści.
- [ ] Język: zrozumiały dla operatora, bez skrótów bez objaśnienia.
- [ ] **Decyzja:** na końcu artykułu „Oznacz jako sprawdzony” (tryb edycji) albo uwagi do poprawy.

### Kolejność operacji i karta technologiczna

[Strona](https://gcat.pl/technologia/strategie/kolejnosc-operacji) · [Edytor](https://gcat.pl/edytor/technologia/strategie/kolejnosc-operacji) · dodano 2026-11-29 · poziom 2

**Źródła (3)**

- A. M. El-Sherbeeny (King Saud University): Manual Process Planning — Manufacturing Processes (2), IE-352 (slajdy wykładu) (2015) — [otwórz](https://faculty.ksu.edu.sa/sites/default/files/7-manual_process_planning_ams_may06_14_0.pdf)  
  potwierdza: plan procesu (karta operacji, karta marszrutowa): marszruta, procesy, parametry, obrabiarki, narzędzia, uchwyty; kolejność — najpierw powierzchnie bazowe, gdy jest kilka zamocowań, potem większe powierzchnie, unikać kol…
- Naczelny Dyrektor Archiwów Państwowych: Decyzja nr 3 NDAP z 12 czerwca 2002 r. — instrukcja w sprawie oceny dokumentacji konstrukcyjnej i technologicznej, § 13 (definicje) (2002) — [otwórz](https://www.gov.pl/attachment/2bbefe90-ab85-4b59-9c28-e5395430072a)  
  potwierdza: dokumentacja technologiczna — zbiór dokumentów określających sposób wykonania wyrobu i środki; karta technologiczna — podstawowy dokument opisujący proces obróbki: nazwa i oznaczenie części, materiał lub półfabrykat, wy…
- Sandvik Coromant: Profile milling — frezowanie kopiowe: płytki okrągłe, frezy z promieniem i frezy kuliste (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-us/knowledge/milling/profile-milling)  
  potwierdza: obróbka zgrubna, wstępnie wykańczająca i wykańczająca jako kolejne etapy

**Do sprawdzenia**

- [ ] Wartości liczbowe zgodne ze źródłami (2 miejsca):
  - 2. `T2 M06` bierze frez ⌀10. `G01 Z-5.5 F300` schodzi 5 mm poniżej splanowanej powierzchni.
  - 3. `G41 D2 X9.8 Y9.8 F955` zaczyna obrys zgrubny powiększony o 0,2 mm, a `G01 X10.
- [ ] Programy (1): parser i walidator przechodzą (sprawdza audyt) — oceń sens technologiczny: kolejność, dojazdy, parametry.
- [ ] Rysunki (1): zgodne z tekstem, oznaczenia jak w treści.
- [ ] Język: zrozumiały dla operatora, bez skrótów bez objaśnienia.
- [ ] **Decyzja:** na końcu artykułu „Oznacz jako sprawdzony” (tryb edycji) albo uwagi do poprawy.
