import { SUPABASE_ENABLED, getSupabase } from "@/lib/supabase";

/*
  Anonimowy dziennik kroków w zadaniach (analityka, plan 90 dni) — tabela public.zdarzenia
  (supabase/migrations/0004_zdarzenia.sql). Służy do pomiaru bramki 2 pilotażu: czy uczestnik sam doprowadził
  zadanie do wyniku OK, ile prób potrzebował, czy zajrzał do podpowiedzi albo rozwiązania.
  Bez danych osobowych: losowy identyfikator (w pamięci karty; w localStorage tylko u uczestników pilotażu),
  opcjonalny kod pilotażu z linku (?pilot=A1, zapamiętany w przeglądarce) i rodzaj ekranu. Błędy zapisu są ciche — zadanie działa bez bazy.
*/

export type TypZdarzenia = "zadanie_start" | "zadanie_sprawdz" | "podpowiedz" | "rozwiazanie";
export interface Zdarzenie {
  typ: TypZdarzenia;
  zadanie: string;
  wynik?: "ok" | "nok";
  procent?: number;
  proba?: number;
}
export interface ZdarzenieZapisane extends Zdarzenie {
  id: number;
  created_at: string;
  sesja: string;
  etykieta: string | null;
  ekran: "telefon" | "tablet" | "komputer" | null;
}

const K_SESJA = "gcat:sesja";
const K_PILOT = "gcat:pilot";
export const ETYKIETA_RE = /^[A-Za-z0-9_-]{1,20}$/;

function pamiec(): Storage | null {
  try { return typeof window === "undefined" ? null : window.localStorage; } catch { return null; }
}

let wKarcie: string | null = null;

/**
 * Losowy identyfikator bez związku z kontem. Zwykły gość: tylko w pamięci karty (nic nie zapisujemy na urządzeniu,
 * przeładowanie strony = nowy identyfikator). Uczestnik pilotażu (wszedł z linku ?pilot=…, zgodził się na badanie):
 * identyfikator w localStorage, żeby jego próby łączyły się między wizytami.
 */
export function sesja(pilot = etykieta()): string | null {
  if (typeof window === "undefined") return null;
  const s = pamiec();
  if (!pilot || !s) {
    try { s?.removeItem(K_SESJA); } catch { /* tryb prywatny */ }
    return (wKarcie ??= crypto.randomUUID());
  }
  let id = s.getItem(K_SESJA);
  if (!id || !/^[0-9a-f-]{36}$/.test(id)) {
    id = wKarcie ?? crypto.randomUUID();
    try { s.setItem(K_SESJA, id); } catch { /* tryb prywatny */ }
  }
  return id;
}

/** Kod uczestnika pilotażu: z adresu (?pilot=A1) zapisuje się w przeglądarce; ?pilot=0 go usuwa. */
export function etykieta(search = typeof window === "undefined" ? "" : window.location.search): string | null {
  const s = pamiec();
  const z = new URLSearchParams(search).get("pilot");
  if (z != null && s) {
    try { if (z === "0" || z === "") s.removeItem(K_PILOT); else if (ETYKIETA_RE.test(z)) s.setItem(K_PILOT, z); } catch { /* tryb prywatny */ }
  }
  const v = s?.getItem(K_PILOT) ?? null;
  return v && ETYKIETA_RE.test(v) ? v : null;
}

export function ekran(w = typeof window === "undefined" ? 0 : window.innerWidth): ZdarzenieZapisane["ekran"] {
  if (!w) return null;
  return w < 640 ? "telefon" : w < 1024 ? "tablet" : "komputer";
}

/** Zapis zdarzenia (bez czekania na wynik). */
export function zapisz(z: Zdarzenie): void {
  if (!SUPABASE_ENABLED || !/^[a-z0-9-]{1,80}$/.test(z.zadanie)) return;
  const pilot = etykieta();
  const id = sesja(pilot);
  const sb = getSupabase();
  if (!id || !sb) return;
  const wiersz = {
    sesja: id, etykieta: pilot, typ: z.typ, zadanie: z.zadanie, ekran: ekran(),
    wynik: z.wynik ?? null,
    procent: z.procent == null ? null : Math.max(0, Math.min(100, Math.round(z.procent))),
    proba: z.proba == null ? null : Math.max(1, Math.min(999, Math.round(z.proba))),
  };
  void sb.then((c) => c.from("zdarzenia").insert(wiersz)).catch(() => {});
}

/* ─────────── podsumowanie na stronie /edytor/zdarzenia ─────────── */

export interface Przebieg {
  sesja: string;
  etykieta: string | null;
  zadanie: string;
  ekran: ZdarzenieZapisane["ekran"];
  start: string;
  proby: number;
  /** numer próby z pierwszym wynikiem OK (null — bez OK) */
  okProba: number | null;
  podpowiedzi: number;
  /** rozwiązanie otwarte przed pierwszym OK (albo bez OK) */
  rozwiazaniePrzedOk: boolean;
  /** OK bez otwierania rozwiązania — „samodzielnie poprawia wymiar” (bramka 2) */
  samodzielnie: boolean;
  /** sekundy od pierwszego zdarzenia do pierwszego OK */
  czasDoOk: number | null;
}

/** Zdarzenia → przebiegi (sesja × zadanie), od najnowszego. */
export function przebiegi(lista: ZdarzenieZapisane[]): Przebieg[] {
  const grupy = new Map<string, ZdarzenieZapisane[]>();
  for (const z of lista) {
    const k = `${z.sesja}|${z.zadanie}`;
    const g = grupy.get(k);
    if (g) g.push(z); else grupy.set(k, [z]);
  }
  const out: Przebieg[] = [];
  for (const g of grupy.values()) {
    g.sort((a, b) => a.created_at.localeCompare(b.created_at) || a.id - b.id);
    const pierwszy = g[0];
    let proby = 0, okProba: number | null = null, podpowiedzi = 0, rozw = false, tOk: string | null = null;
    for (const z of g) {
      if (z.typ === "zadanie_sprawdz") {
        proby++;
        if (z.wynik === "ok" && okProba == null) { okProba = z.proba ?? proby; tOk = z.created_at; }
      } else if (z.typ === "podpowiedz" && okProba == null) podpowiedzi++;
      else if (z.typ === "rozwiazanie" && okProba == null) rozw = true;
    }
    out.push({
      sesja: pierwszy.sesja,
      etykieta: g.find((z) => z.etykieta)?.etykieta ?? null,
      zadanie: pierwszy.zadanie,
      ekran: g.find((z) => z.ekran)?.ekran ?? null,
      start: pierwszy.created_at,
      proby, okProba, podpowiedzi,
      rozwiazaniePrzedOk: rozw,
      samodzielnie: okProba != null && !rozw,
      czasDoOk: tOk ? Math.round((Date.parse(tOk) - Date.parse(pierwszy.created_at)) / 1000) : null,
    });
  }
  return out.sort((a, b) => b.start.localeCompare(a.start));
}

/** Bramka 2 dla jednego zadania: ilu uczestników (sesji z etykietą pilotażu) doszło samodzielnie do OK. */
export function bramka(p: Przebieg[], zadanie: string): { uczestnicy: number; samodzielnie: number } {
  const per = new Map<string, boolean>();
  for (const x of p) if (x.zadanie === zadanie && x.etykieta) per.set(x.etykieta, (per.get(x.etykieta) ?? false) || x.samodzielnie);
  return { uczestnicy: per.size, samodzielnie: [...per.values()].filter(Boolean).length };
}
