# Przegląd szkiców — Mocowanie

Plik generowany: `npm run przeglad:szkice`. Artykułów w stanie „szkic”: 6. Spis i instrukcja: [README](README.md).

### Oprawki do narzędzi z chwytem walcowym

[Strona](https://gcat.pl/technologia/mocowanie/oprawki-narzedziowe) · [Edytor](https://gcat.pl/edytor/technologia/mocowanie/oprawki-narzedziowe) · dodano 2026-11-29 · poziom 2

**Źródła (8)**

- Sandvik Coromant: Chuck selection — porównanie oprawek hydraulicznych, termokurczliwych, mechanicznych, ER i Weldon (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-us/knowledge/machine-tooling-solutions/tooling-considerations/chuck-selection)  
  potwierdza: tabela: pewność trzymania i przenoszenie momentu — hydrauliczna i termokurczliwa bardzo dobre, mechaniczna dobre, ER dopuszczalne, Weldon bardzo dobre; termokurczliwa — dobry dostęp, małe bicie, średnia do dużej siła za…
- Sandvik Coromant: CoroChuck® 930 — oprawka hydrauliczna wysokiej dokładności (strona produktu) — [otwórz](https://www.sandvik.coromant.com/en-gb/tools/tooling-systems/machining-centres-tooling/corochuck-930)  
  potwierdza: oprawka hydrauliczna zaciskana kluczem dynamometrycznym, bicie poniżej 4 µm przy 2,5 × DC
- Seco Tools: Tool Holders provide the vital link to Machining productivity (artykuł producenta) (11/2019) — [otwórz](https://www.secotools.com/article/109981)  
  potwierdza: Weldon — sztywna, duży moment, do frezowania zgrubnego, bez dokładnej współosiowości, z natury niewyważona; ER — do lekkiego frezowania i wiercenia, precyzyjne poniżej 5 µm na końcu narzędzia; hydrauliczna — smukła, mał…
- REGO-FIX: ER standard collets — DIN 6499-B / ISO 15488 (strona produktu) — [otwórz](https://us.rego-fix.com/en/products/collets/standard?system=ER)  
  potwierdza: DIN 6499-B / ISO 15488, zakres zacisku 1 mm, bicie tulejki standardowej 10 µm; nie zaciskać chwytu większego od zakresu (⌀12,2 mm w tulejce 12–11 mm), chwyt wsunięty co najmniej na 2/3 długości tulejki
- Kennametal: ER Standard Collets • Metric (karta produktu 11ER010M) — [otwórz](https://kennametal.com/hu/en/products/p.er-standard-collets-metric.1025778.html)  
  potwierdza: zakres zacisku ER8 i ER11 0,5 mm, ER16–ER40 1 mm
- SCHUNK: WELDON end mill holders (strona produktu) — [otwórz](https://schunk.com/de/en/tools/toolholder-quickfinder/weldon/c/PGR_4928)  
  potwierdza: chwyt walcowy z boczną płaszczyzną wg DIN 1835 B i DIN 6535 HB, śruba zaciskowa nie pozwala narzędziu obrócić się ani wysunąć
- ISCAR: Shrink fit — Induction Heating Unit (strona katalogu, PDF) — [otwórz](https://www.iscar.com/eCatalog/Ecat/datafileENM/INFO/2328.pdf)  
  potwierdza: chwyt h6; zakres węglik 3–32 mm, HSS i stal 6–32 mm; rozszerzanie ok. 5–12 s, chłodzenie ok. 30–90 s
- Sandvik Coromant: Milling troubleshooting — drgania, bicie, zużycie (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-gb/knowledge/milling/troubleshooting-milling)  
  potwierdza: bicie narzędzia: zmniejszyć poniżej 0,02 mm, sprawdzić uchwyt i tulejkę

**Do sprawdzenia**

- [ ] Wartości liczbowe zgodne ze źródłami (11 miejsc):
  - Tulejki ER (DIN 6499, ISO 15488) zaciskają chwyt w zakresie 1 mm, na przykład 11–12 mm; w ER8 i ER11 zakres wynosi 0,5 mm (REGO-FIX, Kennametal).
  - Seco Tools podaje dla precyzyjnych oprawek ER bicie poniżej 5 µm na końcu narzędzia, a REGO-FIX dla swojej tulejki standardowej 10 µm.
  - Sandvik Coromant podaje dla oprawki CoroChuck 930 bicie poniżej 4 µm, mierzone w odległości 2,5 średnicy narzędzia.
  - Seco Tools podaje bicie 3 µm przy 3 × D, dużą siłę zacisku i dobre wyważenie, a smukła końcówka daje dostęp do wąskich miejsc.
  - Wymiana trwa dłużej: dla nagrzewnicy ISCAR rozszerzanie zajmuje 5–12 s, a chłodzenie 30–90 s.
  - Tabela: Hydrauliczna · wysoka · < 4 µm przy 2,5 × D (CoroChuck 930) · rozwiercanie, wiercenie, lekkie frezowanie
  - Tabela: Termokurczliwa · wysoka · 3 µm przy 3 × D · wykańczanie, wąskie miejsca, produkcja
  - Tabela: Tulejkowa ER · dopuszczalna · < 5 µm (precyzyjna) · wiercenie, lekkie frezowanie
  - Seco Tools podaje dla dobrej oprawki wyważenie G2,5 przy 25 000 obr/min.
  - REGO-FIX: chwytu ⌀12,2 mm nie zaciska się w tulejce 11–12 mm, tylko w następnej.
  - Sandvik Coromant zaleca przy frezowaniu bicie poniżej 0,02 mm.
- [ ] Rysunki (1): zgodne z tekstem, oznaczenia jak w treści.
- [ ] Język: zrozumiały dla operatora, bez skrótów bez objaśnienia.
- [ ] **Decyzja:** w edytorze pole „Stan” → „Sprawdzony” i „Opublikuj” — albo uwagi do poprawy.

### Złącza oprawki z wrzecionem

[Strona](https://gcat.pl/technologia/mocowanie/zlacza-wrzeciona) · [Edytor](https://gcat.pl/edytor/technologia/mocowanie/zlacza-wrzeciona) · dodano 2026-11-29 · poziom 2

**Źródła (7)**

- Sandvik Coromant (Machinery): Interface choice — moment i zginanie w złączach wrzeciono–oprawka (artykuł w Machinery na podstawie materiałów Sandvik Coromant) — [otwórz](https://www.machinery.co.uk/content/features/interface-choice)  
  potwierdza: stożek 7:24 od 1927 r., w latach 60. rowek chwytaka i trzpień, odmiany MAS-BT, ISO/DIN, CAT-V; wady 7:24 — mała sztywność na zginanie i ograniczone obroty z powodu małej siły zacisku trzpieniem i braku styku czoła; BIG-…
- Sandvik Coromant: Coromant Capto® system – the original (folder) (2010.06) — [otwórz](https://cdn2.sandvik.coromant.com/files/a53b485b-be0f-019d-8100-3f0d1619b9fa/41a1ea28-68bd-444e-a71d-7442975ae940/c-2940-133.pdf)  
  potwierdza: porównanie złączy: 7:24 (ISO 7388/1, DIN 69871) — trzpień i zabieraki; HSK-A — stożek 1:10 ze stykiem czoła, cięgno, zabieraki; Capto — stożek 1:20 ze stykiem czoła, samohamowny, moment przenosi wielokąt, gwintowany otw…
- Meusburger: Tool holder standards — SK (ISO 7388-1/-2), HSK (ISO 12164), PSC (ISO 26623) (strona producenta) — [otwórz](https://www.meusburger.com/da-dk/tool-holders-overview-of-the-most-important-connections)  
  potwierdza: SK wg ISO 7388-1 (dawniej DIN 69871), BT wg ISO 7388-2 (dawniej JIS B 6339) różni się m.in. kołnierzem, rowkiem chwytaka i rowkami zabieraków; zacisk zawsze przez trzpień, gniazdo centruje stożek bez styku czoła; wielko…
- ISO: ISO 12164-1 — Hollow taper interface with flange contact surface — Part 1: Shanks — Dimensions — [otwórz](https://knowledge.bsigroup.com/products/hollow-taper-interface-with-flange-contact-surface-shanks-dimensions)  
  potwierdza: HSK forma A z rowkowanym kołnierzem do automatycznej wymiany, forma C bez rowka do wymiany ręcznej; moment przez zabieraki na końcu chwytu i tarcie
- DIN: DIN 69893-5 — Kegel-Hohlschäfte mit Plananlage — Teil 5: Form E — Maße und Ausführung (2024-05) — [otwórz](https://www.din.de/en/getting-involved/standards-committees/fws/publications/wdc-beuth:din21:378149482)  
  potwierdza: HSK forma E do szybkoobrotowych wrzecion, moment przenoszony tarciem, wymiana automatyczna
- ISCAR: HSK DIN 69893 (ISO 12164-1) — wymiary chwytów HSK-A i zalety styku stożka i czoła (strona katalogu, PDF) — [otwórz](https://www.iscar.com/eCatalog/Ecat/datafileENM/INFO/1352.pdf)  
  potwierdza: wielkości HSK-A 40, 50, 63, 80, 100 (średnica kołnierza d1); styk stożka i czoła, do obróbki szybkościowej, małe bicie, duża sztywność
- ISO: ISO 26623-1 — Polygonal taper interface with flange contact surface — Part 1: Dimensions and designation of shanks (2020 (wydanie 3)) — [otwórz](https://www.iso.org/standard/72968.html)  
  potwierdza: stożek wielokątny ze stykiem czoła, kołnierz z rowkiem do automatycznej wymiany; zacisk segmentami w rowku albo śrubą centralną; moment przenoszony kształtem

**Do sprawdzenia**

- [ ] Wartości liczbowe zgodne ze źródłami (9 miejsc):
  - Meusburger podaje, że SK opisuje ISO 7388-1 (dawniej DIN 69871), a BT — ISO 7388-2 (dawniej JIS B 6339).
  - ISO 12164-1 opisuje stożek wydrążony 1:10 z kołnierzem, który styka się czołem z wrzecionem.
  - Forma E (DIN 69893-5) przenosi moment tylko tarciem i jest przeznaczona do wrzecion szybkoobrotowych.
  - ISO 26623-1 opisuje stożek wielokątny z kołnierzem stykającym się czołem.
  - Podpis: Złącza według Sandvik Coromant, ISO 12164-1, DIN 69893-5 i ISO 26623-1
  - Tabela: HSK-A (ISO 12164-1) · 1:10, wydrążony · tak · zabieraki i tarcie · cięgno, segmenty
  - Tabela: HSK-E (DIN 69893-5) · 1:10, wydrążony · tak · tarcie · cięgno
  - Tabela: Capto (ISO 26623-1) · 1:20, wielokąt · tak · kształt · segmenty albo śruba
  - Capto C6 przeniosło moment 2,29 razy większy niż HSK-A 63, a sztywność złącza na zginanie była 1,65 razy większa.
- [ ] Rysunki (1): zgodne z tekstem, oznaczenia jak w treści.
- [ ] Język: zrozumiały dla operatora, bez skrótów bez objaśnienia.
- [ ] **Decyzja:** w edytorze pole „Stan” → „Sprawdzony” i „Opublikuj” — albo uwagi do poprawy.

### Bicie i wysięg narzędzia

[Strona](https://gcat.pl/technologia/mocowanie/bicie-i-wysieg) · [Edytor](https://gcat.pl/edytor/technologia/mocowanie/bicie-i-wysieg) · dodano 2026-11-29 · poziom 2

**Źródła (9)**

- BIG DAISHOWA: The One Tenth = 10% Rule and the Effects of Runout (artykuł producenta) — [otwórz](https://www.bigdaishowa.com/node/1498)  
  potwierdza: przy biciu jedno ostrze pracuje więcej, pozostałe mniej — frez sześcioostrzowy pracuje jak trzyostrzowy; węglik bardziej wrażliwy niż HSS; zasada: 0,0001″ bicia zmienia trwałość o ok. 10%; przy narzędziach 3/4″ i większ…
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
  potwierdza: od wysięgu 4 × D skłonność do drgań rośnie; najkrótsze narzędzie
- Sandvik Coromant: Turning application guide — największy zalecany wysięg wytaczaków stalowych, węglikowych i tłumionych (strona producenta) — [otwórz](https://www.sandvik.coromant.com/en-gb/turning-appl-guide)  
  potwierdza: wytaczak węglikowy ma ok. 2,5 razy większą sztywność statyczną niż stalowy przy tym samym wysięgu; największy wysięg przy toczeniu: stalowy 4 × BD, węglikowy 6 × BD

**Do sprawdzenia**

- [ ] Wartości liczbowe zgodne ze źródłami (11 miejsc):
  - BIG DAISHOWA podaje zasadę doświadczalną: każde 0,0001″ (ok. 2,5 µm) bicia zmienia trwałość o około 10%.
  - W próbie tego producenta frez z węglika ⌀10 mm o 4 ostrzach po zmniejszeniu bicia z 0,0006″ do 0,00008″ (z ok. 15 do ok. 2 µm) przeszedł drogę dłuższą o około 30%.
  - Sandvik Coromant zaleca przy frezowaniu bicie poniżej 0,02 mm.
  - Sandvik Coromant podaje, że od wysięgu około 4 × D skłonność do drgań wyraźnie rośnie.
  - Według Sandvik Coromant wytaczak z węglika ma około 2,5 razy większą sztywność statyczną niż stalowy przy tym samym wysięgu.
  - Dlatego przy toczeniu wewnętrznym stalowy wytaczak pracuje do wysięgu 4 × BD, a węglikowy do 6 × BD.
  - Przykłady Mitsubishi Materials: frez HSS ugina się o 0,2 mm, a wysięg rośnie dwa razy.
  - Frez z węglika ugina się o 25 µm, a średnica rośnie dwa razy.
  - Przykład z wartościami przyjętymi do rachunku: frez ⌀10 mm z wysięgiem 30 mm trzeba wysunąć do 40 mm.
  - Drugi wariant to frez ⌀12 mm z wysięgiem 40 mm.
  - Podpis: Frez ⌀10 mm wysunięty z 30 do 40 mm; Frez ⌀12 mm z wysięgiem 40 mm
- [ ] Wzory (4): oznaczenia i jednostki jak w źródle, przykład liczbowy przeliczony.
- [ ] Rysunki (1): zgodne z tekstem, oznaczenia jak w treści.
- [ ] Język: zrozumiały dla operatora, bez skrótów bez objaśnienia.
- [ ] **Decyzja:** w edytorze pole „Stan” → „Sprawdzony” i „Opublikuj” — albo uwagi do poprawy.

### Uchwyty tokarskie, tuleje zaciskowe i kieł

[Strona](https://gcat.pl/technologia/mocowanie/uchwyty-tokarskie-i-kiel) · [Edytor](https://gcat.pl/edytor/technologia/mocowanie/uchwyty-tokarskie-i-kiel) · dodano 2026-11-29 · poziom 2

**Źródła (11)**

- M. Minton, M. Sullivan (ATS Workholding), Modern Machine Shop: When To Use A Collet Chuck — [otwórz](https://mmsonline.com/articles/when-to-use-a-collet-chuck)  
  potwierdza: uchwyt trzyszczękowy z napędem to standard tokarki CNC; siła odśrodkowa rośnie z kwadratem obrotów i odciąga szczęki, w uchwycie tulejkowym nie ma istotnego wpływu; szczęki miękkie powtarzają 0,0006–0,0012″ TIR, uchwyt…
- CNCCookbook: Lathe Workholding — porównanie uchwytów (dokładność, powtarzalność, wygoda) — [otwórz](https://s3.amazonaws.com/s3.cnccookbook.com/MTLatheHolding.htm)  
  potwierdza: uchwyt trzyszczękowy ze szczękami twardymi — mała dokładność i powtarzalność, duża wygoda; ze szczękami miękkimi — duża dokładność i powtarzalność; przy szczękach twardych całą obróbkę w jednym zamocowaniu
- Modern Machine Shop: Accurately Mounting Jaws On Three-Jaw Chucks — [otwórz](https://mmsonline.com/columns/accurately-mounting-jaws-on-three-jaw-chucks)  
  potwierdza: szczęki ustawia się tak, żeby zaciskały przedmiot w połowie skoku; przy szczękach miękkich trzeba uwzględnić materiał zdjęty przy ich toczeniu
- Haas Automation: HJB Jaw Boring Ring — technical details (PDF) — [otwórz](https://www.haascnc.com/content/dam/haascnc/ecommerce-assets/linedrawings/lathe_workholding/lathe-boring-rings/technical-details/(05-0510%20to%2005-0515)%20HJB%20jaw%20boring%20ring%20tech%20details.pdf)  
  potwierdza: pierścień do toczenia szczęk miękkich; zacisk zewnętrzny i wewnętrzny, dokładne ustawienie szczęk
- SCHUNK: ROTA-G — Montage- und Betriebsanleitung (instrukcja uchwytu ręcznego): siła zacisku i siła odśrodkowa wg VDI 3106 — [otwórz](https://www.manualslib.de/manual/838898/Schunk-Rota-G.html?page=14)  
  potwierdza: Fsp = Fspz · Sz, Fsp0 = Ssp · (Fsp ± Fc), Fc = ΣMc · (π · n / 30)², Mc = mB · rs; Sz ≥ 1,5 i Ssp ≥ 1,5 wg VDI 3106; + przy zacisku z zewnątrz, − od wewnątrz; Fsp0 nie większa od siły wybitej na uchwycie; przykład 3000 N…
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
- Haas Automation: M21 / M22 Tailstock Advance/Retract (Optional) — opis kodu M tokarki — [otwórz](https://www.haascnc.com/service/codes-settings.type=mcode.machine=lathe.value=M21.html)  
  potwierdza: M21 i M22 — konik do przodu i do tyłu (opcja); nie używać M21, gdy konik ustawiono ręcznie, bo odjedzie i wróci, a przedmiot może wypaść; docisk ustawia się na zaworach albo w ustawieniu maszyny

**Do sprawdzenia**

- [ ] Wartości liczbowe zgodne ze źródłami (9 miejsc):
  - ATS Workholding podaje dla nich powtarzalność 0,0006–0,0012″ (ok. 15–30 µm).
  - Według instrukcji OPTIMUM norma DIN EN 1550 dopuszcza siłę odśrodkową najwyżej 67% siły zacisku na postoju.
  - W przykładzie tej instrukcji uchwyt ⌀125 mm zaciska 17 kN na postoju.
  - Przy 3800 obr/min siła odśrodkowa szczęk wynosi 4,4 kN, więc zostaje 12,6 kN.
  - Siła odśrodkowa nie ma w nim istotnego wpływu, a powtarzalność wynosi według ATS Workholding 0,0005″ (ok. 13 µm) albo lepiej.
  - Tuleja zaciska tylko wąski zakres średnic, więc uchwyt tulejkowy pasuje do wałków do ok. 3″ (76 mm) i do pręta z podajnika.
  - Kennametal podaje regułę 3–5:1 dla toczenia wzdłużnego bez podparcia.
  - Przykład z instrukcji SCHUNK: siła skrawania 3000 N, suma momentów odśrodkowych 2,668 kg·m, obroty 1200 obr/min, zacisk z zewnątrz.
  - Powyżej L/D około 2,5–5 wałek ugina się pod siłą skrawania.
- [ ] Wzory (2): oznaczenia i jednostki jak w źródle, przykład liczbowy przeliczony.
- [ ] Rysunki (1): zgodne z tekstem, oznaczenia jak w treści.
- [ ] Język: zrozumiały dla operatora, bez skrótów bez objaśnienia.
- [ ] **Decyzja:** w edytorze pole „Stan” → „Sprawdzony” i „Opublikuj” — albo uwagi do poprawy.

### Imadło maszynowe

[Strona](https://gcat.pl/technologia/mocowanie/imadlo-maszynowe) · [Edytor](https://gcat.pl/edytor/technologia/mocowanie/imadlo-maszynowe) · dodano 2026-12-08 · poziom 1

**Źródła (8)**

- Kurt Workholding: HDL6 Operating Instruction Manual — płyty szczęk (instrukcja producenta, pobrana z Haas) — [otwórz](https://www.haascnc.com/content/dam/haascnc/ecommerce-assets/setup-manuals/Kurt-HDL6_Manual_2024-05-10.pdf)  
  potwierdza: zawsze mocować przez płyty szczęk; bez nich uszkadza się powierzchnię szczęk, co obniża dokładność i powtarzalność
- Kurt Workholding: DL640 Operating Instructions — zasady mocowania w imadle (instrukcja producenta, manualslib) — [otwórz](https://www.manualslib.com/manual/1019572/Kurt-Dl640.html?page=14)  
  potwierdza: mocować naprzeciw siebie albo z przekładką; tylko rękojeść z kompletu albo klucz dynamometryczny; bez przedłużek i młotka; przy podkładkach dół przedmiotu na wysokości górnej powierzchni szczęki ruchomej albo niżej, ina…
- Kurt Workholding: 3400V Series Vise — tabela siły mocowania od momentu na rękojeści, mocowanie jednostronne (instrukcja producenta) — [otwórz](https://manuals.online/kurt/control-system/3400v-series/instruction-manual/1trjg)  
  potwierdza: tabela siły mocowania od momentu na rękojeści: 40 ft-lb — 4673 lb, 60 ft-lb — 7500 lb; przy mocowaniu jednostronnym przedmiot zastępczy po drugiej stronie; gdy potrzeba większej siły — większe imadło
- CIMCO: CNC Book, Project 1: Install Vise — ustawienie imadła równolegle do osi X czujnikiem (podręcznik) — [otwórz](https://www.cimco.com/docs/cncbook/en/AppxA_Project01.html)  
  potwierdza: lewa śruba mocno, prawa lekko; czujnik na szczęce stałej, przejazd w X, stukanie gumowym młotkiem; dokręcić prawą, potem lewą, sprawdzić ponownie
- Travers Tool: How to tram a vise on your milling machine (poradnik dystrybutora) — [otwórz](https://solutions.travers.com/how-to-tram-a-vise-on-your-milling-machine)  
  potwierdza: po dokręceniu ponownie przejechać czujnikiem wzdłuż szczęki i sprawdzić, czy imadło się nie przesunęło
- Carr Lane Mfg.: Guide To Calculating Clamping Force — przykład z tarciem, współczynnik bezpieczeństwa (strona producenta) — [otwórz](https://www.carrlane.com/engineering-resources/fixture-design-priciples/clamping-force)  
  potwierdza: przypadek bez oparć — całą siłę skrawania przenosi tarcie; μ = 0,19; współczynnik bezpieczeństwa 2:1; zbyt duża siła szkodzi tak jak zbyt mała
- Enerpac: Workholding Clamping Cylinders — obliczanie siły mocowania z siły skrawania i tarcia (strona producenta) — [otwórz](https://www.enerpac.com/en-US/resources/education/workholding-clamping-cylinders)  
  potwierdza: siła mocowania z siły skrawania i współczynnika tarcia; k = 0,12 dla aluminium w chłodziwie; współczynnik bezpieczeństwa 1,5
- Carr Lane Mfg.: Guide To Locating & Clamping Principles — stopnie swobody, bazowanie 3-2-1, zasady mocowania (strona producenta) — [otwórz](https://www.carrlane.com/engineering-resources/fixture-design-principles/locating-clamping-principles)  
  potwierdza: siły skrawania mają iść w oparcia, a docisk w stronę oparć albo najmocniejszej części przyrządu

**Do sprawdzenia**

- [ ] Wartości liczbowe zgodne ze źródłami (5 miejsc):
  - W tabeli Kurt dla imadeł 3400V moment 40 ft-lb (ok. 54 Nm) daje 4673 lb (ok. 20,8 kN).
  - Moment 60 ft-lb (ok. 81 Nm) daje 7500 lb (ok. 33,4 kN).
  - Przykład (wartości przyjęte do rachunku): siła skrawania Fs = 1500 N, współczynnik bezpieczeństwa S = 2 jak u Carr Lane.
  - Imadło 3400V daje ok. 20,8 kN przy 54 Nm.
  - Tam potrzeba ok. 81 Nm albo zmiany ustawienia.
- [ ] Stanowcze sformułowania — czy źródło je potwierdza, czy złagodzić (1 zdanie):
  - Kurt Workholding zaleca mocować zawsze przez płyty szczęk.
- [ ] Wzory (3): oznaczenia i jednostki jak w źródle, przykład liczbowy przeliczony.
- [ ] Rysunki (2): zgodne z tekstem, oznaczenia jak w treści.
- [ ] Język: zrozumiały dla operatora, bez skrótów bez objaśnienia.
- [ ] **Decyzja:** w edytorze pole „Stan” → „Sprawdzony” i „Opublikuj” — albo uwagi do poprawy.

### Bazowanie i mocowanie przedmiotu

[Strona](https://gcat.pl/technologia/mocowanie/bazowanie-i-mocowanie-przedmiotu) · [Edytor](https://gcat.pl/edytor/technologia/mocowanie/bazowanie-i-mocowanie-przedmiotu) · dodano 2026-12-08 · poziom 2

**Źródła (8)**

- Carr Lane Mfg.: Guide To Locating & Clamping Principles — stopnie swobody, bazowanie 3-2-1, zasady mocowania (strona producenta) — [otwórz](https://www.carrlane.com/engineering-resources/fixture-design-principles/locating-clamping-principles)  
  potwierdza: 12 stopni swobody; 3 podpory na płaszczyźnie głównej, 2 oparcia na drugiej, 1 na końcu — razem 9 stopni, pozostałe 3 blokuje docisk; oparcia na powierzchniach obrobionych, jak najdalej od siebie, bez nadmiarowego bazowa…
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
- Schmalz: Theoretical Holding Force of a Suction Cup — współczynniki tarcia i bezpieczeństwa (strona producenta) — [otwórz](https://www.schmalz.com/en/vacuum-knowledge/the-vacuum-system-and-its-components/system-design-calculation-example/theoretical-holding-force-of-a-suction-cup)  
  potwierdza: μ 0,2–0,3 dla powierzchni mokrych, 0,1–0,3 dla naoliwionych; sprawdzić próbą; współczynnik bezpieczeństwa co najmniej 1,5, przy naoliwionych 2,0 lub więcej

**Do sprawdzenia**

- [ ] Wartości liczbowe zgodne ze źródłami (14 miejsc):
  - Ten artykuł opisuje zasadę 3-2-1 i mocowania inne niż imadło.
  - Zasada 3-2-1.
  - Między oparciem a kostką został zadzior δ = 0,05 mm.
  - Oparcia bazy B stoją w odległości L, a kostka ma długość l = 80 mm.
  - Podpis: Oparcia 12 mm od siebie; Oparcia 60 mm od siebie
  - Zasada 3-2-1 w imadle.
  - Siła ścinająca, która opiera się sile skrawania w bok, wynosi tylko 15–30% tej wartości.
  - Na poziomie morza daje to do ok. 14 psi (ok. 0,1 MPa).
  - Przykład (wartości przyjęte do rachunku): płyta aluminiowa 200 × 150 mm, podciśnienie 0,08 MPa, chłodziwo.
  - Według Schmalz dla powierzchni mokrych μ = 0,2–0,3, a współczynnik bezpieczeństwa przy powierzchniach naoliwionych to co najmniej 2.
  - Docisk 2400 N daje tylko 240 N w bok.
  - Dla porównania płyta magnetyczna: karta MPI podaje 160 N/cm².
  - Przedmiot stalowy 100 × 50 mm, czyli 50 cm², daje 8000 N prostopadle do płyty.
  - Według SAV w bok zostaje 15–30%, czyli 1200–2400 N.
- [ ] Wzory (3): oznaczenia i jednostki jak w źródle, przykład liczbowy przeliczony.
- [ ] Rysunki (2): zgodne z tekstem, oznaczenia jak w treści.
- [ ] Język: zrozumiały dla operatora, bez skrótów bez objaśnienia.
- [ ] **Decyzja:** w edytorze pole „Stan” → „Sprawdzony” i „Opublikuj” — albo uwagi do poprawy.
