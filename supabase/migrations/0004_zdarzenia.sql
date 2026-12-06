-- GCat — anonimowy dziennik kroków w zadaniach (analityka, plan 90 dni; pomiar bramki 2 pilotażu).
-- Zapis z przeglądarki bez konta (rola anon) — tylko INSERT. Odczyt wyłącznie na stronie /edytor/zdarzenia
-- kluczem tajnym (service_role), po stronie serwera. Bez adresu IP, e-maila i identyfikatora konta:
-- „sesja” to losowy identyfikator z pamięci przeglądarki, „etykieta” to kod uczestnika pilotażu z linku (?pilot=A1).
-- Projekt nie udostępnia nowych tabel w Data API automatycznie, stąd jawne GRANT. Skrypt można uruchamiać wielokrotnie.

create table if not exists public.zdarzenia (
  id          bigint generated always as identity primary key,
  created_at  timestamptz not null default now(),
  sesja       uuid not null,
  etykieta    text check (etykieta is null or etykieta ~ '^[A-Za-z0-9_-]{1,20}$'),
  typ         text not null check (typ in ('zadanie_start', 'zadanie_sprawdz', 'podpowiedz', 'rozwiazanie')),
  zadanie     text not null check (zadanie ~ '^[a-z0-9-]{1,80}$'),
  wynik       text check (wynik is null or wynik in ('ok', 'nok')),
  procent     smallint check (procent is null or procent between 0 and 100),
  proba       smallint check (proba is null or proba between 1 and 999),
  ekran       text check (ekran is null or ekran in ('telefon', 'tablet', 'komputer'))
);

create index if not exists zdarzenia_created_at on public.zdarzenia (created_at desc);

alter table public.zdarzenia enable row level security;

-- przeglądarka: tylko dopisywanie
revoke all on public.zdarzenia from anon, authenticated;
grant insert (sesja, etykieta, typ, zadanie, wynik, procent, proba, ekran) on public.zdarzenia to anon, authenticated;

drop policy if exists "zdarzenia: zapis" on public.zdarzenia;
create policy "zdarzenia: zapis" on public.zdarzenia
  for insert to anon, authenticated
  with check (true);

-- strona /edytor/zdarzenia (klucz tajny, tylko serwer): odczyt i usuwanie starszych wpisów
grant usage on schema public to service_role;
grant select, delete on public.zdarzenia to service_role;
