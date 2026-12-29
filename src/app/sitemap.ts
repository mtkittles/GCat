import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { KONTA_WLACZONE } from "@/lib/funkcje";
import { gcodes } from "@/lib/gcodes";
import { exercises, glossary } from "@/lib/content";
import { hasloHref } from "@/lib/glossaryIndex";
import { lessonHref, readyLessons } from "@/lib/course";
import { PROGRAMS } from "@/content/programy";
import { artHref, artsByTag, dzialHref, dzialy, publicArts, tagHref, tagi } from "@/lib/technologia";
import { wpisHref, wpisy } from "@/lib/labs";
import { lastmod } from "@/lib/lastmod";

export default function sitemap(): MetadataRoute.Sitemap {
  const u = (path: string, priority = 0.6, changeFrequency: "weekly" | "monthly" = "monthly") => ({ url: `${SITE_URL}${path}`, priority, changeFrequency });
  /** lastmod z gita (tylko przy pełnej historii — src/lib/lastmod.ts); bez daty pole pomijamy. */
  const lm = (file: string, fallback?: string) => {
    const d = lastmod(file) ?? fallback;
    return d ? { lastModified: d } : {};
  };
  return [
    u("/", 1, "weekly"),
    u("/nauka", 0.9, "weekly"), u("/nauka/frezowanie", 0.9), u("/nauka/toczenie", 0.9),
    u("/nauka/start", 0.8), u("/fiszki", 0.6), u("/labs", 0.6), u("/labs/r10", 0.6), ...(KONTA_WLACZONE ? [u("/konto/pro", 0.4)] : []), u("/bibliografia", 0.6, "weekly"), u("/regulamin", 0.3), u("/polityka-prywatnosci", 0.3),
    u("/kody", 0.9), u("/technologia", 0.8), u("/pomiar", 0.8), u("/symulator", 0.9), u("/zadania", 0.8), u("/programy", 0.8), u("/kalkulator", 0.7), u("/kalkulator/otwor-pod-gwint", 0.8), u("/kalkulator/czas-obrobki", 0.8), u("/kalkulator/pasowania", 0.8), u("/kalkulator/ugiecie", 0.7), u("/kalkulator/rozszerzalnosc", 0.7), u("/kalkulator/ciecz", 0.7), u("/kalkulator/ciecz/karta", 0.6), u("/kalkulator/trwalosc", 0.7), u("/slownik", 0.7),
    ...(["frezowanie", "toczenie"] as const).flatMap((t) => readyLessons(t).map((l) => u(lessonHref(t, l.slug!), 0.8))),
    ...gcodes.map((g) => ({ ...u(`/kody/${g.slug}`, 0.7), ...lm(`content/kody/${g.slug}.mdx`) })),
    ...glossary.map((g) => ({ ...u(hasloHref(g.anchor), 0.5), ...lm(`content/slownik/${g.anchor}.yaml`) })),
    ...exercises.map((e) => u(`/zadania/${e.slug}`, 0.6)),
    ...PROGRAMS.map((p) => u(`/programy/${p.slug}`, 0.6)),
    ...dzialy.map((d) => u(dzialHref(d.slug), 0.6)),
    ...publicArts.map((a) => ({ ...u(artHref(a), 0.7), ...lm(`content/technologia/${a.dzial}/${a.slug}.mdx`) })),
    ...tagi.filter((t) => artsByTag(t.slug).length > 1).map((t) => u(tagHref(t.slug), 0.4)),
    ...wpisy.map((w) => ({ ...u(wpisHref(w), 0.7), ...lm(`content/labs/${w.slug}.mdx`, w.data) })),
  ];
}
