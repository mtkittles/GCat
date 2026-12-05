import { createClient } from "@supabase/supabase-js";
import { GhError, whoami } from "@/lib/edytor/github";

/*
  Przegląd zgłoszeń z formularza „Zgłoś uwagę” (/edytor/uwagi). Tylko dla właściciela: konto GitHub z prawem zapisu
  do repozytorium (to samo logowanie co edytor treści). Odczyt i zmiana statusu kluczem tajnym Supabase,
  który jest wyłącznie na serwerze (SUPABASE_SECRET_KEY, bez NEXT_PUBLIC_) — przeglądarka go nie dostaje.
  GET                      — ostatnie zgłoszenia (do 300)
  POST { id, status }      — zmiana statusu (nowe / w toku / zamkniete)
*/

export const dynamic = "force-dynamic";

const LOCAL = process.env.NODE_ENV === "development";
const URL_ = process.env.NEXT_PUBLIC_SUPABASE_URL;
const SECRET = process.env.SUPABASE_SECRET_KEY ?? process.env.SUPABASE_SERVICE_ROLE_KEY;
const STATUSY = ["nowe", "w toku", "zamkniete"] as const;

const json = (body: unknown, status = 200) => Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
const tokenOf = (req: Request) => req.headers.get("cookie")?.match(/(?:^|;\s*)keystatic-gh-access-token=([^;]+)/)?.[1];

/** null = wolno; inaczej gotowa odpowiedź z błędem. */
async function bramka(req: Request): Promise<Response | null> {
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

const db = () => createClient(URL_!, SECRET!, { auth: { persistSession: false, autoRefreshToken: false } });
const dbBlad = (msg: string) =>
  json({ error: /permission denied/i.test(msg) ? "Baza odmówiła dostępu — uruchom w Supabase migrację 0003_uwagi_panel.sql." : `Błąd bazy: ${msg}` }, 500);

export async function GET(req: Request) {
  const stop = await bramka(req);
  if (stop) return stop;
  const { data, error } = await db().from("uwagi").select("id, created_at, url, element, wersja, typ, opis, email, user_id, status").order("id", { ascending: false }).limit(300);
  if (error) return dbBlad(error.message);
  return json({ uwagi: data });
}

export async function POST(req: Request) {
  if (req.headers.get("x-gcat-edytor") !== "1") return json({ error: "Brak nagłówka edytora." }, 400); // żądanie z innej strony nie ustawi nagłówka bez CORS
  const stop = await bramka(req);
  if (stop) return stop;
  let body: { id?: unknown; status?: unknown };
  try { body = await req.json(); } catch { return json({ error: "Złe dane." }, 400); }
  const id = Number(body.id);
  const status = body.status as (typeof STATUSY)[number];
  if (!Number.isInteger(id) || id <= 0 || !STATUSY.includes(status)) return json({ error: "Złe dane." }, 400);
  const { error } = await db().from("uwagi").update({ status }).eq("id", id);
  if (error) return dbBlad(error.message);
  return json({ ok: true, id, status });
}
