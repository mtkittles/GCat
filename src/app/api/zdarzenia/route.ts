import { bramka, db, dbBlad, json } from "@/lib/edytor/bramkaApi";

/*
  Dziennik kroków w zadaniach (/edytor/zdarzenia) — tylko dla właściciela (bramka w lib/edytor/bramkaApi.ts).
  GET ?dni=30   — zdarzenia z ostatnich dni (1–365, domyślnie 30), najwyżej 5000 wpisów
*/

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const stop = await bramka(req);
  if (stop) return stop;
  const dni = Math.min(365, Math.max(1, Number(new URL(req.url).searchParams.get("dni")) || 30));
  const od = new Date(Date.now() - dni * 86400_000).toISOString();
  const { data, error } = await db().from("zdarzenia")
    .select("id, created_at, sesja, etykieta, typ, zadanie, wynik, procent, proba, ekran")
    .gte("created_at", od).order("id", { ascending: false }).limit(5000);
  if (error) return dbBlad(error.message, "0004_zdarzenia.sql");
  return json({ zdarzenia: data, dni });
}
