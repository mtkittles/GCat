import { ImageResponse } from "next/og";
import { OG_LOGO, OG_LOGO_RATIO } from "./og-logo";
import { ROZWINIECIE } from "@/lib/jsonld";

export const alt = `GCat — ${ROZWINIECIE.pl}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: 72, background: "linear-gradient(160deg, #1A1B1F 0%, #0F1012 70%)", color: "#fff", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", marginBottom: 20 }}>
          <img src={OG_LOGO} alt="" width={Math.round(150 * OG_LOGO_RATIO)} height={150} />
        </div>
        <div style={{ fontSize: 26, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", color: "#FB923C", marginBottom: 28 }}>{`${ROZWINIECIE.en} · ${ROZWINIECIE.pl}`}</div>
        <div style={{ fontSize: 68, fontWeight: 800, lineHeight: 1.05, letterSpacing: -2, maxWidth: 1000 }}>Naucz się czytać i pisać G-kod.</div>
        <div style={{ fontSize: 28, color: "#A1A4AB", marginTop: 22 }}>Lekcje frezowania i toczenia · symulator 2D/3D · karty kodów Fanuc i Sinumerik</div>
      </div>
    ),
    size,
  );
}
