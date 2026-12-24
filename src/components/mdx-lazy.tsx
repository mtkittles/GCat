"use client";
import dynamic from "next/dynamic";

/*
  Ciężkie bloki treści ładowane osobnym fragmentem JS (SEO-08). Importowane statycznie w mapie MDX
  (`src/lib/mdx/components.tsx`, komponent serwerowy) trafiały do JS każdej strony karty i artykułu —
  KaTeX (suwaki wzoru) i three.js (model narzędzia), ok. 490 KiB, także tam, gdzie bloku nie ma.
  `next/dynamic` dzieli kod tylko w komponencie klienta (docs Next: lazy-loading), stąd ten plik.
  SSR zostaje włączony — HTML strony bez zmian, fragment JS dociąga się tylko na stronie z blokiem.
*/
export const WzorSuwakiLazy = dynamic(() => import("./WzorSuwaki"));
export const Narzedzie3DLazy = dynamic(() => import("./narzedzie3d/Narzedzie3D"));
/** Kalkulatory łuku (KaTeX przez `tex`) — tylko na kartach G02/G03 i w lekcjach z blokiem kalkulatora. */
export const ArcCalcLazy = dynamic(() => import("./ArcCalc"));
export const RijCalcLazy = dynamic(() => import("./RijCalc"));
/** Materiały (macierz grup ISO) i dekoder płytek/oprawek — dane tylko na stronach, które ich używają. */
export const FragmentMaterialuLazy = dynamic(() => import("./materialy/FragmentMaterialu"));
export const WyborMaterialuLazy = dynamic(() => import("./materialy/WyborMaterialu"));
export const DekoderIsoLazy = dynamic(() => import("./DekoderISO"));
/** Widżet stałej prędkości skrawania (G96) w lekcji — KaTeX tylko w lekcji, która go ma (SEO-08 cz. 2). */
export const CssWidgetLazy = dynamic(() => import("./lesson/CssWidget"));
/** Symulator w treści: silnik, narzędzia i pasek przełączników (ok. 330 KiB) tylko na stronie, która ma program do odtworzenia. */
export const SimClientLazy = dynamic(() => import("./simulator/SimClient"));
/** Lekcja: zadanie „dopisz do programu” (edytor i symulator) oraz przykład sterowany przewijaniem (parser i walidator). */
export const ProgramTaskLazy = dynamic(() => import("./lesson/ProgramTask"));
export const WorkedStoryLazy = dynamic(() => import("./lesson/WorkedStory"));
