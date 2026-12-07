"use client";
import { useEffect, useRef, useState } from "react";
import { KONTA_WLACZONE } from "@/lib/funkcje";
import { LEGAL, MAILTO } from "@/lib/legal";
import { usePathname } from "next/navigation";
import { toast } from "sonner";
import { UWAGI_ENABLED, wyslijUwage, zglosUwage, type TypUwagi } from "@/lib/uwagi";

/*
  Formularz „Zgłoś uwagę” (pakiet I, audyt 12.2026): jedno okno na całą stronę, otwierane zdarzeniem gcat:uwaga
  (stopka, przycisk przy rysunku). Zapisuje adres strony, element, wersję, typ, opis i opcjonalny e‑mail.
*/
const TYPY: { v: TypUwagi; l: string }[] = [
  { v: "tresc", l: "Treść" }, { v: "rysunek", l: "Rysunek" }, { v: "symulator", l: "Symulator" }, { v: "inne", l: "Inne" },
];

export default function UwagiHost({ wersja }: { wersja: string | null }) {
  const dlg = useRef<HTMLDialogElement>(null);
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [element, setElement] = useState<string | null>(null);
  const [typ, setTyp] = useState<TypUwagi>("tresc");
  const [opis, setOpis] = useState("");
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    const on = (e: Event) => {
      const d = (e as CustomEvent<{ element?: string; typ?: TypUwagi }>).detail ?? {};
      setElement(d.element ?? null); setTyp(d.typ ?? (d.element ? "rysunek" : "tresc")); setErr(null); setOpen(true);
    };
    window.addEventListener("gcat:uwaga", on);
    return () => window.removeEventListener("gcat:uwaga", on);
  }, []);
  useEffect(() => { if (open && !dlg.current?.open) dlg.current?.showModal(); }, [open]);

  const close = () => dlg.current?.close();
  const send = async (e: React.FormEvent) => {
    e.preventDefault(); setBusy(true); setErr(null);
    const url = `${path}${typeof window !== "undefined" ? window.location.hash : ""}`;
    const r = await wyslijUwage({ url, element, wersja, typ, opis, email: KONTA_WLACZONE ? email || null : null });
    setBusy(false);
    if (!r.ok) { setErr(r.msg); return; }
    toast.success("Dziękujemy — uwaga wysłana.");
    setOpis(""); close();
  };

  if (!open) return null;
  return (
    <dialog ref={dlg} className="uw-dlg" aria-labelledby="uw-t" onClose={() => setOpen(false)} onClick={(e) => { if (e.target === dlg.current) close(); }}>
      <form className="uw-form" onSubmit={send}>
        <h2 id="uw-t" className="uw-t">Zgłoś uwagę</h2>
        <p className="uw-ctx">
          <span>Strona: <code>{path}</code></span>
          {element && <span>Element: <b>{element}</b></span>}
        </p>
        <fieldset className="uw-typ">
          <legend>Czego dotyczy</legend>
          {TYPY.map((t) => (
            <label key={t.v}><input type="radio" name="typ" value={t.v} checked={typ === t.v} onChange={() => setTyp(t.v)} /> {t.l}</label>
          ))}
        </fieldset>
        <label className="uw-f">
          <span>Opis</span>
          <textarea required minLength={5} maxLength={2000} rows={5} value={opis} onChange={(e) => setOpis(e.target.value)}
            placeholder="Co jest nie tak albo czego brakuje? Np. „Na rysunku 3 wymiar 45 powinien mieć 50”." />
        </label>
        {KONTA_WLACZONE ? (<>
          <label className="uw-f">
            <span>E‑mail <em>(opcjonalnie, jeśli chcesz odpowiedź)</em></span>
            <input type="email" maxLength={200} value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
          </label>
          <p className="uw-note">Zapisujemy opis, adres strony, element, wersję strony i — jeśli podasz — e‑mail. Szczegóły w polityce prywatności.</p>
        </>) : (
          <p className="uw-note">Zapisujemy opis, adres strony, element i wersję strony — bez danych osobowych. Jeśli chcesz odpowiedź, napisz na <a href={MAILTO}>{LEGAL.email}</a>.</p>
        )}
        {!UWAGI_ENABLED && <p className="uw-err" role="alert">Wysyłanie uwag jest teraz wyłączone.</p>}
        {err && <p className="uw-err" role="alert">{err}</p>}
        <div className="uw-act">
          <button type="button" className="btn ghost" onClick={close}>Anuluj</button>
          <button type="submit" className="btn" disabled={busy || !UWAGI_ENABLED}>{busy ? "Wysyłanie…" : "Wyślij uwagę"}</button>
        </div>
      </form>
    </dialog>
  );
}

/** Przycisk w stopce: uwaga do całej strony. */
export function UwagaLink({ className = "text-muted" }: { className?: string }) {
  return <button type="button" className={`uw-link ${className}`} onClick={() => zglosUwage()}>Zgłoś uwagę</button>;
}
