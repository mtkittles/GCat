# Przegląd szkiców — Narzędzia

Plik generowany: `npm run przeglad:szkice`. Artykułów w stanie „szkic”: 18. Spis i instrukcja: [README](README.md).

### Geometria ostrza

[Strona](https://gcat.pl/technologia/narzedzia/geometria-ostrza) · [Edytor](https://gcat.pl/edytor/technologia/narzedzia/geometria-ostrza) · dodano 2026-11-22 · poziom 2

**Źródła (4)**

- ISO: ISO 3002-1 — Basic quantities in cutting and grinding — Part 1: Geometry of the active part of cutting tools — General terms, reference systems, tool and working angles, chip breakers (1982 (wydanie 2), zmiana Amd 1:1992) — [otwórz](https://www.iso.org/standard/8052.html)  
  potwierdza: powierzchnia natarcia i przyłożenia, krawędź główna i pomocnicza, naroże; płaszczyzny Pr, Ps, Po; kąty γo, αo, βo, κr, κr′, εr, ψr, λs i miejsca ich pomiaru; płaszczyzna boczna Pf prostopadła do Pr i równoległa do założ…
- Mitsubishi Materials: Basic Turning — kurs e-learningowy producenta, rozdział Tool geometry (kąty ostrza i ich wpływ) — [otwórz](https://www.mmc-carbide.com/permanent/courses/75/tool-geometry.html)  
  potwierdza: większy kąt natarcia: ostrzejsze skrawanie, moc skrawania mniejsza o ok. 1% na każdy 1° (przybliżenie producenta), słabsza krawędź; większy do materiałów miękkich i przy słabej sztywności, mniejszy do twardych i gdy pot…
- Mitsubishi Materials: Function of each cutting edge angle in face milling — kąty natarcia osiowy i promieniowy, kąt przystawienia, kąt pochylenia (informacja techniczna producenta) — [otwórz](https://mitsubishicarbide.net/contents/mmus/enus/html/product/technical_information/information/f_shoumen.html)  
  potwierdza: osiowy kąt natarcia decyduje o kierunku spływu wióra, promieniowy o ostrości, kąt przystawienia o grubości wióra, kąt pochylenia o kierunku odprowadzania wióra; dodatni kąt pochylenia: dobre odprowadzanie wióra, słabsza…
- Sandvik Coromant: Entering angle and chip thickness in milling — kąt przystawienia i grubość wióra przy frezowaniu (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-us/knowledge/milling/entering-angle-and-chip-thickness)  
  potwierdza: przy mniejszym kącie przystawienia wiór jest cieńszy przy tym samym fz; hex = fz · sin κr; przykład: hex 0,1 mm przy 45° wymaga fz = 1,4 · 0,1 mm

**Do sprawdzenia**

- [ ] Wartości liczbowe zgodne ze źródłami (15 miejsc):
  - Norma ISO 3002-1 nazywa kąty jednakowo dla noży, frezów i wierteł; ten artykuł używa jej nazw i symboli.
  - Trzy kąty zmierzone w płaszczyźnie Pₒ dają razem 90°.
  - Uwzględnij zwrot posuwu, bo κᵣ może przekraczać 90°.
  - Dla κᵣ = 95° wychodzi ψᵣ = −5° w konwencji normy.
  - Mitsubishi Materials podaje jako wskazówkę 3–5° przy toczeniu i 10–15° przy frezowaniu, w kontekście udaru przy wejściu.
  - Mitsubishi Materials podaje w katalogu C009A, że każdy 1° w stronę dodatnią zmniejsza moc skrawania o około 1%.
  - Poniżej 90° dalsze zmniejszanie κᵣ zmniejsza h.
  - Przy zmianie z 95° na 90° h nie maleje.
  - Kąt przystawienia krawędzi pomocniczej: Mitsubishi podaje zwykle 5–15°.
  - Przykład (wartości przyjęte do rachunku): γₒ = 6° i αₒ = 7°.
  - Płytka o kącie naroża εᵣ = 80° w oprawce z κᵣ = 95°.
  - Przy f = 0,20 mm/obr w modelu h ≈ f · sin κᵣ wartości h wynoszą ok. 0,1992 mm dla 95°, 0,2000 mm dla 90° i 0,1414 mm dla 45°.
  - Dla 95° i 85° są takie same.
  - Przy αₒ = 7° zmieniasz γₒ z +6° na −6°.
  - Kąt βₒ wzrasta z 77° do 89°, więc klin jest masywniejszy.
- [ ] Stanowcze sformułowania — czy źródło je potwierdza, czy złagodzić (1 zdanie):
  - „Lead angle” w katalogach amerykańskich nie zawsze równa się ψᵣ z normy.
- [ ] Wzory (3): oznaczenia i jednostki jak w źródle, przykład liczbowy przeliczony.
- [ ] Rysunki (3): zgodne z tekstem, oznaczenia jak w treści.
- [ ] Język: zrozumiały dla operatora, bez skrótów bez objaśnienia.
- [ ] **Decyzja:** na końcu artykułu „Oznacz jako sprawdzony” (tryb edycji) albo uwagi do poprawy.

### Rodzaje frezów

[Strona](https://gcat.pl/technologia/narzedzia/rodzaje-frezow) · [Edytor](https://gcat.pl/edytor/technologia/narzedzia/rodzaje-frezow) · dodano 2026-11-22 · poziom 1

**Źródła (15)**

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
- Sandvik Coromant: Formulas and definitions for milling — metric (arkusz wzorów z materiałów szkoleniowych) — [otwórz](https://cdn.sandvik.coromant.com/files/sitecollectiondocuments/services/metal-cutting-e-learning/formulas-and-definitions/formulas-and-deinitions-for-milling-metric-enu.pdf)  
  potwierdza: średnica skrawania na głębokości roboczej
- Hoffmann Group: GARANT 203009 10 — frez węglikowy walcowo-czołowy z czterema ostrzami, DIN 6527 (karta produktu) — [otwórz](https://www.hoffmann-group.com/US/en/hus/p/203009-10)  
  potwierdza: sylwetka frezu palcowego: ⌀10, cztery ostrza, kąt linii śrubowej 38°
- ISCAR (karta: Hoffmann Group): EB-A2 10-10C10E66 — frez kulisty z dwoma ostrzami (karta produktu) — [otwórz](https://www.hoffmann-group.com/GB/en/houk/p/5650743-)  
  potwierdza: sylwetka frezu kulistego: dwa ostrza, kąt linii śrubowej 30°
- ZPS - FRÉZOVACÍ NÁSTROJE: 310215, ⌀21 — frez do rowków teowych typu N, DIN 851 (karta produktu) — [otwórz](https://www.zps-fn.cz/en/catalogue/detail/t-slot-cutters,-type-n,-code-310215,-diameter-21-mm/)  
  potwierdza: sylwetka frezu do rowków teowych 21 × 9 mm
- Hoffmann Group (karta: SFS): 185820 80 × 10 — frez tarczowy trzystronny, DIN 885 A (karta produktu) — [otwórz](https://www.sfs.ch/CH/en/dl/p/244872)  
  potwierdza: sylwetka frezu tarczowego 80 × 10 mm z 16 ostrzami

**Do sprawdzenia**

- [ ] Wartości liczbowe zgodne ze źródłami (5 miejsc):
  - Jeśli promień łączy dno ze ścianką, przy prostym przejściu wzdłuż ścianki taki profil uzyskasz frezem z promieniem naroża 2 mm.
  - Frez kulisty ⌀10 mm pracuje prostopadle do płaszczyzny, bez pochylenia.
  - Przy osiowej głębokości skrawania 1 mm największa średnica w strefie styku wynosi 6 mm.
  - Przy 5 mm strefa sięga pełnej średnicy 10 mm.
  - Dla aₚ = 1 mm: 2√[1 · (10 − 1)] = 6 mm.
- [ ] Rysunki (3): zgodne z tekstem, oznaczenia jak w treści.
- [ ] Język: zrozumiały dla operatora, bez skrótów bez objaśnienia.
- [ ] **Decyzja:** na końcu artykułu „Oznacz jako sprawdzony” (tryb edycji) albo uwagi do poprawy.

### Frez palcowy walcowo-czołowy

[Strona](https://gcat.pl/technologia/narzedzia/frez-trzpieniowy-walcowy) · [Edytor](https://gcat.pl/edytor/technologia/narzedzia/frez-trzpieniowy-walcowy) · dodano 2026-11-21 · poziom 1

**Źródła (7)**

- Mitsubishi Materials: Basic Milling — kurs e-learningowy producenta, część End milling (Parts names and functions, Classification, Types) — [otwórz](https://www.mmc-carbide.com/permanent/courses/83/)  
  potwierdza: nazwy części freza (chwyt, szyjka, ostrze obwodowe i czołowe, rowek wiórowy, długość robocza, kąt linii śrubowej); liczba ostrzy i jej wpływ; ugięcie proporcjonalne do sześcianu wysięgu; kąt linii śrubowej zwykle 30° i…
- Helical Solutions: Machining Guidebook — poradnik obróbki frezami trzpieniowymi (© 2016) — [otwórz](https://web.mae.ufl.edu/designlab/Advanced%20Manufacturing/Helical_Machining_Guidebook.pdf)  
  potwierdza: sztywność rośnie z czwartą potęgą średnicy i maleje z trzecią potęgą wysięgu; frezy z szyjką przy głębokości ponad 3 × D; wcinanie prosto w dół wymaga ostrza przez środek i jest najmniej zalecane; mniej ostrzy do materi…
- Sandvik Coromant: Formulas and definitions for milling — metric (arkusz wzorów z materiałów szkoleniowych) — [otwórz](https://cdn.sandvik.coromant.com/files/sitecollectiondocuments/services/metal-cutting-e-learning/formulas-and-definitions/formulas-and-deinitions-for-milling-metric-enu.pdf)  
  potwierdza: n = vc · 1000 / (π · Dcap), vf = fz · n · zc
- Harvey Performance Company: In The Loupe: How to Optimize Results While Machining With Miniature End Mills — wysięg dwa razy dłuższy, ugięcie ośmiokrotne — [otwórz](https://www.harveyperformance.com/in-the-loupe/tag/roughing/)  
  potwierdza: dwukrotnie dłuższy wysięg z oprawki daje w teorii ośmiokrotnie większe ugięcie, dwukrotnie większa średnica szesnastokrotnie mniejsze
- Harvey Performance Company: In The Loupe: 10 Reasons to Use Flat Bottom Tools / Tool selection — zasięg (LBS) frezów z szyjką, długość ostrzy dobrana do najdłuższego styku — [otwórz](https://www.harveyperformance.com/in-the-loupe/category/tool-selection/page/5/)  
  potwierdza: zasięg (długość poniżej chwytu) frezów z szyjką; długość ostrzy dobrana do najdłuższego styku w operacji
- Hoffmann Group: HOLEX 203054 10 — frez węglikowy z szyjką (karta danych, PDF) — [otwórz](https://cdn.hoffmann-group.com/dsh/en-GB/dsh_en-gb_100526.pdf)  
  potwierdza: wymiary frezu na rysunku budowy: ⌀10, ostrza 22 mm, szyjka ⌀9,5, zasięg 32 mm
- Hoffmann Group: GARANT 203009 10 — frez węglikowy walcowo-czołowy z czterema ostrzami, DIN 6527 (karta produktu) — [otwórz](https://www.hoffmann-group.com/US/en/hus/p/203009-10)  
  potwierdza: długość 72 mm, chwyt ⌀10, cztery ostrza i kąt linii śrubowej 38° na rysunku budowy

**Do sprawdzenia**

- [ ] Wartości liczbowe zgodne ze źródłami (14 miejsc):
  - Zwykle wynosi 30°.
  - Wysięg krótszy o połowę zmniejsza ugięcie 8 razy, a średnica większa dwukrotnie zwiększa sztywność 16 razy:
  - Przy głębokości większej niż 3 × D producent zaleca frez z szyjką.
  - Przy tej samej sile i przekroju wydłużenie wysięgu z 30 do 45 mm zwiększa ugięcie 3,375 razy.
  - Tabela: średnica D · 10 mm · T1
  - Tabela: vc · 150 m/min · —
  - Tabela: fz · 0,05 mm · —
  - Tabela: obroty n · 4775 obr/min · S4775
  - Tabela: posuw minutowy vf · 955 mm/min · F955
  - Program poniżej obrabia obrys 60 × 40 mm frezem ⌀10 z obrotami i posuwem z tabeli w „Parametrach startowych”.
  - W symulatorze linia przerywana to kontur z programu, a linia ciągła to tor osi frezu przy korekcji promienia 5 mm.
  - Podpis: Obrys 60 × 40 mm, głębokość 3 mm, frez ⌀10, G41 — frezowanie współbieżne.
  - F300` opuszcza frez na głębokość 3 mm ruchem roboczym, nadal poza materiałem.
  - 6. `G01 Y40.`, `G01 X60.`, `G01 Y0.` i `G01 X0.` frezują obrys 60 × 40 mm zgodnie z ruchem wskazówek zegara.
- [ ] Wzory (2): oznaczenia i jednostki jak w źródle, przykład liczbowy przeliczony.
- [ ] Programy (1): parser i walidator przechodzą (sprawdza audyt) — oceń sens technologiczny: kolejność, dojazdy, parametry.
- [ ] Rysunki (3): zgodne z tekstem, oznaczenia jak w treści.
- [ ] Język: zrozumiały dla operatora, bez skrótów bez objaśnienia.
- [ ] **Decyzja:** na końcu artykułu „Oznacz jako sprawdzony” (tryb edycji) albo uwagi do poprawy.

### Frez kulisty i frez z promieniem naroża

[Strona](https://gcat.pl/technologia/narzedzia/frez-kulisty-i-z-narozem) · [Edytor](https://gcat.pl/edytor/technologia/narzedzia/frez-kulisty-i-z-narozem) · dodano 2026-11-22 · poziom 2

**Źródła (6)**

- Sandvik Coromant: Metalcutting Technical Guide, część D — Milling (wyciąg z katalogu) — [otwórz](https://dcngli4g50fhp.cloudfront.net/userfiles/ad/sandvik/documents/sandvik_5747275_catalog.pdf)  
  potwierdza: średnica efektywna freza kulistego De = √(D² − (D − 2 · ap)²); dla głowic z płytkami okrągłymi De = Dc + √(iC² − (iC − 2 · ap)²)
- Sandvik Coromant: Profile milling — frezowanie kopiowe: płytki okrągłe, frezy z promieniem i frezy kuliste (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-us/knowledge/milling/profile-milling)  
  potwierdza: płytki okrągłe i frezy z promieniem do obróbki zgrubnej i półwykańczającej, frezy kuliste do wykańczającej; frezy kuliste monolityczne, z płytkami i z wymienną głowicą; przy długich wysięgach przedłużki o możliwie dużej…
- IMCO Carbide Tool: Adjustments for Ball Nose End Mills — średnica efektywna, wysokość grzbietów (karta techniczna producenta) — [otwórz](https://cms.imcousa.com/wp-content/uploads/2021/01/Adjustments-for-Ball-Nose-Endmills.pdf)  
  potwierdza: obroty i posuw liczy się ze średnicy efektywnej; wysokość grzbietów h ≈ ae² / (8 · R), R = D / 2
- Mitsubishi Materials: Basic Milling — kurs e-learningowy producenta, część End milling (Parts names and functions, Classification, Types) — [otwórz](https://www.mmc-carbide.com/permanent/courses/83/)  
  potwierdza: czoło z promieniem naroża do płaszczyzn i naroży z promieniem
- Helical Solutions: Machining Guidebook — poradnik obróbki frezami trzpieniowymi (© 2016) — [otwórz](https://web.mae.ufl.edu/designlab/Advanced%20Manufacturing/Helical_Machining_Guidebook.pdf)  
  potwierdza: średnica efektywna frezu kulistego bez pochylenia zależy od głębokości osiowej; obroty liczone z tej średnicy
- ISCAR (karta: Hoffmann Group): EB-A2 10-10C10E66 — frez kulisty z dwoma ostrzami (karta produktu) — [otwórz](https://www.hoffmann-group.com/GB/en/houk/p/5650743-)  
  potwierdza: frez kulisty ⌀10 na rysunkach: promień 5 mm, dwa ostrza, kąt linii śrubowej 30°

**Do sprawdzenia**

- [ ] Wartości liczbowe zgodne ze źródłami (19 miejsc):
  - Tabela: kula ⌀10, aₚ = 1 mm · Dₑ = 6 mm
  - Tabela: kula ⌀10, aₚ = 5 mm · Dₑ = 10 mm
  - Tabela: ⌀12, rε = 1,5 mm, aₚ = 0,5 mm · Dₑ ≈ 11,236 mm
  - Tabela: kula R5, s = 3 mm · h ≈ 0,2303 mm (przybliżenie 0,225 mm)
  - Tabela: kula R5, h = 0,01 mm · s ≈ 0,6321 mm
  - Dane programu z sekcji „W G-kodzie” (wartości przyjęte do rachunku, nie zalecenie): frez kulisty ⌀10, ap = 1 mm.
  - Podpis: Obroty i posuw liczone ze średnicy De = 6,0 mm
  - Tabela: vc · 150 m/min · —
  - Tabela: fz · 0,05 mm · —
  - Tabela: obroty n · 7958 obr/min · S7958
  - Tabela: posuw minutowy vf · 796 mm/min · F796
  - Obroty policzone z D = 10 mm wyniosłyby 4775 obr/min.
  - Na średnicy De prędkość skrawania byłaby wtedy równa 90 m/min zamiast 150 m/min:
  - Przykład (wartości przyjęte do rachunku): frez ⌀12 z rε = 1,5 mm i ap = 0,5 mm.
  - W przykładzie wyżej spada ze 150 do 90 m/min.
  - Program poniżej frezuje pole 40 × 12 mm pięcioma przejściami Y0, 3, 6, 9 i 12, czyli z odstępem s = 3 mm.
  - Podpis: Frez kulisty ⌀10, aₚ = 1 mm, odstęp torów s = 3 mm, grzbiety h ≈ 0,23 mm.
  - F300` opuszcza frez na głębokość 1 mm ruchem roboczym.
  - 6. `G01 Y3.` przesuwa frez o odstęp torów 3 mm. `G01 X-8.` frezuje kolejne przejście w przeciwnym kierunku.
- [ ] Wzory (6): oznaczenia i jednostki jak w źródle, przykład liczbowy przeliczony.
- [ ] Programy (1): parser i walidator przechodzą (sprawdza audyt) — oceń sens technologiczny: kolejność, dojazdy, parametry.
- [ ] Rysunki (3): zgodne z tekstem, oznaczenia jak w treści.
- [ ] Język: zrozumiały dla operatora, bez skrótów bez objaśnienia.
- [ ] **Decyzja:** na końcu artykułu „Oznacz jako sprawdzony” (tryb edycji) albo uwagi do poprawy.

### Głowica frezowa

[Strona](https://gcat.pl/technologia/narzedzia/glowica-frezowa) · [Edytor](https://gcat.pl/edytor/technologia/narzedzia/glowica-frezowa) · dodano 2026-11-22 · poziom 2

**Źródła (11)**

- Sandvik Coromant: Face milling — frezowanie czołowe: kąt przystawienia, średnica i położenie głowicy, wejście w materiał (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-us/knowledge/milling/face-milling)  
  potwierdza: głowice 45° stosowane najczęściej; 90° do detali cienkościennych i tam, gdzie potrzebny jest kąt 90°; średnica 20–50% większa od przedmiotu; wtoczenie w materiał (roll into cut) tym ważniejsze, im większy kąt przystawie…
- Sandvik Coromant: Cutter path and chip formation in milling — wejście, łuk przyporu i wyjście ostrza, położenie freza (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-us/knowledge/milling/cutter-path-and-chip-formation)  
  potwierdza: Dc o 20–50% większa od ae, głowica poza osią przedmiotu; położenie symetryczne daje gruby wiór na wyjściu i skłonność do drgań; wyjście z materiału najbardziej wrażliwe; wejście na wprost daje gruby wiór na wyjściu do p…
- Sandvik Coromant: Entering angle and chip thickness in milling — kąt przystawienia i grubość wióra przy frezowaniu (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-us/knowledge/milling/entering-angle-and-chip-thickness)  
  potwierdza: typowe kąty przystawienia 90°, 45°, 10° i płytki okrągłe; mniejszy kąt daje cieńszy wiór (hex = fz · sin κr) i większe siły osiowe; 90° nie obciąża przedmiotu osiowo; 10° w głowicach do dużych posuwów i frezowania wgłęb…
- Sandvik Coromant: Metalcutting Technical Guide, część D — Milling (wyciąg z katalogu) — [otwórz](https://dcngli4g50fhp.cloudfront.net/userfiles/ad/sandvik/documents/sandvik_5747275_catalog.pdf)  
  potwierdza: podziałka normalna jako pierwszy wybór, rzadka przy długim wysięgu, niestabilnych warunkach i małej mocy, gęsta do materiałów krótkowiórowych i superstopów; kąt 45° wyrównuje siły promieniowe i osiowe
- ISCAR: Milling Applications and Cutter Basics Guide — symbole, geometria freza, podziałka kątowa — [otwórz](https://www.iscar.com/Catalogs/Publication/english_1/Milling_Applications_and_Cutter_Basics_Guide/Milling_Applications_and_Cutter_Basics_Guide.pdf)  
  potwierdza: podziałka kątowa φ jako kąt między kolejnymi ostrzami
- Mitsubishi Materials: Function of each cutting edge angle in face milling — kąty natarcia osiowy i promieniowy, kąt przystawienia, kąt pochylenia (informacja techniczna producenta) — [otwórz](https://mitsubishicarbide.net/contents/mmus/enus/html/product/technical_information/information/f_shoumen.html)  
  potwierdza: osiowy kąt natarcia wpływa na kierunek spływu wióra, promieniowy decyduje o ostrości, kąt przystawienia o grubości wióra, kąt pochylenia o kierunku odprowadzania wióra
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

- [ ] Wartości liczbowe zgodne ze źródłami (19 miejsc):
  - Płyta ma 60 mm szerokości, a głowica 80 mm średnicy.
  - Jeśli przesuniesz oś głowicy o 5 mm względem środka płyty, narzędzie nadal obejmie całą szerokość.
  - Dla płyty 60 mm i głowicy ⌀80 mm oś można przesunąć najwyżej o 10 mm.
  - Przy osi na Y35 głowica obejmuje Y od −5 do 75 mm, więc wystaje 5 mm za jedną krawędź i 15 mm za drugą.
  - Przy typowym planowaniu w jednym przejściu średnica głowicy Dc powinna być o 20–50% większa od szerokości frezowania ae:
  - Podpis: Płyta 60 mm: pasuje np. głowica ⌀80
  - Przy sześciu równomiernie rozmieszczonych ostrzach wynosi 60°.
  - 90°: ścianka pod kątem prostym.
  - 45°: najczęstszy wybór do ogólnego planowania.
  - Obciążenie rozkłada się między kierunek osiowy i promieniowy, a wiór jest cieńszy niż przy 90°.
  - 10°: głowice do dużych posuwów, z małą głębokością ap.
  - Do przykładu przyjęto vc = 250 m/min, sześć ostrzy, kąt 45° i docelową grubość wióra hex 0,1 mm.
  - Przy kącie 45° średnica skrawania zależy też od głębokości.
  - Przy głowicy 90° jest ono szczególnie ważne, a gdy tor na to nie pozwala, zmniejsz posuw na wejściu.
  - Producent zaleca je omijać albo zmniejszyć tam posuw o 50%.
  - Głowica 90° zmniejsza siłę osiową, ale nie zastąpi pewnego mocowania.
  - Tor Y35 leży 5 mm od osi płyty (Y30), w stronę wejścia ostrzy przy obrotach M03 i posuwie w plus X, jak na pierwszym rysunku.
  - Podpis: Planowanie płyty 100 × 60 mm głowicą ⌀80: wtoczenie łukiem G02, przejście poza osią płyty.
  - F300` opuszcza ją na głębokość 1 mm, nadal poza materiałem.
- [ ] Wzory (3): oznaczenia i jednostki jak w źródle, przykład liczbowy przeliczony.
- [ ] Programy (1): parser i walidator przechodzą (sprawdza audyt) — oceń sens technologiczny: kolejność, dojazdy, parametry.
- [ ] Rysunki (3): zgodne z tekstem, oznaczenia jak w treści.
- [ ] Język: zrozumiały dla operatora, bez skrótów bez objaśnienia.
- [ ] **Decyzja:** na końcu artykułu „Oznacz jako sprawdzony” (tryb edycji) albo uwagi do poprawy.

### Frez tarczowy i frez do rowków teowych

[Strona](https://gcat.pl/technologia/narzedzia/frez-tarczowy-i-teowy) · [Edytor](https://gcat.pl/edytor/technologia/narzedzia/frez-tarczowy-i-teowy) · dodano 2026-11-22 · poziom 2

**Źródła (5)**

- Sandvik Coromant: Groove or slot milling — frezowanie rowków frezem tarczowym, frezem z długą krawędzią i frezem trzpieniowym (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-us/knowledge/milling/groove-or-slot-milling)  
  potwierdza: frez tarczowy jest najwydajniejszy przy długich i głębokich rowkach, szczególnie na frezarkach poziomych; na centrach obróbkowych pionowych rowki frezuje się też frezami trzpieniowymi i frezami z długą krawędzią; wybór…
- Sandvik Coromant: How to use CoroMill 331 — frez tarczowy trzystronny i dwustronny: dobór korpusu, montaż zestawu (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-us/tools/milling-tools/cut-off-slot-and-groove-milling-tools/coromill-331/how-to-use-coromill-331)  
  potwierdza: frez trzystronny (full side and face), dwustronny (half side and face) i do czoła tylnego; mocowanie: otwór z rowkiem wpustowym, chwyt walcowy, Weldon; rowkowanie, przecinanie, frezowanie dwóch boków naraz, zestaw frezó…
- DATRON: T-Slot Mill — opis narzędzia w sklepie producenta — [otwórz](https://shop.datron.com/?p=9504)  
  potwierdza: frez teowy nie jest przeznaczony do wcinania — najpierw trzeba wykonać rowek albo kieszeń
- Hoffmann Group (karta: SFS): 185820 80 × 10 — frez tarczowy trzystronny, DIN 885 A (karta produktu) — [otwórz](https://www.sfs.ch/CH/en/dl/p/244872)  
  potwierdza: wymiary frezu tarczowego na rysunku: 80 × 10 mm, otwór ⌀27, 16 ostrzy
- ZPS - FRÉZOVACÍ NÁSTROJE: 310215, ⌀21 — frez do rowków teowych typu N, DIN 851 (karta produktu) — [otwórz](https://www.zps-fn.cz/en/catalogue/detail/t-slot-cutters,-type-n,-code-310215,-diameter-21-mm/)  
  potwierdza: wymiary frezu do rowków teowych na rysunku: 21 × 9 mm, szyjka ⌀10, chwyt ⌀12, sześć ostrzy

**Do sprawdzenia**

- [ ] Wartości liczbowe zgodne ze źródłami (18 miejsc):
  - W górnej części rowek ma 10 mm szerokości.
  - Przy dnie rozszerza się do 20 mm.
  - Jak wprowadzić do niego frez o średnicy 20 mm?
  - Przycisk „Przywróć przykład” ustawia ⌀20 × 6 mm jak T2 w programie.
  - Podpis: Model poglądowy: frez do rowków teowych ⌀25 albo ⌀20 × 6 mm na chwycie walcowym i frez tarczowy ⌀80 × 10 mm na trzpieniu frezarskim.
  - Ostrza uproszczone, numery 1–5 jak w liście wyżej.
  - Tabela: frez walcowy · ⌀10 mm · T1
  - Tabela: obroty · 3000 obr/min · S3000
  - Tabela: posuw · 300 mm/min · F300
  - Tabela: frez teowy · ⌀20 × 6 mm · T2
  - Tabela: obroty · 1500 obr/min · S1500
  - Tabela: posuw · 120 mm/min · F120
  - Program frezuje przelotowy rowek teowy w płycie długiej na 100 mm.
  - T1, frez palcowy ⌀10, wykonuje rowek 10 × 14 mm.
  - T2, frez do rowków teowych ⌀20 o wysokości części roboczej 6 mm, wykonuje podcięcie.
  - Podpis: Rowek teowy: T1 rowek 10 × 14 mm, T2 dolna część rowka o szerokości 20 mm i wysokości 6 mm.
  - F200` opuszcza frez na pełną głębokość 14 mm. `G01 X-10.
  - Y0.` i `G00 Z5.` ustawiają T2 przed płytą, 10 mm od jej krawędzi. `G01 Z-14.
- [ ] Rysunki (2): zgodne z tekstem, oznaczenia jak w treści.
- [ ] Język: zrozumiały dla operatora, bez skrótów bez objaśnienia.
- [ ] **Decyzja:** na końcu artykułu „Oznacz jako sprawdzony” (tryb edycji) albo uwagi do poprawy.

### Frez do fazowania

[Strona](https://gcat.pl/technologia/narzedzia/frez-fazowy) · [Edytor](https://gcat.pl/edytor/technologia/narzedzia/frez-fazowy) · dodano 2026-11-22 · poziom 1

**Źródła (4)**

- Sandvik Coromant: Chamfer milling — frezowanie faz: dobór narzędzia, dane skrawania, programowanie (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-gb/knowledge/milling/chamfer-milling)  
  potwierdza: fazy, rowki V, podcięcia, przygotowanie do spawania i gratowanie krawędzi; wybór narzędzia zależy od fazowania od czoła albo od tyłu, kąta fazy, maksymalnej głębokości fazy i materiału; ap i ae są małe w stosunku do śre…
- Sandvik Coromant: Milling heads for chamfer milling — CoroMill 316: kąty fazy, nawiercanie głowicą dwuostrzową (strona producenta) — [otwórz](https://sandvik.coromant.com/en-gb/tools/milling-tools/solid-carbide-end-mills/coromill-316/milling-heads-for-chamfer-milling)  
  potwierdza: głowice do faz o kątach 15°, 30°, 45°, 49° i 60°; głowica z dwoma ostrzami nadaje się do nawiercania; fazowanie wewnętrzne i zewnętrzne
- Sandvik Coromant: Formulas and definitions for milling — metric (arkusz wzorów z materiałów szkoleniowych) — [otwórz](https://cdn.sandvik.coromant.com/files/sitecollectiondocuments/services/metal-cutting-e-learning/formulas-and-definitions/formulas-and-deinitions-for-milling-metric-enu.pdf)  
  potwierdza: n = vc · 1000 / (π · Dcap), vf = fz · n · zc; Dcap — średnica skrawania na głębokości ap
- Hoffmann Group: 208121 10 — frez do fazowania 90° z czterema ostrzami (karta produktu) — [otwórz](https://hoffmann-group.com.vn/products/10mm-20/)  
  potwierdza: frez do fazowania ⌀10 na rysunkach: kąt 90°, cztery proste ostrza, chwyt ⌀10

**Do sprawdzenia**

- [ ] Wartości liczbowe zgodne ze źródłami (24 miejsca):
  - Na rysunku widzisz fazę 1 × 45°, a na frezie oznaczenie 90°.
  - Przy stożku 90° tworząca leży 45° od osi, więc przy osi prostopadłej do powierzchni powstaje faza 45°.
  - Przykładowo głowice CoroMill 316 mają kąty 15°, 30°, 45°, 49° i 60°.
  - Dla stożka 60° tworząca leży 30° od osi i 60° od płaszczyzny prostopadłej do osi.
  - Przekrój niżej pokazuje oba kąty dla stożka 90°.
  - Dla stożka 90° z czołem na głębokości h pod górną powierzchnią i fazy c × 45° położenie frezu i średnice w kontakcie liczy się tak.
  - Podpis: Przykład przy c = 1 mm i h = 2,5 mm (wartości przyjęte do rachunku)
  - Tabela: dₜ = 0 mm · 1,5 mm · 3 / 4 / 5 mm
  - Tabela: dₜ = 2 mm · 2,5 mm · 5 / 6 / 7 mm
  - Dane programu z sekcji „W G-kodzie” (wartości przyjęte do rachunku, nie zalecenie): frez 90° z ostrym wierzchołkiem (dₜ = 0), faza 1 × 45°, h = 2,5 mm.
  - Podpis: Obroty i posuw liczone ze średnicy De = 4,0 mm
  - Tabela: vc · 100 m/min · —
  - Tabela: fz · 0,025 mm · —
  - Tabela: obroty n · 7958 obr/min · S7958
  - Tabela: posuw minutowy vf · 398 mm/min · F398
  - W przykładzie wyżej frez ⌀10 skrawa w połowie fazy na średnicy 4 mm.
  - Obroty policzone z ⌀10 dałyby prędkość skrawania 2,5 razy niższą od zamierzonej.
  - Przy dₜ = 2 mm oś musi jechać 2,5 mm od ściany, nie 1,5 mm.
  - Program poniżej fazuje górne krawędzie płyty 60 × 40 mm fazą 1 × 45° frezem 90° z ostrym wierzchołkiem, z wartościami z tabeli w „Parametrach startowych”.
  - Tor środka frezu leży 1,5 mm na zewnątrz krawędzi, na głębokości Z−2,5.
  - Podpis: Faza 1 × 45° na obwodzie płyty 60 × 40 mm: tor środka frezu 1,5 mm od krawędzi, Z−2,5.
  - 3. `G00 X-1.5 Y-10.` i `G00 Z5.` ustawiają frez ruchem szybkim przed płytą, na torze 1,5 mm od lewej krawędzi.
  - 4. `G01 Z-2.5 F300` opuszcza wierzchołek na głębokość 2,5 mm, nadal poza materiałem.
  - Ruch nachodzi 5 mm na pierwszy bok, więc ta zakładka jest frezowana drugi raz.
- [ ] Wzory (2): oznaczenia i jednostki jak w źródle, przykład liczbowy przeliczony.
- [ ] Programy (1): parser i walidator przechodzą (sprawdza audyt) — oceń sens technologiczny: kolejność, dojazdy, parametry.
- [ ] Rysunki (2): zgodne z tekstem, oznaczenia jak w treści.
- [ ] Język: zrozumiały dla operatora, bez skrótów bez objaśnienia.
- [ ] **Decyzja:** na końcu artykułu „Oznacz jako sprawdzony” (tryb edycji) albo uwagi do poprawy.

### Wiertło kręte

[Strona](https://gcat.pl/technologia/narzedzia/wiertlo-krete) · [Edytor](https://gcat.pl/edytor/technologia/narzedzia/wiertlo-krete) · dodano 2026-11-28 · poziom 1

**Źródła (4)**

- Mitsubishi Materials: Advanced Drilling — kurs: budowa wiertła, kąt wierzchołkowy, chłodzenie, dobór wiertła — [otwórz](https://www.mmc-carbide.com/permanent/courses/68/parts%2c-properties---functions.html)  
  potwierdza: kąt linii śrubowej zwykle ok. 30°; grubość rdzenia 10–20% średnicy dla HSS i 20–30% dla węglika; pocienienie rdzenia skraca ścin i zmniejsza siłę osiową; szerokość łysinki ok. 6–10% średnicy; kąt przyłożenia zwykle 7–15…
- Sandvik Coromant: Drilling formulas and definitions — obroty, posuw na obrót i posuw minutowy przy wierceniu (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-us/knowledge/machining-formulas-definitions/drilling-formulas-definitions)  
  potwierdza: n = vc · 1000 / (π · Dc), vf = fn · n
- FANUC: Operator's Manual (For Machining Center System) (01) — [otwórz](https://cncedu.hu/wp-content/uploads/2020/10/Fanuc-0i-Mate-MDUsers-Manual.pdf)  
  potwierdza: G81: posuw do Z i powrót; G82: postój P na dnie przy obracającym się wrzecionie; G83: krok Q od płaszczyzny R z powrotem do R po każdym wejściu
- Farnell (tabela producenta): HSS jobber drills DIN 338 — średnica, długość całkowita i długość rowków (karta danych, PDF) — [otwórz](https://www.farnell.com/datasheets/15902.pdf)  
  potwierdza: wymiary wiertła ⌀10 na rysunku: długość 133 mm, rowki 87 mm

**Do sprawdzenia**

- [ ] Wartości liczbowe zgodne ze źródłami (21 miejsc):
  - Masz wywiercić otwór pod gwint M10 × 1,5 w płycie grubości 20 mm.
  - Kąt pochylenia linii śrubowej wynosi zwykle około 30°.
  - Podpis: Model poglądowy: część robocza 4 · D, kąt linii śrubowej 30°, przekrój rowka uproszczony.
  - Wiertła HSS mają często kąt 118°, a kąt wiertła z węglika podaje katalog.
  - Podpis: Kąt 140°; Kąt 118°
  - Przy wierzchołku na Z−23 pełna średnica wiertła 140° kończy się na Z−21,45, czyli 1,45 mm pod płytą.
  - Tabela: wiertło · ⌀8,5 mm, 140° · T2
  - Tabela: vc · 80 m/min · —
  - Tabela: posuw f · 0,15 mm/obr · —
  - Tabela: obroty n · 2996 obr/min · S2996
  - Tabela: posuw minutowy vf · 449 mm/min · F449
  - Płyta ma 20 mm, a wiertło 8,5 mm, czyli głębokość to ok. 2,35 średnicy.
  - Podpis: Wspólny przykład otworu pod M10: nawiercanie G81 i wiercenie G83 z krokiem 4 mm.
  - 1. `T1 M06` wymienia narzędzie na nawiertak 142°. `G43 H1` włącza korekcję długości.
  - F200` nawierca wgłębienie na 1 mm i wraca do R2.
  - Wejścia kończą się na Z−2, −6, −10, −14, −18, −22 i −23, więc ostatnie ma tylko 1 mm.
  - Mitsubishi Materials podaje w swoim przewodniku: grubość rdzenia zwykle 10–20% średnicy dla HSS i 20–30% dla węglika, szerokość łysinki ok. 6–10% średnicy, kąt przyłożenia zwykle 7–15°.
  - Dla opisanych tam warunków wiertło HSS pracuje zwykle do ok. 30 m/min.
  - Wiertło z węglika jest 3–5 razy wydajniejsze przy chłodzeniu zewnętrznym i 5–10 razy przy wewnętrznym.
  - Kanały wewnętrzne są skuteczne zwłaszcza od głębokości 5 × D, przy ciśnieniu powyżej 1 MPa.
  - Według tego samego źródła przeszlifowanie wiertła HSS na 140° daje wklęsłą krawędź i lepsze łamanie wióra, a na 90° krawędź wypukłą i mniejszy zadzior.
- [ ] Wzory (3): oznaczenia i jednostki jak w źródle, przykład liczbowy przeliczony.
- [ ] Programy (1): parser i walidator przechodzą (sprawdza audyt) — oceń sens technologiczny: kolejność, dojazdy, parametry.
- [ ] Rysunki (4): zgodne z tekstem, oznaczenia jak w treści.
- [ ] Język: zrozumiały dla operatora, bez skrótów bez objaśnienia.
- [ ] **Decyzja:** na końcu artykułu „Oznacz jako sprawdzony” (tryb edycji) albo uwagi do poprawy.

### Wiertło z płytkami

[Strona](https://gcat.pl/technologia/narzedzia/wiertlo-z-plytkami) · [Edytor](https://gcat.pl/edytor/technologia/narzedzia/wiertlo-z-plytkami) · dodano 2026-11-28 · poziom 2

**Źródła (4)**

- Sandvik Coromant: Drilling formulas and definitions — obroty, posuw na obrót i posuw minutowy przy wierceniu (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-us/knowledge/machining-formulas-definitions/drilling-formulas-definitions)  
  potwierdza: wiertło z płytką środkową i obwodową: prędkość skrawania spada od 100% na obwodzie do zera w osi; n = vc · 1000 / (π · Dc), vf = fn · n
- ISCAR: Drilling Handbook — wiertła z płytkami wymiennymi — [otwórz](https://www.iscar.com/Catalogs/Publication/english_1/Drilling_Handbook/Drilling_Handbook_flipview/files/basic-html/page102.html)  
  potwierdza: wiertła z płytkami głównie do otworów o średniej i dużej średnicy i niewielkiej głębokości, zwykle do 4D; duży posuw na ostrze niepraktyczny z powodu niewystarczającej sztywności wiertła; na centrum obróbkowym przesunię…
- Sandvik Coromant: Radial adjusted drilling — zmiana średnicy wiertła z płytkami przez przesunięcie (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-us/knowledge/drilling/radial-adjusted-drilling)  
  potwierdza: przesunięcie promieniowe możliwe tylko wiertłem z płytkami; dokładna średnica otworu przez nastawę albo otwór większy niż wiertło; największe przesunięcie zależy od zakładki płytki środkowej i obwodowej; przesunięcie zm…
- Sumitomo Electric Hardmetal: SCI General Catalog 2021–2022 — Indexable Insert Drills WDX Type, Lathe Machining Guidelines (2021–2022) — [otwórz](https://online.flippingbook.com/view/895750/944)  
  potwierdza: płytka obwodowa równolegle do osi X maszyny; zmiana średnicy przesunięciem w X w kierunku dodatnim (powiększa otwór), w ujemnym niezalecana — oprawka może trafić w ściankę; środek płytki środkowej 0,15–0,2 mm poniżej os…

**Do sprawdzenia**

- [ ] Wartości liczbowe zgodne ze źródłami (13 miejsc):
  - Długość roboczą podaje się jako wielokrotność średnicy, na przykład 2 × D, 3 × D albo 4 × D.
  - Środek płytki środkowej leży konstrukcyjnie 0,15–0,2 mm poniżej osi wrzeciona.
  - Tabela: wiertło · ⌀20 mm · T0505
  - Tabela: obroty n · 2387 obr/min · G97 S2387
  - Tabela: vc · ok. 150 m/min na ⌀20, ok. 153 m/min na ⌀20,4 · —
  - Tabela: posuw f · 0,08 mm/obr · G99, F0.08
  - Tabela: przesunięcie e · 0,2 mm · X0.4
  - Przy S2387 posuw minutowy wynosi 2387 · 0,08 ≈ 191 mm/min, a droga od Z2 do Z−40 trwa ok. 13 s bez przyspieszeń.
  - Podpis: Wiercenie na tokarce: oś wiertła ⌀20 przesunięta o 0,2 mm w stronę płytki obwodowej (X0.4), teoretyczna ⌀20,4.
  - 3. `G00 X0.4 Z2.` ustawia wiertło 2 mm przed czołem, z osią przesuniętą o 0,2 mm.
  - F0.08` wierci do Z−40 z posuwem 0,08 mm/obr.
  - Głębokość skrawania nie przekracza wtedy mniejszej z wartości: 1/5 średnicy wiertła i 5 mm.
  - Dla ⌀20 daje to 4 mm.
- [ ] Wzory (2): oznaczenia i jednostki jak w źródle, przykład liczbowy przeliczony.
- [ ] Programy (1): parser i walidator przechodzą (sprawdza audyt) — oceń sens technologiczny: kolejność, dojazdy, parametry.
- [ ] Rysunki (3): zgodne z tekstem, oznaczenia jak w treści.
- [ ] Język: zrozumiały dla operatora, bez skrótów bez objaśnienia.
- [ ] **Decyzja:** na końcu artykułu „Oznacz jako sprawdzony” (tryb edycji) albo uwagi do poprawy.

### Nawiertak

[Strona](https://gcat.pl/technologia/narzedzia/nawiertak) · [Edytor](https://gcat.pl/edytor/technologia/narzedzia/nawiertak) · dodano 2026-11-28 · poziom 1

**Źródła (8)**

- Titan USA, Harvey Performance Company: Spot Drills — Carbide: kąty 90°, 120°, 142°; kąt nawiertaka równy kątowi wiertła albo większy (strona producenta) — [otwórz](https://www.titancuttingtools.com/products/spot-drills)  
  potwierdza: nawiertaki NC o kątach 90°, 120° i 142°; poprawiają dokładność wiercenia i fazują krawędź otworu; zalecany kąt nawiertaka równy kątowi wiertła albo większy
- Harvey Performance Company: In The Loupe: Choosing the Right Spot Drill — dobór kąta nawiertaka do kąta wiertła — [otwórz](https://www.harveyperformance.com)  
  potwierdza: dobór kąta nawiertaka do kąta wiertła, które wierci po nim; większy kąt nawiertaka daje start wiertła w osi
- FANUC: Operator's Manual (For Machining Center System) (01) — [otwórz](https://cncedu.hu/wp-content/uploads/2020/10/Fanuc-0i-Mate-MDUsers-Manual.pdf)  
  potwierdza: G81 bez postoju; G82 z postojem P na dnie przy obracającym się wrzecionie
- DIN: DIN 333 — Zentrierbohrer 60°; Form R, A und B (nawiertaki do nakiełków 60°, formy R, A i B) (1986-04) — [otwórz](https://www.din.de/en/wdc-beuth:din21:1284124)  
  potwierdza: nawiertaki do nakiełków 60°, formy R, A i B
- RECA: HSS centre drill bit DIN 333 — forma A, kąt 60°, bez stożka ochronnego (karta produktu) — [otwórz](https://shop.recanorm.de/Complete-catalogue/HSS-centre-drill-bit-DIN-333/1601CL02_03030601.cyid/1601.cgid/en/US/EUR)  
  potwierdza: nawiertak DIN 333 forma A — kąt 60°, bez stożka ochronnego, do nakiełków w przedmiotach obracanych
- Mitsubishi Materials: Advanced Drilling — kurs: budowa wiertła, kąt wierzchołkowy, chłodzenie, dobór wiertła — [otwórz](https://www.mmc-carbide.com/permanent/courses/68/parts%2c-properties---functions.html)  
  potwierdza: wiertła HSS zwykle 118°; otwór już wywiercony prowadzi wiertło
- Hoffmann Group: Nawiertak NC 90°, ⌀10 (karta produktu) — [otwórz](https://hoffmann-group.com.vn/products/h6-10mm/)  
  potwierdza: nawiertak NC ⌀10 na rysunkach: kąt 90°, dwa ostrza
- Hoffmann Group: 111000 4 — nawiertak do nakiełków DIN 333 forma A, ⌀4 (karta produktu) — [otwórz](https://hoffmann-group.com/GB/en/houk/p/111000-4)  
  potwierdza: wymiary nawiertaka do nakiełków na rysunku: A 4 × 10, długość 56 mm, stożek 60°

**Do sprawdzenia**

- [ ] Wartości liczbowe zgodne ze źródłami (14 miejsc):
  - Nawiertak NC to krótkie, sztywne narzędzie z dwoma ostrzami i stożkowym wierzchołkiem, np. 90°, 120° albo 142°.
  - W pokazanej formie A kieł opiera się na powierzchni stożkowej 60°.
  - (2) Stożek 60°: wykonuje stożkową część nakiełka.
  - Dla 118° typowym wyborem jest 120°, a dla 140° można użyć 142°.
  - Podpis: Nawiertak 142°, głębokość 1 mm
  - Fazę wykonuje się osobno, po wierceniu, nawiertakiem 90° albo frezem do fazowania.
  - Nawiertak 90° przed wiertłem 140° łamałby regułę doboru kąta.
  - Podpis: Faza 0,5 × 45° na otworze ⌀8,5: średnica na powierzchni; głębokość wierzchołka
  - Szerokość promieniowa fazy wynosi 0,5 mm, a wierzchołek teoretyczny schodzi 4,75 mm, w otwór.
  - Przy S2000 i F200 posuw wynosi 200 / 2000 = 0,1 mm/obr.
  - Prędkość na obwodzie ⌀10 to ok. 62,8 m/min, a na osiągniętej średnicy ⌀5,81 ok. 36,5 m/min.
  - Nakiełek zamiast nawiercenia: nawiertak do nakiełków ma część prowadzącą i stożek 60°, więc nie zastępuje nawiertaka NC.
  - Podpis: Wspólny przykład otworu pod M10: nawiercanie nawiertakiem 142° w X30 Y20 cyklem G81.
  - 1. `T1 M06` wymienia narzędzie na nawiertak 142°. `G00 G43 H1 Z50.` włącza korekcję długości z rejestru H1.
- [ ] Wzory (3): oznaczenia i jednostki jak w źródle, przykład liczbowy przeliczony.
- [ ] Programy (1): parser i walidator przechodzą (sprawdza audyt) — oceń sens technologiczny: kolejność, dojazdy, parametry.
- [ ] Rysunki (3): zgodne z tekstem, oznaczenia jak w treści.
- [ ] Język: zrozumiały dla operatora, bez skrótów bez objaśnienia.
- [ ] **Decyzja:** na końcu artykułu „Oznacz jako sprawdzony” (tryb edycji) albo uwagi do poprawy.

### Gwintownik

[Strona](https://gcat.pl/technologia/narzedzia/gwintownik) · [Edytor](https://gcat.pl/edytor/technologia/narzedzia/gwintownik) · dodano 2026-11-28 · poziom 2

**Źródła (7)**

- Sandvik Coromant: How to choose the right type of tap — rowki proste, ostrze śrubowe, rowki śrubowe, gwintownik wygniatający (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-gb/knowledge/threading/tapping/how-to-choose-tap-type)  
  potwierdza: cztery rodzaje: z rowkami prostymi, z ostrzem śrubowym, z rowkami śrubowymi i wygniatający; wybór zależy od otworu (przelotowy, nieprzelotowy) i materiału; gwintownik wygniatający nie daje wióra; rodzaj otworu decyduje…
- Seco Tools: Elevate Thread Quality and Cost Effectiveness with Seco's Experts — rowki, formy nakroju, oprawki (artykuł producenta) — [otwórz](https://www.secotools.com/article/124478)  
  potwierdza: rowki proste — materiały o krótkim wiórze, wiór częściowo w rowkach, otwory przelotowe, długość gwintu do 1,5 × średnicy gwintownika; ostrze śrubowe — otwory przelotowe, wiór pchany do przodu, nakrój B, do 3 × D; rowki…
- ISCAR: Threading Catalog, User Guide — Tap nomenclature and standards: chamfer lead forms according to DIN 2197 — [otwórz](https://iscar.com/Catalogs/publication-2023/english-1/THREADING-CATALOG-62-ver-3-3431159/flipview-THREADING-CATALOG-62-ver-3-3431159/files/basic-html/page380.html)  
  potwierdza: formy nakroju według DIN 2197
- Sandvik Coromant: How to use CoroTap 100 — średnica otworu pod gwintownik skrawający, formy nakroju (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-us/tools/drilling-tools/solid-carbide-threading-tools/corotap-100/how-to-use-corotap-100)  
  potwierdza: średnica otworu pod gwintownik skrawający ≈ średnica nominalna minus skok; gwintownik wygniatający wymaga większego otworu
- Haas Automation: G84 Tapping Canned Cycle (04/2016)  
  potwierdza: F = skok × obroty przy G94 i F = skok przy G95 w cyklu G84
- Butler Bros (dystrybutor Seco Tools): T32-PN08B93-8-32-21R Spiral Point Tap — [otwórz](https://shop.butlerbros.com/catalogue/product/2739479)  
  potwierdza: gwintownik z ostrzem śrubowym serii T32 do otworów przelotowych, nakrój 3,5P–5P, grupa długości 3 × D (przykład jednej serii)
- Abrams Industries: Gwintownik maszynowy DIN 371, forma B, M3–M10 (tabela wymiarów) — [otwórz](https://eu.abrams-industries.com/tools/m-din-371-form-b/)  
  potwierdza: wymiary gwintownika M10 na rysunku: część robocza 24 mm, chwyt ⌀10, kwadrat 8 mm

**Do sprawdzenia**

- [ ] Wartości liczbowe zgodne ze źródłami (9 miejsc):
  - W pokazanym gwincie jednochodowym M10 × 1,5 na jeden obrót narzędzie przesuwa się o 1,5 mm.
  - W tym przykładzie pierwszy pełny ząb znajduje się 7,5 mm za końcem gwintownika.
  - Na przykład Seco Tools podaje dla gwintowników z rowkami prostymi długość do 1,5 średnicy, a seria T32 z ostrzem śrubowym ma grupę długości 3 × D.
  - B, 3,5–5 zwojów: cienki wiór, mały nacisk na nakroju.
  - C, 2–3,5 zwoju: forma typowa dla otworów nieprzelotowych i gwintowników z rowkami śrubowymi.
  - E, 1,5–2 zwoju: do otworów, w których pod gwintem jest mało miejsca.
  - Przy S400 prędkość na ⌀10 wynosi ok. 12,6 m/min.
  - Droga od R5 do Z−27,5 ma 32,5 mm, czyli 3,25 s w dół przy stałym posuwie.
  - Podpis: Wspólny przykład otworu pod M10: nawiercanie, wiercenie G83 i gwintowanie G84 z posuwem 600 mm/min przy 400 obr/min.
- [ ] Wzory (6): oznaczenia i jednostki jak w źródle, przykład liczbowy przeliczony.
- [ ] Programy (1): parser i walidator przechodzą (sprawdza audyt) — oceń sens technologiczny: kolejność, dojazdy, parametry.
- [ ] Rysunki (3): zgodne z tekstem, oznaczenia jak w treści.
- [ ] Język: zrozumiały dla operatora, bez skrótów bez objaśnienia.
- [ ] **Decyzja:** na końcu artykułu „Oznacz jako sprawdzony” (tryb edycji) albo uwagi do poprawy.

### Frez do gwintów

[Strona](https://gcat.pl/technologia/narzedzia/frez-do-gwintow) · [Edytor](https://gcat.pl/edytor/technologia/narzedzia/frez-do-gwintow) · dodano 2026-11-28 · poziom 3

**Źródła (8)**

- ISCAR: Threading Handbook — Thread Milling: zalety i zasada frezowania gwintów — [otwórz](https://iscar.com/Catalogs/flipview/reference-user-guides/Threading_Handbook/files/basic-html/page154.html)  
  potwierdza: jedno narzędzie do gwintów zewnętrznych i wewnętrznych, prawych i lewych, w otworach przelotowych i nieprzelotowych; różne średnice gwintu bez wymiany narzędzia; frez równoległy do osi gwintu, na jeden obieg przesuwa si…
- Sandvik Coromant: Thread milling application tips — kierunek obiegu, wejście i wyjście, osie X, Y, Z (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-us/knowledge/threading/thread-milling/application-tips)  
  potwierdza: średnica freza najwyżej 70% średnicy gwintu dla ograniczenia odchyłki zarysu (przykład M30 × 3: ⌀21,7 — 0,07 mm, ⌀11,7 — 0,01 mm); tor daje gwint prawy albo lewy, frezowany współbieżnie albo przeciwbieżnie; wejście i wy…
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
- ISCAR: Threading Handbook, Machining Diameter — [otwórz](https://iscar.com/Catalogs/flipview/reference-user-guides/Threading_Handbook/files/basic-html/page221.html)  
  potwierdza: przy gwincie wewnętrznym zalecana średnica freza zwykle do 70% średnicy zewnętrznej gwintu

**Do sprawdzenia**

- [ ] Wartości liczbowe zgodne ze źródłami (18 miejsc):
  - W czasie jednego pełnego obiegu przesuwa się wzdłuż Z o 2 mm dla gwintu jednokrotnego M16 × 2.
  - Luz promieniowy przy osi wynosi 1 mm.
  - Zwoje pierścieniowe, część robocza 2 × D.
  - Sandvik Coromant zaleca przy gwincie wewnętrznym frez nie większy niż 70% średnicy gwintu, żeby ograniczyć odchyłkę zarysu.
  - Przykład: ⌀12 przy M16 to 75%, a granica według tej wskazówki wynosi 11,2 mm.
  - Tabela: frez D · ⌀12 mm, 4 ostrza · T2
  - Tabela: vc · 100 m/min · —
  - Tabela: fz · 0,05 mm · —
  - Tabela: obroty n · 2653 obr/min · S2653
  - Tabela: posuw na obwodzie · 531 mm/min · —
  - Tabela: posuw osi freza · 133 mm/min · F133
  - Przy trzech ostrzach ten sam rachunek daje ok. 100 mm/min.
  - Otwór pod gwint przyjęto jak pod gwintownik skrawający: 16 − 2 = 14 mm.
  - Środek otworu leży w X30 Y30, więc oś freza obiega okrąg o promieniu 2 mm.
  - Wiertło ⌀14 ma kąt 140°, więc pełna średnica sięga ok. 17,45 mm pod powierzchnię.
  - Przy S1500 to 0,1 mm/obr i ok. 66 m/min, wartości przyjęte do przykładu.
  - Z-12.75` wykonuje pełny obieg wokół osi otworu i podnosi frez o skok 2 mm.
  - Przy R1 długość półokręgu to π, czyli 1/4 obwodu toru R2, więc na półokręgu frez podnosi się o 0,5 mm.
- [ ] Wzory (3): oznaczenia i jednostki jak w źródle, przykład liczbowy przeliczony.
- [ ] Programy (2): parser i walidator przechodzą (sprawdza audyt) — oceń sens technologiczny: kolejność, dojazdy, parametry.
- [ ] Rysunki (2): zgodne z tekstem, oznaczenia jak w treści.
- [ ] Język: zrozumiały dla operatora, bez skrótów bez objaśnienia.
- [ ] **Decyzja:** na końcu artykułu „Oznacz jako sprawdzony” (tryb edycji) albo uwagi do poprawy.

### Rozwiertak

[Strona](https://gcat.pl/technologia/narzedzia/rozwiertak) · [Edytor](https://gcat.pl/edytor/technologia/narzedzia/rozwiertak) · dodano 2026-11-28 · poziom 2

**Źródła (13)**

- ISO (w Polsce: PN-EN ISO 286-1:2011): Geometrical product specifications (GPS) — ISO code system for tolerances on linear sizes — Part 1: Basis of tolerances, deviations and fits — [otwórz](https://www.iso.org/standard/45975.html)  
  potwierdza: litera oznacza położenie przedziału tolerancji, liczba jego szerokość; dla H odchyłka podstawowa wynosi 0; wymiar 10 należy do przedziału powyżej 6 do 10 mm
- Zbigniew Humienny: Podstawy nowoczesnej metrologii warsztatowej (materiały studiów podyplomowych) (Politechnika Warszawska, 2010) — [otwórz](https://zasobyip2.ore.edu.pl/pl/publications/download/13557)  
  potwierdza: sam wymiar, np. ⌀10 H7, nie ogranicza kształtu otworu
- Bossard: Tolerancje podstawowe i pola tolerancji wymiarów wewnętrznych wg ISO 286 (karta techniczna F-082) — [otwórz](https://www.bossard.com/-/media/bossard-group/website/documents/technical-resources/en/f-082-en.pdf)  
  potwierdza: H7 powyżej 6 do 10 mm: 0 / +0,015 mm
- Taylor & Jones: Reamers — Nomenclature and Definitions; Reaming Tips (materiał producenta) — [otwórz](https://web.mae.ufl.edu/designlab/Lab%20Resources/ReamingTips.pdf)  
  potwierdza: nakrój 45° to część skrawająca rozwiertaka maszynowego, łysinki tylko prowadzą i centrują; standardowy rozwiertak ma lewy skręt rowków przy prawym kierunku skrawania i odsuwa wiór od krawędzi; za mały naddatek powoduje…
- Hartner: Reibahlen / Reamers 2025 — rozwiertaki H7, zalecany naddatek na rozwiercanie (katalog producenta) (2025 (z dopiskiem „Edition 2026”)) — [otwórz](https://www.hartner.de/wp-content/uploads/2025/12/HAR_Reibahlen_2025_EN_Web.pdf)  
  potwierdza: naddatek na średnicy, wiersz dla wszystkich materiałów: do ⌀6 0,1–0,2, do ⌀10 0,2, do ⌀16 0,2–0,3, do ⌀25 0,3, do ⌀40 0,3–0,4 mm; stal hartowana do 48 HRC: 0,2 mm do ⌀25; rozwiertaki do otworów nieprzelotowych z rowkami…
- Kennametal: Machining Guide: Reaming Tool Basics (Tech Tip 80) — [otwórz](https://www.kennametal.com/ca/en/resources/technical-tips/holemaking/tech-tip-80.html)  
  potwierdza: rozwiertak idzie za otworem: bicie i znoszenie z wiercenia zostają po rozwiercaniu
- Hurco: Bore and Ream Operations (pomoc programowania warsztatowego frezarek Hurco) — [otwórz](https://support.hurco.com/wp-content/uploads/hurco_mill/Conversational_Programming/Bore_and_Ream_Operations.htm)  
  potwierdza: rozwiertak idzie za kierunkiem istniejącego otworu i nie prostuje go
- Sandvik Coromant: How to ream a hole — naddatek, otwór wstępny, wejście na skos (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-gb/knowledge/reaming/how-to-ream-a-hole)  
  potwierdza: naddatek zależy od materiału i powierzchni otworu wstępnego; przesunięcie osi otworu względem rozwiertaka i bicie jak najmniejsze, bo inaczej pojawiają się drgania
- FANUC: Operator's Manual (For Machining Center System) (01) — [otwórz](https://cncedu.hu/wp-content/uploads/2020/10/Fanuc-0i-Mate-MDUsers-Manual.pdf)  
  potwierdza: G85 — posuw do Z i powrót do R posuwem; G86 — zatrzymanie wrzeciona na dnie i wyjazd szybki; G98 i G99 — poziom powrotu
- Mitutoyo (Sumipol): Bore Gages — Technical Data — [otwórz](https://www.sumipol.com/en/?p=22297)  
  potwierdza: średnicówkę ustawia się przed pomiarem na pierścieniu nastawczym
- Hoffmann Group: Sprawdziany tłoczkowe graniczne H7 (karta danych, nr kat. 484000) — [otwórz](https://cdn.hoffmann-group.com/dsh/pl-PL/dsh_pl-pl_55026.pdf)  
  potwierdza: sprawdzian tłoczkowy graniczny H7 ma stronę przechodnią i nieprzechodnią; strona przechodnia z naddatkiem na ścieranie
- ISO: Inspection by measurement of workpieces and measuring equipment — Part 1: Decision rules for verifying conformity or nonconformity with specifications (3, 2017) — [otwórz](https://www.iso.org/standard/70137.html)  
  potwierdza: domyślna reguła decyzyjna przy wykazywaniu zgodności z wymaganiem
- CERATIZIT: 40 110 — rozwiertak maszynowy HSS-E, DIN 212, ⌀10 (karta produktu) — [otwórz](https://cuttingtools.ceratizit.com/us/en/products/40110100.html)  
  potwierdza: wymiary rozwiertaka ⌀10 na rysunku: długość 133 mm, część robocza 38 mm, sześć ostrzy

**Do sprawdzenia**

- [ ] Wartości liczbowe zgodne ze źródłami (31 miejsc):
  - W tym ćwiczeniu chcesz uzyskać ⌀10 H7, czyli średnicę od 10,000 do 10,015 mm.
  - Wymiar 10 mm należy do przedziału powyżej 6 do 10 mm włącznie.
  - Tolerancja wynosi tam 15 µm, a nie ±15 µm.
  - (3) Nakrój: stożkowe ścięcie na czole, w tym modelu pod kątem 45°.
  - Podpis: Model poglądowy: ostrza proste, nakrój 45°, część robocza 3 · D.
  - Numery 1–3 jak w liście wyżej, numer 4 opisuje przekrój.
  - Tabela: do 6 mm włącznie · 0,1–0,2 mm
  - Tabela: ponad 6 do 10 mm · 0,2 mm
  - Tabela: ponad 10 do 16 mm · 0,2–0,3 mm
  - Tabela: ponad 16 do 25 mm · 0,3 mm
  - Tabela: ponad 25 do 40 mm · 0,3–0,4 mm
  - Dla stali hartowanej do 48 HRC ta sama tabela podaje miejscami mniej, np. 0,2 zamiast 0,3 mm w zakresie ponad 16 do 25 mm.
  - Przy ⌀10 oba wiersze podają 0,2 mm.
  - Jeśli zmierzysz otwór wstępny ⌀9,86, zostaje 0,14 mm na średnicy i 0,07 mm na stronę.
  - Przy odsunięciu 0,10 mm dla ⌀9,8 warstwa po jednej stronie znika.
  - W programie wiertło pracuje przy 1000 obr/min i 0,1 mm/obr, a rozwiertak przy 500 obr/min i 0,2 mm/obr.
  - Prędkość skrawania nie spadła jednak dokładnie o połowę, bo średnica wzrosła z 9,8 do 10 mm:
  - Dla dokładnie połowy prędkości wiercenia byłoby n = 1000 · 9,8 / (2 · 10) = 490 obr/min i F98.
  - Wiertło ⌀9,8 ma kąt wierzchołkowy 140°.
  - G81 do Z−23 daje 3 mm wyjścia wierzchołka.
  - Przy 140° stożek ma 1,78 mm, więc pełna średnica kończy się na Z−21,22, czyli 1,22 mm pod płytą.
  - Przy 118° wyszłaby tylko 0,06 mm pod płytę.
  - G85 do Z−22 daje 2 mm wyjścia czoła.
  - Sam kąt 45° nie określa długości nakroju.
  - Podpis: Otwór ⌀10 H7: wiercenie ⌀9,8 cyklem G81, rozwiercanie cyklem G85 przy 500 obr/min i 100 mm/min.
  - Ruch na posuwie ma 25 mm, czyli 15 s.
  - Dwa odcinki po 24 mm na posuwie trwają razem 28,8 s.
  - Odczyty 10,006 i 10,012 mm leżą w granicach liczbowych, a 10,018 przekracza górną o 3 µm.
  - Domyślną regułę podaje ISO 14253-1.
  - Ten sam materiał podaje dla stali automatowej naddatki: do 6 mm 0,2 mm, 6–12 mm 0,2–0,3 mm, 12–25 mm 0,3–0,5 mm.
  - Rozwiertak ręczny ma za nakrojem 45° dodatkowy długi stożek, który pomaga go wyśrodkować.
- [ ] Wzory (4): oznaczenia i jednostki jak w źródle, przykład liczbowy przeliczony.
- [ ] Programy (1): parser i walidator przechodzą (sprawdza audyt) — oceń sens technologiczny: kolejność, dojazdy, parametry.
- [ ] Rysunki (5): zgodne z tekstem, oznaczenia jak w treści.
- [ ] Język: zrozumiały dla operatora, bez skrótów bez objaśnienia.
- [ ] **Decyzja:** na końcu artykułu „Oznacz jako sprawdzony” (tryb edycji) albo uwagi do poprawy.

### Wytaczadło

[Strona](https://gcat.pl/technologia/narzedzia/wytaczadlo) · [Edytor](https://gcat.pl/edytor/technologia/narzedzia/wytaczadlo) · dodano 2026-11-28 · poziom 3

**Źródła (12)**

- NPTEL, Indian Institutes of Technology: Design for Manufacturing, moduł 3, wykład 3 — wiercenie, rozwiercanie, wytaczanie — [otwórz](https://archive.nptel.ac.in/content/storage2/courses/107103012/module3/lec3.pdf)  
  potwierdza: wytaczanie powiększa istniejący otwór; otwory wytaczane zaleca się, gdy wymagana jest dokładność średnicy, położenia, prostoliniowości albo kierunku
- Hurco: Bore and Ream Operations (pomoc programowania warsztatowego frezarek Hurco) — [otwórz](https://support.hurco.com/wp-content/uploads/hurco_mill/Conversational_Programming/Bore_and_Ream_Operations.htm)  
  potwierdza: rozwiertak idzie za kierunkiem istniejącego otworu i nie prostuje go; głowica wytaczarska z pokrętłem nastawy ostrza
- Sandvik Coromant: Rough boring — wytaczanie wieloostrzowe, stopniowe i jednoostrzowe (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-gb/knowledge/boring/rough-boring)  
  potwierdza: wytaczanie wieloostrzowe (dwa albo trzy ostrza) — największa wydajność; wytaczanie stopniowe i jednoostrzowe: fn = fz; zastosowania zgrubne o wymaganiach IT9 lub mniej dokładnych; sprawdzić moc i moment maszyny; nie łąc…
- Sandvik Coromant: Finish boring — małe głębokości skrawania, nastawa średnicy, kąt przystawienia (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-gb/knowledge/boring/finish-boring)  
  potwierdza: wytaczanie dokładne wykańcza istniejący otwór; dla głowic Sandvik głębokości skrawania zwykle poniżej 0,5 mm, kąt przystawienia 92°; siła promieniowa odpycha ostrze i zmniejsza głębokość skrawania
- Sandvik Coromant: Setting scale for CoroBore 825 and Fine boring head 391.37A / 391.37B (Fine boring — how to apply) — [otwórz](https://cdn2.sandvik.coromant.com/files/a53b485b-be0f-019d-8100-3f0d1619b9fa/299ea0ea-017f-4e91-b921-46947da5f3b8/setting_scale_for_corobore825.pdf)  
  potwierdza: pełny obrót skali przesuwa płytkę o 0,25 mm promieniowo, średnica zmienia się o 0,5 mm; 50 działek po 0,010 mm na średnicy; noniusz 0,002 mm
- Sandvik Coromant: Drilling formulas and definitions — obroty, posuw na obrót i posuw minutowy przy wierceniu (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-us/knowledge/machining-formulas-definitions/drilling-formulas-definitions)  
  potwierdza: n = vc · 1000 / (π · Dc), vf = fn · n
- FANUC: Operator's Manual (For Machining Center System) (01) — [otwórz](https://cncedu.hu/wp-content/uploads/2020/10/Fanuc-0i-Mate-MDUsers-Manual.pdf)  
  potwierdza: G76 — orientacja wrzeciona na dnie, odsunięcie o Q, kierunek z parametru 5148, Q modalne i wspólne z G73 i G83; G85 — powrót posuwem; G86 — zatrzymanie wrzeciona i wyjazd szybki; G98 — powrót do poziomu początkowego
- EMCO Maier: EMCO WinNC GE Series Fanuc 21MB — Software description (C2003-7) — [otwórz](https://studylib.net/doc/26054340/fanuc21mb-en-c)  
  potwierdza: G76 — zatrzymanie w orientacji, odsunięcie o Q, wyjazd na poziom G98 albo G99 i powrót o Q na oś otworu
- Haas Automation: G76 Fine Boring Canned Cycle (Group 09) — [otwórz](https://www.haascnc.com/service/codes-settings.type=gcode.machine=mill.value=G76.html)  
  potwierdza: Q — odsunięcie, zawsze przyrostowe; I albo J zamiast Q; P — postój na dnie
- Industrial Press: Machinery's Handbook, 31st Edition — CNC programming, Fig. 23 G76 Fixed Cycle (31)  
  potwierdza: przy ustawianiu wytaczadła do G76 wierzchołek ostrza kieruje się przeciwnie do odsunięcia, w trybie orientacji wrzeciona; po powrocie na poziom wycofania wrzeciono rusza
- Sandvik Coromant: C3-R825A-AAB106A — głowica do wytaczania dokładnego (karta produktu) — [otwórz](https://www.sandvik.coromant.com/en-us/product-details?c=c3-r825a-aab106a)  
  potwierdza: proporcje głowicy do wytaczania dokładnego na rysunku: zakres 28–36 mm, korpus ⌀25
- Sandvik Coromant: CoroBore 825 — tabela głowic do wytaczania dokładnego (katalog, PDF) — [otwórz](https://cdn.grovesindustrial.com/pdf/sds/Sandvik_5781746_Catalog.pdf)  
  potwierdza: kąt przystawienia 92° i płytka trójkątna na rysunku głowicy dokładnej

**Do sprawdzenia**

- [ ] Wartości liczbowe zgodne ze źródłami (21 miejsc):
  - Dla dwóch idealnych równoległych walców ⌀29,6 i ⌀30 naddatek promieniowy przy wspólnej osi wynosi (30 − 29,6) / 2 = 0,20 mm.
  - Przy przesunięciu osi o 0,15 mm warstwa ma od 0,05 do 0,35 mm.
  - Przy 0,25 mm po jednej stronie brakuje 0,05 mm materiału.
  - Nawet przy dodatnich 0,05 mm sprawdź minimalną głębokość skrawania dla płytki.
  - Sandvik Coromant podaje dla swoich głowic dokładnych głębokości zwykle poniżej 0,5 mm.
  - Większość głowic dokładnych Sandvik Coromant ma kąt 92°, który pozwala obrabiać stopnie i otwory nieprzelotowe.
  - W głowicy CoroBore 825 pełny obrót skali przesuwa płytkę o 0,25 mm i zmienia średnicę o 0,50 mm.
  - Jedna z 50 działek daje 0,010 mm na średnicy, noniusz 0,002 mm.
  - Tabela: nastawa głowicy · ⌀30 mm · —
  - Tabela: otwór wstępny · ⌀29,6 mm · —
  - Tabela: ap · 0,2 mm · —
  - Tabela: vc · 150 m/min · —
  - Tabela: posuw fn · 0,08 mm/obr · —
  - Tabela: obroty n · 1592 obr/min · S1592
  - Tabela: posuw minutowy vf · 127 mm/min · F127
  - Po wierceniu z `Q5.` cykl G76 bez własnego Q odsunąłby ostrze o 5 mm.
  - Od R2 do Z−25 jest 27 mm posuwu, w tym 2 mm nad detalem.
  - Z−25 to położenie punktu odniesienia narzędzia, 5 mm pod płytą: sprawdź miejsce pod spodem.
  - Podpis: Do odczytu: wytaczanie dokładne ⌀30 cyklem G76 z odsunięciem osi narzędzia o 0,2 mm (FANUC 0i-D, frezarka).
  - W tym przykładzie oś narzędzia przesuwa się o 0,2 mm.
  - Sandvik Coromant podaje 92°, głębokości poniżej 0,5 mm i wariant trzyostrzowy dla własnych głowic.
- [ ] Stanowcze sformułowania — czy źródło je potwierdza, czy złagodzić (2 zdania):
  - Każde sterowanie ma własne parametry kierunku odsunięcia.
  - Na Haas Q jest zawsze przyrostowe, a zamiast Q można podać przesunięcie w X albo Y adresem I albo J.
- [ ] Wzory (2): oznaczenia i jednostki jak w źródle, przykład liczbowy przeliczony.
- [ ] Rysunki (5): zgodne z tekstem, oznaczenia jak w treści.
- [ ] Język: zrozumiały dla operatora, bez skrótów bez objaśnienia.
- [ ] **Decyzja:** na końcu artykułu „Oznacz jako sprawdzony” (tryb edycji) albo uwagi do poprawy.

### Nóż tokarski zewnętrzny

[Strona](https://gcat.pl/technologia/narzedzia/noz-tokarski-zewnetrzny) · [Edytor](https://gcat.pl/edytor/technologia/narzedzia/noz-tokarski-zewnetrzny) · dodano 2026-11-28 · poziom 1

**Źródła (13)**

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
- ISO: ISO 5608:2012 — Turning and copying tool holders and cartridges for indexable inserts — Designation (2012 (wydanie 4), potwierdzona 2023) — [otwórz](https://www.iso.org/standard/60180.html)  
  potwierdza: oznaczenie oprawki: sposób mocowania P, odmiana z kątem przystawienia (L 95°, J 93°, G 90°, B 75°), kąt przyłożenia N, kierunek R, trzonek, wielkość płytki
- ISO: ISO 3002-1 — Basic quantities in cutting and grinding — Part 1: Geometry of the active part of cutting tools — General terms, reference systems, tool and working angles, chip breakers (1982 (wydanie 2), zmiana Amd 1:1992) — [otwórz](https://www.iso.org/standard/8052.html)  
  potwierdza: κr + εr + κr′ = 180°; płaszczyzna ortogonalna prostopadła do krawędzi
- FANUC: Series 0i-MODEL F — Operation and Maintenance Handbook (modele 0i-TF i 0i-MF) (01, 10/2016)  
  potwierdza: G71 i G70 na tokarce, G50 jako limit obrotów przy G96 (system A)
- FANUC: Series 0i-MODEL F — OPERATOR'S MANUAL, For Lathe System (instrukcja programowania tokarki) (01) — [otwórz](https://www.vmclathe.com/wp-content/uploads/2024/06/Fanuc-controller-%E5%8F%91%E9%82%A3%E7%A7%91%E8%8B%B1%E6%96%87.pdf)  
  potwierdza: przy korekcji promienia naroża G41 albo G42 podaje się przed cyklem wielokrotnym (G70), a G40 po nim, poza blokami P–Q konturu
- Haas Automation: Lathe Programming Workbook — Tool Nose Compensation (G40, G41, G42), Tool Tip Direction Charts — [otwórz](https://ise.ncsu.edu/wp-content/uploads/sites/11/2013/08/LatheProgrammingWorkbook-xlwb.pdf)  
  potwierdza: korekcję włącza ruch G00 albo G01, na początku najazdu pozycja nie jest skorygowana; przed włączeniem korekcji co najmniej dwa promienie od detalu; toczenie zewnętrzne G42; promień i kierunek ostrza w tabeli korektorów;…
- Hoffmann Group: Oprawka zaciskowa PCLNR/L 2525M12 — karta danych (trzonek 25 × 25 mm, długość 150 mm, L1 33 mm, L4 32 mm, DIN ISO 5610) — [otwórz](https://www.zoro.com/static/cms/enhanced_pdf/Hoffmann%20Quality%20Tools%20USA%20Inc_dshxxenxxgbxx34157xxb0905a.pdf)  
  potwierdza: wymiary oprawki na rysunku: trzonek 25 mm, ostrze 32 mm od tylnej ściany trzonka, głowica 33 mm
- Mitsubishi Materials: CNMG120408 — karta produktu (L 12,9 mm, IC 12,7 mm, S 4,76 mm, RE 0,8 mm) — [otwórz](https://mmusec.mmc-carbide.com/products/644578)  
  potwierdza: wymiary płytki na rysunku: okrąg wpisany 12,7 mm, promień naroża 0,8 mm

**Do sprawdzenia**

- [ ] Wartości liczbowe zgodne ze źródłami (28 miejsc):
  - Kąt krawędzi pomocniczej liczy się z sumy κr + εr + κr′ = 180° (ISO 3002-1).
  - Oprawka PCLNR z płytką CNMG 120408 ma κr 95° i εr 80°, więc zostaje κr′ 5°.
  - Płytka negatywowa ma nominalny kąt przyłożenia 0°, więc przyłożenie daje dopiero oprawka.
  - Kyocera podaje dla oprawki PCLN kąt natarcia bocznego −6° i kąt pochylenia −6°.
  - Według kształtu płytki: rombowa 80° (C), rombowa 55° (D), trójkątna (T), kwadratowa (S), rombowa 35° (V), okrągła (R).
  - Według kąta przystawienia: oprawka do toczenia do stopnia 90° (κr powyżej 90°), do toczenia wzdłużnego i planowania, do kopiowania konturu.
  - Płytka negatywowa i pozytywowa: negatywowa ma nominalny kąt przyłożenia 0°.
  - Pozytywowa ma kąt przyłożenia większy od zera, np. 7°, i mniejsze siły skrawania.
  - Przy toczeniu wzdłużnym κr bliski 90° ogranicza składową promieniową siły i zginanie przedmiotu.
  - Tabela: vc · 200 m/min · G96 S200
  - Tabela: limit obrotów · 3000 obr/min · G50 S3000
  - Tabela: obroty na ⌀40 · 1592 obr/min · —
  - Tabela: obroty na ⌀38 · 1675 obr/min · —
  - Tabela: obroty na ⌀36 · 1768 obr/min · —
  - Tabela: posuw f na gotowo · 0,15 mm/obr · F0.15
  - Tabela: rε · 0,8 mm · T0101 (CNMG 120408)
  - Tabela: teoretyczna wysokość śladów posuwu · 3,52 µm · —
  - Mniejszy promień i κr bliski 90° zmniejszają siłę zginającą przedmiot.
  - Naddatek na gotowo mniejszy niż promień naroża: w programie zostaje 0,20 mm na stronę przy rε 0,8 mm.
  - Pręt ⌀40 wystaje 60 mm i ma 1 mm naddatku na czole.
  - X−1,6 to 0,8 mm za osią, czyli o promień naroża.
  - R0.5` ustawia głębokość 2 mm na stronę i wycofanie 0,5 mm.
  - Blok `G71 P10 Q20 U0.4 W0.1 F0.25` toczy zgrubnie z posuwem 0,25 mm/obr.
  - Zostawia 0,20 mm na stronę i 0,1 mm w Z.
  - Start X30 Z2 leży na jej przedłużeniu, a na materiale faza ma 1 mm promieniowo i 1 mm osiowo, czyli 45°.
  - Z-24.` fazę 1 × 45° na stopniu, `Z-45.` korpus ⌀38, `N20 X42.` kończy kontur.
  - 8. `G70 P10 Q20` wykańcza kontur posuwem 0,15 mm/obr z bloków konturu.
  - Przed próbą na maszynie sprawdź pozycję początkową, szczęki uchwytu, wysięg 60 mm, przejazd do Z−45 i wycofanie.
- [ ] Wzory (1): oznaczenia i jednostki jak w źródle, przykład liczbowy przeliczony.
- [ ] Programy (1): parser i walidator przechodzą (sprawdza audyt) — oceń sens technologiczny: kolejność, dojazdy, parametry.
- [ ] Rysunki (3): zgodne z tekstem, oznaczenia jak w treści.
- [ ] Język: zrozumiały dla operatora, bez skrótów bez objaśnienia.
- [ ] **Decyzja:** na końcu artykułu „Oznacz jako sprawdzony” (tryb edycji) albo uwagi do poprawy.

### Nóż tokarski wewnętrzny (wytaczak)

[Strona](https://gcat.pl/technologia/narzedzia/noz-tokarski-wewnetrzny) · [Edytor](https://gcat.pl/edytor/technologia/narzedzia/noz-tokarski-wewnetrzny) · dodano 2026-11-28 · poziom 2

**Źródła (10)**

- Sandvik Coromant: Internal turning — wysięg, wielkość narzędzia, płytki pozytywowe, kąt przystawienia (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-gb/knowledge/general-turning/internal-turning)  
  potwierdza: długi wysięg i odprowadzanie wióra to główne trudności; narzędzie o możliwie krótkim wysięgu i dużej średnicy; płytki pozytywowe mają mniejsze siły skrawania; mały kąt naroża i mały promień naroża zmniejszają siły; wiór…
- Sandvik Coromant: Turning application guide — największy zalecany wysięg wytaczaków stalowych, węglikowych i tłumionych (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-gb/turning-appl-guide)  
  potwierdza: toczenie wewnętrzne jest wrażliwe na drgania — krótki wysięg, duże narzędzie; największy zalecany wysięg przy toczeniu: trzonek stalowy 4 × BD, węglikowy 6 × BD, stalowy tłumiony 10 × BD, tłumiony wzmocniony węglikiem 1…
- Mitsubishi Materials: Basic Turning — kurs e-learningowy producenta, rozdział Vibrations and cutting resistance of boring bars — [otwórz](https://www.mmc-carbide.com/permanent/courses/75/vibrations-and-cutting-resistance-of-boring-bars.html)  
  potwierdza: wysięg wytaczaka dłuższy niż oprawki zewnętrznej, stąd skłonność do drgań; dla L/D powyżej 5 zalecany trzonek węglikowy; siła odporowa zgina wytaczak; kąt przystawienia ok. 90° daje siłę odporową bliską zera; przy drgan…
- Mitsubishi Materials: Basic Turning — kurs e-learningowy producenta, rozdział Selecting a boring bar — [otwórz](https://www.mmc-carbide.com/permanent/courses/75/selecting-a-boring-bar.html)  
  potwierdza: trzonek stalowy przy L/D powyżej 4–5 skłonny do drgań; możliwie duża średnica trzonka, porównać najmniejszą średnicę obróbki z otworem; trzonek zbyt bliski średnicy otworu utrudnia odprowadzanie wióra
- Sandvik Coromant: How to achieve good component quality in turning — wiór, kąt przystawienia, chropowatość, płytki wiper (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-gb/knowledge/general-turning/how-to-achieve-good-component-quality-in-turning)  
  potwierdza: głębokość skrawania większa niż promień naroża zmniejsza ugięcie promieniowe płytki, co ważne w obróbce wewnętrznej; przy słabym odprowadzaniu wióra w otworze chłodziwo nad i pod płytką
- ISO: ISO 1832:2017 — Indexable inserts for cutting tools — Designation (2017 (wydanie 6), potwierdzona 2022) — [otwórz](https://www.iso.org/standard/69202.html)  
  potwierdza: model: oznaczenie płytki pozytywowej CCMT i DCMT — kąt przyłożenia C = 7°, grubość 02 i T3, otwór z pogłębieniem i łamacz z jednej strony (T)
- FANUC: Series 0i-MODEL F — Operation and Maintenance Handbook (modele 0i-TF i 0i-MF) (01, 10/2016)  
  potwierdza: G96 z limitem G50, G97 przy wierceniu w osi (system A)
- Sandvik Coromant (Government Veterans): Indexable Boring Bar A16R-SDUCR07, CoroTurn 107 — [otwórz](https://govets.com/sandvik-310-49440597.html)  
  potwierdza: wytaczak A16R-SDUCR 07: Dmin 20 mm, trzonek ⌀16, ostrze 11 mm od osi trzonka, κr 93°, płytka DCMT 07 02 04, chłodziwo przez narzędzie
- Mitsubishi Materials: Boring — S_SDUC_C — C16RSDUCR07 (karta produktu) — [otwórz](https://www.mitsubishicarbide.net/mhg/enuk/boring/10000119/20055589)  
  potwierdza: odpowiednik Mitsubishi C16RSDUCR07: DMIN 20, DCON 16, KAPR 93°, WF 11
- Haas Automation: Lathe Programming Workbook — Tool Nose Compensation (G40, G41, G42), Tool Tip Direction Charts — [otwórz](https://ise.ncsu.edu/wp-content/uploads/sites/11/2013/08/LatheProgrammingWorkbook-xlwb.pdf)  
  potwierdza: toczenie wewnętrzne G41; przykład wytaczaka z kierunkiem ostrza 2

**Do sprawdzenia**

- [ ] Wartości liczbowe zgodne ze źródłami (24 miejsca):
  - Przycisk „Przywróć przykład” ustawia DCMT 070204, ⌀16 i L = 35 mm.
  - Tabela: stalowy · 4 × D · 3 × D
  - Tabela: węglikowy · 6 × D · 5 × D
  - Tabela: stalowy z tłumikiem drgań · 10 × D · 5 × D
  - Tabela: z tłumikiem, wzmocniony węglikiem · 14 × D · 7 × D
  - Mitsubishi Materials podaje, że trzonek stalowy jest skłonny do drgań powyżej L/D 4–5, a powyżej L/D 5 zaleca trzonek węglikowy.
  - W przykładzie wytaczak A16R-SDUCR 07 ma Dmin 20 mm, a wiertło daje otwór ⌀20, czyli dokładnie najmniejszą średnicę z katalogu.
  - Ostrze leży 11 mm od osi trzonka ⌀16, więc o luzie decyduje to położenie, a nie sama różnica 20 − 16.
  - Wiertło ⌀20 o kącie 140° kończy pełną średnicę na Z−31,36, za dnem toczenia Z−30.
  - Przy 118° pełna średnica kończy się na Z−28,99.
  - Wtedy na Z−30 otwór ma tylko ⌀16,64, a miejscowe ap pierwszego przejścia rośnie do 3,18 mm.
  - Umowna granica 4 × D to 64 mm.
  - Przy Z−30 i L = 35 mm między czołem tulei a czołem detalu zostaje nominalnie 5 mm, jeśli L liczono osiowo do tego samego punktu.
  - Według Sandvik Coromant κr powinien być bliski 90°, nie mniejszy niż 75°.
  - Przy toczeniu odsadzenia 91–95°, z płytką trójkątną albo rombową 55° (D).
  - Kąt przystawienia bliski 90° zwykle ogranicza składową promieniową.
  - Wiertło przy 1200 obr/min ma na obwodzie około 75,4 m/min.
  - Kąt przystawienia poniżej 75°: rośnie składowa promieniowa i trzonek się ugina.
  - Przed powrotem przesuwa się o 0,5 mm w kierunku osi, a dopiero potem wraca do Z2.
  - Naddatek na gotowo mniejszy niż promień naroża: ap 0,20 mm przy rε 0,4 mm.
  - Po każdym przejściu nóż przesuwa się o 0,5 mm w kierunku osi i dopiero wtedy wraca do Z2.
  - 2. `T0505` wybiera wiertło ⌀20 o kącie 140°. `G97 S1200 M03` włącza stałe obroty, bo przy wierceniu w osi G96 podniósłby obroty do limitu. `M08` włącza chłodziwo.
  - 4. `T0202` wybiera wytaczak z płytką DCMT 070204 (rombowa 55°, promień naroża 0,4 mm). `G50 S2500` ogranicza obroty, `G96 S180 M03` włącza stałą prędkość skrawania, `M08` chłodziwo.
  - F0.15` toczą pierwsze przejście ⌀23. `G01 X22.` przesuwa nóż o 0,5 mm w kierunku osi, `G00 Z2.` wycofuje go z otworu.
- [ ] Wzory (3): oznaczenia i jednostki jak w źródle, przykład liczbowy przeliczony.
- [ ] Programy (1): parser i walidator przechodzą (sprawdza audyt) — oceń sens technologiczny: kolejność, dojazdy, parametry.
- [ ] Rysunki (2): zgodne z tekstem, oznaczenia jak w treści.
- [ ] Język: zrozumiały dla operatora, bez skrótów bez objaśnienia.
- [ ] **Decyzja:** na końcu artykułu „Oznacz jako sprawdzony” (tryb edycji) albo uwagi do poprawy.

### Przecinak i nóż do rowków

[Strona](https://gcat.pl/technologia/narzedzia/przecinak) · [Edytor](https://gcat.pl/edytor/technologia/narzedzia/przecinak) · dodano 2026-11-28 · poziom 2

**Źródła (7)**

- Sandvik Coromant: Parting off — wysięg, wysokość osi, zmniejszenie posuwu przy osi, szerokość płytki (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-gb/knowledge/parting-and-grooving/parting-off)  
  potwierdza: przecinanie zwykle na końcu obróbki, pęknięcie narzędzia może zniszczyć gotową część; wąska płytka daje mniejsze siły i oszczędza materiał; wysokość osi ±0,1 mm, przy długim wysięgu do +0,1 mm powyżej osi; poniżej osi w…
- Seco Tools: 150.10 — Parting-Off: ostrze nożowe ze stali szybkotnącej i oprawka (strona producenta) — [otwórz](https://www.secotools.com/article/n150_10___parting_off?language=en)  
  potwierdza: system 150.10: ostrze nożowe trzyma płytkę, oprawka trzyma ostrze
- Seco Tools: Groove and cut-off tool — karta informacyjna: wysokość osi, posuw przy końcu przecinania, chłodziwo — [otwórz](https://storage.googleapis.com/ma-static/pdf/1679887-faktablad_c145en_english.pdf)  
  potwierdza: tolerancja wysokości osi nie większa niż ±0,1 mm; zmniejszenie posuwu na końcu przecinania wydłuża trwałość; obfite chłodziwo; płytka neutralna zwykle trwalsza, płytka lewa albo prawa zmniejsza czop lub pierścień na odc…
- ISCAR: Turning catalog (inch) 2022 — Parting user guide: ustawienie płytki, wysokość krawędzi względem osi — [otwórz](https://iscar.com/Catalogs/publication-2022/english-1/Turning_catalog_INCH_2022_45/flipview_Turning_catalog_INCH_2022_P509-690/files/basic-html/page87.html)  
  potwierdza: ustawienie krawędzi przecinaka nieco powyżej osi przy przecinaniu pełnego pręta do osi (TANG-GRIP); przecinanie możliwie blisko uchwytu
- FANUC: Series 0i-MODEL F — Operation and Maintenance Handbook (modele 0i-TF i 0i-MF) (01, 10/2016)  
  potwierdza: G96 z limitem G50 (system A), G75 — cykl rowkowania
- Haas Automation: Lathe Programming Workbook — Tool Nose Compensation (G40, G41, G42), Tool Tip Direction Charts — [otwórz](https://ise.ncsu.edu/wp-content/uploads/sites/11/2013/08/LatheProgrammingWorkbook-xlwb.pdf)  
  potwierdza: G40 wyłącza korekcję promienia naroża
- Hoffmann Group: Oprawka do rowkowania i przecinania 25 × 25 mm, płytka 3 mm — karta danych (średnica przecinania do 40 mm, listwa 2,4 mm) — [otwórz](https://cdn.hoffmann-group.com/dsh/en-GB/dsh_en-gb_3050914.pdf)  
  potwierdza: wymiary na rysunku: płytka 3 mm, listwa 2,4 mm, trzonek 25 mm, średnica przecinania do 40 mm

**Do sprawdzenia**

- [ ] Wartości liczbowe zgodne ze źródłami (17 miejsc):
  - Program poniżej używa stałej szerokości 3 mm.
  - Sandvik Coromant i Seco podają tolerancję ±0,1 mm.
  - Przy długim wysięgu Sandvik Coromant dopuszcza do +0,1 mm powyżej osi, bo ostrze ugina się w dół.
  - Tabela: duży czop na detalu, pęknięta płytka · krawędź poniżej osi · wysokość ostrza względem osi, tolerancja ±0,1 mm
  - Sandvik Coromant zaleca zmniejszyć posuw około 2 mm przed osią, nawet o 75%, i zatrzymać go około 0,5 mm przed osią.
  - Dwa milimetry przed osią pręta pozostaje średnica 4 mm.
  - W tym przykładzie zmniejszamy posuw o 75%, czyli zostawiamy jedną czwartą wartości początkowej.
  - Z 0,100 mm/obr otrzymujemy 0,025 mm/obr.
  - Tuż przed zmianą F posuw minutowy wynosi 250 mm/min, po zmianie 62,5 mm/min.
  - Ostatnie 1,5 mm promieniowo wymaga 60 obrotów, czyli idealnie 1,44 s bez dynamiki napędu.
  - Płytka neutralna 3 mm ma punkt odniesienia na lewym narożu, od strony uchwytu. `T0303` wywołuje pozycję i korektor 03 w przyjętej konfiguracji.
  - Przecinak zagłębia się raz na Z−23 do ⌀33, więc rowek ma 3 mm, od Z−20 do Z−23.
  - Lewe naroże na Z−43 i płytka 3 mm dają gotowe czoło na Z−43 + 3 = Z−40, czyli tuleję długości 40 mm.
  - Blok `G00 X40.` ustawia płytkę 1 mm nad korpusem ⌀38.
  - F0.1` przecina do ⌀4, czyli 2 mm przed osią.
  - F0.025` kończy ruch zmniejszonym posuwem, 0,5 mm przed osią.
  - Jeśli część nadal jest połączona z prętem, zostaje rdzeń ⌀1 mm.
- [ ] Wzory (2): oznaczenia i jednostki jak w źródle, przykład liczbowy przeliczony.
- [ ] Programy (1): parser i walidator przechodzą (sprawdza audyt) — oceń sens technologiczny: kolejność, dojazdy, parametry.
- [ ] Rysunki (3): zgodne z tekstem, oznaczenia jak w treści.
- [ ] Język: zrozumiały dla operatora, bez skrótów bez objaśnienia.
- [ ] **Decyzja:** na końcu artykułu „Oznacz jako sprawdzony” (tryb edycji) albo uwagi do poprawy.

### Nóż do gwintów

[Strona](https://gcat.pl/technologia/narzedzia/noz-do-gwintow) · [Edytor](https://gcat.pl/edytor/technologia/narzedzia/noz-do-gwintow) · dodano 2026-11-28 · poziom 3

**Źródła (14)**

- Sandvik Coromant: How to choose thread turning insert and shim — płytki z pełnym zarysem i V, nachylenie płytki równe kątowi wzniosu (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-gb/knowledge/threading/thread-turning/how-to-choose-thread-turning-insert-and-shim)  
  potwierdza: trzy rodzaje płytek — z pełnym zarysem (osobna płytka na każdy skok i zarys, naddatek 0,05–0,07 mm na średnicy na ścięcie wierzchołków), V i wieloostrzowa; płytka V nie ścina wierzchołków zarysu — średnicę toczy się prz…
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
- ISO: ISO 68-1:1998 — ISO general purpose screw threads — Basic profile — Part 1: Metric screw threads — [otwórz](https://webstore.ansi.org/preview-pages/ISO/preview_ISO+68-1-1998.pdf)  
  potwierdza: model noża: wysokość zarysu gwintu zewnętrznego około 0,614 · P i średnica podziałowa d2 = d − 0,6495 · P do kąta wzniosu
- Bolt Science: Information on Screw Threads — British Standard Whitworth (BSW): kąt 55°, głębokość i promień zarysu — [otwórz](https://www.boltscience.com/pages/screw4.htm)  
  potwierdza: model noża: zarys 55° — wysokość zarysu 0,6403 · P
- FANUC: Series 0i-MODEL F — Operation and Maintenance Handbook (modele 0i-TF i 0i-MF) (01, 10/2016)  
  potwierdza: G76 — format dwóch bloków (system A); G32 — gwintowanie ze stałym skokiem (system A)
- FANUC: Series 0i-MODEL F — OPERATOR'S MANUAL, For Lathe System (instrukcja programowania tokarki) (01) — [otwórz](https://www.vmclathe.com/wp-content/uploads/2024/06/Fanuc-controller-%E5%8F%91%E9%82%A3%E7%A7%91%E8%8B%B1%E6%96%87.pdf)  
  potwierdza: G76 — X i Z w drugim bloku to punkt końcowy skrawania, posuw ze skokiem tylko na odcinku skrawania, głębokość kolejnych przejść Δd · √n, skrawanie jedną krawędzią, fazowanie wyjścia w dziesiątych częściach skoku
- Haas Automation: G76 Threading Cycle, Multiple Pass (Group 00) — opis kodu G tokarki — [otwórz](https://www.haascnc.com/service/codes-settings.type=gcode.machine=lathe.value=G76.html)  
  potwierdza: przy skrawaniu jednostronnym cały wiór zdejmuje krawędź prowadząca
- Mitsubishi Materials: MMTER2525M16-C — karta produktu, oprawka do gwintów zewnętrznych (H i B 25 mm, LF 150 mm, LH 28 mm, WF 32 mm) — [otwórz](https://www.mitsubishicarbide.net/OMG03F001/mmus/enus/320776)  
  potwierdza: wymiary oprawki na rysunku: trzonek 25 mm, WF 32 mm, głowica 28 mm
- Mitsubishi Materials: MMT16ER150ISO — karta produktu, płytka do gwintu metrycznego o skoku 1,5 mm (IC 9,525 mm, PDX 1 mm, PDY 0,8 mm) — [otwórz](https://mmusec.mmc-carbide.com/products/369941)  
  potwierdza: wymiary płytki na rysunku: okrąg wpisany 9,525 mm, PDX 1 mm, PDY 0,8 mm

**Do sprawdzenia**

- [ ] Wartości liczbowe zgodne ze źródłami (31 miejsc):
  - (2) Płytka gwintowa: ma zarys gwintu, w przykładzie metrycznym 60°.
  - Dla M36 × 1,5 średnica podziałowa według ISO 68-1 wynosi d2 = 36 − 0,6495 · 1,5 = 35,026 mm:
  - Odrębny przykład ISCAR: d2 = 18,376 mm i L = 2,5 mm dają 2,48°.
  - Standardowa podkładka w wielu oprawkach ma 1°.
  - Wysokość zarysu według ISO 68-1 (60°) i gwintu Whitwortha (55°); rysunek wyżej pokazuje przykład metryczny 60°.
  - Sandvik Coromant podaje naddatek 0,05–0,07 mm na średnicy, który płytka ścina razem z wierzchołkami.
  - ISCAR podaje odchylenie 0,5–5° od boku, Kennametal 3–5°, Mitsubishi Materials w przykładzie 1–3°, a Sandvik Coromant dla płytek z łamaczem wióra 1°.
  - Przykład Sandvik Coromant: skok 1,5 mm, ap = 0,94 mm, 6 przejść.
  - Z zaokrąglonych głębokości a program liczy X = 36 − 2a i start Z = 5 − a · tg 29°, od wspólnego Z5:
  - Podpis: Przejścia G32 gwintu M36 × 1,5 z dosuwem zmodyfikowanym 29°
  - Mitsubishi Materials podaje 0,025–0,05 mm.
  - Kennametal zaleca nie mniej niż 0,05 mm, żeby uniknąć umocnienia materiału i ścierania ostrza.
  - To 20 mm/s.
  - Rozbieg 5 mm przed czołem to 3,33 obrotu.
  - Dla dwóch zaczynów przy tym samym P = 1,5 i 800 obr/min posuw wyniósłby 2400 mm/min.
  - Prędkość skrawania na ⌀36 przy S800 to 90,48 m/min (wartości przyjęte do rachunku).
  - Blok `G32 Z-21.5 F1.5` toczy jedno przejście: na każdy obrót wrzeciona nóż przesuwa się o 1,5 mm.
  - Sześć przejść ma głębokości z tabeli wyżej, a start przesuwa się w stronę uchwytu o głębokość razy tg 29°.
  - Podpis: Tuleja, gwint M36 × 1,5 w sześciu przejściach G32: głębokości 0,23–0,94 mm, koniec w rowku na Z−21,5, powrót w trzech osobnych ruchach.
  - 2. `G00 Z4.873` i `G00 X35.54` ustawiają pierwsze przejście: najpierw Z, potem X na głębokość 0,23 mm.
  - Przejścia 2–6 powtarzają ten układ z danymi z tabeli.
  - Ostatnie kończy się na średnicy dna 34,12 mm.
  - Na tokarce FANUC 0i-F w pokazanym formacie dwublokowym `P010060` oznacza jedno przejście wykańczające, zerową długość fazowania wyjścia i kąt wierzchołkowy narzędzia 60°.
  - Przy jednostce wejściowej 0,001 mm `Q50` ustala minimalny dosuw 0,05 mm, a `R0.05` zostawia 0,05 mm na wykończenie.
  - W drugim bloku `P940` określa wysokość promieniową 0,94 mm, `Q400` pierwszy dosuw 0,40 mm, a `F1.5` przesuw na obrót.
  - Pierwszy dosuw G76 ma więc 0,40 mm, a w programie G32 0,23 mm.
  - Przy kącie 60 nóż wchodzi pod kątem 30°, czyli wzdłuż boku zarysu.
  - Podpis: Tuleja, gwint M36 × 1,5 cyklem G76: średnica dna ⌀34,12, wysokość 0,94 mm (P940), pierwszy dosuw 0,4 mm (Q400), koniec przejść na Z−21,5.
  - 1. `T0404` wybiera nóż do gwintów 60°. `G97 S800 M03` włącza stałe obroty, `M08` chłodziwo.
  - Z5.` ustawia punkt startu cyklu 5 mm przed czołem.
  - Wymiar 34,12 mm wynika z przyjętej głębokości i naddatku.
- [ ] Wzory (6): oznaczenia i jednostki jak w źródle, przykład liczbowy przeliczony.
- [ ] Programy (2): parser i walidator przechodzą (sprawdza audyt) — oceń sens technologiczny: kolejność, dojazdy, parametry.
- [ ] Rysunki (5): zgodne z tekstem, oznaczenia jak w treści.
- [ ] Język: zrozumiały dla operatora, bez skrótów bez objaśnienia.
- [ ] **Decyzja:** na końcu artykułu „Oznacz jako sprawdzony” (tryb edycji) albo uwagi do poprawy.
