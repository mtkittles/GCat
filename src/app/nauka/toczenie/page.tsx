import TrackPage from "@/components/lesson/TrackPage";
import { tracks } from "@/lib/course";
import { meta } from "@/lib/seo";
export const metadata = meta({ tytul: "Nauka: toczenie — GCat", opis: `Ścieżka toczenia: ${tracks.toczenie.blurb.replace(/\.$/, "")} — lekcje z przykładami i ćwiczeniami w symulatorze.`, sciezka: "/nauka/toczenie" });
export default function Page() { return <TrackPage track="toczenie" />; }
