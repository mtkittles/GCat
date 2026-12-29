"use client";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";

/*
  Strona główna: modele z artykułów do poruszania na miejscu (wybór Łukasza 2026-12-16: pole tolerancji i rzutowanie).
  Kod modelu i three.js ładują się dopiero, gdy sekcja zbliża się do ekranu; na raz jest jeden model.
*/
const Pole = dynamic(() => import("@/components/tolerancje3d/Tolerancja3D"), { ssr: false });
const Rzuty = dynamic(() => import("@/components/rzuty/Rzuty3D"), { ssr: false });
const MODELE = [
  { k: "pole", tab: "Pole tolerancji", h: "Pole tolerancji płaskości", p: "Znak płaskości z liczbą 0,05 to dwie równoległe płaszczyzny odległe o 0,05 mm. Cała powierzchnia musi się między nimi zmieścić.", zrob: ["Zwiększ odchyłkę, aż powierzchnia wyjdzie z pola.", "Zmień pochylenie: płaskość się nie zmieni.", "Naciśnij „Odtwórz” i zobacz wykres pomiaru."], href: "/pomiar/tolerancje-geometryczne/tolerancje-ksztaltu", link: "Tolerancje kształtu" },
  { k: "rzuty", tab: "Rzutowanie", h: "Skąd na rysunku biorą się rzuty", p: "Klocek zsuwa się po misce albo po kopule. Od tego zależy, po której stronie rysunku leży widok z góry i z boku.", zrob: ["Przesuń klocek i zobacz, który rzut powstaje.", "Przełącz pierwszy i trzeci kąt.", "Porównaj oba arkusze."], href: "/pomiar/czytanie-rysunku/rzutowanie-pierwszy-i-trzeci-kat", link: "Pierwszy i trzeci kąt" },
] as const;
export default function ModeleZywe() {
  const box = useRef<HTMLDivElement>(null), [blisko, setBlisko] = useState(false), [k, setK] = useState<(typeof MODELE)[number]["k"]>("pole"), m = MODELE.find((x) => x.k === k)!;
  useEffect(() => {
    const el = box.current; if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setBlisko(true); io.disconnect(); } }, { rootMargin: "300px" });
    io.observe(el); return () => io.disconnect();
  }, []);
  return (
    <div ref={box} className="mz">
      <div className="mz-txt">
        <div className="mz-tab" role="group" aria-label="Model">{MODELE.map((x) => <button key={x.k} type="button" aria-pressed={x.k === k} onClick={() => setK(x.k)}>{x.tab}</button>)}</div>
        <h3>{m.h}</h3>
        <p>{m.p}</p>
        <ol>{m.zrob.map((z) => <li key={z}>{z}</li>)}</ol>
        <Link href={m.href} className="h3-link">{m.link} <ArrowRight aria-hidden /></Link>
      </div>
      <div className="mz-mod">{blisko && (k === "pole" ? <Pole rodzaj="plaskosc" /> : <Rzuty />)}</div>
    </div>
  );
}
