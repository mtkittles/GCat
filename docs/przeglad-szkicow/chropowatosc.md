# Przegląd szkiców — Chropowatość powierzchni

Plik generowany: `npm run przeglad:szkice`. Artykułów w stanie „szkic”: 4. Spis i instrukcja: [README](README.md).

### Profil powierzchni: kształt, falistość, chropowatość

[Strona](https://gcat.pl/pomiar/chropowatosc/profil-i-filtr) · [Edytor](https://gcat.pl/edytor/technologia/chropowatosc/profil-i-filtr) · dodano 2026-12-16 · poziom 2

**Źródła (6)**

- Mitutoyo: Quick Guide to Surface Roughness Measurement — [otwórz](https://www.mitutoyo.com/webfoo/wp-content/uploads/1984_Surf_Roughness_PG.pdf)  
  potwierdza: profil pierwotny, chropowatości i falistości; filtry λs i λc; pomiar w poprzek śladów; tabela warunków pomiaru z promieniem końcówki
- Polytec: Roughness evaluation according to ISO 21920 — how to read and comply with the latest standard — [otwórz](https://www.polytec.com/_Resources/Persistent/b/0/4/c/b04cc13c305052cbde9f8e699f631252b4e4014f/OM_GL_TOP_Roughness-evaluation-ISO-21920_E_52165.pdf)  
  potwierdza: klasy nastaw według ISO 21920-3: długość graniczna, odcinek pomiarowy, pięć odcinków; nazwa lsc i le
- Taylor Hobson: Exploring Surface Texture: a fundamental guide to the measurement of surface finish (7) — [otwórz](https://www.southampton.ac.uk/~assets/doc/Engineering/exploring%20surface%20texture.pdf)  
  potwierdza: skąd biorą się chropowatość i falistość; dobieg i wybieg; pomiar przy śladach krzyżowych i nieokreślonych
- A. Łętocha, Mechanik: The essence of Gaussian filtration (chropowatość po szlifowaniu, elektroerozji i frezowaniu) — [otwórz](https://www.mechanik.media.pl/pliki/do_pobrania/artykuly/15/31_letocha_a_the_essence.pdf)  
  potwierdza: Ra tej samej powierzchni przy λc 0,25, 0,8 i 2,5 mm; w razie wątpliwości większa długość graniczna
- NIST: Gaussian Filter (Internet Based Surface Metrology Algorithm Testing System) — [otwórz](https://physics.nist.gov/VSC/Help/Filters/Gaussian.jsp)  
  potwierdza: średnia ważona z wagą Gaussa, przenoszenie 50% dla długości granicznej
- W. Horodeński, A. Jewdosiuk i in. (materiały ORE): Rysunek techniczny i metrologia — rozdz. 4: Chropowatość, falistość powierzchni (Białystok, 2012) — [otwórz](https://zasobyip2.ore.edu.pl/pl/publications/download/1202)  
  potwierdza: chropowatość i falistość jako nierówności o małych i większych odstępach

**Do sprawdzenia**

- [ ] Wartości liczbowe zgodne ze źródłami (20 miejsc):
  - Rejestruje go igła o promieniu zaokrąglenia 2–10 µm, która jedzie po części i porusza się w górę i w dół.
  - Igła prowadzona jest wtedy pod kątem 45° do nich.
  - Tabela: 0,25 mm · 0,077 · 0,740
  - Tabela: 0,8 mm · 0,309 · 0,856
  - Tabela: 2,5 mm · 0,853 · 0,897
  - W nawiasie przy λc stoi nazwa klasy z ISO 21920-3:
  - Podpis: Warunki pomiaru: Mitutoyo według ISO 4288 (wycofana), klasy według ISO 21920-3
  - Tabela: 0,006–0,02 · 0,08 (Sc1) · 0,4 mm · 2 µm
  - Tabela: 0,02–0,1 · 0,25 (Sc2) · 1,25 mm · 2 µm
  - Tabela: 0,1–2 · 0,8 (Sc3) · 4 mm · 2 µm
  - Tabela: 2–10 · 2,5 (Sc4) · 12,5 mm · 5 µm
  - Tabela: 10–80 · 8 (Sc5) · 40 mm · 10 µm
  - Dla odstępu 0,4–1,3 mm podaje λc 2,5 mm.
  - Wałek toczony z posuwem 0,2 mm/obr, na rysunku Ra 1,6 µm (wartości przyjęte do rachunku).
  - Ra 1,6 µm mieści się w zakresie 0,1–2 µm.
  - Z tabeli: λc 0,8 mm, odcinek 4 mm.
  - Ślady leżą co 0,2 mm, więc na jeden odcinek 0,8 mm przypadają cztery.
  - Potrzeba ok. 4,8 mm równej powierzchni, bo tyle wynosi cała droga igły.
  - Przy posuwie 1 mm/obr na jeden odcinek nie zmieściłby się nawet jeden ślad.
  - Trzeba by przejść na λc 2,5 mm.
- [ ] Rysunki (3): zgodne z tekstem, oznaczenia jak w treści.
- [ ] Język: zrozumiały dla operatora, bez skrótów bez objaśnienia.
- [ ] **Decyzja:** na końcu artykułu „Oznacz jako sprawdzony” (tryb edycji) albo uwagi do poprawy.

### Parametry chropowatości: Ra, Rz, Rsk i inne

[Strona](https://gcat.pl/pomiar/chropowatosc/parametry-chropowatosci) · [Edytor](https://gcat.pl/edytor/technologia/chropowatosc/parametry-chropowatosci) · dodano 2026-12-16 · poziom 2

**Źródła (7)**

- Mitutoyo: Quick Guide to Surface Roughness Measurement — [otwórz](https://www.mitutoyo.com/webfoo/wp-content/uploads/1984_Surf_Roughness_PG.pdf)  
  potwierdza: Ra, Rz, Rt, RSm i Rz1max według ISO 4287; reguła 16% i reguła max
- Taylor Hobson: Exploring Surface Texture: a fundamental guide to the measurement of surface finish (7) — [otwórz](https://www.southampton.ac.uk/~assets/doc/Engineering/exploring%20surface%20texture.pdf)  
  potwierdza: to samo Ra przy różnych profilach; Rq, Rp, Rv, Rsk i Rku
- K. Żak, W. Grzesik (Politechnika Opolska): Metrological aspects of surface topographies produced by different machining operations regarding their potential functionality (Metrology and Measurement Systems 2/2017, s. 325–335) — [otwórz](https://yadda.icm.edu.pl/baztech/element/bwmeta1.element.baztech-13438cee-3e59-4acb-b2ac-0c54d31f5023/c/Zak_Metrological_MMS_2_2017.pdf)  
  potwierdza: cztery powierzchnie o Sa 0,20–0,22 µm i różnej skośności; gładzona ma najlepsze własności nośne
- Purdue University, ME 556: Surface Roughness (materiały do wykładu) — [otwórz](https://engineering.purdue.edu/ME556/Documents/Surface%20Roughness.pdf)  
  potwierdza: ujemna skośność sprzyja smarowaniu; Rku jako miara ostrości
- Polytec: Roughness evaluation according to ISO 21920 — how to read and comply with the latest standard — [otwórz](https://www.polytec.com/_Resources/Persistent/b/0/4/c/b04cc13c305052cbde9f8e699f631252b4e4014f/OM_GL_TOP_Roughness-evaluation-ISO-21920_E_52165.pdf)  
  potwierdza: reguła max domyślna w ISO 21920, reguła 16% wymaga zapisu
- Digital Surf: What are the differences between ISO 4287 and ISO 21920? — [otwórz](https://www.digitalsurf.com/blog/what-are-the-differences-between-iso-4287-and-iso-21920/)  
  potwierdza: które parametry liczy się z odcinków, a które z całości; różnice wyników
- W. Horodeński, A. Jewdosiuk i in. (materiały ORE): Rysunek techniczny i metrologia — rozdz. 4: Chropowatość, falistość powierzchni (Białystok, 2012) — [otwórz](https://zasobyip2.ore.edu.pl/pl/publications/download/1202)  
  potwierdza: dawna definicja Rz z pięciu wzniesień i pięciu wgłębień

**Do sprawdzenia**

- [ ] Wartości liczbowe zgodne ze źródłami (10 miejsc):
  - Rysa 8 µm prawie nie rusza Ra, bo średnia rozkłada ją na cały odcinek.
  - Przykład (wartości przyjęte do rachunku): w pięciu odcinkach wysokości wyniosły 4,2, 5,1, 4,6, 9,8 i 4,3 µm.
  - Na rysunku stoi Rz 6,3 µm.
  - Rz mieści się w wymaganiu, choć w czwartym odcinku jest rysa 9,8 µm.
  - Cztery profile mają Ra 0,80 µm, a zachowują się inaczej.
  - Podpis: Powierzchnie o Sa ok. 0,21 µm, K.
  - Reguła 16%: wartość może przekroczyć do 16% wyników.
  - W ISO 4288 (wycofana, zastąpiona przez ISO 21920-3) była regułą domyślną.
  - Regułę 16% sprawdza się krokami.
  - Pierwszy wynik poniżej 70% wymagania kończy pomiar.
- [ ] Wzory (4): oznaczenia i jednostki jak w źródle, przykład liczbowy przeliczony.
- [ ] Rysunki (2): zgodne z tekstem, oznaczenia jak w treści.
- [ ] Język: zrozumiały dla operatora, bez skrótów bez objaśnienia.
- [ ] **Decyzja:** na końcu artykułu „Oznacz jako sprawdzony” (tryb edycji) albo uwagi do poprawy.

### Krzywa materiałowa: Rmr, Rk, Rpk, Rvk

[Strona](https://gcat.pl/pomiar/chropowatosc/krzywa-materialowa) · [Edytor](https://gcat.pl/edytor/technologia/chropowatosc/krzywa-materialowa) · dodano 2026-12-16 · poziom 3

**Źródła (9)**

- Mitutoyo: Quick Guide to Surface Roughness Measurement — [otwórz](https://www.mitutoyo.com/webfoo/wp-content/uploads/1984_Surf_Roughness_PG.pdf)  
  potwierdza: Rmr(c) i krzywa Abbotta-Firestone'a; wymaganie 90% przy c = 0,3 µm
- M. Matuszewski: Nośność powierzchni a rodzaj jej obróbki (Tribologia 6/2011, s. 143–150) — [otwórz](https://yadda.icm.edu.pl/baztech/element/bwmeta1.element.baztech-article-BPS1-0046-0076/c/Tribologia_6_2011_Matuszewski.pdf)  
  potwierdza: krzywa udziału materiału, znaczenie Rk, Rpk i Rvk; przy docieraniu Rpk szybko maleje, a Rvk prawie się nie zmienia
- Image Metrology: The ISO 13565-2 Standard (Roughness and Texture Parameters) — [otwórz](https://www.imagemet.com/WebHelp6/Content/RoughnessAnalysis/RoughnessISO13565.htm)  
  potwierdza: sieczna 40%, przedłużenie do 0 i 100%, pola szczytów i rowków zamienione na trójkąty; filtr dwustopniowy
- Digital Surf: Functional Parameters from ISO 13565 — [otwórz](https://guide.digitalsurf.com/en/guide-iso-13565-parameters.html)  
  potwierdza: warunek krzywej w kształcie litery S; Rpk i Rvk w pracy powierzchni
- Digital Surf: Parameters of ISO 21920 — [otwórz](https://guide.digitalsurf.com/en/guide-iso-21920-parameters.html)  
  potwierdza: nowe nazwy Rmrk1 i Rmrk2, Rpkx i Rvkx
- Quality Magazine: A Different Slice of Surface Finish — [otwórz](https://www.qualitymag.com/articles/92095-a-different-slice-of-surface-finish)  
  potwierdza: dwie powierzchnie o Ra 2,4 µm i różnym Rk
- Motorservice (Kolbenschmidt): Testing of honing results — [otwórz](https://www.ms-motorservice.com/sg/en/technipedia/honing-results-assessment)  
  potwierdza: zakresy Rpk, Rk, Rvk, Mr1 i Mr2 dla gładzi cylindrów
- SKF: Hydraulic seals (katalog) — [otwórz](https://cdn.skfmediahub.skf.com/api/public/09d1d840c2d1f94d/pdf_preview_medium/09d1d840c2d1f94d_pdf_preview_medium.pdf)  
  potwierdza: Rmr przy c = 0,5 Rz od Cref 0%, zakres 50–95%
- Trelleborg Sealing Solutions: Introduction to counter surfaces (whitepaper) — [otwórz](https://www.trelleborg.com/seals/-/media/tss-media-repository/tss_website/services-and-tools/technical-library/whitepapers/introduction-to-counter-surfaces-whitepaper_en.pdf?rev=-1)  
  potwierdza: Rmr przy c = 0,25 Rz od Cref 5% dla chromu, zakres 50–70%

**Do sprawdzenia**

- [ ] Wartości liczbowe zgodne ze źródłami (16 miejsc):
  - Przy samych szczytach wynosi prawie 0%, na dnie najgłębszego rowka 100%.
  - Granice wyznacza prosta przechodząca przez najłagodniejsze 40% krzywej.
  - Przykład: gładź cylindra ⌀80 × 100 mm (wartości przyjęte do rachunku).
  - Pomiar dał Rpk 0,15, Rk 0,45 i Rvk 1,6 µm oraz Mr1 8% i Mr2 82%.
  - Gładź ma ok. 0,025 m², więc w rowkach mieści się ok. 3,6 mm³ oleju.
  - Tabela: Rpk · do 0,20 µm · 0,20–0,40 µm
  - Tabela: Rk · 0,20–0,60 · 0,50–1,50
  - Tabela: Rvk · 1,40–1,80 · 1,50–2,00
  - Tabela: Mr1 · 4–12% · 4–10%
  - Tabela: Mr2 · 75–90% · 80–90%
  - Zapis „Rmr 70%” jest niepełny.
  - SKF tnie na 0,5 Rz od najwyższego szczytu i wymaga 50–95%.
  - Trelleborg dla chromu tnie na 0,25 Rz od poziomu 5% i zaleca 50–70%.
  - Ustaw na rysunku Cref 0% i c 0,25 Rz: to już trzeci wynik z tego samego profilu.
  - Dwie powierzchnie o Ra 2,4 µm miały Rk 8,2 i 1,9 µm.
  - Rk, Rpk i Rvk opisywała ISO 13565-2 (wycofana), dziś ISO 21920-2.
- [ ] Stanowcze sformułowania — czy źródło je potwierdza, czy złagodzić (1 zdanie):
  - Krzywa materiałowa mówi, ile materiału jest na każdej głębokości.
- [ ] Wzory (2): oznaczenia i jednostki jak w źródle, przykład liczbowy przeliczony.
- [ ] Rysunki (3): zgodne z tekstem, oznaczenia jak w treści.
- [ ] Język: zrozumiały dla operatora, bez skrótów bez objaśnienia.
- [ ] **Decyzja:** na końcu artykułu „Oznacz jako sprawdzony” (tryb edycji) albo uwagi do poprawy.

### Dobór parametru chropowatości do funkcji

[Strona](https://gcat.pl/pomiar/chropowatosc/dobor-parametru-do-funkcji) · [Edytor](https://gcat.pl/edytor/technologia/chropowatosc/dobor-parametru-do-funkcji) · dodano 2026-12-16 · poziom 3

**Źródła (10)**

- W. Grzesik (Politechnika Opolska), Mechanik: Wpływ topografii powierzchni na właściwości eksploatacyjne części maszyn (Mechanik 8–9/2015, s. 587–593) — [otwórz](https://www.mechanik.media.pl/pliki/do_pobrania/artykuly/22/grzesik.pdf)  
  potwierdza: wpływ topografii na smarowanie, zmęczenie i szczelność; Rvk większe od Rpk przy smarowaniu; Z 775 i 690 MPa
- M. Matuszewski: Nośność powierzchni a rodzaj jej obróbki (Tribologia 6/2011, s. 143–150) — [otwórz](https://yadda.icm.edu.pl/baztech/element/bwmeta1.element.baztech-article-BPS1-0046-0076/c/Tribologia_6_2011_Matuszewski.pdf)  
  potwierdza: Rpk a docieranie, Rvk a utrzymanie oleju
- P. Pawlus, R. Reizer, M. Wieczorowski: Functional Importance of Surface Texture Parameters (Materials 14 (2021) 5326) — [otwórz](https://www.mdpi.com/1996-1944/14/18/5326/htm)  
  potwierdza: ujemna skośność a tarcie i smarowanie; zastrzeżenia do rodziny Sk
- Motorservice (Kolbenschmidt): Testing of honing results — [otwórz](https://www.ms-motorservice.com/sg/en/technipedia/honing-results-assessment)  
  potwierdza: zakresy dla gładzi cylindrów
- J. Johnson (Simrit), Machine Design: New surface-inspection techniques improve hydraulic cylinder rods and seals — [otwórz](https://www.machinedesign.com/news/new-surface-inspection-techniques-improve-hydraulic-cylinder-rods-and-seals)  
  potwierdza: szczyty ścierają uszczelnienie, rowki trzymają film olejowy
- SKF: Hydraulic seals (katalog) — [otwórz](https://cdn.skfmediahub.skf.com/api/public/09d1d840c2d1f94d/pdf_preview_medium/09d1d840c2d1f94d_pdf_preview_medium.pdf)  
  potwierdza: tłoczysko Rz 0,4–2,5 µm; powierzchnie spoczynkowe Ra do 0,8 µm
- Trelleborg Sealing Solutions: Introduction to counter surfaces (whitepaper) — [otwórz](https://www.trelleborg.com/seals/-/media/tss-media-repository/tss_website/services-and-tools/technical-library/whitepapers/introduction-to-counter-surfaces-whitepaper_en.pdf?rev=-1)  
  potwierdza: tłoczysko chromowane Rz, Rpk, Rvk i Rmr
- Universität Stuttgart, IMA: Optimal Shaft Counterfaces for Radial Shaft Seals — Plunge Grinding (IMA-TechSheet 104170) — [otwórz](https://www.ima.uni-stuttgart.de/dokumente/forschung/dichtungstechnik/dienstleistungen/en/104170en.pdf)  
  potwierdza: czop pod uszczelniacz: wartości DIN i IMA, skutki zbyt gładkiej i zbyt chropowatej powierzchni, skręt śladów
- J. Czarnigowski (Politechnika Lubelska): Podstawy konstrukcji maszyn, wykład 13: Połączenia wciskowe — [otwórz](https://wm.pollub.pl/fcp/8PREgARcJNScXKxEMUA9DAmltVyVUFDFqUVJWazkALV96cypSPhRaWXI0D1ZUShtGPlY7MRk8VhIgXFdYVmsjBzRWKw/_global/public/wm/files/65/attachment/3128wyklad-13-polaczenia-wciskowe.pdf)  
  potwierdza: wcisk zmniejszony o wygładzenie nierówności, połączenie skurczowe
- B. N. J. Persson: Influence of Surface Roughness on Press Fits (Tribology Letters 2022) — [otwórz](https://ouci.dntb.gov.ua/works/4KB61Vq7)  
  potwierdza: DIN 7190 — 0,8 Rz w wydaniu 2001, 0,4 Rz w wydaniu 2017

**Do sprawdzenia**

- [ ] Wartości liczbowe zgodne ze źródłami (11 miejsc):
  - Po starciu 2 µm gładzona leży już na większości powierzchni i nadal ma rowki na olej.
  - Tabela: gładź, osobowe · 0,15–0,40 · — · Rpk do 0,2; Rvk 1,4–1,8
  - Tabela: tłoczysko, SKF · 0,05–0,3 · 0,4–2,5 · Rmr 50–95%, c = 0,5 Rz
  - Tabela: tłoczysko, Trell. · 0,05–0,4 · 0,6–2,0 · Rpk do 0,4; Rvk do 0,8
  - Tabela: czop, DIN · 0,2–0,8 · 1–5 · Rmax poniżej 6,3 µm
  - Tabela: czop, IMA · 0,4–0,7 · 2,5–5 · falistość Wt poniżej 1 µm
  - Przykład (wartości przyjęte do rachunku): wcisk zmierzony 30 µm, wał i piasta po Rz 6,3 µm.
  - Zostaje 25 µm, a według starszego wydania 20 µm.
  - Po toczeniu na Rz 16 µm strata wynosi 12,8 albo 25,6 µm, czyli w gorszym przypadku prawie cały wcisk.
  - W zestawieniu z Politechniki Opolskiej granica zmęczenia wynosiła 775 MPa dla powierzchni polerowanej i 690 MPa dla szlifowanej.
  - Przy chropowatości Ra 2,5–5 µm ważniejsze od samej wysokości stają się naprężenia własne i struktura materiału.
- [ ] Stanowcze sformułowania — czy źródło je potwierdza, czy złagodzić (1 zdanie):
  - Podpis: Przykładowe wartości z katalogów i zaleceń; zawsze sprawdź katalog swojego uszczelnienia
- [ ] Wzory (2): oznaczenia i jednostki jak w źródle, przykład liczbowy przeliczony.
- [ ] Rysunki (2): zgodne z tekstem, oznaczenia jak w treści.
- [ ] Język: zrozumiały dla operatora, bez skrótów bez objaśnienia.
- [ ] **Decyzja:** na końcu artykułu „Oznacz jako sprawdzony” (tryb edycji) albo uwagi do poprawy.
