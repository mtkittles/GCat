"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Moon, Pause, Sun, User, Wind, Volume2, VolumeX } from "lucide-react";
import { PrzelacznikZnak } from "@/components/Przelacznik";
import StatusLed from "@/components/tactile/StatusLed";
import Tip, { TipProvider } from "./Tip";
import { KONTA_WLACZONE } from "@/lib/funkcje";

const KONTO_ETYKIETA = KONTA_WLACZONE ? "Konto" : "Twój postęp";
import { setHapticOn, setRuchOn, setSoundOn, useHapticOn, useRuchOn, useSoundOn, useTheme } from "@/lib/ui/prefs";
import { toggleTheme } from "@/lib/ui/themeSwitch";
import { useTactileFeedback } from "@/lib/ui/useTactileFeedback";

/* Klawisze pulpitu: motyw, dźwięk pulpitu, ruch, (telefon) wibracje, konto. Komputer — w górnym pasku, telefon — w arkuszu „Więcej”. Przełączniki z diodą stanu. */
export default function ShellKeys({ tipSide = "top", labels }: { tipSide?: "top" | "right" | "bottom"; labels?: boolean }) {
  const theme = useTheme();
  const sound = useSoundOn();
  const haptic = useHapticOn();
  const ruch = useRuchOn();
  const feedback = useTactileFeedback();
  const path = usePathname();
  const acct = path === "/konto" || path.startsWith("/konto/");
  const dark = theme === "dark";

  return (
    <TipProvider>
    <div className={`keys${labels ? " has-labels" : ""}`}>
      <Tip side={tipSide} label={dark ? "Jasny motyw" : "Ciemny motyw"}>
        <button type="button" className="key" aria-label={dark ? "Włącz jasny motyw" : "Włącz ciemny motyw"}
          onClick={(e) => { feedback(); toggleTheme(e.currentTarget); }}>
          {dark ? <Moon aria-hidden /> : <Sun aria-hidden />}
          {labels && <span>{dark ? "Ciemny" : "Jasny"}</span>}
        </button>
      </Tip>
      <Tip side={tipSide} label={sound ? "Dźwięk pulpitu: wł." : "Dźwięk pulpitu: wył."}>
        <button type="button" className="key" role="switch" aria-checked={sound} aria-label="Dźwięk pulpitu"
          onClick={() => { setSoundOn(!sound); if (!sound) requestAnimationFrame(() => feedback()); }}>
          {labels ? <><PrzelacznikZnak maly on={sound} /><span>Dźwięk</span></> : <>{sound ? <Volume2 aria-hidden /> : <VolumeX aria-hidden />}<StatusLed state={sound ? "on" : "idle"} pulse={false} className="key-led" /></>}
        </button>
      </Tip>
      <Tip side={tipSide} label={ruch ? "Ruch na stronie: wł." : "Ruch na stronie: wył."}>
        <button type="button" className="key" role="switch" aria-checked={ruch} aria-label="Ruch na stronie"
          onClick={() => { feedback(); setRuchOn(!ruch); }}>
          {labels ? <><PrzelacznikZnak maly on={ruch} /><span>Ruch</span></> : <>{ruch ? <Wind aria-hidden /> : <Pause aria-hidden />}<StatusLed state={ruch ? "on" : "idle"} pulse={false} className="key-led" /></>}
        </button>
      </Tip>
      {labels && (
        // wibracje — tylko w arkuszu „Więcej” na telefonie (na komputerze nie działają)
        <button type="button" className="key" role="switch" aria-checked={haptic} aria-label="Wibracje przycisków"
          onClick={() => { setHapticOn(!haptic); if (!haptic) requestAnimationFrame(() => feedback()); }}>
          <PrzelacznikZnak maly on={haptic} /><span>Wibracje</span>
        </button>
      )}
      <Tip side={tipSide} label={KONTO_ETYKIETA}>
        <Link href="/konto" className="key" aria-label={KONTO_ETYKIETA} aria-current={acct ? "page" : undefined}>
          <User aria-hidden />
          {labels && <span>{KONTO_ETYKIETA}</span>}
        </Link>
      </Tip>
    </div>
    </TipProvider>
  );
}
