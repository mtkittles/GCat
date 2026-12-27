import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { OG_LOGO, OG_LOGO_RATIO } from "../og-logo";

/*
  Wspólny układ obrazów kart udostępniania (Open Graph): strona główna, karty kodów, artykuły Technologii.
  Czcionki: statyczne kopie Sora 800, Inter 400 i JetBrains Mono 700 z src/app/fonts (OFL) w TTF —
  generator obrazów nie czyta woff2 ani czcionek zmiennych, a domyślna czcionka nie ma polskich znaków.
*/

export const OG_SIZE = { width: 1200, height: 630 };

async function fonts() {
  const [sora, inter, mono, znaki, znakiB] = await Promise.all([
    readFile(join(process.cwd(), "src/app/og/sora-800.ttf")),
    readFile(join(process.cwd(), "src/app/og/inter-400.ttf")),
    readFile(join(process.cwd(), "src/app/og/mono-700.ttf")),
    readFile(join(process.cwd(), "src/app/og/znaki-400.ttf")),
    readFile(join(process.cwd(), "src/app/og/znaki-700.ttf")),
  ]);
  return [
    { name: "Sora", data: sora, weight: 800 as const, style: "normal" as const },
    { name: "Inter", data: inter, weight: 400 as const, style: "normal" as const },
    { name: "Mono", data: mono, weight: 700 as const, style: "normal" as const },
    // ⌀ i inne znaki spoza trzech krojów: generator sam sięga po nie do kolejnego kroju z listy
    { name: "Znaki", data: znaki, weight: 400 as const, style: "normal" as const },
    { name: "Znaki", data: znakiB, weight: 700 as const, style: "normal" as const },
  ];
}

const skroc = (t: string, n: number) => (t.length > n ? `${t.slice(0, n - 1).replace(/[\s,;:—-]+\S*$/, "")}…` : t);

export interface OgKarta {
  /** mały napis nad tytułem (dział, grupa kodów) */
  kicker: string;
  title: string;
  /** tytuł pisany czcionką kodu (karty G/M) */
  mono?: boolean;
  /** podtytuł pod tytułem */
  subtitle?: string;
  /** jedno zdanie opisu */
  opis?: string;
  /** linia kodu na dole (składnia, fragment programu) */
  kod?: string;
  /** etykiety w prawym górnym rogu */
  chips?: string[];
}

export async function ogKarta(k: OgKarta) {
  const titleSize = k.mono ? 150 : k.title.length > 44 ? 58 : 68;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", padding: "56px 72px", background: "linear-gradient(160deg, #1A1B1F 0%, #0F1012 70%)", color: "#fff", fontFamily: "Inter" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- obraz generowany (ImageResponse), nie strona */}
          <img src={OG_LOGO} alt="" width={Math.round(64 * OG_LOGO_RATIO)} height={64} />
          <div style={{ display: "flex", gap: 12 }}>
            {(k.chips ?? []).map((c) => (
              <div key={c} style={{ display: "flex", fontSize: 22, color: "#D4D6DB", border: "2px solid #3A3C42", borderRadius: 999, padding: "6px 18px" }}>{c}</div>
            ))}
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", flexGrow: 1, justifyContent: "center" }}>
          <div style={{ display: "flex", fontFamily: "Sora", fontSize: 24, letterSpacing: 3, textTransform: "uppercase", color: "#FB923C", marginBottom: 14 }}>{k.kicker}</div>
          <div style={{ display: "flex", fontFamily: k.mono ? "Mono" : "Sora", fontSize: titleSize, lineHeight: 1.05, letterSpacing: k.mono ? 0 : -1.5, maxWidth: 1050 }}>{skroc(k.title, 80)}</div>
          {k.subtitle && <div style={{ display: "flex", fontFamily: "Sora", fontSize: 44, marginTop: 6, maxWidth: 1050 }}>{skroc(k.subtitle, 60)}</div>}
          {k.opis && <div style={{ display: "flex", fontSize: 28, color: "#A1A4AB", marginTop: 22, lineHeight: 1.35, maxWidth: 1000 }}>{skroc(k.opis, 170)}</div>}
        </div>
        {k.kod && (
          <div style={{ display: "flex", fontFamily: "Mono", fontSize: 26, color: "#22C55E", background: "#08090A", border: "2px solid #26282D", borderRadius: 14, padding: "16px 24px" }}>{skroc(k.kod, 64)}</div>
        )}
      </div>
    ),
    { ...OG_SIZE, fonts: await fonts() },
  );
}
