# Przegląd szkiców — Płytki ISO

Plik generowany: `npm run przeglad:szkice`. Artykułów w stanie „szkic”: 6. Spis i instrukcja: [README](README.md).

### Oznaczenie płytek tokarskich (ISO 1832)

[Strona](https://gcat.pl/technologia/plytki-iso/oznaczenie-plytek-tokarskich) · [Edytor](https://gcat.pl/edytor/technologia/plytki-iso/oznaczenie-plytek-tokarskich) · dodano 2026-11-28 · poziom 1

**Źródła (6)**

- ISO: ISO 1832:2017 — Indexable inserts for cutting tools — Designation (2017 (wydanie 6), potwierdzona 2022) — [otwórz](https://www.iso.org/standard/69202.html)  
  potwierdza: zakres normy; symbole obowiązkowe 5.1–5.7 (kształt, kąt przyłożenia, klasa tolerancji, mocowanie i łamacz, wielkość, grubość, naroże), symbole opcjonalne 6.2 (stan krawędzi) i 6.3 (kierunek posuwu); stany krawędzi E, T,…
- ISCAR: Get to Know Cutting Tools — ISCAR's Reference Guide, rozdział Insert Designation — [otwórz](https://www.iscar.com/Catalogs/Publication/english_1/Cutting_tools_user_guide/Cutting_tools_user_guide.pdf)  
  potwierdza: siedem pierwszych symboli obowiązkowych; przykład CNMG 120404 — romb 80°, kąt przyłożenia 0°, klasa M, otwór walcowy, łamacz z obu stron, wielkość 12 → 12,7 mm, grubość 04 → 4,76 mm, naroże 04 → 0,4 mm; oznaczenie łamac…
- Mitsubishi Materials: Kurs e-learningowy producenta (85), rozdział Insert turning identification code — kąt przyłożenia, klasy tolerancji — [otwórz](https://www.mmc-carbide.com/permanent/courses/85/insert-turning-identification-code.html)  
  potwierdza: N — kąt przyłożenia 0°, płytka negatywowa, inny kąt — pozytywowa; klasa tolerancji łączy tolerancje wysokości naroża m, okręgu wpisanego d i grubości s; klasy A–J szlifowane (płytki „G”), K–U szlifowane tylko powierzchn…
- Kennametal: Kennametal Milling Insert Identification System — kształt, kąt przyłożenia, klasy tolerancji, otwór i łamacz, grubość, naroże, krawędź (wyciąg katalogu) — [otwórz](https://www1.mscdirect.com/images/solutions/kennametal/millingInsertIdSystem.pdf)  
  potwierdza: kształty A 85°, C 80°, E 75°, H 120°, L, O 135°, R, S 90°, T 60°; kąty przyłożenia A 3°, B 5°, C 7°, D 15°, E 20°, F 25°, G 30°, N 0°, P 11°; otwór i łamacz (strona jedna albo obie, otwór walcowy, pogłębienie 40–60° i 7…
- Kyocera: Turning Indexable Inserts Identification System — katalog płytek tokarskich, s. B2 — [otwórz](https://asia.kyocera.com/products/cuttingtools/wp-content/uploads/2016/11/B.pdf)  
  potwierdza: kształty B 82°, D 55°, F 50°, K 55° (równoległobok), M 86°, P pięciokąt, V 35°, W trygon 80°; naroże 00 — ostre; zapis calowy grubości w 1/16 cala i promienia w 1/64 cala
- ISO: ISO 3002-1 — Basic quantities in cutting and grinding — Part 1: Geometry of the active part of cutting tools — General terms, reference systems, tool and working angles, chip breakers (1982 (wydanie 2), zmiana Amd 1:1992) — [otwórz](https://www.iso.org/standard/8052.html)  
  potwierdza: powierzchnia natarcia, powierzchnia przyłożenia, krawędź skrawająca, naroże, łamacz wióra (definicje części ostrza)

**Do sprawdzenia**

- [ ] Wartości liczbowe zgodne ze źródłami (32 miejsca):
  - Podpis: Model poglądowy: okrąg wpisany 12,7 mm (T i V — 9,525 mm), grubość 4,76 mm, otwór i łamacz wióra uproszczone.
  - Tabela: C · romb · 80°
  - Tabela: D · romb · 55°
  - Tabela: V · romb · 35°
  - Tabela: E · romb · 75°
  - Tabela: M · romb · 86°
  - Tabela: F · romb · 50°
  - Tabela: A · równoległobok · 85°
  - Tabela: B · równoległobok · 82°
  - Tabela: K · równoległobok · 55°
  - Tabela: T · trójkąt · 60°
  - Tabela: S · kwadrat · 90°
  - Tabela: W · trygon · 80°
  - Tabela: P · pięciokąt · 108°
  - Tabela: H · sześciokąt · 120°
  - Tabela: O · ośmiokąt · 135°
  - Tabela: L · prostokąt · 90°
  - Litera N oznacza kąt przyłożenia 0°, czyli płytkę negatywową.
  - Tabela: Kąt przyłożenia · 0° · 3° · 5° · 7° · 11° · 15° · 20° · 25° · 30°
  - Tabela: W · z pogłębieniem 40–60° · bez łamacza
  - Tabela: T · z pogłębieniem 40–60° · z jednej strony
  - Tabela: B · z pogłębieniem 70–90° · bez łamacza
  - Tabela: H · z pogłębieniem 70–90° · z jednej strony
  - Płytka CNMG 12… ma okrąg wpisany 12,7 mm.
  - Promień naroża rε w dziesiątych częściach milimetra: 04 to 0,4 mm, 08 to 0,8 mm, 12 to 1,2 mm.
  - Przykład dla trzech płytek (średnice okręgu wpisanego 12,7 i 9,525 mm, czyli 4/8 i 3/8 cala):
  - Podpis: Romb 80° (CNMG 12…); Romb 55° (DCMT 11…); Romb 35° (VBMT 16…)
  - Przy trójkącie bok jest dłuższy niż średnica okręgu wpisanego √3 razy.
  - Okrąg 12,7 mm daje bok około 22,0 mm, czyli symbol 22, np.
  - Symbol wielkości to nie średnica okręgu wpisanego: CNMG 12… ma okrąg 12,7 mm, a DCMT 11… okrąg 9,525 mm.
  - Zapis calowy i metryczny: CNMG 432 i CNMG 120408 to ta sama płytka; promień 1/32 cala (0,79 mm) zapisuje się metrycznie jako 08.
  - Komentarz przy wymianie narzędzia z kodem płytki, np. `T0101 (NOZ CNMG 120408)`, ustawia w symulatorze tokarki kształt płytki i promień naroża 0,8 mm.
- [ ] Wzory (3): oznaczenia i jednostki jak w źródle, przykład liczbowy przeliczony.
- [ ] Rysunki (2): zgodne z tekstem, oznaczenia jak w treści.
- [ ] Język: zrozumiały dla operatora, bez skrótów bez objaśnienia.
- [ ] **Decyzja:** w edytorze pole „Stan” → „Sprawdzony” i „Opublikuj” — albo uwagi do poprawy.

### Kształt płytki i promień naroża

[Strona](https://gcat.pl/technologia/plytki-iso/ksztalt-i-promien-naroza) · [Edytor](https://gcat.pl/edytor/technologia/plytki-iso/ksztalt-i-promien-naroza) · dodano 2026-11-28 · poziom 1

**Źródła (6)**

- Sandvik Coromant: How to choose correct turning insert — dobór płytki tokarskiej (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-gb/knowledge/general-turning/how-to-choose-correct-turning-insert)  
  potwierdza: duży kąt naroża — mocniejsza krawędź, większy posuw, większa siła skrawania, więcej drgań; mały kąt naroża — lepszy dostęp, mniej drgań, mniejsza siła, słabsza krawędź, większa wrażliwość na ciepło; wielkość płytki (l,…
- Sandvik Coromant: How to achieve good component quality in turning — wiór, kąt przystawienia, chropowatość, płytki wiper (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-gb/knowledge/general-turning/how-to-achieve-good-component-quality-in-turning)  
  potwierdza: przy drganiach mniejszy promień naroża; ap większe niż promień naroża zwiększa siłę osiową, zmniejsza promieniową i zapobiega drganiom; płytki wiper — duży posuw bez utraty chropowatości
- Sandvik Coromant: Troubleshooting in turning — kontrola wióra, chropowatość, zadziory (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-us/knowledge/general-turning/troubleshooting-turning)  
  potwierdza: długi, niełamany wiór — m.in. za duży promień naroża, wybrać mniejszy; wiór uderzający — m.in. za mały promień naroża, wybrać większy; zła chropowatość — płytka wiper albo większy promień, mniejszy posuw
- Mitsubishi Materials: Basic Turning — kurs e-learningowy producenta, rozdział Insert selection for external turning (kształt, wielkość, promień naroża) — [otwórz](https://www.mmc-carbide.com/permanent/courses/75/internal-selection-for-external-turning.html)  
  potwierdza: romb 80° do obróbki zgrubnej i wykańczającej czół i średnic; romb 55° i 35° do kopiowania; kwadrat negatywowy — obie strony, osiem krawędzi, najtańszy, ale nie do toczenia wzdłużnego i czoła jednym nożem; trójkąt — wiel…
- ISO: ISO 5608:1995 — Turning and copying tool holders and cartridges for indexable inserts — Designation — [otwórz](https://www.iso.org/standard/21905.html)  
  potwierdza: odmiana oprawki J — kąt przystawienia 93°, L — 95° (oprawki do kopiowania i toczenia wzdłużnego z płytką C, D, V)
- Mitsubishi Materials: Formula for turning — prędkość skrawania, posuw, czas skrawania, teoretyczna chropowatość (informacja techniczna producenta) — [otwórz](https://www.mmc-carbide.com/en_jp/technical_information/formula/tec_turning_formula)  
  potwierdza: h = f² / (8 · RE) · 1000 [µm]; przykład f = 0,2 mm/obr, RE = 0,8 mm → 6,25 µm

**Do sprawdzenia**

- [ ] Wartości liczbowe zgodne ze źródłami (11 miejsc):
  - Romb 80° (C): toczenie zgrubne i wykańczające czół i średnic.
  - Romb 55° (D) i 35° (V): kopiowanie konturu.
  - Trygon 80° (W): wiele naroży przy mocnej krawędzi, do mniejszych głębokości skrawania.
  - Podpis: Model poglądowy: płytka negatywowa z otworem i łamaczem z obu stron, okrąg wpisany 12,7 mm (T i V — 9,525 mm).
  - Typowe promienie w toczeniu to około 0,4–1,2 mm.
  - Trzy kąty przy narożu leżą na jednej prostej, więc sumują się do 180°:
  - Płytka C w oprawce L zejdzie więc tylko po stoku łagodniejszym niż 5°, a płytka V po stoku do 52°.
  - Przykład rachunkowy (wartości przyjęte do rachunku): posuw f = 0,2 mm/obr i trzy promienie naroża.
  - Podpis: Promień 0,4 mm; Promień 0,8 mm; Promień 1,2 mm
  - Przykład: h = 3,2 µm przy promieniu 0,8 mm.
  - Podpis: Wzór przekształcony; Posuw dla h = 3,2 µm
- [ ] Wzory (5): oznaczenia i jednostki jak w źródle, przykład liczbowy przeliczony.
- [ ] Rysunki (3): zgodne z tekstem, oznaczenia jak w treści.
- [ ] Język: zrozumiały dla operatora, bez skrótów bez objaśnienia.
- [ ] **Decyzja:** w edytorze pole „Stan” → „Sprawdzony” i „Opublikuj” — albo uwagi do poprawy.

### Łamacze wióra

[Strona](https://gcat.pl/technologia/plytki-iso/lamacze-wiora) · [Edytor](https://gcat.pl/edytor/technologia/plytki-iso/lamacze-wiora) · dodano 2026-11-28 · poziom 1

**Źródła (6)**

- Sandvik Coromant: How to achieve good component quality in turning — wiór, kąt przystawienia, chropowatość, płytki wiper (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-gb/knowledge/general-turning/how-to-achieve-good-component-quality-in-turning)  
  potwierdza: trzy sposoby łamania wióra: samoczynnie (np. żeliwo szare), o narzędzie, o przedmiot; czynniki: geometria płytki (szerokość rowka), promień naroża (mniejszy lepiej kontroluje wiór), kąt przystawienia (kierunek spływu),…
- Sandvik Coromant: How to choose correct turning insert — dobór płytki tokarskiej (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-gb/knowledge/general-turning/how-to-choose-correct-turning-insert)  
  potwierdza: trzy podstawowe geometrie płytek: wykańczająca, średnia, zgrubna; wykres obszaru pracy każdej geometrii w układzie posuw–głębokość skrawania na podstawie akceptowalnego łamania wióra; geometrie wiper: -WF — lepsza kontr…
- Sandvik Coromant: Troubleshooting in turning — kontrola wióra, chropowatość, zadziory (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-us/knowledge/general-turning/troubleshooting-turning)  
  potwierdza: długi wiór owijający się wokół narzędzia — za mały posuw lub głębokość dla geometrii, za duży promień naroża, nieodpowiedni kąt przystawienia; bardzo krótki, sklejony wiór — za twarde łamanie, za duży posuw, skrócona tr…
- Mitsubishi Materials: Advanced Turning — kurs e-learningowy producenta, rozdziały Chip control, Factors affecting chip control, Functions of chip breakers, Basics of designing chip breakers — [otwórz](https://www.mmc-carbide.com/permanent/courses/75/chip-control.html)  
  potwierdza: łamacz — prosta i skuteczna metoda kontroli wióra; funkcje: kontrola wióra i mniejszy opór skrawania; mechanizmy łamania: rowek zwija wiór, wiór uderza w przedmiot albo powierzchnię przyłożenia, zwija się i łamie pod wł…
- Mitsubishi Materials: Chip control for turning — warunki łamania wióra przy toczeniu stali (typy A–E), wpływ prędkości i chłodziwa (informacja techniczna producenta) — [otwórz](https://mitsubishicarbide.net/contents/mhg/ru/html/product/technical_information/information/kirikuzu.html)  
  potwierdza: typy wióra A–E przy toczeniu stali: A — splątany wiór ciągły, B — długi regularny wiór ciągły (zwój 50 mm i więcej), C — 1–5 zwojów do 50 mm (dobry), D — jeden zwój (dobry), E — mniej niż zwój, rozpryskiwanie, drgania,…
- Sandvik Coromant: Metal cutting training handbook — część Turning: kąt przystawienia a grubość wióra (2017.11) — [otwórz](https://api.dgisupply.ca/uploads/literature/0F05F3n1r0r00cFjfpG1mVHh5bNAluN3Ddh1FdO0.pdf)  
  potwierdza: kąt przystawienia i promień naroża zmieniają przekrój wióra; przy kącie przystawienia 45° hex ≈ fn · 0,71; grubość wióra hex = fn · sin κr

**Do sprawdzenia**

- [ ] Wartości liczbowe zgodne ze źródłami (8 miejsc):
  - Tabela: B · ciągły, regularny, zwój 50 mm i dłuższy · zły: długi wiór
  - Tabela: C · od 1 do 5 zwojów, krótszy niż 50 mm · dobry
  - Przykład rachunkowy (wartości przyjęte do rachunku): ten sam łamacz i posuw 0,2 mm/obr w dwóch oprawkach.
  - Oprawka L ma κr = 95°, oprawka D ma κr = 45°.
  - Podpis: Oprawka L, κr = 95°; Oprawka D, κr = 45°; Posuw dla h = 0,2 mm przy 45°
  - W oprawce D wiór jest o około 30% cieńszy, więc ten sam łamacz może przestać go łamać.
  - Żeby wrócić do grubości 0,2 mm, trzeba zwiększyć posuw do około 0,28 mm/obr.
  - Pomaga większy posuw, łamacz do mniejszych posuwów, mniejszy promień naroża albo kąt przystawienia bliższy 90°.
- [ ] Wzory (2): oznaczenia i jednostki jak w źródle, przykład liczbowy przeliczony.
- [ ] Rysunki (3): zgodne z tekstem, oznaczenia jak w treści.
- [ ] Język: zrozumiały dla operatora, bez skrótów bez objaśnienia.
- [ ] **Decyzja:** w edytorze pole „Stan” → „Sprawdzony” i „Opublikuj” — albo uwagi do poprawy.

### Grupy materiałowe P, M, K, N, S, H

[Strona](https://gcat.pl/technologia/plytki-iso/grupy-materialowe-iso-513) · [Edytor](https://gcat.pl/edytor/technologia/plytki-iso/grupy-materialowe-iso-513) · dodano 2026-11-28 · poziom 1

**Źródła (7)**

- ISO: ISO 513 — Classification and application of hard cutting materials for metal removal with defined cutting edges — Designation of the main groups and groups of application (2012 (wydanie 4)) — [otwórz](https://www.iso.org/standard/59932.html)  
  potwierdza: zapis z symbolem materiału, np. HC-K20, HW-P10; grupy zastosowań P, M, K, N, S, H, ich kolory i zakres materiałów; numery grup zastosowań P01–P50, M01–M40, K01–K40, N01–N30, S01–S30, H01–H30 z numerami pośrednimi co 5 (…
- ISO: ISO/TR 11255:1994 Applicability of hard cutting materials for machining by chip removal — Information additional to ISO 513 designation (1994) — [otwórz](https://cdn.standards.iteh.ai/samples/19233/bfb79229657947d3bdebf769d7a8c737/ISO-TR-11255-1994.pdf)  
  potwierdza: numer grupy zastosowania odczytany z warunków toczenia: posuw 0,06 mm/obr w korzystnych warunkach — numer 01, posuw 1,2 mm/obr w niekorzystnych — 50
- ISCAR: ISCAR's World 2018 — Classification: ISO 513 i stosunek twardości do ciągliwości gatunku (s. 51) — [otwórz](https://iscar.com/Catalogs/flipview/iscars-world/Iscars_World_Brochure_2018/files/basic-html/page51.html)  
  potwierdza: ISCAR przyjmuje ISO 513; wyższy numer — większa ciągliwość gatunku i większy posuw, niższy — większa twardość i prędkość
- Sandvik Coromant: Workpiece materials — sześć grup ISO i klasyfikacja MC (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-gb/knowledge/materials/workpiece-materials)  
  potwierdza: sześć grup ISO o różnej skrawalności; H — stal 45–65 HRC i żeliwo zabielone 400–600 HB; stal powyżej około 48 HRC należy do H
- Sandvik Coromant: How to do turning in different materials — toczenie stali, stali nierdzewnych i żeliwa (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-gb/knowledge/general-turning/how-to-do-turning-in-different-materials)  
  potwierdza: stal nierdzewna ferrytyczna i martenzytyczna sklasyfikowana jako P5; austenityczna to M1 i M2
- ISCAR: Material groups according to DIN / ISO 513 and VDI 3323 — tabela grup 1–41 z kc1 i mc (wyciąg z katalogu) — [otwórz](https://www.iscar.com/lms/wp-content/uploads/2021/04/Materials-group.pdf)  
  potwierdza: kc1 dla grup 1–41: stal niestopowa 1350–1900, niskostopowa 1675–1800, wysokostopowa i narzędziowa 2450–2500, nierdzewna 1875–2150, żeliwo 1150–1420, aluminium 700–800, miedź i mosiądz 700, stopy żaroodporne 2600–3300, t…
- Mitsubishi Materials: Formulae for cutting power — wzór na moc przy toczeniu, tabela Kc w zależności od posuwu, przykład (informacja techniczna producenta) — [otwórz](https://www.mmc-carbide.com/us/technical_information/formula/tec_turning_cutting_power_formula)  
  potwierdza: Pc = ap · f · vc · Kc / (60 · 10³ · η); stal miękka (mild steel) 520 MPa — Kc 3610 przy f 0,1 i 3100 przy f 0,2 mm/obr; żeliwo szare 200 HB — Kc 2110 przy f 0,1 i 1800 przy f 0,2 mm/obr; przykład ap 3 mm, f 0,2 mm/obr,…

**Do sprawdzenia**

- [ ] Wartości liczbowe zgodne ze źródłami (15 miejsc):
  - Sandvik Coromant zalicza do grupy H stal o twardości 45–65 HRC (twardość w skali Rockwella) i żeliwo zabielone o twardości 400–600 HB.
  - Właściwa siła skrawania kc1 to siła potrzebna do zebrania wióra o przekroju 1 mm × 1 mm.
  - Według tabeli ISCAR metale nieżelazne mają kc1 700–800 N/mm², a materiały hartowane 4500–4700 N/mm².
  - W grupie S rozrzut jest duży: tytan ma 1700–2110 N/mm², a stopy na bazie niklu i kobaltu 3300 N/mm².
  - W tabeli Mitsubishi Materials przy posuwie 0,2 mm/obr stal miękka ma Kc 3100 MPa, a żeliwo szare 1800 MPa.
  - Moc rośnie wprost z kc, więc przy tych samych parametrach żeliwo szare wymaga około 40% mniej mocy niż stal.
  - Numer 01: posuw 0,06 mm/obr przy korzystnych warunkach skrawania.
  - Numer 50: posuw 1,2 mm/obr przy niekorzystnych warunkach, np. skrawaniu przerywanym.
  - Przykład poglądowy (wartości przyjęte do rachunku): toczenie wykańczające wałka ze stali konstrukcyjnej z posuwem 0,1 mm/obr, przedmiot w kłach.
  - Posuw leży przy dolnym końcu zakresu 0,06–1,2 mm/obr z raportu, a warunki są dobre.
  - Toczenie zgrubne odkuwki ze zgorzeliną z posuwem 0,4 mm/obr przesuwa wybór w stronę wyższych numerów.
  - Dane z tabeli Mitsubishi Materials: głębokość skrawania 3 mm, posuw 0,2 mm/obr, prędkość skrawania 120 m/min, sprawność 0,8.
  - Sandvik Coromant podaje granicę około 48 HRC.
  - W tabeli ISCAR według VDI 3323 stoi w grupach 12–13, razem ze stalą austenityczną.
  - Kc i kc1 to nie to samo: Mitsubishi Materials podaje Kc dla konkretnego posuwu, a ISCAR kc1 dla wióra grubości 1 mm.
- [ ] Wzory (1): oznaczenia i jednostki jak w źródle, przykład liczbowy przeliczony.
- [ ] Rysunki (3): zgodne z tekstem, oznaczenia jak w treści.
- [ ] Język: zrozumiały dla operatora, bez skrótów bez objaśnienia.
- [ ] **Decyzja:** w edytorze pole „Stan” → „Sprawdzony” i „Opublikuj” — albo uwagi do poprawy.

### Gatunki i powłoki płytek

[Strona](https://gcat.pl/technologia/plytki-iso/gatunki-i-powloki) · [Edytor](https://gcat.pl/edytor/technologia/plytki-iso/gatunki-i-powloki) · dodano 2026-11-28 · poziom 2

**Źródła (10)**

- Sandvik Coromant: Cutting tool materials — materiały narzędziowe (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-us/knowledge/materials/cutting-tool-materials)  
  potwierdza: węglik powlekany łączy węglik spiekany z powłoką, razem tworzą gatunek dopasowany do zastosowania, pierwszy wybór w wielu narzędziach; CVD — reakcje chemiczne w 700–1050 °C, duża odporność na ścieranie i dobra przyczepn…
- Mitsubishi Materials: Tool grades — kurs e-learningowy producenta, rozdziały Coating, CVD Coating, PVD Coating — [otwórz](https://mmc-carbide.com/permanent/courses/91/coating.html)  
  potwierdza: powlekanie od 1969 r., warstwy grubości kilku µm, twardość 2000–3000 HV, materiały TiC, TiN, TiCN, Al2O3; CVD 900–1100 °C, powłoki wielowarstwowe, Al2O3 twardy w wysokiej temperaturze i chroni podłoże przed ciepłem (kra…
- CERATIZIT: Cutting tools — which is the right coating? (poradnik producenta, toczenie) — [otwórz](https://cuttingtools.ceratizit.com/tr/en/machining-know-how/turning/advisor/cutting-tool-coating.html)  
  potwierdza: CVD — powłoki 5–12 µm, czasem do 20 µm; TiC, TiCN, TiN, Al2O3
- Sandvik Coromant: How to choose correct turning insert — dobór płytki tokarskiej (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-gb/knowledge/general-turning/how-to-choose-correct-turning-insert)  
  potwierdza: gatunek dobiera się według materiału (ISO P, M, K, N, S, H), rodzaju obróbki (wykańczająca, średnia, zgrubna) i warunków (dobre, średnie, trudne); geometria i gatunek uzupełniają się
- Sandvik Coromant: Turning inserts and grades for steel — gatunki CVD i PVD, obszar zastosowania (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-us/tools/inserts-grades/insert-grade-information/boring-inserts-grades/turning-inserts-grades-steel)  
  potwierdza: większa wydajność (vc) wymaga większej odporności na odkształcenie plastyczne i zużycie kraterowe; odporność na wykruszenia zależy od stabilności warunków; gatunki pierwszego wyboru na wykresie warunków dobre, średnie,…
- Seco Tools: How to select the right turning grades according to materials and solutions — mapa gatunków (artykuł producenta) — [otwórz](https://www.secotools.com/article/126457)  
  potwierdza: mapa gatunków od twardszych do ciągliwszych; gatunki ciągliwe szybciej zużywają się na powierzchni przyłożenia, kraterowo i plastycznie — wtedy przejście na gatunek twardszy; brak sztywnych reguł, korekta według obrazu…
- Sandvik Coromant: Workpiece materials — sześć grup ISO i klasyfikacja MC (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-gb/knowledge/materials/workpiece-materials)  
  potwierdza: grupa N — ostre krawędzie pozwalają na duże prędkości skrawania
- Mitsubishi Materials: Advanced workpiece materials — kurs: Types of cutting edge damage and solutions — [otwórz](https://www.mmc-carbide.com/permanent/courses/78/causes-of-tool-damage.html)  
  potwierdza: środki zaradcze według rodzaju uszkodzenia: zużycie przyłożenia — gatunek odporniejszy na ścieranie; krater — z węglika niepowlekanego na powlekany; narost — gatunek o małym powinowactwie (cermetal, powlekany); wykrusze…
- Sandvik Coromant: Wear on cutting edges — formy zużycia ostrza i ich przyczyny (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-gb/knowledge/materials/wear-on-cutting-edges)  
  potwierdza: odkształcenie plastyczne — zbyt wysoka temperatura dla gatunku, pomagają twardsze gatunki i grubsze powłoki; wykruszenie — przeciążenie mechaniczne
- ISO: ISO 513 — Classification and application of hard cutting materials for metal removal with defined cutting edges — Designation of the main groups and groups of application (2012 (wydanie 4)) — [otwórz](https://www.iso.org/standard/59932.html)  
  potwierdza: symbole materiałów: HW, HF, HT (cermetal), HC (węglik powlekany), CA, CR, CM, CN, CC, DM, DD, DP, BL, BH, BC; zapis symbol-grupa, np. HW-P10, HC-K20, CA-K10; niższy numer grupy zastosowania — większa prędkość i odpornoś…

**Do sprawdzenia**

- [ ] Wartości liczbowe zgodne ze źródłami (9 miejsc):
  - Powłoki mają grubość kilku mikrometrów i twardość 2000–3000 HV (twardość Vickersa).
  - Powstaje w reakcjach chemicznych w wysokiej temperaturze, około 700–1100 °C (zakresy producentów są w tabeli niżej).
  - Ma zwykle 5–12 µm, czasem do 20 µm.
  - Powstaje w niższej temperaturze, około 400–700 °C.
  - Tabela: Temperatura · 700–1050 °C (Sandvik), 900–1100 °C (Mitsubishi) · 400–600 °C (Sandvik), do 700 °C (Mitsubishi)
  - Tabela: Grubość · 5–12 µm, czasem do 20 µm (CERATIZIT) · brak danej w źródłach
  - Podpis: Symbole twardych materiałów skrawających według ISO 513 (tab. 1–4)
  - Tabela: HW · węglik niepowlekany, głównie WC, ziarno od 1 µm
  - Tabela: HF · węglik niepowlekany, głównie WC, ziarno poniżej 1 µm
- [ ] Rysunki (3): zgodne z tekstem, oznaczenia jak w treści.
- [ ] Język: zrozumiały dla operatora, bez skrótów bez objaśnienia.
- [ ] **Decyzja:** w edytorze pole „Stan” → „Sprawdzony” i „Opublikuj” — albo uwagi do poprawy.

### Oznaczenie oprawek tokarskich (ISO 5608)

[Strona](https://gcat.pl/technologia/plytki-iso/oznaczenie-oprawek-iso-5608) · [Edytor](https://gcat.pl/edytor/technologia/plytki-iso/oznaczenie-oprawek-iso-5608) · dodano 2026-11-28 · poziom 1

**Źródła (7)**

- ISO: ISO 5608:1995 — Turning and copying tool holders and cartridges for indexable inserts — Designation — [otwórz](https://www.iso.org/standard/21905.html)  
  potwierdza: zakres: oprawki i kasety z trzonkiem prostokątnym do płytek wymiennych, wytaczaki w ISO 6261; dziesięć pozycji, 1–9 obowiązkowe, 10 opcjonalna; producent może dodać do trzech znaków po kresce; tabela 1 — C, M, P, S; tab…
- Mitsubishi Materials: Identification — ISO codes key, turning tools for external machining (informacja producenta) — [otwórz](https://www.mitsubishicarbide.net/contents/mhg/de/html/product/product_guide/information/turning/bite_1.html)  
  potwierdza: klucz oznaczeń PCLNR 2525M16: D i M — podwójny docisk (Mitsubishi), P — dźwignia, S — śruba; długości D 60, E 70, F 80, H 100, K 125, M 150, N 160, P 170, R 200, S 250, T 300, U 350 mm; wielkość płytki C 12 — okrąg wpis…
- Mitsubishi Materials: PCLNR2525M12 — karta produktu (KAPR 95°, LF 150 mm, H i B 25 mm, płytka CN..1204) — [otwórz](https://mitsubishicarbide.net/mht/enuk/small_tools/10000027/20054128)  
  potwierdza: PCLNR2525M12 — KAPR 95°, LF 150 mm, H 25 mm, B 25 mm, płytka CN..1204
- Tungaloy: General Catalogue 2021–2022, rozdział C External turning — identification system (litery odmian z kątami) — [otwórz](https://tungaloy.com/wpdata/wp-content/uploads/GC_2021-2022_US_C_Ex.Turning.pdf)  
  potwierdza: kąty odmian w kluczu oznaczeń: K 75°, L 95°, N 63°, V 72,5°, J 93°
- Mitsubishi Materials: Kurs e-learningowy producenta (85), rozdział Insert turning identification code — kąt przyłożenia, klasy tolerancji — [otwórz](https://www.mmc-carbide.com/permanent/courses/85/insert-turning-identification-code.html)  
  potwierdza: wielkość płytki w oznaczeniu jako długość krawędzi skrawającej
- Kazimierz Zaleski, Jakub Matuszak: Podstawy obróbki ubytkowej (Politechnika Lubelska, Lublin 2016, ISBN 978-83-7947-224-6) — [otwórz](https://bc.pollub.pl//Content/12886/PDF/ubytkowa.pdf)  
  potwierdza: grubość warstwy skrawanej h = f · sin κr, szerokość b = ap / sin κr, pole przekroju AD = h · b = f · ap
- Sandvik Coromant: Metal cutting training handbook — część Turning: kąt przystawienia a grubość wióra (2017.11) — [otwórz](https://api.dgisupply.ca/uploads/literature/0F05F3n1r0r00cFjfpG1mVHh5bNAluN3Ddh1FdO0.pdf)  
  potwierdza: kąt przystawienia wynika z gniazda oprawki i kształtu płytki; zmienia przekrój wióra i kierunek spływu; przy 45° hex ≈ fn · 0,71; płytka DNMG w oprawkach o kącie 107,5°, 93° i 62,5°

**Do sprawdzenia**

- [ ] Wartości liczbowe zgodne ze źródłami (36 miejsc):
  - Tabela: 2 · C · kształt płytki · romb 80°
  - Tabela: 3 · L · odmiana oprawki · kąt przystawienia 95°
  - Tabela: 4 · N · kąt przyłożenia płytki · 0°, płytka negatywowa
  - Tabela: 6 · 25 · wysokość trzonka h · 25 mm
  - Tabela: 7 · 25 · szerokość trzonka b · 25 mm
  - Tabela: 8 · M · długość oprawki l₁ · 150 mm
  - Tabela: 9 · 12 · wielkość płytki · krawędź 12 mm (płytka CN..1204)
  - Litery są te same co w oznaczeniu płytki według ISO 1832: C to romb 80°, D romb 55°, V romb 35°, N kąt przyłożenia 0°.
  - Tabela: A · 90° · prosty · toczenie wzdłużne
  - Tabela: B · 75° · prosty · toczenie wzdłużne
  - Tabela: D · 45° · prosty · toczenie wzdłużne
  - Tabela: E · 60° · prosty · toczenie wzdłużne
  - Tabela: F · 90° · odsadzony · planowanie
  - Tabela: G · 90° · odsadzony · toczenie wzdłużne
  - Tabela: H · 107,5° · odsadzony · toczenie wzdłużne
  - Tabela: J · 93° · odsadzony · toczenie wzdłużne
  - Tabela: K · 75° · odsadzony · planowanie
  - Tabela: L · 95° · odsadzony · toczenie wzdłużne i planowanie
  - Tabela: N · 63° · prosty · toczenie wzdłużne
  - Tabela: P · 117,5° · odsadzony · toczenie wzdłużne
  - Tabela: V · 72,5° · odsadzony · toczenie wzdłużne
  - Sandvik Coromant pokazuje płytkę DNMG w oprawkach o kącie 107,5°, 93° i 62,5°.
  - Wysokość i szerokość trzonka podaje się w milimetrach, dwiema cyframi (8 mm to 08).
  - Według Mitsubishi Materials: H to 100 mm, K 125 mm, M 150 mm, P 170 mm, R 200 mm.
  - W PCLNR 2525M12 liczba 12 odpowiada płytce CN..1204, o okręgu wpisanym 12,7 mm.
  - Przykład rachunkowy (wartości przyjęte do rachunku): posuw 0,3 mm/obr, głębokość skrawania 4 mm, oprawka A (κr = 90°) i oprawka D (κr = 45°).
  - Odmiana N (κr = 63°) leży pomiędzy: h ≈ 0,27 mm i b ≈ 4,5 mm.
  - Pole przekroju jest we wszystkich przypadkach to samo, 1,2 mm².
  - Krawędź musi jednak mieć tę długość: przy płytce o krawędzi 12 mm pracuje prawie połowa krawędzi.
  - Oprawka SVJBR 2020K16 według tych samych tabel: S to mocowanie śrubą przez otwór, V płytka rombowa 35°, J odmiana o kącie przystawienia 93°.
  - B oznacza kąt przyłożenia płytki 5°, R oprawkę prawą.
  - Trzonek ma 20 × 20 mm, K to długość 125 mm, a 16 to płytka o krawędzi 16 mm, np.
  - Luz krawędzi pomocniczej tej pary wynosi 180° − 93° − 35° = 52°, więc nóż nadaje się do kopiowania.
  - Luz krawędzi pomocniczej liczy się z sumy kątów przy narożu: κr′ = 180° − κr − ε.
  - Płytka C (ε = 80°) w oprawce L (κr = 95°) daje 5°, płytka D (ε = 55°) w oprawce J (κr = 93°) daje 32°.
  - Kąt przystawienia wynika z oprawki: ta sama płytka w oprawce L pracuje pod kątem 95°, a w oprawce N pod kątem 63°.
- [ ] Wzory (2): oznaczenia i jednostki jak w źródle, przykład liczbowy przeliczony.
- [ ] Rysunki (3): zgodne z tekstem, oznaczenia jak w treści.
- [ ] Język: zrozumiały dla operatora, bez skrótów bez objaśnienia.
- [ ] **Decyzja:** w edytorze pole „Stan” → „Sprawdzony” i „Opublikuj” — albo uwagi do poprawy.
