/* Spis kalkulatorów do wyszukiwarki serwisu (/szukaj i Ctrl+K). Adresy sprawdza tests/kalkulatory-spis.test.ts. */
export interface Kalkulator { href: string; title: string; opis: string; /** inne słowa, którymi ktoś może szukać */ slowa: string }
export const KALKULATORY: readonly Kalkulator[] = [
  { href: "/kalkulator", title: "Obroty i posuw", opis: "Obroty, posuw, wydajność i moc dla frezowania, toczenia i wiercenia oraz posuw gwintowania.", slowa: "kalkulator prędkość skrawania vc fz vf n posuw na ostrze moc moment parametry skrawania" },
  { href: "/kalkulator/otwor-pod-gwint", title: "Wiertło pod gwint", opis: "Średnica wiertła pod gwintownik i wygniatak M3–M39, granice 6H i głębokość wiercenia.", slowa: "kalkulator otwór pod gwint średnica otworu gwintownik wygniatak tabela wierteł M3 M4 M5 M6 M8 M10 M12 M16 M20 drobnozwojny" },
  { href: "/kalkulator/czas-obrobki", title: "Czas obróbki i czas cyklu", opis: "Lista zabiegów, czas cyklu z wymianami narzędzi i czas na sztukę w partii.", slowa: "kalkulator czas maszynowy czas cyklu norma czasu tpz tj czas jednostkowy czas skrawania ile trwa" },
  { href: "/kalkulator/pasowania", title: "Pasowania i tolerancje ISO 286", opis: "Odchyłki, wymiary graniczne, luz albo wcisk dla średnicy od 1 do 500 mm i dwóch symboli.", slowa: "kalkulator pasowanie tolerancja otwór wałek H7 g6 h6 k6 n6 p6 s6 f7 H8 luz wcisk odchyłka tablica" },
  { href: "/kalkulator/ugiecie", title: "Ugięcie wałka, ścianki i narzędzia", opis: "Ugięcie wałka, cienkiej ścianki, wytaczaka i freza oraz wpływ na wymiar.", slowa: "kalkulator wysięg strzałka ugięcia moduł Younga sztywność" },
  { href: "/kalkulator/rozszerzalnosc", title: "Rozszerzalność cieplna: wymiar w 20 °C", opis: "Wymiar ciepłej części przeliczony na 20 °C i porównany z tolerancją.", slowa: "kalkulator temperatura pomiar na ciepło wymiar w 20 stopniach" },
  { href: "/kalkulator/ciecz", title: "Ciecz obróbkowa: stężenie i dolewka", opis: "Koncentrat i woda, stężenie z refraktometru, dolewka i koszt roczny.", slowa: "kalkulator emulsja chłodziwo refraktometr brix dolewka stężenie" },
  { href: "/kalkulator/ciecz/karta", title: "Karta kontroli cieczy", opis: "Pomiary emulsji co tydzień, wykres, plik CSV i wydruk.", slowa: "kalkulator emulsja chłodziwo pH stężenie bakterie" },
  { href: "/kalkulator/trwalosc", title: "Trwałość ostrza i koszt", opis: "Stałe Taylora z dwóch prób, prędkość najniższego kosztu i koszt części.", slowa: "kalkulator Taylor koszt krawędzi płytki prędkość ekonomiczna" },
];
