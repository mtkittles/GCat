"use client";
import dynamic from "next/dynamic";

/*
  Rysunki kart hasła ładowane osobnym fragmentem JS dopiero, gdy karta się pokaże (SEO-08 cz. 2).
  Domyślny widok słownika to spis haseł bez kart — wcześniej każdy wpis do /slownik ciągnął cały rejestr rysunków
  (wszystkie figs-*.tsx) i rysownik.
*/
export const DiagramLazy = dynamic(() => import("./DiagramById"), { ssr: false });
export const RysLazy = dynamic(() => import("@/components/rys/Rys"), { ssr: false });
export const RysSlugLazy = dynamic(() => import("./RysBySlug"), { ssr: false });
