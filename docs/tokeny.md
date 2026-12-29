# Tokeny stylu GCat

Wygenerowane z `src/design/tokens.ts` (`npm run tokeny`) — nie edytuj ręcznie.

**Stan:** etap 1 (sprint 7b). Tokeny opisują obecne wartości 1:1. `globals.css` jest bez zmian, a `src/design/tokens.css` nie jest jeszcze nigdzie importowany. Test `tests/tokens.test.ts` pilnuje zgodności: `tokens.css` = `tokens.ts` = obecne `globals.css`, a dla rysunków także `fig.tsx` i `layout.tsx`.

**Figma:**
- `docs/tokeny.json` to eksport w formacie W3C Design Tokens; wczytuje go np. wtyczka Tokens Studio.
- Kolory z kolumny „Wartość” to style jasne, z kolumny „Ciemny” — ciemne.
- Grubości linii rysunków są w jednostkach `viewBox` (szerokość 360). W Figmie przy ramce 360 px to te same piksele.

## Kolory

### Tło

| Token | Wartość (jasny) | Ciemny | Gdzie używany |
|---|---|---|---|
| `--bg` | ![#FAFAF9](tokeny/FAFAF9.svg) `#FAFAF9` | ![#000000](tokeny/000000.svg) `#000000` | tło strony (html), pola formularzy w symulatorze |

### Powierzchnie

| Token | Wartość (jasny) | Ciemny | Gdzie używany |
|---|---|---|---|
| `--surface` | ![#FFFFFF](tokeny/FFFFFF.svg) `#FFFFFF` | ![#0A0A0B](tokeny/0A0A0B.svg) `#0A0A0B` | paski, panele boczne |
| `--surface-2` | ![#F5F5F4](tokeny/F5F5F4.svg) `#F5F5F4` | ![#18181B](tokeny/18181B.svg) `#18181B` | tło drugiego poziomu: chipy, pola, kroki rysunków (.step) |
| `--surface-3` | ![#ECEAE7](tokeny/ECEAE7.svg) `#ECEAE7` | ![#222226](tokeny/222226.svg) `#222226` | trzeci poziom: uchwyty i wrzeciono w rysunkach (.clamp, .spindle) |
| `--card` | ![#FFFFFF](tokeny/FFFFFF.svg) `#FFFFFF` | ![#111113](tokeny/111113.svg) `#111113` | karty, ramka rysunku (.fig), kod inline |
| `--panel` | ![#141518](tokeny/141518.svg) `#141518` | ![#0A0A0B](tokeny/0A0A0B.svg) `#0A0A0B` | „ciemna wyspa”: tło rysunków SVG, kanw, bloków kodu; halo napisów w rysunkach |
| `--panel-ink` | ![#F5F5F4](tokeny/F5F5F4.svg) `#F5F5F4` | ![#F5F5F4](tokeny/F5F5F4.svg) `#F5F5F4` | tekst na panelu |
| `--paper` | ![#F4EFE4](tokeny/F4EFE4.svg) `#F4EFE4` | ![#0A0A0B](tokeny/0A0A0B.svg) `#0A0A0B` | tło rysunków i podglądów symulatora: w jasnym motywie papier techniczny (UI-9), w ciemnym jak --panel |
| `--paper-grid` | ![#E3D9C4](tokeny/E3D9C4.svg) `#E3D9C4` | ![#1D1E23](tokeny/1D1E23.svg) `#1D1E23` | siatka na papierze rysunków i podglądów |
| `--paper-ink` | ![#1C1917](tokeny/1C1917.svg) `#1C1917` | ![#F5F5F4](tokeny/F5F5F4.svg) `#F5F5F4` | linie i tekst na papierze (krawędź detalu, punkt W) |

### Tekst

| Token | Wartość (jasny) | Ciemny | Gdzie używany |
|---|---|---|---|
| `--ink` | ![#1C1917](tokeny/1C1917.svg) `#1C1917` | ![#F5F5F4](tokeny/F5F5F4.svg) `#F5F5F4` | tekst główny; kontur detalu w rysunkach (.p-con) |
| `--ink-2` | ![#44403C](tokeny/44403C.svg) `#44403C` | ![#C8C9CC](tokeny/C8C9CC.svg) `#C8C9CC` | tekst drugorzędny, nawigacja; linie wymiarowe (.p-dim, .p-ext), napisy w rysunkach |
| `--muted` | ![#6B645E](tokeny/6B645E.svg) `#6B645E` | ![#9A9CA3](tokeny/9A9CA3.svg) `#9A9CA3` | podpisy, legenda; osie i linie pomocnicze rysunków (.ax, .p-cons) |
| `--brand-ink` | ![#1C1917](tokeny/1C1917.svg) `#1C1917` | ![#F5F5F4](tokeny/F5F5F4.svg) `#F5F5F4` | kolor znaku marki (logo, wordmark) |

### Akcent

| Token | Wartość (jasny) | Ciemny | Gdzie używany |
|---|---|---|---|
| `--brand-accent` | ![#F97316](tokeny/F97316.svg) `#F97316` | — (jak jasny) | pomarańcz marki |
| `--accent` | ![#F97316](tokeny/F97316.svg) `#F97316` | ![#F97316](tokeny/F97316.svg) `#F97316` | przyciski główne, aktywna zakładka, kod inline, parametr w rysunkach (.p-acc) |
| `--accent-hover` | ![#EA580C](tokeny/EA580C.svg) `#EA580C` | ![#FB923C](tokeny/FB923C.svg) `#FB923C` | akcent po najechaniu |
| `--accent-soft` | ![#FFF7ED](tokeny/FFF7ED.svg) `#FFF7ED` | ![#2B1C12](tokeny/2B1C12.svg) `#2B1C12` | tło etykiet akcentu (.fig-code, nazwa pliku) |
| `--accent-ink` | ![#C2410C](tokeny/C2410C.svg) `#C2410C` | ![#FB923C](tokeny/FB923C.svg) `#FB923C` | tekst w kolorze akcentu na jasnym tle (kontrast ≥ 4,5:1); na ciemnych panelach #FB923C |
| `--on-accent` | ![#111214](tokeny/111214.svg) `#111214` | ![#111214](tokeny/111214.svg) `#111214` | tekst i ikony na tle akcentu (przyciski główne) — kontrast 6,7:1 |
| `--red-ink` | ![#B91C1C](tokeny/B91C1C.svg) `#B91C1C` | ![#F87171](tokeny/F87171.svg) `#F87171` | czerwony jako kolor tekstu (błąd, kolizja) |
| `--green-ink` | ![#15803D](tokeny/15803D.svg) `#15803D` | ![#22C55E](tokeny/22C55E.svg) `#22C55E` | zielony jako kolor tekstu (G01, poprawnie) |
| `--amber-ink` | ![#B45309](tokeny/B45309.svg) `#B45309` | ![#F59E0B](tokeny/F59E0B.svg) `#F59E0B` | bursztyn jako kolor tekstu (G00) |
| `--blue-ink` | ![#0369A1](tokeny/0369A1.svg) `#0369A1` | ![#38BDF8](tokeny/38BDF8.svg) `#38BDF8` | niebieski jako kolor tekstu (G02/G03) |

### Stany

| Token | Wartość (jasny) | Ciemny | Gdzie używany |
|---|---|---|---|
| `--green` | ![#22C55E](tokeny/22C55E.svg) `#22C55E` | — (jak jasny) | sukces, zaliczone; G01 w rysunkach |
| `--amber` | ![#F59E0B](tokeny/F59E0B.svg) `#F59E0B` | — (jak jasny) | ostrzeżenie; G00 w rysunkach |
| `--red` | ![#EF4444](tokeny/EF4444.svg) `#EF4444` | — (jak jasny) | błąd, kolizja (.p-bad) |
| `--blue` | ![#38BDF8](tokeny/38BDF8.svg) `#38BDF8` | — (jak jasny) | informacja; G02/G03 w rysunkach |
| `--warn-bg` | ![#FFF7ED](tokeny/FFF7ED.svg) `#FFF7ED` | ![#2A1A10](tokeny/2A1A10.svg) `#2A1A10` | tło ostrzeżeń |

### Linie pomocnicze

| Token | Wartość (jasny) | Ciemny | Gdzie używany |
|---|---|---|---|
| `--line` | ![#E7E5E4](tokeny/E7E5E4.svg) `#E7E5E4` | ![#1F1F22](tokeny/1F1F22.svg) `#1F1F22` | obramowania, separatory; drobna siatka rysunków (.gr-min) |
| `--line-strong` | ![#D6D3D1](tokeny/D6D3D1.svg) `#D6D3D1` | ![#2E2E33](tokeny/2E2E33.svg) `#2E2E33` | mocniejsze obramowania; główna siatka i kreskowanie rysunków (.gr-maj, .hatch-line) |

### Tor narzędzia (G00 / G01 / G02)

| Token | Wartość | Gdzie używany |
|---|---|---|
| `--path-g00` | ![#F59E0B](tokeny/F59E0B.svg) `#F59E0B` | G00 — ruch szybki, linia przerywana (rysunki, legenda; w symulatorze osobno — patrz docs/tokeny.md) · = `--amber` |
| `--path-g01` | ![#22C55E](tokeny/22C55E.svg) `#22C55E` | G01 — ruch roboczy, linia ciągła · = `--green` |
| `--path-g02` | ![#38BDF8](tokeny/38BDF8.svg) `#38BDF8` | G02/G03 — łuk · = `--blue` |

### Składnia G-kodu (edytor)

| Token | Wartość (jasny) | Ciemny | Gdzie używany |
|---|---|---|---|
| `--cm-comment` | ![#6B645E](tokeny/6B645E.svg) `#6B645E` | ![#8B98AB](tokeny/8B98AB.svg) `#8B98AB` | komentarz ( … ) |
| `--cm-g` | ![#B45309](tokeny/B45309.svg) `#B45309` | ![#FBBF24](tokeny/FBBF24.svg) `#FBBF24` | słowa G |
| `--cm-m` | ![#7C3AED](tokeny/7C3AED.svg) `#7C3AED` | ![#C4B5FD](tokeny/C4B5FD.svg) `#C4B5FD` | słowa M |
| `--cm-n` | ![#6B645E](tokeny/6B645E.svg) `#6B645E` | ![#8B98AB](tokeny/8B98AB.svg) `#8B98AB` | numery bloków N |
| `--cm-g00` | ![#B45309](tokeny/B45309.svg) `#B45309` | ![#F59E0B](tokeny/F59E0B.svg) `#F59E0B` | G00 w edytorze |
| `--cm-g01` | ![#15803D](tokeny/15803D.svg) `#15803D` | ![#4ADE80](tokeny/4ADE80.svg) `#4ADE80` | G01 w edytorze |
| `--cm-g02` | ![#0369A1](tokeny/0369A1.svg) `#0369A1` | ![#38BDF8](tokeny/38BDF8.svg) `#38BDF8` | G02/G03 w edytorze |
| `--cm-axis` | ![#1C1917](tokeny/1C1917.svg) `#1C1917` | ![#E2E8F0](tokeny/E2E8F0.svg) `#E2E8F0` | adresy osi X Y Z |
| `--cm-ijk` | ![#0E7490](tokeny/0E7490.svg) `#0E7490` | ![#67E8F9](tokeny/67E8F9.svg) `#67E8F9` | I J K R |
| `--cm-fs` | ![#15803D](tokeny/15803D.svg) `#15803D` | ![#86EFAC](tokeny/86EFAC.svg) `#86EFAC` | F i S |
| `--cm-t` | ![#BE185D](tokeny/BE185D.svg) `#BE185D` | ![#F9A8D4](tokeny/F9A8D4.svg) `#F9A8D4` | T, H, D |

## Fonty

### Kroje

| Token | Wartość | Gdzie używany |
|---|---|---|
| `--font-sans` | `var(--font-znaki), var(--font-greka), var(--font-tekst), system-ui, -apple-system, "Segoe UI", sans-serif` | interfejs i tekst (Atkinson Hyperlegible Next); w SVG Inter · `@theme inline { --font-sans }` |
| `--font-display` | `var(--font-znaki), var(--font-greka), var(--font-sora), Sora, system-ui, sans-serif` | nagłówki h1–h3, tytuły rysunków (Sora) · `@theme inline { --font-display }` |
| `--font-mono` | `var(--font-znaki), var(--font-jetbrains), "JetBrains Mono", ui-monospace, Menlo, Consolas, monospace` | G-kod, kod inline, liczby w rysunkach (JetBrains Mono) · `@theme inline { --font-mono }` |

### Zakres wag czcionek (next/font/local, pliki zmienne)

| Token | Wartość | Gdzie używany |
|---|---|---|
| `--font-weights-sans` | `400 700` | Atkinson Hyperlegible Next · `src/app/layout.tsx` |
| `--font-weights-display` | `600 800` | Sora · `src/app/layout.tsx` |
| `--font-weights-mono` | `400 700` | JetBrains Mono · `src/app/layout.tsx` |

### Skala tekstu (UI-4): 11 · 12 · 13 · 14 · 16 · 18 · 22 · 28–36 px; Sora tylko w nagłówkach, mono najwyżej 14 px (poza liczbami odczytu)

| Token | Wartość | Gdzie używany |
|---|---|---|
| `--fs-display` | `clamp(2.125rem, 1.45rem + 2.1vw, 3.35rem)` | tylko hasło na stronie głównej (34 → 54 px, Sora 700) |
| `--fs-h1` | `clamp(1.75rem, 1.2rem + 1.8vw, 2.25rem)` | H1 strony (28 px telefon → 36 px komputer, Sora 700) |
| `--fs-h2` | `1.375rem` | H2 sekcji strony, artykułu i lekcji (22 px, Sora 700) |
| `--fs-h3` | `1.125rem` | H3 i wyróżnione zdania: cel lekcji, pytanie testu (18 px) |
| `--fs-lesson` | `1rem` | treść lekcji — równa --fs-text (UI-4: jeden rozmiar treści) |
| `--fs-text` | `1rem` | akapit, lista, tytuł karty (16 px) |
| `--fs-aux` | `.875rem` | interfejs, podpisy, tabele, źródła (14 px) |
| `--fs-small` | `.8125rem` | drobny tekst, metadane (13 px) |
| `--fs-code` | `.8125rem` | bloki kodu i notki z kodem w rysunkach (13 px mono) |
| `--fs-label` | `.75rem` | etykiety — mono 600, wersaliki, odstęp .06em (12 px) |
| `--fs-micro` | `.6875rem` | gęste panele narzędzi: rysownik, przyciski symulatora (11 px) — nie w treści |
| `--fs-num` | `1.75rem` | duże liczby odczytu: DRO, wynik kalkulatora, wynik testu (28 px mono) |
| `--lh-text` | `1.65` | interlinia tekstu |
| `--lh-aux` | `1.5` | interlinia tekstu pomocniczego |
| `--lh-code` | `1.55` | interlinia kodu |

### Tekst w rysunkach (jednostki viewBox 360)

| Token | Wartość | Gdzie używany |
|---|---|---|
| `--fig-text` | `11px` | napisy w rysunkach · `.fig svg text { font-size }` |
| `--fig-text-mono` | `11px` | liczby i kod w rysunkach (.t-mono) · `.fig svg .t-mono { font-size }` |
| `--fig-text-big` | `14px` | .t-big · `.fig svg .t-big { font-size }` |
| `--fig-text-sm` | `11px` | .t-sm · `.fig svg .t-sm { font-size }` |
| `--fig-text-axis` | `11.5px` | opisy osi (.t-ax) · `.fig svg .t-ax { font-size }` |
| `--fig-text-tick` | `11px` | podziałka (.t-tick) · `.fig svg .t-tick { font-size }` |
| `--fig-text-halo` | `3.2px` | obwódka napisu w kolorze panelu (czytelność na liniach) · `.fig svg text { stroke-width }` |
| `--fig-text-halo-tick` | `2.4px` | obwódka napisów podziałki · `.fig svg .t-tick { stroke-width }` |

## Grubości i kreskowanie linii

### Grubości linii w rysunkach (jednostki viewBox)

| Token | Wartość | Gdzie używany |
|---|---|---|
| `--stroke-grid-minor` | `.5` | siatka drobna (.gr-min) · `.fig .gr-min { stroke-width }` |
| `--stroke-grid-major` | `.7` | siatka główna (.gr-maj) · `.fig .gr-maj { stroke-width }` |
| `--stroke-axis` | `1.2` | osie układu (.ax) · `.fig .ax { stroke-width }` |
| `--stroke-axis-center` | `1` | oś symetrii / obrotu (.axis-c) · `.fig .axis-c { stroke-width }` |
| `--stroke-g00` | `1.8` | G00 (.p-rap) · `.fig .p-rap { stroke-width }` |
| `--stroke-g01` | `2` | G01 (.p-cut) · `.fig .p-cut { stroke-width }` |
| `--stroke-g02` | `2` | G02/G03 (.p-arc) · `.fig .p-arc { stroke-width }` |
| `--stroke-contour` | `1.6` | kontur detalu (.p-con) · `.fig .p-con { stroke-width }` |
| `--stroke-accent` | `1.6` | parametr cyklu (.p-acc) · `.fig .p-acc { stroke-width }` |
| `--stroke-bad` | `1.6` | błąd / kolizja (.p-bad) · `.fig .p-bad { stroke-width }` |
| `--stroke-dim` | `.9` | linia wymiarowa (.p-dim) · `.fig .p-dim { stroke-width }` |
| `--stroke-ext` | `.6` | linia pomocnicza wymiaru (.p-ext) · `.fig .p-ext { stroke-width }` |
| `--stroke-cons` | `.9` | linia konstrukcyjna (.p-cons) · `.fig .p-cons { stroke-width }` |
| `--stroke-thick` | `2.8` | pogrubienie (.thick) · `.fig .thick { stroke-width }` |
| `--stroke-hatch` | `1.2` | kreskowanie materiału (.hatch-line) · `.fig .hatch-line { stroke-width }` |
| `--stroke-point` | `1.5` | obwódka punktu (.pt) · `.fig .pt { stroke-width }` |
| `--stroke-tool` | `1` | narzędzie (.tool) · `.fig .tool { stroke-width }` |
| `--stroke-hole` | `1.2` | otwór w przekroju (.hole) · `.fig .hole { stroke-width }` |
| `--stroke-hole-top` | `1.6` | otwór z góry (.hole-top) · `.fig .hole-top { stroke-width }` |
| `--stroke-legend` | `2.5px` | kreska w legendzie rysunku · `.fig-legend .lg { border-top }` |

### Kreskowanie (stroke-dasharray)

| Token | Wartość | Gdzie używany |
|---|---|---|
| `--dash-g00` | `6 4` | G00 · `.fig .p-rap { stroke-dasharray }` |
| `--dash-bad` | `5 4` | błąd · `.fig .p-bad { stroke-dasharray }` |
| `--dash-cons` | `3 3` | linia konstrukcyjna · `.fig .p-cons { stroke-dasharray }` |
| `--dash-axis-center` | `10 3 2 3` | oś symetrii (kreska-kropka) · `.fig .axis-c { stroke-dasharray }` |
| `--dash-default` | `7 4` | klasa .dashed · `.fig .dashed { stroke-dasharray }` |
| `--dash-tool` | `3 2` | obrys narzędzia · `.fig .tool { stroke-dasharray }` |
| `--dash-stock` | `4 3` | obrys półfabrykatu (.stock-out) · `.fig .stock-out { stroke-dasharray }` |

## Strzałki i wymiary w rysunkach

### Rysunek: kadr i ramka

| Token | Wartość | Gdzie używany |
|---|---|---|
| `--fig-width` | `360` | szerokość viewBox (format pod telefon) · `src/components/fig.tsx` |
| `--fig-height` | `250` | domyślna wysokość viewBox · `src/components/fig.tsx` |
| `--fig-radius` | `var(--radius-lg)` | zaokrąglenie ramki .fig (= karta, 14 px) · `.fig { border-radius }` |
| `--fig-svg-radius` | `10px` | zaokrąglenie panelu SVG · `.fig svg { border-radius }` |
| `--fig-padding` | `.75rem` | wewnętrzny odstęp ramki · `.fig { padding }` |

### Strzałki i wymiary

| Token | Wartość | Gdzie używany |
|---|---|---|
| `--fig-arrow-box` | `10` | rozmiar markera strzałki (markerWidth / markerHeight) · `src/components/fig.tsx` |
| `--fig-arrow-ref-x` | `8` | punkt zaczepienia strzałki (refX) · `src/components/fig.tsx` |
| `--fig-arrow-path` | `M0 1.2 L9 5 L0 8.8 z` | grot: długość 9, szerokość 7.6 · `src/components/fig.tsx` |
| `--fig-point-r` | `3.6` | promień punktu (Pt) · `src/components/fig.tsx` |
| `--fig-step-r` | `7.5` | promień kółka z numerem kroku (Step) · `src/components/fig.tsx` |
| `--fig-dim-label-gap` | `9` | odsunięcie opisu od linii wymiarowej (Dim) · `src/components/fig.tsx` |
| `--fig-dim-ext-over` | `3` | wysunięcie linii pomocniczej poza wymiarową · `src/components/fig.tsx` |
| `--fig-legend-line` | `16px` | długość kreski w legendzie · `.fig-legend .lg { width }` |

## Promienie, cienie, odstępy

### Promienie zaokrągleń

| Token | Wartość | Gdzie używany |
|---|---|---|
| `--radius-sm` | `8px` | małe przyciski, pola |
| `--radius` | `10px` | karty, panele |
| `--radius-lg` | `14px` | duże karty, banery |
| `--radius-pill` | `999px` | chipy, pigułki (używany wprost w regułach) · wartość z reguł `border-radius` |

### Cienie

| Token | Wartość (jasny) | Ciemny | Gdzie używany |
|---|---|---|---|
| `--shadow-sm` | `0 1px 2px rgba(28, 25, 23, .06)` | `0 1px 2px rgba(0, 0, 0, .5)` | lekkie uniesienie |
| `--shadow` | `0 6px 20px rgba(28, 25, 23, .08)` | `0 10px 30px rgba(0, 0, 0, .55)` | karty pływające, menu |

### Odstępy (najczęstsze wartości gap/padding w globals.css)

| Token | Wartość | Gdzie używany |
|---|---|---|
| `--space-1` | `.25rem` | gap ikon, drobne odstępy · wartość z reguł `gap` |
| `--space-2` | `.3rem` | gap chipów · wartość z reguł `gap` |
| `--space-3` | `.4rem` | gap list · wartość z reguł `gap` |
| `--space-4` | `.5rem` | gap domyślny (najczęstszy) · wartość z reguł `gap` |
| `--space-5` | `.6rem` | padding pól i przycisków · wartość z reguł `padding` |
| `--space-6` | `.8rem` | padding kart · wartość z reguł `padding` |
| `--space-7` | `1rem` | padding sekcji, gap układu · wartość z reguł `padding` |

## Do ujednolicenia później — tylko za zgodą

Symulator jest **nietykalny**. Poniższe wartości są wpisane w jego kod obok tokenów. Nie są deduplikowane w tym kroku; ujednolicenie (import z `tokens.ts`) wymaga osobnej zgody.

| Co | Wartość | Plik | Odpowiada tokenowi |
|---|---|---|---|
| tor G00 na kanwie 2D (SIM_DARK.rapid) | ![#F59E0B](tokeny/F59E0B.svg) `#F59E0B` | `src/components/simulator/simPalette.ts` | --path-g00 |
| tor G01 na kanwie 2D (SIM_DARK.linear) | ![#22C55E](tokeny/22C55E.svg) `#22C55E` | `src/components/simulator/simPalette.ts` | --path-g01 |
| tor G02/G03 na kanwie 2D (SIM_DARK.arc) | ![#38BDF8](tokeny/38BDF8.svg) `#38BDF8` | `src/components/simulator/simPalette.ts` | --path-g02 |
| postój G04 na kanwie 2D (SIM_DARK.dwell) | ![#F97316](tokeny/F97316.svg) `#F97316` | `src/components/simulator/simPalette.ts` | --accent |
| tor G00 w 3D | ![#F59E0B](tokeny/F59E0B.svg) `#F59E0B` | `src/components/simulator/Sim3D.tsx` | --path-g00 |
| tor G01 w 3D | ![#22C55E](tokeny/22C55E.svg) `#22C55E` | `src/components/simulator/Sim3D.tsx` | --path-g01 |
| tor G02/G03 w 3D | ![#38BDF8](tokeny/38BDF8.svg) `#38BDF8` | `src/components/simulator/Sim3D.tsx` | --path-g02 |
| wymiary (pomiar 2D i 3D) | ![#FACC15](tokeny/FACC15.svg) `#FACC15` | `src/components/simulator/measure2d.ts, Sim3D.tsx` | — (brak tokenu) |
| materiał półfabrykatu w 3D (stal; pozostałe materiały obok) | ![#9AA1AA](tokeny/9AA1AA.svg) `#9AA1AA` | `src/components/simulator/wyglad3d.ts` | — (brak tokenu) |
| tło sceny 3D | ![#12161C](tokeny/12161C.svg) `#12161C` | `src/components/simulator/Sim3D.tsx` | — (brak tokenu) |
