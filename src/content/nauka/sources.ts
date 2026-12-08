/*
  Bibliografia techniczna kursu. Lekcje odwołują się do pozycji po `id`.
  W lekcji: `where` — co dokładnie źródło potwierdza, `loc` — rozdział i strona,
  `url` — odnośnik do konkretnej strony, jeśli inny niż dokumentu.
  Uzupełniając listę: podawaj wydanie i numer dokumentu, z którego faktycznie korzystasz.
  Pola, których nie potwierdzono, zostają puste. Strona pomija wtedy wiersz „Miejsce”,
  a braki wylicza `npm run audit:nauka` (sekcja „do uzupełnienia”).
  `note` widzi czytelnik (zastrzeżenie, np. „maszyny Haas — nie dowolny Fanuc”),
  `internal` — tylko redakcja (stan prac, skąd mamy dokument); strona go nie pokazuje.
*/

export interface Source {
  id: string;
  /** krótka nazwa na liście źródeł lekcji */
  short: string;
  /** autor albo producent */
  author: string;
  title: string;
  /** wydanie / wersja dokumentu, np. „10/2015” */
  edition?: string;
  /** numer dokumentu producenta, np. „6FC5398-1BP40-5BA3” */
  number?: string;
  /** sterowanie i język, których dotyczy źródło */
  control?: string;
  url?: string;
  /** data dostępu do źródła internetowego */
  accessed?: string;
  /** zastrzeżenie dla czytelnika — jedno krótkie zdanie, pokazywane przy każdym odwołaniu */
  note?: string;
  /** notatka redakcyjna (stan prac, czego nie potwierdzono) — nie trafia na stronę */
  internal?: string;
}

export const sources: Record<string, Source> = {
  iso841: {
    id: "iso841", short: "ISO 841", author: "ISO",
    title: "ISO 841 — Industrial automation systems and integration. Numerical control of machines. Coordinate system and motion nomenclature",
    edition: "2001",
  },
  fanuc: {
    id: "fanuc", short: "FANUC — instrukcja obsługi", author: "FANUC",
    title: "Series 0i-MODEL F — Operation and Maintenance Handbook (modele 0i-TF i 0i-MF)",
    edition: "01, 10/2016", number: "B-64607EN/01",
    control: "Fanuc 0i-F, kody ISO; tokarka w systemie A. Instrukcja nie wymienia 0i-F Plus — nowsze wersje sterowania mogą się różnić",
    note: "Zestawienie kodów, formatu programu, parametrów i alarmów, a nie opis cykli. Szczegóły: OPERATOR'S MANUAL B-64604EN i PARAMETER MANUAL B-64610EN.",
    internal: "Zakres: rozdz. 3 (tabele kodów G), 4 (format programu), 7 (parametry), 8 (alarmy). Część tokarska B-64604EN-1, frezarska B-64604EN-2. Miejsca (strony) dla lekcji i kart bez wpisanej strony do uzupełnienia.",
  },
  sinumerik: {
    id: "sinumerik", short: "SINUMERIK — Podstawy programowania", author: "Siemens",
    title: "SINUMERIK 840D sl / 828D — Programming Manual, Fundamentals",
    edition: "10/2015", number: "6FC5398-1BP40-5BA3",
    control: "język natywny Siemensa; inne wersje sterowania mogą się różnić",
  },
  "sinumerik-iso-t": {
    id: "sinumerik-iso-t", short: "SINUMERIK — ISO Turning", author: "Siemens",
    title: "SINUMERIK 840D sl / 828D — ISO Turning",
    edition: "02/2012, oprogramowanie 4.5", number: "6FC5398-5BP40-3BA0",
    control: "tryb ISO na tokarce",
  },
  "sinumerik-cycles": {
    id: "sinumerik-cycles", short: "SINUMERIK — Cykle", author: "Siemens",
    title: "SINUMERIK 840D/840Di/810D/FM-NC — Programming Guide, Cycles (PGZ)",
    edition: "04/2000",
    control: "cykle języka natywnego (starsza składnia)",
    url: "https://cache.industry.siemens.com/dl/files/500/109439500/att_829866/v1/PGZ_0400_en.pdf",
    accessed: "10/2026",
  },
  "sinumerik-iso-m": {
    id: "sinumerik-iso-m", short: "SINUMERIK — ISO Milling", author: "Siemens",
    title: "SINUMERIK 840D sl / 828D — ISO Milling, Programming Manual",
    edition: "02/2012", number: "6FC5398-7BP40-3BA0",
    control: "tryb ISO na frezarce",
    url: "https://cache.industry.siemens.com/dl/files/169/65711169/att_76738/v1/PGM_0212_fr_fr-FR.pdf",
    accessed: "10/2026",
    note: "Link prowadzi do wersji francuskiej.",
    internal: "W audycie sprawdzono spis treści (istnienie funkcji), nie treść rozdziałów.",
  },
  "sinumerik-cycles-2006": {
    id: "sinumerik-cycles-2006", short: "SINUMERIK — Cykle (2006)", author: "Siemens",
    title: "SINUMERIK 840D sl/840D/840Di sl/840Di/810D — Cycles, Programming Manual",
    edition: "04/2006",
    control: "cykle języka natywnego; zestaw parametrów zależy od wersji oprogramowania",
  },
  "sinumerik-one": {
    id: "sinumerik-one", short: "SINUMERIK ONE — programowanie NC", author: "Siemens",
    title: "SINUMERIK ONE — NC programming, Programming Manual",
    edition: "03/2025",
    control: "język natywny Siemensa",
    note: "Te same funkcje opisują instrukcje 808D/828D/840D sl.",
    internal: "Numer dokumentu do uzupełnienia.",
  },
  "haas-basic": {
    id: "haas-basic", short: "Haas — Basic Mill Operator", author: "Haas Automation (Haas Factory Outlet)",
    title: "Basic Mill Operator Hand Out, ver. C — materiały szkoleniowe operatora frezarki",
    control: "sterowanie Haas — nazwy pól i układ ekranów innych sterowań mogą się różnić",
    url: "https://www.haascnc.com/content/dam/haascnc/hfo-microsite/hfo-allendale/training-documents/Basic_Mill_Operator_Hand_Out_verC.pdf", accessed: "10/2026",
  },
  "haas-workbook": {
    id: "haas-workbook", short: "Haas — Mill Programming Workbook", author: "Haas Automation",
    title: "Mill Programming Workbook (frezarki VF/EC)",
    control: "maszyny Haas — nie dowolny Fanuc",
    note: "Strony: drukowana / PDF.",
    internal: "Dokument w materiałach projektu (145 stron PDF). Data w nagłówku wydruku nie jest datą wydania.",
  },
  kuryjanski: {
    id: "kuryjanski", short: "Kuryjański, Obróbka skrawaniem i obrabiarki", author: "R. Kuryjański",
    title: "Obróbka skrawaniem i obrabiarki, Politechnika Warszawska, Warszawa",
    edition: "2011", number: "ISBN 83-89703-72-6",
    note: "Strony — numeracja drukowana.",
    internal: "Dokument w materiałach projektu (raport #80, S1).",
  },
  storch: {
    id: "storch", short: "Storch, Podstawy obróbki skrawaniem", author: "B. Storch",
    title: "Podstawy obróbki skrawaniem",
    internal: "Dokument w materiałach projektu (raport #80, S2). Wydania nie potwierdzono.",
  },
  jemielniak: {
    id: "jemielniak", short: "Jemielniak, Obróbka skrawaniem", author: "K. Jemielniak",
    title: "Obróbka skrawaniem, Oficyna Wydawnicza Politechniki Warszawskiej",
    internal: "Wydania i stron nie potwierdzono w audycie treści (issue #29).",
  },
  sandvik: {
    id: "sandvik", short: "Sandvik Coromant — poradnik", author: "Sandvik Coromant",
    title: "Poradnik techniczny obróbki skrawaniem (toczenie, frezowanie, wiercenie)",
    note: "Wartości skrawania obowiązują dla konkretnej płytki i materiału z katalogu.",
    internal: "Wydanie i strony do uzupełnienia.",
  },
  "sandvik-tg-d": {
    id: "sandvik-tg-d", short: "Sandvik Coromant — poradnik, D Frezowanie", author: "Sandvik Coromant",
    title: "Metalcutting Technical Guide, część D — Milling (wyciąg z katalogu)",
    url: "https://dcngli4g50fhp.cloudfront.net/userfiles/ad/sandvik/documents/sandvik_5747275_catalog.pdf", accessed: "10/2026",
    note: "Wyciąg, strony D 22–D 40. Strony — numeracja drukowana.",
    internal: "Wyciąg udostępniony przez dystrybutora; tytułu całości, wydania i numeru dokumentu nie potwierdzono.",
  },
  "sandvik-wzory-toczenie": {
    id: "sandvik-wzory-toczenie", short: "Sandvik Coromant — wzory toczenia", author: "Sandvik Coromant",
    title: "Turning formulas and definitions — wzory i definicje dla toczenia (strona producenta)",
    url: "https://www.sandvik.coromant.com/en-gb/knowledge/machining-formulas-definitions/general-turning-formulas-definitions", accessed: "11/2026",
    internal: "Strona renderowana skryptem, wzory obrazkami. Wzory Q = vc · ap · fn, Pc = vc · ap · fn · kc / (60 · 10³) i Tc = lm / (fn · n) potwierdzone wynikiem wyszukiwarki z tej strony (11/2026).",
  },
  "sandvik-wzory-frezowanie": {
    id: "sandvik-wzory-frezowanie", short: "Sandvik Coromant — wzory frezowania", author: "Sandvik Coromant",
    title: "Formulas and definitions for milling — metric (arkusz wzorów z materiałów szkoleniowych)",
    url: "https://cdn.sandvik.coromant.com/files/sitecollectiondocuments/services/metal-cutting-e-learning/formulas-and-definitions/formulas-and-deinitions-for-milling-metric-enu.pdf", accessed: "11/2026",
  },
  "sandvik-handbook": {
    id: "sandvik-handbook", short: "Sandvik Coromant — podręcznik szkoleniowy", author: "Sandvik Coromant",
    title: "Training Handbook — podręcznik szkoleniowy obróbki skrawaniem",
    edition: "2017.11",
    url: "https://api.dgisupply.ca/uploads/literature/0F05F3n1r0r00cFjfpG1mVHh5bNAluN3Ddh1FdO0.pdf", accessed: "11/2026",
    internal: "Kopia u dystrybutora; tytułu z okładki, numeru dokumentu i numerów stron nie potwierdzono (tekst czytany z wyciągu), dlatego odwołania podają część i rozdział bez strony.",
  },
  "sandvik-plytka-tokarska": {
    id: "sandvik-plytka-tokarska", short: "Sandvik Coromant — dobór płytki tokarskiej", author: "Sandvik Coromant",
    title: "How to choose correct turning insert — dobór płytki tokarskiej (strona producenta)",
    url: "https://www.sandvik.coromant.com/en-gb/knowledge/general-turning/how-to-choose-correct-turning-insert", accessed: "11/2026",
    internal: "Strona renderowana skryptem; zdania potwierdzone wynikiem wyszukiwarki (wersje en-gb i en-us).",
  },
  "sandvik-kat-frezowanie": {
    id: "sandvik-kat-frezowanie", short: "Sandvik Coromant — kąt przystawienia i grubość wióra", author: "Sandvik Coromant",
    title: "Entering angle and chip thickness in milling — kąt przystawienia i grubość wióra przy frezowaniu (strona producenta)",
    url: "https://www.sandvik.coromant.com/en-us/knowledge/milling/entering-angle-and-chip-thickness", accessed: "11/2026",
    internal: "Strona renderowana skryptem. Treść potwierdzona wynikami wyszukiwarki z tej strony (11/2026): przy kącie 90° fz = hex; tabela współczynników kąta przystawienia (90° 1,0; 75° 1,0; 65° 1,1; 45° 1,4; 10° 5,8); przy ae/DC poniżej 50% hex mniejsze niż fz; przykład DC 20 mm, ae 2 mm (10%), hex 0,1 mm → fz 0,17 mm; za cienki wiór — najczęstsza przyczyna słabej wydajności.",
  },
  "tungaloy-grubosc-wiora": {
    id: "tungaloy-grubosc-wiora", short: "Tungaloy — grubość wióra przy frezowaniu bokiem", author: "Tungaloy",
    title: "Slot Mills as a Machining Option — rozdz. 6: grubość wióra (hex, hm, ae/DC) i kalkulator (strona producenta)",
    url: "https://tungaloy.com/whats-new/slotmill_tips/", accessed: "11/2026",
    note: "Wzory przybliżone dla frezowania obwodowego przy ae < DC.",
  },
  "sandvik-kc": {
    id: "sandvik-kc", short: "Sandvik Coromant — właściwa siła skrawania", author: "Sandvik Coromant",
    title: "Specific cutting force — właściwa siła skrawania kc1 (strona producenta)",
    url: "https://www.sandvik.coromant.com/en-gb/knowledge/materials/specific-cutting-force", accessed: "11/2026",
    internal: "Strona renderowana skryptem. Treść potwierdzona wynikiem wyszukiwarki (11/2026): kc1 — siła w kierunku skrawania dla wióra o przekroju 1 mm² i grubości 1 mm, różna dla sześciu grup materiałów i w grupie; kc1 dla płytki o kącie natarcia 0°; bardziej dodatni kąt natarcia zmniejsza kc; cieńszy wiór — większe kc.",
  },
  "iscar-obliczenia": {
    id: "iscar-obliczenia", short: "ISCAR — obliczenia skrawania (Q, siła, moc)", author: "ISCAR",
    title: "Machining Calculations — wydajność Q przy toczeniu, frezowaniu i wierceniu, siła styczna, kc z korektą kąta natarcia, moc (ISCAR Learning Center)",
    url: "https://www.iscar.com/lms/?p=25405", accessed: "11/2026",
    internal: "Strona bez autora i daty. Przykład siły stycznej (142 kN) pominięty — wynik nie pasuje do przekroju wióra; użyte: wzory (1)–(3a), (6), (7), (10a), przykłady Q frezowania i mocy frezowania.",
  },
  "sandvik-rampa": {
    id: "sandvik-rampa", short: "Sandvik Coromant — wejście po rampie i helisie", author: "Sandvik Coromant",
    title: "Ramping: two axis linear and circular — rampa liniowa i kołowa (strona producenta)",
    url: "https://www.sandvik.coromant.com/en-gb/knowledge/milling/milling-holes-cavities-pockets/ramping", accessed: "11/2026",
    internal: "Wzory na posuw środka narzędzia są na stronie obrazkami; w tekście: vfm — posuw na obwodzie (z korekcją promienia), vf — posuw środka, Dvf — zaprogramowany tor. Relacja vf = vfm · (Dm − Dc)/Dm to stosunek obwodów torów (geometria).",
  },
  "sandvik-programowanie-frez": {
    id: "sandvik-programowanie-frez", short: "Sandvik Coromant — programowanie frezowania", author: "Sandvik Coromant",
    title: "Milling programming — posuw środka a posuw na obwodzie, redukcja posuwu w narożach (strona producenta)",
    url: "https://www.sandvik.coromant.com/en-gb/knowledge/milling/programming", accessed: "11/2026",
  },
  "sandvik-wzory-gwinty": {
    id: "sandvik-wzory-gwinty", short: "Sandvik Coromant — wzory gwintowania", author: "Sandvik Coromant",
    title: "Threading formulas and definitions — wzory i definicje dla toczenia i frezowania gwintów (strona producenta)",
    url: "https://www.sandvik.coromant.com/en-gb/knowledge/machining-formulas-definitions/threading-formulas-definitions", accessed: "11/2026",
  },
  "sandvik-corotap": {
    id: "sandvik-corotap", short: "Sandvik Coromant — otwór pod gwintownik", author: "Sandvik Coromant",
    title: "How to use CoroTap 100 — średnica otworu pod gwintownik skrawający, formy nakroju (strona producenta)",
    url: "https://www.sandvik.coromant.com/en-us/tools/drilling-tools/solid-carbide-threading-tools/corotap-100/how-to-use-corotap-100", accessed: "11/2026",
    note: "Zasada D − P dotyczy gwintowników skrawających; gwintowniki wygniatające wymagają większego otworu.",
  },
  "sandvik-frez-problemy": {
    id: "sandvik-frez-problemy", short: "Sandvik Coromant — rozwiązywanie problemów przy frezowaniu", author: "Sandvik Coromant",
    title: "Milling troubleshooting — drgania, bicie, zużycie (strona producenta)",
    url: "https://www.sandvik.coromant.com/en-gb/knowledge/milling/troubleshooting-milling", accessed: "11/2026",
    internal: "Strona renderowana skryptem. Potwierdzone wyszukiwarką (11/2026): drgania — słabe mocowanie, długi wysięg: skrócić wysięg, podziałka rzadka i nierówna, kąt 45° lub płytki okrągłe, mniejsze ap; narost — większa vc, wyłączyć ciecz; pęknięcia termiczne — skrawanie przerywane, zmienne doprowadzenie cieczy, gatunek odporny na szok cieplny.",
  },
  "sandvik-drgania": {
    id: "sandvik-drgania", short: "Sandvik Coromant — drgania przy frezowaniu", author: "Sandvik Coromant",
    title: "How to reduce vibration in milling — wysięg, sztywność mocowania, kierunek sił (strona producenta)",
    url: "https://www.sandvik.coromant.com/en-us/knowledge/milling/vibration", accessed: "11/2026",
    internal: "Strona renderowana skryptem. Potwierdzone wyszukiwarką (11/2026): drgania z narzędzia, oprawki, maszyny, przedmiotu lub mocowania; lekki frez; najkrótsze narzędzie; przy wysięgu ponad 4 × średnica — frezy tłumione; Dc o 20–50% większe od ae; podziałka rzadka lub nierówna; długi wysięg — mały kąt przystawienia (siła osiowa); cienkie ścianki — duży kąt przystawienia; słabe mocowanie — frezowanie przeciwbieżne.",
  },
  // V3.4a cz. 2 — drgania i chłodzenie
  "shamoto-drgania": {
    id: "shamoto-drgania", short: "E. Shamoto — mechanizm i tłumienie drgań przy skrawaniu", author: "E. Shamoto (Nagoya University)",
    title: "Mechanism and Suppression of Chatter Vibrations in Cutting — Denki Seiko (Electric Furnace Steel) 82 (2011), nr 2",
    url: "https://www.daido.co.jp/common/pdf/pages/technology/journal/backno/2011/82_2/06_technical_review.pdf", accessed: "11/2026",
    note: "Artykuł przeglądowy w czasopiśmie technicznym Daido Steel (po japońsku, tytuły i rysunki po angielsku).",
  },
  "sandvik-chlodziwo-toczenie": {
    id: "sandvik-chlodziwo-toczenie", short: "Sandvik Coromant — chłodziwo przy toczeniu", author: "Sandvik Coromant",
    title: "How to apply coolant and cutting fluid in turning — chłodziwo precyzyjne nad i pod płytką, obróbka na sucho (strona producenta)",
    url: "https://www.sandvik.coromant.com/en-gb/knowledge/general-turning/how-to-apply-coolant-and-cutting-fluid-in-turning", accessed: "11/2026",
    internal: "Strona renderowana skryptem. Potwierdzone wyszukiwarką (11/2026): obróbka na sucho bywa korzystna ze względu na środowisko i koszt; chłodziwo precyzyjne nad płytką (dysza na strefę skrawania od strony natarcia) obniża temperaturę i poprawia kontrolę wióra, przy wysokim ciśnieniu pomaga łamać wiór; chłodziwo pod płytką skuteczne już przy niskim ciśnieniu, wyższe ciśnienie bardziej wydłuża trwałość.",
  },
  "sandvik-frezowanie-na-sucho": {
    id: "sandvik-frezowanie-na-sucho", short: "Sandvik Coromant — frezowanie na sucho czy z cieczą", author: "Sandvik Coromant",
    title: "Dry milling or with cutting fluid — pęknięcia termiczne, frezowanie na sucho (strona producenta)",
    url: "https://www.sandvik.coromant.com/en-us/knowledge/milling/dry-milling-or-with-cutting-fluid", accessed: "11/2026",
    internal: "Strona renderowana skryptem. Potwierdzone wyszukiwarką (11/2026): frezowanie jest przerywane, temperatura ostrza zmienia się między ok. 1000 °C a zimnym stanem; frezowanie na sucho wydłuża trwałość krawędzi; obróbkę zgrubną prowadzić na sucho; gdy na mokro — obficie.",
  },
  "sandvik-frezowanie-materialy": {
    id: "sandvik-frezowanie-materialy", short: "Sandvik Coromant — frezowanie różnych materiałów", author: "Sandvik Coromant",
    title: "How to do milling in different materials — stal nierdzewna: pęknięcia termiczne, narost, frezowanie na sucho (strona producenta)",
    url: "https://www.sandvik.coromant.com/en-gb/knowledge/milling/milling-different-materials", accessed: "11/2026",
    internal: "Strona renderowana skryptem. Potwierdzone wyszukiwarką (11/2026): stal austenityczna i duplex — wykruszenia od pęknięć termicznych, karb, narost; zgrubnie na sucho; wykańczająco ciecz albo mgła / minimalne smarowanie bywa potrzebne dla powierzchni.",
  },
  "sandvik-precyzyjne-chlodziwo": {
    id: "sandvik-precyzyjne-chlodziwo", short: "Sandvik Coromant — chłodziwo precyzyjne (lotnictwo)", author: "Sandvik Coromant",
    title: "Precision coolant advantages for machining aerospace materials (strona producenta)",
    url: "https://www.sandvik.coromant.com/en-us/industry-solutions/aerospace/aero-knowledge/precision-coolant-advantages-for-aerospace", accessed: "11/2026",
    internal: "Potwierdzone wyszukiwarką (11/2026): strumienie cieczy pod ciśnieniem 100–1000 bar w narzędziach do materiałów trudnoobrabialnych; chłodziwo nad płytką — kontrola wióra, pod płytką — trwałość; często 50% dłuższa trwałość; prędkość skrawania wpływa na temperaturę i zużycie bardziej niż inne czynniki.",
  },
  "iscar-zuzycie-frezowanie": {
    id: "iscar-zuzycie-frezowanie", short: "ISCAR — zużycie płytek frezarskich", author: "ISCAR",
    title: "Milling Inserts Wear Problems and Solutions — przyczyny i środki zaradcze (strona producenta)",
    url: "https://www.iscar.com/products.aspx/countryid/1/productid/12356", accessed: "11/2026",
  },
  "iscar-gwintowniki": {
    id: "iscar-gwintowniki", short: "ISCAR — formy nakroju gwintowników (DIN 2197)", author: "ISCAR",
    title: "Threading Catalog, User Guide — Tap nomenclature and standards: chamfer lead forms according to DIN 2197",
    url: "https://iscar.com/Catalogs/publication-2023/english-1/THREADING-CATALOG-62-ver-3-3431159/flipview-THREADING-CATALOG-62-ver-3-3431159/files/basic-html/page380.html", accessed: "11/2026",
    internal: "Katalog producenta cytuje DIN 2197; samej normy nie sprawdzono.",
  },
  "cadem-rt": {
    id: "cadem-rt", short: "CADEM — promień naroża, posuw i chropowatość", author: "CADEM Technologies",
    title: "Insert nose radius chart — for feed rate selection in turning",
    url: "https://cadem.com/?p=2527", accessed: "11/2026",
    note: "Wartości teoretyczne — rzeczywista chropowatość zależy od zużycia narzędzia, maszyny i drgań.",
    internal: "Strona podaje zależność (Rmax rośnie z kwadratem posuwu, maleje z promieniem naroża) i tabelę; sam wzór jest na obrazku, nie w tekście. Do zastąpienia źródłem książkowym, gdy będzie potwierdzone.",
  },
  "sandvik-ceramic": {
    id: "sandvik-ceramic", short: "Sandvik Coromant — frezy ceramiczne do HRSA", author: "Sandvik Coromant",
    title: "Ceramic end mills take the heat in HRSA machining — informacja producenta o frezach ceramicznych do stopów żaroodpornych (HRSA)",
    url: "https://www.machinery.co.uk/content/product-launches/ceramic-end-mills-from-sandvik-coromant-take-the-heat-in-hrsa-machining", accessed: "10/2026",
    note: "Zalecenie dotyczy frezów ceramicznych w stopach żaroodpornych: „without coolant application”. Dla narzędzi z węglika obowiązują inne zalecenia.",
  },
  // ── Technologia (V3.0): narzędzia i materiały narzędziowe ──
  iso513: {
    id: "iso513", short: "ISO 513", author: "ISO",
    title: "ISO 513 — Classification and application of hard cutting materials for metal removal with defined cutting edges — Designation of the main groups and groups of application",
    edition: "2012 (wydanie 4)",
    url: "https://www.iso.org/standard/59932.html", accessed: "11/2026",
    note: "Norma obejmuje twarde materiały skrawające (węgliki, ceramikę, diament, azotek boru); stali szybkotnącej nie klasyfikuje.",
    internal: "Tabele 1–5 (oznaczenia literowe i grupy P–H z kolorami) przeczytane z bezpłatnej próbki normy (standards.iteh.ai). Pełnego tekstu nie sprawdzono.",
  },
  "mmc-frezowanie": {
    id: "mmc-frezowanie", short: "Mitsubishi Materials — kurs frezowania", author: "Mitsubishi Materials",
    title: "Basic Milling — kurs e-learningowy producenta, część End milling (Parts names and functions, Classification, Types)",
    url: "https://www.mmc-carbide.com/permanent/courses/83/", accessed: "11/2026",
  },
  "mmc-materialy": {
    id: "mmc-materialy", short: "Mitsubishi Materials — materiały narzędziowe", author: "Mitsubishi Materials",
    title: "Cutting tool materials — rozwój materiałów narzędziowych i tabela właściwości twardych składników (informacja techniczna producenta)",
    url: "https://mitsubishicarbide.net/contents/mhg/ru/html/product/technical_information/information/sessaku.html", accessed: "11/2026",
    internal: "Strona w języku angielskim w serwisie regionalnym (ścieżka /ru/); wersja /enus/ ma tę samą tabelę, ale bez akapitu o historii materiałów.",
  },
  "mmc-bezpieczenstwo": {
    id: "mmc-bezpieczenstwo", short: "Mitsubishi Materials — właściwości twardych materiałów narzędziowych", author: "Mitsubishi Materials",
    title: "Safety of cutting tool products — Basic characteristics of hard tool materials (twardość i gęstość)",
    url: "https://www.mmc-carbide.com/sea/technical_information/tec_guide/tec_guide_safely", accessed: "11/2026",
    note: "Zakresy dla całych grup materiałów; konkretny gatunek ma jedną wartość z karty producenta.",
  },
  "mmc-cbn-pcd": {
    id: "mmc-cbn-pcd", short: "Mitsubishi Materials — gatunki CBN i PCD", author: "Mitsubishi Materials",
    title: "CBN & PCD inserts — grades (informacja techniczna producenta)",
    url: "https://www.mmc-carbide.com/sea/technical_information/tec_turning_tools/tec_cbn_pcd_insert/grades/tec_cbn_pcd_list", accessed: "11/2026",
  },
  "ntk-materialy": {
    id: "ntk-materialy", short: "NTK — materiały narzędziowe i dobór", author: "NTK Cutting Tools",
    title: "Tool Materials / Selection Guide — część C katalogu (ceramika, CBN, PCD)",
    url: "https://ntkcuttingtools.com/wpdata/wp-content/uploads/2024/11/C_ToolMaterials_SelectionGuide_ntk_en.pdf", accessed: "11/2026",
    note: "Strony — numeracja katalogu (C14, C19…).",
    internal: "Data wydania nie jest podana w dokumencie; plik z 11/2024 według adresu.",
  },
  "sandvik-materialy": {
    id: "sandvik-materialy", short: "Sandvik Coromant — materiały narzędziowe", author: "Sandvik Coromant",
    title: "Cutting tool materials — materiały narzędziowe (strona producenta)",
    url: "https://www.sandvik.coromant.com/en-us/knowledge/materials/cutting-tool-materials", accessed: "11/2026",
    internal: "Strona renderowana skryptem — narzędzie do pobierania stron nie czyta treści. Zdanie o udziale powlekanego węglika potwierdzone w wyniku wyszukiwarki z tej strony (11/2026); do sprawdzenia w przeglądarce.",
  },
  "bigdaishowa-pcd": {
    id: "bigdaishowa-pcd", short: "BIG DAISHOWA — PCD i CBN", author: "BIG DAISHOWA",
    title: "Tooling Today 2023 — magazyn techniczny producenta, artykuł o wyborze płytek PCD i CBN",
    edition: "2023",
    url: "https://catalog.bigdaishowa.com/view/944013250/32/", accessed: "11/2026",
  },
  // ── Technologia (V3.4b cz. 1): oprawki, stożki, bicie i wysięg ──
  "bigdaishowa-bicie": {
    id: "bigdaishowa-bicie", short: "BIG DAISHOWA — zasada 10% i skutki bicia", author: "BIG DAISHOWA",
    title: "The One Tenth = 10% Rule and the Effects of Runout (artykuł producenta)",
    url: "https://www.bigdaishowa.com/node/1498", accessed: "11/2026",
    note: "Zasada doświadczalna producenta oprawek, podana w calach (0,0001″ ≈ 2,5 µm).",
  },
  "bigdaishowa-bicie-frezy": {
    id: "bigdaishowa-bicie-frezy", short: "BIG DAISHOWA — bicie a trwałość frezów", author: "BIG DAISHOWA",
    title: "Combat Rising Carbide Costs with Better Tool Holders (artykuł producenta)",
    url: "https://www.bigdaishowa.com/en/node/1652", accessed: "11/2026",
    internal: "Wynik próby (frez VHM ⌀10, 4 ostrza, 0,0006″ → 0,00008″, droga skrawania ok. +30%) potwierdzony wynikiem wyszukiwarki z tej strony.",
  },
  "sandvik-wybor-oprawki": {
    id: "sandvik-wybor-oprawki", short: "Sandvik Coromant — wybór oprawki", author: "Sandvik Coromant",
    title: "Chuck selection — porównanie oprawek hydraulicznych, termokurczliwych, mechanicznych, ER i Weldon (strona producenta)",
    url: "https://www.sandvik.coromant.com/en-us/knowledge/machine-tooling-solutions/tooling-considerations/chuck-selection", accessed: "11/2026",
    internal: "Strona renderowana skryptem; tabela (pewność trzymania i przenoszenie momentu) i zdania o oprawkach termokurczliwych, ER (DIN 6499) i Weldon potwierdzone wynikami wyszukiwarki z tej strony (11/2026).",
  },
  "sandvik-corochuck-930": {
    id: "sandvik-corochuck-930", short: "Sandvik Coromant — CoroChuck 930", author: "Sandvik Coromant",
    title: "CoroChuck® 930 — oprawka hydrauliczna wysokiej dokładności (strona produktu)",
    url: "https://www.sandvik.coromant.com/en-gb/tools/tooling-systems/machining-centres-tooling/corochuck-930", accessed: "11/2026",
    internal: "Strona renderowana skryptem; bicie < 4 µm przy 2,5 × DC i zaciskanie kluczem dynamometrycznym potwierdzone wynikiem wyszukiwarki z tej strony i informacją prasową (Machinery, 2013).",
  },
  "seco-oprawki": {
    id: "seco-oprawki", short: "Seco Tools — oprawki narzędziowe", author: "Seco Tools",
    title: "Tool Holders provide the vital link to Machining productivity (artykuł producenta)",
    edition: "11/2019",
    url: "https://www.secotools.com/article/109981", accessed: "11/2026",
  },
  "regofix-tulejki-er": {
    id: "regofix-tulejki-er", short: "REGO-FIX — tulejki ER", author: "REGO-FIX",
    title: "ER standard collets — DIN 6499-B / ISO 15488 (strona produktu)",
    url: "https://us.rego-fix.com/en/products/collets/standard?system=ER", accessed: "11/2026",
    note: "Dane tulejek standardowych tego producenta; tulejki precyzyjne mają mniejsze bicie.",
  },
  "kennametal-tulejki-er": {
    id: "kennametal-tulejki-er", short: "Kennametal — tulejki ER", author: "Kennametal",
    title: "ER Standard Collets • Metric (karta produktu 11ER010M)",
    url: "https://kennametal.com/hu/en/products/p.er-standard-collets-metric.1025778.html", accessed: "11/2026",
  },
  "schunk-weldon": {
    id: "schunk-weldon", short: "SCHUNK — oprawki Weldon", author: "SCHUNK",
    title: "WELDON end mill holders (strona produktu)",
    url: "https://schunk.com/de/en/tools/toolholder-quickfinder/weldon/c/PGR_4928", accessed: "11/2026",
  },
  "iscar-termo": {
    id: "iscar-termo", short: "ISCAR — oprawki termokurczliwe i nagrzewnica", author: "ISCAR",
    title: "Shrink fit — Induction Heating Unit (strona katalogu, PDF)",
    url: "https://www.iscar.com/eCatalog/Ecat/datafileENM/INFO/2328.pdf", accessed: "11/2026",
    note: "Dane jednej nagrzewnicy indukcyjnej; czasy innych urządzeń mogą się różnić.",
  },
  "sandvik-capto": {
    id: "sandvik-capto", short: "Sandvik Coromant — Coromant Capto, porównanie złączy", author: "Sandvik Coromant",
    title: "Coromant Capto® system – the original (folder)",
    number: "C-2940:133 ENG/01", edition: "2010.06",
    url: "https://cdn2.sandvik.coromant.com/files/a53b485b-be0f-019d-8100-3f0d1619b9fa/41a1ea28-68bd-444e-a71d-7442975ae940/c-2940-133.pdf", accessed: "11/2026",
    note: "Porównanie przygotował producent złącza Capto na podstawie badań WZL Aachen i Fraunhofer IPT.",
  },
  "sandvik-zlacza-wrzeciona": {
    id: "sandvik-zlacza-wrzeciona", short: "Sandvik Coromant — wybór złącza wrzeciona", author: "Sandvik Coromant (Machinery)",
    title: "Interface choice — moment i zginanie w złączach wrzeciono–oprawka (artykuł w Machinery na podstawie materiałów Sandvik Coromant)",
    url: "https://www.machinery.co.uk/content/features/interface-choice", accessed: "11/2026",
    internal: "Artykuł bez daty i autora; treść przypisana Sandvik Coromant.",
  },
  "meusburger-chwyty": {
    id: "meusburger-chwyty", short: "Meusburger — normy chwytów narzędziowych", author: "Meusburger",
    title: "Tool holder standards — SK (ISO 7388-1/-2), HSK (ISO 12164), PSC (ISO 26623) (strona producenta)",
    url: "https://www.meusburger.com/da-dk/tool-holders-overview-of-the-most-important-connections", accessed: "11/2026",
    internal: "Narzędzie do pobierania stron nie dostało treści artykułu (tylko menu); zdania o ISO 7388-1/-2, trzpieniu i wielkościach SK potwierdzone wynikami wyszukiwarki z tej strony (wersje językowe CS, DA, SV).",
  },
  "iso12164-1": {
    id: "iso12164-1", short: "ISO 12164-1", author: "ISO",
    title: "ISO 12164-1 — Hollow taper interface with flange contact surface — Part 1: Shanks — Dimensions",
    url: "https://knowledge.bsigroup.com/products/hollow-taper-interface-with-flange-contact-surface-shanks-dimensions", accessed: "11/2026",
    internal: "Czytany tylko zakres normy (opis BSI: formy A i C, moment przez zabieraki i tarcie) i spis treści wydania 2023 (DIN). Wymiary HSK-A z tabeli ISCAR (DIN 69893).",
  },
  "din69893-5": {
    id: "din69893-5", short: "DIN 69893-5", author: "DIN",
    title: "DIN 69893-5 — Kegel-Hohlschäfte mit Plananlage — Teil 5: Form E — Maße und Ausführung",
    edition: "2024-05",
    url: "https://www.din.de/en/getting-involved/standards-committees/fws/publications/wdc-beuth:din21:378149482", accessed: "11/2026",
    internal: "Czytany opis normy na stronie DIN (zastosowanie: szybkoobrotowe wrzeciona; moment przez tarcie), nie tekst.",
  },
  "iso26623-1": {
    id: "iso26623-1", short: "ISO 26623-1", author: "ISO",
    title: "ISO 26623-1 — Polygonal taper interface with flange contact surface — Part 1: Dimensions and designation of shanks",
    edition: "2020 (wydanie 3)",
    url: "https://www.iso.org/standard/72968.html", accessed: "11/2026",
    internal: "Czytany opis normy na stronie ISO, nie tekst.",
  },
  "iscar-hsk": {
    id: "iscar-hsk", short: "ISCAR — chwyty HSK DIN 69893", author: "ISCAR",
    title: "HSK DIN 69893 (ISO 12164-1) — wymiary chwytów HSK-A i zalety styku stożka i czoła (strona katalogu, PDF)",
    url: "https://www.iscar.com/eCatalog/Ecat/datafileENM/INFO/1352.pdf", accessed: "11/2026",
  },
  "mmc-sztywnosc-frez": {
    id: "mmc-sztywnosc-frez", short: "Mitsubishi Materials — sztywność freza trzpieniowego", author: "Mitsubishi Materials",
    title: "End milling — Cutting edge classification: średnica a ugięcie (kurs techniczny)",
    url: "https://www.mmc-carbide.com/permanent/courses/70/cutting-edge-classification.html", accessed: "11/2026",
  },
  "mmc-wysieg-frez": {
    id: "mmc-wysieg-frez", short: "Mitsubishi Materials — długość robocza i wysięg freza", author: "Mitsubishi Materials",
    title: "End milling — Length of cut: Flute length and overhang (kurs techniczny)",
    url: "https://www.mmc-carbide.com/permanent/courses/70/length-of-cut.html", accessed: "11/2026",
  },
  // ── Technologia (V3.4b cz. 2): uchwyty tokarskie i kieł ──
  "carrlane-bazowanie": {
    id: "carrlane-bazowanie", short: "Carr Lane — bazowanie i mocowanie", author: "Carr Lane Mfg.",
    title: "Guide To Locating & Clamping Principles — stopnie swobody, bazowanie 3-2-1, zasady mocowania (strona producenta)",
    url: "https://www.carrlane.com/engineering-resources/fixture-design-principles/locating-clamping-principles", accessed: "12/2026",
    internal: "Treść potwierdzona WebFetch (12/2026): 12 stopni swobody (6 osiowych, 6 obrotowych); 3 podpory na płaszczyźnie głównej, 2 oparcia na drugiej, 1 na końcu — razem 9 stopni, pozostałe 3 blokują docisk; oparcia na powierzchniach obrobionych, jak najdalej od siebie, bez nadmiarowego bazowania; siły skrawania mają iść w oparcia, docisk w stronę oparć albo najmocniejszej części przyrządu.",
  },
  "carrlane-sila-mocowania": {
    id: "carrlane-sila-mocowania", short: "Carr Lane — obliczanie siły mocowania", author: "Carr Lane Mfg.",
    title: "Guide To Calculating Clamping Force — przykład z tarciem, współczynnik bezpieczeństwa (strona producenta)",
    url: "https://www.carrlane.com/engineering-resources/fixture-design-priciples/clamping-force", accessed: "12/2026",
    internal: "Treść potwierdzona WebFetch i wyszukiwarką (12/2026): uproszczony przypadek — siła skrawania pozioma, bez oparć, całą siłę przenosi tarcie; μ = 0,19; zalecany współczynnik bezpieczeństwa 2:1; zbyt duża siła szkodzi tak jak zbyt mała (odkształca przyrząd albo stół).",
  },
  "enerpac-sila-mocowania": {
    id: "enerpac-sila-mocowania", short: "Enerpac — siła mocowania", author: "Enerpac",
    title: "Workholding Clamping Cylinders — obliczanie siły mocowania z siły skrawania i tarcia (strona producenta)",
    url: "https://www.enerpac.com/en-US/resources/education/workholding-clamping-cylinders", accessed: "12/2026",
    internal: "Treść potwierdzona WebFetch (12/2026): wymagana siła mocowania z siły skrawania i współczynnika tarcia k; k = 0,12 dla aluminium w chłodziwie; współczynnik bezpieczeństwa 1,5 przy mocowaniu hydraulicznym. Wzory na stronie są obrazkami.",
  },
  "kurt-dl640": {
    id: "kurt-dl640", short: "Kurt — instrukcja imadła DL640", author: "Kurt Workholding",
    title: "DL640 Operating Instructions — zasady mocowania w imadle (instrukcja producenta, manualslib)",
    url: "https://www.manualslib.com/manual/1019572/Kurt-Dl640.html?page=14", accessed: "12/2026",
    internal: "Zdania potwierdzone wynikiem wyszukiwarki (12/2026): mocować naprzeciw siebie albo z przekładką; tylko rękojeść z kompletu albo klucz dynamometryczny — znamionowa siła mocowania dotyczy tych rękojeści; bez przedłużek i młotka (łożysko oporowe); przy podkładkach dół przedmiotu na wysokości górnej powierzchni szczęki ruchomej albo niżej, inaczej szczęka się unosi.",
  },
  "kurt-3400v": {
    id: "kurt-3400v", short: "Kurt — instrukcja imadła 3400V", author: "Kurt Workholding",
    title: "3400V Series Vise — tabela siły mocowania od momentu na rękojeści, mocowanie jednostronne (instrukcja producenta)",
    url: "https://manuals.online/kurt/control-system/3400v-series/instruction-manual/1trjg", accessed: "12/2026",
    internal: "Zdania potwierdzone wynikiem wyszukiwarki (12/2026): tabela 10–60 ft-lb → 1050–7500 lb (40 ft-lb → 4673 lb, 60 ft-lb → 7500 lb); bez przedłużek, kluczy udarowych i młotka; przy mocowaniu jednostronnym konieczny przedmiot zastępczy po drugiej stronie; konstrukcja AngLock dociska szczękę w dół.",
  },
  "kurt-hdl6": {
    id: "kurt-hdl6", short: "Kurt — instrukcja imadła HDL6", author: "Kurt Workholding",
    title: "HDL6 Operating Instruction Manual — płyty szczęk (instrukcja producenta, pobrana z Haas)",
    url: "https://www.haascnc.com/content/dam/haascnc/ecommerce-assets/setup-manuals/Kurt-HDL6_Manual_2024-05-10.pdf", accessed: "12/2026",
    internal: "Zdanie potwierdzone wynikiem wyszukiwarki (12/2026): zawsze mocować przez płyty szczęk; bez nich uszkadza się powierzchnię szczęki stałej i ruchomej, co obniża dokładność i powtarzalność.",
  },
  "cimco-imadlo": {
    id: "cimco-imadlo", short: "CIMCO — ustawienie imadła", author: "CIMCO",
    title: "CNC Book, Project 1: Install Vise — ustawienie imadła równolegle do osi X czujnikiem (podręcznik)",
    url: "https://www.cimco.com/docs/cncbook/en/AppxA_Project01.html", accessed: "12/2026",
    internal: "Treść potwierdzona wynikiem wyszukiwarki (12/2026): lewą śrubę dokręcić mocno (oś obrotu), prawą lekko; czujnik na szczęce stałej, przejazd w X, stukanie gumowym młotkiem aż wskazanie stałe; dokręcić prawą, potem lewą, sprawdzić ponownie.",
  },
  "travers-imadlo": {
    id: "travers-imadlo", short: "Travers — ustawienie imadła", author: "Travers Tool",
    title: "How to tram a vise on your milling machine (poradnik dystrybutora)",
    url: "https://solutions.travers.com/how-to-tram-a-vise-on-your-milling-machine", accessed: "12/2026",
    internal: "Zdania potwierdzone wynikiem wyszukiwarki (12/2026): po ustawieniu najpierw dokręcić luźną nakrętkę, potem drugą; po dokręceniu ponownie przejechać czujnikiem wzdłuż szczęki.",
  },
  "sav-plyta-magnetyczna": {
    id: "sav-plyta-magnetyczna", short: "SAV — płyta magnetyczna, instrukcja", author: "SAV",
    title: "Instrukcja płyty elektropermanentnej SAV 243.40 — siły trzymania (manualslib)",
    url: "https://www.manualslib.com/manual/3222197/Sav-243-40.html?page=16", accessed: "12/2026",
    internal: "Zdania potwierdzone wynikiem wyszukiwarki (12/2026): podana siła trzymania działa prostopadle do płyty; siła ścinająca zależy od chropowatości i wynosi 15–30% siły trzymania; za duża podziałka biegunów względem grubości przedmiotu zmniejsza siłę — trzeba uwzględnić minimalną grubość.",
  },
  "mpi-plyta-magnetyczna": {
    id: "mpi-plyta-magnetyczna", short: "MPI — płyta magnetyczna do frezowania", author: "Magnetic Products Inc.",
    title: "Rare Earth Compact Milling Chuck — karta katalogowa i instrukcja (producent)",
    url: "https://www.zoro.com/static/cms/enhanced_pdf/Magnetic Products Inc_CMCxxSeriesxxMillingxxchuckxxdataxxsheet.pdf", accessed: "12/2026",
    internal: "Zdania potwierdzone wynikiem wyszukiwarki (12/2026): siła trzymania 160 N/cm² (145 lbs/in²), najmniejszy przedmiot 0,6 × 0,6 × 0,2 in; z instrukcji: przedmiot musi przechodzić przez bieguny N i S, przy krawędziach płyty siła mniejsza.",
  },
  "eclipse-magnesy": {
    id: "eclipse-magnesy", short: "Eclipse Magnetics — mocowanie magnetyczne", author: "Eclipse Magnetics",
    title: "Magnetic workholding brochure — szczelina powietrzna, minimalna grubość przedmiotu (katalog producenta)",
    url: "https://www.eclipsemagnetics.com/site/assets/files/2396/magnetic_workholding_brochure.pdf", accessed: "12/2026",
    internal: "Zdania potwierdzone wynikiem wyszukiwarki (12/2026): pełną siłę mocowania daje przedmiot o minimalnej grubości; szczelina powietrzna zmniejsza siłę; rodzaj materiału zmienia siłę.",
  },
  "schmalz-sila-trzymania": {
    id: "schmalz-sila-trzymania", short: "Schmalz — teoretyczna siła trzymania", author: "Schmalz",
    title: "Theoretical Holding Force of a Suction Cup — współczynniki tarcia i bezpieczeństwa (strona producenta)",
    url: "https://www.schmalz.com/en/vacuum-knowledge/the-vacuum-system-and-its-components/system-design-calculation-example/theoretical-holding-force-of-a-suction-cup", accessed: "12/2026",
    internal: "Treść potwierdzona WebFetch (12/2026): μ 0,2–0,3 dla powierzchni mokrych, 0,5 dla metalu, drewna, szkła, 0,6 dla chropowatych, 0,1–0,3 dla naoliwionych; μ sprawdzać próbą na przedmiocie; współczynnik bezpieczeństwa co najmniej 1,5, przy naoliwionych i chropowatych 2,0 lub więcej.",
  },
  "cnccookbook-stol-podcisnieniowy": {
    id: "cnccookbook-stol-podcisnieniowy", short: "CNCCookbook — stoły podciśnieniowe", author: "CNCCookbook",
    title: "Total Guide to CNC Router Vacuum Tables (poradnik)",
    url: "https://s3.amazonaws.com/s3.cnccookbook.com/CCCNCVacuumTable.html", accessed: "12/2026",
    internal: "Zdania potwierdzone wynikiem wyszukiwarki (12/2026): dwie siły zrywają przedmiot ze stołu podciśnieniowego — boczna i do góry; boczną przenosi tarcie, więc powierzchnia stołu nie może być zbyt śliska.",
  },
  "wikipedia-stol-podcisnieniowy": {
    id: "wikipedia-stol-podcisnieniowy", short: "Wikipedia — stół podciśnieniowy", author: "Wikipedia",
    title: "Vacuum table (hasło encyklopedyczne)",
    url: "https://en.wikipedia.org/wiki/Vacuum_table", accessed: "12/2026",
    internal: "Zdania potwierdzone wynikiem wyszukiwarki (12/2026): stół wykorzystuje ciśnienie atmosferyczne, które dociska przedmiot i zwiększa tarcie; na poziomie morza docisk do ok. 14 psi; mocuje też materiały niemagnetyczne. Źródło pomocnicze — fizyka F = Δp · A.",
  },
  "carrlane-lapa": {
    id: "carrlane-lapa", short: "Carr Lane — kalkulator łapy dociskowej", author: "Carr Lane Mfg.",
    title: "Clamp strap — kalkulator siły docisku łapy (strona producenta)",
    url: "https://www.carrlane.com/engineering-resources/technical-design-information/clamp-strap", accessed: "12/2026",
    internal: "Zdanie potwierdzone wynikiem wyszukiwarki (12/2026): siłę docisku łapy liczy się z średnicy śruby, momentu dokręcenia, współczynnika tarcia i proporcji ramion łapy.",
  },
  "schunk-rota-g": {
    id: "schunk-rota-g", short: "SCHUNK — uchwyt ROTA-G, siła zacisku", author: "SCHUNK",
    title: "ROTA-G — Montage- und Betriebsanleitung (instrukcja uchwytu ręcznego): siła zacisku i siła odśrodkowa wg VDI 3106",
    url: "https://www.manualslib.de/manual/838898/Schunk-Rota-G.html?page=14", accessed: "11/2026",
    note: "Kopia instrukcji w serwisie ManualsLib (s. 14–15), bez numeru wydania.",
    internal: "Tekst strony zniekształcony przy odczycie; wzory i przykład (3000 N, 2,668 kgm, 42 131 N) potwierdzone wynikiem wyszukiwarki z tej strony.",
  },
  "optimum-uchwyt": {
    id: "optimum-uchwyt", short: "OPTIMUM — tokarka TU 2506V, uchwyt K11", author: "OPTIMUM Maschinen",
    title: "Optiturn TU 2506V — instrukcja obsługi: siła odśrodkowa szczęk uchwytu (DIN EN 1550)",
    url: "https://www.manualslib.de/manual/928968/Optimum-Optiturn-Tu-2506Vb.html?page=116", accessed: "11/2026",
    note: "Kopia instrukcji w serwisie ManualsLib.",
  },
  "vdi3106": {
    id: "vdi3106", short: "VDI 3106", author: "VDI",
    title: "VDI 3106 — Ermittlung der zulässigen Drehzahl von Drehfuttern (Backenfuttern)",
    edition: "2004-04",
    url: "https://www.din.de/en/wdc-beuth:din21:71770471/toc-9555184/download", accessed: "11/2026",
    internal: "Czytany tylko spis treści; wzory i współczynniki bezpieczeństwa z instrukcji SCHUNK, która się na niego powołuje.",
  },
  "ats-uchwyt-tulejkowy": {
    id: "ats-uchwyt-tulejkowy", short: "ATS Workholding — kiedy uchwyt tulejkowy", author: "M. Minton, M. Sullivan (ATS Workholding), Modern Machine Shop",
    title: "When To Use A Collet Chuck",
    url: "https://mmsonline.com/articles/when-to-use-a-collet-chuck", accessed: "11/2026",
  },
  "mms-szczeki": {
    id: "mms-szczeki", short: "Modern Machine Shop — mocowanie szczęk", author: "Modern Machine Shop",
    title: "Accurately Mounting Jaws On Three-Jaw Chucks",
    url: "https://mmsonline.com/columns/accurately-mounting-jaws-on-three-jaw-chucks", accessed: "11/2026",
  },
  "cnccookbook-uchwyty": {
    id: "cnccookbook-uchwyty", short: "CNCCookbook — mocowanie na tokarce", author: "CNCCookbook",
    title: "Lathe Workholding — porównanie uchwytów (dokładność, powtarzalność, wygoda)",
    url: "https://s3.amazonaws.com/s3.cnccookbook.com/MTLatheHolding.htm", accessed: "11/2026",
  },
  "haas-pierscien-szczeki": {
    id: "haas-pierscien-szczeki", short: "Haas — pierścień do toczenia szczęk", author: "Haas Automation",
    title: "HJB Jaw Boring Ring — technical details (PDF)",
    url: "https://www.haascnc.com/content/dam/haascnc/ecommerce-assets/linedrawings/lathe_workholding/lathe-boring-rings/technical-details/(05-0510%20to%2005-0515)%20HJB%20jaw%20boring%20ring%20tech%20details.pdf", accessed: "11/2026",
  },
  "cim-dlugie-walki": {
    id: "cim-dlugie-walki", short: "Canadian Metalworking — podparcie długich wałków", author: "L. Luminoso, Canadian Metalworking",
    title: "Finding the right support in long-part turning",
    edition: "2024-01-04",
    url: "https://cimindustry.com/canadianmetalworking/article/metalworking/finding-the-right-support-in-long-part-turning", accessed: "11/2026",
    note: "Reguła L/D 2,5 to wypowiedź S. Askariego (DMG MORI Canada), podana jako reguła kciuka.",
  },
  "nait-ld": {
    id: "nait-ld", short: "Cooper, DeRuntz — L/D a chropowatość", author: "J. Cooper, B. DeRuntz",
    title: "The Relationship Between the Workpiece Extension Length/Diameter Ratio and Surface Roughness in Turning Applications, Journal of Industrial Technology (NAIT)",
    edition: "2007",
    url: "https://iastatedigitalpress.com/jtmae/article/14213/galley/12977/view", accessed: "11/2026",
    note: "Reguła 3–5:1 przytoczona w pracy z informacji Kennametal (2005).",
  },
  "sandvik-toczenie-ustawienie": {
    id: "sandvik-toczenie-ustawienie", short: "Sandvik Coromant — ustawienie narzędzia przy toczeniu", author: "Sandvik Coromant",
    title: "Turning tool set-up (strona producenta)",
    url: "https://www.sandvik.coromant.com/en-us/knowledge/general-turning/tool-set-up", accessed: "11/2026",
    internal: "Strona renderowana skryptem; zalecenie podparcia przeciwwrzecionem albo konikiem i tabela maksymalnego wysięgu wytaczaków (stalowe 4/3/3 × BD, węglikowe 6/5/5, stalowe tłumione 7–10/5/5, węglikowe wzmacniane tłumione 14/7/7 dla toczenia/rowków/gwintów) potwierdzone wynikiem wyszukiwarki z tej strony (11–12/2026).",
  },
  "haas-m21-m22": {
    id: "haas-m21-m22", short: "Haas — M21/M22 konik", author: "Haas Automation",
    title: "M21 / M22 Tailstock Advance/Retract (Optional) — opis kodu M tokarki",
    url: "https://www.haascnc.com/service/codes-settings.type=mcode.machine=lathe.value=M21.html", accessed: "11/2026",
    internal: "Strona z menu przed treścią; treść (ostrzeżenie o M21 przy koniku ustawionym ręcznie, ustawienia 105, 341, 342) potwierdzona wynikiem wyszukiwarki z tej strony i strony M22.",
  },
  "helical-guidebook": {
    id: "helical-guidebook", short: "Helical Solutions — Machining Guidebook", author: "Helical Solutions",
    title: "Machining Guidebook — poradnik obróbki frezami trzpieniowymi",
    edition: "© 2016",
    url: "https://web.mae.ufl.edu/designlab/Advanced%20Manufacturing/Helical_Machining_Guidebook.pdf", accessed: "11/2026",
    note: "Strony — numeracja PDF.",
    internal: "Kopia poradnika producenta na stronie uczelni (University of Florida); wersji na stronie producenta nie znaleziono.",
  },
  // ── Technologia (V3.1a): geometria ostrza i frezy ──
  "iso3002-1": {
    id: "iso3002-1", short: "ISO 3002-1", author: "ISO",
    title: "ISO 3002-1 — Basic quantities in cutting and grinding — Part 1: Geometry of the active part of cutting tools — General terms, reference systems, tool and working angles, chip breakers",
    edition: "1982 (wydanie 2), zmiana Amd 1:1992",
    url: "https://www.iso.org/standard/8052.html", accessed: "11/2026",
    note: "Kąty narzędzia w układzie narzędzia (przed zamocowaniem); kąty robocze w czasie skrawania mogą się od nich różnić.",
    internal: "Definicje i zależności przeczytane z normy indyjskiej IS 11522 (Part 1)-1986, identycznej z ISO 3002/1-1982 (law.resource.org/pub/in/bis/S01/is.11522.1.1986.pdf, tekst OCR). Numery punktów jak w normie. Samego tekstu ISO nie sprawdzono.",
  },
  "mmc-geometria-toczenie": {
    id: "mmc-geometria-toczenie", short: "Mitsubishi Materials — kąty ostrza noża tokarskiego", author: "Mitsubishi Materials",
    title: "Basic Turning — kurs e-learningowy producenta, rozdział Tool geometry (kąty ostrza i ich wpływ)",
    url: "https://www.mmc-carbide.com/permanent/courses/75/tool-geometry.html", accessed: "11/2026",
    note: "Zależności ogólne; kąty konkretnej płytki i oprawki podaje katalog.",
  },
  "mmc-katy-frez-czolowy": {
    id: "mmc-katy-frez-czolowy", short: "Mitsubishi Materials — kąty ostrza głowicy frezowej", author: "Mitsubishi Materials",
    title: "Function of each cutting edge angle in face milling — kąty natarcia osiowy i promieniowy, kąt przystawienia, kąt pochylenia (informacja techniczna producenta)",
    url: "https://mitsubishicarbide.net/contents/mmus/enus/html/product/technical_information/information/f_shoumen.html", accessed: "11/2026",
  },
  "mmc-asx445": {
    id: "mmc-asx445", short: "Mitsubishi Materials — głowica ASX445", author: "Mitsubishi Materials",
    title: "ASX445 — głowica frezowa 45° na płytki SEMT13T3: kąt przystawienia, osiowy (GAMP) i promieniowy (GAMF) kąt natarcia (karta produktu, ISO 13399)",
    url: "https://mmusec.mmc-carbide.com/products/156283", accessed: "12/2026",
    internal: "ASX445R0405E: KAPR 45, GAMP 20, GAMF −10; mniejsze średnice GAMF −13, większe GAMP 23 (karty 408356, 156241). Proporcje korpusu w modelu: tabela ASX445-063A05R (DC 63, LF 40, DCON 22, CBDP 20, DAH 11, DCSFMS 50, KWW 10,4, L8 6,3) z katalogu MISUMI s. 1352, jp.c.misumi-ec.com/book/MME1_T02/pdf/1352.pdf.",
  },
  "mmc-semt13t3": {
    id: "mmc-semt13t3", short: "Mitsubishi Materials — płytka SEMT13T3", author: "Mitsubishi Materials",
    title: "SEMT13T3AGSN-JM — płytka do głowicy 45°: okrąg wpisany, grubość, kąt przyłożenia, ścinek wygładzający, promień naroża (karta produktu)",
    url: "https://www.mitsubishicarbide.net/mmus/enus/rotating_inserts/no_srs/20091918", accessed: "12/2026",
    internal: "Wymiary w calach: IC .528 (13,4 mm), S .156 (3,97), AN 20°, BS .075 (1,9), RE .059 (1,5), D1 .169 (4,3), KRINS 45°.",
  },
  "mmc-apx3000": {
    id: "mmc-apx3000", short: "Mitsubishi Materials — frez APX3000", author: "Mitsubishi Materials",
    title: "APX3000 — frez 90° na płytki AOMT1236: kąt przystawienia, osiowy (GAMP) i promieniowy (GAMF) kąt natarcia (karta produktu, ISO 13399)",
    url: "https://mmusec.mmc-carbide.com/products/351548", accessed: "12/2026",
    internal: "APX3000R2506B: KAPR 90, GAMP 22, GAMF 27 — bez znaku (ASX445 na tej samej stronie ma znak minus). W modelu R.R. −27° (decyzja Łukasza 2026-12-06): przy +27° obwód płytki o AN 11° nie miałby przyłożenia. Proporcje korpusu: APX3000R08009CA (DC 80, LF 50, DCON 25,4, CBDP 26, DAH 13, KWW 9,5, L8 6, DHUB 70), mmc-carbide.com/us/webcatalog/product/20065911.",
  },
  "mmc-aomt1236": {
    id: "mmc-aomt1236", short: "Mitsubishi Materials — płytka AOMT1236", author: "Mitsubishi Materials",
    title: "AOMT123608PEER — płytka do frezu APX3000: długość, szerokość, grubość, kąt przyłożenia, promień naroża (karta produktu)",
    url: "https://mitsubishicarbide.net/mmus/enus/rotating_inserts/no_srs/20091960", accessed: "12/2026",
    internal: "L 12, LE 10, W1 6,6, S 3,6, AN 11°, BS 1,2, RE 0,8, D1 2,95 mm.",
  },
  "sandvik-frezowanie-czolowe": {
    id: "sandvik-frezowanie-czolowe", short: "Sandvik Coromant — frezowanie czołowe", author: "Sandvik Coromant",
    title: "Face milling — frezowanie czołowe: kąt przystawienia, średnica i położenie głowicy, wejście w materiał (strona producenta)",
    url: "https://www.sandvik.coromant.com/en-us/knowledge/milling/face-milling", accessed: "11/2026",
    internal: "Strona renderowana skryptem — narzędzie do pobierania stron nie czyta treści. Zdania potwierdzone w wynikach wyszukiwarki z tej strony (11/2026): 45° najczęściej, 90° do ścianek cienkich i słabo zamocowanych, średnica 20–50% większa od przedmiotu, wtoczenie w materiał (roll into cut), położenie poza osią przy krawędziach cienkich ścianek. Do sprawdzenia w przeglądarce.",
  },
  // ── Technologia (V3.5a cz. 1): strategie — zgrubna i wykańczająca, wejście w materiał ──
  "seco-naddatek": {
    id: "seco-naddatek", short: "Seco Tools — naddatek na wykańczanie", author: "J. Ball (Seco Tools)",
    title: "Jay's Seco TechTalk: How much stock should you leave prior to your finish pass with Solid End Mills?",
    url: "https://www.secotools.com/article/finish_stock_allowance_with_solid_end_mills", accessed: "11/2026",
  },
  "fraisa-naddatki": {
    id: "fraisa-naddatki", short: "FRAISA — naddatki w kieszeni", author: "FRAISA",
    title: "NX face-finishing milling cutter — przykładowy przebieg obróbki kieszeni (prospekt, s. 5)",
    url: "https://www.fraisa.com/assets/media/blaetterprospekt/nx-stirnschlichtfraeser/en/5", accessed: "11/2026",
  },
  "sandvik-rampowanie": {
    id: "sandvik-rampowanie", short: "Sandvik Coromant — wejście po rampie i helisie", author: "Sandvik Coromant",
    title: "Ramping: two axis linear and circular (strona producenta)",
    url: "https://www.sandvik.coromant.com/en-gb/knowledge/milling/milling-holes-cavities-pockets/ramping", accessed: "11/2026",
    internal: "Strona renderowana skryptem; zdania o przewadze rampy kołowej (łagodniej, współbieżnie, lepszy odpływ wióra) i Dm max = 2 × D3 z czopem na dnie potwierdzone wynikami wyszukiwarki (wersje en-gb i th-th).",
  },
  "tungaloy-helisa": {
    id: "tungaloy-helisa", short: "Tungaloy — frezowanie po helisie", author: "Tungaloy",
    title: "Mastering Helical Milling: Complete Guide to Tool Selection, Ramping Angle Calculation, and Cutting Parameter Optimization",
    url: "https://tungaloy.com/?p=747457", accessed: "11/2026",
  },
  "iscar-helisa": {
    id: "iscar-helisa", short: "ISCAR — helisa i rampa (obróbka ciężka)", author: "ISCAR",
    title: "ISCAR's solutions for Heavy Machining 2022 — Milling hole by helical interpolation, ramp down milling (s. 27)",
    url: "https://www.iscar.com/Catalogs/publication-2022/english-1/ISCARs-solutions-for-Heavy-Machining-2022/flipview-ISCARs-solutions-for-Heavy-Machining-2022/files/basic-html/page27.html", accessed: "11/2026",
  },
  "seco-helisa": {
    id: "seco-helisa", short: "Seco Tools — interpolacja helikalna", author: "J. Ball (Seco Tools)",
    title: "Helical Interpolate Like A Pro (Seco TechTalk)",
    url: "https://secotools.com/article/125931", accessed: "11/2026",
  },
  "sandvik-tor-freza": {
    id: "sandvik-tor-freza", short: "Sandvik Coromant — tor freza i tworzenie wióra", author: "Sandvik Coromant",
    title: "Cutter path and chip formation in milling — wejście, łuk przyporu i wyjście ostrza, położenie freza (strona producenta)",
    url: "https://www.sandvik.coromant.com/en-us/knowledge/milling/cutter-path-and-chip-formation", accessed: "11/2026",
    internal: "Strona renderowana skryptem — zdania potwierdzone w wynikach wyszukiwarki z tej strony (11/2026): Dc o 20–50% większe od ae, frez poza osią, wyjście z materiału najbardziej wrażliwe, gruby wiór na wyjściu przy wejściu na wprost. Do sprawdzenia w przeglądarce.",
  },
  "sandvik-frezowanie-kopiowe": {
    id: "sandvik-frezowanie-kopiowe", short: "Sandvik Coromant — frezowanie kopiowe", author: "Sandvik Coromant",
    title: "Profile milling — frezowanie kopiowe: płytki okrągłe, frezy z promieniem i frezy kuliste (strona producenta)",
    url: "https://www.sandvik.coromant.com/en-us/knowledge/milling/profile-milling", accessed: "11/2026",
    internal: "Strona renderowana skryptem — zdanie o płytkach okrągłych i promieniu (zgrubnie) i frezach kulistych (wykańczająco) potwierdzone w wyniku wyszukiwarki (11/2026); podział na co najmniej trzy etapy i stały naddatek — wynik wyszukiwarki 11/2026 (V3.5a).",
  },
  "sandvik-rowki": {
    id: "sandvik-rowki", short: "Sandvik Coromant — frezowanie rowków", author: "Sandvik Coromant",
    title: "Groove or slot milling — frezowanie rowków frezem tarczowym, frezem z długą krawędzią i frezem trzpieniowym (strona producenta)",
    url: "https://www.sandvik.coromant.com/en-us/knowledge/milling/groove-or-slot-milling", accessed: "11/2026",
    internal: "Strona renderowana skryptem — treść potwierdzona w wyniku wyszukiwarki (11/2026).",
  },
  "sandvik-corom331": {
    id: "sandvik-corom331", short: "Sandvik Coromant — frez tarczowy CoroMill 331", author: "Sandvik Coromant",
    title: "How to use CoroMill 331 — frez tarczowy trzystronny i dwustronny: dobór korpusu, montaż zestawu (strona producenta)",
    url: "https://www.sandvik.coromant.com/en-us/tools/milling-tools/cut-off-slot-and-groove-milling-tools/coromill-331/how-to-use-coromill-331", accessed: "11/2026",
    internal: "Strona renderowana skryptem — treść potwierdzona w wyniku wyszukiwarki (11/2026).",
  },
  "sandvik-fazowanie": {
    id: "sandvik-fazowanie", short: "Sandvik Coromant — frezowanie faz", author: "Sandvik Coromant",
    title: "Chamfer milling — frezowanie faz: dobór narzędzia, dane skrawania, programowanie (strona producenta)",
    url: "https://www.sandvik.coromant.com/en-gb/knowledge/milling/chamfer-milling", accessed: "11/2026",
    internal: "Strona renderowana skryptem — treść potwierdzona w wynikach wyszukiwarki (11/2026).",
  },
  "sandvik-corom316-faza": {
    id: "sandvik-corom316-faza", short: "Sandvik Coromant — głowice do faz CoroMill 316", author: "Sandvik Coromant",
    title: "Milling heads for chamfer milling — CoroMill 316: kąty fazy, nawiercanie głowicą dwuostrzową (strona producenta)",
    url: "https://sandvik.coromant.com/en-gb/tools/milling-tools/solid-carbide-end-mills/coromill-316/milling-heads-for-chamfer-milling", accessed: "11/2026",
  },
  "imco-kulisty": {
    id: "imco-kulisty", short: "IMCO — frezy kuliste: średnica efektywna i grzbiety", author: "IMCO Carbide Tool",
    title: "Adjustments for Ball Nose End Mills — średnica efektywna, wysokość grzbietów (karta techniczna producenta)",
    url: "https://cms.imcousa.com/wp-content/uploads/2021/01/Adjustments-for-Ball-Nose-Endmills.pdf", accessed: "11/2026",
    note: "Wzór na wysokość grzbietów jest przybliżony.",
  },
  "datron-teowy": {
    id: "datron-teowy", short: "DATRON — frez do rowków teowych", author: "DATRON",
    title: "T-Slot Mill — opis narzędzia w sklepie producenta",
    url: "https://shop.datron.com/?p=9504", accessed: "11/2026",
  },
  haas: {
    id: "haas", short: "Haas — kody G frezarki", author: "Haas Automation",
    title: "Mill Operator's Manual — G-codes",
    control: "maszyny Haas — nie dowolny Fanuc",
    url: "https://www.haascnc.com", accessed: "10/2026",
  },
  "haas-ap602": {
    id: "haas-ap602", short: "Haas — G84 Tapping Canned Cycle", author: "Haas Automation",
    title: "G84 Tapping Canned Cycle",
    edition: "04/2016", number: "AP-602",
    control: "frezarki Haas — na innych sterowaniach potwierdź w ich dokumentacji",
    internal: "Wcześniej cytowany w treści karty G84 (notka „Źródło: …”), przeniesiony do pola sources w paczce X.",
  },
  harvey: {
    id: "harvey", short: "Harvey Performance — Spot Drilling", author: "Harvey Performance Company",
    title: "In The Loupe: Choosing the Right Spot Drill — dobór kąta nawiertaka do kąta wiertła",
    url: "https://www.harveyperformance.com", accessed: "10/2026",
  },
  vergnano: {
    id: "vergnano", short: "Vergnano — geometria gwintowników", author: "Vergnano",
    title: "Technical information — oznaczenia geometrii gwintowników (formy nakroju)",
    url: "https://www.vergnano.com", accessed: "10/2026",
  },
  // V3.1b Otwory (2026-11-28)
  "mmc-wiercenie": {
    id: "mmc-wiercenie", short: "Mitsubishi Materials — kurs wiercenia", author: "Mitsubishi Materials",
    title: "Advanced Drilling — kurs: budowa wiertła, kąt wierzchołkowy, chłodzenie, dobór wiertła",
    url: "https://www.mmc-carbide.com/permanent/courses/68/parts%2c-properties---functions.html", accessed: "11/2026",
  },
  "sandvik-wzory-wiercenie": {
    id: "sandvik-wzory-wiercenie", short: "Sandvik Coromant — wzory wiercenia", author: "Sandvik Coromant",
    title: "Drilling formulas and definitions — obroty, posuw na obrót i posuw minutowy przy wierceniu (strona producenta)",
    url: "https://www.sandvik.coromant.com/en-us/knowledge/machining-formulas-definitions/drilling-formulas-definitions", accessed: "11/2026",
    internal: "Strona renderowana skryptem, wzory obrazkami; treść (n, vf, fn; prędkość skrawania wiertła z płytkami spada od 100% na obwodzie do zera w osi) potwierdzona wynikiem wyszukiwarki.",
  },
  "sandvik-wzory-wiercenie-arkusz": {
    id: "sandvik-wzory-wiercenie-arkusz", short: "Sandvik Coromant — arkusz wzorów wiercenia", author: "Sandvik Coromant",
    title: "Formulas and definitions for drilling — metric (arkusz wzorów z materiałów szkoleniowych, s. H 81)",
    url: "https://cdn.sandvik.coromant.com/files/sitecollectiondocuments/services/metal-cutting-e-learning/formulas-and-definitions/formulas-and-deinitions-for-drilling-metric-enu.pdf", accessed: "12/2026",
    internal: "Treść PDF potwierdzona wynikiem wyszukiwarki (12/2026): vf = fn · n, vc = π · Dc · n / 1000, n = vc · 1000 / (π · Dc), Q = vc · Dc · fn / 4, Pc = vc · Dc · fn · kc / (240 · 10³), Mc = Pc · 30 · 10³ / (π · n), Ff ≈ 0,5 · kc · (Dc / 2) · fn · sin κr; jednostki: Pc kW, Mc Nm, Ff N, Q cm³/min.",
  },
  "sumitomo-wiertla-plytki": {
    id: "sumitomo-wiertla-plytki", short: "Sumitomo Electric — wiertła z płytkami na tokarce", author: "Sumitomo Electric Hardmetal",
    title: "SCI General Catalog 2021–2022 — Indexable Insert Drills WDX Type, Lathe Machining Guidelines",
    edition: "2021–2022",
    url: "https://online.flippingbook.com/view/895750/944", accessed: "11/2026",
    note: "Zalecenia dla wierteł WDX tego producenta; inne wiertła — według ich katalogu.",
  },
  "iscar-wiercenie": {
    id: "iscar-wiercenie", short: "ISCAR — poradnik wiercenia", author: "ISCAR",
    title: "Drilling Handbook — wiertła z płytkami wymiennymi",
    url: "https://www.iscar.com/Catalogs/Publication/english_1/Drilling_Handbook/Drilling_Handbook_flipview/files/basic-html/page102.html", accessed: "11/2026",
  },
  "sandvik-wiercenie-promieniowe": {
    id: "sandvik-wiercenie-promieniowe", short: "Sandvik Coromant — wiercenie z przesunięciem promieniowym", author: "Sandvik Coromant",
    title: "Radial adjusted drilling — zmiana średnicy wiertła z płytkami przez przesunięcie (strona producenta)",
    url: "https://www.sandvik.coromant.com/en-us/knowledge/drilling/radial-adjusted-drilling", accessed: "11/2026",
    internal: "Strona renderowana skryptem; zdania potwierdzone wynikiem wyszukiwarki.",
  },
  "titan-nawiertaki": {
    id: "titan-nawiertaki", short: "Titan USA (Harvey Performance) — nawiertaki", author: "Titan USA, Harvey Performance Company",
    title: "Spot Drills — Carbide: kąty 90°, 120°, 142°; kąt nawiertaka równy kątowi wiertła albo większy (strona producenta)",
    url: "https://www.titancuttingtools.com/products/spot-drills", accessed: "11/2026",
  },
  din333: {
    id: "din333", short: "DIN 333", author: "DIN",
    title: "DIN 333 — Zentrierbohrer 60°; Form R, A und B (nawiertaki do nakiełków 60°, formy R, A i B)",
    edition: "1986-04",
    url: "https://www.din.de/en/wdc-beuth:din21:1284124", accessed: "11/2026",
    internal: "Treści normy nie czytano — tytuł i formy z karty normy w katalogu DIN; forma A bez stożka ochronnego potwierdzona kartą produktu RECA.",
  },
  "reca-din333": {
    id: "reca-din333", short: "RECA — nawiertak DIN 333 forma A", author: "RECA",
    title: "HSS centre drill bit DIN 333 — forma A, kąt 60°, bez stożka ochronnego (karta produktu)",
    url: "https://shop.recanorm.de/Complete-catalogue/HSS-centre-drill-bit-DIN-333/1601CL02_03030601.cyid/1601.cgid/en/US/EUR", accessed: "11/2026",
  },
  "sandvik-typ-gwintownika": {
    id: "sandvik-typ-gwintownika", short: "Sandvik Coromant — wybór rodzaju gwintownika", author: "Sandvik Coromant",
    title: "How to choose the right type of tap — rowki proste, ostrze śrubowe, rowki śrubowe, gwintownik wygniatający (strona producenta)",
    url: "https://www.sandvik.coromant.com/en-gb/knowledge/threading/tapping/how-to-choose-tap-type", accessed: "11/2026",
    internal: "Strona renderowana skryptem; podział na cztery rodzaje i cechy gwintownika wygniatającego potwierdzone wynikiem wyszukiwarki.",
  },
  "seco-gwintowniki": {
    id: "seco-gwintowniki", short: "Seco Tools — gwintowniki", author: "Seco Tools",
    title: "Elevate Thread Quality and Cost Effectiveness with Seco's Experts — rowki, formy nakroju, oprawki (artykuł producenta)",
    url: "https://www.secotools.com/article/124478", accessed: "11/2026",
  },
  "sandvik-frezowanie-gwintow": {
    id: "sandvik-frezowanie-gwintow", short: "Sandvik Coromant — frezowanie gwintów", author: "Sandvik Coromant",
    title: "Thread milling application tips — kierunek obiegu, wejście i wyjście, osie X, Y, Z (strona producenta)",
    url: "https://www.sandvik.coromant.com/en-us/knowledge/threading/thread-milling/application-tips", accessed: "11/2026",
    internal: "Strona renderowana skryptem; zdania potwierdzone wynikiem wyszukiwarki.",
  },
  "iscar-frezowanie-gwintow": {
    id: "iscar-frezowanie-gwintow", short: "ISCAR — poradnik gwintowania, frezowanie gwintów", author: "ISCAR",
    title: "Threading Handbook — Thread Milling: zalety i zasada frezowania gwintów",
    url: "https://iscar.com/Catalogs/flipview/reference-user-guides/Threading_Handbook/files/basic-html/page154.html", accessed: "11/2026",
  },
  "iscar-frez-gwint-program": {
    id: "iscar-frez-gwint-program", short: "ISCAR — program frezowania gwintu wewnętrznego", author: "ISCAR",
    title: "Milling Catalog, User Guide — Thread Milling CNC Program for Internal Thread (gwint prawy, współbieżnie, od dołu)",
    url: "https://iscar.com/Catalogs/flipview/flipview2022/english-1/MILLING-CATALOG-38_2021-p319-548/files/basic-html/page121.html", accessed: "11/2026",
  },
  "cte-frezowanie-gwintow": {
    id: "cte-frezowanie-gwintow", short: "Cutting Tool Engineering — frezowanie gwintów", author: "Cutting Tool Engineering",
    title: "Thread milling, simplified — frezy jedno- i wielozarysowe, interpolacja śrubowa (artykuł)",
    url: "https://ctemag.com/articles/thread-milling-simplified/", accessed: "11/2026",
  },
  "hartner-rozwiertaki": {
    id: "hartner-rozwiertaki", short: "Hartner — katalog rozwiertaków", author: "Hartner",
    title: "Reibahlen / Reamers 2025 — rozwiertaki H7, zalecany naddatek na rozwiercanie (katalog producenta)",
    edition: "2025",
    url: "https://www.hartner.de/wp-content/uploads/2025/12/HAR_Reibahlen_2025_EN_Web.pdf", accessed: "11/2026",
    note: "Naddatki dla rozwiertaków tego producenta; inne narzędzia — według ich katalogu.",
  },
  "sandvik-rozwiercanie": {
    id: "sandvik-rozwiercanie", short: "Sandvik Coromant — rozwiercanie", author: "Sandvik Coromant",
    title: "How to ream a hole — naddatek, otwór wstępny, wejście na skos (strona producenta)",
    url: "https://www.sandvik.coromant.com/en-gb/knowledge/reaming/how-to-ream-a-hole", accessed: "11/2026",
    internal: "Strona renderowana skryptem; zdania potwierdzone wynikiem wyszukiwarki.",
  },
  "sandvik-wytaczanie-zgrubne": {
    id: "sandvik-wytaczanie-zgrubne", short: "Sandvik Coromant — wytaczanie zgrubne", author: "Sandvik Coromant",
    title: "Rough boring — wytaczanie wieloostrzowe, stopniowe i jednoostrzowe (strona producenta)",
    url: "https://www.sandvik.coromant.com/en-gb/knowledge/boring/rough-boring", accessed: "11/2026",
    internal: "Strona renderowana skryptem; zdania potwierdzone wynikiem wyszukiwarki.",
  },
  "sandvik-wytaczanie-dokladne": {
    id: "sandvik-wytaczanie-dokladne", short: "Sandvik Coromant — wytaczanie dokładne", author: "Sandvik Coromant",
    title: "Finish boring — małe głębokości skrawania, nastawa średnicy, kąt przystawienia (strona producenta)",
    url: "https://www.sandvik.coromant.com/en-gb/knowledge/boring/finish-boring", accessed: "11/2026",
    internal: "Strona renderowana skryptem; zdania potwierdzone wynikiem wyszukiwarki.",
  },
  "taylorjones-rozwiertaki": {
    id: "taylorjones-rozwiertaki", short: "Taylor & Jones — rozwiertaki", author: "Taylor & Jones",
    title: "Reamers — Nomenclature and Definitions; Reaming Tips (materiał producenta)",
    url: "https://web.mae.ufl.edu/designlab/Lab%20Resources/ReamingTips.pdf", accessed: "11/2026",
    note: "Wartości jako punkt wyjścia; dane konkretnego rozwiertaka podaje jego katalog.",
    internal: "Kopia materiału producenta na stronie uczelni (University of Florida); wydania nie podano.",
  },
  // V3.1c — noże tokarskie
  "sandvik-jakosc-toczenie": {
    id: "sandvik-jakosc-toczenie", short: "Sandvik Coromant — jakość przy toczeniu", author: "Sandvik Coromant",
    title: "How to achieve good component quality in turning — wiór, kąt przystawienia, chropowatość, płytki wiper (strona producenta)",
    url: "https://www.sandvik.coromant.com/en-gb/knowledge/general-turning/how-to-achieve-good-component-quality-in-turning", accessed: "11/2026",
    internal: "Strona renderowana skryptem; zdania potwierdzone wynikiem wyszukiwarki.",
  },
  "sandvik-trwalosc-toczenie": {
    id: "sandvik-trwalosc-toczenie", short: "Sandvik Coromant — trwałość ostrza przy toczeniu", author: "Sandvik Coromant",
    title: "How to improve tool life in turning — wpływ vc, fn i ap na trwałość, skutki za małych i za dużych wartości (strona producenta)",
    url: "https://www.sandvik.coromant.com/en-gb/knowledge/general-turning/how-to-improve-tool-life-in-turning", accessed: "12/2026",
    internal: "Strona renderowana skryptem; zdania potwierdzone wynikiem wyszukiwarki (12/2026): vc ma duży wpływ na trwałość, fn mniejszy, ap mały; listy skutków „too low / too high” dla vc, fn, ap.",
  },
  "sandvik-silent-tools-toczenie": {
    id: "sandvik-silent-tools-toczenie", short: "Sandvik Coromant — wytaczaki tłumione, zalecenia", author: "Sandvik Coromant",
    title: "Silent Tools for turning — how to use: wysięg, długość mocowania (strona producenta)",
    url: "https://www.sandvik.coromant.com/en-gb/tools/silent-tools/what-is-silent-tools/silent-tools-turning/how-to-use-silent-tools-turning", accessed: "12/2026",
    internal: "Strona renderowana skryptem; zdania potwierdzone wynikiem wyszukiwarki (12/2026): tłumione wytaczaki przy wysięgu ponad 3 × D, długość mocowania co najmniej 4 × D, stalowe tłumione do 10 × D, węglikowe wzmacniane tłumione ponad 10 × D.",
  },
  "mmc-wytaczak-ld": {
    id: "mmc-wytaczak-ld", short: "Mitsubishi Materials — wysięg wytaczaka i L/D", author: "Mitsubishi Materials",
    title: "Tool overhang and L/D — kurs e-learningowy producenta (toczenie)",
    url: "https://www.mmc-carbide.com/permanent/courses/85/tool-overhand-and-ld.html", accessed: "12/2026",
    internal: "Zdania potwierdzone wynikiem wyszukiwarki (12/2026): L/D = wysięg od imaka do ostrza / średnica; stalowy trzonek przy L/D ponad 4–5 skłonny do drgań, co ogranicza głębokość i posuw; trzonki z węglika i metali ciężkich sztywniejsze.",
  },
  "sandvik-toczenie-wewnetrzne": {
    id: "sandvik-toczenie-wewnetrzne", short: "Sandvik Coromant — toczenie wewnętrzne", author: "Sandvik Coromant",
    title: "Internal turning — wysięg, wielkość narzędzia, płytki pozytywowe, kąt przystawienia (strona producenta)",
    url: "https://www.sandvik.coromant.com/en-gb/knowledge/general-turning/internal-turning", accessed: "11/2026",
    internal: "Strona renderowana skryptem; zdania potwierdzone wynikiem wyszukiwarki.",
  },
  "sandvik-wytaczaki-wysieg": {
    id: "sandvik-wytaczaki-wysieg", short: "Sandvik Coromant — wysięg wytaczaków", author: "Sandvik Coromant",
    title: "Turning application guide — największy zalecany wysięg wytaczaków stalowych, węglikowych i tłumionych (strona producenta)",
    url: "https://www.sandvik.coromant.com/en-gb/turning-appl-guide", accessed: "11/2026",
    note: "Wysięg podany jako wielokrotność średnicy trzonka BD; dane konkretnego wytaczaka podaje katalog.",
    internal: "Strona renderowana skryptem; tabela wysięgów potwierdzona wynikiem wyszukiwarki.",
  },
  "mmc-wytaczak-drgania": {
    id: "mmc-wytaczak-drgania", short: "Mitsubishi Materials — drgania wytaczaka", author: "Mitsubishi Materials",
    title: "Basic Turning — kurs e-learningowy producenta, rozdział Vibrations and cutting resistance of boring bars",
    url: "https://www.mmc-carbide.com/permanent/courses/75/vibrations-and-cutting-resistance-of-boring-bars.html", accessed: "11/2026",
  },
  "mmc-wytaczak-dobor": {
    id: "mmc-wytaczak-dobor", short: "Mitsubishi Materials — dobór wytaczaka", author: "Mitsubishi Materials",
    title: "Basic Turning — kurs e-learningowy producenta, rozdział Selecting a boring bar",
    url: "https://www.mmc-carbide.com/permanent/courses/75/selecting-a-boring-bar.html", accessed: "11/2026",
  },
  "mmc-wzory-toczenie": {
    id: "mmc-wzory-toczenie", short: "Mitsubishi Materials — wzory toczenia", author: "Mitsubishi Materials",
    title: "Formula for turning — prędkość skrawania, posuw, czas skrawania, teoretyczna chropowatość (informacja techniczna producenta)",
    url: "https://www.mmc-carbide.com/en_jp/technical_information/formula/tec_turning_formula", accessed: "11/2026",
    note: "Chropowatość teoretyczna — wysokość nierówności z geometrii naroża; zmierzona zależy też od drgań, zużycia i materiału.",
  },
  "mmc-wzory-frezowanie": {
    id: "mmc-wzory-frezowanie", short: "Mitsubishi Materials — wzory frezowania", author: "Mitsubishi Materials",
    title: "Formula for face milling — prędkość skrawania, posuw na ostrze, posuw stołu, czas skrawania (informacja techniczna producenta)",
    url: "https://www.mmc-carbide.com/us/technical_information/formula/tec_milling_formula", accessed: "11/2026",
  },
  "sandvik-przecinanie": {
    id: "sandvik-przecinanie", short: "Sandvik Coromant — przecinanie", author: "Sandvik Coromant",
    title: "Parting off — wysięg, wysokość osi, zmniejszenie posuwu przy osi, szerokość płytki (strona producenta)",
    url: "https://www.sandvik.coromant.com/en-gb/knowledge/parting-and-grooving/parting-off", accessed: "11/2026",
    internal: "Strona renderowana skryptem; zdania potwierdzone wynikiem wyszukiwarki (wersje en-gb i en-us).",
  },
  "iscar-przecinanie": {
    id: "iscar-przecinanie", short: "ISCAR — przecinanie, ustawienie płytki", author: "ISCAR",
    title: "Turning catalog (inch) 2022 — Parting user guide: ustawienie płytki, wysokość krawędzi względem osi",
    url: "https://iscar.com/Catalogs/publication-2022/english-1/Turning_catalog_INCH_2022_45/flipview_Turning_catalog_INCH_2022_P509-690/files/basic-html/page87.html", accessed: "11/2026",
    note: "Wartości w calach, dla przecinaków TANG-GRIP.",
  },
  "seco-przecinak-150-10": {
    id: "seco-przecinak-150-10", short: "Seco Tools — system przecinania 150.10", author: "Seco Tools",
    title: "150.10 — Parting-Off: ostrze nożowe ze stali szybkotnącej i oprawka (strona producenta)",
    url: "https://www.secotools.com/article/n150_10___parting_off?language=en", accessed: "11/2026",
  },
  "seco-przecinak-karta": {
    id: "seco-przecinak-karta", short: "Seco Tools — nóż do rowków i przecinania (karta)", author: "Seco Tools",
    title: "Groove and cut-off tool — karta informacyjna: wysokość osi, posuw przy końcu przecinania, chłodziwo",
    url: "https://storage.googleapis.com/ma-static/pdf/1679887-faktablad_c145en_english.pdf", accessed: "11/2026",
    internal: "Karta opisuje „Seco's cut-off tool”; plik na serwerze zewnętrznym, wydawcy (Seco czy dystrybutor) i daty wydania nie potwierdzono.",
  },
  "sandvik-dosuw-gwint": {
    id: "sandvik-dosuw-gwint", short: "Sandvik Coromant — sposób dosuwu przy toczeniu gwintu", author: "Sandvik Coromant",
    title: "How to choose infeed method in thread turning operations — dosuw zmodyfikowany wzdłuż boku, promieniowy, naprzemienny (strona producenta)",
    url: "https://www.sandvik.coromant.com/en-gb/knowledge/threading/thread-turning/how-to-choose-infeed-method-in-thread-turning-operations", accessed: "11/2026",
    internal: "Strona renderowana skryptem; zdania potwierdzone wynikiem wyszukiwarki.",
  },
  "sandvik-plytka-gwint": {
    id: "sandvik-plytka-gwint", short: "Sandvik Coromant — płytka i podkładka do gwintów", author: "Sandvik Coromant",
    title: "How to choose thread turning insert and shim — płytki z pełnym zarysem i V, nachylenie płytki równe kątowi wzniosu (strona producenta)",
    url: "https://www.sandvik.coromant.com/en-gb/knowledge/threading/thread-turning/how-to-choose-thread-turning-insert-and-shim", accessed: "11/2026",
    internal: "Strona renderowana skryptem; zdania potwierdzone wynikiem wyszukiwarki.",
  },
  "sandvik-gwint-wskazowki": {
    id: "sandvik-gwint-wskazowki", short: "Sandvik Coromant — wskazówki do toczenia gwintów", author: "Sandvik Coromant",
    title: "Thread turning application tips — wiór, średnica przed gwintowaniem, gwinty wielokrotne (strona producenta)",
    url: "https://www.sandvik.coromant.com/en-gb/knowledge/threading/thread-turning/thread-turning-application-tips", accessed: "11/2026",
    internal: "Strona renderowana skryptem; zdania potwierdzone wynikiem wyszukiwarki.",
  },
  "iscar-toczenie-gwintow": {
    id: "iscar-toczenie-gwintow", short: "ISCAR — poradnik gwintowania, toczenie gwintów", author: "ISCAR",
    title: "Threading Handbook — sposoby dosuwu (2.11), głębokość i liczba przejść (2.12), kąt wzniosu i podkładki",
    url: "https://iscar.com/Catalogs/flipview/reference-user-guides/Threading_Handbook/files/basic-html/page117.html", accessed: "11/2026",
  },
  "mmc-gwint-metody": {
    id: "mmc-gwint-metody", short: "Mitsubishi Materials — metody toczenia gwintów", author: "Mitsubishi Materials",
    title: "Threading — guide: sposoby dosuwu, głębokość ostatniego przejścia, przykład programu z dosuwem zmodyfikowanym (informacja techniczna producenta)",
    url: "https://www.mmc-carbide.com/us/technical_information/tec_turning_tools/tec_threading/guide/tec_threading_methods", accessed: "11/2026",
  },
  "kennametal-gwint": {
    id: "kennametal-gwint", short: "Kennametal — dane techniczne noży do gwintów", author: "Kennametal",
    title: "Threading Tools, Technical Data (Top Notch) — kąt dosuwu, sposoby dosuwu, głębokość ostatniego przejścia",
    url: "https://www1.mscdirect.com/images/solutions/kennametal/tnThreadingTechData.pdf", accessed: "11/2026",
    note: "Strony katalogu C58–C60.",
    internal: "Wyciąg z katalogu Kennametal na serwerze dystrybutora (MSC); wydania nie podano.",
  },
  "cnccookbook-g76": {
    id: "cnccookbook-g76", short: "CNCCookbook — cykl G76 na tokarce", author: "CNCCookbook",
    title: "G76 Lathe Threading Cycle — kurs G-kodu: zapis dwublokowy Fanuc, kąt w adresie P a kąt dosuwu",
    url: "https://s3.amazonaws.com/s3.cnccookbook.com/CCCNCGCodeG76LatheThreadingCycle.htm", accessed: "11/2026",
    note: "Poradnik, nie instrukcja sterowania; zakres kątów i działanie cyklu podaje instrukcja maszyny.",
  },
  // C1 — model noża do gwintów: wysokość zarysu i średnica podziałowa
  "iso68-1": {
    id: "iso68-1", short: "ISO 68-1", author: "ISO",
    title: "ISO 68-1:1998 — ISO general purpose screw threads — Basic profile — Part 1: Metric screw threads",
    url: "https://webstore.ansi.org/preview-pages/ISO/preview_ISO+68-1-1998.pdf", accessed: "11/2026",
    note: "Zarys podstawowy gwintu metrycznego: kąt 60°, H = 0,866 · P, d2 = d − 0,6495 · P; głębokość gwintu zewnętrznego około 0,614 · P.",
    internal: "Tekstu normy nie czytano (strona tytułowa podglądu ANSI). Wartości: Engineers Edge „ISO 68-1 Metric Thread Profile” (głębokość 0,614 × P, ścięcie 1/8 i 1/4 H) i tabela LBL threadtech.pdf (H = 0,866025P, d2 = d − 0,649519P).",
  },
  "boltscience-whitworth": {
    id: "boltscience-whitworth", short: "Bolt Science — gwint Whitwortha", author: "Bolt Science",
    title: "Information on Screw Threads — British Standard Whitworth (BSW): kąt 55°, głębokość i promień zarysu",
    url: "https://www.boltscience.com/pages/screw4.htm", accessed: "11/2026",
    note: "Głębokość zarysu 0,640327 · P, promień wierzchołka i dna 0,137329 · P.",
    internal: "Średnica podziałowa d2 = d − 0,640327 · P — RoyMech „Pipe Threads” (BS EN ISO 228), sprawdzone w wyszukiwarce.",
  },
  // V3.2a — oznaczenie płytek ISO 1832
  iso1832: {
    id: "iso1832", short: "ISO 1832", author: "ISO",
    title: "ISO 1832:2017 — Indexable inserts for cutting tools — Designation",
    edition: "2017 (wydanie 6), potwierdzona 2022",
    url: "https://www.iso.org/standard/69202.html", accessed: "11/2026",
    note: "Pozycje 1–7 obowiązkowe (rozdz. 5.1–5.7), stan krawędzi i kierunek posuwu opcjonalne (rozdz. 6.2–6.3); wartości tolerancji, wielkości i grubości w tabelach i załącznikach A–B normy.",
    internal: "Tekstu normy nie czytano. Zakres i spis treści: strona ISO i spis treści DIN ISO 1832 udostępniony przez DIN (din.de, plik toc-2649995). Litery i wartości z katalogów producentów (kennametal-plytki-oznaczenie, iscar-poradnik-narzedzia, kyocera-plytki-oznaczenie).",
  },
  // Labs (2026-12-07) — wiertło pod gwint: wymiary nominalne i granice średnicy wewnętrznej gwintu 6H
  iso724: {
    id: "iso724", short: "ISO 724", author: "ISO",
    title: "ISO 724:2023 — ISO general purpose metric screw threads — Basic dimensions",
    edition: "2023 (wydanie 3)",
    url: "https://standards.iteh.ai/catalog/standards/iso/e95db92c-4080-4105-9dd6-5d42b9923765/iso-724-2023", accessed: "12/2026",
    note: "Wzory na średnicę podziałową i wewnętrzną z rozdz. 5; tabela 1 podaje wartości zaokrąglone do 0,001 mm.",
    internal: "Czytano próbkę normy (iteh, rozdz. 4–5): D1 = d − 1,082 532 P.",
  },
  "iso965-2": {
    id: "iso965-2", short: "ISO 965-2", author: "ISO",
    title: "ISO 965-2:1998 — ISO general purpose metric screw threads — Tolerances — Part 2: Limits of sizes for general purpose external and internal screw threads — Medium quality",
    edition: "1998",
    url: "https://cdn.standards.iteh.ai/samples/23594/74d3eec3e0d04d999a1680f11b4f04ec/ISO-965-2-1998.pdf", accessed: "12/2026",
    note: "Granice wymiarów gwintów o jakości średniej (6H/6g). W 2025 r. ISO wydało ISO 965-6 z granicami wymiarów — przy odbiorze sprawdzaj wydanie wskazane na rysunku.",
    internal: "Czytano próbkę normy (iteh, tab. 3 — gwinty drobnozwojne 6H: M8×1, M10×1, M10×1,25, M12×1,25). Wartości dla gwintów zwykłych potwierdzone w wyciągu z DIN 13 (ganter-din13) i ISO/R 965-2:1969 (próbka iteh: M4–M10).",
  },
  "ganter-din13": {
    id: "ganter-din13", short: "Ganter Norm — wyciąg z DIN 13", author: "Otto Ganter GmbH",
    title: "Specifications and extracts from DIN/ISO standards — Metric ISO threads, DIN 13 extract, tolerance fields 6g/6H (informacja producenta)",
    url: "https://www.ganternorm.com/fileadmin/user_upload/downloads/technischer%20anhang/technical_information/13_gewinde.pdf", accessed: "12/2026",
    note: "Wyciąg z normy przygotowany przez producenta części znormalizowanych — nie zastępuje tekstu normy.",
    internal: "Tabela gwintów zwykłych 6H: D1 min/max dla M3–M20 zgodne z ISO 724 (D1 min) i ISO 965-2.",
  },
  // V3.2f — oznaczenie oprawek ISO 5608 (wpisy obok ISO 1832, żeby nie zderzać się z końcem rejestru)
  iso5608: {
    id: "iso5608", short: "ISO 5608", author: "ISO",
    title: "ISO 5608:1995 — Turning and copying tool holders and cartridges for indexable inserts — Designation",
    url: "https://www.iso.org/standard/21905.html", accessed: "11/2026",
    note: "Pozycje 1–9 obowiązkowe, 10 (tolerancje specjalne) opcjonalna; producent może dodać do trzech znaków po kresce. Wytaczaki — ISO 6261.",
    internal: "Czytano próbkę normy (iteh, rozdz. 1–4.8). Tabela 3 (odmiany) w próbce częściowo nieczytelna dla liter M i Q–Y; tabela 6 (długości) poza próbką.",
  },
  "mmc-oprawki-oznaczenie": {
    id: "mmc-oprawki-oznaczenie", short: "Mitsubishi Materials — oznaczenie oprawek zewnętrznych", author: "Mitsubishi Materials",
    title: "Identification — ISO codes key, turning tools for external machining (informacja producenta)",
    url: "https://www.mitsubishicarbide.net/contents/mhg/de/html/product/product_guide/information/turning/bite_1.html", accessed: "11/2026",
    note: "Długości oprawki: D 60 … U 350 mm; wielkość płytki według kształtu.",
  },
  "mmc-pclnr-2525m12": {
    id: "mmc-pclnr-2525m12", short: "Mitsubishi Materials — oprawka PCLNR2525M12", author: "Mitsubishi Materials",
    title: "PCLNR2525M12 — karta produktu (KAPR 95°, LF 150 mm, H i B 25 mm, płytka CN..1204)",
    url: "https://mitsubishicarbide.net/mht/enuk/small_tools/10000027/20054128", accessed: "11/2026",
  },
  "kyocera-oprawki-zewnetrzne": {
    id: "kyocera-oprawki-zewnetrzne", short: "Kyocera — oprawki do toczenia zewnętrznego", author: "Kyocera",
    title: "Katalog narzędzi skrawających, rozdział D External Toolholders (2021) — oprawka PCLN (dźwignia), płytki CN..1204",
    url: "https://asia.kyocera.com/products/cuttingtools/wp-content/uploads/2021/05/D_compressed.pdf", accessed: "11/2026",
    internal: "S. D9: dla PCLN kąt natarcia bocznego −6° i kąt pochylenia −6°; części mocowania: dźwignia LL-2N, śruba LS-2N, podkładka LC-42N, kołek podkładki LSP-2. Odczyt przez WebFetch z PDF (kolumny tabeli wymiarów nieprzypisane — wymiarów nie użyto).",
  },
  "tungaloy-oprawki-oznaczenie": {
    id: "tungaloy-oprawki-oznaczenie", short: "Tungaloy — klucz oznaczeń oprawek zewnętrznych", author: "Tungaloy",
    title: "General Catalogue 2021–2022, rozdział C External turning — identification system (litery odmian z kątami)",
    url: "https://tungaloy.com/wpdata/wp-content/uploads/GC_2021-2022_US_C_Ex.Turning.pdf", accessed: "11/2026",
    internal: "Tekst katalogu wyciągnięty z układu graficznego; kąty liter K, N, V, L odczytane z wyniku wyszukiwarki.",
  },
  "kennametal-plytki-oznaczenie": {
    id: "kennametal-plytki-oznaczenie", short: "Kennametal — system oznaczania płytek", author: "Kennametal",
    title: "Kennametal Milling Insert Identification System — kształt, kąt przyłożenia, klasy tolerancji, otwór i łamacz, grubość, naroże, krawędź (wyciąg katalogu)",
    url: "https://www1.mscdirect.com/images/solutions/kennametal/millingInsertIdSystem.pdf", accessed: "11/2026",
    note: "Strony M28–M31. System oparty na ISO i ANSI; wartości konkretnej płytki podaje jej tabela wymiarów.",
    internal: "Wyciąg katalogu Kennametal na serwerze dystrybutora (MSC); wydania nie podano. Tekst tabel z PDF częściowo rozsypany — przypisanie kolumn tolerancji niepewne, dlatego liczbowych tolerancji nie używamy.",
  },
  "iscar-poradnik-narzedzia": {
    id: "iscar-poradnik-narzedzia", short: "ISCAR — Get to Know Cutting Tools", author: "ISCAR",
    title: "Get to Know Cutting Tools — ISCAR's Reference Guide, rozdział Insert Designation",
    url: "https://www.iscar.com/Catalogs/Publication/english_1/Cutting_tools_user_guide/Cutting_tools_user_guide.pdf", accessed: "11/2026",
    note: "s. 68–70: siedem symboli obowiązkowych, przykład CNMG 120404, oznaczenie łamacza ISCAR (F3P).",
  },
  "mmc-oznaczenie-plytek": {
    id: "mmc-oznaczenie-plytek", short: "Mitsubishi Materials — oznaczenie płytek tokarskich", author: "Mitsubishi Materials",
    title: "Kurs e-learningowy producenta (85), rozdział Insert turning identification code — kąt przyłożenia, klasy tolerancji",
    url: "https://www.mmc-carbide.com/permanent/courses/85/insert-turning-identification-code.html", accessed: "11/2026",
  },
  "kyocera-plytki-oznaczenie": {
    id: "kyocera-plytki-oznaczenie", short: "Kyocera — oznaczenie płytek tokarskich", author: "Kyocera",
    title: "Turning Indexable Inserts Identification System — katalog płytek tokarskich, s. B2",
    url: "https://asia.kyocera.com/products/cuttingtools/wp-content/uploads/2016/11/B.pdf", accessed: "11/2026",
    internal: "Z PDF czytelne tylko kształty i promienie naroża; tabele kątów i tolerancji rozsypane w tekście — nie używane.",
  },
  // V3.2b — kształt i promień naroża
  "mmc-dobor-plytki-toczenie": {
    id: "mmc-dobor-plytki-toczenie", short: "Mitsubishi Materials — dobór płytki do toczenia zewnętrznego", author: "Mitsubishi Materials",
    title: "Basic Turning — kurs e-learningowy producenta, rozdział Insert selection for external turning (kształt, wielkość, promień naroża)",
    url: "https://www.mmc-carbide.com/permanent/courses/75/internal-selection-for-external-turning.html", accessed: "11/2026",
  },
  "sandvik-problemy-toczenie": {
    id: "sandvik-problemy-toczenie", short: "Sandvik Coromant — problemy przy toczeniu", author: "Sandvik Coromant",
    title: "Troubleshooting in turning — kontrola wióra, chropowatość, zadziory (strona producenta)",
    url: "https://www.sandvik.coromant.com/en-us/knowledge/general-turning/troubleshooting-turning", accessed: "11/2026",
    internal: "Strona renderowana skryptem; zdania potwierdzone wynikiem wyszukiwarki.",
  },
  // V3.2c — grupy materiałowe ISO 513
  "sandvik-materialy-obrabiane": {
    id: "sandvik-materialy-obrabiane", short: "Sandvik Coromant — materiały obrabiane", author: "Sandvik Coromant",
    title: "Workpiece materials — sześć grup ISO i klasyfikacja MC (strona producenta)",
    url: "https://www.sandvik.coromant.com/en-gb/knowledge/materials/workpiece-materials", accessed: "11/2026",
    internal: "Strona renderowana skryptem; zdania potwierdzone wynikiem wyszukiwarki (wersje en-gb, ja-jp, pl-pl).",
  },
  "sandvik-toczenie-materialy": {
    id: "sandvik-toczenie-materialy", short: "Sandvik Coromant — toczenie różnych materiałów", author: "Sandvik Coromant",
    title: "How to do turning in different materials — toczenie stali, stali nierdzewnych i żeliwa (strona producenta)",
    url: "https://www.sandvik.coromant.com/en-gb/knowledge/general-turning/how-to-do-turning-in-different-materials", accessed: "11/2026",
    internal: "Strona renderowana skryptem; zdania potwierdzone wynikiem wyszukiwarki (wersje en-gb i en-us).",
  },
  "mmc-grupy-materialow": {
    id: "mmc-grupy-materialow", short: "Mitsubishi Materials — grupy materiałów obrabianych", author: "Mitsubishi Materials",
    title: "Advanced workpiece materials — kurs e-learningowy producenta, rozdziały Classification i Group P…Group H",
    url: "https://www.mmc-carbide.com/permanent/courses/78/classification.html", accessed: "11/2026",
    note: "Opisy grup na osobnych stronach kursu: group-p.html … group-h.html.",
  },
  "mmc-moc-toczenie": {
    id: "mmc-moc-toczenie", short: "Mitsubishi Materials — moc skrawania przy toczeniu", author: "Mitsubishi Materials",
    title: "Formulae for cutting power — wzór na moc przy toczeniu, tabela Kc w zależności od posuwu, przykład (informacja techniczna producenta)",
    url: "https://www.mmc-carbide.com/us/technical_information/formula/tec_turning_cutting_power_formula", accessed: "11/2026",
    internal: "Ta sama tabela i przykład w starszym serwisie: mitsubishicarbide.net/…/information/formula4.html.",
  },
  "iscar-grupy-materialow": {
    id: "iscar-grupy-materialow", short: "ISCAR — grupy materiałów (DIN/ISO 513, VDI 3323)", author: "ISCAR",
    title: "Material groups according to DIN / ISO 513 and VDI 3323 — tabela grup 1–41 z kc1 i mc (wyciąg z katalogu)",
    url: "https://www.iscar.com/lms/wp-content/uploads/2021/04/Materials-group.pdf", accessed: "11/2026",
    note: "Ta sama tabela w katalogu Multi-Master 2018, s. 86 (flipbook, strona 88).",
    internal: "Tekst tabeli wyciągnięty bez nagłówków kolumn; przypisanie liczb do kolumn Rm i kc1 dla grup 12–41 wywnioskowane z układu. Do sprawdzenia z wydrukiem.",
  },
  // V3.5b1 — materiały obrabiane: stale (P) i stale nierdzewne (M)
  "iscar-vc-frezowanie": {
    id: "iscar-vc-frezowanie", short: "ISCAR — zalecane początkowe parametry frezowania (karta 4557)", author: "ISCAR",
    title: "Recommended initial metric cutting parameters — Vc, fz i fz na start dla grup 1–41 według ISO 513 i VDI 3323 (karta danych 4557)",
    url: "https://www.iscar.com/eCatalog/Ecat/datafileENM/INFO/4557.pdf", accessed: "11/2026",
    note: "Posuw podany jako krotność średnicy freza (fz = … × D).",
    internal: "Karta nie podaje nazwy rodziny narzędzi ani gatunku. Tekst PDF wyciągnięty z przestawionymi kolumnami; Vc grup 1–14 przypisane według numeru grupy, grupa 14 potwierdzona fragmentem z wyszukiwarki (60–110, fz 0,002–0,007 × D, start 0,003 × D).",
  },
  "iscar-ic8250": {
    id: "iscar-ic8250", short: "ISCAR — gatunek IC8250 (toczenie stali)", author: "ISCAR",
    title: "Grade IC8250 — zalecana prędkość skrawania dla grup 1–13 (e-katalog, płytka WNMG 080416-M3P)",
    url: "https://www.iscar.com/eCatalog/Grade.aspx?grade=IC8250&item=5569365&fnum=3543&mapp=IS", accessed: "11/2026",
    note: "Gatunek CVD, zakres P10–P35 i M05–M20.",
  },
  "iscar-ic6025": {
    id: "iscar-ic6025", short: "ISCAR — gatunki IC6015 i IC6025 (toczenie stali nierdzewnej)", author: "ISCAR",
    title: "IC6025 (M20-M35) — opis gatunku i tabela Vc dla IC807, IC808, IC3028, IC6015, IC6025 (grupy 12–14)",
    url: "https://www.iscar.com/products.aspx/countryid/1/productid/5389", accessed: "11/2026",
    internal: "Wiersz grupy 14 potwierdzony wynikiem wyszukiwarki z wersji iscar.de (countryid/5). Strona e-katalogu IC6015 dla płytki DNMG 150408-M3M podaje dla grupy 14 140–300 m/min, tabela na tej stronie 140–250.",
  },
  "iscar-ic908-wiertla": {
    id: "iscar-ic908-wiertla", short: "ISCAR — wiertła pełnowęglikowe IC908, parametry", author: "ISCAR",
    title: "Machining Data for Solid Carbide Drills — IC908, D = 3,0–20,0 mm (Threading catalog 62, 2023, s. 431)",
    url: "https://iscar.com/Catalogs/publication-2023/english-1/THREADING-CATALOG-62-ver-3-3431159/flipview-THREADING-CATALOG-62-ver-3-3431159/files/basic-html/page431.html", accessed: "11/2026",
    internal: "Wyciąg tekstu flipbooka częściowo przestawiony: Vc grup 4–6 nieczytelne (wartość 70–100 stoi tylko przy grupie 3); grupy 17–20 mają jedną wartość przy wierszach 18 i 19 (przyjęta dla 18). Grupy 1, 2, 7–16, 21–25, 37, 38 czytelne; brak wartości dla grup 26–36 i 39–41.",
  },
  // V3.5b2 — żeliwo (K), aluminium i metale nieżelazne (N)
  "iscar-ic5010": {
    id: "iscar-ic5010", short: "ISCAR — gatunek IC5010 (toczenie żeliwa)", author: "ISCAR",
    title: "Grade IC5010 — zalecana prędkość skrawania dla grup 15–20 (e-katalog, płytka TNMG 160408-GN)",
    url: "https://www.iscar.com/ecatalog/Grade.aspx?grade=IC5010&item=5591057&fnum=445&mapp=IS&app=28", accessed: "11/2026",
    note: "Gatunek CVD (TiCN + Al₂O₃ + TiN), zakres K10–K25.",
    internal: "Dla płytek do rowków (HFPL) ta sama strona gatunku podaje węższe zakresy, np. grupa 16 125–180 m/min.",
  },
  "iscar-ic20": {
    id: "iscar-ic20", short: "ISCAR — gatunek IC20 (toczenie aluminium i miedzi)", author: "ISCAR",
    title: "Grade IC20 — zalecana prędkość skrawania dla grup 21–37 (e-katalog, płytka TCMW 16T308)",
    url: "https://www.iscar.pl/eCatalog/Grade.aspx?grade=IC20&item=5501324&fnum=433&mapp=IT&app=0", accessed: "11/2026",
    note: "Węglik bez powłoki, zakres N05–N25.",
    internal: "Dla płytek do rowków (GFN, GIM) strony IC20 podają inne zakresy, np. grupa 22 265–755 m/min.",
  },
  "iscar-pcd-toczenie": {
    id: "iscar-pcd-toczenie", short: "ISCAR — toczenie PCD, aluminium i miedź", author: "ISCAR",
    title: "Machining Data and Speed Recommendations for Turning ISOTURN — PCD (Aluminum Machining catalog 2023, s. 33)",
    url: "https://iscar.com/Catalogs/publication-2023/english-1/Aluminum_Machining_catalog_2023/flipview-Aluminum_Machining_catalog_2023/files/basic-html/page33.html", accessed: "11/2026",
  },
  "iscar-vc-frezy-vhm": {
    id: "iscar-vc-frezy-vhm", short: "ISCAR — frezy pełnowęglikowe i MULTI-MASTER, Vc", author: "ISCAR",
    title: "Machining Data for Solid Carbide and MULTI-MASTER Endmills (Milling catalog 38, 2021, s. 86)",
    url: "https://iscar.com/Catalogs/flipview/flipview2022/english-1/MILLING-CATALOG-38_2021-p095-186/files/basic-html/page86.html", accessed: "11/2026",
    internal: "Wyciąg flipbooka: kolumny gatunków (IC900/IC608, IC903, IC300, IC08) przestawione; dla grup 21–28 jedna wartość przy numerze grupy, kolumna gatunku nieustalona. Do sprawdzenia z wydrukiem.",
  },
  "iscar-world-zeliwo": {
    id: "iscar-world-zeliwo", short: "ISCAR World 2021 — obróbka żeliwa", author: "ISCAR",
    title: "ISCAR World 2021 — artykuł o obróbce żeliwa, tabela skrawalności rodzajów żeliwa (s. 18–19)",
    url: "https://iscar.com/Catalogs/flipview/flipview2021/ISCAR_WORLD_2021/files/basic-html/page19.html", accessed: "11/2026",
  },
  // V3.5b3 — stopy żaroodporne i tytan (S), materiały hartowane (H)
  "iscar-ic806": {
    id: "iscar-ic806", short: "ISCAR — gatunek IC806 (toczenie stopów żaroodpornych i tytanu)", author: "ISCAR",
    title: "Grade IC806 — zalecana prędkość skrawania dla grup 14–39 (e-katalog, płytka CNGG 120408-PP)",
    url: "https://www.iscar.com/eCatalog/Grade.aspx?grade=IC806&item=5550566&fnum=59&mapp=IS", accessed: "11/2026",
    note: "Gatunek PVD (AlTiN), zakres S15–S25.",
  },
  "iscar-twarde-materialy": {
    id: "iscar-twarde-materialy", short: "ISCAR — Turning with advanced materials", author: "ISCAR",
    title: "Turning with advanced materials — przewodnik ISCAR (ceramika, PCBN, skala twardości)",
    url: "https://iscar.com/ITC/UserGuide/Turning%20with%20advanced%20materials.pdf", accessed: "11/2026",
    internal: "PDF nie dał się pobrać (robots.txt). Zdanie o skali twardości (węglik do 45 HRC, ceramika 45–60, PCBN 55–70) potwierdzone wynikiem wyszukiwarki z tego pliku.",
  },
  "iscar-cbn-hartowane": {
    id: "iscar-cbn-hartowane", short: "ISCAR — płytki CBN do stali hartowanej", author: "ISCAR",
    title: "ISCAR PCBN Grades — zalecane warunki skrawania stali hartowanej 50–65 HRC (artykuł ISCAR)",
    url: "https://www.iscar.com/newarticles.aspx/countryid/5/newarticleid/2358", accessed: "11/2026",
    internal: "Tabela renderowana skryptem; WebFetch widzi tylko menu. Wartości (IB05H 100–300 m/min cięcie ciągłe, f 0,03–0,18, ap 0,05–0,30; IB90 30–120 m/min cięcie mocno przerywane) z wyników wyszukiwarki tej strony.",
  },
  // Materiały M1b — dobór narzędzia wg grup ISO (Sandvik Coromant)
  "sandvik-tmax-p": {
    id: "sandvik-tmax-p", short: "Sandvik Coromant — T-Max P, dobór gatunku i geometrii", author: "Sandvik Coromant",
    title: "How to use T-Max P — gatunki płytek wg warunków obróbki (dobre, średnie, trudne) i geometrie wg operacji dla grup P, M, K, S, H",
    url: "https://www.sandvik.coromant.com/en-us/tools/turning-tools/external-turning-tools/t-max-p/how-to-use-t-max-p", accessed: "11/2026",
    internal: "Strona renderowana skryptem; zdania potwierdzone wynikiem wyszukiwarki.",
  },
  "sandvik-toczenie-nierdzewne-gatunki": {
    id: "sandvik-toczenie-nierdzewne-gatunki", short: "Sandvik Coromant — gatunki do toczenia stali nierdzewnej", author: "Sandvik Coromant",
    title: "Turning inserts and grades for stainless steel (GC2220, GC2025)",
    url: "https://www.sandvik.coromant.com/en-us/tools/inserts-grades/insert-grade-information/boring-inserts-grades/turning-inserts-grades-stainless-steel", accessed: "11/2026",
    internal: "Strona renderowana skryptem; zdania potwierdzone wynikiem wyszukiwarki.",
  },
  "sandvik-toczenie-niezelazne-gatunki": {
    id: "sandvik-toczenie-niezelazne-gatunki", short: "Sandvik Coromant — gatunki do toczenia metali nieżelaznych", author: "Sandvik Coromant",
    title: "Turning inserts and grades for non ferrous materials (H10, CD10, CD05)",
    url: "https://www.sandvik.coromant.com/en-gb/tools/inserts-grades/insert-grade-information/boring-inserts-grades/turning-inserts-grades-non-ferrous-materia", accessed: "11/2026",
    internal: "Strona renderowana skryptem; zdania potwierdzone wynikiem wyszukiwarki.",
  },
  "sandvik-toczenie-hrsa-gatunki": {
    id: "sandvik-toczenie-hrsa-gatunki", short: "Sandvik Coromant — gatunki do toczenia tytanu i HRSA", author: "Sandvik Coromant",
    title: "Turning inserts and grades for titanium and HRSA (S205, GC1205, GC1210)",
    url: "https://www.sandvik.coromant.com/en-gb/tools/inserts-grades/insert-grade-information/boring-inserts-grades/turning-inserts-grades-for-titanium-hrsa", accessed: "11/2026",
    internal: "Strona renderowana skryptem; zdania potwierdzone wynikiem wyszukiwarki.",
  },
  "sandvik-hrsa-msc": {
    id: "sandvik-hrsa-msc", short: "Sandvik Coromant — dobór płytki do HRSA (MSC)", author: "Sandvik Coromant",
    title: "Selecting the Right Turning Insert for HRSA Materials — artykuł Sandvik Coromant w serwisie MSC (2018)",
    url: "https://mscdirect.com/betterMRO/metalworking/selecting-right-turning-insert-hrsa-materials", accessed: "11/2026",
    internal: "Artykuł producenta opublikowany u dystrybutora; zdania potwierdzone wynikiem wyszukiwarki.",
  },
  "sandvik-nierdzewne-amtil": {
    id: "sandvik-nierdzewne-amtil", short: "Sandvik Coromant — toczenie stali nierdzewnej (AMTIL)", author: "Sandvik Coromant",
    title: "How to optimise stainless steel turning — artykuł Sandvik Coromant w AMTIL",
    url: "https://amtil.com.au/how-to-optimise-stainless-steel-turning/", accessed: "11/2026",
    internal: "Artykuł producenta w czasopiśmie branżowym; zdania potwierdzone wynikiem wyszukiwarki.",
  },
  "sandvik-frez-gatunki-stal": {
    id: "sandvik-frez-gatunki-stal", short: "Sandvik Coromant — gatunki do frezowania stali", author: "Sandvik Coromant",
    title: "Milling inserts and grades for steel (GC4330, GC4340, GC1130)",
    url: "https://www.sandvik.coromant.com/en-gb/tools/inserts-grades/insert-grade-information/milling-inserts-grades/milling-inserts-grades-steel", accessed: "11/2026",
    internal: "Strona renderowana skryptem; zdania potwierdzone wynikiem wyszukiwarki.",
  },
  "sandvik-frez-gatunki-nierdzewne": {
    id: "sandvik-frez-gatunki-nierdzewne", short: "Sandvik Coromant — gatunki do frezowania stali nierdzewnej", author: "Sandvik Coromant",
    title: "Milling inserts and grades for stainless steel (GC1040, GC2030, CT530)",
    url: "https://sandvik.coromant.com/en-us/tools/inserts-grades/insert-grade-information/milling-inserts-grades/milling-inserts-grades-stainless-steel", accessed: "11/2026",
    internal: "Strona renderowana skryptem; zdania potwierdzone wynikiem wyszukiwarki.",
  },
  "sandvik-frez-gatunki-zeliwo": {
    id: "sandvik-frez-gatunki-zeliwo", short: "Sandvik Coromant — gatunki do frezowania żeliwa", author: "Sandvik Coromant",
    title: "Milling inserts and grades for cast iron (GC3330)",
    url: "https://sandvik.coromant.com/en-us/tools/inserts-grades/insert-grade-information/milling-inserts-grades/milling-inserts-grades-cast-iron", accessed: "11/2026",
    internal: "Strona renderowana skryptem; zdania potwierdzone wynikiem wyszukiwarki.",
  },
  "sandvik-frez-gatunki-niezelazne": {
    id: "sandvik-frez-gatunki-niezelazne", short: "Sandvik Coromant — gatunki do frezowania metali nieżelaznych", author: "Sandvik Coromant",
    title: "Milling inserts and grades for non ferrous materials (CD10)",
    url: "https://www.sandvik.coromant.com/en-gb/tools/inserts-grades/insert-grade-information/milling-inserts-grades/milling-inserts-grades-non-ferrous-materia", accessed: "11/2026",
    internal: "Strona renderowana skryptem; zdania potwierdzone wynikiem wyszukiwarki.",
  },
  "sandvik-frez-gatunki-hrsa": {
    id: "sandvik-frez-gatunki-hrsa", short: "Sandvik Coromant — gatunki do frezowania tytanu i HRSA", author: "Sandvik Coromant",
    title: "Milling inserts and grades for titanium and HRSA (S30T)",
    url: "https://www.sandvik.coromant.com/en-gb/tools/inserts-grades/insert-grade-information/milling-inserts-grades/milling-inserts-grades-titanium-hrsa", accessed: "11/2026",
    internal: "Strona renderowana skryptem; zdania potwierdzone wynikiem wyszukiwarki.",
  },
  "sandvik-frez-gatunki-hartowane": {
    id: "sandvik-frez-gatunki-hartowane", short: "Sandvik Coromant — gatunki do frezowania stali hartowanej", author: "Sandvik Coromant",
    title: "Milling inserts and grades for hardened steel (GC1010)",
    url: "https://www.sandvik.coromant.com/en-us/tools/inserts-grades/insert-grade-information/milling-inserts-grades/milling-inserts-grades-hardened-steel", accessed: "11/2026",
    internal: "Strona renderowana skryptem; zdania potwierdzone wynikiem wyszukiwarki.",
  },
  "sandvik-corodrill-860": {
    id: "sandvik-corodrill-860", short: "Sandvik Coromant — CoroDrill 860, geometrie", author: "Sandvik Coromant",
    title: "CoroDrill 860 — wiertła pełnowęglikowe, geometrie -PM, -NM, -SM, -GM",
    url: "https://www.sandvik.coromant.com/en-gb/tools/drilling-tools/solid-carbide-drills/corodrill-860", accessed: "11/2026",
    internal: "Strona renderowana skryptem; zdania potwierdzone wynikiem wyszukiwarki.",
  },
  "sandvik-corodrill-870-dane": {
    id: "sandvik-corodrill-870-dane", short: "Sandvik Coromant — CoroDrill 870, gatunki wg grup", author: "Sandvik Coromant",
    title: "Cutting data recommendations CoroDrill 870, metric < 6×D — gatunki i geometrie dla grup P, M, K, N, S (PDF)",
    url: "https://cdn2.sandvik.coromant.com/files/a53b485b-be0f-019d-8100-3f0d1619b9fa/b5d45529-dbf3-4d55-942d-6933ede3e23a/cutting-data-recommendations-corodrill-870-metric-lt-6xd.pdf", accessed: "11/2026",
    internal: "PDF producenta; przypisanie gatunków do grup potwierdzone wynikiem wyszukiwarki (wersje < 6×D i > 6×D).",
  },
  "sandvik-cbn-hartowane": {
    id: "sandvik-cbn-hartowane", short: "Sandvik Coromant — CBN do stali nawęglanej", author: "Sandvik Coromant",
    title: "Broszura CBN do toczenia wykańczającego stali nawęglanej — gatunki CB7015, CB7025, geometria i przygotowanie krawędzi",
    url: "https://learn.ztu.edu.ua/mod/resource/view.php?id=222243", accessed: "11/2026",
    internal: "Kopia broszury producenta na serwerze uczelni; zdania potwierdzone wynikiem wyszukiwarki.",
  },
  // V3.2d — łamacze wióra
  // V3.4a — proces skrawania: wiór, zużycie ostrza, trwałość
  "sandvik-zuzycie-ostrza": {
    id: "sandvik-zuzycie-ostrza", short: "Sandvik Coromant — zużycie krawędzi skrawającej", author: "Sandvik Coromant",
    title: "Wear on cutting edges — formy zużycia ostrza i ich przyczyny (strona producenta)",
    url: "https://www.sandvik.coromant.com/en-gb/knowledge/materials/wear-on-cutting-edges", accessed: "11/2026",
    internal: "Strona renderowana skryptem. Zdania potwierdzone wynikiem wyszukiwarki (11/2026): zużycie przyłożenia — najczęstsze i pożądane, przewidywalna trwałość, ścieranie twardymi składnikami; nadmierny krater osłabia krawędź; narost — zgrzewanie wióra, materiały lepkie (stal niskowęglowa, nierdzewna, aluminium), mała prędkość sprzyja; karb — adhezja i umocniona warstwa na linii głębokości, częsty w nierdzewnych i HRSA; odkształcenie plastyczne — zbyt wysoka temperatura dla gatunku, twardsze gatunki i grubsze powłoki pomagają; pęknięcia termiczne — skrawanie przerywane, chłodziwo nasila; wykruszenie — przeciążenie mechaniczne.",
  },
  "mmc-uszkodzenia-ostrza": {
    id: "mmc-uszkodzenia-ostrza", short: "Mitsubishi Materials — uszkodzenia ostrza i środki zaradcze", author: "Mitsubishi Materials",
    title: "Advanced workpiece materials — kurs: Types of cutting edge damage and solutions",
    url: "https://www.mmc-carbide.com/permanent/courses/78/causes-of-tool-damage.html", accessed: "11/2026",
  },
  "iso3685": {
    id: "iso3685", short: "ISO 3685 — badanie trwałości noży tokarskich", author: "ISO",
    title: "ISO 3685:1993 Tool-life testing with single-point turning tools",
    edition: "2. wydanie, 1993-11-15",
    url: "https://cdn.standards.iteh.ai/samples/9151/fa7bcfc3345a409091210d0fafe0676d/ISO-3685-1993.pdf", accessed: "11/2026",
    internal: "Czytana tylko próbka (spis treści, rozdz. 1–8.1): definicje 3.3 (kryterium trwałości), 3.4 (trwałość), 8.1; wartości kryteriów (rozdz. 8.2, załącznik C) nieczytane — w treści bez liczb.",
  },
  "johansson-trwalosc": {
    id: "johansson-trwalosc", short: "Johansson i in. — modele trwałości ostrza", author: "D. Johansson, S. Hägglund, V. Bushlya, J.-E. Ståhl",
    title: "Assessment of Commonly used Tool Life Models in Metal Cutting, Procedia Manufacturing 11 (2017) 602–609",
    url: "https://lup.lub.lu.se/search/files/61985840/Assessment_of_different_tool_life_models_submitted_manuscript.pdf", accessed: "11/2026",
    note: "Wersja autorska (submitted manuscript) w repozytorium Uniwersytetu w Lund.",
  },
  // ── Technologia (V3.5a cz. 2): frezowanie trochoidalne, kolejność operacji ──
  "seco-trochoidalne": {
    id: "seco-trochoidalne", short: "Seco Tools — frezowanie trochoidalne rowków", author: "Seco Tools",
    title: "Trochoidal Slot Milling (Seco TechTalk)",
    url: "https://secotools.com/article/125986", accessed: "11/2026",
  },
  "ksu-planowanie-procesu": {
    id: "ksu-planowanie-procesu", short: "A. M. El-Sherbeeny — planowanie procesu", author: "A. M. El-Sherbeeny (King Saud University)",
    title: "Manual Process Planning — Manufacturing Processes (2), IE-352 (slajdy wykładu)",
    edition: "2015",
    url: "https://faculty.ksu.edu.sa/sites/default/files/7-manual_process_planning_ams_may06_14_0.pdf", accessed: "11/2026",
  },
  "nadp-dokumentacja-technologiczna": {
    id: "nadp-dokumentacja-technologiczna", short: "NDAP — definicje dokumentacji technologicznej", author: "Naczelny Dyrektor Archiwów Państwowych",
    title: "Decyzja nr 3 NDAP z 12 czerwca 2002 r. — instrukcja w sprawie oceny dokumentacji konstrukcyjnej i technologicznej, § 13 (definicje)",
    edition: "2002",
    url: "https://www.gov.pl/attachment/2bbefe90-ab85-4b59-9c28-e5395430072a", accessed: "11/2026",
    note: "Definicje z instrukcji archiwalnej; norm zakładowych na wzór karty nie zastępują.",
  },
  "ksu-zuzycie-trwalosc": {
    id: "ksu-zuzycie-trwalosc", short: "King Saud University — wykład: zużycie i trwałość", author: "King Saud University",
    title: "Lecture 02, Part 2 — Tool wear and tool life (slajdy wykładu na podstawie podręcznika, rozdz. 21)",
    url: "https://faculty.ksu.edu.sa/sites/default/files/Lecture-02-Part-2-Tool%20wear%20and%20tool%20life.pdf", accessed: "11/2026",
    internal: "Slajdy wykładu; podręcznik bez autora i wydania na slajdach (Pearson 2010, rozdz. 21). Użyte tylko: trzy okresy krzywej zużycia przyłożenia, VB jako średnia szerokość pasma, KT w miejscu najwyższej temperatury.",
  },
  "sumitomo-wior": {
    id: "sumitomo-wior", short: "Sumitomo Electric — rodzaje wióra i kontrola wióra", author: "Sumitomo Electric Hardmetal",
    title: "General Catalog 2025–2026 — Technical Guidance: Chip Control and Countermeasures, Turning Edition",
    url: "https://online.flippingbook.com/view/410142785/1245/", accessed: "11/2026",
    internal: "Flipbook; tekst tabeli czytany bez grafik. Przyporządkowanie warunków (Large/Small) do typów nieczytelne — w treści pominięte.",
  },
  "mmc-wiory-wiercenie": {
    id: "mmc-wiory-wiercenie", short: "Mitsubishi Materials — wióry przy wierceniu", author: "Mitsubishi Materials",
    title: "Drill features and specification — drilling chips: rodzaje wiórów przy wierceniu (informacja techniczna producenta)",
    url: "https://www.mitsubishicarbide.net/contents/mhg/de/html/product/technical_information/information/drill_terminology_chips.html", accessed: "11/2026",
  },
  "mmc-kontrola-wiora": {
    id: "mmc-kontrola-wiora", short: "Mitsubishi Materials — kontrola wióra (kurs)", author: "Mitsubishi Materials",
    title: "Advanced Turning — kurs e-learningowy producenta, rozdziały Chip control, Factors affecting chip control, Functions of chip breakers, Basics of designing chip breakers",
    url: "https://www.mmc-carbide.com/permanent/courses/75/chip-control.html", accessed: "11/2026",
  },
  "mmc-kontrola-wiora-toczenie": {
    id: "mmc-kontrola-wiora-toczenie", short: "Mitsubishi Materials — kontrola wióra przy toczeniu", author: "Mitsubishi Materials",
    title: "Chip control for turning — warunki łamania wióra przy toczeniu stali (typy A–E), wpływ prędkości i chłodziwa (informacja techniczna producenta)",
    url: "https://mitsubishicarbide.net/contents/mhg/ru/html/product/technical_information/information/kirikuzu.html", accessed: "11/2026",
    internal: "Strona w języku angielskim w serwisie regionalnym (ścieżka /ru/); zdania o prędkości i chłodziwie także na mmc-carbide.com/us/…/tec_turning_chip_control.",
  },
  "sandvik-podrecznik-szkoleniowy": {
    id: "sandvik-podrecznik-szkoleniowy", short: "Sandvik Coromant — podręcznik szkoleniowy", author: "Sandvik Coromant",
    title: "Metal cutting training handbook — część Turning: kąt przystawienia a grubość wióra (2017.11)",
    url: "https://api.dgisupply.ca/uploads/literature/0F05F3n1r0r00cFjfpG1mVHh5bNAluN3Ddh1FdO0.pdf", accessed: "11/2026",
    internal: "Kopia PDF u dystrybutora; przykład hex ≈ fn · 0,71 przy kącie przystawienia 45° potwierdzony wynikiem wyszukiwarki.",
  },
  // V3.2e — gatunki i powłoki
  "mmc-powloki": {
    id: "mmc-powloki", short: "Mitsubishi Materials — powłoki CVD i PVD (kurs)", author: "Mitsubishi Materials",
    title: "Tool grades — kurs e-learningowy producenta, rozdziały Coating, CVD Coating, PVD Coating",
    url: "https://mmc-carbide.com/permanent/courses/91/coating.html", accessed: "11/2026",
    note: "Rozdziały: coating.html, cvd-coating.html, pvd-coating.html.",
  },
  "sandvik-gatunki-toczenie-stal": {
    id: "sandvik-gatunki-toczenie-stal", short: "Sandvik Coromant — gatunki do toczenia stali", author: "Sandvik Coromant",
    title: "Turning inserts and grades for steel — gatunki CVD i PVD, obszar zastosowania (strona producenta)",
    url: "https://www.sandvik.coromant.com/en-us/tools/inserts-grades/insert-grade-information/boring-inserts-grades/turning-inserts-grades-steel", accessed: "11/2026",
    internal: "Strona renderowana skryptem; zdania potwierdzone wynikiem wyszukiwarki (wersje en-gb i en-us).",
  },
  "seco-gatunki-toczenie": {
    id: "seco-gatunki-toczenie", short: "Seco Tools — dobór gatunków do toczenia", author: "Seco Tools",
    title: "How to select the right turning grades according to materials and solutions — mapa gatunków (artykuł producenta)",
    url: "https://www.secotools.com/article/126457", accessed: "11/2026",
    internal: "Zdania potwierdzone wynikiem wyszukiwarki.",
  },
  "ceratizit-powloki": {
    id: "ceratizit-powloki", short: "CERATIZIT — powłoki narzędzi skrawających", author: "CERATIZIT",
    title: "Cutting tools — which is the right coating? (poradnik producenta, toczenie)",
    url: "https://cuttingtools.ceratizit.com/tr/en/machining-know-how/turning/advisor/cutting-tool-coating.html", accessed: "11/2026",
  },
};

/** Opis dokumentu w jednej linii: producent, tytuł, wydanie, numer. */
export function sourceDoc(s: Source): string {
  return [`${s.author}, ${s.title}`, s.edition && `wyd. ${s.edition}`, s.number].filter(Boolean).join(", ");
}
