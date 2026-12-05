-- GCat — przegląd zgłoszeń na stronie (/edytor/uwagi).
-- Strona czyta zgłoszenia i zmienia status kluczem tajnym (rola service_role), tylko po stronie serwera.
-- Projekt nie udostępnia nowych tabel w Data API automatycznie, stąd jawne GRANT. Skrypt można uruchamiać wielokrotnie.

grant usage on schema public to service_role;
grant select on public.uwagi to service_role;
grant update (status) on public.uwagi to service_role;
