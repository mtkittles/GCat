"use client";
import Link from "next/link";
import { useEffect, useMemo, useRef, useSyncExternalStore, type ReactNode } from "react";
import type { ArtListy } from "@/lib/technologia";
import { levelName, OBROBKA_LABEL, TYP_LABEL, type Obrobka } from "@/lib/technologia-etykiety";
import { useProAccess } from "./useProAccess";
import { ArrowRight } from "lucide-react";

/*
  Lista artykułów działu z filtrami: obróbka i poziom — listy rozwijane (2026-12-14, zamiast rzędów przycisków). Artykuły Pro widzi tylko konto redakcji i plan Pro.
  Wybór żyje w adresie (?obrobka=toczenie&poziom=1): działa odnośnik, odświeżenie i powrót z artykułu (raport 01–09, próba T21).
  Dział z `filtr: obrabiarka` (Narzędzia) nazywa ten sam wybór obrabiarką z przykładów: wiertło na liście „na frezarce” nie jest wtedy „frezowaniem”.
  Miniatury (rysunki) renderuje strona na serwerze i podaje gotowe (`thumbs`).
*/
const OBR: Obrobka[] = ["frezowanie", "toczenie", "wiercenie"];

const NA: Record<Obrobka, string> = { frezowanie: "na frezarce", toczenie: "na tokarce", wiercenie: "wiercenie otworów" };

const subs = new Set<() => void>();
const sluchaj = (cb: () => void) => { subs.add(cb); window.addEventListener("popstate", cb); return () => { subs.delete(cb); window.removeEventListener("popstate", cb); }; };
function zapisz(z: Record<string, string | number | null>) {
  const p = new URLSearchParams(window.location.search);
  for (const [k, v] of Object.entries(z)) if (v === null) p.delete(k); else p.set(k, String(v));
  const s = p.toString();
  window.history.replaceState(window.history.state, "", `${window.location.pathname}${s ? `?${s}` : ""}${window.location.hash}`);
  subs.forEach((cb) => cb());
}

const norm = (n: number) => `${n} ${n === 1 ? "norma" : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20) ? "normy" : "norm"}`;

export interface Grupa { tytul: string; artykuly: string[] }

export default function TechDzialList({ arts, thumbs, grupy = [], filtr = "metoda" }: { arts: ArtListy[]; thumbs: Record<string, ReactNode>; grupy?: Grupa[]; filtr?: "metoda" | "obrabiarka" }) {
  const naz = filtr === "obrabiarka" ? NA : OBROBKA_LABEL;
  const pro = useProAccess();
  const all = useMemo(() => arts.filter((a) => a.plan === "free" || pro), [arts, pro]);
  const q = new URLSearchParams(useSyncExternalStore(sluchaj, () => window.location.search, () => ""));
  const obr = OBR.find((o) => o === q.get("obrobka")) ?? null;
  const lvl = ([1, 2, 3] as const).find((l) => String(l) === q.get("poziom")) ?? null;
  const setObr = (o: Obrobka | null) => zapisz({ obrobka: o });
  const setLvl = (l: 1 | 2 | 3 | null) => zapisz({ poziom: l });
  // odnośnik „szkic” z artykułu (#szkic) rozwija wyjaśnienie: nawigacja w aplikacji nie otwiera <details> sama
  const szkic = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const otworz = () => { if (window.location.hash === "#szkic" && szkic.current) { szkic.current.open = true; szkic.current.scrollIntoView({ block: "center" }); } };
    otworz(); window.addEventListener("hashchange", otworz);
    return () => window.removeEventListener("hashchange", otworz);
  }, []);
  const shown = all.filter((a) => (!obr || a.obrobka.includes(obr)) && (!lvl || a.poziom === lvl));
  const nObr = (o: Obrobka) => all.filter((a) => a.obrobka.includes(o) && (!lvl || a.poziom === lvl)).length;
  const nLvl = (l: 1 | 2 | 3) => all.filter((a) => a.poziom === l && (!obr || a.obrobka.includes(obr))).length;
  const lista = (xs: ArtListy[]) => (
    <ul className="tech-list">
      {xs.map((a) => (
        <li key={a.key}>
          <Link href={a.href} className="tech-row" aria-labelledby={`t-${a.slug}`} aria-describedby={`o-${a.slug}`}>
            {thumbs[a.key]}
            <span className="tech-row-txt">
              <span className="tech-k">{TYP_LABEL[a.typ]}{a.plan === "pro" ? " · Pro" : ""}{a.model3d ? " · model 3D" : ""}{a.stan === "szkic" ? " · szkic" : ""}</span>
              <b id={`t-${a.slug}`}>{a.title}</b>
              <span className="tech-row-short" id={`o-${a.slug}`}>{a.short}</span>
              <span className="tech-row-meta">{levelName(a.poziom)} · {a.obrobka.map((o) => naz[o]).join(", ")} · {a.minutes} min{a.normy.length ? ` · ${norm(a.normy.length)}` : ""}</span>
              <span className="tech-row-go">Czytaj<ArrowRight aria-hidden /></span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
  return (
    <div className="grid gap-4">
      {all.length > 1 && (
        <div className="tech-filters" role="group" aria-label="Filtry">
          <label className="tech-sel">
            <span>{filtr === "obrabiarka" ? "Przykłady" : "Obróbka"}</span>
            <select value={obr ?? ""} onChange={(e) => setObr((e.target.value || null) as Obrobka | null)}>
              <option value="">{filtr === "obrabiarka" ? "wszystkie" : "każda"} ({all.filter((a) => !lvl || a.poziom === lvl).length})</option>
              {OBR.map((o) => <option key={o} value={o} disabled={!nObr(o) && obr !== o}>{naz[o]} ({nObr(o)})</option>)}
            </select>
          </label>
          <label className="tech-sel">
            <span>Poziom</span>
            <select value={lvl ?? ""} onChange={(e) => setLvl(e.target.value ? (+e.target.value as 1 | 2 | 3) : null)}>
              <option value="">każdy ({all.filter((a) => !obr || a.obrobka.includes(obr)).length})</option>
              {([1, 2, 3] as const).map((l) => <option key={l} value={l} disabled={!nLvl(l) && lvl !== l}>{levelName(l)} ({nLvl(l)})</option>)}
            </select>
          </label>
          {(obr || lvl) && <button type="button" className="tech-sel-clear" onClick={() => zapisz({ obrobka: null, poziom: null })}>Wyczyść</button>}
          <p className="tech-ile" role="status">Wyświetlono {shown.length} z {all.length}</p>
        </div>
      )}
      {all.some((a) => a.stan === "szkic") && (
        <details className="tech-szkic" ref={szkic}>
          <summary>Co znaczy „szkic”?</summary>
          <p id="szkic">Artykuł jest kompletny i podaje źródła, ale autor nie zakończył jeszcze sprawdzania tekstu, źródeł i rysunków. Po sprawdzeniu w miejscu napisu pojawia się data. Gdy później zmieni się liczba, wzór, program albo źródło, artykuł wraca do sprawdzenia. Nastawy do obrabiarki bierz zawsze z katalogu narzędzia i instrukcji sterowania.</p>
        </details>
      )}
      {grupy.length === 0 ? lista(shown) : (() => {
        const w = new Set(grupy.flatMap((g) => g.artykuly));
        const reszta = shown.filter((a) => !w.has(a.key));
        return [...grupy.map((g) => ({ tytul: g.tytul, arts: g.artykuly.flatMap((k) => shown.filter((a) => a.key === k)) })), { tytul: "Pozostałe", arts: reszta }]
          .filter((g) => g.arts.length > 0)
          .map((g) => (
            <section key={g.tytul} className="tech-grupa" aria-labelledby={`g-${g.tytul}`}>
              <h2 id={`g-${g.tytul}`} className="tech-grupa-t">{g.tytul}</h2>
              {lista(g.arts)}
            </section>
          ));
      })()}
      {all.length > 0 && shown.length === 0 && <p className="text-muted">Brak artykułów dla wybranych filtrów.</p>}
    </div>
  );
}
