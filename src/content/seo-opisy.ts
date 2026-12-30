/*
  Opisy stron w wynikach wyszukiwania (meta description) tam, gdzie zdanie ze strony jest za długie albo za krótkie:
  bez wpisu `opis()` ucina je wielokropkiem. Klucz = adres strony, 70–160 znaków, pełne zdania, tylko to, co jest na stronie.
  Po zmianie treści strony popraw też jej wpis. Pilnuje tego tests/seo-opisy.test.ts (żadna strona publiczna nie ma opisu uciętego).
*/
export const OPISY: Record<string, string> = {
  // działy Pomiaru
  "/pomiar/tolerancje-geometryczne": "Tolerancje kształtu, kierunku, położenia i bicia według ISO 1101. Ramka tolerancji, bazy i pola tolerancji na modelach 3D, z przykładami obliczeń.",
  "/pomiar/chropowatosc": "Chropowatość powierzchni od profilu i filtra po parametry Ra, Rz i Rsk, krzywą materiałową i dobór parametru do funkcji. Modele 3D próbek.",
  // działy Technologii
  "/technologia/podstawy": "Czym jest obróbka skrawaniem, jakie są metody obróbki ubytkowej i jak je rozpoznać na obrabiarce. Toczenie i frezowanie na prostych programach.",
  "/technologia/obliczenia": "Obroty, posuw, grubość wióra, czas przejścia, wydajność, moc i moment skrawania. Wzory z przykładami dla frezowania, toczenia i wiercenia.",
  "/technologia/mocowanie": "Zasada 3-2-1, imadło, uchwyty tokarskie, złącza i oprawki, mocowanie noża i wytaczaka. Jak zmierzyć bicie i ocenić wysięg narzędzia.",
  "/technologia/materialy": "Materiały obrabiane i narzędziowe: od oznaczenia na rysunku do wiersza w katalogu, skrawalność, ostrza od HSS do PCD i dobór ostrza.",
  "/technologia/proces-technologiczny": "Jak zaplanować obróbkę części: bazy, półfabrykat, naddatki, tolerancje ISO 286, łańcuch wymiarowy i dokumentacja, od pręta do gotowego wyrobu.",
  // zadania
  "/zadania/walek-zaokraglenie": "Zadanie z toczenia: wałek z pręta ⌀50 z fazami i zaokrągleniem R5. Zgrubnie cyklem G71, na gotowo G70. Program sprawdzisz w symulatorze.",
  "/zadania/gwintowanie": "Zadanie z frezowania: cztery otwory ⌀6,8 cyklem G81 i gwint M8 cyklem G84 przy 500 obr/min. Program sprawdzisz w symulatorze.",
  "/zadania/program-pelny": "Napisz kompletny program na dwa narzędzia: obieg freza po prostokącie 90 × 55 mm i dwa otwory ⌀8 cyklem G81, z wymianą narzędzia i korekcją G43.",
  // gotowe programy
  "/programy/plyta-przylaczeniowa": "Program płyty 110 × 70 z surówki: planowanie, kontur z G41, kieszeń z podprogramu, rowki obracane G68, wiercenie, otwory H7 i gwinty M8.",
  "/programy/kolnierz-okragly": "Program okrągłego kołnierza ⌀90 z kwadratowej płyty: kontur pełnym łukiem, kieszeń ⌀40 z wejściem po spirali i sześć otworów na okręgu.",
  "/programy/tabliczka-grawer": "Program tabliczki 100 × 50: zagłębienie zygzakiem, napis grawerem V 60°, otwory z pogłębieniem stożkowym i faza obwodu z korekcją G41.",
  "/programy/walek-4-os": "Program wałka ⌀60 na stole obrotowym A: dwie płaszczyzny co 180°, rowek śrubowy ruchem X i A, rowek obwodowy i wiercenie z podprogramu.",
  "/programy/cycle800-sinumerik": "Program korpusu w języku Sinumerika: CYCLE800 ustawia skos 30° i ścianę przednią, otwory wierci G1 z wycofaniem, fazę wykonuje TRAORI.",
  "/programy/plaszczyzna-g68-2": "Program korpusu na stole A/C: skos 30° w płaszczyźnie pochylonej G68.2, otwory, rowek na przedniej ścianie i faza ruchem 5-osiowym z TCP (G43.4).",
  "/programy/cam-kopula-5osi": "Program kopuły z CAM: zgrubnie okręgami w trzech osiach, wykańczanie 5-osiowe po spirali z TCP (G43.4), osie A i C zmieniają się w każdym bloku.",
  "/programy/cam-forma": "Program z CAM dla kształtu z modelu 3D: warstwy frezem ⌀10, wykańczanie frezem kulistym ⌀6 co 1 mm, około 7 tysięcy bloków.",
  "/programy/walek-rowki-gwint": "Program wałka z pręta ⌀50 na pięć noży: G71 i G70, podcięcie G75, trzy rowki z podprogramu, gwint M24×2 cyklem G76 i odcięcie.",
  "/programy/walek-stozek": "Program wałka ze stożkiem zapisanym jednym blokiem G01: toczenie G71 i G70, otwór osiowy ⌀10 cyklem G74, rowek na ⌀36 i odcięcie.",
  "/programy/kolnierz-g72": "Program krótkiego kołnierza z piastą: przejścia poprzeczne G72, wykończenie G70, otwór ⌀16 cyklem G74, wytaczanie do ⌀20 i odcięcie.",
  // artykuły Technologii
  "/technologia/materialy/skrawalnosc": "Jak ocenić skrawalność materiału: kryteria, wskaźnik kv względem stali C45, twardość, wpływ składu i struktury, właściwa siła skrawania.",
  "/technologia/materialy/materialy-narzedziowe": "Z czego robi się ostrza narzędzi, od stali szybkotnącej po diament, i jakie warunki sprawdzić w katalogu przed wyborem płytki albo freza.",
  "/technologia/mocowanie/oprawki-narzedziowe": "Pięć sposobów mocowania freza i wiertła z chwytem walcowym. Jak średnica chwytu, dostęp i wymagane bicie wpływają na wybór oprawki.",
  "/technologia/narzedzia/wiertlo-krete": "Jak dobrać wiertło kręte, policzyć głębokość ze stożkiem wierzchołka i wywiercić otwór pod gwint M10 cyklami G81, G82 i G83.",
  "/technologia/narzedzia/wiertlo-z-plytkami": "Wiertło z płytką środkową i obwodową: jak płytki dzielą pracę, jak głęboko można wiercić i jak zmienić średnicę otworu przesunięciem.",
  "/technologia/narzedzia/gwintownik": "Gwintownik w praktyce: którą głębokość wpisać w G84, jak posuw wynika ze skoku gwintu i jaki rodzaj gwintownika wybrać do otworu.",
  "/technologia/narzedzia/rozwiertak": "Rozwiertak na przykładzie otworu ⌀10 H7: jaki naddatek zostawić, jak sprawdzić przejście przez płytę, użyć G85 i zmierzyć otwór.",
  "/technologia/narzedzia/noz-tokarski-zewnetrzny": "Nóż do toczenia zewnętrznego: budowa, kąt przystawienia, naroże płytki i tor przy toczeniu tulei, czyli planowanie, G71, G42 i G70.",
  "/technologia/narzedzia/noz-tokarski-wewnetrzny": "Wytaczak: czy zmieści się w otworze, jak wysięg ogranicza obróbkę i jak wytoczyć otwór ⌀26 w tulei w trzech przejściach.",
  "/technologia/narzedzia/przecinak": "Przecinak do odcinania prętów i toczenia rowków: wysokość ostrza, punkt odniesienia płytki i posuw zmniejszony przed osią.",
  "/technologia/podstawy/metody-obrobki-ubytkowej": "Atlas siedemnastu metod obróbki z ruchem narzędzia i przedmiotu. Zobacz, co usuwa materiał przy wierceniu, honowaniu i drążeniu.",
  "/technologia/proces-technologiczny/ustalanie-przedmiotu": "Stopnie swobody przedmiotu, typowe elementy ustalające, przestalenie i rachunek błędu ustalenia w pryzmie oraz na kołku z luzem.",
  "/technologia/proces-technologiczny/polfabrykat": "Jak dobrać półfabrykat do kształtu części i wielkości serii oraz ile materiału trafia przy tym do wiórów.",
  "/technologia/proces-technologiczny/naddatki-na-obrobke": "Z czego składa się naddatek na obróbkę, jak policzyć minimalny i maksymalny, ile stopni obróbki potrzeba i jaką średnicę pręta wybrać.",
  "/technologia/proces-technologiczny/tolerancje-iso-286": "Jak czytać ⌀40 H7 i H7/g6: litera, klasa IT, luz albo wcisk. Pasowanie z suwakami, ćwiczenie z tablicą ISO 286 i znak Ⓔ przy wygiętym wałku.",
  "/technologia/proces-technologiczny/dokladnosc-obrobki": "Jakie klasy IT i chropowatość daje każdy sposób obróbki. Stopnie obróbki od zgrubnej do wykańczającej i trasa wałka do klasy IT6.",
  // Labs
  "/labs/wiertlo-pod-gwint": "Reguła „średnica minus skok” sprawdzona na granicach gwintu 6H dla M3–M20 i czterech gwintów drobnozwojnych, z programem dla M8.",
  // hasła słownika
  "/slownik/docisk": "Docisk mocuje detal na stole i wystaje ponad jego powierzchnię, więc program musi go omijać. W cyklach wiercenia służy do tego powrót G98.",
  "/slownik/faza": "Faza to ścięcie krawędzi pod kątem, zwykle 45°. Jak zaprogramować ją ruchem G01, adresem ,C (Fanuc) albo CHF= i CHR= (Sinumerik).",
  "/slownik/kat-przystawienia": "Kąt przystawienia leży między główną krawędzią skrawającą a kierunkiem posuwu. Od niego zależą przekrój wióra i kierunek siły.",
  "/slownik/kieszen": "Kieszeń to wgłębienie otoczone materiałem ze wszystkich stron. Frez wchodzi po spirali, po rampie albo w nawiercony otwór.",
  "/slownik/punkt-referencyjny": "Punkt referencyjny R to stały punkt obrabiarki, ustalony przez producenta. Czym różni się od punktu zerowego maszyny M i jak prowadzi do niego G28.",
  "/slownik/wybieg-gwintu": "Rozbieg i wybieg to odcinki przed gwintem i za nim, na których oś Z przyspiesza i hamuje. Dlaczego są potrzebne i od czego zależy ich długość.",
  "/slownik/limit-obrotow": "Limit obrotów ogranicza wrzeciono przy stałej prędkości skrawania G96. Fanuc: G50 S, Sinumerik: LIMS. Wzór i przykład.",
  "/slownik/numer-bloku": "Numer bloku N nie wpływa na wykonanie programu. Służy do szukania miejsca, wznawiania pracy i jako odniesienie P i Q w cyklach G71 i G70.",
  "/slownik/pocienianie-wiora": "Przy ae mniejszym niż połowa średnicy freza wiór jest cieńszy niż posuw na ostrze. Skąd się bierze pocienianie wióra i jak skorygować posuw.",
  "/slownik/postoj": "Postój to zaprogramowana przerwa w ruchu osi przy pracującym wrzecionie. Na dnie rowka czy otworu wystarczą jeden–dwa obroty.",
  "/slownik/wior": "Wiór to materiał usunięty przez ostrze. Długi owija się wokół narzędzia, zakleszczony w otworze łamie wiertło, stąd cykle G83 i G73.",
  "/slownik/zaokraglenie-naroza": "Zaokrąglenie naroża to łuk łączący dwie krawędzie detalu. Programuje się je przez G02 lub G03 albo adresem ,R (Fanuc) i RND= (Sinumerik).",
  "/slownik/rz-chropowatosc": "Chropowatość to miara nierówności powierzchni. Wzór na teoretyczne Rt z posuwu i promienia naroża płytki oraz co zmienia rzeczywiste Ra i Rz.",
  "/slownik/hss-stal-szybkotnaca": "Stal szybkotnąca HSS to stal narzędziowa na wiertła, gwintowniki i frezy. Dobrze znosi uderzenia, ale ma niższą twardość niż węglik spiekany.",
  "/slownik/weglik-spiekany": "Węglik spiekany to ziarna węglika wolframu w spoiwie kobaltowym. Jest twardszy od HSS i pozwala na wyższe prędkości skrawania.",
  "/slownik/plytka-skrawajaca": "Wymienna płytka z węglika, ceramiki lub CBN. Co oznacza kod ISO, na przykład CNMG 120408: kształt, kąt przyłożenia, tolerancja i promień naroża.",
  "/slownik/wysieg-narzedzia": "Wysięg to odległość od czoła oprawki do końca narzędzia. Im dłuższy, tym większe ugięcie i skłonność do drgań.",
  "/slownik/de-srednica-efektywna": "Średnica efektywna De to ta, na której ostrze naprawdę skrawa. Przy frezie kulistym jest mniejsza od Dc, a obroty liczy się z De.",
};

/*
  Tytuły w wynikach wyszukiwania dla stron, które nie mają własnego pola (karty kodów, artykuły, programy i wpisy Labs mają `seoTitle`
  we frontmatterze). Do 53 znaków, „ — GCat” dopisuje meta(). Słowa z prawdziwych zapytań w Search Console, tylko to, co jest na stronie.
*/
export const TYTULY: Record<string, string> = {
  "/pomiar/tolerancje-geometryczne": "Tolerancje geometryczne: kształt, kierunek, położenie",
  "/slownik/rz-chropowatosc": "Chropowatość Ra, Rz i Rt: znaczenie i wzór",
  "/slownik/hss-stal-szybkotnaca": "HSS, stal szybkotnąca: cechy i zastosowanie",
  "/slownik/weglik-spiekany": "Węglik spiekany: budowa i zastosowanie",
};
