import Link from "next/link";
import PageHead from "@/components/ui/PageHead";

import { meta } from "@/lib/seo";
export const metadata = meta({
  tytul: "GCat Labs — krótkie doświadczenia z G-kodem",
  opis: "Krótkie doświadczenia: zmieniasz jedną wartość i od razu widzisz skutek na torze narzędzia.",
  sciezka: "/labs",
});

/* GCat Labs (pakiet I): podmarka doświadczeń. Kolejność z audytu produktu 01.12.2026. */
const LABS = [
  { href: "/labs/r10", title: "R10: obrys a tor środka", lead: "Naroże R10, frez Ø6 albo Ø10 — jaki promień łuku wpisać bez korekcji.", ready: true },
  { title: "G90 a G91", lead: "Ten sam program w wymiarach bezwzględnych i przyrostowych." },
  { title: "G96 z limitem obrotów", lead: "Stała prędkość skrawania przy malejącej średnicy." },
  { title: "Wejście po helisie", lead: "Średnica helisy, skok i korekta posuwu." },
  { title: "Chropowatość z naroża płytki", lead: "Posuw i promień naroża a teoretyczna wysokość nierówności." },
];

export default function Page() {
  return (
    <div className="grid gap-6">
      <PageHead title="GCat Labs" lead="Krótkie doświadczenia: zmieniasz jedną wartość i od razu widzisz skutek na torze narzędzia." />
      <ul className="labs-list">
        {LABS.map((l) => (
          <li key={l.title} className={`labs-card${l.ready ? "" : " is-soon"}`}>
            {l.ready && l.href
              ? <Link href={l.href}><b>{l.title}</b><span>{l.lead}</span></Link>
              : <div><b>{l.title}</b><span>{l.lead}</span><em>wkrótce</em></div>}
          </li>
        ))}
      </ul>
    </div>
  );
}
