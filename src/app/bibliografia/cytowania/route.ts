import { bibliografia } from "@/lib/bibliografia";

/* Co dokładnie potwierdza źródło w każdym miejscu. Osobny plik, bo waży tyle co cała lista, a potrzebny jest dopiero po rozwinięciu pozycji. */
export const dynamic = "force-static";
export const GET = () => Response.json(bibliografia().cytaty);
