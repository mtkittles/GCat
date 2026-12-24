"use client";
import { useEffect } from "react";

/** Wejście z dawnego odnośnika do sekcji, która przeszła do innego artykułu (lib/dawne-kotwice.ts). */
export default function DawnaKotwica({ mapa }: { mapa: Record<string, string> }) {
  useEffect(() => {
    const idz = () => { let h = ""; try { h = decodeURIComponent(window.location.hash.slice(1)); } catch { /* zły zapis adresu */ } if (Object.hasOwn(mapa, h)) window.location.replace(mapa[h]); };
    idz(); window.addEventListener("hashchange", idz);
    return () => window.removeEventListener("hashchange", idz);
  }, [mapa]);
  return null;
}
