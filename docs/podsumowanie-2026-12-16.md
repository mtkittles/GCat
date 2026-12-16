# GCat: podsumowanie na 16 grudnia 2026

Co jest zrobione, co zostało i co jeszcze można wdrożyć. Drzewko wszystkich stron z liczbami: [`mapa-strony.md`](mapa-strony.md).
Oznaczenia: **ustalone** = decyzja Łukasza, **odłożone** = zaczęte albo zaplanowane na później, **propozycja** = pomysł bez decyzji.

## 1. Zrobione

| Obszar | Stan |
|---|---|
| Nauka | 59 lekcji: 33 frezowanie, 26 toczenie, obie ścieżki kompletne, plan na 7 dni |
| Kody G i M | 55 kart, z tego 30 z pełnym artykułem; Fanuc i Sinumerik |
| Symulator | 2D i 3D, walidator, cykle, podprogramy, tokarka, edytor kodu |
| Zadania i programy | 17 zadań ze sprawdzaniem toru, 22 gotowe programy |
| Technologia | 60 artykułów w 8 działach; do nowego standardu doszły: Proces technologiczny, Proces skrawania, Materiały, Obliczenia, Płytki ISO |
| Pomiar i jakość | 11 artykułów: rzutowanie, cała grupa tolerancji ISO 1101, chropowatość (filtr, parametry, krzywa materiałowa, dobór) |
| Modele 3D | narzędzia, bazowanie, pola tolerancji, miska i kopuła, powierzchnie po obróbce, docieranie |
| Strona główna | trzy działy po równo, droga detalu, modele na żywo, szybkie rachunki, nowe artykuły |
| Narzędzia czytelnika | kalkulator, słownik (92 hasła), fiszki (227), wyszukiwarka, Labs (2 wpisy i R10) |
| Redakcja | edytor treści na stronie, rysownik, kolejka uwag |
| SEO | tytuły i opisy, dane strukturalne, obrazy OG, mapa strony, lżejszy JavaScript |
| Prawne i pomiar ruchu | regulamin, polityka prywatności, GA4 dopiero po zgodzie, nagłówki bezpieczeństwa |
| Domena | gcat.pl z przekierowaniami i pocztą |

PR #280 (czeka na scalenie): rzut prosto z góry i legenda metod przy misce, ciągłe linie pomiaru przy płaskości, krawędzie pola widoczne na całej długości, model i arkusz obok siebie na komputerze, te dokumenty.

## 2. Do zrobienia

### Najbliższe paczki

1. **Rysunek A** (ustalone): symbol chropowatości na rysunku, rodzaje linii, przekroje i kłady. Potrzebne zdjęcia stron 86–92 z Dobrzańskiego. Bez nich paczka może ruszyć na ISO i materiałach uczelni.
2. **Rysunek B** (ustalone): wymiarowanie, tolerancje na rysunku, czytanie całego rysunku wykonawczego.
3. **Przyrządy, Pomiar CMM, FAI** (ustalone tematy, zakres do uzgodnienia). Na stronie są dziś jako zapowiedzi.

### Technologia: dociągnięcie do standardu (odłożone)

Standard: ok. 800 słów, 3–6 rysunków, grafika interaktywna z ruchem lub przeciąganiem, źródła z kilku ośrodków.

| Dział | Artykuły | Uwagi |
|---|---|---|
| Mocowanie | 6 | źródła i plan grafik zebrane, można zacząć od razu |
| Strategie obróbki | 4 | |
| Narzędzia | 18 | około 4 paczki |
| Proces technologiczny, część 4 | nowe | przyrządy obróbkowe, obróbka wielostronna, kontrola międzyoperacyjna |

### Sprawdzenie treści

- **Wszystkie 71 artykułów ma stan „szkic”.** Na „sprawdzony” przestawia je Łukasz w edytorze. Lista kontrolna z linkami: [`przeglad-szkicow/`](przeglad-szkicow/README.md), odświeżona i uzupełniona o nowe działy.
- 25 kart kodów ma tylko wersję krótką, bez pełnego artykułu. Wykaz na końcu mapy strony. Najbardziej przydatne na start (propozycja): M00/M01, M06, G74, G75, G28/G30, G10, G65–G67, CYCLE800.
- Lekcje mają dużo pauz w zdaniach: 20,4 na 1000 słów, w Technologii 1,1. Warto je wygładzić (propozycja).
- 13 starych ostrzeżeń w `audit:programy`: programy startowe zadań i krótkie fragmenty z teorii, celowo niepełne. Do przejrzenia, czy wszystkie mają takie zostać.

## 3. Odłożone, do wyboru

| Temat | Co daje |
|---|---|
| Materiały M2 | porównanie 2–3 materiałów i mapa kc1 × Vc |
| Materiały M3 | piktogramy wióra i zużycia, macierz ostrze × grupa, skala twardości |
| Rysunek 2D nawiertaka (`tnw`) | model 3D już jest, rysunek odstaje od reszty narzędzi |
| Labs: trochoida a klasyka | rowek 10 mm, trzeci wpis |
| Układ kart w Kodach, Programach, Zadaniach i Słowniku | ten sam wygląd co Nauka i Technologia |
| Odnośniki „Więcej w Technologii” ze słownika | dziś mają je karty kodów i lekcje |
| Widok XZ w symulatorze | wiercenie i gwintowanie widać z boku, nie tylko z góry |
| Pokaz 3D i tabele liczb w kolejnych artykułach | wykaz: `npm run audit:wzory` |
| Fiszki z artykułów | powtórki także z Technologii i Pomiaru |
| PWA | działanie bez internetu przy maszynie; plik manifestu już jest, brakuje pamięci offline |
| Obraz OG z modelem 3D | ładniejszy podgląd linku, duża praca |

### SEO

- SEO-09: osobne strony kalkulatorów (obroty, posuw, wiertło pod gwint). Według raportu główny możliwy motor ruchu.
- SEO-10: IndexNow. SEO-12: strona „O GCat” z autorem i metodą pracy, treść tylko za zgodą Łukasza.
- SEO-08, reszta: słownik, lekcje i symulator mają jeszcze zapas do odchudzenia.
- SEO-14, reszta: data zmiany dla lekcji i programów.
- SEO-15 i 16: linki z branży i analiza po zebraniu 28 dni danych z Search Console.

### Produkt

- Pilotaż z kilkoma operatorami, dopiero gdy strona będzie dopracowana (ustalone).
- Konta, plan Pro, certyfikaty i płatności: kod jest, przełącznik wyłączony. Wracamy po pilotażu.
- Wsparcie (np. Buy Me a Coffee) i reklamy: wymagają zmian w nagłówkach bezpieczeństwa i polityce prywatności, reklamy także banera zgody i sprawdzenia planu Vercel.

### Dalekie

- Generator programu z opisu części. Uproszczony CAM.

## 4. Nowe pomysły (propozycje Claude)

1. **Czytanie rysunku jako ćwiczenie:** rysunek wykonawczy z klikalnymi miejscami i pytaniami. Dobre zwieńczenie paczki Rysunek B.
2. **Kalkulatory jakości:** odchyłka pozycji z X i Y, pasowania ISO 286, Rz z posuwu i promienia, budżet tolerancji. Rachunki już są w kodzie, trzeba zebrać je na jednej stronie. Łączy się z SEO-09.
3. **Ścieżka „Pomiar i jakość”:** kolejność czytania, test i zaliczanie jak w Nauce.
4. **FAI krok po kroku:** rysunek z numerami cech i wypełniany przykładowy formularz. Temat, w którym Łukasz ma własną praktykę.
5. **Chropowatość w „Drodze detalu”** na stronie głównej.
6. **Krótsza strona główna na telefonie:** dziś ok. 7200 px. Najprościej zwinąć część sekcji „Od czego zacząć i reszta serwisu”.

## 5. Decyzje i dane od Łukasza

- H1 strony głównej: zostaje „Nauka, symulacja i technologia obróbki CNC.” czy zmiana na „Programowanie, technologia i pomiar w obróbce CNC.”?
- Zdjęcia stron z Dobrzańskiego (rozdział o chropowatości, s. 86–92).
- Przegląd szkiców, choćby po jednym dziale.
- Search Console: prośba o zindeksowanie nowych stron (`/`, `/pomiar`, `/pomiar/chropowatosc`, `/pomiar/tolerancje-geometryczne`), za 1–2 tygodnie eksport Skuteczności i Indeksowania.

## 6. Jak zrobić audyt w innym miejscu

1. Zacznij od [`mapa-strony.md`](mapa-strony.md): drzewko, adresy i tabela artykułów (słowa, grafiki, źródła).
2. Standard treści: [`karty-kodow.md`](karty-kodow.md). Standard wyglądu: [`standard-ui.md`](standard-ui.md).
3. Wcześniejsze audyty: `audyt-tresci-2026-10.md`, `seo-01-audyt.md`.
4. Wynik najlepiej spisać jako: adres strony, co jest źle, dlaczego, propozycja. Wtedy można go od razu podzielić na paczki.
