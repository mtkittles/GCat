import { bramka, db, dbBlad as blad, json } from "@/lib/edytor/bramkaApi";

/*
  Przegląd zgłoszeń z formularza „Zgłoś uwagę” (/edytor/uwagi). Tylko dla właściciela (bramka w lib/edytor/bramkaApi.ts).
  GET                      — ostatnie zgłoszenia (do 300)
  POST { id, status }      — zmiana statusu (nowe / w toku / zamkniete)
*/

export const dynamic = "force-dynamic";

const STATUSY = ["nowe", "w toku", "zamkniete"] as const;
const dbBlad = (msg: string) => blad(msg, "0003_uwagi_panel.sql");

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
