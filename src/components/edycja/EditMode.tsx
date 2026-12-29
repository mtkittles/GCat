"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSyncExternalStore, type RefObject } from "react";
import { editStore, editTarget, panelUrl, type Kolekcja } from "@/lib/edycja";
import { PrzelacznikZnak } from "@/components/Przelacznik";
import { useAdmin } from "@/lib/edytor/admin";

export const useEditMode = () => useSyncExternalStore(editStore.subscribe, editStore.get, () => false);

const Pencil = () => (
  <svg viewBox="0 0 20 20" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M4 16l.8-3.4L13.6 3.8a1.6 1.6 0 0 1 2.3 0l.3.3a1.6 1.6 0 0 1 0 2.3L7.4 15.2z" /><path d="M12.4 5l2.6 2.6" /></svg>
);

/** „Edytuj” przy jednym wpisie (hasło, rysunek). Widoczny tylko w trybie edycji. */
export function EditLink({ kolekcja, slug, label = "Edytuj" }: { kolekcja: Kolekcja; slug: string; label?: string }) {
  const on = useEditMode();
  const admin = useAdmin();
  if (!on || admin !== "yes") return null;
  const href = kolekcja === "slownik" ? `/edytor/slownik/${encodeURIComponent(slug)}` : panelUrl(kolekcja, slug);
  return <a className="edit-link" href={href}><Pencil />{label}</a>;
}

/** „Edytuj rysunek” pod rysunkiem w treści karty (tryb edycji): edytor karty otwiera ten rysunek w rysowniku. */
export function FigEdit({ kind, id }: { kind: "diagram" | "rys"; id: string }) {
  const on = useEditMode();
  const admin = useAdmin();
  const path = usePathname() ?? "";
  const m = path.match(/^\/kody\/([^/]+)\/?$/);
  if (!on || admin !== "yes" || !m) return null;
  return <a className="edit-link fig-edit" href={`/edytor/kody/${m[1]}?rysunek=${kind}:${encodeURIComponent(id)}`}><Pencil />Edytuj rysunek</a>;
}

/** „Edytuj opisy” w pasku rysunku (tryb edycji): teksty rysunku z kodu, src/lib/opisy.ts. Rysunki z rysownika i składane z danych go nie mają. */
export function EdytujOpisy({ pasek }: { pasek: RefObject<HTMLElement | null> }) {
  const on = useEditMode();
  const admin = useAdmin();
  const path = usePathname() ?? "";
  const id = useSyncExternalStore(nic, () => pasek.current?.closest("[data-opisy]")?.getAttribute("data-opisy") ?? "", () => "");
  if (!on || admin !== "yes" || !id || path.startsWith("/edytor")) return null;
  return <a className="fig-nb is-opisy" href={`/edytor/rysunki/${id}`} target="_blank" rel="noreferrer" aria-label="Edytuj opisy rysunku" title="Edytuj opisy rysunku"><Pencil /></a>;
}
const nic = () => () => {};

/** Pasek trybu edycji: przy dolnej krawędzi każdej strony serwisu, tylko gdy tryb jest włączony i przeglądarka należy do właściciela. */
export function EditBar() {
  const on = useEditMode();
  const admin = useAdmin();
  const path = usePathname() ?? "/";
  if (!on || admin !== "yes" || path.startsWith("/keystatic") || path.startsWith("/rysownik") || path.startsWith("/edytor")) return null;
  const target = editTarget(path);
  return (
    <aside className="edit-bar" aria-label="Tryb edycji">
      <span className="edit-bar-on">Tryb edycji</span>
      {target
        ? <a className="edit-bar-main" href={target.href}><Pencil />{target.label}</a>
        : <span className="edit-bar-note">{path === "/edycja" ? "włączony" : "tej strony nie ma jeszcze w panelu"}</span>}
      <Link href="/edytor" className="edit-bar-desk">Edytor</Link>
      <Link href="/rysownik" className="edit-bar-desk">Rysownik</Link>
      <Link href="/edycja">Pulpit</Link>
      <button type="button" onClick={() => editStore.set(false)} aria-label="Wyłącz tryb edycji" title="Wyłącz tryb edycji">×</button>
    </aside>
  );
}

/** Przełącznik na stronie /edycja. */
export function EditSwitch() {
  const on = useEditMode();
  return (
    <button type="button" role="switch" aria-checked={on} className="edit-switch" onClick={() => editStore.set(!on)}>
      <PrzelacznikZnak on={on} />
      <span>{on ? "Tryb edycji jest włączony w tej przeglądarce" : "Włącz tryb edycji w tej przeglądarce"}</span>
    </button>
  );
}
