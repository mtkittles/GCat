-- GCat — zgłoszenia uwag z formularza na stronie (pakiet I, audyt 12.2026)
-- Wysłać może każdy (także bez konta). Odczyt tylko z panelu Supabase (rola service_role) — brak polityki SELECT.
-- Projekt ma wyłączone automatyczne udostępnianie nowych tabel w Data API, stąd jawne GRANT.

create table if not exists public.uwagi (
  id          bigint generated always as identity primary key,
  created_at  timestamptz not null default now(),
  url         text not null check (char_length(url) between 1 and 500),
  element     text check (element is null or char_length(element) <= 200),
  wersja      text check (wersja is null or char_length(wersja) <= 64),
  typ         text not null check (typ in ('tresc', 'rysunek', 'symulator', 'inne')),
  opis        text not null check (char_length(opis) between 5 and 2000),
  email       text check (email is null or (char_length(email) <= 200 and email ~* '^[^@[:space:]]+@[^@[:space:]]+\.[^@[:space:]]+$')),
  user_id     uuid references auth.users (id) on delete set null default auth.uid(),
  status      text not null default 'nowe' check (status in ('nowe', 'w toku', 'zamkniete'))
);

alter table public.uwagi enable row level security;

-- tylko INSERT; status ustawia właściciel w panelu
revoke all on public.uwagi from anon, authenticated;
grant insert (url, element, wersja, typ, opis, email) on public.uwagi to anon, authenticated;

drop policy if exists "uwagi: wysyłanie" on public.uwagi;
create policy "uwagi: wysyłanie" on public.uwagi
  for insert to anon, authenticated
  with check (status = 'nowe' and (user_id is null or user_id = auth.uid()));
