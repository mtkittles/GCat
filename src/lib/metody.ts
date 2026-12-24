/*
  Atlas metod obróbki ubytkowej (raport 01–09, F2b1, lekcja 1.2): 15 metod skrawania oraz EDM i ECM.
  Ruchy i mechanizmy według Zaleskiego i Matuszaka (2016); strony przy metodach. Tam, gdzie źródła różnią się
  kinematyką (honowanie), atlas pokazuje układ z tego podręcznika. Schematy: `components/technologia/schematy-metod.tsx`.
*/
export type Galaz = "wiorowa" | "scierna" | "erozyjna";
export const GALEZIE: { id: Galaz; nazwa: string; rodzic: string; opis: string }[] = [
  { id: "wiorowa", nazwa: "Obróbka wiórowa", rodzic: "Skrawanie", opis: "Ostrza o znanym kształcie i liczbie oddzielają wióry." },
  { id: "scierna", nazwa: "Obróbka ścierna", rodzic: "Skrawanie", opis: "Rolę ostrzy pełnią ziarna ścierne o przypadkowym kształcie." },
  { id: "erozyjna", nazwa: "Obróbka erozyjna", rodzic: "Inne metody ubytkowe", opis: "Materiał ubywa bez udziału ostrza." },
];

export interface Metoda {
  id: string; nazwa: string; en: string; galaz: Galaz;
  /** co oddziela materiał */
  usuwa: string;
  /** kto i jak wykonuje ruch główny (przy erozji: ruch elektrody) oraz posuwowy */
  glowny: string; posuw: string;
  narzedzie: string; obrabiarka: string; przyklad: string;
  /** na co patrzeć na schemacie */
  patrz: string;
  /** istniejąca karta w dziale Narzędzia */
  karta?: string;
  /** własna lekcja w dziale Podstawy */
  lekcja?: string;
  /** strony w podręczniku Zaleski, Matuszak 2016 */
  str: string;
}

export const METODY: Metoda[] = [
  { id: "toczenie", nazwa: "Toczenie", en: "Turning", galaz: "wiorowa", usuwa: "krawędź noża", glowny: "obrót przedmiotu", posuw: "nóż, tu wzdłuż osi", narzedzie: "nóż tokarski", obrabiarka: "tokarka", przyklad: "czop wałka", patrz: "Pręt się obraca, a za ostrzem zostaje mniejsza średnica.", karta: "narzedzia/noz-tokarski-zewnetrzny", lekcja: "podstawy/toczenie", str: "62–69" },
  { id: "frezowanie", nazwa: "Frezowanie", en: "Milling", galaz: "wiorowa", usuwa: "kolejne ostrza freza", glowny: "obrót freza", posuw: "przedmiot albo frez, zależnie od obrabiarki", narzedzie: "frez", obrabiarka: "frezarka, centrum obróbkowe", przyklad: "płaszczyzna, rowek, kieszeń", patrz: "Frez przesuwa się w poprzek własnej osi i zostawia niższy poziom.", karta: "narzedzia/rodzaje-frezow", lekcja: "podstawy/frezowanie", str: "86–98" },
  { id: "wiercenie", nazwa: "Wiercenie", en: "Drilling", galaz: "wiorowa", usuwa: "krawędzie główne wiertła i ścin", glowny: "obrót wiertła, a na tokarce przedmiotu", posuw: "wzdłuż osi wiertła", narzedzie: "wiertło", obrabiarka: "wiertarka, centrum obróbkowe, tokarka", przyklad: "otwór pod gwint", patrz: "Otwór powstaje w pełnym materiale.", karta: "narzedzia/wiertlo-krete", str: "77–82" },
  { id: "powiercanie", nazwa: "Powiercanie", en: "Drilling to enlarge a hole", galaz: "wiorowa", usuwa: "zewnętrzne odcinki krawędzi wiertła", glowny: "obrót wiertła", posuw: "wzdłuż osi wiertła", narzedzie: "wiertło większe od otworu", obrabiarka: "wiertarka, centrum obróbkowe, tokarka", przyklad: "powiększenie wcześniej wywierconego otworu", patrz: "Otwór już jest. Środek wiertła trafia w pustą przestrzeń.", str: "77–79" },
  { id: "rozwiercanie", nazwa: "Rozwiercanie", en: "Reaming", galaz: "wiorowa", usuwa: "kilka ostrzy rozwiertaka", glowny: "obrót rozwiertaka", posuw: "wzdłuż osi rozwiertaka", narzedzie: "rozwiertak", obrabiarka: "wiertarka, centrum obróbkowe, tokarka", przyklad: "otwór pod kołek", patrz: "Z gotowego otworu znika cienka warstwa. Na schemacie jest pogrubiona.", karta: "narzedzia/rozwiertak", str: "83–86" },
  { id: "wytaczanie", nazwa: "Wytaczanie", en: "Boring", galaz: "wiorowa", usuwa: "krawędź płytki na wytaczadle", glowny: "obrót wytaczadła, a na tokarce przedmiotu", posuw: "wzdłuż osi otworu", narzedzie: "wytaczadło albo nóż wewnętrzny", obrabiarka: "wytaczarka, centrum obróbkowe, tokarka", przyklad: "otwór pod łożysko", patrz: "Jedno ostrze krąży po ściance istniejącego otworu.", karta: "narzedzia/wytaczadlo", str: "62–69" },
  { id: "poglebianie", nazwa: "Pogłębianie", en: "Counterboring, countersinking", galaz: "wiorowa", usuwa: "krawędzie czołowe pogłębiacza", glowny: "obrót pogłębiacza", posuw: "wzdłuż osi otworu", narzedzie: "pogłębiacz walcowy albo stożkowy", obrabiarka: "wiertarka, centrum obróbkowe", przyklad: "gniazdo pod łeb śruby", patrz: "Czop prowadzi narzędzie w otworze. Poszerza się tylko jego początek.", str: "82–83" },
  { id: "gwintowanie", nazwa: "Gwintowanie gwintownikiem", en: "Tapping", galaz: "wiorowa", usuwa: "kolejne zęby gwintownika", glowny: "obrót gwintownika", posuw: "jeden skok gwintu na obrót", narzedzie: "gwintownik", obrabiarka: "wiertarka, centrum obróbkowe, tokarka", przyklad: "otwór M10", patrz: "Zęby nakroju stopniowo pogłębiają zarys gwintu.", karta: "narzedzia/gwintownik", str: "153–156" },
  { id: "przeciaganie", nazwa: "Przeciąganie", en: "Broaching", galaz: "wiorowa", usuwa: "kolejne, coraz wyższe zęby", glowny: "prostoliniowy ruch przeciągacza", posuw: "nie ma, zastępuje go wzrost wysokości zębów", narzedzie: "przeciągacz", obrabiarka: "przeciągarka", przyklad: "otwór wielowypustowy w dużej serii", patrz: "Otwór rośnie po przejściu każdego zęba, w jednym przejściu narzędzia.", str: "73–77" },
  { id: "dlutowanie", nazwa: "Dłutowanie", en: "Slotting", galaz: "wiorowa", usuwa: "krawędź noża dłutowniczego", glowny: "pionowe skoki noża", posuw: "przedmiot, po każdym skoku", narzedzie: "nóż dłutowniczy", obrabiarka: "dłutownica", przyklad: "rowek wpustowy w piaście", patrz: "Nóż skrawa w suwie roboczym. Powrotny jest jałowy.", str: "69–72" },
  { id: "struganie", nazwa: "Struganie", en: "Shaping, planing", galaz: "wiorowa", usuwa: "krawędź noża strugarskiego", glowny: "poziome skoki noża (poprzeczne) albo stołu z przedmiotem (wzdłużne)", posuw: "po każdym skoku, w poprzek suwu", narzedzie: "nóż strugarski", obrabiarka: "strugarka", przyklad: "długa płaszczyzna, rowek", patrz: "Schemat pokazuje odmianę poprzeczną: nóż wykonuje skoki, przedmiot się przesuwa.", str: "72–73" },
  { id: "szlifowanie", nazwa: "Szlifowanie", en: "Grinding", galaz: "scierna", usuwa: "ziarna związane w ściernicy", glowny: "obrót ściernicy", posuw: "przedmiot, ściernica albo oba naraz", narzedzie: "ściernica", obrabiarka: "szlifierka", przyklad: "hartowany czop, płaszczyzna", patrz: "Pod ściernicą ubywa cienka warstwa. Na schemacie jest pogrubiona.", str: "122–127" },
  { id: "honowanie", nazwa: "Honowanie (gładzenie)", en: "Honing", galaz: "scierna", usuwa: "ziarna osełek dociskanych do otworu", glowny: "obrót głowicy", posuw: "ruch głowicy tam i z powrotem wzdłuż osi", narzedzie: "głowica z osełkami", obrabiarka: "honownica", przyklad: "tuleja cylindra silnika", patrz: "Obrót i skok razem zostawiają krzyżujące się ślady.", str: "134–135" },
  { id: "docieranie", nazwa: "Docieranie", en: "Lapping", galaz: "scierna", usuwa: "luźne ziarna w zawiesinie albo paście", glowny: "obrót docieraka", posuw: "przedmiot przesuwa się po docieraku pod dociskiem", narzedzie: "docierak i zawiesina ścierna", obrabiarka: "docierarka", przyklad: "pierścień uszczelnienia mechanicznego", patrz: "Ziarna nie są związane. Toczą się i ślizgają między powierzchniami.", str: "137–138" },
  { id: "dogladzanie", nazwa: "Dogładzanie oscylacyjne", en: "Superfinishing", galaz: "scierna", usuwa: "drobne ziarna osełki", glowny: "obrót przedmiotu i krótkie, szybkie oscylacje osełki", posuw: "osełka wzdłuż wałka", narzedzie: "drobnoziarnista osełka", obrabiarka: "dogładzarka albo przystawka", przyklad: "czop wału korbowego", patrz: "Osełka drga krótkim skokiem, a czop się obraca.", str: "135–137" },
  { id: "edm", nazwa: "Drążenie elektroerozyjne (EDM)", en: "Electrical discharge machining", galaz: "erozyjna", usuwa: "wyładowania elektryczne topią i odparowują metal", glowny: "nie ma ruchu skrawania", posuw: "elektroda zagłębia się i utrzymuje szczelinę", narzedzie: "elektroda robocza", obrabiarka: "drążarka elektroerozyjna", przyklad: "wnęka o złożonym kształcie", patrz: "Iskry przeskakują przez szczelinę z dielektrykiem. Elektroda nie dotyka przedmiotu.", str: "140–143" },
  { id: "ecm", nazwa: "Obróbka elektrochemiczna (ECM)", en: "Electrochemical machining", galaz: "erozyjna", usuwa: "metal rozpuszcza się anodowo w elektrolicie", glowny: "nie ma ruchu skrawania", posuw: "elektroda zagłębia się i utrzymuje szczelinę", narzedzie: "elektroda robocza (katoda)", obrabiarka: "obrabiarka elektrochemiczna", przyklad: "usuwanie zadziorów", patrz: "Elektrolit płynie przez szczelinę i unosi rozpuszczony metal.", str: "143–146" },
];

export const metoda = (id: string) => METODY.find((m) => m.id === id)!;
export const wGalezi = (g: Galaz) => METODY.filter((m) => m.galaz === g);

/* ---------- geometria schematów (px rysunku); testy w tests/podstawy.test.ts ---------- */
export type Pkt = [number, number];
/** Zarys otworu [promień, y] po przejściu narzędzia ze stożkiem `tip` i wierzchołkiem na `yb`; r0 — otwór wstępny. */
export function dziura(R: number, tip: number, yb: number, yT: number, yB: number, r0 = 0): Pkt[] {
  const yk = yb - tip, y0 = yb - (tip * r0) / R;
  const r = (y: number) => (y <= yk ? R : y < y0 ? ((yb - y) / tip) * R : r0);
  const ys = [yT, yk, y0, yB].filter((y) => y >= yT && y <= yB).sort((a, b) => a - b).filter((y, i, a) => i === 0 || y - a[i - 1] > 1e-6);
  const out: Pkt[] = [];
  for (const y of ys) { out.push([r(y), y]); if (r(y) < 1e-6) break; }
  return out;
}

/** Przeciągacz: promień (połowa wysokości) zęba i oraz promień otworu w miejscu x, gdy pierwszy ząb jest w x1. */
export const PRZECIAGACZ = { zeby: 10, podzialka: 26, r0: 16, przyrost: 1.6 };
export const rZeba = (i: number) => PRZECIAGACZ.r0 + PRZECIAGACZ.przyrost * (i + 1);
export function rPrzeciagniety(x: number, x1: number): number {
  const n = Math.floor((x1 - x) / PRZECIAGACZ.podzialka);
  return n < 0 ? PRZECIAGACZ.r0 : rZeba(Math.min(n, PRZECIAGACZ.zeby - 1));
}

/** Gwintownik: zarys w spoczynku względem ścianki, bo na obrót narzędzie schodzi o skok P. */
export const GWINT = { P: 8, R: 19, r: 15 };
export function rGwintu(y: number, yb: number): number {
  const { P, R, r } = GWINT, u = (((y % P) + P) % P) / P;
  const zarys = R - (R - r) * Math.abs(2 * u - 1);
  return Math.max(r, Math.min(zarys, r - 2 + (yb - y) * 0.3));
}

/** Suw noża przy dłutowaniu i struganiu: numer suwu, czy roboczy, położenie 0…1 wzdłuż suwu, posuw 0…1 po powrocie. */
export function suw(u: number, n: number, roboczy = 0.55): { nr: number; roboczy: boolean; s: number; posuw: number } {
  const v = Math.min(u, 1 - 1e-9) * n, nr = Math.floor(v), f = v - nr;
  if (f < roboczy) return { nr, roboczy: true, s: f / roboczy, posuw: 0 };
  const p = 0.88; // powrót, potem przesunięcie przedmiotu
  return f < p ? { nr, roboczy: false, s: 1 - (f - roboczy) / (p - roboczy), posuw: 0 } : { nr, roboczy: false, s: 0, posuw: (f - p) / (1 - p) };
}
