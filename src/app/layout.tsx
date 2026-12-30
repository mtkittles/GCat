import UwagiHost, { UwagaLink } from "@/components/uwagi/UwagiHost";
import { LEGAL, MAILTO } from "@/lib/legal";
import { KONTA_WLACZONE } from "@/lib/funkcje";
import Link from "next/link";
import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Odslony from "@/components/zdarzenia/Odslony";
import Zgoda, { ZgodaLink } from "@/components/zgoda/Zgoda";
import { SITE_URL } from "@/lib/site";
import AppToaster from "@/components/shell/AppToaster";
import SmoothScroll from "@/components/shell/SmoothScroll";
import Ruch from "@/components/shell/Ruch";
import ShortcutsHelp from "@/components/shell/ShortcutsHelp";
import AppSidebar from "@/components/shell/AppSidebar";
import AppTopbar from "@/components/shell/AppTopbar";
import MobileDock from "@/components/shell/MobileDock";
import CommandPalette, { type PaletteProgram } from "@/components/shell/CommandPalette";
import type { MeterLesson } from "@/components/shell/LearnMeter";
import { flat } from "@/lib/course";
import { PROGRAMS } from "@/content/programy";
import { dzialy as techDzialy, publicArts } from "@/lib/technologia";
import type { TechData } from "@/lib/obszary";
import { PREFS_SCRIPT } from "@/lib/ui/prefs";
import { AdminFooterLink } from "@/components/edycja/AdminGate";
import { EditBar } from "@/components/edycja/EditMode";
import BrandLogo from "@/components/BrandLogo";
import "katex/dist/katex.min.css";
import "./globals.css";
import "./tactile.css";
import "./technologia.css";
import "./sterowanie.css";
import "./materialy.css";
import { ROZWINIECIE } from "@/lib/jsonld";
import "./narzedzie3d.css";
import "./obszary.css";
import "./pulpit.css";
import "./kroki.css";
import "./sim-funkcje.css";
import "./ruch.css";

// Czcionki z repozytorium (src/app/fonts, licencja OFL): build nie pobiera nic z Google Fonts.
// Pliki zmienne (oś wght), podzbiór latin + latin-ext; zakres wag jak w nazwach poniżej. Nazwy zmiennych jak w globals.css.
// Tekst: Atkinson Hyperlegible Next z zerem bez kreski (scripts/kroj-tekst.py). size-adjust 106% wyrównuje niższą wysokość x, więc rozmiary
// --fs-* znaczą to samo co przy Inter, a wiersze mają tę samą szerokość. Inter zostaje w rysunkach SVG i pobiera się dopiero z nimi.
const tekst = localFont({ src: "./fonts/tekst.woff2", weight: "400 700", variable: "--font-tekst", display: "swap", declarations: [{ prop: "size-adjust", value: "106%" }] });
const inter = localFont({ src: "./fonts/inter.woff2", weight: "400 600", variable: "--font-inter", display: "swap", preload: false });
// Greka, strzałki i znaki, których nie ma w kroju tekstu: mały wycinek Inter, pobierany tylko z tymi znakami (zakres GREKA w skrypcie).
const greka = localFont({ src: "./fonts/inter-greka.woff2", weight: "400 600", variable: "--font-greka", display: "swap", preload: false, adjustFontFallback: false,
  declarations: [{ prop: "unicode-range", value: "U+B5, U+391-3C9, U+1D63, U+2011, U+2032, U+2033, U+2190-2199, U+21B5, U+21BA, U+2318, U+25A1, U+25B2, U+25B6, U+25BC, U+25CF" }] });
const sora = localFont({ src: "./fonts/sora.woff2", weight: "600 800", variable: "--font-sora", display: "swap" });
// Znaki, których nie ma w trzech krojach: ⌀, Ⓔ Ⓜ Ⓛ Ⓟ, indeksy dolne, Σ (scripts/kroj-znaki.py). Stoi na początku stosu, ale przez
// unicode-range działa tylko dla tych znaków i pobiera się dopiero, gdy któryś jest na stronie.
const znaki = localFont({ src: "./fonts/inter-znaki.woff2", weight: "400 800", variable: "--font-znaki", display: "swap", preload: false, adjustFontFallback: false,
  declarations: [{ prop: "unicode-range", value: "U+03A3, U+2080-209C, U+2300, U+24BA, U+24C1, U+24C2, U+24C5" }] });
const mono = localFont({ src: "./fonts/jetbrains-mono.woff2", weight: "400 700", variable: "--font-jetbrains", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "GCat — ucz się, programuj, skrawaj",
  description: "Nauka G-kodu po polsku: lekcje, karty funkcji G i M, symulator 2D/3D toru narzędzia, walidator, kalkulator parametrów skrawania.",
  icons: {
    // ikona w wynikach Google: kwadrat, wielokrotność 48 px, nieprzezroczyste tło (przezroczysty znak znika na białym kółku)
    icon: [{ url: "/icon-48.png", type: "image/png", sizes: "48x48" }, { url: "/icon-96.png", type: "image/png", sizes: "96x96" }, { url: "/icon-192.png", type: "image/png", sizes: "192x192" }],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }] },
  // duży podgląd obrazu w wynikach i Discover (Google: max-image-preview)
  robots: { googleBot: { "max-image-preview": "large" } },
  appleWebApp: { capable: true, title: "GCat", statusBarStyle: "black" },
  // iOS zamienia ciągi cyfr na linki tel: przed hydratacją — niezgodność drzewa i przebudowa <html> przez Reacta.
  formatDetection: { telephone: false, date: false, address: false, email: false },
  // Strony nadpisują openGraph w całości (meta() w src/lib/seo.ts); tu zostaje zapas dla stron roboczych.
  openGraph: { title: `GCat — ${ROZWINIECIE.pl}`, description: `${ROZWINIECIE.en}. Nauka G-kodu po polsku: lekcje, symulator 2D/3D, walidator, kalkulatory, technologia obróbki.`, siteName: "GCat", locale: "pl_PL", type: "website" },
};

export const viewport: Viewport = {
  // theme-color ustawia skrypt PREFS_SCRIPT według motywu strony — z media (prefers-color-scheme)
  // pasek miał kolor motywu systemu, nie wybranego na stronie.
  colorScheme: "dark light",
  viewportFit: "cover",
};

/* Dane powłoki liczone przy budowie: lista lekcji do wskaźnika postępu i programy do palety Ctrl+K. */
const METER: MeterLesson[] = (["frezowanie", "toczenie"] as const).flatMap((t) => flat(t).filter((l) => l.doc).map((l) => ({ track: t, id: l.id })));
/* Drzewa obszarów Technologia oraz Pomiar i jakość w panelu bocznym i arkuszu „Więcej” (tylko artykuły bez planu Pro). */
const TECH_TREE: TechData = {
  dzialy: techDzialy.map(({ slug, title, icon, obszar }) => ({ slug, title, icon, obszar })),
  arts: publicArts.map(({ dzial, slug, title, order }) => ({ dzial, slug, title, order })),
};
const PALETTE_PROGRAMS: PaletteProgram[] = PROGRAMS.map((p) => ({
  title: p.title, href: `/programy/${p.slug}`,
  sub: `${p.mode === "mill" ? "frezowanie" : "toczenie"} · ${p.category}`,
  keys: [p.category, ...p.features].join(" "),
}));

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pl" data-theme="dark" data-scroll-behavior="smooth" className={`${tekst.variable} ${inter.variable} ${greka.variable} ${sora.variable} ${mono.variable} ${znaki.variable}`} suppressHydrationWarning>
      <body className="min-h-screen">
        {/* Motyw, panel boczny i dźwięk pulpitu ustawiamy przed malowaniem treści (src/lib/ui/prefs.ts). Domyślnie ciemny. */}
        <script dangerouslySetInnerHTML={{ __html: PREFS_SCRIPT }} />
        <AppSidebar lessons={METER} tech={TECH_TREE} />

        <div className="app-main">
          <div className="app-inset">
            <AppTopbar />
            <main className="wrap flex-1 py-7 w-full">{children}</main>

            <footer className="site-footer">
              <div className="wrap py-6 flex flex-wrap items-center gap-x-6 gap-y-3">
                <BrandLogo height={44} variant="lockup" />
                <span className="footer-tag ml-auto"><span lang="en">{ROZWINIECIE.en}</span><span className="brand-sep" aria-hidden> · </span><span>{ROZWINIECIE.pl}</span></span>
                <span className="footer-ver" title="Wersja strony (commit)">v {(process.env.VERCEL_GIT_COMMIT_SHA ?? "dev").slice(0, 7)}</span>
              </div>
              <nav className="wrap pb-3 text-sm flex flex-wrap gap-x-5 gap-y-2" aria-label="Informacje o serwisie">
                <Link href="/bibliografia" className="text-muted">Bibliografia</Link>
                <Link href="/regulamin" className="text-muted">Regulamin</Link>
                <Link href="/polityka-prywatnosci" className="text-muted">Polityka prywatności</Link>
                <Link href="/konto" className="text-muted">{KONTA_WLACZONE ? "Konto" : "Twój postęp"}</Link>
                <a href={MAILTO} className="text-muted">Kontakt: {LEGAL.email}</a>
                <UwagaLink />
                <ZgodaLink />
                <AdminFooterLink />
              </nav>
              <div className="wrap pb-6 text-sm text-muted max-w-prose">
                Materiał edukacyjny. Przed użyciem sprawdź program na swoim sterowaniu, bo Fanuc i SINUMERIK różnią się w szczegółach.
              </div>
            </footer>
            <UwagiHost wersja={process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 7) ?? null} />
          </div>
        </div>

        <MobileDock tech={TECH_TREE} />
        <EditBar />
        <CommandPalette programs={PALETTE_PROGRAMS} />
        <AppToaster />
        <SmoothScroll />
        <Ruch />
        <ShortcutsHelp />
        {/* Statystyki odwiedzin Vercel Web Analytics (bez ciasteczek) — w buildzie produkcyjnym (też podgląd Vercel); trzeba je włączyć w panelu Vercel. */}
        <Odslony />
        {/* Google Analytics tylko po zgodzie; bez NEXT_PUBLIC_GA_ID ani baner, ani GA (src/lib/zgoda.ts) */}
        <Zgoda />
      </body>
    </html>
  );
}
