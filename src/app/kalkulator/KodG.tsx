"use client";
import { toast } from "sonner";
import { Copy } from "lucide-react";
import GcodeLine from "@/components/pulpit/gcodeTokens";

/** Gotowy fragment G-kodu z kolorami ruchu i przyciskiem kopiowania (toast). */
export function CodeOut({ text, stale, brak }: { text: string; stale?: boolean; brak?: string }) {
  const copy = async () => {
    if (stale) return;
    try { await navigator.clipboard.writeText(text); toast.success("Skopiowano blok G-kodu"); }
    catch { toast.error("Przeglądarka nie pozwoliła skopiować — zaznacz tekst ręcznie."); }
  };
  return (
    <div className={`codeout cb${stale ? " is-stale" : ""}`}>
      <div className="cb-bar"><span>Blok G-kodu · Fanuc</span>
        <button type="button" className="cd-copy" disabled={stale} aria-disabled={stale} onClick={copy}><Copy aria-hidden /> Kopiuj blok G-kodu</button>
      </div>
      {stale
        ? <pre tabIndex={0} className="calc-code">{brak ?? "Popraw zaznaczone pola — wynik nie jest aktualny."}</pre>
        : <pre tabIndex={0} className="calc-code">{text.split("\n").map((l, i) => <code key={i}><GcodeLine raw={l} /></code>)}</pre>}
    </div>
  );
}
