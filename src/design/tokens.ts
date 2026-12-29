/*
  Tokeny stylu GCat — jedno źródło wartości dla UI, rysunków technicznych i (w przyszłości) Figmy.

  Etap 1 (sprint 7b): plik tylko OPISUJE stan obecny. Nic go jeszcze nie importuje, a globals.css
  zostaje bez zmian. Test `tests/tokens.test.ts` pilnuje, że:
    tokens.css  ==  tokens.ts  ==  obecne wartości w src/app/globals.css (i fig.tsx, layout.tsx).
  Przepięcie globals.css na tokens.css to osobny krok, za zgodą.

  Nazwy zmiennych motywu są takie same jak w globals.css (--bg, --ink, --accent…).
  Nowe nazwy (--path-*, --stroke-*, --dash-*, --fig-*, --space-*) opisują wartości, które dziś
  są wpisane wprost w reguły CSS lub w kod rysunków — `src` mówi, skąd test je czyta.
*/

/** Skąd test bierze obecną wartość: zmienna motywu w globals.css, właściwość reguły CSS albo fragment pliku. */
export type Src =
  | { kind: "var" }                                          // ta sama nazwa w :root / [data-theme="dark"] w globals.css
  | { kind: "same"; as: string }                             // ta sama wartość co inna zmienna globals.css
  | { kind: "rule"; sel: string; prop: string }              // właściwość reguły w globals.css
  | { kind: "file"; file: string; re: string }               // wyrażenie z grupą 1 = wartość
  | { kind: "usage"; prop: string; min: number };            // wartość używana w globals.css co najmniej `min` razy

export interface Token {
  /** nazwa zmiennej CSS (tokens.css) */
  name: string;
  /** wartość w motywie jasnym (i jedyna, gdy brak `dark`) */
  value: string;
  /** wartość w motywie ciemnym; brak = dziedziczy jasną */
  dark?: string;
  /** gdzie używany (do docs/tokeny.md) */
  use: string;
  src: Src;
}

export interface Group { id: string; title: string; tokens: Token[] }

const V: Src = { kind: "var" };
const rule = (sel: string, prop: string): Src => ({ kind: "rule", sel, prop });

/* ---------------- kolory ---------------- */

export const colors: Group[] = [
  { id: "tlo", title: "Tło", tokens: [
    { name: "--bg", value: "#FAFAF9", dark: "#000000", use: "tło strony (html), pola formularzy w symulatorze", src: V },
  ] },
  { id: "powierzchnie", title: "Powierzchnie", tokens: [
    { name: "--surface", value: "#FFFFFF", dark: "#0A0A0B", use: "paski, panele boczne", src: V },
    { name: "--surface-2", value: "#F5F5F4", dark: "#18181B", use: "tło drugiego poziomu: chipy, pola, kroki rysunków (.step)", src: V },
    { name: "--surface-3", value: "#ECEAE7", dark: "#222226", use: "trzeci poziom: uchwyty i wrzeciono w rysunkach (.clamp, .spindle)", src: V },
    { name: "--card", value: "#FFFFFF", dark: "#111113", use: "karty, ramka rysunku (.fig), kod inline", src: V },
    { name: "--panel", value: "#141518", dark: "#0A0A0B", use: "„ciemna wyspa”: tło rysunków SVG, kanw, bloków kodu; halo napisów w rysunkach", src: V },
    { name: "--panel-ink", value: "#F5F5F4", dark: "#F5F5F4", use: "tekst na panelu", src: V },
    { name: "--paper", value: "#F4EFE4", dark: "#0A0A0B", use: "tło rysunków i podglądów symulatora: w jasnym motywie papier techniczny (UI-9), w ciemnym jak --panel", src: V },
    { name: "--paper-grid", value: "#E3D9C4", dark: "#1D1E23", use: "siatka na papierze rysunków i podglądów", src: V },
    { name: "--paper-ink", value: "#1C1917", dark: "#F5F5F4", use: "linie i tekst na papierze (krawędź detalu, punkt W)", src: V },
  ] },
  { id: "tekst", title: "Tekst", tokens: [
    { name: "--ink", value: "#1C1917", dark: "#F5F5F4", use: "tekst główny; kontur detalu w rysunkach (.p-con)", src: V },
    { name: "--ink-2", value: "#44403C", dark: "#C8C9CC", use: "tekst drugorzędny, nawigacja; linie wymiarowe (.p-dim, .p-ext), napisy w rysunkach", src: V },
    { name: "--muted", value: "#6B645E", dark: "#9A9CA3", use: "podpisy, legenda; osie i linie pomocnicze rysunków (.ax, .p-cons)", src: V },
    { name: "--brand-ink", value: "#1C1917", dark: "#F5F5F4", use: "kolor znaku marki (logo, wordmark)", src: V },
  ] },
  { id: "akcent", title: "Akcent", tokens: [
    { name: "--brand-accent", value: "#F97316", use: "pomarańcz marki", src: V },
    { name: "--accent", value: "#F97316", dark: "#F97316", use: "przyciski główne, aktywna zakładka, kod inline, parametr w rysunkach (.p-acc)", src: V },
    { name: "--accent-hover", value: "#EA580C", dark: "#FB923C", use: "akcent po najechaniu", src: V },
    { name: "--accent-soft", value: "#FFF7ED", dark: "#2B1C12", use: "tło etykiet akcentu (.fig-code, nazwa pliku)", src: V },
    { name: "--accent-ink", value: "#C2410C", dark: "#FB923C", use: "tekst w kolorze akcentu na jasnym tle (kontrast ≥ 4,5:1); na ciemnych panelach #FB923C", src: V },
    { name: "--on-accent", value: "#111214", dark: "#111214", use: "tekst i ikony na tle akcentu (przyciski główne) — kontrast 6,7:1", src: V },
    { name: "--red-ink", value: "#B91C1C", dark: "#F87171", use: "czerwony jako kolor tekstu (błąd, kolizja)", src: V },
    { name: "--green-ink", value: "#15803D", dark: "#22C55E", use: "zielony jako kolor tekstu (G01, poprawnie)", src: V },
    { name: "--amber-ink", value: "#B45309", dark: "#F59E0B", use: "bursztyn jako kolor tekstu (G00)", src: V },
    { name: "--blue-ink", value: "#0369A1", dark: "#38BDF8", use: "niebieski jako kolor tekstu (G02/G03)", src: V },
  ] },
  { id: "stany", title: "Stany", tokens: [
    { name: "--green", value: "#22C55E", use: "sukces, zaliczone; G01 w rysunkach", src: V },
    { name: "--amber", value: "#F59E0B", use: "ostrzeżenie; G00 w rysunkach", src: V },
    { name: "--red", value: "#EF4444", use: "błąd, kolizja (.p-bad)", src: V },
    { name: "--blue", value: "#38BDF8", use: "informacja; G02/G03 w rysunkach", src: V },
    { name: "--warn-bg", value: "#FFF7ED", dark: "#2A1A10", use: "tło ostrzeżeń", src: V },
  ] },
  { id: "linie", title: "Linie pomocnicze", tokens: [
    { name: "--line", value: "#E7E5E4", dark: "#1F1F22", use: "obramowania, separatory; drobna siatka rysunków (.gr-min)", src: V },
    { name: "--line-strong", value: "#D6D3D1", dark: "#2E2E33", use: "mocniejsze obramowania; główna siatka i kreskowanie rysunków (.gr-maj, .hatch-line)", src: V },
  ] },
  { id: "tor", title: "Tor narzędzia (G00 / G01 / G02)", tokens: [
    { name: "--path-g00", value: "#F59E0B", use: "G00 — ruch szybki, linia przerywana (rysunki, legenda; w symulatorze osobno — patrz docs/tokeny.md)", src: { kind: "same", as: "--amber" } },
    { name: "--path-g01", value: "#22C55E", use: "G01 — ruch roboczy, linia ciągła", src: { kind: "same", as: "--green" } },
    { name: "--path-g02", value: "#38BDF8", use: "G02/G03 — łuk", src: { kind: "same", as: "--blue" } },
  ] },
  { id: "skladnia", title: "Składnia G-kodu (edytor)", tokens: [
    { name: "--cm-comment", value: "#6B645E", dark: "#8B98AB", use: "komentarz ( … )", src: V },
    { name: "--cm-g", value: "#B45309", dark: "#FBBF24", use: "słowa G", src: V },
    { name: "--cm-m", value: "#7C3AED", dark: "#C4B5FD", use: "słowa M", src: V },
    { name: "--cm-n", value: "#6B645E", dark: "#8B98AB", use: "numery bloków N", src: V },
    { name: "--cm-g00", value: "#B45309", dark: "#F59E0B", use: "G00 w edytorze", src: V },
    { name: "--cm-g01", value: "#15803D", dark: "#4ADE80", use: "G01 w edytorze", src: V },
    { name: "--cm-g02", value: "#0369A1", dark: "#38BDF8", use: "G02/G03 w edytorze", src: V },
    { name: "--cm-axis", value: "#1C1917", dark: "#E2E8F0", use: "adresy osi X Y Z", src: V },
    { name: "--cm-ijk", value: "#0E7490", dark: "#67E8F9", use: "I J K R", src: V },
    { name: "--cm-fs", value: "#15803D", dark: "#86EFAC", use: "F i S", src: V },
    { name: "--cm-t", value: "#BE185D", dark: "#F9A8D4", use: "T, H, D", src: V },
  ] },
];

/* ---------------- fonty ---------------- */

export const fonts: Group[] = [
  { id: "kroje", title: "Kroje", tokens: [
    { name: "--font-sans", value: 'var(--font-znaki), var(--font-greka), var(--font-tekst), system-ui, -apple-system, "Segoe UI", sans-serif', use: "interfejs i tekst (Atkinson Hyperlegible Next); w SVG Inter", src: rule("@theme inline", "--font-sans") },
    { name: "--font-display", value: "var(--font-znaki), var(--font-greka), var(--font-sora), Sora, system-ui, sans-serif", use: "nagłówki h1–h3, tytuły rysunków (Sora)", src: rule("@theme inline", "--font-display") },
    { name: "--font-mono", value: 'var(--font-znaki), var(--font-jetbrains), "JetBrains Mono", ui-monospace, Menlo, Consolas, monospace', use: "G-kod, kod inline, liczby w rysunkach (JetBrains Mono)", src: rule("@theme inline", "--font-mono") },
  ] },
  { id: "wagi", title: "Zakres wag czcionek (next/font/local, pliki zmienne)", tokens: [
    { name: "--font-weights-sans", value: "400 700", use: "Atkinson Hyperlegible Next", src: { kind: "file", file: "src/app/layout.tsx", re: String.raw`tekst = localFont\(\{[^}]*weight: "([^"]*)"` } },
    { name: "--font-weights-display", value: "600 800", use: "Sora", src: { kind: "file", file: "src/app/layout.tsx", re: String.raw`sora = localFont\(\{[^}]*weight: "([^"]*)"` } },
    { name: "--font-weights-mono", value: "400 700", use: "JetBrains Mono", src: { kind: "file", file: "src/app/layout.tsx", re: String.raw`mono = localFont\(\{[^}]*weight: "([^"]*)"` } },
  ] },
  { id: "skala-tekstu", title: "Skala tekstu (UI-4): 11 · 12 · 13 · 14 · 16 · 18 · 22 · 28–36 px; Sora tylko w nagłówkach, mono najwyżej 14 px (poza liczbami odczytu)", tokens: [
    { name: "--fs-display", value: "clamp(2.125rem, 1.45rem + 2.1vw, 3.35rem)", use: "tylko hasło na stronie głównej (34 → 54 px, Sora 700)", src: V },
    { name: "--fs-h1", value: "clamp(1.75rem, 1.2rem + 1.8vw, 2.25rem)", use: "H1 strony (28 px telefon → 36 px komputer, Sora 700)", src: V },
    { name: "--fs-h2", value: "1.375rem", use: "H2 sekcji strony, artykułu i lekcji (22 px, Sora 700)", src: V },
    { name: "--fs-h3", value: "1.125rem", use: "H3 i wyróżnione zdania: cel lekcji, pytanie testu (18 px)", src: V },
    { name: "--fs-lesson", value: "1rem", use: "treść lekcji — równa --fs-text (UI-4: jeden rozmiar treści)", src: V },
    { name: "--fs-text", value: "1rem", use: "akapit, lista, tytuł karty (16 px)", src: V },
    { name: "--fs-aux", value: ".875rem", use: "interfejs, podpisy, tabele, źródła (14 px)", src: V },
    { name: "--fs-small", value: ".8125rem", use: "drobny tekst, metadane (13 px)", src: V },
    { name: "--fs-code", value: ".8125rem", use: "bloki kodu i notki z kodem w rysunkach (13 px mono)", src: V },
    { name: "--fs-label", value: ".75rem", use: "etykiety — mono 600, wersaliki, odstęp .06em (12 px)", src: V },
    { name: "--fs-micro", value: ".6875rem", use: "gęste panele narzędzi: rysownik, przyciski symulatora (11 px) — nie w treści", src: V },
    { name: "--fs-num", value: "1.75rem", use: "duże liczby odczytu: DRO, wynik kalkulatora, wynik testu (28 px mono)", src: V },
    { name: "--lh-text", value: "1.65", use: "interlinia tekstu", src: V },
    { name: "--lh-aux", value: "1.5", use: "interlinia tekstu pomocniczego", src: V },
    { name: "--lh-code", value: "1.55", use: "interlinia kodu", src: V },
  ] },
  { id: "tekst-rysunkow", title: "Tekst w rysunkach (jednostki viewBox 360)", tokens: [
    { name: "--fig-text", value: "11px", use: "napisy w rysunkach", src: rule(".fig svg text", "font-size") },
    { name: "--fig-text-mono", value: "11px", use: "liczby i kod w rysunkach (.t-mono)", src: rule(".fig svg .t-mono", "font-size") },
    { name: "--fig-text-big", value: "14px", use: ".t-big", src: rule(".fig svg .t-big", "font-size") },
    { name: "--fig-text-sm", value: "11px", use: ".t-sm", src: rule(".fig svg .t-sm", "font-size") },
    { name: "--fig-text-axis", value: "11.5px", use: "opisy osi (.t-ax)", src: rule(".fig svg .t-ax", "font-size") },
    { name: "--fig-text-tick", value: "11px", use: "podziałka (.t-tick)", src: rule(".fig svg .t-tick", "font-size") },
    { name: "--fig-text-halo", value: "3.2px", use: "obwódka napisu w kolorze panelu (czytelność na liniach)", src: rule(".fig svg text", "stroke-width") },
    { name: "--fig-text-halo-tick", value: "2.4px", use: "obwódka napisów podziałki", src: rule(".fig svg .t-tick", "stroke-width") },
  ] },
];

/* ---------------- grubości i kreskowanie linii (rysunki) ---------------- */

export const strokes: Group[] = [
  { id: "grubosci", title: "Grubości linii w rysunkach (jednostki viewBox)", tokens: [
    { name: "--stroke-grid-minor", value: ".5", use: "siatka drobna (.gr-min)", src: rule(".fig .gr-min", "stroke-width") },
    { name: "--stroke-grid-major", value: ".7", use: "siatka główna (.gr-maj)", src: rule(".fig .gr-maj", "stroke-width") },
    { name: "--stroke-axis", value: "1.2", use: "osie układu (.ax)", src: rule(".fig .ax", "stroke-width") },
    { name: "--stroke-axis-center", value: "1", use: "oś symetrii / obrotu (.axis-c)", src: rule(".fig .axis-c", "stroke-width") },
    { name: "--stroke-g00", value: "1.8", use: "G00 (.p-rap)", src: rule(".fig .p-rap", "stroke-width") },
    { name: "--stroke-g01", value: "2", use: "G01 (.p-cut)", src: rule(".fig .p-cut", "stroke-width") },
    { name: "--stroke-g02", value: "2", use: "G02/G03 (.p-arc)", src: rule(".fig .p-arc", "stroke-width") },
    { name: "--stroke-contour", value: "1.6", use: "kontur detalu (.p-con)", src: rule(".fig .p-con", "stroke-width") },
    { name: "--stroke-accent", value: "1.6", use: "parametr cyklu (.p-acc)", src: rule(".fig .p-acc", "stroke-width") },
    { name: "--stroke-bad", value: "1.6", use: "błąd / kolizja (.p-bad)", src: rule(".fig .p-bad", "stroke-width") },
    { name: "--stroke-dim", value: ".9", use: "linia wymiarowa (.p-dim)", src: rule(".fig .p-dim", "stroke-width") },
    { name: "--stroke-ext", value: ".6", use: "linia pomocnicza wymiaru (.p-ext)", src: rule(".fig .p-ext", "stroke-width") },
    { name: "--stroke-cons", value: ".9", use: "linia konstrukcyjna (.p-cons)", src: rule(".fig .p-cons", "stroke-width") },
    { name: "--stroke-thick", value: "2.8", use: "pogrubienie (.thick)", src: rule(".fig .thick", "stroke-width") },
    { name: "--stroke-hatch", value: "1.2", use: "kreskowanie materiału (.hatch-line)", src: rule(".fig .hatch-line", "stroke-width") },
    { name: "--stroke-point", value: "1.5", use: "obwódka punktu (.pt)", src: rule(".fig .pt", "stroke-width") },
    { name: "--stroke-tool", value: "1", use: "narzędzie (.tool)", src: rule(".fig .tool", "stroke-width") },
    { name: "--stroke-hole", value: "1.2", use: "otwór w przekroju (.hole)", src: rule(".fig .hole", "stroke-width") },
    { name: "--stroke-hole-top", value: "1.6", use: "otwór z góry (.hole-top)", src: rule(".fig .hole-top", "stroke-width") },
    { name: "--stroke-legend", value: "2.5px", use: "kreska w legendzie rysunku", src: rule(".fig-legend .lg", "border-top") },
  ] },
  { id: "kreskowanie", title: "Kreskowanie (stroke-dasharray)", tokens: [
    { name: "--dash-g00", value: "6 4", use: "G00", src: rule(".fig .p-rap", "stroke-dasharray") },
    { name: "--dash-bad", value: "5 4", use: "błąd", src: rule(".fig .p-bad", "stroke-dasharray") },
    { name: "--dash-cons", value: "3 3", use: "linia konstrukcyjna", src: rule(".fig .p-cons", "stroke-dasharray") },
    { name: "--dash-axis-center", value: "10 3 2 3", use: "oś symetrii (kreska-kropka)", src: rule(".fig .axis-c", "stroke-dasharray") },
    { name: "--dash-default", value: "7 4", use: "klasa .dashed", src: rule(".fig .dashed", "stroke-dasharray") },
    { name: "--dash-tool", value: "3 2", use: "obrys narzędzia", src: rule(".fig .tool", "stroke-dasharray") },
    { name: "--dash-stock", value: "4 3", use: "obrys półfabrykatu (.stock-out)", src: rule(".fig .stock-out", "stroke-dasharray") },
  ] },
];

/* ---------------- strzałki i wymiary w rysunkach (fig.tsx) ---------------- */

const FIG = "src/components/fig.tsx";
export const figure: Group[] = [
  { id: "rysunek", title: "Rysunek: kadr i ramka", tokens: [
    { name: "--fig-width", value: "360", use: "szerokość viewBox (format pod telefon)", src: { kind: "file", file: FIG, re: String.raw`w = (\d+)` } },
    { name: "--fig-height", value: "250", use: "domyślna wysokość viewBox", src: { kind: "file", file: FIG, re: String.raw`h = (\d+)` } },
    { name: "--fig-radius", value: "var(--radius-lg)", use: "zaokrąglenie ramki .fig (= karta, 14 px)", src: rule(".fig", "border-radius") },
    { name: "--fig-svg-radius", value: "10px", use: "zaokrąglenie panelu SVG", src: rule(".fig svg", "border-radius") },
    { name: "--fig-padding", value: ".75rem", use: "wewnętrzny odstęp ramki", src: rule(".fig", "padding") },
  ] },
  { id: "strzalki", title: "Strzałki i wymiary", tokens: [
    { name: "--fig-arrow-box", value: "10", use: "rozmiar markera strzałki (markerWidth / markerHeight)", src: { kind: "file", file: FIG, re: String.raw`markerWidth="(\d+)"` } },
    { name: "--fig-arrow-ref-x", value: "8", use: "punkt zaczepienia strzałki (refX)", src: { kind: "file", file: FIG, re: String.raw`refX="(\d+)"` } },
    { name: "--fig-arrow-path", value: "M0 1.2 L9 5 L0 8.8 z", use: "grot: długość 9, szerokość 7.6", src: { kind: "file", file: FIG, re: String.raw`<path d="(M0 [^"]+)"` } },
    { name: "--fig-point-r", value: "3.6", use: "promień punktu (Pt)", src: { kind: "file", file: FIG, re: String.raw`r=\{([\d.]+)\} className=\{dot\}` } },
    { name: "--fig-step-r", value: "7.5", use: "promień kółka z numerem kroku (Step)", src: { kind: "file", file: FIG, re: String.raw`r=\{([\d.]+)\} className="step"` } },
    { name: "--fig-dim-label-gap", value: "9", use: "odsunięcie opisu od linii wymiarowej (Dim)", src: { kind: "file", file: FIG, re: String.raw`ny \* (\d+) \* lside` } },
    { name: "--fig-dim-ext-over", value: "3", use: "wysunięcie linii pomocniczej poza wymiarową", src: { kind: "file", file: FIG, re: String.raw`ax \+ nx \* (\d+) \* Math\.sign` } },
    { name: "--fig-legend-line", value: "16px", use: "długość kreski w legendzie", src: rule(".fig-legend .lg", "width") },
  ] },
];

/* ---------------- promienie, cienie, odstępy ---------------- */

export const shape: Group[] = [
  { id: "promienie", title: "Promienie zaokrągleń", tokens: [
    { name: "--radius-sm", value: "8px", use: "małe przyciski, pola", src: V },
    { name: "--radius", value: "10px", use: "karty, panele", src: V },
    { name: "--radius-lg", value: "14px", use: "duże karty, banery", src: V },
    { name: "--radius-pill", value: "999px", use: "chipy, pigułki (używany wprost w regułach)", src: { kind: "usage", prop: "border-radius", min: 10 } },
  ] },
  { id: "cienie", title: "Cienie", tokens: [
    { name: "--shadow-sm", value: "0 1px 2px rgba(28, 25, 23, .06)", dark: "0 1px 2px rgba(0, 0, 0, .5)", use: "lekkie uniesienie", src: V },
    { name: "--shadow", value: "0 6px 20px rgba(28, 25, 23, .08)", dark: "0 10px 30px rgba(0, 0, 0, .55)", use: "karty pływające, menu", src: V },
  ] },
  { id: "odstepy", title: "Odstępy (najczęstsze wartości gap/padding w globals.css)", tokens: [
    { name: "--space-1", value: ".25rem", use: "gap ikon, drobne odstępy", src: { kind: "usage", prop: "gap", min: 10 } },
    { name: "--space-2", value: ".3rem", use: "gap chipów", src: { kind: "usage", prop: "gap", min: 10 } },
    { name: "--space-3", value: ".4rem", use: "gap list", src: { kind: "usage", prop: "gap", min: 10 } },
    { name: "--space-4", value: ".5rem", use: "gap domyślny (najczęstszy)", src: { kind: "usage", prop: "gap", min: 10 } },
    { name: "--space-5", value: ".6rem", use: "padding pól i przycisków", src: { kind: "usage", prop: "padding", min: 10 } },
    { name: "--space-6", value: ".8rem", use: "padding kart", src: { kind: "usage", prop: "padding", min: 10 } },
    { name: "--space-7", value: "1rem", use: "padding sekcji, gap układu", src: { kind: "usage", prop: "padding", min: 10 } },
  ] },
];

export const groups: { id: string; title: string; groups: Group[] }[] = [
  { id: "kolory", title: "Kolory", groups: colors },
  { id: "fonty", title: "Fonty", groups: fonts },
  { id: "linie", title: "Grubości i kreskowanie linii", groups: strokes },
  { id: "rysunki", title: "Strzałki i wymiary w rysunkach", groups: figure },
  { id: "ksztalt", title: "Promienie, cienie, odstępy", groups: shape },
];

export const allTokens: Token[] = groups.flatMap((g) => g.groups.flatMap((x) => x.tokens));

/** Zmienne CSS z tokenów: motyw jasny (:root) i ciemny ([data-theme="dark"], tylko różniące się). */
export function cssVars(): { light: Record<string, string>; dark: Record<string, string> } {
  const light: Record<string, string> = {}, dark: Record<string, string> = {};
  for (const t of allTokens) { light[t.name] = t.value; if (t.dark !== undefined) dark[t.name] = t.dark; }
  return { light, dark };
}

/**
 * Wartości używane poza CSS — do ujednolicenia PÓŹNIEJ, za zgodą (symulator jest nietykalny).
 * Tylko dokumentacja: nic tego nie importuje.
 */
export const simulatorDuplicates: { what: string; value: string; file: string; same?: string }[] = [
  { what: "tor G00 na kanwie 2D (SIM_DARK.rapid)", value: "#F59E0B", file: "src/components/simulator/simPalette.ts", same: "--path-g00" },
  { what: "tor G01 na kanwie 2D (SIM_DARK.linear)", value: "#22C55E", file: "src/components/simulator/simPalette.ts", same: "--path-g01" },
  { what: "tor G02/G03 na kanwie 2D (SIM_DARK.arc)", value: "#38BDF8", file: "src/components/simulator/simPalette.ts", same: "--path-g02" },
  { what: "postój G04 na kanwie 2D (SIM_DARK.dwell)", value: "#F97316", file: "src/components/simulator/simPalette.ts", same: "--accent" },
  { what: "tor G00 w 3D", value: "#F59E0B", file: "src/components/simulator/Sim3D.tsx", same: "--path-g00" },
  { what: "tor G01 w 3D", value: "#22C55E", file: "src/components/simulator/Sim3D.tsx", same: "--path-g01" },
  { what: "tor G02/G03 w 3D", value: "#38BDF8", file: "src/components/simulator/Sim3D.tsx", same: "--path-g02" },
  { what: "wymiary (pomiar 2D i 3D)", value: "#FACC15", file: "src/components/simulator/measure2d.ts, Sim3D.tsx" },
  { what: "materiał półfabrykatu w 3D (stal; pozostałe materiały obok)", value: "0x9aa1aa", file: "src/components/simulator/wyglad3d.ts" },
  { what: "tło sceny 3D", value: "0x12161c", file: "src/components/simulator/Sim3D.tsx" },
];
