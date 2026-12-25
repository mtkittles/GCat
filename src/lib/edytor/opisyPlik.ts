import { Document } from "yaml";
import { opisySchema, type OpisyPlik } from "@/lib/mdx/schema";
import { splitFile } from "./plik";

/** Plik opisów rysunku: zapis zawsze w tej samej postaci, żeby porównanie wersji pokazywało tylko zmienione teksty. */
export const opisyPath = (id: string) => `content/opisy/${id}.yaml`;
export const opisyYaml = (d: OpisyPlik): string => new Document({ id: d.id, tytul: d.tytul, teksty: d.teksty.map(({ bylo, jest }) => ({ bylo, jest })) }).toString({ lineWidth: 0 });
export function czytajOpisy(text: string): OpisyPlik | null { const r = opisySchema.safeParse(splitFile(text, "yaml").data); return r.success ? r.data : null; }
