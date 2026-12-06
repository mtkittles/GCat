import { createClient } from "@supabase/supabase-js";
import { GhError, whoami } from "@/lib/edytor/github";

/*
  Wspólna bramka stron właściciela z danymi z Supabase (/edytor/uwagi, /edytor/zdarzenia): konto GitHub z prawem
  zapisu do repozytorium (to samo logowanie co edytor treści) i klucz tajny Supabase wyłącznie na serwerze
  (SUPABASE_SECRET_KEY, bez NEXT_PUBLIC_) — przeglądarka go nie dostaje.
*/

const LOCAL = process.env.NODE_ENV === "development";
const URL_ = process.env.NEXT_PUBLIC_SUPABASE_URL;
const SECRET = process.env.SUPABASE_SECRET_KEY ?? process.env.SUPABASE_SERVICE_ROLE_KEY;

export const json = (body: unknown, status = 200) => Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
const tokenOf = (req: Request) => req.headers.get("cookie")?.match(/(?:^|;\s*)keystatic-gh-access-token=([^;]+)/)?.[1];

/** null = wolno; inaczej gotowa odpowiedź z błędem. */
export async function bramka(req: Request): Promise<Response | null> {
  if (!URL_ || !SECRET) return json({ error: "Brak konfiguracji: w Vercel dodaj zmienną SUPABASE_SECRET_KEY (typ Secret) i zrób Redeploy.", config: true }, 503);
  if (LOCAL) return null;
  const token = tokenOf(req);
  if (!token) return json({ error: "Zaloguj się przez GitHub.", login: true }, 401);
  try {
    const u = await whoami(token);
    return u.canWrite ? null : json({ error: "To konto nie ma prawa zapisu do repozytorium." }, 403);
  } catch (e) {
    if (e instanceof GhError && e.status === 401) return json({ error: "Sesja GitHub wygasła — zaloguj się ponownie.", login: true }, 401);
    return json({ error: "Nie udało się sprawdzić konta GitHub." }, 502);
  }
}

export const db = () => createClient(URL_!, SECRET!, { auth: { persistSession: false, autoRefreshToken: false } });
/** Odpowiedź z błędem bazy; brak uprawnień = nieuruchomiona migracja `migracja`. */
export const dbBlad = (msg: string, migracja: string) =>
  json({ error: /permission denied|does not exist|schema cache/i.test(msg) ? `Baza odmówiła dostępu — uruchom w Supabase migrację ${migracja}.` : `Błąd bazy: ${msg}` }, 500);
