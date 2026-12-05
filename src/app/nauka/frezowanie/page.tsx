import TrackPage from "@/components/lesson/TrackPage";
import { tracks } from "@/lib/course";
import { meta } from "@/lib/seo";
export const metadata = meta({ tytul: "Nauka: frezowanie — GCat", opis: `Ścieżka frezowania: ${tracks.frezowanie.blurb.replace(/\.$/, "")} — lekcje z przykładami i ćwiczeniami w symulatorze.`, sciezka: "/nauka/frezowanie" });
export default function Page() { return <TrackPage track="frezowanie" />; }
