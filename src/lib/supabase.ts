import type { SupabaseClient } from "@supabase/supabase-js";
import { KONTA_WLACZONE } from "./funkcje";

/*
  Klient Supabase ładowany dopiero przy pierwszym użyciu (nie obciąża stron bez konta).
  Bez zmiennych środowiskowych konto jest wyłączone, a strona działa jak dotąd.
*/
const URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

/** Baza dostępna (uwagi, dziennik zadań). */
export const SUPABASE_ENABLED = !!(URL && KEY);
/** Konto i logowanie — dodatkowo przełącznik w src/lib/funkcje.ts. */
export const ACCOUNT_ENABLED = KONTA_WLACZONE && SUPABASE_ENABLED;

let client: Promise<SupabaseClient> | null = null;

export function getSupabase(): Promise<SupabaseClient> | null {
  if (!SUPABASE_ENABLED || typeof window === "undefined") return null;
  if (!client) client = import("@supabase/supabase-js").then((m) => m.createClient(URL!, KEY!));
  return client;
}
