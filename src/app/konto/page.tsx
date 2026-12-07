import type { Metadata } from "next";
import Account from "./Account";

import { meta } from "@/lib/seo";
import { KONTA_WLACZONE } from "@/lib/funkcje";
export const metadata: Metadata = meta({ tytul: KONTA_WLACZONE ? "Konto — GCat" : "Twój postęp — GCat", opis: "Postęp nauki, statystyki i zapisane programy.", sciezka: "/konto", noindex: true });

export default function KontoPage() { return <Account />; }
