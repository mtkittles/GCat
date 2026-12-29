"use client";
import Link from "next/link";
import { useState } from "react";
import { api, ApiError, loginGithub } from "@/lib/edytor/client";
import { joinFile, splitFile } from "@/lib/edytor/plik";
import { cofnijSprawdzenie, dataKrotka, dzis, odcisk, poSprawdzeniu } from "@/lib/odcisk";
import type { SprawdzenieProps } from "./Sprawdzenie";

type Krok = { k: "czeka" } | { k: "zapis" } | { k: "gotowe"; data: string | null } | { k: "blad"; t: string; login?: boolean };

/**
 * Data sprawdzenia z telefonu (audyt, paczka 7b): przycisk czyta plik z repozytorium, sprawdza, czy to ta sama treść, którą widać na
 * stronie, i dopisuje datę z odciskiem. Zapis idzie tą samą drogą co edytor (gałąź tresci/…, PR, scalenie).
 */
export default function SprawdzeniePanel({ plik, tytul, s, nast }: SprawdzenieProps) {
  const [krok, setKrok] = useState<Krok>({ k: "czeka" });
  const data = krok.k === "gotowe" ? krok.data : s.sprawdzono ?? null;
  const zapisz = async (oznacz: boolean) => {
    setKrok({ k: "zapis" });
    try {
      const f = await api.plik(plik), p = splitFile(f.text);
      if (oznacz && odcisk(p.body, (p.data.sources ?? []) as { id: string; loc?: string }[]) !== s.dane) {
        setKrok({ k: "blad", t: "Artykuł ma już nowszą wersję niż ta strona. Odśwież stronę za 2–3 minuty i sprawdź go jeszcze raz." });
        return;
      }
      const dzien = dzis();
      await api.zapisz([{ path: plik, text: joinFile(p, oznacz ? poSprawdzeniu(p.data, p.body, dzien) : cofnijSprawdzenie(p.data)) }], `${oznacz ? "Sprawdzony" : "Cofnięte sprawdzenie"}: ${tytul}`, { [plik]: f.sha });
      setKrok({ k: "gotowe", data: oznacz ? dzien : null });
    } catch (e) {
      setKrok({ k: "blad", t: e instanceof Error ? e.message : String(e), login: e instanceof ApiError && !!e.data.login });
    }
  };
  const zajety = krok.k === "zapis";
  return (
    <section className="spr" aria-labelledby="spr-t">
      <h2 id="spr-t">{data ? `Sprawdzono ${dataKrotka(data)}` : "Do sprawdzenia"}</h2>
      <p>
        {data ? "Poprawka języka zostawia datę. Zmiana liczby, wzoru, programu albo źródła przywraca artykuł do sprawdzenia."
          : s.zmienionyPo && krok.k !== "gotowe" ? `Artykuł był sprawdzony ${dataKrotka(s.zmienionyPo)}. Potem zmieniły się w nim liczby, wzory, programy albo źródła.`
          : "Porównaj liczby, wzory, programy i rysunki ze źródłami. Po oznaczeniu w miejscu napisu „szkic” stanie dzisiejsza data."}
      </p>
      <div className="spr-akcje">
        {data
          ? <button type="button" className="btn ghost" disabled={zajety} onClick={() => zapisz(false)}>{zajety ? "Zapisuję…" : "Cofnij sprawdzenie"}</button>
          : <button type="button" className="btn" disabled={zajety} onClick={() => zapisz(true)}>{zajety ? "Zapisuję…" : "Oznacz jako sprawdzony"}</button>}
        {krok.k === "blad" && krok.login && <button type="button" className="btn ghost" onClick={async () => { await loginGithub(); setKrok({ k: "czeka" }); }}>Zaloguj przez GitHub</button>}
        {nast && <Link href={nast.href} className="spr-nast">Następny: {nast.tytul}</Link>}
      </div>
      <p role="status" className={krok.k === "blad" ? "spr-blad" : "spr-info"}>{krok.k === "gotowe" ? "Zapisane. Strona pokaże zmianę za 2–3 minuty." : krok.k === "blad" ? krok.t : ""}</p>
    </section>
  );
}
