# GCat SEO 1.0 — raport i specyfikacja wdrożeniowa

**Projekt:** GCat — G-Code Analysis & Technology  
**Domena docelowa:** https://gcat.pl  
**Repozytorium:** https://github.com/mtkittles/GCat  
**Data audytu bazowego:** 8 grudnia 2026 r.  
**Rynek:** Polska, język polski  
**Status:** rekomendacje do weryfikacji i etapowego wdrożenia; bez zmian w repozytorium

---

## 0. Instrukcja dla Claude

Traktuj ten dokument jako brief techniczny i plan rozwoju SEO istniejącej aplikacji GCat. Nie projektuj serwisu od nowa. Najpierw porównaj ustalenia raportu z aktualnym stanem repozytorium i produkcji. Repozytorium może zawierać nowsze zmiany niż audyt bazowy.

1. Przeprowadź audyt odczytowy i wskaż, co już działa, co jest do poprawy i czego nie można zweryfikować.
2. Sprawdź rzeczywiste adresy URL, metadane, sitemap, robots, przekierowania, renderowany HTML oraz strukturę linków.
3. Przed zmianami przedstaw plan, listę plików, proponowane rozwiązania i ryzyka. Pokaż diff przed scaleniem.
4. Wdrażaj zmiany małymi, niezależnymi pakietami. Nie wykonuj automatycznie całego planu 90-dniowego.
5. Zachowaj istniejący design, funkcje, treści merytoryczne, adresy URL, symulator, kalkulatory i mechanizm edycji treści MDX. Nie zmieniaj ich bez konkretnej potrzeby i akceptacji właściciela.
6. Nie twórz duplikatów ani masowych stron o niskiej wartości tylko na potrzeby SEO. Nie wprowadzaj błędów w interpretacji G-code, norm ISO ani parametrów obróbki.
7. Wykorzystaj istniejący mechanizm SEO i źródła danych zamiast tworzyć drugi równoległy system.
8. Po każdej paczce uruchom istniejące testy, kontrolę typów, lint i build zgodnie ze skryptami z `package.json`. Podaj wynik i instrukcję wdrożenia. Nie deklaruj przejścia testów, których nie wykonano.
9. Nie wykonuj commitu, pushu, deployu ani zmian DNS/Vercel bez zgody właściciela. Nie ujawniaj sekretów ani tokenów.
10. Jeżeli nie masz dostępu do produkcji, Search Console lub Bing Webmaster Tools, zaznacz to i przedstaw instrukcję ręcznej weryfikacji, nie zgaduj wyników.

**Oczekiwany pierwszy rezultat od Claude:** raport z ponownej weryfikacji, uporządkowany backlog, mapa plików oraz projekt pierwszej paczki SEO (bez automatycznej publikacji).

---

## 1. Cel biznesowy i produktowy

GCat ma stać się polskojęzycznym, interaktywnym kompendium programowania CNC i technologii wytwarzania. Celem SEO jest pozyskiwanie ruchu organicznego z Google i Bing, przede wszystkim z zapytań niezawierających nazwy marki.

Przykładowe zapytania:

- `G43 Fanuc`, `G43 H korekcja długości narzędzia`,
- `G00 szybki dojazd CNC`, `G0 pozycjonowanie`,
- `G-code ISO`, `programowanie CNC od podstaw`,
- `G71 toczenie przykład`, `G76 gwintowanie Fanuc`,
- `symulator CNC online`, `symulator G-code 3D`,
- `kalkulator obrotów freza`, `posuw na ostrze wzór`,
- `oznaczenia płytek skrawających ISO`, `CNMG 120408`.

Strategia: użytkownik ma trafiać bezpośrednio na kartę kodu, lekcję, kalkulator lub artykuł odpowiadający jego potrzebie, a następnie przechodzić do innych funkcji GCat dzięki naturalnemu linkowaniu.

Nie chodzi o zamianę aplikacji w blog SEO ani o sztuczne nasycanie treści słowami kluczowymi. Priorytetem pozostaje jakość techniczna, autorskie opracowania, źródła, przykłady i użyteczność.

---

## 2. Kontekst projektu

GCat łączy następujące obszary:

- naukę programowania CNC: frezowanie i toczenie,
- katalog kodów G i M z rozróżnieniem Fanuc/ISO i Sinumerik,
- symulator toru narzędzia 2D/3D oraz walidator,
- kalkulatory parametrów skrawania,
- gotowe programy, ćwiczenia i słownik,
- technologię obróbki i narzędzia skrawające,
- GCat Labs — studia przypadków,
- przyszły dział Pomiar i jakość (nie promować nieistniejących jeszcze funkcji jako dostępnych).

Stack: Next.js 16 App Router, React, TypeScript, Tailwind CSS, Three.js, MDX, Vercel, GitHub. Właściciel korzysta z workflow opartego na repozytorium i wdrożeniach Vercel; instrukcje techniczne powinny być gotowe do wykonania, zgodne z aktualnym workflow projektu.

Przewagą GCat jest połączenie wiedzy z praktycznymi interakcjami: użytkownik może przeczytać definicję kodu, obejrzeć schemat, przeanalizować przykład, uruchomić symulację i policzyć parametry obróbki. SEO powinno wzmacniać ten model, a nie dodawać zbędnych funkcji i treści.

---

## 3. Zakres i ograniczenia audytu bazowego

### 3.1. Google Search Console

Zrzut ekranu z 8 grudnia 2026 r., zakres 24 h, wskazuje:

- dwa kliknięcia odczytane z wykresu,
- widoczne zapytanie `"g43" -"sonda pomiarowa"`, dla którego tabela pokazuje 0 kliknięć,
- ostatnią aktualizację danych 4,5 godziny przed wykonaniem zrzutu.

To wczesny sygnał widoczności na zapytanie techniczne niezwiązane z nazwą GCat. Nie jest to dowód dobrej pozycji, trendu wzrostowego ani liczby unikalnych użytkowników. Raport zapytań może nie pokazywać wszystkich zapytań z uwagi na ochronę prywatności i ograniczenia raportowania.

Do oceny potrzebne są dane z 28 dni, a docelowo porównania kolejnych okresów 28- i 90-dniowych.

### 3.2. Co rzeczywiście sprawdzono

Uzyskano odczyt wybranych plików aktualnej wówczas gałęzi repozytorium `mtkittles/GCat`. Na tej podstawie potwierdzono obecność mechanizmów SEO w kodzie.

Nie udało się natomiast uzyskać wiarygodnego bezpośredniego odczytu produkcyjnej strony, `robots.txt` i `sitemap.xml` ani kompletnej publicznej listy zaindeksowanych adresów. Nie oznacza to, że strona jest niedostępna lub ma błędy indeksowania.

Nie zweryfikowano:

- faktycznych nagłówków HTTP, przekierowań i metadanych na produkcji,
- ustawień DNS, Vercel i wartości zmiennych środowiskowych,
- rzeczywistej liczby stron w indeksie Google i Bing,
- Core Web Vitals, szybkości mobilnej i wydajności produkcji,
- liczby wyszukiwań, trudności fraz ani aktualnych pozycji konkurentów,
- rzeczywistych danych o backlinkach.

Nie wykonano zmian w repozytorium. Wszystkie poniższe propozycje są zadaniami do weryfikacji i wdrożenia, a nie deklaracją wykrycia błędów produkcyjnych.

---

## 4. Wyniki audytu technicznego repozytorium

| Obszar | Stan w sprawdzonym kodzie | Dalsze działanie |
|---|---|---|
| Sitemap | Istnieje dynamiczne generowanie mapy | Zweryfikować produkcyjne URL, kompletność i statusy HTTP |
| robots.txt | Istnieje generator reguł | Sprawdzić faktyczny wynik na produkcji |
| Canonical | Istnieje wspólny mechanizm `meta()` | Sprawdzić zgodność domeny, ścieżek i przekierowań |
| Metadane | Indywidualne tytuły i opisy, Open Graph i Twitter | Ulepszyć najważniejsze tytuły i opisy |
| Karty kodów | `generateStaticParams()` i `generateMetadata()` | Zweryfikować HTML oraz poprawność danych każdej karty |
| Linki wewnętrzne | Katalog używa Next.js Link; karty mają linki powiązane | Sprawdzić linki do najważniejszych podstron i strony osierocone |
| Dane strukturalne | WebSite, Organization i Article dla Labs | Zweryfikować wdrożenie i rozszerzyć tam, gdzie uzasadnione |
| Język | `<html lang="pl">` | Zachować |
| Kalkulator | Wspólny adres `/kalkulator` | Rozważyć dedykowane strony według potrzeb użytkownika |
| Symulator | Osobny adres i metadane; H1 tylko dla czytników ekranu | Rozważyć widoczny opis i nagłówek bez pogarszania interfejsu |
| Szybkość | Niezweryfikowana | PageSpeed Insights, Lighthouse, dane terenowe |
| Bing / IndexNow | Nie potwierdzono konfiguracji | Sprawdzić przed implementacją |

### 4.1. Pliki sprawdzone w audycie bazowym

| Plik | Ustalenie |
|---|---|
| `src/app/layout.tsx` | Globalne metadane, `metadataBase`, favicony, Open Graph, język polski |
| `src/lib/site.ts` | `SITE_DOMENA = "https://gcat.pl"`; `NEXT_PUBLIC_SITE_URL` może nadpisać adres |
| `src/lib/seo.ts` | Wspólne `meta()`, `tytul()` i `opis()`, canonical, OG, Twitter, opcja noindex |
| `src/app/sitemap.ts` | Mapa tworzona z danych kodów, gotowych lekcji, zadań, programów, technologii i Labs |
| `src/app/robots.ts` | Reguła ogólna zezwala na dostęp, blokuje `/szukaj`, `/keystatic`, `/api/`; dodatkowa reguła dla Googlebot-Image |
| `src/app/page.tsx` | Strona główna z metadanymi, H1 oraz odnośnikami do głównych działów |
| `src/app/kody/page.tsx` | Katalog kodów z własnymi metadanymi |
| `src/app/kody/[slug]/page.tsx` | Statyczne parametry, metadane z danych karty, renderowanie MDX |
| `src/app/kody/CodeCatalog.tsx` | Interaktywny katalog z adresami kart, kliknięcia otwierają panel szczegółów |
| `src/components/tactile/SpotlightCard.tsx` | Karty z `href` renderowane jako Next.js Link |
| `src/components/karta/CardView.tsx` | Powiązane kody, nawigacja, breadcrumbs, artykuły i źródła |
| `src/lib/gcodes.ts` | Model danych kart kodów oparty na wygenerowanym JSON z MDX |
| `src/lib/jsonld.ts` | Dane strukturalne marki i wpisów Labs |
| `src/app/kalkulator/page.tsx` | Własne metadane, wspólny komponent Calc |
| `src/app/symulator/page.tsx` | Własne metadane, H1 dla czytników ekranu, komponent SimPage |
| `next.config.ts` | Istniejące trwałe przekierowania historycznych adresów i pojedynczych kodów |
| `content/kody/g00.mdx` | G00 — ruch szybki, składnia Fanuc i Sinumerik, przykłady i źródła |
| `content/kody/g43-g49.mdx` | Wspólna karta G43/G44/G49, korekcja długości, rejestr H, źródła |

### 4.2. Ważne decyzje architektoniczne

- Nie ma potrzeby wymiany frameworka ani przebudowy aplikacji w celu poprawy SEO.
- Rozszerzać istniejący moduł `src/lib/seo.ts` i istniejące źródła danych MDX.
- Nie tworzyć osobnej karty `/kody/g43` tylko po to, aby konkurowała z istniejącą kartą `/kody/g43-g49`. Najpierw sprawdzić istniejące przekierowanie i rozwijać wspólną kartę.
- Katalog może nadal otwierać panel szczegółów; ważne, aby w HTML pozostały normalne linki z `href` do pełnych kart, a użytkownik mógł łatwo przejść do pełnego adresu.
- `priority` i `changeFrequency` w sitemap nie są mechanizmem podnoszenia pozycji Google. Google ignoruje te pola; bardziej wartościowe są prawidłowe URL i wiarygodne `lastModified` tam, gdzie dostępne.

---

## 5. Strategia słów kluczowych

Poniższe frazy są hipotezami opartymi na tematyce GCat, nie pomiarami wolumenu. Należy je zweryfikować w Search Console, Bing Webmaster Tools i narzędziach do researchu słów kluczowych.

| Obszar | Przykładowe frazy | Strona docelowa / typ treści |
|---|---|---|
| Kody G/M | kody G i M CNC, tabela G-code ISO, kody Fanuc, kody Sinumerik | `/kody` |
| Ruch szybki | G00 CNC, G0 szybki dojazd, G00 a G01 | `/kody/g00` |
| Korekcja długości | G43 Fanuc, G43 H, G44 G49, kompensacja długości narzędzia | `/kody/g43-g49` |
| Pozostałe kody | G54 CNC, G90 G91 różnice, G41 G42, G71 toczenie, G76 gwintowanie, G83 wiercenie | Istniejące odpowiednie karty; potwierdzić slugi |
| Nauka CNC | programowanie CNC od podstaw, nauka G-code, kurs CNC online, programowanie ISO | `/nauka`, `/nauka/frezowanie`, `/nauka/toczenie` |
| Symulator | symulator CNC online, symulator G-code, symulator frezarki, symulator tokarki 3D, G-code viewer | `/symulator` |
| Kalkulatory | kalkulator CNC, kalkulator obrotów, posuw na ostrze, prędkość skrawania, czas obróbki, średnica wiertła pod gwint | `/kalkulator` i planowane dedykowane strony |
| Narzędzia | oznaczenia płytek skrawających ISO, CNMG 120408, noże tokarskie, rodzaje frezów, geometria ostrza | `/technologia` i odpowiednie istniejące artykuły |
| Gotowe programy | przykładowy program CNC, toczenie wałka Fanuc, frezowanie kieszeni G-code | `/programy` i odpowiednie programy |
| Problemy praktyczne | jak dobrać obroty freza, drgania przy toczeniu, dlaczego G43 wymaga H | Artykuły technologii, lekcje, Labs, karty |
| Pomiar i jakość (przyszłość) | tolerancje ISO, pasowania H7, GD&T, chropowatość Ra, tolerancje geometryczne | Dopiero po publikacji wartościowych treści |

### 5.1. Zasady mapowania fraz

- Jedna główna intencja wyszukiwania → jedna preferowana strona docelowa.
- Jedna wartościowa strona może odpowiadać na wiele naturalnych wariantów frazy.
- Stosować naturalnie warianty `G-code`, `G-kod`, `G-kodu`, `G-code ISO`, `programowanie CNC`, `Fanuc`, `Sinumerik`, ale tylko tam, gdzie pasują merytorycznie.
- Uwzględniać różnice G00/G0, G01/G1 oraz różnice sterowań i konfiguracji maszyn.
- Nie utożsamiać G43 z szybkim dojazdem. W omawianej karcie G43 dotyczy korekcji długości narzędzia, a G00/G0 ruchu szybkiego.
- Nie promować programu jako uniwersalnego dla wszystkich sterowań, jeśli jego składnia zależy od sterownika i konfiguracji.
- Nie tworzyć oddzielnych stron dla każdej odmiany słowa ani wersji zapisu tego samego kodu.

### 5.2. Priorytet na początku

Skupić się na long-tail SEO, np. `G71 Fanuc przykład programu`, `G43 H co oznacza`, `jak obliczyć obroty freza`. Zamiast próbować konkurować wyłącznie na szerokie hasło `CNC`, budować widoczność wielu dobrze dopasowanych stron.

---

## 6. Optymalizacja on-page i metadanych

### 6.1. Proponowane tytuły

| URL | Tytuł odczytany lub wynikający z kodu | Proponowany title |
|---|---|---|
| `/` | GCat — Analiza G-kodu i Technologia · nauka G-kodu | Programowanie CNC – nauka G-code i symulator \| GCat |
| `/kody` | Lista kodów G i M — GCat | Kody G i M CNC – tabela Fanuc i Sinumerik \| GCat |
| `/symulator` | Symulator G-kodu — GCat | Symulator CNC online 2D/3D – G-code \| GCat |
| `/kalkulator` | Kalkulator obrotów i posuwu — GCat | Kalkulator CNC – obroty i parametry skrawania \| GCat |
| `/kody/g00` | G00 — Ruch szybki (pozycjonowanie) — GCat | G00 (G0) CNC – szybki dojazd i pozycjonowanie \| GCat |
| `/kody/g43-g49` | G43 G44 G49 — Korekcja długości narzędzia — GCat | G43, G44, G49 – korekcja długości CNC \| GCat |

To propozycje, nie obowiązkowe brzmienia. Ostateczne tytuły należy zweryfikować pod kątem zgodności z treścią, czytelności oraz wyników wyszukiwania.

### 6.2. Przykładowe meta descriptions

**G00:** Poznaj kod G00 (G0) CNC: szybki dojazd, składnia Fanuc i Sinumerik, różnice między G00 i G01 oraz przykłady ruchu narzędzia.

**G43/G44/G49:** Jak działa G43 H w Fanuc? Korekcja długości narzędzia, rejestry H, G44 i G49, przykłady programów oraz typowe błędy.

**Symulator:** Testuj programy CNC w przeglądarce. Wizualizacja toru narzędzia 2D/3D dla frezowania i toczenia oraz walidacja G-code.

**Kalkulator:** Oblicz obroty wrzeciona, posuw i parametry skrawania dla frezowania, toczenia i wiercenia. Wzory, jednostki i przykłady.

Google może sam zmieniać tytuły i opisy wyświetlane w wynikach. Meta description pomaga opisać wynik i zachęcać do kliknięcia, ale nie jest bezpośrednim czynnikiem rankingowym Google. Nie należy traktować 60/160 znaków jako sztywnego limitu wyszukiwarki — są to orientacyjne cele redakcyjne.

### 6.3. Rozszerzenie istniejącego mechanizmu SEO

Rozważyć opcjonalne pola w frontmatter MDX, np. `seoTitle`, `seoDescription`, z sensownym fallbackiem do obecnych `code`, `name` i `short`. Przed wdrożeniem sprawdzić aktualny parser, generator JSON, schemat edytora treści oraz walidację danych; możliwe, że podobny mechanizm już istnieje.

Nie wymuszać frazy CNC w każdym tytule w identyczny sposób. Tytuły powinny być konkretne i odróżniać podstrony. Nie dodawać znacznika `meta keywords` — Google go nie wykorzystuje do rankingu.

### 6.4. Treść i nagłówki

Każda ważna karta lub artykuł powinny mieć:

- jasny H1 opisujący temat i zgodny z intencją strony,
- krótką odpowiedź na główne pytanie użytkownika na początku treści,
- logiczne sekcje H2/H3, składnię, parametry, przykłady i typowe błędy,
- rozróżnienie Fanuc/ISO i Sinumerik tam, gdzie istotne,
- autorskie grafiki z opisowym ALT (grafiki dekoracyjne mogą mieć pusty ALT),
- bibliografię i linki do źródeł merytorycznych,
- linki do odpowiednich kart, lekcji, kalkulatora lub symulatora.

Nie narzucać minimalnej liczby słów. Treść ma być wystarczająca do rozwiązania problemu, nie sztucznie wydłużona.

---

## 7. Dedykowane kalkulatory — potencjalny główny motor ruchu

Obecnie wspólny adres `/kalkulator` ma własne metadane i komponent `Calc`. Proponowany rozwój to dedykowane adresy dla różnych intencji użytkowników.

```text
/kalkulator
├── /kalkulator/obroty
├── /kalkulator/posuw
├── /kalkulator/predkosc-skrawania
├── /kalkulator/otwor-pod-gwint
└── /kalkulator/czas-obrobki
```

Adresy są propozycją, a nie listą istniejących podstron. Przed implementacją sprawdzić, które kalkulacje są już obsługiwane i które warto udostępnić osobno.

Każda strona powinna mieć:

- rzeczywiście działający kalkulator,
- indywidualny tytuł, opis, H1 i canonical,
- wzór, objaśnienia symboli oraz jednostek,
- co najmniej jeden sensowny przykład liczbowy,
- ograniczenia i warunki stosowalności wzoru,
- linki do odpowiednich artykułów i innych kalkulatorów,
- wartość samodzielną, różną od pozostałych stron.

Preferować wspólny silnik obliczeń i reużywalne komponenty zamiast kopiowania logiki. Zachować główny `/kalkulator` jako punkt wejścia. Nie tworzyć podstron, jeżeli miałyby być jedynie kopiami tego samego formularza z innym tytułem.

Dalsze pomysły (osobny etap produktu): dekoder ISO płytek skrawających, kalkulatory gwintów, pasowań i tolerancji, narzędzia dotyczące GD&T. Nie umieszczać w sitemap ani nie reklamować przed ukończeniem.

---

## 8. SEO techniczne

### 8.1. Domena kanoniczna i przekierowania [P0]

Docelowy adres produkcyjny przyjęty na podstawie `src/lib/site.ts`: `https://gcat.pl`.

Sprawdzić:

- `http://gcat.pl` → `https://gcat.pl`,
- `http://www.gcat.pl` i `https://www.gcat.pl` → `https://gcat.pl`,
- stary publiczny adres produkcyjny `gcat-alpha.vercel.app` → domena docelowa, o ile nie jest potrzebny jako niezależne środowisko,
- zachowanie ścieżki podstrony i istotnych parametrów zapytania,
- brak pętli przekierowań i zbędnych łańcuchów,
- zgodność canonical, sitemap, linków i danych strukturalnych,
- rzeczywistą wartość `NEXT_PUBLIC_SITE_URL` w produkcji (bez ujawniania sekretów).

Stosować trwałe 301/308 dla stałych przekierowań. Nie przekierowywać bez analizy wszystkich środowisk preview i development; mogą być potrzebne do testowania. Sprawdzić ochronę lub wyłączenie z indeksowania wersji testowych bez blokowania produkcji.

### 8.2. Sitemap i robots [P0]

Produkcyjne adresy do sprawdzenia:

- https://gcat.pl/sitemap.xml
- https://gcat.pl/robots.txt

Mapa powinna zawierać publiczne, kanoniczne, wartościowe adresy z odpowiedzią HTTP 200. Wykluczyć przekierowania, błędy 404/5xx, strony prywatne, nieukończone placeholdery bez wartości i strony z noindex. Nie wykluczać automatycznie krótkiej karty tylko dlatego, że jest krótka lub nie ma gwiazdki — ocenić jej użyteczność.

Sprawdzić, czy nowe kody, lekcje i artykuły automatycznie trafiają do mapy zgodnie z obecnym modelem danych. `lastModified` powinno oznaczać rzeczywistą istotną zmianę treści, nie datę każdego buildu. Zachować blokady administracyjne. Pamiętać, że robots.txt nie zabezpiecza dostępu do poufnych zasobów ani sam w sobie nie gwarantuje usunięcia URL z indeksu; noindex musi być możliwy do odczytu przez robota.

### 8.3. Renderowanie, statusy i crawl [P0]

- Zweryfikować źródłowy i renderowany HTML kluczowych podstron.
- Sprawdzić obecność H1, title, description, canonical, właściwej treści, linków `<a href>` i kodu odpowiedzi HTTP.
- Upewnić się, że główna treść nie jest dostępna wyłącznie po kliknięciu, przewinięciu, animacji lub uruchomieniu WebGL.
- Sprawdzić przekierowania kodów zbiorczych, np. `/kody/g43` względem `/kody/g43-g49`.
- Wykryć strony osierocone, uszkodzone linki, błędne canonical, soft 404, przypadkowe noindex i duplikaty.
- Zachować obecne statyczne generowanie kart oraz wydajną architekturę.

Przykładowe bezpieczne polecenia diagnostyczne (tylko odczyt; wyniki należy dopiero uzyskać):

```bash
for url in \
  http://gcat.pl \
  https://www.gcat.pl \
  https://gcat.pl \
  https://gcat-alpha.vercel.app \
  https://gcat.pl/kody/g00 \
  https://gcat.pl/kody/g43 \
  https://gcat.pl/kody/g43-g49 \
  https://gcat.pl/symulator \
  https://gcat.pl/kalkulator; do
  printf '\n%s\n' "$url"
  curl -sS -L --max-time 20 -o /dev/null \
    -w 'HTTP %{http_code} | redirect: %{num_redirects} | final: %{url_effective}\n' "$url"
done
curl -fsSL https://gcat.pl/robots.txt
curl -fsSL https://gcat.pl/sitemap.xml
```

### 8.4. Wydajność mobilna i Core Web Vitals [P1]

Sprawdzić oddzielnie stronę główną, katalog, kartę kodu, lekcję, kalkulator i symulator. Użyć PageSpeed Insights, Lighthouse oraz danych terenowych Search Console, jeśli istnieje wystarczająca próbka.

Orientacyjne progi dobrego wyniku Core Web Vitals dla 75. percentyla wizyt:

| Metryka | Cel |
|---|---:|
| LCP | ≤ 2,5 s |
| INP | ≤ 200 ms |
| CLS | ≤ 0,1 |

W razie wykrycia problemów rozważyć lazy loading ciężkiego 3D, podział bundli, optymalizację obrazów, wymiary obrazów zapobiegające CLS i ograniczenie zbędnych skryptów. Nie usuwać potrzebnych funkcji ani nie przebudowywać UI bez zmierzonej przyczyny. Wyniki laboratoryjne nie zastępują danych terenowych.

### 8.5. Dane strukturalne [P2]

Zachować istniejące WebSite i Organization oraz Article dla Labs. Zweryfikować poprawność produkcyjnego JSON-LD i zgodność z widoczną treścią. Rozważyć `BreadcrumbList` dla kart, lekcji, programów i artykułów, a `Article` dla rzeczywistych artykułów, z prawdziwymi danymi autora, źródeł i dat.

Dane strukturalne nie gwarantują rozszerzonych wyników ani wyższych pozycji. Nie dodawać fikcyjnych ocen, recenzji, dat czy kwalifikacji. Nie wdrażać typów schema wyłącznie dla pozornych korzyści SEO.

---

## 9. Google Search Console, Analytics i Bing

### 9.1. Google Search Console [P0]

Adres: https://search.google.com/search-console

- [ ] Sprawdzić właściwość domenową `gcat.pl`, obejmującą warianty protokołów i subdomen.
- [ ] Przesłać lub zweryfikować `https://gcat.pl/sitemap.xml`.
- [ ] Sprawdzić raport Indeksowanie → Strony, w tym przyczyny wykluczeń.
- [ ] Użyć Inspekcji URL dla strony głównej, `/kody`, `/kody/g00`, `/kody/g43-g49`, `/symulator`, `/kalkulator` i wybranych lekcji.
- [ ] Sprawdzić canonical deklarowany i wybrany przez Google, możliwość indeksowania oraz test wersji opublikowanej.
- [ ] Poprosić o indeksowanie najważniejszych nowych lub istotnie zmienionych stron, jeśli uzasadnione. Nie zgłaszać masowo ponownie tych samych adresów.
- [ ] Wyeksportować raport skuteczności z 28 dni: zapytania, strony, kliknięcia, wyświetlenia, CTR i średnia pozycja.

Typowe statusy do analizy: odkryto, ale obecnie nie zaindeksowano; przeskanowano, ale obecnie nie zaindeksowano; duplikat; strona z przekierowaniem; wykluczenie przez noindex; błędy pobierania. Nie każde wykluczenie jest błędem — np. prawidłowe przekierowania lub prywatne strony powinny pozostać poza indeksem.

### 9.2. Google Analytics 4 [P1]

GA4 służy analizie ruchu i zachowania, nie zgłaszaniu stron do indeksu i nie daje automatycznej poprawy rankingu.

- Monitorować sesje organiczne, strony wejścia i zaangażowanie.
- Rozważyć zdarzenia: uruchomienie symulacji, wykonanie obliczenia, otwarcie programu, rozpoczęcie lekcji, ukończenie ćwiczenia — po sprawdzeniu obecnego mechanizmu analytics.
- Zachować istniejące zasady zgody i prywatności. W audycie kodu GA uruchamiano po zgodzie.
- Nie oczekiwać identycznych liczb w Search Console i GA4: narzędzia mierzą różne zjawiska, a zgody i blokady mogą ograniczać pomiar.

### 9.3. Bing Webmaster Tools [P0]

Adres: https://www.bing.com/webmasters/

- [ ] Zaimportować zweryfikowaną witrynę z Search Console lub zweryfikować domenę ręcznie.
- [ ] Potwierdzić przyjęcie sitemap.
- [ ] Sprawdzić raporty widoczności, indeksowania oraz inspekcję najważniejszych URL.
- [ ] Sprawdzić, czy IndexNow nie jest już wdrożone.

### 9.4. IndexNow [P1]

Rozważyć automatyczne powiadamianie Bing i innych uczestniczących wyszukiwarek o nowych, zmienionych i usuniętych URL. IndexNow nie jest mechanizmem zgłaszania do Google i nie gwarantuje indeksowania ani pozycji.

Proponowane rozwiązanie do weryfikacji: skrypt lub kontrolowany etap CI wykonywany po udanym wdrożeniu produkcyjnym. Powinien zgłaszać faktycznie zmienione kanoniczne adresy, uwzględniać usunięcia, deduplikację, obsługę błędów i ograniczenia żądań. Nie uruchamiać dla preview, nie wysyłać całego serwisu przy każdym buildzie i nie blokować publikacji z powodu tymczasowej awarii usługi.

Klucz weryfikacyjny i jego publiczny plik przygotować zgodnie z aktualną dokumentacją protokołu. Nie mylić publicznego klucza IndexNow z prywatnymi sekretami CI.

---

## 10. Konkurencja i wyróżnienie GCat

Poniższa lista pochodzi z wcześniejszego orientacyjnego researchu; nie jest rankingiem konkurencji ani pomiarem jej ruchu. Przed szczegółową analizą zweryfikować aktualne adresy, zawartość i rzeczywiste wyniki wyszukiwania w Polsce.

| Serwis | Adres / obszar odniesienia |
|---|---|
| Machining Doctor | https://www.machiningdoctor.com/ — kalkulatory i kompendium obróbki |
| CNC Programs | https://www.cncprograms.pl/ — poradniki G-code i programowanie |
| DatumCalc | https://datumcalc.com/pl/kody-g/ — kalkulatory i tablice |
| Platforma Inżynierska | https://www.platformainzynierska.pl/tablice/kody-g-i-m — tablice kodów |
| NCPlayer | https://ncplayer.trasa3.com/ — symulator G-code |
| WarsztatyCNC | https://warsztatycnc.pl/ — poradniki i szkolenia |

Metodologia porównania: wybrać 15–30 fraz, sprawdzić typy stron występujące w wynikach, zakres odpowiedzi, jakość przykładów, źródła, interaktywność oraz luki tematyczne. Nie kopiować układu treści, ilustracji, zdjęć ani tekstów konkurencji.

GCat powinien wyróżniać się polską terminologią, rozróżnieniem sterowań, autorskimi schematami, rzeczywistymi obliczeniami, symulacją 2D/3D, gotowymi programami i spójnością całego procesu nauki.

---

## 11. Autorytet merytoryczny, linkowanie i promocja

### 11.1. Linkowanie wewnętrzne [P1]

Budować naturalne ścieżki między treściami. Przykład:

```text
Karta G43/G44/G49
  → lekcja korekcji długości narzędzia
  → powiązane kody i wymiana narzędzia
  → przykład programu CNC
  → symulator (jeżeli obsługuje przykład)
  → katalog kodów G i M
```

Stosować opisowe teksty odnośników, np. „G00 – szybki dojazd”, zamiast wszędzie „kliknij tutaj”. Linki mają wynikać z tematu, nie z automatycznej listy wszystkich stron. Sprawdzić strony bez linków z nawigacji lub powiązanych treści.

### 11.2. Zaufanie i źródła [P1]

Rozważyć stronę „O GCat” z prawdziwą informacją o autorze, jego kompetencjach, zakresie projektu, metodologii weryfikacji, źródłach i sposobie zgłaszania błędów. Publikować dane osobowe i zawodowe wyłącznie w zakresie zaakceptowanym przez właściciela.

W treściach technicznych podawać dokumentacje sterowań, normy i źródła branżowe. Zachować istniejące ostrzeżenia dotyczące weryfikacji programów na konkretnym sterowaniu. Nie sugerować, że symulator gwarantuje brak kolizji lub bezpieczeństwo programu na rzeczywistej maszynie.

Wszystkie grafiki i teksty mają być autorskie, zgodnie ze standardem GCat. Nie kopiować materiałów Sandvik, Kennametal, Iscar ani innych producentów. Dokumentacja producentów jest źródłem faktów merytorycznych, nie materiałem do powielania.

### 11.3. Linki zewnętrzne i promocja [P1]

Potencjalne kanały: fora CNC, grupy branżowe, LinkedIn, technika mechaniczne, uczelnie, centra szkoleniowe, autorzy kursów oraz GitHub. Publikować przydatne materiały i linkować do konkretnego narzędzia lub opracowania, nie tylko strony głównej.

Przykłady: różnica G90/G91 z symulacją, kalkulator obrotów freza, przykładowy program toczenia, autorski dekoder ISO. Unikać spamu, kupowania masowych backlinków, sztucznych wymian linków i wprowadzających w błąd treści reklamowych.

---

## 12. Backlog wdrożeniowy

P0 — fundament i blokery; P1 — działania o wysokim potencjale; P2 — rozszerzenia po pomiarach. Priorytety są propozycją kolejności, a nie potwierdzeniem istniejącego błędu.

| ID | Priorytet | Zadanie | Kryterium odbioru |
|---|---|---|---|
| SEO-01 | P0 | Audyt produkcji i domen | Statusy HTTP, przekierowania i canonical zweryfikowane dla reprezentatywnych adresów |
| SEO-02 | P0 | Weryfikacja sitemap i robots | Mapa dostępna, poprawne kanoniczne URL, brak niezamierzonych blokad |
| SEO-03 | P0 | Google Search Console | Mapa przesłana, raport indeksowania i eksport 28 dni dostępne do analizy |
| SEO-04 | P0 | Bing Webmaster Tools | Witryna zweryfikowana, sitemap sprawdzona |
| SEO-05 | P0/P1 | Optymalizacja istniejących metadanych | Indywidualne, naturalne tytuły i opisy najważniejszych stron; poprawny HTML |
| SEO-06 | P1 | Rozszerzenie MDX/SEO (jeśli potrzebne) | Jeden mechanizm, fallback, zgodność generatora i edytora, testy |
| SEO-07 | P1 | Linkowanie i crawl | Brak uszkodzonych linków w badanym zakresie; najważniejsze karty dostępne przez href |
| SEO-08 | P1 | Wydajność mobilna | Bazowy pomiar i powtórzenie po zmianach; brak regresji funkcji i wydajności |
| SEO-09 | P1 | Dedykowane kalkulatory | Unikalna użyteczna treść, działające obliczenia, canonical, sitemap, linki |
| SEO-10 | P1 | IndexNow | Potwierdzony działający mechanizm tylko dla właściwych zmian produkcyjnych |
| SEO-11 | P1 | ALT i grafiki | Opisowe ALT istotnych grafik, zachowanie standardu GCat |
| SEO-12 | P1 | Autor i metodologia | Prawdziwe, zaakceptowane informacje i sposób zgłaszania błędów |
| SEO-13 | P2 | Dane strukturalne | Poprawny JSON-LD zgodny z rzeczywistą treścią, walidacja |
| SEO-14 | P2 | Daty aktualizacji | Wiarygodne `lastModified` tam, gdzie istnieją rzeczywiste dane |
| SEO-15 | P1 | Promocja i backlinki | Naturalne wzmianki i linki z użytecznych materiałów branżowych |
| SEO-16 | P1 | Pomiar i iteracja | Porównanie kolejnych okresów oraz lista stron do poprawy na podstawie danych |

---

## 13. Plan na 90 dni

### Dni 1–7 — fundament i stan bazowy

Audyt produkcji, domen, canonical, robots, sitemap, Google Search Console, Bing Webmaster Tools. Weryfikacja reprezentatywnych podstron oraz bazowy pomiar wydajności. Ustalenie, czy cokolwiek wymaga naprawy, zanim zostanie przebudowane.

### Dni 8–30 — optymalizacja istniejących treści

Mapa fraz i intencji, poprawa tytułów, opisów, nagłówków, linków i ALT dla najważniejszych stron. Rozszerzenie mechanizmu metadanych tylko jeśli istniejąca architektura tego wymaga. Sprawdzenie kompletności i poprawności istniejących kart.

### Dni 31–60 — rozbudowa wartościowych punktów wejścia

Dedykowane kalkulatory, wybrane artykuły problemowe, rozwój Labs, IndexNow, poprawki wydajności wynikające z pomiarów. Aktualizowanie istniejących stron zamiast publikowania duplikatów.

### Dni 61–90 — autorytet i iteracje na danych

Dystrybucja wartościowych materiałów, pozyskiwanie naturalnych linków, analiza zapytań i stron z dużą liczbą wyświetleń, poprawa dopasowania treści oraz wyników z niskim CTR po uwzględnieniu ich pozycji.

To plan działań, nie prognoza pozycji. Nie ma gwarancji osiągnięcia top 3, top 10 ani określonej liczby wizyt w 90 dni. SEO może wymagać wielu miesięcy pracy.

---

## 14. KPI i cykliczna analiza

Nie ustalać arbitralnej prognozy ruchu bez danych bazowych. Pierwsze 28 dni potraktować jako punkt odniesienia.

| Wskaźnik | Źródło | Cel obserwacji |
|---|---|---|
| Wyświetlenia i kliknięcia non-brand | GSC, Bing | Czy GCat dociera do osób nieznających marki? |
| Liczba wartościowych stron w indeksie | GSC, Bing | Czy ważne treści są odkrywane i indeksowane? |
| CTR według frazy i strony | GSC | Czy wynik odpowiada intencji i zachęca do kliknięcia? |
| Średnia pozycja | GSC, Bing | Trend dla porównywalnych zapytań i stron |
| Liczba zapytań technicznych | GSC, Bing | Rozszerzanie widoczności tematycznej; dane raportowane są niepełne |
| Organiczne strony wejścia | GA4 | Które typy treści sprowadzają użytkowników? |
| Użycie symulatora, kalkulatorów i lekcji | GA4 (jeśli zdarzenia wdrożone) | Czy ruch ma wartość produktową? |
| Core Web Vitals | GSC, PSI | Czy wydajność użytkowa jest dobra? |
| Naturalne linki zewnętrzne | GSC, Bing | Czy wartościowe materiały zyskują polecenia? |

Analizować okresy 28 dni i porównania rok do roku, gdy dostępna historia; w międzyczasie porównywać kolejne równe okresy. Rozdzielać ruch brandowy (`gcat`, `gcat.pl`, warianty nazwy) od non-brand. Można wykorzystać filtr zapytań w GSC, pamiętając o niepełnej widoczności zapytań anonimowych. Segmentować według sekcji URL, urządzenia i kraju. Nie interpretować zmian CTR i średniej pozycji bez kontekstu zapytań, sezonowości i małej próby.

Przykładowa kolejność decyzji:

- Ważna strona nie jest indeksowana → sprawdzić technikę, canonical, dostępność, linkowanie i jakość.
- Strona ma wyświetlenia, lecz niskie pozycje → dopasować treść do intencji i rozwijać jej wartość.
- Strona ma dobre pozycje, ale niski CTR → przeanalizować wynik, tytuł, opis i konkurencję.
- Strona ma ruch, ale mało użycia narzędzi → sprawdzić UX, mobilność, szybkość i trafność strony wejścia.

---

## 15. Darmowe narzędzia i dokumentacja

| Narzędzie | URL |
|---|---|
| Google Search Console | https://search.google.com/search-console |
| Bing Webmaster Tools | https://www.bing.com/webmasters/ |
| Google Analytics | https://analytics.google.com/ |
| PageSpeed Insights | https://pagespeed.web.dev/ |
| Google Trends | https://trends.google.com/ |
| Google Keyword Planner | https://ads.google.com/home/tools/keyword-planner/ |
| Screaming Frog SEO Spider | https://www.screamingfrog.co.uk/seo-spider/ |
| Google Rich Results Test | https://search.google.com/test/rich-results |
| Schema.org Validator | https://validator.schema.org/ |

Dokumentacja do weryfikacji podczas implementacji (stosować aktualne zalecenia):

- Google SEO Starter Guide: https://developers.google.com/search/docs/fundamentals/seo-starter-guide
- Google title links: https://developers.google.com/search/docs/appearance/title-link
- Google snippets: https://developers.google.com/search/docs/appearance/snippet
- Google sitemap: https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap
- Canonical: https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls
- Google JavaScript SEO: https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics
- Google crawlable links: https://developers.google.com/search/docs/crawling-indexing/links-crawlable
- Google spam policies: https://developers.google.com/search/docs/essentials/spam-policies
- Google Core Web Vitals: https://developers.google.com/search/docs/appearance/core-web-vitals
- Next.js generateMetadata: https://nextjs.org/docs/app/api-reference/functions/generate-metadata
- Next.js sitemap: https://nextjs.org/docs/app/api-reference/file-conventions/metadata/sitemap
- IndexNow: https://www.indexnow.org/documentation

---

## 16. Pierwsza paczka — konkretna rekomendacja dla Claude

**Nazwa: SEO-01 — Audyt i optymalizacja istniejących podstaw**

Zakres:

1. Odczytać aktualne wersje plików z sekcji 4.1, sprawdzić aktualny `package.json` i stan gałęzi.
2. Zweryfikować produkcyjne adresy, przekierowania, robots, sitemap, canonical i renderowany HTML dla reprezentatywnej próbki stron.
3. Sporządzić tabelę: URL | status | canonical | title | description | H1 | indeksowalność techniczna | uwagi.
4. Wskazać rzeczywiste błędy oddzielnie od propozycji usprawnień.
5. Przygotować propozycje tytułów i opisów przynajmniej dla strony głównej, katalogu, symulatora, kalkulatora oraz kart G00 i G43/G44/G49.
6. Zaproponować minimalne zmiany w istniejącym mechanizmie SEO, a jeśli wystarczy edycja danych — nie zmieniać architektury.
7. Przedstaw listę plików i diff do akceptacji właściciela. W osobnej paczce planować kalkulatory, IndexNow i większe zmiany wydajności.

### Definition of Done dla paczki po zatwierdzonym wdrożeniu

- [ ] Nie powstały niezamierzone zmiany istniejących URL ani UI.
- [ ] Produkcyjne canonical i sitemap wskazują właściwą domenę.
- [ ] Najważniejsze podstrony mają własne metadane zgodne z zawartością.
- [ ] Treść i linki są dostępne dla robotów w HTML.
- [ ] Zachowano poprawność merytoryczną i funkcjonalność kart, katalogu, kalkulatora oraz symulatora.
- [ ] Istniejące przekierowania działają; testy i build zakończone poprawnie lub jasno opisano ich blokery.
- [ ] Właściciel otrzymał diff, opis zmian, wyniki kontroli i instrukcję weryfikacji na produkcji oraz w GSC/Bing.
- [ ] Nie wykonano nieautoryzowanego pushu/deployu ani zmian w usługach zewnętrznych.

### Dane do pozyskania od właściciela

Trzy najważniejsze raporty z Search Console: Indeksowanie → Strony, Indeksowanie → Mapy witryn, Skuteczność → 28 dni (kliknięcia, wyświetlenia, CTR, średnia pozycja, zapytania i strony). Mile widziany eksport CSV lub XLSX zamiast samych zrzutów. Jeżeli brakuje tych danych, można nadal wykonać audyt kodu i produkcji, ale nie oceniać rzeczywistych pozycji ani liczby zaindeksowanych stron na podstawie przypuszczeń.

---

## 17. Wniosek końcowy

GCat ma już znaczną część technicznego fundamentu SEO. Najważniejszą szansą jest wykorzystanie istniejącej architektury do pozycjonowania konkretnych kart, lekcji, programów i narzędzi na zapytania non-brand. Nie ma obecnie podstaw do kosztownej przebudowy ani zakupu masowych usług SEO.

SEO powinno stać się częścią procesu publikacji GCat: każda nowa wartościowa treść otrzymuje własne metadane, prawidłowy canonical, naturalne linkowanie i wpis w sitemap, a po wdrożeniu jest monitorowana w Google Search Console oraz Bing Webmaster Tools.

Najpierw weryfikacja produkcji i danych, następnie optymalizacja istniejącego serwisu, potem rozszerzanie treści i promocja. Wszystko z zachowaniem autorskiego charakteru i technicznej wiarygodności GCat.
