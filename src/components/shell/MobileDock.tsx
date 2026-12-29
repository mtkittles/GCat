"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useState, type CSSProperties } from "react";
import { Drawer } from "vaul";
import { ChevronRight, Ellipsis } from "lucide-react";
import StatusLed from "@/components/tactile/StatusLed";
import ShellKeys from "./ShellKeys";
import AreaTree from "@/components/obszary/AreaTree";
import { OBSZAR_ICO } from "@/components/obszary/icons";
import { COMMON, DOCK, MORE, isActive } from "./nav";
import { CZEKAJ } from "@/lib/ui/wyjscie";
import { useTactileFeedback } from "@/lib/ui/useTactileFeedback";
import { setObszar, useObszar } from "@/lib/ui/prefs";
import { OBSZAR, OBSZARY, treeOf, type TechData } from "@/lib/obszary";

/*
  Telefon (< 768 px): pływający dok z czterema działami i „Więcej”. „Więcej” otwiera dolny arkusz Vaul
  (zamykany przeciągnięciem w dół) z pozostałymi działami, motywem, dźwiękiem pulpitu i kontem.
  Klasa bottom-nav zostaje — symulator na telefonie chowa po niej dok (ma własny pasek sekcji).
  Przewijanie w dół chowa dok (więcej miejsca na treść), przewinięcie w górę, góra i koniec strony go pokazują.
*/

/** Dok schowany przy przewijaniu w dół; widoczny po przewinięciu w górę, na górze i na końcu strony. */
function useHideOnScroll() {
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    let last = window.scrollY, acc = 0, raf = 0;
    const tick = () => {
      raf = 0;
      const y = window.scrollY, dy = y - last; last = y;
      const atEnd = y + window.innerHeight >= document.documentElement.scrollHeight - 24;
      if (y < 64 || atEnd) { acc = 0; setHidden(false); return; }
      // skok (powrót do miejsca na stronie) to nie przewijanie palcem: pasek zostaje, jaki był
      if (Math.abs(dy) > window.innerHeight * 0.5) { acc = 0; return; }
      // próg kilku pikseli: drganie palca i odbicie Safari nie przełączają doku
      acc = Math.sign(dy) === Math.sign(acc) ? acc + dy : dy;
      if (acc > 12) setHidden(true);
      else if (acc < -8) setHidden(false);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(tick); };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); if (raf) cancelAnimationFrame(raf); };
  }, []);
  return [hidden, setHidden] as const;
}
export default function MobileDock({ tech }: { tech: TechData }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const feedback = useTactileFeedback();
  const obszar = useObszar();
  const nodes = useMemo(() => treeOf(obszar, tech), [obszar, tech]);
  // wybrana zakładka świeci od dotknięcia, nie dopiero po wczytaniu strony; gdyby strona nie przyszła, wybór wraca
  const [cel, setCel] = useState<number | null>(null);
  useEffect(() => { if (cel === null) return; const t = window.setTimeout(() => setCel(null), CZEKAJ); return () => clearTimeout(t); }, [cel]);
  const moreOn = MORE.some((m) => isActive(path, m.href)) || isActive(path, "/konto");

  // wskaźnik pod zakładką: otwarty arkusz albo dział spoza doku stoi przy „Więcej”
  const dock = cel ?? DOCK.findIndex((t) => isActive(path, t.href)), akt = open ? DOCK.length : dock >= 0 ? dock : moreOn ? DOCK.length : -1;
  const [hidden, setHidden] = useHideOnScroll();
  const [prev, setPrev] = useState(path);
  if (prev !== path) { setPrev(path); setCel(null); if (open) setOpen(false); if (hidden) setHidden(false); }
  // bezpiecznik po zmianie strony: gdyby blokada przewijania z arkusza (position: fixed na <body>) została, zdejmij ją
  useEffect(() => {
    const b = document.body.style;
    if (b.position === "fixed") { b.removeProperty("position"); b.top = b.left = b.right = b.height = ""; }
    if (getComputedStyle(document.body).pointerEvents === "none") b.pointerEvents = "";
  }, [path]);

  return (
    <Drawer.Root noBodyStyles open={open} onOpenChange={setOpen}>
      <nav className="bottom-nav dock" data-hidden={hidden && !open ? "" : undefined} aria-label="Nawigacja mobilna"
        onFocusCapture={() => setHidden(false)}>
        <i aria-hidden className="dock-wsk" style={{ "--i": Math.max(0, akt) } as CSSProperties} data-brak={akt < 0 ? "" : undefined} />
        {DOCK.map((t, i) => {
          const on = isActive(path, t.href), sw = dock === i;
          const Icon = t.icon;
          return (
            <Link key={t.href} href={t.href} aria-current={on ? "page" : undefined} className={`dock-key${sw ? " is-active" : ""}`} data-gasnie={on && !sw ? "" : undefined}
              onClick={(e) => { feedback(0.7); if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !on) setCel(i); }}>
              <Icon aria-hidden />
              <span>{t.short ?? t.label}</span>
            </Link>
          );
        })}
        <Drawer.Trigger className={`dock-key${moreOn || open ? " is-active" : ""}`} onClick={() => feedback(0.7)}>
          <Ellipsis aria-hidden />
          <span>Więcej</span>
        </Drawer.Trigger>
      </nav>

      <Drawer.Portal>
        <Drawer.Overlay className="vd-overlay" />
        <Drawer.Content className="vd vd-bottom" aria-describedby={undefined}>
          <div className="vd-handle" aria-hidden />
          <Drawer.Title className="vd-title">Więcej</Drawer.Title>
          <div className="vd-areas" role="group" aria-label="Obszar nauki">
            {OBSZARY.map((k) => {
              const o = OBSZAR[k];
              const Icon = OBSZAR_ICO[k];
              return (
                <button key={k} type="button" className={`vd-area${o.soon ? " is-soon" : ""}`} aria-pressed={obszar === k} aria-label={`${o.title}${o.soon ? " (wkrótce)" : ""}`} onClick={() => { feedback(0.5); setObszar(k); }}>
                  <Icon className="vd-area-ico" />
                  <span>{o.rail}</span>
                </button>
              );
            })}
          </div>
          <div className="vd-tree">
            <p className="vd-tree-t">
              {OBSZAR[obszar].href
                ? <Link href={OBSZAR[obszar].href!} onClick={() => setOpen(false)}>{OBSZAR[obszar].title}<ChevronRight aria-hidden /></Link>
                : <span>{OBSZAR[obszar].title} — plan działu w przygotowaniu</span>}
            </p>
            <AreaTree key={obszar} nodes={nodes} path={path} label={OBSZAR[obszar].title} onGo={() => setOpen(false)} />
          </div>
          <ul className="more-list">
            {COMMON.map((m) => {
              const on = isActive(path, m.href);
              const Icon = m.icon;
              return (
                <li key={m.href}>
                  <Link href={m.href} aria-current={on ? "page" : undefined} onClick={() => setOpen(false)}>
                    <Icon aria-hidden />
                    <span>{m.label}</span>
                    {on ? <StatusLed state="on" pulse={false} /> : <ChevronRight aria-hidden className="more-chev" />}
                  </Link>
                </li>
              );
            })}
          </ul>
          <ShellKeys labels />
        </Drawer.Content>
      </Drawer.Portal>
    </Drawer.Root>
  );
}
