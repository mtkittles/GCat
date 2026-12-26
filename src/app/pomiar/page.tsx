import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { IcoCube, IcoGdt, IcoMicrometer, IcoRough, IcoRoute, IcoRzuty } from "@/components/obszary/icons";
import { CaliperPreview, CmmPreview, FaiPreview, FitPreview, GdtPreview, RoughPreview, RzutPreview } from "@/components/obszary/previews-pomiar";
import { PositionZone } from "@/components/technologia/interaktywne-pomiar";
import BentoCards, { type BentoItem } from "@/components/ui/BentoCards";
import PageHead from "@/components/ui/PageHead";
import { meta } from "@/lib/seo";
import { artHref, artsObszaru, artsOf, artykulow, publicArts } from "@/lib/technologia";

export const metadata: Metadata = meta({
  tytul: "Pomiar i jakość w obróbce CNC — GCat",
  opis: "Czytanie rysunku, przyrządy pomiarowe, tolerancje geometryczne i chropowatość: artykuły po polsku ze źródłami i grafikami, które można przeciągać.",
  sciezka: "/pomiar",
});

/* /pomiar — trzeci obszar GCat (2026-12-16): działy Czytanie rysunku, Przyrządy pomiarowe, Tolerancje geometryczne i Chropowatość, pozostałe tematy planu jako karty „w przygotowaniu” (POMIAR_PLAN w lib/obszary.ts). */
const PLAN = "w przygotowaniu";
export default function PomiarPage() {
  const arts = artsObszaru("pomiar");
  const gdt = artsOf("tolerancje-geometryczne", publicArts), rys = artsOf("czytanie-rysunku", publicArts), chr = artsOf("chropowatosc", publicArts), prz = artsOf("przyrzady-pomiarowe", publicArts), poz = gdt.find((a) => a.slug === "tolerancje-polozenia");
  const karty: BentoItem[] = [
    { key: "gdt", big: true, href: "/pomiar/tolerancje-geometryczne", title: "Tolerancje geometryczne", icon: <IcoGdt />, pv: <GdtPreview />,
      short: "Ramka tolerancji i bazy, a potem kształt, kierunek, położenie, bicie i profil na modelach 3D.", chips: gdt.map((a) => a.title), foot: artykulow(gdt.length) },
    { key: "rysunek", href: "/pomiar/czytanie-rysunku", title: "Czytanie rysunku", icon: <IcoRzuty />, pv: <RzutPreview />,
      short: "Układ rzutów w metodzie pierwszego i trzeciego kąta.", foot: artykulow(rys.length) },
    { key: "przyrzady", href: "/pomiar/przyrzady-pomiarowe", title: "Przyrządy pomiarowe", icon: <IcoMicrometer />, pv: <CaliperPreview />,
      short: "Suwmiarka, mikrometr, czujnik, średnicówka i sprawdziany, z ćwiczeniem odczytu.", foot: artykulow(prz.length) },
    { key: "chropowatosc", href: "/pomiar/chropowatosc", title: "Chropowatość powierzchni", icon: <IcoRough />, pv: <RoughPreview />,
      short: "Igła, filtr i odcinek pomiarowy; co mówią Ra, Rz, Rsk i pozostałe parametry.", foot: artykulow(chr.length) },
    { key: "iso286", href: "/technologia/proces-technologiczny/tolerancje-iso-286", title: "Tolerancje i pasowania", icon: <IcoCube />, pv: <FitPreview />,
      short: "Klasy IT, odchyłki i pasowania ISO 286. Artykuł z działu Technologia.", foot: "czytaj" },
    { key: "cmm", soon: true, title: "Pomiar CMM", icon: <IcoCube />, pv: <CmmPreview />, short: "Układ współrzędnych z baz, punkty pomiarowe i raport.", foot: PLAN },
    { key: "fai", soon: true, title: "FAI: kontrola pierwszej sztuki", icon: <IcoRoute />, pv: <FaiPreview />, short: "Numeracja cech na rysunku i zapis wyników.", foot: PLAN },
  ];
  return (
    <div className="grid gap-6 tech">
      <PageHead title="Pomiar i jakość" count={artykulow(arts.length)}
        lead="Od odczytu rysunku, przez suwmiarkę, czujnik i sprawdziany, po tolerancje geometryczne i chropowatość. Kolejne tematy są w przygotowaniu." />
      <section aria-labelledby="pom-dzialy" className="grid gap-3">
        <h2 id="pom-dzialy" className="sr-only">Tematy</h2>
        <BentoCards items={karty} className="pom-karty" />
      </section>
      <section aria-labelledby="pom-proba" className="pom-proba">
        <div className="pom-proba-t">
          <h2 id="pom-proba" className="sec-h">Sprawdź otwór sam</h2>
          <p>Pomiar dał współrzędne osi otworu. Przeciągnij punkt i zobacz, kiedy otwór przestaje być zgodny z rysunkiem.</p>
          <p>Kwadrat pokazuje tolerancję ± w obu osiach, koło tolerancję pozycji. Koło przyjmuje więcej dobrych części.</p>
          {poz && <Link href={artHref(poz)} className="h3-link">Skąd bierze się ten wynik <ArrowRight aria-hidden /></Link>}
        </div>
        <PositionZone />
      </section>
    </div>
  );
}
