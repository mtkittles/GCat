"use client";
import dynamic from "next/dynamic";
import type { Sprawdzenie as Stan } from "@/lib/odcisk";
import { useAdmin } from "@/lib/edytor/admin";
import { useEditMode } from "./EditMode";

export interface SprawdzenieProps { /** plik w repozytorium */ plik: string; tytul: string; s: Stan; /** następny artykuł do sprawdzenia */ nast?: { href: string; tytul: string } | null }
const Panel = dynamic(() => import("./SprawdzeniePanel"), { ssr: false });

/** „Oznacz jako sprawdzony” na końcu artykułu: tylko w trybie edycji i tylko dla właściciela, kod wczytywany dopiero wtedy. */
export default function Sprawdzenie(p: SprawdzenieProps) {
  const on = useEditMode(), admin = useAdmin();
  return on && admin === "yes" ? <Panel {...p} /> : null;
}
