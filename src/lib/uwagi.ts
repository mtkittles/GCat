import { SUPABASE_ENABLED, getSupabase } from "@/lib/supabase";

/*
  Zgłoszenia uwag (pakiet I): zapis do tabeli public.uwagi (supabase/migrations/0002_uwagi.sql).
  Tylko INSERT — odczyt w panelu Supabase. Bez zmiennych Supabase formularz pokazuje, że wysyłka jest wyłączona.
*/
export const UWAGI_ENABLED = SUPABASE_ENABLED;
export type TypUwagi = "tresc" | "rysunek" | "symulator" | "inne";
export interface Uwaga { url: string; element: string | null; wersja: string | null; typ: TypUwagi; opis: string; email: string | null }

export const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

/** Sprawdzenie po stronie przeglądarki — te same granice co w CHECK tabeli. */
export function bladUwagi(u: Uwaga): string | null {
  const opis = u.opis.trim();
  if (opis.length < 5) return "Opisz uwagę w co najmniej 5 znakach.";
  if (opis.length > 2000) return "Opis może mieć najwyżej 2000 znaków.";
  if (u.email && (u.email.length > 200 || !EMAIL_RE.test(u.email))) return "Adres e‑mail wygląda na niepoprawny.";
  return null;
}

export async function wyslijUwage(u: Uwaga): Promise<{ ok: true } | { ok: false; msg: string }> {
  const err = bladUwagi(u);
  if (err) return { ok: false, msg: err };
  const sb = getSupabase();
  if (!sb) return { ok: false, msg: "Wysyłanie uwag jest teraz wyłączone." };
  const client = await sb;
  const { error } = await client.from("uwagi").insert({
    url: u.url.slice(0, 500), element: u.element?.slice(0, 200) ?? null, wersja: u.wersja?.slice(0, 64) ?? null,
    typ: u.typ, opis: u.opis.trim(), email: u.email?.trim() || null,
  });
  return error ? { ok: false, msg: "Nie udało się wysłać uwagi. Spróbuj ponownie za chwilę." } : { ok: true };
}

/** Otwiera formularz (UwagiHost w layout.tsx) — z dowolnego miejsca strony. */
export function zglosUwage(detail: { element?: string; typ?: TypUwagi } = {}) {
  window.dispatchEvent(new CustomEvent("gcat:uwaga", { detail }));
}
