/* Data ostatniej zmiany pliku treści z historii git — `lastmod` w sitemap (SEO-14).
   Tylko przy pełnej historii: Vercel domyślnie klonuje płytko (--depth=10), a wtedy git podaje
   datę granicy klonu dla starszych plików, czyli datę fałszywą. W płytkim klonie zwracamy pustą mapę
   i sitemap nie podaje lastmod. Pełna historia na Vercel: zmienna VERCEL_DEEP_CLONE=true. */
import { execFileSync } from "node:child_process";

let cache: Map<string, string> | null = null;

function git(args: string[]): string {
  return execFileSync("git", ["-c", "core.quotepath=off", ...args], { encoding: "utf8", maxBuffer: 64 * 1024 * 1024, stdio: ["ignore", "pipe", "ignore"] });
}

/** Ścieżka pliku względem korzenia repo → data RRRR-MM-DD ostatniego commita, który go zmienił. */
export function lastmodMap(dirs: string[] = ["content"]): Map<string, string> {
  if (cache) return cache;
  const m = new Map<string, string>();
  try {
    if (git(["rev-parse", "--is-shallow-repository"]).trim() !== "false") return (cache = m);
    // Commity od najnowszego: pierwsza data przy pliku = ostatnia zmiana.
    return (cache = parseLog(git(["log", "--format=@%cs", "--name-only", "--no-renames", "--", ...dirs])));
  } catch {
    /* brak gita (np. archiwum bez .git) — bez lastmod */
  }
  return (cache = m);
}

/** Wyjście `git log --format=@%cs --name-only` (commity od najnowszego) → plik → data ostatniej zmiany. */
export function parseLog(out: string): Map<string, string> {
  const m = new Map<string, string>();
  let date = "";
  for (const line of out.split("\n")) {
    if (line.startsWith("@")) date = line.slice(1);
    else if (line && date && !m.has(line)) m.set(line, date);
  }
  return m;
}

export function lastmod(file: string): string | undefined {
  return lastmodMap().get(file);
}
