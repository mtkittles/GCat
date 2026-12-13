# Przegląd szkiców — Narzędzia

Plik generowany: `npm run przeglad:szkice`. Artykułów w stanie „szkic”: 18. Spis i instrukcja: [README](README.md).

### Geometria ostrza

[Strona](https://gcat.pl/technologia/narzedzia/geometria-ostrza) · [Edytor](https://gcat.pl/edytor/technologia/narzedzia/geometria-ostrza) · dodano 2026-11-22 · poziom 2

**Źródła (4)**

- ISO: ISO 3002-1 — Basic quantities in cutting and grinding — Part 1: Geometry of the active part of cutting tools — General terms, reference systems, tool and working angles, chip breakers (1982 (wydanie 2), zmiana Amd 1:1992) — [otwórz](https://www.iso.org/standard/8052.html)  
  potwierdza: powierzchnia natarcia i przyłożenia, krawędź główna i pomocnicza, naroże; płaszczyzny Pr, Ps, Po; kąty γo, αo, βo, κr, κr′, εr, ψr, λs i miejsca ich pomiaru; αo + βo + γo = 90°, κr + εr + κr′ = 180°, κr + ψr = 90°; κr j…
- Mitsubishi Materials: Basic Turning — kurs e-learningowy producenta, rozdział Tool geometry (kąty ostrza i ich wpływ) — [otwórz](https://www.mmc-carbide.com/permanent/courses/75/tool-geometry.html)  
  potwierdza: większy kąt natarcia: ostrzejsze skrawanie, opór mniejszy o ok. 1% na każdy 1°, słabsza krawędź; większy do materiałów miękkich i przy słabej sztywności, mniejszy do twardych i gdy potrzebna mocna krawędź; kąt przyłożen…
- Mitsubishi Materials: Function of each cutting edge angle in face milling — kąty natarcia osiowy i promieniowy, kąt przystawienia, kąt pochylenia (informacja techniczna producenta) — [otwórz](https://mitsubishicarbide.net/contents/mmus/enus/html/product/technical_information/information/f_shoumen.html)  
  potwierdza: osiowy kąt natarcia decyduje o kierunku spływu wióra, promieniowy o ostrości, kąt przystawienia o grubości wióra, kąt pochylenia o kierunku odprowadzania wióra; dodatni kąt pochylenia: dobre odprowadzanie wióra, słabsza…
- Sandvik Coromant: Entering angle and chip thickness in milling — kąt przystawienia i grubość wióra przy frezowaniu (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-us/knowledge/milling/entering-angle-and-chip-thickness)  
  potwierdza: przy mniejszym kącie przystawienia wiór jest cieńszy przy tym samym fz; hex = fz · sin κr; przykład: hex 0,1 mm przy 45° wymaga fz = 1,4 · 0,1 mm

**Do sprawdzenia**

- [ ] Wartości liczbowe zgodne ze źródłami (10 miejsc):
  - Norma ISO 3002-1 nazywa je jednakowo dla wszystkich narzędzi.
  - Trzy kąty zmierzone w płaszczyźnie Po dają razem 90°:
  - W płaszczyźnie podstawowej kąty sumują się do 180°.
  - Mitsubishi Materials zaleca 3–5° przy toczeniu i 10–15° przy frezowaniu.
  - Według Mitsubishi Materials każdy 1° w stronę dodatnią zmniejsza opór skrawania o około 1%, ale osłabia krawędź.
  - Kąt przystawienia krawędzi pomocniczej: zwykle 5–15°.
  - Przykład (wartości przyjęte do rachunku): kąt natarcia γ = 6° i kąt przyłożenia α = 7°.
  - Płytka o kącie naroża εr = 80° w oprawce z κr = 95°.
  - Kąt przystawienia wpływa też na grubość wióra przy frezowaniu: przy κr mniejszym niż 90° wiór jest cieńszy od posuwu na ostrze fz.
  - Kąt κr = 90° to ψr = 0°.
- [ ] Stanowcze sformułowania — czy źródło je potwierdza, czy złagodzić (1 zdanie):
  - Według normy jest zawsze dodatni.
- [ ] Wzory (3): oznaczenia i jednostki jak w źródle, przykład liczbowy przeliczony.
- [ ] Rysunki (2): zgodne z tekstem, oznaczenia jak w treści.
- [ ] Język: zrozumiały dla operatora, bez skrótów bez objaśnienia.
- [ ] **Decyzja:** w edytorze pole „Stan” → „Sprawdzony” i „Opublikuj” — albo uwagi do poprawy.

### Rodzaje frezów

[Strona](https://gcat.pl/technologia/narzedzia/rodzaje-frezow) · [Edytor](https://gcat.pl/edytor/technologia/narzedzia/rodzaje-frezow) · dodano 2026-11-22 · poziom 1

**Źródła (10)**

- Mitsubishi Materials: Basic Milling — kurs e-learningowy producenta, część End milling (Parts names and functions, Classification, Types) — [otwórz](https://www.mmc-carbide.com/permanent/courses/83/)  
  potwierdza: czoło płaskie, z promieniem naroża i kuliste; frez z ostrzem przez środek skrawa w kierunku osi
- Helical Solutions: Machining Guidebook — poradnik obróbki frezami trzpieniowymi (© 2016) — [otwórz](https://web.mae.ufl.edu/designlab/Advanced%20Manufacturing/Helical_Machining_Guidebook.pdf)  
  potwierdza: wcinanie prosto w dół jest najmniej zalecanym sposobem wejścia
- Sandvik Coromant: Profile milling — frezowanie kopiowe: płytki okrągłe, frezy z promieniem i frezy kuliste (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-us/knowledge/milling/profile-milling)  
  potwierdza: płytki okrągłe i frezy z promieniem do obróbki zgrubnej i półwykańczającej, frezy kuliste do wykańczającej przy frezowaniu kopiowym
- Sandvik Coromant: Face milling — frezowanie czołowe: kąt przystawienia, średnica i położenie głowicy, wejście w materiał (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-us/knowledge/milling/face-milling)  
  potwierdza: głowice 45° najczęściej, 90° do ścianek cienkich, wtoczenie w materiał zamiast wejścia na wprost
- Sandvik Coromant: Entering angle and chip thickness in milling — kąt przystawienia i grubość wióra przy frezowaniu (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-us/knowledge/milling/entering-angle-and-chip-thickness)  
  potwierdza: kąt przystawienia 10° w głowicach do dużych posuwów i frezowania wgłębnego
- Sandvik Coromant: Groove or slot milling — frezowanie rowków frezem tarczowym, frezem z długą krawędzią i frezem trzpieniowym (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-us/knowledge/milling/groove-or-slot-milling)  
  potwierdza: frez tarczowy do długich i głębokich rowków, szczególnie na frezarkach poziomych; na centrach pionowych także frezy trzpieniowe
- Sandvik Coromant: How to use CoroMill 331 — frez tarczowy trzystronny i dwustronny: dobór korpusu, montaż zestawu (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-us/tools/milling-tools/cut-off-slot-and-groove-milling-tools/coromill-331/how-to-use-coromill-331)  
  potwierdza: frez tarczowy trzystronny i dwustronny; rowkowanie, przecinanie, frezowanie zestawem i interpolacją kołową
- DATRON: T-Slot Mill — opis narzędzia w sklepie producenta — [otwórz](https://shop.datron.com/?p=9504)  
  potwierdza: frez teowy nie służy do wcinania, najpierw wykonuje się rowek
- Sandvik Coromant: Chamfer milling — frezowanie faz: dobór narzędzia, dane skrawania, programowanie (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-gb/knowledge/milling/chamfer-milling)  
  potwierdza: fazy, rowki V, podcięcia, przygotowanie do spawania, gratowanie krawędzi
- Sandvik Coromant: Milling heads for chamfer milling — CoroMill 316: kąty fazy, nawiercanie głowicą dwuostrzową (strona producenta) — [otwórz](https://sandvik.coromant.com/en-gb/tools/milling-tools/solid-carbide-end-mills/coromill-316/milling-heads-for-chamfer-milling)  
  potwierdza: głowica do faz z dwoma ostrzami nadaje się do nawiercania

**Do sprawdzenia**

- [ ] Wartości liczbowe zgodne ze źródłami (1 miejsce):
  - Tabela: głowica frezowa · korpus z płytkami wymiennymi · planowanie powierzchni · z boku, wtoczenie po łuku; głowice 10° także wgłębnie
- [ ] Rysunki (1): zgodne z tekstem, oznaczenia jak w treści.
- [ ] Język: zrozumiały dla operatora, bez skrótów bez objaśnienia.
- [ ] **Decyzja:** w edytorze pole „Stan” → „Sprawdzony” i „Opublikuj” — albo uwagi do poprawy.

### Frez trzpieniowy walcowy

[Strona](https://gcat.pl/technologia/narzedzia/frez-trzpieniowy-walcowy) · [Edytor](https://gcat.pl/edytor/technologia/narzedzia/frez-trzpieniowy-walcowy) · dodano 2026-11-21 · poziom 1

**Źródła (3)**

- Mitsubishi Materials: Basic Milling — kurs e-learningowy producenta, część End milling (Parts names and functions, Classification, Types) — [otwórz](https://www.mmc-carbide.com/permanent/courses/83/)  
  potwierdza: nazwy części freza (chwyt, szyjka, ostrze obwodowe i czołowe, rowek wiórowy, długość robocza, kąt linii śrubowej); liczba ostrzy i jej wpływ; ugięcie proporcjonalne do sześcianu wysięgu; kąt linii śrubowej zwykle 30° i…
- Helical Solutions: Machining Guidebook — poradnik obróbki frezami trzpieniowymi (© 2016) — [otwórz](https://web.mae.ufl.edu/designlab/Advanced%20Manufacturing/Helical_Machining_Guidebook.pdf)  
  potwierdza: sztywność rośnie z czwartą potęgą średnicy i maleje z trzecią potęgą wysięgu; frezy z szyjką przy głębokości ponad 3 × D; wcinanie prosto w dół wymaga ostrza przez środek i jest najmniej zalecane; mniej ostrzy do materi…
- Sandvik Coromant: Formulas and definitions for milling — metric (arkusz wzorów z materiałów szkoleniowych) — [otwórz](https://cdn.sandvik.coromant.com/files/sitecollectiondocuments/services/metal-cutting-e-learning/formulas-and-definitions/formulas-and-deinitions-for-milling-metric-enu.pdf)  
  potwierdza: n = vc · 1000 / (π · Dcap), vf = fz · n · zc

**Do sprawdzenia**

- [ ] Wartości liczbowe zgodne ze źródłami (12 miejsc):
  - Zwykle wynosi 30°.
  - Wysięg krótszy o połowę zmniejsza ugięcie 8 razy, a średnica większa dwukrotnie zwiększa sztywność 16 razy:
  - Przy głębokości większej niż 3 × D producent zaleca frez z szyjką.
  - Tabela: średnica D · 10 mm · T1
  - Tabela: Vc · 150 m/min · —
  - Tabela: fz · 0,05 mm · —
  - Tabela: obroty n · 4777 obr/min · S4777
  - Tabela: posuw minutowy vf · 955 mm/min · F955
  - Program poniżej obrabia obrys 60 × 40 mm frezem ⌀10 z obrotami i posuwem z tabeli w „Parametrach startowych”.
  - Podpis: Obrys 60 × 40 mm, głębokość 3 mm, frez ⌀10, G41 — frezowanie współbieżne.
  - F300` opuszcza frez na głębokość 3 mm ruchem roboczym, nadal poza materiałem.
  - 6. `G01 Y40.`, `G01 X60.`, `G01 Y0.` i `G01 X0.` frezują obrys 60 × 40 mm zgodnie z ruchem wskazówek zegara.
- [ ] Wzory (2): oznaczenia i jednostki jak w źródle, przykład liczbowy przeliczony.
- [ ] Programy (1): parser i walidator przechodzą (sprawdza audyt) — oceń sens technologiczny: kolejność, dojazdy, parametry.
- [ ] Rysunki (1): zgodne z tekstem, oznaczenia jak w treści.
- [ ] Język: zrozumiały dla operatora, bez skrótów bez objaśnienia.
- [ ] **Decyzja:** w edytorze pole „Stan” → „Sprawdzony” i „Opublikuj” — albo uwagi do poprawy.

### Frez kulisty i frez z promieniem naroża

[Strona](https://gcat.pl/technologia/narzedzia/frez-kulisty-i-z-narozem) · [Edytor](https://gcat.pl/edytor/technologia/narzedzia/frez-kulisty-i-z-narozem) · dodano 2026-11-22 · poziom 2

**Źródła (4)**

- Sandvik Coromant: Metalcutting Technical Guide, część D — Milling (wyciąg z katalogu) — [otwórz](https://dcngli4g50fhp.cloudfront.net/userfiles/ad/sandvik/documents/sandvik_5747275_catalog.pdf)  
  potwierdza: średnica efektywna freza kulistego De = √(D² − (D − 2 · ap)²); dla głowic z płytkami okrągłymi De = Dc + √(iC² − (iC − 2 · ap)²)
- Sandvik Coromant: Profile milling — frezowanie kopiowe: płytki okrągłe, frezy z promieniem i frezy kuliste (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-us/knowledge/milling/profile-milling)  
  potwierdza: płytki okrągłe i frezy z promieniem do obróbki zgrubnej i półwykańczającej, frezy kuliste do wykańczającej; frezy kuliste monolityczne, z płytkami i z wymienną głowicą; przy długich wysięgach przedłużki o możliwie dużej…
- IMCO Carbide Tool: Adjustments for Ball Nose End Mills — średnica efektywna, wysokość grzbietów (karta techniczna producenta) — [otwórz](https://cms.imcousa.com/wp-content/uploads/2021/01/Adjustments-for-Ball-Nose-Endmills.pdf)  
  potwierdza: obroty i posuw liczy się ze średnicy efektywnej; wysokość grzbietów h ≈ ae² / (8 · R), R = D / 2
- Mitsubishi Materials: Basic Milling — kurs e-learningowy producenta, część End milling (Parts names and functions, Classification, Types) — [otwórz](https://www.mmc-carbide.com/permanent/courses/83/)  
  potwierdza: czoło z promieniem naroża do płaszczyzn i naroży z promieniem

**Do sprawdzenia**

- [ ] Wartości liczbowe zgodne ze źródłami (17 miejsc):
  - Przykład (wartości przyjęte do rachunku): frez kulisty ⌀10 (R = 5 mm) i krok ae = 3 mm.
  - Dla grzbietów h = 0,01 mm krok trzeba zmniejszyć:
  - Podpis: Grzbiety przy kroku 3 mm; Krok dla grzbietów 0,01 mm
  - Dane programu z sekcji „W G-kodzie” (wartości przyjęte do rachunku, nie zalecenie): frez kulisty ⌀10, ap = 1 mm.
  - Podpis: Obroty i posuw liczone ze średnicy De = 6,0 mm
  - Tabela: Vc · 150 m/min · —
  - Tabela: fz · 0,05 mm · —
  - Tabela: obroty n · 7962 obr/min · S7962
  - Tabela: posuw minutowy vf · 796 mm/min · F796
  - Obroty policzone z D = 10 mm wyniosłyby 4777 obr/min.
  - Na średnicy De prędkość skrawania byłaby wtedy równa 90 m/min zamiast 150 m/min:
  - Przykład (wartości przyjęte do rachunku): frez ⌀12 z rε = 1,5 mm i ap = 0,5 mm.
  - W przykładzie wyżej spada ze 150 do 90 m/min.
  - Program poniżej frezuje pole 40 × 12 mm pięcioma przejściami co ae = 3 mm, z obrotami i posuwem z tabeli w „Parametrach startowych”.
  - Podpis: Frez kulisty ⌀10, ap = 1 mm, krok ae = 3 mm — grzbiety h ≈ 0,23 mm.
  - F300` opuszcza frez na głębokość 1 mm ruchem roboczym.
  - 6. `G01 Y3.` przesuwa frez o krok boczny 3 mm. `G01 X-8.` frezuje kolejne przejście w przeciwnym kierunku.
- [ ] Wzory (7): oznaczenia i jednostki jak w źródle, przykład liczbowy przeliczony.
- [ ] Programy (1): parser i walidator przechodzą (sprawdza audyt) — oceń sens technologiczny: kolejność, dojazdy, parametry.
- [ ] Rysunki (2): zgodne z tekstem, oznaczenia jak w treści.
- [ ] Język: zrozumiały dla operatora, bez skrótów bez objaśnienia.
- [ ] **Decyzja:** w edytorze pole „Stan” → „Sprawdzony” i „Opublikuj” — albo uwagi do poprawy.

### Głowica frezowa

[Strona](https://gcat.pl/technologia/narzedzia/glowica-frezowa) · [Edytor](https://gcat.pl/edytor/technologia/narzedzia/glowica-frezowa) · dodano 2026-11-22 · poziom 2

**Źródła (10)**

- Sandvik Coromant: Face milling — frezowanie czołowe: kąt przystawienia, średnica i położenie głowicy, wejście w materiał (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-us/knowledge/milling/face-milling)  
  potwierdza: głowice 45° stosowane najczęściej; 90° do detali cienkościennych, słabo zamocowanych i tam, gdzie potrzebny jest kąt 90°; średnica 20–50% większa od przedmiotu; wtoczenie w materiał (roll into cut) tym ważniejsze, im wi…
- Sandvik Coromant: Cutter path and chip formation in milling — wejście, łuk przyporu i wyjście ostrza, położenie freza (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-us/knowledge/milling/cutter-path-and-chip-formation)  
  potwierdza: Dc o 20–50% większa od ae, głowica poza osią przedmiotu; położenie symetryczne daje gruby wiór na wyjściu i skłonność do drgań; wyjście z materiału najbardziej wrażliwe; wejście na wprost daje gruby wiór na wyjściu do p…
- Sandvik Coromant: Entering angle and chip thickness in milling — kąt przystawienia i grubość wióra przy frezowaniu (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-us/knowledge/milling/entering-angle-and-chip-thickness)  
  potwierdza: typowe kąty przystawienia 90°, 45°, 10° i płytki okrągłe; mniejszy kąt daje cieńszy wiór (hex = fz · sin κr) i większe siły osiowe; 90° nie obciąża przedmiotu osiowo; 10° w głowicach do dużych posuwów i frezowania wgłęb…
- Sandvik Coromant: Metalcutting Technical Guide, część D — Milling (wyciąg z katalogu) — [otwórz](https://dcngli4g50fhp.cloudfront.net/userfiles/ad/sandvik/documents/sandvik_5747275_catalog.pdf)  
  potwierdza: podziałka normalna jako pierwszy wybór, rzadka przy długim wysięgu, niestabilnych warunkach i małej mocy, gęsta do materiałów krótkowiórowych i superstopów; kąt 45° wyrównuje siły promieniowe i osiowe
- Mitsubishi Materials: Function of each cutting edge angle in face milling — kąty natarcia osiowy i promieniowy, kąt przystawienia, kąt pochylenia (informacja techniczna producenta) — [otwórz](https://mitsubishicarbide.net/contents/mmus/enus/html/product/technical_information/information/f_shoumen.html)  
  potwierdza: osiowy kąt natarcia decyduje o kierunku spływu wióra, promieniowy o ostrości, kąt przystawienia o grubości wióra, kąt pochylenia o kierunku odprowadzania wióra
- Mitsubishi Materials: ASX445 — głowica frezowa 45° na płytki SEMT13T3: kąt przystawienia, osiowy (GAMP) i promieniowy (GAMF) kąt natarcia (karta produktu, ISO 13399) — [otwórz](https://mmusec.mmc-carbide.com/products/156283)  
  potwierdza: model 3D, κr 45°: osiowy kąt natarcia +20°, promieniowy −10°; proporcje korpusu wg ASX445-063A05R (wysokość, otwór trzpienia, rowek zabieraka)
- Mitsubishi Materials: SEMT13T3AGSN-JM — płytka do głowicy 45°: okrąg wpisany, grubość, kąt przyłożenia, ścinek wygładzający, promień naroża (karta produktu) — [otwórz](https://www.mitsubishicarbide.net/mmus/enus/rotating_inserts/no_srs/20091918)  
  potwierdza: model 3D, κr 45°: płytka SEMT13T3 — 13,4 mm, grubość 3,97 mm, kąt przyłożenia 20°, ścinek wygładzający 1,9 mm, rε 1,5 mm
- Mitsubishi Materials: APX3000 — frez 90° na płytki AOMT1236: kąt przystawienia, osiowy (GAMP) i promieniowy (GAMF) kąt natarcia (karta produktu, ISO 13399) — [otwórz](https://mmusec.mmc-carbide.com/products/351548)  
  potwierdza: model 3D, κr 90°: osiowy kąt natarcia +22°, promieniowy 27° (bez znaku w katalogu, w modelu −27°); proporcje korpusu wg APX3000R08009CA
- Mitsubishi Materials: AOMT123608PEER — płytka do frezu APX3000: długość, szerokość, grubość, kąt przyłożenia, promień naroża (karta produktu) — [otwórz](https://mitsubishicarbide.net/mmus/enus/rotating_inserts/no_srs/20091960)  
  potwierdza: model 3D, κr 90°: płytka AOMT1236 — 12 × 6,6 mm, grubość 3,6 mm, kąt przyłożenia 11°, rε 0,8 mm
- Sandvik Coromant: Formulas and definitions for milling — metric (arkusz wzorów z materiałów szkoleniowych) — [otwórz](https://cdn.sandvik.coromant.com/files/sitecollectiondocuments/services/metal-cutting-e-learning/formulas-and-definitions/formulas-and-deinitions-for-milling-metric-enu.pdf)  
  potwierdza: n = vc · 1000 / (π · Dcap), vf = fz · n · zc

**Do sprawdzenia**

- [ ] Wartości liczbowe zgodne ze źródłami (23 miejsca):
  - 90°: ścianka pod kątem prostym, detale cienkościenne i słabo zamocowane.
  - 45°: głowice stosowane najczęściej do ogólnego planowania.
  - Siły promieniowa i osiowa są wyrównane, a wiór jest cieńszy niż przy 90°.
  - 10°: głowice do dużych posuwów i frezowania wgłębnego.
  - Średnica głowicy Dc powinna być o 20–50% większa od szerokości frezowania ae:
  - Przykład (wartości przyjęte do rachunku): płyta szeroka na 60 mm.
  - Tabela: średnica Dc · 80 mm · T1 (GLOWICA FI80)
  - Tabela: κr · 45° · —
  - Tabela: hex · 0,1 mm · —
  - Tabela: fz = hex / sin κr · 0,14 mm · —
  - Tabela: Vc · 250 m/min · —
  - Tabela: obroty n · 995 obr/min · S995
  - Tabela: posuw minutowy vf · 836 mm/min · F836
  - Przy kącie przystawienia mniejszym niż 90° wiór jest cieńszy od posuwu na ostrze.
  - Przy głowicy 90° jest ono konieczne, a gdy tor na to nie pozwala, trzeba zmniejszyć posuw na wejściu.
  - Producent zaleca omijać otwory i rowki, a gdy to niemożliwe, zmniejszyć posuw nad nimi o 50%.
  - Głowica 45° na cienkiej ściance.
  - Do takich detali przeznaczona jest głowica 90°.
  - Program poniżej planuje płytę 100 × 60 mm na głębokość 1 mm głowicą ⌀80 z tabeli w „Parametrach startowych”.
  - Tor Y35 leży 5 mm od osi płyty (Y30), w stronę wejścia ostrzy przy obrotach M03 i posuwie w plus X.
  - Podpis: Planowanie płyty 100 × 60 mm głowicą ⌀80: wtoczenie łukiem G02, przejście poza osią płyty.
  - F300` opuszcza głowicę na głębokość 1 mm, nadal poza materiałem.
  - F836` wtacza głowicę w materiał łukiem o promieniu 40 mm, z posuwem z tabeli.
- [ ] Wzory (2): oznaczenia i jednostki jak w źródle, przykład liczbowy przeliczony.
- [ ] Programy (1): parser i walidator przechodzą (sprawdza audyt) — oceń sens technologiczny: kolejność, dojazdy, parametry.
- [ ] Rysunki (3): zgodne z tekstem, oznaczenia jak w treści.
- [ ] Język: zrozumiały dla operatora, bez skrótów bez objaśnienia.
- [ ] **Decyzja:** w edytorze pole „Stan” → „Sprawdzony” i „Opublikuj” — albo uwagi do poprawy.

### Frez tarczowy i frez teowy

[Strona](https://gcat.pl/technologia/narzedzia/frez-tarczowy-i-teowy) · [Edytor](https://gcat.pl/edytor/technologia/narzedzia/frez-tarczowy-i-teowy) · dodano 2026-11-22 · poziom 2

**Źródła (3)**

- Sandvik Coromant: Groove or slot milling — frezowanie rowków frezem tarczowym, frezem z długą krawędzią i frezem trzpieniowym (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-us/knowledge/milling/groove-or-slot-milling)  
  potwierdza: frez tarczowy jest najwydajniejszy przy długich i głębokich rowkach, szczególnie na frezarkach poziomych; na centrach obróbkowych pionowych rowki frezuje się też frezami trzpieniowymi i frezami z długą krawędzią; wybór…
- Sandvik Coromant: How to use CoroMill 331 — frez tarczowy trzystronny i dwustronny: dobór korpusu, montaż zestawu (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-us/tools/milling-tools/cut-off-slot-and-groove-milling-tools/coromill-331/how-to-use-coromill-331)  
  potwierdza: frez trzystronny (full side and face), dwustronny (half side and face) i do czoła tylnego; mocowanie: otwór z rowkiem wpustowym, chwyt walcowy, Weldon; rowkowanie, przecinanie, frezowanie dwóch boków naraz, zestaw frezó…
- DATRON: T-Slot Mill — opis narzędzia w sklepie producenta — [otwórz](https://shop.datron.com/?p=9504)  
  potwierdza: frez teowy nie jest przeznaczony do wcinania — najpierw trzeba wykonać rowek albo kieszeń

**Do sprawdzenia**

- [ ] Wartości liczbowe zgodne ze źródłami (12 miejsc):
  - Podpis: Model poglądowy: frez teowy ⌀25 × 6 mm na chwycie walcowym i frez tarczowy ⌀80 × 10 mm na trzpieniu frezarskim, ostrza uproszczone.
  - Numery 1–5 jak w liście wyżej.
  - Tabela: frez walcowy · ⌀10 mm · T1
  - Tabela: obroty · 3000 obr/min · S3000
  - Tabela: posuw · 300 mm/min · F300
  - Tabela: frez teowy · ⌀20 × 6 mm · T2
  - Tabela: obroty · 1500 obr/min · S1500
  - Tabela: posuw · 120 mm/min · F120
  - Program frezuje przelotowy rowek teowy w płycie długiej na 100 mm.
  - T1, frez walcowy ⌀10, wykonuje rowek 10 × 14 mm, a T2, frez teowy ⌀20 o szerokości tarczy 6 mm, podcięcie.
  - Podpis: Rowek teowy: T1 rowek 10 × 14 mm, T2 podcięcie ⌀20 × 6 mm na dnie rowka.
  - F200` opuszcza frez na pełną głębokość 14 mm. `G01 X-10.
- [ ] Rysunki (1): zgodne z tekstem, oznaczenia jak w treści.
- [ ] Język: zrozumiały dla operatora, bez skrótów bez objaśnienia.
- [ ] **Decyzja:** w edytorze pole „Stan” → „Sprawdzony” i „Opublikuj” — albo uwagi do poprawy.

### Frez fazowy

[Strona](https://gcat.pl/technologia/narzedzia/frez-fazowy) · [Edytor](https://gcat.pl/edytor/technologia/narzedzia/frez-fazowy) · dodano 2026-11-22 · poziom 1

**Źródła (3)**

- Sandvik Coromant: Chamfer milling — frezowanie faz: dobór narzędzia, dane skrawania, programowanie (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-gb/knowledge/milling/chamfer-milling)  
  potwierdza: fazy, rowki V, podcięcia, przygotowanie do spawania i gratowanie krawędzi; wybór narzędzia zależy od fazowania od czoła albo od tyłu, kąta fazy, maksymalnej głębokości fazy i materiału; ap i ae są małe w stosunku do śre…
- Sandvik Coromant: Milling heads for chamfer milling — CoroMill 316: kąty fazy, nawiercanie głowicą dwuostrzową (strona producenta) — [otwórz](https://sandvik.coromant.com/en-gb/tools/milling-tools/solid-carbide-end-mills/coromill-316/milling-heads-for-chamfer-milling)  
  potwierdza: głowice do faz o kątach 15°, 30°, 45°, 49° i 60°; głowica z dwoma ostrzami nadaje się do nawiercania; fazowanie wewnętrzne i zewnętrzne
- Sandvik Coromant: Formulas and definitions for milling — metric (arkusz wzorów z materiałów szkoleniowych) — [otwórz](https://cdn.sandvik.coromant.com/files/sitecollectiondocuments/services/metal-cutting-e-learning/formulas-and-definitions/formulas-and-deinitions-for-milling-metric-enu.pdf)  
  potwierdza: n = vc · 1000 / (π · Dcap), vf = fz · n · zc; Dcap — średnica skrawania na głębokości ap

**Do sprawdzenia**

- [ ] Wartości liczbowe zgodne ze źródłami (16 miejsc):
  - Frez 90° ma kąt przystawienia 45° i robi fazę 45°.
  - Przykładowo głowice CoroMill 316 mają kąty 15°, 30°, 45°, 49° i 60°.
  - Dla freza 90° z wierzchołkiem schodzącym na głębokość h poniżej górnej powierzchni i fazy c × 45° położenie freza i średnicę skrawania liczy się tak:
  - Dane programu z sekcji „W G-kodzie” (wartości przyjęte do rachunku, nie zalecenie): frez 90° z ostrym wierzchołkiem (dt = 0), faza 1 × 45°, h = 2,5 mm.
  - Podpis: Obroty i posuw liczone ze średnicy De = 4,0 mm
  - Tabela: Vc · 100 m/min · —
  - Tabela: fz · 0,025 mm · —
  - Tabela: obroty n · 7962 obr/min · S7962
  - Tabela: posuw minutowy vf · 398 mm/min · F398
  - W przykładzie wyżej frez ⌀10 skrawa na średnicy 4 mm.
  - Obroty policzone z ⌀10 dałyby prędkość skrawania 2,5 razy niższą od zamierzonej.
  - Program poniżej fazuje górne krawędzie płyty 60 × 40 mm fazą 1 × 45° frezem 90° z ostrym wierzchołkiem, z wartościami z tabeli w „Parametrach startowych”.
  - Tor środka freza leży 1,5 mm na zewnątrz krawędzi, na głębokości Z−2,5.
  - Podpis: Faza 1 × 45° na obwodzie płyty 60 × 40 mm: tor środka freza 1,5 mm od krawędzi, Z−2,5.
  - 3. `G00 X-1.5 Y-10.` i `G00 Z5.` ustawiają frez ruchem szybkim przed płytą, na torze 1,5 mm od lewej krawędzi.
  - 4. `G01 Z-2.5 F300` opuszcza wierzchołek na głębokość 2,5 mm, nadal poza materiałem.
- [ ] Wzory (2): oznaczenia i jednostki jak w źródle, przykład liczbowy przeliczony.
- [ ] Programy (1): parser i walidator przechodzą (sprawdza audyt) — oceń sens technologiczny: kolejność, dojazdy, parametry.
- [ ] Rysunki (1): zgodne z tekstem, oznaczenia jak w treści.
- [ ] Język: zrozumiały dla operatora, bez skrótów bez objaśnienia.
- [ ] **Decyzja:** w edytorze pole „Stan” → „Sprawdzony” i „Opublikuj” — albo uwagi do poprawy.

### Wiertło kręte

[Strona](https://gcat.pl/technologia/narzedzia/wiertlo-krete) · [Edytor](https://gcat.pl/edytor/technologia/narzedzia/wiertlo-krete) · dodano 2026-11-28 · poziom 1

**Źródła (2)**

- Mitsubishi Materials: Advanced Drilling — kurs: budowa wiertła, kąt wierzchołkowy, chłodzenie, dobór wiertła — [otwórz](https://www.mmc-carbide.com/permanent/courses/68/parts%2c-properties---functions.html)  
  potwierdza: kąt linii śrubowej zwykle ok. 30°; grubość rdzenia 10–20% średnicy dla HSS i 20–30% dla węglika; pocienienie rdzenia skraca ścin i zmniejsza siłę osiową; szerokość łysinki ok. 6–10% średnicy; kąt przyłożenia zwykle 7–15…
- Sandvik Coromant: Drilling formulas and definitions — obroty, posuw na obrót i posuw minutowy przy wierceniu (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-us/knowledge/machining-formulas-definitions/drilling-formulas-definitions)  
  potwierdza: n = vc · 1000 / (π · Dc), vf = fn · n

**Do sprawdzenia**

- [ ] Wartości liczbowe zgodne ze źródłami (23 miejsca):
  - Kąt pochylenia linii śrubowej wynosi zwykle około 30°.
  - Ma szerokość około 6–10% średnicy.
  - Grubość rdzenia wynosi zwykle 10–20% średnicy dla wierteł HSS i 20–30% dla wierteł z węglika spiekanego.
  - Podpis: Model poglądowy: część robocza 4 · D, kąt linii śrubowej 30°, przekrój rowka uproszczony.
  - Pracuje przy niższej prędkości skrawania, do około 30 m/min.
  - Według Mitsubishi Materials wierci 3–5 razy wydajniej niż HSS przy chłodzeniu zewnętrznym i 5–10 razy wydajniej przy chłodzeniu wewnętrznym.
  - Wiertła HSS mają zwykle kąt 118°.
  - Wiertło HSS przeszlifowane na 140° ma wklęsłą krawędź i lepiej łamie wiór, a przeszlifowane na 90° ma krawędź wypukłą i zostawia mniejszy zadzior.
  - Dla wiertła ⌀8,5 mm o kącie 140° i 118°:
  - Podpis: Kąt 140°; Kąt 118°
  - Chłodzenie wewnętrzne jest skuteczne zwłaszcza przy otworach o głębokości 5 × D i większej oraz w materiałach trudnoobrabialnych.
  - Mitsubishi Materials zaleca w obu przypadkach ciśnienie powyżej 1 MPa.
  - Tabela: wiertło · ⌀8,5 mm, węglik · T2
  - Tabela: Vc · 80 m/min · —
  - Tabela: posuw f · 0,15 mm/obr · —
  - Tabela: obroty n · 2997 obr/min · S2997
  - Tabela: posuw minutowy vf · 450 mm/min · F450
  - Program poniżej wierci otwór przelotowy ⌀8,5 mm pod gwint M10 w płytce grubości 20 mm.
  - Najpierw nawiertak 142° robi płytkie wgłębienie; jego kąt nie jest mniejszy od kąta wiertła (artykuł Nawiertak).
  - Głębokość Z−23 to grubość płytki, długość stożka 1,55 mm i zapas na wyjście wiertła.
  - Podpis: Otwór ⌀8,5 mm przez płytkę 20 mm: nawiercanie G81, wiercenie G83 z krokiem 4 mm.
  - F200` nawierca wgłębienie na głębokość 1 mm i wraca do płaszczyzny R.
  - F450` wierci otwór krokami po 4 mm i po każdym kroku wycofuje wiertło do R.
- [ ] Wzory (2): oznaczenia i jednostki jak w źródle, przykład liczbowy przeliczony.
- [ ] Programy (1): parser i walidator przechodzą (sprawdza audyt) — oceń sens technologiczny: kolejność, dojazdy, parametry.
- [ ] Rysunki (2): zgodne z tekstem, oznaczenia jak w treści.
- [ ] Język: zrozumiały dla operatora, bez skrótów bez objaśnienia.
- [ ] **Decyzja:** w edytorze pole „Stan” → „Sprawdzony” i „Opublikuj” — albo uwagi do poprawy.

### Wiertło z płytkami

[Strona](https://gcat.pl/technologia/narzedzia/wiertlo-z-plytkami) · [Edytor](https://gcat.pl/edytor/technologia/narzedzia/wiertlo-z-plytkami) · dodano 2026-11-28 · poziom 2

**Źródła (4)**

- Sandvik Coromant: Drilling formulas and definitions — obroty, posuw na obrót i posuw minutowy przy wierceniu (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-us/knowledge/machining-formulas-definitions/drilling-formulas-definitions)  
  potwierdza: wiertło z płytką środkową i obwodową: prędkość skrawania spada od 100% na obwodzie do zera w osi; n = vc · 1000 / (π · Dc), vf = fn · n
- ISCAR: Drilling Handbook — wiertła z płytkami wymiennymi — [otwórz](https://www.iscar.com/Catalogs/Publication/english_1/Drilling_Handbook/Drilling_Handbook_flipview/files/basic-html/page102.html)  
  potwierdza: wiertła z płytkami głównie do otworów o średniej i dużej średnicy i niewielkiej głębokości, zwykle do 4D; duży posuw na ostrze niepraktyczny z powodu niewystarczającej sztywności wiertła; na tokarce przesunięcie osi o 0…
- Sandvik Coromant: Radial adjusted drilling — zmiana średnicy wiertła z płytkami przez przesunięcie (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-us/knowledge/drilling/radial-adjusted-drilling)  
  potwierdza: przesunięcie promieniowe możliwe tylko wiertłem z płytkami; dokładna średnica otworu przez nastawę albo otwór większy niż wiertło; największe przesunięcie zależy od zakładki płytki środkowej i obwodowej; przesunięcie zm…
- Sumitomo Electric Hardmetal: SCI General Catalog 2021–2022 — Indexable Insert Drills WDX Type, Lathe Machining Guidelines (2021–2022) — [otwórz](https://online.flippingbook.com/view/895750/944)  
  potwierdza: płytka obwodowa równolegle do osi X maszyny; zmiana średnicy przesunięciem w X w kierunku dodatnim (powiększa otwór), w ujemnym niezalecana — oprawka może trafić w ściankę; środek płytki środkowej 0,15–0,2 mm poniżej os…

**Do sprawdzenia**

- [ ] Wartości liczbowe zgodne ze źródłami (15 miejsc):
  - Według długości: długość robocza podawana jako wielokrotność średnicy, np. 2 × D, 3 × D, 4 × D.
  - ISCAR podaje zakres 0,8–3,5 mm, zależnie od konstrukcji.
  - Środek płytki środkowej leży konstrukcyjnie 0,15–0,2 mm poniżej osi wrzeciona.
  - Przy toczeniu i wytaczaniu wiertłem głębokość skrawania nie przekracza 1/5 średnicy wiertła i 5 mm.
  - Tabela: wiertło · ⌀20 mm · T0505
  - Tabela: Vc · 150 m/min · —
  - Tabela: obroty n · 2389 obr/min · G97 S2389
  - Tabela: posuw f · 0,08 mm/obr · G99, F0.08
  - Tabela: otwór · ⌀20,4 mm · —
  - Tabela: przesunięcie e · 0,2 mm · X0.4
  - Na tokarce X podaje się jako średnicę, więc przesunięcie e = 0,2 mm to w programie X0.4.
  - Program poniżej wierci otwór ⌀20,4 mm wiertłem ⌀20 przesuniętym w X o 0,2 mm na stronę, z wartościami z przykładu rachunkowego.
  - Podpis: Wiertło z płytkami ⌀20 przesunięte w X0.4: otwór ⌀20,4 mm na głębokość 40 mm.
  - 3. `G00 X0.4 Z2.` ustawia wiertło 2 mm przed czołem, przesunięte o 0,2 mm od osi.
  - F0.08` wierci na głębokość 40 mm z posuwem 0,08 mm/obr.
- [ ] Wzory (2): oznaczenia i jednostki jak w źródle, przykład liczbowy przeliczony.
- [ ] Programy (1): parser i walidator przechodzą (sprawdza audyt) — oceń sens technologiczny: kolejność, dojazdy, parametry.
- [ ] Rysunki (1): zgodne z tekstem, oznaczenia jak w treści.
- [ ] Język: zrozumiały dla operatora, bez skrótów bez objaśnienia.
- [ ] **Decyzja:** w edytorze pole „Stan” → „Sprawdzony” i „Opublikuj” — albo uwagi do poprawy.

### Nawiertak

[Strona](https://gcat.pl/technologia/narzedzia/nawiertak) · [Edytor](https://gcat.pl/edytor/technologia/narzedzia/nawiertak) · dodano 2026-11-28 · poziom 1

**Źródła (5)**

- Titan USA, Harvey Performance Company: Spot Drills — Carbide: kąty 90°, 120°, 142°; kąt nawiertaka równy kątowi wiertła albo większy (strona producenta) — [otwórz](https://www.titancuttingtools.com/products/spot-drills)  
  potwierdza: nawiertaki NC o kątach 90°, 120° i 142°; poprawiają dokładność wiercenia i fazują krawędź otworu; zalecany kąt nawiertaka równy kątowi wiertła albo większy
- Harvey Performance Company: In The Loupe: Choosing the Right Spot Drill — dobór kąta nawiertaka do kąta wiertła — [otwórz](https://www.harveyperformance.com)  
  potwierdza: dobór kąta nawiertaka do kąta wiertła, które wierci po nim
- DIN: DIN 333 — Zentrierbohrer 60°; Form R, A und B (nawiertaki do nakiełków 60°, formy R, A i B) (1986-04) — [otwórz](https://www.din.de/en/wdc-beuth:din21:1284124)  
  potwierdza: nawiertaki do nakiełków 60°, formy R, A i B
- RECA: HSS centre drill bit DIN 333 — forma A, kąt 60°, bez stożka ochronnego (karta produktu) — [otwórz](https://shop.recanorm.de/Complete-catalogue/HSS-centre-drill-bit-DIN-333/1601CL02_03030601.cyid/1601.cgid/en/US/EUR)  
  potwierdza: nawiertak DIN 333 forma A — kąt 60°, bez stożka ochronnego, do nakiełków w przedmiotach obracanych
- Mitsubishi Materials: Advanced Drilling — kurs: budowa wiertła, kąt wierzchołkowy, chłodzenie, dobór wiertła — [otwórz](https://www.mmc-carbide.com/permanent/courses/68/parts%2c-properties---functions.html)  
  potwierdza: wiertła HSS zwykle 118°; otwór już wywiercony prowadzi wiertło

**Do sprawdzenia**

- [ ] Wartości liczbowe zgodne ze źródłami (9 miejsc):
  - Nawiertak o kącie 90° służy też do fazowania krawędzi otworu.
  - (2) Stożek 60°: robi stożkową część nakiełka, na której opiera się kieł.
  - Nawiertak NC (spot drill): krótki, z dwoma ostrzami, o kątach np. 90°, 120° i 142°.
  - Nawiertak do nakiełków (DIN 333): stożek 60° z częścią prowadzącą.
  - Do wiertła HSS 118° pasuje nawiertak 120°, a do wiertła 140° — nawiertak 142°.
  - Dla nawiertaka 90° tangens połowy kąta wynosi 1, więc głębokość to połowa średnicy.
  - Przykład rachunkowy: wgłębienie nawiertakiem 142° na głębokość 1 mm oraz fazka 0,5 × 45° na otworze ⌀8,5 mm nawiertakiem 90° (średnica fazy 9,5 mm).
  - Podpis: Nawiertak 142°, głębokość 1 mm; Nawiertak 90°, fazka na otworze ⌀8,5
  - Program poniżej nawierca trzy otwory nawiertakiem 142° na głębokość 1 mm, z postojem 0,2 s.
- [ ] Wzory (2): oznaczenia i jednostki jak w źródle, przykład liczbowy przeliczony.
- [ ] Programy (1): parser i walidator przechodzą (sprawdza audyt) — oceń sens technologiczny: kolejność, dojazdy, parametry.
- [ ] Rysunki (1): zgodne z tekstem, oznaczenia jak w treści.
- [ ] Język: zrozumiały dla operatora, bez skrótów bez objaśnienia.
- [ ] **Decyzja:** w edytorze pole „Stan” → „Sprawdzony” i „Opublikuj” — albo uwagi do poprawy.

### Gwintownik

[Strona](https://gcat.pl/technologia/narzedzia/gwintownik) · [Edytor](https://gcat.pl/edytor/technologia/narzedzia/gwintownik) · dodano 2026-11-28 · poziom 2

**Źródła (5)**

- Sandvik Coromant: How to choose the right type of tap — rowki proste, ostrze śrubowe, rowki śrubowe, gwintownik wygniatający (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-gb/knowledge/threading/tapping/how-to-choose-tap-type)  
  potwierdza: cztery rodzaje: z rowkami prostymi, z ostrzem śrubowym, z rowkami śrubowymi i wygniatający; wybór zależy od otworu (przelotowy, nieprzelotowy) i materiału; gwintownik wygniatający nie daje wióra, jeden rodzaj do różnych…
- Seco Tools: Elevate Thread Quality and Cost Effectiveness with Seco's Experts — rowki, formy nakroju, oprawki (artykuł producenta) — [otwórz](https://www.secotools.com/article/124478)  
  potwierdza: rowki proste — materiały o krótkim wiórze, wiór częściowo w rowkach, otwory przelotowe, długość gwintu do 1,5 × D; ostrze śrubowe — otwory przelotowe, wiór pchany do przodu, nakrój B, do 3 × D; rowki śrubowe — materiały…
- ISCAR: Threading Catalog, User Guide — Tap nomenclature and standards: chamfer lead forms according to DIN 2197 — [otwórz](https://iscar.com/Catalogs/publication-2023/english-1/THREADING-CATALOG-62-ver-3-3431159/flipview-THREADING-CATALOG-62-ver-3-3431159/files/basic-html/page380.html)  
  potwierdza: formy nakroju według DIN 2197
- Sandvik Coromant: How to use CoroTap 100 — średnica otworu pod gwintownik skrawający, formy nakroju (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-us/tools/drilling-tools/solid-carbide-threading-tools/corotap-100/how-to-use-corotap-100)  
  potwierdza: średnica otworu pod gwintownik skrawający ≈ średnica nominalna minus skok; gwintownik wygniatający wymaga większego otworu
- Haas Automation: G84 Tapping Canned Cycle (04/2016)  
  potwierdza: F = skok × obroty przy G94 i F = skok przy G95 w cyklu G84

**Do sprawdzenia**

- [ ] Wartości liczbowe zgodne ze źródłami (8 miejsc):
  - Tabela: rowki proste · częściowo w rowkach · przelotowy · materiały o krótkim wiórze, gwint do 1,5 × D
  - Tabela: ostrze śrubowe · pchany do przodu · przelotowy · nakrój B, gwint do 3 × D
  - B, długi, 3,5–5 zwojów: cienki wiór, mały nacisk na nakroju.
  - C, średni, 2–3,5 zwoju: forma typowa dla otworów nieprzelotowych i gwintowników z rowkami śrubowymi.
  - E, krótki, 1,5–2 zwoju: gruby wiór, duży nacisk na nakroju.
  - Przykład rachunkowy (obroty przyjęte do rachunku, nie zalecenie): gwint M10 × 1,5 przelotowy przez płytkę 20 mm, gwintownik z ostrzem śrubowym i nakrojem B (przyjęto 5 zwojów), 400 obr/min.
  - Program poniżej nacina gwint M10 × 1,5 w otworze ⌀8,5 mm wywierconym wcześniej (artykuł Wiertło kręte), z wartościami z przykładu rachunkowego.
  - Podpis: Gwint M10 × 1,5 przez płytkę 20 mm cyklem G84, posuw 600 mm/min przy 400 obr/min.
- [ ] Wzory (4): oznaczenia i jednostki jak w źródle, przykład liczbowy przeliczony.
- [ ] Programy (1): parser i walidator przechodzą (sprawdza audyt) — oceń sens technologiczny: kolejność, dojazdy, parametry.
- [ ] Rysunki (2): zgodne z tekstem, oznaczenia jak w treści.
- [ ] Język: zrozumiały dla operatora, bez skrótów bez objaśnienia.
- [ ] **Decyzja:** w edytorze pole „Stan” → „Sprawdzony” i „Opublikuj” — albo uwagi do poprawy.

### Frez do gwintów

[Strona](https://gcat.pl/technologia/narzedzia/frez-do-gwintow) · [Edytor](https://gcat.pl/edytor/technologia/narzedzia/frez-do-gwintow) · dodano 2026-11-28 · poziom 3

**Źródła (7)**

- ISCAR: Threading Handbook — Thread Milling: zalety i zasada frezowania gwintów — [otwórz](https://iscar.com/Catalogs/flipview/reference-user-guides/Threading_Handbook/files/basic-html/page154.html)  
  potwierdza: jedno narzędzie do gwintów zewnętrznych i wewnętrznych, prawych i lewych, w otworach przelotowych i nieprzelotowych; różne średnice gwintu bez wymiany narzędzia; długość gwintu w jednym przejściu; gwint przy dnie otworu…
- Sandvik Coromant: Thread milling application tips — kierunek obiegu, wejście i wyjście, osie X, Y, Z (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-us/knowledge/threading/thread-milling/application-tips)  
  potwierdza: tor daje gwint prawy albo lewy, frezowany współbieżnie albo przeciwbieżnie; wejście i wyjście płynne, po łuku; maszyna z jednoczesnym ruchem X, Y i Z; średnicę wyznaczają X i Y, skok — Z; gwint wewnętrzny prawy: start p…
- ISCAR: Milling Catalog, User Guide — Thread Milling CNC Program for Internal Thread (gwint prawy, współbieżnie, od dołu) — [otwórz](https://iscar.com/Catalogs/flipview/flipview2022/english-1/MILLING-CATALOG-38_2021-p319-548/files/basic-html/page121.html)  
  potwierdza: program według środka narzędzia; promień toru A = (Do − D)/2; wejście łukiem o promieniu A/2 z ruchem Z o 1/8 skoku, pełny obieg G03 I−A z ruchem Z o skok, wyjście łukiem z ruchem Z o 1/8 skoku; gwint prawy współbieżnie…
- Cutting Tool Engineering: Thread milling, simplified — frezy jedno- i wielozarysowe, interpolacja śrubowa (artykuł) — [otwórz](https://ctemag.com/articles/thread-milling-simplified/)  
  potwierdza: interpolacja śrubowa wymaga trzech osi w ruchu jednoczesnym; frez z kilkoma zarysami ma stały skok — każdy skok wymaga innego narzędzia; frez jednozarysowy jest bardziej uniwersalny; posuw na krawędzi różni się od progr…
- Sandvik Coromant: Ramping: two axis linear and circular — rampa liniowa i kołowa (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-gb/knowledge/milling/milling-holes-cavities-pockets/ramping)  
  potwierdza: posuw środka narzędzia mniejszy od posuwu na obwodzie w stosunku torów: vf = vfm · (Dm − Dc)/Dm; z korekcją promienia programuje się vfm
- Sandvik Coromant: Threading formulas and definitions — wzory i definicje dla toczenia i frezowania gwintów (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-gb/knowledge/machining-formulas-definitions/threading-formulas-definitions)  
  potwierdza: vc = Dcap · π · n / 1000 przy frezowaniu gwintów
- Sandvik Coromant: How to use CoroTap 100 — średnica otworu pod gwintownik skrawający, formy nakroju (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-us/tools/drilling-tools/solid-carbide-threading-tools/corotap-100/how-to-use-corotap-100)  
  potwierdza: średnica otworu pod gwint ≈ średnica nominalna minus skok

**Do sprawdzenia**

- [ ] Wartości liczbowe zgodne ze źródłami (10 miejsc):
  - Tabela: frez D · ⌀12 mm, 4 ostrza · T2
  - Tabela: Vc · 100 m/min · —
  - Tabela: fz · 0,05 mm · —
  - Tabela: obroty n · 2654 obr/min · S2654
  - Tabela: posuw na obwodzie · 531 mm/min · —
  - Tabela: posuw środka freza · 133 mm/min · F133
  - Otwór pod gwint przyjęto jak pod gwintownik skrawający: 16 − 2 = 14 mm.
  - Program poniżej wierci otwór ⌀14 mm, a potem frezuje gwint M16 × 2 na głębokość 15 mm, według środka narzędzia i wartości z tabeli w „Parametrach startowych”.
  - Środek otworu leży w X30 Y30, więc tor środka freza to okrąg o promieniu 2 mm wokół tego punktu.
  - Z-12.75` wykonuje pełny obieg wokół środka otworu i podnosi frez o skok 2 mm.
- [ ] Wzory (3): oznaczenia i jednostki jak w źródle, przykład liczbowy przeliczony.
- [ ] Programy (1): parser i walidator przechodzą (sprawdza audyt) — oceń sens technologiczny: kolejność, dojazdy, parametry.
- [ ] Rysunki (1): zgodne z tekstem, oznaczenia jak w treści.
- [ ] Język: zrozumiały dla operatora, bez skrótów bez objaśnienia.
- [ ] **Decyzja:** w edytorze pole „Stan” → „Sprawdzony” i „Opublikuj” — albo uwagi do poprawy.

### Rozwiertak

[Strona](https://gcat.pl/technologia/narzedzia/rozwiertak) · [Edytor](https://gcat.pl/edytor/technologia/narzedzia/rozwiertak) · dodano 2026-11-28 · poziom 2

**Źródła (4)**

- Taylor & Jones: Reamers — Nomenclature and Definitions; Reaming Tips (materiał producenta) — [otwórz](https://web.mae.ufl.edu/designlab/Lab%20Resources/ReamingTips.pdf)  
  potwierdza: rozwiertak wykańcza wywiercony otwór do dużej dokładności i gładkości, zbierając mało materiału; nakrój 45° na czole rozwiertaka maszynowego to część skrawająca, łysinki tylko prowadzą i centrują; rowki śrubowe lewe prz…
- Hartner: Reibahlen / Reamers 2025 — rozwiertaki H7, zalecany naddatek na rozwiercanie (katalog producenta) (2025) — [otwórz](https://www.hartner.de/wp-content/uploads/2025/12/HAR_Reibahlen_2025_EN_Web.pdf)  
  potwierdza: rozwiertaki w tolerancji H7, monolityczne z węglika i z ostrzami z węglika, w wykonaniu do otworów przelotowych i nieprzelotowych; zalecany naddatek na średnicy dla wszystkich materiałów: do ⌀6 — 0,1–0,2 mm, do ⌀10 — 0,…
- Sandvik Coromant: How to ream a hole — naddatek, otwór wstępny, wejście na skos (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-gb/knowledge/reaming/how-to-ream-a-hole)  
  potwierdza: naddatek zależy od materiału i powierzchni otworu wstępnego; rozwiercanie nie poprawia położenia ani prostoliniowości otworu wstępnego; prostoliniowość otworu wstępnego poniżej 0,05 mm; przesunięcie osi otworu względem…
- FANUC: Series 0i-MODEL F — Operation and Maintenance Handbook (modele 0i-TF i 0i-MF) (01, 10/2016)  
  potwierdza: G85 — wytaczanie z wyjazdem na posuwie

**Do sprawdzenia**

- [ ] Wartości liczbowe zgodne ze źródłami (13 miejsc):
  - (3) Nakrój: stożkowe ścięcie na czole, w rozwiertaku maszynowym pod kątem 45°.
  - Podpis: Model poglądowy: ostrza proste, nakrój 45°, część robocza 3 · D.
  - Numery 1–3 jak w liście wyżej.
  - Tabela: do ⌀6 · 0,1–0,2 mm
  - Tabela: do ⌀10 · 0,2 mm
  - Tabela: do ⌀16 · 0,2–0,3 mm
  - Tabela: do ⌀25 · 0,3 mm
  - Tabela: do ⌀40 · 0,3–0,4 mm
  - Sandvik Coromant zaleca prostoliniowość lepszą niż 0,05 mm.
  - Przykład rachunkowy (wartości wiercenia przyjęte do rachunku, nie zalecenie): otwór ⌀10 H7, naddatek 0,2 mm z tabeli w „Doborze”, wiercenie przy 1000 obr/min i 0,1 mm/obr.
  - Wejście na skośnej powierzchni: Sandvik Coromant dopuszcza najwyżej 5° pochylenia powierzchni wejścia.
  - Program poniżej wierci otwór ⌀9,8 mm przez płytkę 20 mm i rozwierca go na ⌀10 H7 z wartościami z przykładu rachunkowego.
  - Podpis: Otwór ⌀10 H7: wiercenie ⌀9,8 cyklem G81, rozwiercanie cyklem G85 przy 500 obr/min i 100 mm/min.
- [ ] Wzory (3): oznaczenia i jednostki jak w źródle, przykład liczbowy przeliczony.
- [ ] Programy (1): parser i walidator przechodzą (sprawdza audyt) — oceń sens technologiczny: kolejność, dojazdy, parametry.
- [ ] Rysunki (2): zgodne z tekstem, oznaczenia jak w treści.
- [ ] Język: zrozumiały dla operatora, bez skrótów bez objaśnienia.
- [ ] **Decyzja:** w edytorze pole „Stan” → „Sprawdzony” i „Opublikuj” — albo uwagi do poprawy.

### Wytaczadło

[Strona](https://gcat.pl/technologia/narzedzia/wytaczadlo) · [Edytor](https://gcat.pl/edytor/technologia/narzedzia/wytaczadlo) · dodano 2026-11-28 · poziom 3

**Źródła (4)**

- Sandvik Coromant: Rough boring — wytaczanie wieloostrzowe, stopniowe i jednoostrzowe (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-gb/knowledge/boring/rough-boring)  
  potwierdza: wytaczanie wieloostrzowe (dwa albo trzy ostrza) — największa wydajność; wytaczanie stopniowe przy dużej głębokości skrawania, posuw i powierzchnia jak przy jednym ostrzu (fn = fz), tolerancja IT9 lub szersza; jednoostrz…
- Sandvik Coromant: Finish boring — małe głębokości skrawania, nastawa średnicy, kąt przystawienia (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-gb/knowledge/boring/finish-boring)  
  potwierdza: wytaczanie dokładne wykańcza istniejący otwór w wąskiej tolerancji i z dobrą powierzchnią; głębokości skrawania zwykle poniżej 0,5 mm; średnicę nastawia się z dokładnością mikrometrów (do 2 µm); narzędziem zgrubnym z je…
- Sandvik Coromant: Drilling formulas and definitions — obroty, posuw na obrót i posuw minutowy przy wierceniu (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-us/knowledge/machining-formulas-definitions/drilling-formulas-definitions)  
  potwierdza: n = vc · 1000 / (π · Dc), vf = fn · n
- FANUC: Series 0i-MODEL F — Operation and Maintenance Handbook (modele 0i-TF i 0i-MF) (01, 10/2016)  
  potwierdza: G76 — orientacja wrzeciona w dnie, odsunięcie ostrza o Q, wyjazd ruchem szybkim; G85 — wyjazd na posuwie; G86 — zatrzymanie wrzeciona w dnie i wyjazd ruchem szybkim

**Do sprawdzenia**

- [ ] Wartości liczbowe zgodne ze źródłami (11 miejsc):
  - Przy wytaczaniu dokładnym głębokość skrawania wynosi zwykle poniżej 0,5 mm.
  - Większość głowic dokładnych Sandvik Coromant ma kąt przystawienia 92°, który pozwala obrabiać stopnie i otwory nieprzelotowe.
  - Tabela: otwór · ⌀29,6 → ⌀30 mm · T10
  - Tabela: ap · 0,2 mm · —
  - Tabela: Vc · 150 m/min · —
  - Tabela: posuw fn · 0,08 mm/obr · —
  - Tabela: obroty n · 1592 obr/min · S1592
  - Tabela: posuw minutowy vf · 127 mm/min · F127
  - Program poniżej wytacza dokładnie otwór ⌀30 mm na głębokość 25 mm cyklem G76 z wartościami z tabeli w „Parametrach startowych”.
  - Podpis: Wytaczanie dokładne ⌀30 mm cyklem G76 z odsunięciem ostrza o 0,2 mm.
  - Q0.2 F127` wytacza do Z−25, w dnie orientuje wrzeciono, odsuwa ostrze o 0,2 mm i wraca ruchem szybkim do poziomu początkowego.
- [ ] Wzory (1): oznaczenia i jednostki jak w źródle, przykład liczbowy przeliczony.
- [ ] Rysunki (2): zgodne z tekstem, oznaczenia jak w treści.
- [ ] Język: zrozumiały dla operatora, bez skrótów bez objaśnienia.
- [ ] **Decyzja:** w edytorze pole „Stan” → „Sprawdzony” i „Opublikuj” — albo uwagi do poprawy.

### Nóż tokarski zewnętrzny

[Strona](https://gcat.pl/technologia/narzedzia/noz-tokarski-zewnetrzny) · [Edytor](https://gcat.pl/edytor/technologia/narzedzia/noz-tokarski-zewnetrzny) · dodano 2026-11-28 · poziom 1

**Źródła (9)**

- Sandvik Coromant: How to choose correct turning insert — dobór płytki tokarskiej (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-gb/knowledge/general-turning/how-to-choose-correct-turning-insert)  
  potwierdza: kąt przystawienia KAPR — kąt między krawędzią skrawającą a kierunkiem posuwu; kształt płytki dobiera się do dostępu, możliwie duży kąt naroża dla wytrzymałości; mały kąt naroża słabszy, mniej drgań; możliwie duży promie…
- Sandvik Coromant: How to achieve good component quality in turning — wiór, kąt przystawienia, chropowatość, płytki wiper (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-gb/knowledge/general-turning/how-to-achieve-good-component-quality-in-turning)  
  potwierdza: kąt przystawienia bliski 90° kieruje siły osiowo i ogranicza zginanie przedmiotu; mniejszy promień naroża lepiej łamie wiór; przy drganiach mniejszy promień naroża; większa prędkość skrawania często poprawia powierzchni…
- Mitsubishi Materials: Formula for turning — prędkość skrawania, posuw, czas skrawania, teoretyczna chropowatość (informacja techniczna producenta) — [otwórz](https://www.mmc-carbide.com/en_jp/technical_information/formula/tec_turning_formula)  
  potwierdza: teoretyczna chropowatość h = f² / (8 · RE) · 1000 [µm]; n = 1000 · vc / (π · Dm); przykład f = 0,2 mm/obr, RE = 0,8 mm → 6,25 µm
- Mitsubishi Materials: Basic Turning — kurs e-learningowy producenta, rozdział Tool geometry (kąty ostrza i ich wpływ) — [otwórz](https://www.mmc-carbide.com/permanent/courses/75/tool-geometry.html)  
  potwierdza: kąt przystawienia (side cutting edge angle) zmniejsza obciążenie udarowe i wpływa na siły i grubość wióra; większy kąt — gorsza kontrola wióra, dłuższa trwałość, smukły przedmiot może się uginać
- Kyocera: Katalog narzędzi skrawających, rozdział D External Toolholders (2021) — oprawka PCLN (dźwignia), płytki CN..1204 — [otwórz](https://asia.kyocera.com/products/cuttingtools/wp-content/uploads/2021/05/D_compressed.pdf)  
  potwierdza: oprawka PCLN do płytek CN..1204: kąt natarcia bocznego −6° i kąt pochylenia −6°; mocowanie dźwignią przez otwór płytki, podkładka pod płytką
- ISO: ISO 1832:2017 — Indexable inserts for cutting tools — Designation (2017 (wydanie 6), potwierdzona 2022) — [otwórz](https://www.iso.org/standard/69202.html)  
  potwierdza: oznaczenie płytki: kształt i kąt naroża, kąt przyłożenia N = 0°, grubość 04 = 4,76 mm, promień naroża 04, 08, 12
- ISO: ISO 5608:1995 — Turning and copying tool holders and cartridges for indexable inserts — Designation — [otwórz](https://www.iso.org/standard/21905.html)  
  potwierdza: oznaczenie oprawki: sposób mocowania P, odmiana z kątem przystawienia (L 95°, J 93°, G 90°, B 75°), kąt przyłożenia N, kierunek R, trzonek, wielkość płytki
- ISO: ISO 3002-1 — Basic quantities in cutting and grinding — Part 1: Geometry of the active part of cutting tools — General terms, reference systems, tool and working angles, chip breakers (1982 (wydanie 2), zmiana Amd 1:1992) — [otwórz](https://www.iso.org/standard/8052.html)  
  potwierdza: κr + εr + κr′ = 180°; płaszczyzna ortogonalna prostopadła do krawędzi
- FANUC: Series 0i-MODEL F — Operation and Maintenance Handbook (modele 0i-TF i 0i-MF) (01, 10/2016)  
  potwierdza: G71 i G70 na tokarce, G50 jako limit obrotów przy G96 (system A)

**Do sprawdzenia**

- [ ] Wartości liczbowe zgodne ze źródłami (21 miejsc):
  - Kąt krawędzi pomocniczej liczy się z sumy κr + εr + κr′ = 180° (ISO 3002-1).
  - Płytka negatywowa ma kąt przyłożenia 0°, więc przyłożenie daje dopiero oprawka.
  - Kyocera podaje dla oprawki PCLN kąt natarcia bocznego −6° i kąt pochylenia −6°.
  - Według kształtu płytki: rombowa 80° (C), rombowa 55° (D), trójkątna (T), kwadratowa (S), rombowa 35° (V), okrągła (R).
  - Według kąta przystawienia: oprawka do toczenia z podcięciem do kąta prostego (κr powyżej 90°), do toczenia wzdłużnego i planowania, do kopiowania konturu.
  - Płytka negatywowa i pozytywowa: negatywowa ma kąt przyłożenia 0° i obie strony robocze.
  - Pozytywowa ma kąt przyłożenia większy od zera, np. 7°, i mniejsze siły skrawania.
  - Kąt bliski 90° kieruje siły skrawania wzdłuż osi przedmiotu i ogranicza jego zginanie.
  - Tabela: Vc · 200 m/min · G96 S200
  - Tabela: limit obrotów · 3000 obr/min · G50 S3000
  - Tabela: obroty na ⌀40 · 1592 obr/min · —
  - Tabela: obroty na ⌀26 · 2450 obr/min · —
  - Tabela: posuw f · 0,15 mm/obr · F0.15
  - Tabela: rε · 0,8 mm · T0101 (CNMG 120408)
  - Tabela: chropowatość teor. h · 3,5 µm · —
  - Mniejszy promień i kąt κr bliski 90° zmniejszają siłę zginającą przedmiot.
  - Nóż rozpoznaje się z kodu płytki w komentarzu: CNMG 120408 to płytka rombowa 80° o promieniu naroża 0,8 mm.
  - Z0.` dojeżdża do czoła, `G01 X-1.6 F0.15` planuje czoło 0,8 mm za oś, czyli o promień naroża (X podaje się w średnicy).
  - R0.5` ustawia głębokość 2 mm na stronę i wycofanie 0,5 mm.
  - 5. `G71 P10 Q20 U0.4 W0.1 F0.25` toczy zgrubnie kontur N10–N20 z naddatkiem 0,4 mm na średnicy i 0,1 mm w Z.
  - Z2.` włącza korekcję promienia naroża, `G70 P10 Q20` wykańcza kontur posuwem 0,15 mm/obr z konturu.
- [ ] Programy (1): parser i walidator przechodzą (sprawdza audyt) — oceń sens technologiczny: kolejność, dojazdy, parametry.
- [ ] Rysunki (1): zgodne z tekstem, oznaczenia jak w treści.
- [ ] Język: zrozumiały dla operatora, bez skrótów bez objaśnienia.
- [ ] **Decyzja:** w edytorze pole „Stan” → „Sprawdzony” i „Opublikuj” — albo uwagi do poprawy.

### Nóż tokarski wewnętrzny (wytaczak)

[Strona](https://gcat.pl/technologia/narzedzia/noz-tokarski-wewnetrzny) · [Edytor](https://gcat.pl/edytor/technologia/narzedzia/noz-tokarski-wewnetrzny) · dodano 2026-11-28 · poziom 2

**Źródła (7)**

- Sandvik Coromant: Internal turning — wysięg, wielkość narzędzia, płytki pozytywowe, kąt przystawienia (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-gb/knowledge/general-turning/internal-turning)  
  potwierdza: długi wysięg i odprowadzanie wióra to główne trudności; narzędzie o możliwie krótkim wysięgu i dużej średnicy; płytki pozytywowe mają mniejsze siły skrawania; mały kąt naroża i mały promień naroża zmniejszają siły; kąt…
- Sandvik Coromant: Turning application guide — największy zalecany wysięg wytaczaków stalowych, węglikowych i tłumionych (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-gb/turning-appl-guide)  
  potwierdza: toczenie wewnętrzne jest wrażliwe na drgania — krótki wysięg, duże narzędzie; największy zalecany wysięg przy toczeniu: trzonek stalowy 4 × BD, węglikowy 6 × BD, stalowy tłumiony 10 × BD, tłumiony wzmocniony węglikiem 1…
- Mitsubishi Materials: Basic Turning — kurs e-learningowy producenta, rozdział Vibrations and cutting resistance of boring bars — [otwórz](https://www.mmc-carbide.com/permanent/courses/75/vibrations-and-cutting-resistance-of-boring-bars.html)  
  potwierdza: wysięg wytaczaka dłuższy niż oprawki zewnętrznej, stąd skłonność do drgań; dla L/D powyżej 5 zalecany trzonek węglikowy; siła odporowa zgina wytaczak; kąt przystawienia ok. 90° daje siłę odporową bliską zera; przy drgan…
- Mitsubishi Materials: Basic Turning — kurs e-learningowy producenta, rozdział Selecting a boring bar — [otwórz](https://www.mmc-carbide.com/permanent/courses/75/selecting-a-boring-bar.html)  
  potwierdza: trzonek stalowy przy L/D powyżej 4–5 skłonny do drgań; możliwie duża średnica trzonka, porównać najmniejszą średnicę obróbki z otworem; trzonek zbyt bliski średnicy otworu utrudnia odprowadzanie wióra
- Sandvik Coromant: How to achieve good component quality in turning — wiór, kąt przystawienia, chropowatość, płytki wiper (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-gb/knowledge/general-turning/how-to-achieve-good-component-quality-in-turning)  
  potwierdza: głębokość skrawania większa niż promień naroża zmniejsza ugięcie promieniowe płytki, co ważne w obróbce wewnętrznej; przy słabym odprowadzaniu wióra w otworze chłodziwo nad i pod płytką, możliwie wysokie ciśnienie
- ISO: ISO 1832:2017 — Indexable inserts for cutting tools — Designation (2017 (wydanie 6), potwierdzona 2022) — [otwórz](https://www.iso.org/standard/69202.html)  
  potwierdza: model: oznaczenie płytki pozytywowej CCMT i DCMT — kąt przyłożenia C = 7°, grubość 02 i T3, otwór z pogłębieniem i łamacz z jednej strony (T)
- FANUC: Series 0i-MODEL F — Operation and Maintenance Handbook (modele 0i-TF i 0i-MF) (01, 10/2016)  
  potwierdza: G96 z limitem G50, G97 przy wierceniu w osi (system A)

**Do sprawdzenia**

- [ ] Wartości liczbowe zgodne ze źródłami (21 miejsc):
  - Tabela: stalowy · 4 × D · 3 × D
  - Tabela: węglikowy · 6 × D · 5 × D
  - Tabela: stalowy z tłumikiem drgań · 10 × D · 5 × D
  - Tabela: z tłumikiem, wzmocniony węglikiem · 14 × D · 7 × D
  - Mitsubishi Materials podaje, że trzonek stalowy jest skłonny do drgań powyżej L/D 4–5, a powyżej L/D 5 zaleca trzonek węglikowy.
  - Według Sandvik Coromant κr powinien być bliski 90°, nie mniejszy niż 75°.
  - Przy toczeniu odsadzenia — 91–95°, z płytką trójkątną albo rombową 55° (D).
  - Mitsubishi Materials wyjaśnia przyczynę: przy κr około 90° siła odporowa, która zgina wytaczak, jest bliska zera.
  - Tabela: otwór · ⌀26 × 30 mm · —
  - Tabela: wytaczak · stalowy ⌀16 mm · T0202
  - Tabela: wysięg L · 35 mm · —
  - Tabela: Vc · 180 m/min · G96 S180
  - Tabela: obroty na ⌀23 · 2492 obr/min · —
  - Tabela: limit obrotów · 2500 obr/min · G50 S2500
  - Tabela: posuw f · 0,15 mm/obr · F0.15
  - Stosunek 2,2 mieści się w granicy 4 × D dla trzonka stalowego (Bicie i wysięg).
  - Obroty na pierwszym przejściu ⌀23 mm mieszczą się poniżej limitu G50.
  - Kąt przystawienia poniżej 75°: rośnie siła odporowa i trzonek się ugina.
  - Po każdym przejściu nóż odsuwa się o 0,5 mm na stronę w stronę osi i dopiero wtedy wraca w Z.
  - Podpis: Otwór ⌀26 na głębokość 30 mm: wiercenie ⌀20, dwa przejścia zgrubne i przejście wykańczające wytaczakiem.
  - 4. `T0202` wybiera wytaczak z płytką DCMT 070204 (rombowa 55°, promień naroża 0,4 mm). `G50 S2500` ogranicza obroty, `G96 S180 M03` włącza stałą prędkość skrawania.
- [ ] Wzory (2): oznaczenia i jednostki jak w źródle, przykład liczbowy przeliczony.
- [ ] Programy (1): parser i walidator przechodzą (sprawdza audyt) — oceń sens technologiczny: kolejność, dojazdy, parametry.
- [ ] Rysunki (1): zgodne z tekstem, oznaczenia jak w treści.
- [ ] Język: zrozumiały dla operatora, bez skrótów bez objaśnienia.
- [ ] **Decyzja:** w edytorze pole „Stan” → „Sprawdzony” i „Opublikuj” — albo uwagi do poprawy.

### Przecinak i nóż do rowków

[Strona](https://gcat.pl/technologia/narzedzia/przecinak) · [Edytor](https://gcat.pl/edytor/technologia/narzedzia/przecinak) · dodano 2026-11-28 · poziom 2

**Źródła (5)**

- Sandvik Coromant: Parting off — wysięg, wysokość osi, zmniejszenie posuwu przy osi, szerokość płytki (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-gb/knowledge/parting-and-grooving/parting-off)  
  potwierdza: przecinanie zwykle na końcu obróbki, pęknięcie narzędzia często oznacza brak; wąska płytka daje mniejsze siły i oszczędza materiał; wysokość osi ±0,1 mm, przy długim wysięgu do +0,1 mm powyżej osi; poniżej osi większy c…
- Seco Tools: 150.10 — Parting-Off: ostrze nożowe ze stali szybkotnącej i oprawka (strona producenta) — [otwórz](https://www.secotools.com/article/n150_10___parting_off?language=en)  
  potwierdza: system 150.10: ostrze nożowe ze stali szybkotnącej trzyma płytkę, oprawka trzyma ostrze
- Seco Tools: Groove and cut-off tool — karta informacyjna: wysokość osi, posuw przy końcu przecinania, chłodziwo — [otwórz](https://storage.googleapis.com/ma-static/pdf/1679887-faktablad_c145en_english.pdf)  
  potwierdza: tolerancja wysokości osi nie większa niż ±0,1 mm; zmniejszenie posuwu na końcu przecinania wydłuża trwałość; obfite chłodziwo; płytka neutralna zwykle trwalsza, płytka lewa albo prawa zmniejsza czop lub pierścień na odc…
- ISCAR: Turning catalog (inch) 2022 — Parting user guide: ustawienie płytki, wysokość krawędzi względem osi — [otwórz](https://iscar.com/Catalogs/publication-2022/english-1/Turning_catalog_INCH_2022_45/flipview_Turning_catalog_INCH_2022_P509-690/files/basic-html/page87.html)  
  potwierdza: ustawienie krawędzi przecinaka nieco powyżej osi przy przecinaniu pełnego pręta do osi (TANG-GRIP); przecinanie możliwie blisko uchwytu
- FANUC: Series 0i-MODEL F — Operation and Maintenance Handbook (modele 0i-TF i 0i-MF) (01, 10/2016)  
  potwierdza: G96 z limitem G50 (system A), G75 — cykl rowkowania

**Do sprawdzenia**

- [ ] Wartości liczbowe zgodne ze źródłami (14 miejsc):
  - Sandvik Coromant i Seco podają tolerancję ±0,1 mm.
  - Przy długim wysięgu Sandvik Coromant dopuszcza do +0,1 mm powyżej osi, bo ostrze ugina się w dół.
  - Sandvik Coromant zaleca zmniejszyć posuw do 75% około 2 mm przed osią.
  - Posuw zatrzymuje się około 0,5 mm przed osią — detal odpada pod własnym ciężarem.
  - Przy przechwycie detalu wrzecionem przeciwnym posuw zatrzymuje się około 1 mm przed osią.
  - Przykład rachunkowy (wartości przyjęte do rachunku, nie zalecenie): pręt ⌀40 mm, f = 0,1 mm/obr, zmniejszenie o 75%, G96 S120 i limit G50 S2500.
  - Przy ⌀4 mm, czyli 2 mm przed osią, obroty z G96 wynosiłyby 9554 obr/min, więc sterowanie trzyma limit 2500 obr/min.
  - Przy ⌀4 prędkość skrawania spada więc z 120 do około 31 m/min, mimo stałej prędkości skrawania w programie.
  - W programie poniżej punkt odniesienia przecinaka leży na jego lewym narożu, więc `Z-43.` odcina detal długości 40 mm płytką szerokości 3 mm.
  - Posuw zmniejsza się 2 mm przed osią, a ruch kończy się 0,5 mm przed nią — wartości z przykładu rachunkowego.
  - Podpis: Przecinanie pręta ⌀40 płytką 3 mm: posuw zmniejszony przy ⌀4, koniec ruchu przy ⌀1.
  - 2. `T0303` wybiera przecinak z płytką 3 mm. `G50 S2500` ogranicza obroty, `G96 S120 M03` włącza stałą prędkość skrawania.
  - F0.1` przecina do średnicy 4 mm, czyli 2 mm przed osią.
  - F0.025` kończy przecinanie zmniejszonym posuwem, 0,5 mm przed osią.
- [ ] Wzory (2): oznaczenia i jednostki jak w źródle, przykład liczbowy przeliczony.
- [ ] Programy (1): parser i walidator przechodzą (sprawdza audyt) — oceń sens technologiczny: kolejność, dojazdy, parametry.
- [ ] Rysunki (1): zgodne z tekstem, oznaczenia jak w treści.
- [ ] Język: zrozumiały dla operatora, bez skrótów bez objaśnienia.
- [ ] **Decyzja:** w edytorze pole „Stan” → „Sprawdzony” i „Opublikuj” — albo uwagi do poprawy.

### Nóż do gwintów

[Strona](https://gcat.pl/technologia/narzedzia/noz-do-gwintow) · [Edytor](https://gcat.pl/edytor/technologia/narzedzia/noz-do-gwintow) · dodano 2026-11-28 · poziom 3

**Źródła (11)**

- Sandvik Coromant: How to choose thread turning insert and shim — płytki z pełnym zarysem i V, nachylenie płytki równe kątowi wzniosu (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-gb/knowledge/threading/thread-turning/how-to-choose-thread-turning-insert-and-shim)  
  potwierdza: trzy rodzaje płytek — z pełnym zarysem (osobna płytka na każdy skok i zarys, naddatek 0,05–0,07 mm na ścięcie wierzchołków), V i wieloostrzowa; płytka V nie ścina wierzchołków zarysu — średnicę toczy się przed gwintowan…
- Sandvik Coromant: How to choose infeed method in thread turning operations — dosuw zmodyfikowany wzdłuż boku, promieniowy, naprzemienny (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-gb/knowledge/threading/thread-turning/how-to-choose-infeed-method-in-thread-turning-operations)  
  potwierdza: trzy główne sposoby: zmodyfikowany wzdłuż boku, promieniowy, naprzemienny; zmodyfikowany — pierwszy wybór, wiór po jednej stronie płytki, mniej przejść, większość sterowań CNC ma go w cyklu; dla płytek z łamaczem wióra…
- Sandvik Coromant: Threading formulas and definitions — wzory i definicje dla toczenia i frezowania gwintów (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-gb/knowledge/machining-formulas-definitions/threading-formulas-definitions)  
  potwierdza: Δap = ap / √(nap − 1) · √Y, Y = 0,3 dla 1. przejścia, 1 dla 2., x − 1 dla dalszych; przykład skok 1,5 mm, ap = 0,94 mm, 6 przejść — 0,23; 0,42; 0,59; 0,73; 0,84; 0,94 mm; kąt wzniosu na średnicy podziałowej
- Sandvik Coromant: Thread turning application tips — wiór, średnica przed gwintowaniem, gwinty wielokrotne (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-gb/knowledge/threading/thread-turning/thread-turning-application-tips)  
  potwierdza: średnica przedmiotu przed gwintowaniem zgodna z rysunkiem; przy gwincie wielokrotnym skok gwintu (lead) to wielokrotność podziałki; podkładkę dobiera się z kąta wzniosu liczonego ze skoku
- ISCAR: Threading Handbook — sposoby dosuwu (2.11), głębokość i liczba przejść (2.12), kąt wzniosu i podkładki — [otwórz](https://iscar.com/Catalogs/flipview/reference-user-guides/Threading_Handbook/files/basic-html/page117.html)  
  potwierdza: cztery sposoby dosuwu: promieniowy (obie krawędzie, równe zużycie, do drobnych skoków i przejść wykańczających), wzdłuż boku (jedna krawędź, lepsze odprowadzanie wióra, tarcie drugiej krawędzi o bok), zmodyfikowany (kąt…
- Mitsubishi Materials: Threading — guide: sposoby dosuwu, głębokość ostatniego przejścia, przykład programu z dosuwem zmodyfikowanym (informacja techniczna producenta) — [otwórz](https://www.mmc-carbide.com/us/technical_information/tec_turning_tools/tec_threading/guide/tec_threading_methods)  
  potwierdza: dosuw zmodyfikowany zalecany dla ochrony naroża; zmiana z dosuwu wzdłuż boku na zmodyfikowany wydłuża trwałość i poprawia powierzchnię; ostatnie przejście 0,025–0,05 mm; duże głębokości powodują drgania; w większości pr…
- Kennametal: Threading Tools, Technical Data (Top Notch) — kąt dosuwu, sposoby dosuwu, głębokość ostatniego przejścia — [otwórz](https://www1.mscdirect.com/images/solutions/kennametal/tnThreadingTechData.pdf)  
  potwierdza: dosuw promieniowy — obie krawędzie w skrawaniu, wiór trudny do odprowadzenia; wzdłuż boku — wiór wypływa z bruzdy, druga krawędź ociera się i wykrusza; zmodyfikowany — zalecany, kąt dosuwu 3–5° mniejszy od kąta boku; na…
- CNCCookbook: G76 Lathe Threading Cycle — kurs G-kodu: zapis dwublokowy Fanuc, kąt w adresie P a kąt dosuwu — [otwórz](https://s3.amazonaws.com/s3.cnccookbook.com/CCCNCGCodeG76LatheThreadingCycle.htm)  
  potwierdza: zapis dwublokowy G76 Fanuc — P(m)(r)(a) Q(dmin) R(d), X Z P(k) Q(d) F; przy a = 60 nóż wchodzi pod kątem 30°, skrawając jedną stroną; G76 sam zmniejsza kolejne wejścia, wyrównując ilość zdejmowanego materiału
- ISO: ISO 68-1:1998 — ISO general purpose screw threads — Basic profile — Part 1: Metric screw threads — [otwórz](https://webstore.ansi.org/preview-pages/ISO/preview_ISO+68-1-1998.pdf)  
  potwierdza: model noża: wysokość zarysu gwintu zewnętrznego około 0,614 · P i średnica podziałowa d2 = d − 0,6495 · P do kąta wzniosu
- Bolt Science: Information on Screw Threads — British Standard Whitworth (BSW): kąt 55°, głębokość i promień zarysu — [otwórz](https://www.boltscience.com/pages/screw4.htm)  
  potwierdza: model noża: zarys 55° — wysokość zarysu 0,6403 · P
- FANUC: Series 0i-MODEL F — Operation and Maintenance Handbook (modele 0i-TF i 0i-MF) (01, 10/2016)  
  potwierdza: G76 — format dwóch bloków (system A); G32 — gwintowanie ze stałym skokiem (system A)

**Do sprawdzenia**

- [ ] Wartości liczbowe zgodne ze źródłami (25 miejsc):
  - (2) Płytka gwintowa: ma zarys gwintu, np. 60° dla gwintu metrycznego.
  - Standardowa podkładka w wielu oprawkach ma 1°.
  - Przykład ISCAR (gwint d2 = 18,376 mm, skok 2,5 mm):
  - Kąt 2,48° jest wyraźnie większy niż 1° standardowej podkładki, więc podkładkę dobiera się z tabeli producenta.
  - Wysokość zarysu według ISO 68-1 (60°) i gwintu Whitwortha (55°), numery części jak w liście wyżej.
  - Na średnicy zostawia się naddatek 0,05–0,07 mm, który płytka ścina razem z wierzchołkami.
  - ISCAR podaje odchylenie 0,5–5° od boku, Kennametal 3–5°, Mitsubishi Materials w przykładzie 1–3°, a Sandvik Coromant dla płytek z łamaczem wióra 1°.
  - Przykład Sandvik Coromant: skok 1,5 mm, ap = 0,94 mm, 6 przejść.
  - Pełny szereg: 0,23; 0,42; 0,59; 0,73; 0,84; 0,94 mm, czyli wejścia od 0,23 do 0,10 mm.
  - Mitsubishi Materials podaje 0,025–0,05 mm.
  - Kennametal zaleca nie mniej niż 0,05 mm, żeby uniknąć umocnienia materiału i ścierania ostrza.
  - Przykład rachunkowy (wartości przyjęte do rachunku, nie zalecenie): gwint M20×1,5, S800, głębokość całkowita 0,94 mm z przykładu Sandvik Coromant.
  - Według CNCCookbook przy kącie 60 w adresie P nóż wchodzi pod kątem 30°, czyli wzdłuż boku zarysu, i skrawa jedną stroną.
  - Podpis: Gwint M20×1,5 cyklem G76: średnica dna ⌀18,12, wysokość 0,94 mm (P940), pierwsze wejście 0,4 mm (Q400).
  - 2. `T0404` wybiera nóż do gwintów 60°. `G97 S800 M03` włącza stałe obroty.
  - Z5.` ustawia punkt startu cyklu 5 mm przed czołem, czyli ponad trzy skoki rozbiegu.
  - 4. `G76 P010060 Q50 R0.05` podaje jedno przejście wykańczające, wybieg 0, kąt 60°, najmniejsze wejście 0,05 mm i naddatek 0,05 mm.
  - P940 Q400 F1.5` toczy gwint do Z-25 o średnicy dna 18,12 mm.
  - Start każdego przejścia przesuwa się w Z o głębokość przejścia razy tg 29°, czyli 1° mniej niż bok zarysu 60°.
  - Podpis: Gwint M20×1,5 w sześciu przejściach G32: głębokości 0,23–0,94 mm, start przesuwany w Z o głębokość razy tg 29°.
  - 1. `G00 X19.54 Z5.127` ustawia pierwsze przejście: głębokość 0,23 mm, start przesunięty w Z o 0,127 mm.
  - F1.5` toczy przejście ze skokiem 1,5 mm, a następny blok wycofuje nóż ponad średnicę ⌀24.
  - 3. `G00 X19.16 Z5.233` ustawia drugie przejście na głębokość 0,42 mm.
  - 4. `G00 X18.82 Z5.327`, `G00 X18.54 Z5.405` i `G00 X18.32 Z5.466` ustawiają przejścia 3–5 na głębokości 0,59; 0,73 i 0,84 mm.
  - 5. `G00 X18.12 Z5.521` ustawia ostatnie przejście na średnicę dna 18,12 mm.
- [ ] Wzory (7): oznaczenia i jednostki jak w źródle, przykład liczbowy przeliczony.
- [ ] Programy (2): parser i walidator przechodzą (sprawdza audyt) — oceń sens technologiczny: kolejność, dojazdy, parametry.
- [ ] Rysunki (2): zgodne z tekstem, oznaczenia jak w treści.
- [ ] Język: zrozumiały dla operatora, bez skrótów bez objaśnienia.
- [ ] **Decyzja:** w edytorze pole „Stan” → „Sprawdzony” i „Opublikuj” — albo uwagi do poprawy.
