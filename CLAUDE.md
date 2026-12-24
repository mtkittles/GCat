# CLAUDE.md — GCat (KodG.pl)

> Kontekst dla Claude Code. Język pracy: polski. Raporty zwięzłe, commit po każdym kroku.

## Co to jest

**GCat** — nauka G‑kodu po polsku: ścieżki lekcji (frezowanie, toczenie), karty kodów G/M
(Fanuc + Sinumerik), symulator 2D/3D toru narzędzia z walidatorem, zadania, gotowe programy,
kalkulatory, słownik. Stack: **Next.js 16 (App Router) + React 19 + TypeScript + Tailwind 4 + three.js
+ CodeMirror 6**. Wszystko statyczne (SSG), deploy na Vercel.

## Gdzie co jest

- `content/*.json` — karty kodów (`gcodes.json`), zadania, słownik, tabela referencyjna, archiwum starych lekcji.
- `src/content/nauka/*.ts` — lekcje ścieżek (szablon `src/lib/lesson.ts`), plan kursu w `src/lib/course.ts`.
- `src/content/articles-*.ts` — pełne artykuły kart; `src/content/programy/` — galeria programów.
- `src/lib/parser/` — tokenizer, interpreter (stan modalny, cykle, podprogramy, tokarka Fanuc A), `validate.ts`, `stats.ts`.
- `src/components/simulator/` — symulator 2D (canvas), 3D (three.js), edytor, narzędzia, półfabrykat.
- `src/components/lesson/` — widok lekcji, ćwiczenia interaktywne, rysunki `figs-*.tsx`.
- `src/lib/progress.ts`, `exercisesDone.ts`, `app/symulator/programs.ts` — stan w przeglądarce; `src/lib/sync.ts`, `auth.ts`, `supabase.ts` — konto i synchronizacja; `entitlements.ts` — plany Free/Pro; `supabase/migrations/` — schemat bazy.
- `src/lib/edytor/`, `src/components/edytor/`, `/edytor` — edytor treści na stronie: MDX ↔ dokument TipTap (blok bez zmian zapisuje się bajt w bajt, `tests/edytor.test.ts`), frontmatter przez `yaml` (zmienia się tylko edytowane pole), walidacja jak `npm run tresci`, API `/api/edytor/*` (lokalnie dysk + `git log`; produkcja: token GitHub z logowania panelu, zapis = gałąź `tresci/…` + PR + scalenie). Widok karty wspólny ze stroną: `src/components/karta/CardView.tsx`. Słownik: `/edytor/slownik/<kotwica>` (karta hasła z `app/slownik/Glossary.tsx`). Rysunki i obrazy publikują się razem z treścią (`components/edytor/pending.tsx`: rysownik nad edytorem, „Przerysuj w rysowniku” dla rysunków z `diagrams.tsx` — oryginał zostaje w kodzie; obrazy do `public/rysunki/`, sygnatura pliku sprawdzana). Narzędzia redakcji tylko dla konta GitHub z prawem zapisu (`lib/edytor/admin.ts`).
- `src/lib/rys/`, `src/components/rys/` — rysownik: model rysunku (warstwy `layers` + pole `l`, grupy `g`, układ współrzędnych `axes`), renderer wspólny z `fig.tsx`, edytor (`/rysownik`), pole panelu; rysunki w `content/rysunki/*.yaml` (README obok). Śledzenie jak w CAD: `lib/rys/track.ts`; edycja geometrii (utnij, wydłuż, zaokrąglij, fazuj, odsuń, lustro, rozbij, złącz) na krzywych L/A, łuk styczny do dwóch krzywych (`filletCurves`), faza d × kąt: `lib/rys/edit.ts`; ołówek odręczny z wygładzaniem: `lib/rys/sketch.ts`; symbole rysunku technicznego (ramka tolerancji ISO 1101, baza ISO 5459, chropowatość ISO 21920-1): `lib/rys/symbols.ts` + `components/rys/symbols.tsx`; wymiary robocze („Wstaw jako wymiar”): `components/rys/workdims.tsx`; polilinia może mieć łuki (pole `b`, wypukłość jak bulge w CAD). Obszary nachodzących figur i operacje logiczne (suma, różnica, część wspólna, „poza wspólną”): `lib/rys/regions.ts`; krycie elementu `op` i warstwy `layers[].op` (zapis tylko poniżej 100%). Menu Plik i eksport SVG/PNG/PDF: `components/rys/exportRys.tsx`, `Extras.tsx`; szkice, kopie automatyczne i kalka w IndexedDB (`lib/rys/idb.ts`). `src/lib/edycja.ts`, `/edycja` — tryb edycji i adresy wpisów w panelu.
- `content/technologia/`, `/technologia` — dział Technologia (V3): `dzialy.yaml` + artykuły `<dział>/<slug>.mdx` (README obok), dane strony `src/lib/technologia.ts`, widok artykułu wspólny ze stroną i edytorem `src/components/technologia/TechArticleView.tsx`, edytor `/edytor/technologia/…` (`ArtykulEditor`, szablony `src/lib/edytor/szablony.ts`), rysunki `src/components/technologia/figs-tech.tsx`, style `src/app/technologia.css`. Strona działu: pola `lead`, `wejscia`, `dalej` w `dzialy.yaml`, `miniatura` w artykule. Artykuł `plan: pro` — `can(plan, "proContent", { admin })` (konto redakcji widzi wszystko). Kontrola: `npm run audit:technologia`.
- `src/lib/obszary.ts`, `src/components/obszary/` — obszary nauki (V3.0b): Programowanie CNC, Technologia, Pomiar i jakość (`/pomiar`, działy z `obszar: pomiar` w `content/technologia/dzialy.yaml`). Panel boczny = szyna obszarów + drzewo (`AppSidebar`, `AreaTree`), na telefonie to samo drzewo w arkuszu „Więcej” (`MobileDock`), wybór w `data-obszar` (`lib/ui/prefs.ts`). Pulpit: `ObszaryPicker`; karty działów Technologii: `components/technologia/TechCards.tsx` (bento z `bento()`), podglądy `obszary/previews.tsx` (ruch tylko w widoku, `useLive`), ikony dwubarwne `obszary/icons.tsx`, style `src/app/obszary.css`.
- `src/app/page.tsx` — strona główna po przebudowie 2026-12-16 (trzy działy po równo): wybór działu `Obszary3`, droga detalu, modele `ModeleZywe` (leniwie, jeden naraz), widżety `Policz` (rachunki w `components/pulpit/rachunki.ts`), okno programu `HeroWindow`, `noweArtykuly()` z `lib/technologia.ts`, pas `wydawcy.ts`, `Start` („Od czego zacząć”, na telefonie jedna karta naraz); testy `tests/strona-glowna.test.ts`, `tests/policz.test.ts`. Programy Fanuc na stronie głównej: każdy wymiar z kropką.
- `src/components/pulpit/DrogaDetalu.tsx` + `drogaData.ts` — strona główna, „Jeden detal, od rysunku do pomiaru”: pięć scen SVG jako funkcja czasu, liczby z programu `src/content/homeDemo.ts` (test `tests/droga-detalu.test.ts`). Rachunki tolerancji geometrycznych: `src/lib/gdt.ts`.
- `src/lib/rzuty.ts` + `src/components/rzuty/` — rzutowanie: rzuty (krawędzie widoczne i niewidoczne), układ 1./3. kąta i obraz izometryczny liczone z bryły; „miska i kopuła” w three.js, arkusz, zagadka (`tests/rzuty.test.ts`). `src/components/tolerancje3d/` — wspólny model 3D pola tolerancji (`rodzaj`), kształty błędu w `logika.ts` (rozstęp 1, strefa najmniejsza sprawdzona testem); kierunek i położenie: `Relacja3D.tsx` + `logika-relacje.ts` (kształt ≤ kierunek ≤ położenie), bicie: `Bicie3D.tsx`, profil: `Profil3D.tsx` (dopasowanie strefy minimalnej w `logika-profil.ts`), wspólna scena `scena-wspolna.ts` i `hak-sceny.ts`; kolejne tolerancje dopisuje się tu. Rysunki w `components/technologia/figs-rysunek.tsx`.
- `src/lib/chropowatosc.ts` + `src/components/chropowatosc/` — dział Chropowatość (`/pomiar/chropowatosc`): filtr Gaussa ISO 16610-21, parametry Ra…RSm liczone z profilu (`tests/chropowatosc.test.ts`), próbki po obróbce z igłą w 3D; krzywa materiałowa, Rk/Rpk/Rvk i docieranie (`rdzen`, `rmrUmowa`, `mapa`, `starcie`; `Krzywa`, `Rdzen`, `Umowa`, `Docieranie3D`); rysunki w `components/technologia/figs-chropowatosc.tsx`.
- `src/lib/wior-model.ts` (siatka, spęczenie, kąt ścinania) i `src/lib/wiory.ts` + `src/components/wiory/` — atlas wiórów: kształty jako wstęgi liczone raz dla rysunku SVG i modelu 3D, filtry, ćwiczenie „Rozpoznaj wiór” (`tests/wiory.test.ts`). Blok `<Rozwin tytul="…">` — część zwinięta w artykule.
- `src/lib/sily.ts` + `src/components/sily/` + `components/technologia/interaktywne-sily.tsx` — siły skrawania: modele 3D toczenia i frezowania (`strzalki.ts`, stałe kolory Fc czerwony, Ff zielony, Fp niebieski, F pomarańczowy), siły zęba ze współczynników Gradišek 2004, ugięcie, koło Merchanta (`tests/sily.test.ts`). Niutony tylko przy współczynnikach ze źródła, inaczej proporcje.
- `src/lib/cieplo.ts` (mapa względnego nagrzania, temperatura zęba, rozszerzalność), `src/lib/materialy-cieplne.ts` (właściwości cieplne sześciu materiałów ze źródłami) + `src/components/cieplo/` + `components/technologia/interaktywne-cieplo.tsx`; `src/lib/narost.ts` (cykl narostu, profil, model Zoreva) + `interaktywne-narost.tsx` (`tests/cieplo.test.ts`, `tests/narost.test.ts`). Temperatury na mapie tylko względne, bez °C. Klasa `fig-obok` w `notes` ustawia sterowanie obok rysunku na komputerze.
- `/kalkulator/ugiecie` i `/kalkulator/rozszerzalnosc` — pełne kalkulatory (E1d): rachunki `src/lib/ugiecie.ts` (belka z warunkami brzegowymi na przypadek, `liczba()` z zapisem naukowym) i `src/lib/cieplo.ts` (`polozenie`), wspólne pola `src/app/kalkulator/pola.tsx`, źródła przekazuje strona przez `Zrodla.tsx`; test `tests/ugiecie.test.ts`.
- `src/lib/ciecz.ts` (bilans mieszaniny, dolewka, objawy) + `components/technologia/interaktywne-ciecz.tsx` + `src/components/ciecz/` (model 3D podania cieczy przy toczeniu; bryły wspólne `components/sily/bryly-toczenie.ts`) + `/kalkulator/ciecz`; lekcje `proces/chlodzenie` i `proces/kontrola-cieczy`; test `tests/ciecz.test.ts`.
- `src/lib/zuzycie.ts` (próba z pięcioma pomiarami bez ekstrapolacji, pasmo pod mikroskopem, cofnięcie krawędzi, seria) + `components/technologia/interaktywne-zuzycie.tsx`; lekcja `proces/zuzycie-ostrza`; test `tests/zuzycie.test.ts`. Z szerokości pasma nie wyprowadzamy korekcji.
- `src/lib/trwalosc.ts` (Taylor z dwóch prób, koszt i czas na część, pełne części, rozrzut krawędzi) + `components/technologia/interaktywne-trwalosc.tsx` (`Panele` wspólne z kalkulatorem) + `/kalkulator/trwalosc`; lekcja `proces/trwalosc-ostrza`; test `tests/trwalosc.test.ts`. Poza zakresem prób zawsze podpis „Ekstrapolacja”.
- `src/lib/drgania.ts` (harmoniczne freza, dwie fale, granica stabilności z modelu o jednym stopniu swobody) + `components/technologia/interaktywne-drgania.tsx`; lekcja `proces/drgania`; test `tests/drgania.test.ts`. Mapa jest poglądowa; obszar pod granicą opisujemy tylko jako stabilny względem drgań regeneracyjnych.
- `src/lib/diagnostyka.ts` (osiem objawów, ścieżka pytań, kontrole z odnośnikami do lekcji, ćwiczenia wałka i kieszeni) + `components/technologia/interaktywne-diagnostyka.tsx`; lekcja `proces/diagnostyka`, skrót „Rozpoznaj problem” na karcie działu; test `tests/diagnostyka.test.ts` (każda ścieżka kończy się kontrolą z istniejącą kotwicą). Nowe kontrole tylko streszczają lekcje; twierdzenia trzymamy w lekcjach.
- `src/lib/otwory.ts` (stożek wierzchołka, pełna średnica, nawiercenie i pierwszy styk, faza, przesunięcie wiertła z płytkami) + `components/technologia/interaktywne-otwory.tsx`; wspólny program otworu pod M10 `src/content/otworM10.ts` (karty pokazują program do swojej operacji, sprawdza `tests/otwory.test.ts`).
- `src/lib/gwinty.ts` (głębokość i posuw G84, tor osi freza do gwintów, pierwszy kontakt obwiedni) + `components/technologia/interaktywne-gwinty.tsx`; gwintownik dopisuje T3 do wspólnego programu otworu pod M10; test `tests/gwinty.test.ts`.
- `src/lib/rozwiercanie.ts` (granice H7, naddatek i warstwa przy przesuniętej osi, czas G85/G86, etapy G76, nastawa skali głowicy) + `components/technologia/interaktywne-rozwiercanie.tsx` (też rysunek głowic z zakładkami na telefonie i wybór „co dalej z otworem” po wiertle krętym); test `tests/rozwiercanie.test.ts`. Program G76 wytaczadła zostaje do odczytu, dopóki symulator nie pokazuje osobno orientacji, odsunięcia i powrotu.
- `src/content/tulejaM36.ts` (wspólny program kart noży tokarskich: tuleja z pręta ⌀40, M36 × 1,5, otwór ⌀26; `programDo()`), `src/lib/tuleja.ts` (obroty G96 z limitem, h, kontur i poziomy G71, wiertło w osi, przejścia i prześwit wytaczaka) + `components/technologia/interaktywne-tuleja.tsx` (rysunek tulei, tor noża zewnętrznego z G42, przekrój otworu z Dmin); test `tests/tuleja.test.ts`. E8b dopisał rowek (T03), gwint G76 (T04, przejścia G32 w `programG32()` do porównania) i przecięcie (T03), grafiki przecinania, rowka wybiegowego, synchronizacji G32 i dosuwu.
- `src/lib/mocowanie.ts` (wspólna kostka 100 × 60 × 40 lekcji 08.01–08.03, funkcje elementów zamocowania, zadzior, przebiegi czujnika) + `components/technologia/interaktywne-przedmiot.tsx` (zamocowania, przesunięcie kostki, opór wałka, rzuty 3-2-1, zadzior z przeciąganiem, przejazd czujnikiem, przyleganie); wspólna tarcza czujnika zegarowego `src/components/czujnik/Tarcza.tsx` (08.03, później 08.04 i 08.08); model 3D 3-2-1 na tej samej kostce (`bazowanie3d/logika.ts`, oparcie B1 20 mm od czoła); test `tests/mocowanie-przedmiotu.test.ts`. Pole `grupy` w `dzialy.yaml` daje śródtytuły listy działu (puste grupy chowają się po filtrze). E4b: `components/technologia/interaktywne-tokarka-mocowanie.tsx` (bicie po przełożeniu tulei, podparcie wałka, wysokość ostrza, wysięg i Lz wytaczaka) i model 3D lekcji 08.07 `src/components/mocowanie3d/` (bryły noży z `latheOutline` i `noze.ts`, `wytaczak({ lz })`); test `tests/mocowanie-tokarka.test.ts`. E4c1: wspólny zespół `ZESPOL` (wrzeciono 7:24 → oprawka → frez ⌀10, trzpień ⌀12), `components/technologia/interaktywne-narzedzie-mocowanie.tsx` (złącza z funkcjami, zbieżność, bicie trzpienia i ostrzy, porównanie ugięć); test `tests/mocowanie-narzedzia.test.ts`. E4c2 (08.06): `src/lib/oprawki.ts` (typy oprawek, zakres tulejki z oznaczenia, punkty 2,5 × D i 3 × D, `dobierz()` — najwyżej dwa warianty, pytania przy brakach, bez obrotów i momentów) + `components/technologia/interaktywne-oprawki.tsx` (pięć przekrojów z suwakiem zacisku, na komputerze porównanie dwóch, otwarcie z dwoma chwytami, dobór z obrysem oprawki, punkty pomiaru bicia); test `tests/oprawki.test.ts`.
- Dział Materiały (E5, 09.01–09.04): zakres Vc ma status (`vcStatus`: ok, niepewny, brak) i start tylko od producenta (`vcStart`); kalkulator bierze Vc przez `vcDoKalkulatora()` i przy braku danych zostawia pole puste (`Field pusty`), wejście z panelu `/kalkulator?mat=&op=mill|turn|drill`; test `tests/kalkulator-vc-status.test.ts`. Grafiki: `interaktywne-materialy-katalog.tsx` (09.01–09.02), `interaktywne-materialy-narzedziowe.tsx` (09.03), lekcja 09.04 `src/lib/od-rysunku.ts` + `interaktywne-od-rysunku.tsx`; test `tests/materialy-e5.test.ts`.
- Dział Narzędzia, geometria i frezy (E6, 04.01–04.07): `src/components/technologia/interaktywne-geometria.tsx` (klin w Po, naroże w Pr, model płaszczyzn Pr/Ps/Po/Pf) i `interaktywne-frezy.tsx` (dobór „Co chcesz wykonać?”, wysięg i czoło frezu palcowego, grzbiety `grzbiet()` i `srednicaRobocza()`, rowek teowy `ROWEK_T`, faza `fazowanie()`); modele 3D mają przycisk z polem `program.etykieta` („Dane z przykładu/programu”); test `tests/geometria-e6.test.ts`. Komentarz narzędzia `(FREZ … TEOW… FI20 SZER6)` czyta symulator (`setup.ts`).
- Dział Podstawy (F2a, raport 03): `content/technologia/podstawy/`, grafiki `src/components/technologia/interaktywne-podstawy.tsx` + `figs-podstawy.tsx`; ścieżka „Uczę się od podstaw” na /technologia w `src/lib/sciezka.ts` (każdy krok to istniejący artykuł, test `tests/podstawy.test.ts`). F2b1, lekcja 1.2: dane 17 metod i geometria `src/lib/metody.ts`, schematy ruchu jako funkcje postępu 0…1 `components/technologia/schematy-metod.tsx` (g: geometria, l: napisy, z: strefa pracy), atlas i „Co usuwa materiał?” `interaktywne-atlas.tsx`. Pole `pas` w `dzialy.yaml` daje kartę na całą szerokość nad Narzędziami (`bento()`). F2b2, lekcja 1.3: wspólny korpus i sekwencje `src/lib/zabiegi.ts` (`stan(zabieg, praca)`, `zawez()` po trzech wskazówkach), grafiki `interaktywne-rozpoznaj.tsx`. F2c: krótkie programy lekcji Podstaw `src/content/programy/podstawy.ts` (grupa „Podstawy obróbki” w /programy, `/symulator?program=<slug>`), jeden symulator z listą programów `ProgramyDemo` w `interaktywne-programy.tsx`; schemat trzech ruchów noża liczy `src/lib/toczenie-ruchy.ts` z wymiarami programów (test). Lekcja Frezowanie: geometria `src/lib/frezowanie-ruchy.ts`, grafiki `interaktywne-frezowanie.tsx` (pracujące krawędzie, współbieżne i przeciwbieżne z jednym ostrzem w powiększeniu). Miejsca i średnice gwintów w widoku 3D liczy `src/components/simulator/gwint3d.ts` (frez do gwintów: środek obiegu, promień toru + promień freza; test `tests/gwint3d.test.ts`).
- `docs/karty-kodow.md` — standard opracowania kart i lekcji + tabela statusu audytu. **Czytaj przed pracą nad treścią.**
- `docs/audyt-tresci-2026-10.md` — raport audytu treści.
- `docs/seo-raport-2026-12.md` — brief SEO 1.0 (backlog SEO-01…16, plan 90 dni). Następny duży etap po porządkach w Technologii; zaczynamy od SEO-01 (audyt produkcji, bez zmian w kodzie).
- `docs/seo-pomiar-startowy.md` — PageSpeed strony głównej z 8.12.2026 (100 w każdej kategorii) i rezerwy do SEO-08.
- `docs/seo-01-audyt.md` — SEO-01: audyt odczytowy (266 adresów, produkcja), błędy B1–B5, usprawnienia, propozycje tytułów, projekt pierwszej paczki, backlog.
- `docs/mapa-strony.md` — drzewko wszystkich działów i podstron z danymi do audytu, plik generowany: `npm run mapa` (po każdej paczce z nową stroną).
- `docs/raport-01-09-plan.md` — raport wdrożeniowy 01–09: kolejność paczek A–H, stan i dowody odbioru. **Ma pierwszeństwo przed innymi kolejkami.**
- `docs/podsumowanie-2026-12-16.md` — co zrobione, co zostało, pomysły bez decyzji.

## Polecenia

    npm run dev            # http://localhost:3000
    npm run lint
    npm run build          # musi przechodzić przed pushem
    npm run test           # vitest: parser, walidator, checker
    npm run audit:nauka    # spójność lekcji (odnośniki, testy, rysunki, źródła)
    npm run audit:programy # każdy program z treści przez parser + walidator
    npm run audit:jezyk    # miary języka: zdania > 25 słów, pauzy i ozdobniki na 1000 słów (--karty, --technologia)
    npm run audit:technologia # Technologia: schemat, powiązania, źródła, liczby bez źródła, programy, odnośniki
    npm run mapa           # docs/mapa-strony.md: drzewko stron i liczby
    npm run test:calc      # kalkulatory

## Zasady

1. **Nie wymyślamy treści technicznej.** Każde twierdzenie o sterowaniu musi mieć źródło
   (dokument, wersja, rozdział) albo oznaczenie „zależy od sterowania / do weryfikacji”.
   Unikamy „zawsze”, „wyłącznie”, „na każdym sterowaniu”.
2. **Odnośniki `[[G17]]`, `[[hasło|etykieta]]` muszą się rozwiązywać** — sprawdza to `audit:nauka`.
3. **Przykłady w treści mają przechodzić własny walidator bez ostrzeżeń** (komplet S/M03, tryb posuwu,
   G43 po wymianie narzędzia). Przykład tokarski na karcie „frez + tok” ma `exampleMode: "lathe"`.
4. **Symulator i parser zmieniamy świadomie** — każda zmiana w `src/lib/parser` i
   `src/components/simulator` z testem w `tests/` i przebiegiem `audit:programy`.
5. Sekrety tylko w zmiennych środowiskowych (Vercel, lokalnie `.env.local`). Nic w repo. Konto: `supabase/README.md`;
   bez `NEXT_PUBLIC_SUPABASE_*` strona działa bez konta (postęp w przeglądarce). Klucz `service_role` nigdy w kliencie.
6. Gałęzie: `feat/…` (wcześniej `sprint-N/nazwa`) → draft PR do `main`. Nie commitujemy bezpośrednio na `main`.
7. Po każdej sesji: krótkie podsumowanie `.md` dla użytkownika (zadania, commity, decyzje, env vary).

## Czego nie robić

- ❌ Masowych zamian tekstu w treści bez kontroli kontekstu.
- ❌ Dopisywania „uniwersalnych” nagłówków programu bez określenia maszyny i sterowania.
- ❌ Raportowania „gotowe” bez `lint + build + test + audyty`.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
