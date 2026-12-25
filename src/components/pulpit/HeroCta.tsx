"use client";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useProgress } from "@/lib/progress";
import { powrotDoLekcji } from "@/lib/powrot";
import { adresOstatni, useOstatni } from "@/lib/ostatni-artykul";
import type { ResumeLesson } from "./types";

/*
  Akcja pierwszego ekranu (decyzja Łukasza 2026-12-25, audyt): jeden główny przycisk dla wszystkich — symulator.
  Powrót do nauki to jeden wiersz pod nim, tylko dla osoby z historią: ostatnio otwarta lekcja albo następna po ukończonej
  (lib/powrot.ts), a gdy później był czytany artykuł Technologii lub Pomiaru — ten artykuł z sekcją (lib/ostatni-artykul.ts).
  Pierwsze ćwiczenie jest w „Od czego zacząć”. Przed hydratacją — widok gościa.
*/
export default function HeroCta({ lessons }: { lessons: ResumeLesson[] }) {
  const lek = powrotDoLekcji(lessons, useProgress()), art = useOstatni();
  const artykul = art && (!lek || art.t > lek.t);
  return (
    <div className="h3-cta">
      <div className="h3-actions">
        <Link href="/symulator" className="pill-btn is-primary">Otwórz symulator <ArrowRight aria-hidden /></Link>
      </div>
      {(artykul || lek) && (
        <p className="h3-paths">
          <span>{artykul || lek!.otwarta ? "Ostatnio:" : "Następna lekcja:"}</span>
          {artykul
            ? <Link href={adresOstatni(art)}>{art.title}{art.sekcja && `, ${art.sekcja}`}</Link>
            : <Link href={lek!.lekcja.href}>{lek!.lekcja.id} {lek!.lekcja.title}</Link>}
        </p>
      )}
    </div>
  );
}
