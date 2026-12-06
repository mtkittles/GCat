import type { Metadata } from "next";
import Account from "./Account";

import { meta } from "@/lib/seo";
export const metadata: Metadata = meta({ tytul: "Konto — GCat", opis: "Postęp nauki, statystyki i zapisane programy na koncie GCat.", sciezka: "/konto", noindex: true });

export default function KontoPage() { return <Account />; }
