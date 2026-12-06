# Konto GCat — Supabase

Strona działa bez konta (postęp w przeglądarce). Konto włącza się przez dwie zmienne środowiskowe:

    NEXT_PUBLIC_SUPABASE_URL=https://<projekt>.supabase.co
    NEXT_PUBLIC_SUPABASE_ANON_KEY=<anon key>

Lokalnie w `.env.local` (plik nie trafia do gita), na Vercel w ustawieniach projektu.
Klucz `anon` jest publiczny z założenia — dane chroni RLS (polityki w migracji).

## Uruchomienie

1. Nowy projekt na supabase.com.
2. SQL Editor → wklej `migrations/0001_konto.sql` → Run, potem `migrations/0002_uwagi.sql` (formularz „Zgłoś uwagę”) → Run.
3. Authentication → Providers: **Email** (magic link) włączony; opcjonalnie **Google** (Client ID/Secret z Google Cloud).
4. Authentication → URL Configuration: Site URL = adres produkcyjny, Redirect URLs = `https://<domena>/konto`, `http://localhost:3000/konto`.
5. Zmienne środowiskowe jak wyżej, redeploy.

## Plan Pro

Kolumna `profiles.plan` (`free` / `pro`). Użytkownik nie może jej zmienić (polityka RLS). Do czasu płatności ustawia ją właściciel ręcznie w tabeli; po wdrożeniu Stripe zrobi to webhook z kluczem `service_role`.

## Zgłoszenia uwag

Tabela `public.uwagi` (`migrations/0002_uwagi.sql`): formularz na stronie tylko dopisuje wiersze (RLS, brak odczytu dla `anon`).
Przegląd na stronie: **/edytor/uwagi** (tylko konto GitHub z prawem zapisu) — lista zgłoszeń i przyciski statusu (`nowe` / `w toku` / `zamkniete`).
Wymaga: migracji `migrations/0003_uwagi_panel.sql` i zmiennej `SUPABASE_SECRET_KEY` w Vercel (klucz `sb_secret_…`, typ **Secret**, bez `NEXT_PUBLIC_` — używany tylko na serwerze, `src/app/api/uwagi/route.ts`).
Zapasowo: Table Editor → `uwagi`.

## Dziennik kroków w zadaniach

Tabela `public.zdarzenia` (`migrations/0004_zdarzenia.sql`): strona zadania dopisuje anonimowe zdarzenia (otwarcie, sprawdzenie z wynikiem i numerem próby, podpowiedź, rozwiązanie). `anon` ma tylko INSERT, bez odczytu.
Przegląd: **/edytor/zdarzenia** (konto GitHub z prawem zapisu) — tabela zadań, przebiegi i licznik bramki 2 pilotażu. Uczestnik pilotażu wchodzi z linku `?pilot=<kod>`.
Wymaga tej samej zmiennej `SUPABASE_SECRET_KEY` co panel uwag. Retencja w polityce prywatności: do 12 miesięcy — starsze wiersze usuwa się w SQL Editor: `delete from public.zdarzenia where created_at < now() - interval '12 months';`.
