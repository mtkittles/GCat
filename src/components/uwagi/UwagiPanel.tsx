"use client";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { checkAdmin } from "@/lib/edytor/admin";
import { loginGithub } from "@/lib/edytor/client";

/* Lista zgłoszeń z formularza „Zgłoś uwagę” i zmiana statusu — dane z /api/uwagi (tylko właściciel). */

type Status = "nowe" | "w toku" | "zamkniete";
interface Uwaga { id: number; created_at: string; url: string; element: string | null; wersja: string | null; typ: string; opis: string; email: string | null; user_id: string | null; status: Status }

const TYP: Record<string, string> = { tresc: "Treść", rysunek: "Rysunek", symulator: "Symulator", inne: "Inne" };
const ST: { v: Status; l: string }[] = [{ v: "nowe", l: "Nowe" }, { v: "w toku", l: "W toku" }, { v: "zamkniete", l: "Zamknięte" }];
const data = (s: string) => new Date(s).toLocaleString("pl-PL", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });

export default function UwagiPanel() {
  const [list, setList] = useState<Uwaga[] | null>(null);
  const [err, setErr] = useState<{ msg: string; login?: boolean } | null>(null);
  const [filtr, setFiltr] = useState<Status | "wszystkie">("nowe");
  const [busy, setBusy] = useState<number | null>(null);

  const load = useCallback(async () => {
    try {
      const r = await fetch("/api/uwagi", { cache: "no-store", credentials: "same-origin" });
      const j = await r.json();
      if (!r.ok) { setErr({ msg: j.error ?? "Błąd.", login: j.login }); return; }
      setErr(null); setList(j.uwagi as Uwaga[]);
    } catch { setErr({ msg: "Brak połączenia z serwerem." }); }
  }, []);
  useEffect(() => { const t = setTimeout(() => void load(), 0); return () => clearTimeout(t); }, [load]);

  const zmien = async (u: Uwaga, status: Status) => {
    setBusy(u.id);
    try {
      const r = await fetch("/api/uwagi", { method: "POST", credentials: "same-origin", headers: { "Content-Type": "application/json", "x-gcat-edytor": "1" }, body: JSON.stringify({ id: u.id, status }) });
      const j = await r.json();
      if (!r.ok) setErr({ msg: j.error ?? "Błąd.", login: j.login });
      else setList((l) => l?.map((x) => (x.id === u.id ? { ...x, status } : x)) ?? l);
    } catch { setErr({ msg: "Brak połączenia z serwerem." }); }
    setBusy(null);
  };

  const ile = useMemo(() => Object.fromEntries(ST.map((s) => [s.v, list?.filter((u) => u.status === s.v).length ?? 0])), [list]);
  const widoczne = list?.filter((u) => filtr === "wszystkie" || u.status === filtr) ?? [];

  return (
    <div className="uwp">
      <div className="uwp-bar" role="tablist" aria-label="Status zgłoszeń">
        {[...ST, { v: "wszystkie" as const, l: "Wszystkie" }].map((s) => (
          <button key={s.v} type="button" role="tab" aria-selected={filtr === s.v} className="uwp-tab" onClick={() => setFiltr(s.v)}>
            {s.l}{list ? <span>{s.v === "wszystkie" ? list.length : ile[s.v]}</span> : null}
          </button>
        ))}
        <button type="button" className="btn ghost uwp-odswiez" onClick={() => void load()}>Odśwież</button>
      </div>

      {err && (
        <p className="uwp-err" role="alert">
          {err.msg}{" "}
          {err.login && <button type="button" className="btn" onClick={async () => { await loginGithub(); await checkAdmin(true); void load(); }}>Zaloguj przez GitHub</button>}
        </p>
      )}
      {!list && !err && <p className="uwp-pusto" role="status">Wczytuję zgłoszenia…</p>}
      {list && !widoczne.length && <p className="uwp-pusto">{filtr === "nowe" ? "Brak nowych zgłoszeń." : "Brak zgłoszeń w tym widoku."}</p>}

      <ul className="uwp-list">
        {widoczne.map((u) => (
          <li key={u.id} className="uwp-item" data-status={u.status}>
            <div className="uwp-meta">
              <span className="chip">{TYP[u.typ] ?? u.typ}</span>
              <time dateTime={u.created_at}>{data(u.created_at)}</time>
              <span className="uwp-id">#{u.id}</span>
            </div>
            <p className="uwp-opis">{u.opis}</p>
            <dl className="uwp-ctx">
              <div><dt>Strona</dt><dd><Link href={u.url}>{u.url}</Link></dd></div>
              {u.element && <div><dt>Element</dt><dd>{u.element}</dd></div>}
              {u.email && <div><dt>E-mail</dt><dd><a href={`mailto:${u.email}?subject=${encodeURIComponent(`GCat — Twoja uwaga #${u.id}`)}`}>{u.email}</a></dd></div>}
              <div><dt>Wersja</dt><dd><code>{u.wersja ?? "—"}</code>{u.user_id ? " · zalogowany użytkownik" : ""}</dd></div>
            </dl>
            <div className="uwp-st" role="group" aria-label={`Status zgłoszenia #${u.id}`}>
              {ST.map((s) => (
                <button key={s.v} type="button" aria-pressed={u.status === s.v} disabled={busy === u.id} onClick={() => u.status !== s.v && void zmien(u, s.v)}>{s.l}</button>
              ))}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
