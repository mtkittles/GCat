/*
  Diagnostyka problemów skrawania (raport 01–09, 07.L10): od objawu przez pytania do najbliższej kontroli.
  Treść kontroli streszcza lekcje działu Proces skrawania i do nich odsyła; nowe twierdzenia techniczne trzymamy w lekcjach.
  Stan: obróbka, objaw, odpowiedzi (tylko na bieżącej ścieżce) i wyniki kontroli. Zapis w sessionStorage, czyli do zamknięcia karty.
*/
export type Obrobka = "t" | "f";
type Tekst = string | { t: string; f: string };
export const tekst = (x: Tekst, o: Obrobka) => (typeof x === "string" ? x : x[o]);

export interface Kontrola { id: string; co: string; dlaczego: string; link: [string, string] }
export interface Opcja { id: string; t: string; dalej?: string; kontrole?: string[] }
export interface Pytanie { id: string; t: Tekst; pomoc?: Tekst; brak: string; opcje: Opcja[] }
export interface Objaw { id: string; t: string; ryzyko?: boolean; start: Tekst; pytania: Pytanie[] }

const L = "/technologia/proces/";
export const KONTROLE: Record<string, Kontrola> = {
  posuw: { id: "posuw", co: "Porównaj rozstaw śladów z posuwem", dlaczego: "Ślad naroża albo ostrza powtarza się co jeden posuw. Taki ślad wynika z geometrii, a nie z drgań.", link: ["/technologia/plytki-iso/ksztalt-i-promien-naroza#wzór-i-przykład", "Kształt i promień naroża"] },
  drgania: { id: "drgania", co: "Ustal, co zmieniło się w układzie i gdzie są ślady", dlaczego: "Regularne ślady o innym rozstawie niż posuw mogą pochodzić z drgań. Sam rozstaw nie rozstrzyga, który to mechanizm.", link: [`${L}drgania#kontrola`, "Drgania: najpierw kontrola"] },
  wysieg: { id: "wysieg", co: "Porównaj wysięg, oprawkę i podparcie z poprzednim ustawieniem", dlaczego: "Dłuższy wysięg i słabsze podparcie zmniejszają sztywność, więc to samo obciążenie daje większe ugięcie.", link: [`${L}sily-skrawania#wysieg`, "Siły skrawania: wysięg"] },
  podatnosc: { id: "podatnosc", co: "Sprawdź sztywność w miejscu śladów: cienka ścianka, długi wałek, podparcie", dlaczego: "Gdy objaw jest tylko w jednym miejscu, przyczyna często leży w podatności części w tym miejscu, a nie w narzędziu.", link: [`${L}drgania#kieszen`, "Drgania: frezowanie kieszeni"] },
  ostrze: { id: "ostrze", co: "Obejrzyj ostrze po zatrzymaniu i porównaj je ze zdjęciem odniesienia", dlaczego: "Zużyte albo wykruszone ostrze zmienia siły i ślad na powierzchni.", link: [`${L}zuzycie-ostrza#formy-zużycia`, "Zużycie ostrza: co widać na ostrzu"] },
  wior: { id: "wior", co: "Sprawdź drogę wióra: czy wiór trze albo uderza o obrobioną powierzchnię", dlaczego: "Pojedyncze rysy często zostawia wiór, który wraca na powierzchnię.", link: [`${L}wior#atlas`, "Rodzaje wiórów: atlas"] },
  narost: { id: "narost", co: "Obejrzyj krawędź w powiększeniu przed czyszczeniem: osad czy ubytek", dlaczego: "Narost zmienia kształt krawędzi, a gdy się odrywa, może wyrwać kawałek ostrza.", link: [`${L}tarcie-i-narost#atlas`, "Narost a zużycie"] },
  narostWarunki: { id: "narostWarunki", co: "Sprawdź prędkość skrawania i ostrość krawędzi w zakresie producenta", dlaczego: "Narost zależy od materiału, prędkości i geometrii krawędzi.", link: [`${L}tarcie-i-narost#warunki`, "Kiedy narost powstaje"] },
  metoda: { id: "metoda", co: "Sprawdź metodę pomiaru: przyrząd, przekrój i temperaturę części", dlaczego: "Zanim przypiszesz zmianę procesowi, upewnij się, że pomiary są porównywalne.", link: [`${L}cieplo-i-temperatura#wymiar`, "Ciepło a wymiar"] },
  korekcje: { id: "korekcje", co: "Sprawdź historię korekcji, wymian płytki i zmian zamocowania", dlaczego: "Skok wymiaru zwykle wiąże się z jedną zmianą. Powiąż ją z numerami części.", link: [`${L}zuzycie-ostrza#trend`, "Zużycie a wymiar: trend"] },
  temperatura: { id: "temperatura", co: "Sprawdź wpływ temperatury maszyny i części, na przykład po przerwie", dlaczego: "Nagrzewanie i stygnięcie zmieniają wymiar stopniowo, podobnie jak zużycie.", link: [`${L}cieplo-i-temperatura#wymiar`, "Ciepło a wymiar"] },
  trend: { id: "trend", co: "Porównaj stan krawędzi ze zdjęciem odniesienia i z czasem skrawania", dlaczego: "Zużycie przesuwa wymiar stopniowo. Szerokość pasma nie daje jednak gotowej korekcji.", link: [`${L}zuzycie-ostrza#trend`, "Reaguj na trend"] },
  gdzieZuzycie: { id: "gdzieZuzycie", co: "Ustal, na której powierzchni jest zużycie", dlaczego: "Przyłożenie, krater i karb mają różne przyczyny, więc wymagają innych kontroli.", link: [`${L}zuzycie-ostrza#formy-zużycia`, "Formy zużycia"] },
  kryterium: { id: "kryterium", co: "Sprawdź czas skrawania i kryterium wymiany krawędzi", dlaczego: "Szybkie zużycie oceniasz względem czasu z próby i przyjętego kryterium, a nie względem wrażenia.", link: [`${L}trwalosc-ostrza#detale`, "Ile części zrobi krawędź"] },
  parametry: { id: "parametry", co: "Porównaj prędkość, posuw i gatunek z zaleceniem producenta dla tej postaci zużycia", dlaczego: "Każda postać zużycia ma inne typowe przyczyny.", link: [`${L}zuzycie-ostrza#kontrola`, "Od objawu do kontroli"] },
  gniazdo: { id: "gniazdo", co: "Po zabezpieczeniu stanowiska sprawdź gniazdo, osadzenie płytki i bicie", dlaczego: "Gdy pęka jedno ostrze, a pozostałe są zdrowe, przyczyną bywa osadzenie albo bicie, a nie posuw.", link: ["/technologia/mocowanie/bicie-i-wysieg", "Bicie i wysięg"] },
  przerwy: { id: "przerwy", co: "Sprawdź przerwy w skrawaniu: wejścia, otwory, rowki i naskórek", dlaczego: "Uderzenia przy wejściu w materiał obciążają krawędź udarowo.", link: [`${L}zuzycie-ostrza#kontrola`, "Od objawu do kontroli"] },
  lamacz: { id: "lamacz", co: "Sprawdź, czy posuw i głębokość mieszczą się w zakresie pracy łamacza", dlaczego: "Poza zakresem łamacza wiór nie łamie się i owija wokół części albo narzędzia.", link: [`${L}wior#kształt-wióra-przy-toczeniu`, "Kształt wióra przy toczeniu"] },
  odprowadzanie: { id: "odprowadzanie", co: "Sprawdź drogę odprowadzania wiórów: ciecz, powietrze i kierunek toru", dlaczego: "Wiór, który zostaje w kieszeni albo w otworze, jest skrawany ponownie i niszczy powierzchnię.", link: [`${L}chlodzenie#frezowanie`, "Chłodzenie przy frezowaniu"] },
  atlasWior: { id: "atlasWior", co: "Zbierz wióry po zatrzymaniu i porównaj je z atlasem", dlaczego: "Postać wióra pokazuje, czy łamacz pracuje w swoim zakresie.", link: [`${L}wior#atlas`, "Atlas wiórów"] },
  rejestr: { id: "rejestr", co: "Sprawdź rejestr kontroli cieczy: stężenie, pH i co zmieniło się przy uzupełnieniu", dlaczego: "Zmiana zwykle zaczyna się od jednej dolewki albo nowej partii.", link: [`${L}kontrola-cieczy#objawy`, "Co mówi ciecz"] },
  karta: { id: "karta", co: "Porównaj ciecz z kartą produktu i zaleceniem producenta", dlaczego: "O działaniach decyduje producent cieczy. Zapach nie jest podstawą do dodawania środków chemicznych.", link: [`${L}kontrola-cieczy#kontrola`, "Kontrola co tydzień"] },
};

const nw = (kontrole: string[]): Opcja => ({ id: "nw", t: "Nie wiem", kontrole });
export const OBJAWY: Objaw[] = [
  { id: "powierzchnia", t: "Na powierzchni są fale lub rysy", start: "regularne", pytania: [
    { id: "regularne", t: "Ślady są regularne czy pojedyncze?", brak: "wygląd śladów w świetle skośnym i pod lupą", opcje: [{ id: "reg", t: "Regularne", dalej: "rozstaw" }, { id: "poj", t: "Pojedyncze", kontrole: ["wior", "narost", "ostrze"] }, nw(["ostrze", "drgania"])] },
    { id: "rozstaw", t: { t: "Czy rozstaw śladów jest równy posuwowi na obrót?", f: "Czy rozstaw śladów jest równy posuwowi na ostrze albo na obrót?" }, pomoc: "Zmierz odległość kilku śladów lupą ze skalą i podziel przez ich liczbę.", brak: "rozstaw śladów", opcje: [{ id: "tak", t: "Tak", kontrole: ["posuw", "ostrze"] }, { id: "nie", t: "Nie", kontrole: ["drgania", "wysieg", "ostrze"] }, nw(["posuw", "drgania"])] },
  ] },
  { id: "wymiar", t: "Wymiar zmienia się w serii", start: "przebieg", pytania: [
    { id: "przebieg", t: "Wymiar zmienił się skokiem czy narasta stopniowo?", brak: "wyniki kolejnych części z numerami", opcje: [{ id: "skok", t: "Skokiem", dalej: "zmiana" }, { id: "trend", t: "Stopniowo", dalej: "porownywalne" }, nw(["metoda", "korekcje"])] },
    { id: "zmiana", t: "Czy w tym miejscu serii była korekcja, wymiana płytki albo zmiana zamocowania?", brak: "historia zmian na stanowisku", opcje: [{ id: "tak", t: "Tak", kontrole: ["korekcje", "metoda"] }, { id: "nie", t: "Nie", kontrole: ["metoda", "gniazdo", "ostrze"] }, nw(["korekcje", "metoda"])] },
    { id: "porownywalne", t: "Czy pomiary wykonano tą samą metodą, w tym samym przekroju i w podobnej temperaturze?", brak: "warunki pomiaru", opcje: [{ id: "tak", t: "Tak", kontrole: ["korekcje", "trend", "temperatura"] }, { id: "nie", t: "Nie", kontrole: ["metoda"] }, nw(["metoda", "korekcje", "trend"])] },
  ] },
  { id: "drgania", t: "Obróbka jest głośniejsza, pojawiły się drgania", ryzyko: true, start: "gdzie", pytania: [
    { id: "gdzie", t: "Drgania są w całym przejściu czy w jednym miejscu?", brak: "miejsce, w którym pojawiają się drgania", opcje: [{ id: "cale", t: "W całym przejściu", dalej: "zmiana" }, { id: "miejsce", t: "W jednym miejscu", kontrole: ["podatnosc", "drgania"] }, nw(["drgania", "wysieg"])] },
    { id: "zmiana", t: "Czy zmieniono wysięg, oprawkę albo narzędzie?", brak: "porównanie z poprzednim ustawieniem", opcje: [{ id: "tak", t: "Tak", kontrole: ["wysieg", "gniazdo", "drgania"] }, { id: "nie", t: "Nie", kontrole: ["ostrze", "drgania", "wysieg"] }, nw(["wysieg", "ostrze", "drgania"])] },
  ] },
  { id: "zuzycie", t: "Ostrze szybko się zużywa", start: "gdzie", pytania: [
    { id: "gdzie", t: "Na której powierzchni widać zużycie?", pomoc: "Oglądaj po zatrzymaniu, w powiększeniu i przed czyszczeniem.", brak: "zdjęcie krawędzi ze skalą", opcje: [{ id: "przylozenie", t: "Pasmo na przyłożeniu", kontrole: ["kryterium", "parametry"] }, { id: "krater", t: "Krater na natarciu", kontrole: ["parametry", "kryterium"] }, { id: "karb", t: "Karb na linii głębokości", kontrole: ["parametry", "przerwy"] }, nw(["gdzieZuzycie", "kryterium"])] },
  ] },
  { id: "wykruszenie", t: "Krawędź się wykrusza", ryzyko: true, start: "ile", pytania: [
    { id: "ile", t: "Wykruszone jest jedno ostrze czy kilka?", pomoc: { t: "Porównaj kolejne krawędzie płytki.", f: "Porównaj wszystkie ostrza freza." }, brak: "stan pozostałych ostrzy", opcje: [{ id: "jedno", t: "Jedno", kontrole: ["gniazdo", "przerwy"] }, { id: "kilka", t: "Kilka", kontrole: ["przerwy", "wysieg", "narost"] }, nw(["ostrze", "gniazdo"])] },
  ] },
  { id: "wiory", t: "Wióry owijają się lub zalegają", start: { t: "dlugi", f: "zalega" }, pytania: [
    { id: "dlugi", t: "Czy wiór jest długi i owija się wokół części albo narzędzia?", pomoc: "Wiór usuwaj po zatrzymaniu maszyny, narzędziem, nie gołą ręką.", brak: "postać wióra", opcje: [{ id: "tak", t: "Tak", kontrole: ["lamacz", "atlasWior"] }, { id: "nie", t: "Nie, wióry zalegają w otworze", kontrole: ["odprowadzanie", "lamacz"] }, nw(["atlasWior", "lamacz"])] },
    { id: "zalega", t: "Czy wióry zalegają w kieszeni albo w rowku?", pomoc: "Wióry usuwaj po zatrzymaniu maszyny, narzędziem, nie gołą ręką.", brak: "miejsce, w którym zostają wióry", opcje: [{ id: "tak", t: "Tak", kontrole: ["odprowadzanie", "atlasWior"] }, { id: "nie", t: "Nie, owijają się na frezie", kontrole: ["atlasWior", "narost"] }, nw(["atlasWior", "odprowadzanie"])] },
  ] },
  { id: "osad", t: "Na krawędzi widać przyklejony materiał", start: "rodzaj", pytania: [
    { id: "rodzaj", t: "Czy to osad na krawędzi, czy ubytek materiału ostrza?", pomoc: "Obejrzyj krawędź i powierzchnię natarcia w powiększeniu przed czyszczeniem.", brak: "widok krawędzi w powiększeniu", opcje: [{ id: "osad", t: "Osad", kontrole: ["narostWarunki", "narost"] }, { id: "ubytek", t: "Ubytek", kontrole: ["gdzieZuzycie", "ostrze"] }, nw(["narost"])] },
  ] },
  { id: "ciecz", t: "Ciecz się pieni, jest osad albo zapach", start: "co", pytania: [
    { id: "co", t: "Co zmieniło się przy ostatnim uzupełnieniu zbiornika?", brak: "zapis ostatniego uzupełnienia", opcje: [{ id: "partia", t: "Nowa partia lub inny koncentrat", kontrole: ["karta", "rejestr"] }, { id: "dolewka", t: "Dolewka bez pomiaru stężenia", kontrole: ["rejestr", "karta"] }, { id: "nic", t: "Nic się nie zmieniło", kontrole: ["rejestr", "karta"] }, nw(["rejestr"])] },
  ] },
];

export type Wynik = "potwierdzone" | "wykluczone" | "brak";
export interface Stan { o?: Obrobka; objaw?: string; odp: Record<string, string>; wyniki: Record<string, Wynik> }
export const PUSTY: Stan = { odp: {}, wyniki: {} };
export const objaw = (id?: string) => OBJAWY.find((x) => x.id === id);

/** Ścieżka pytań wynikająca z odpowiedzi; kończy się na pytaniu bez odpowiedzi albo na opcji z kontrolami. */
export function sciezka(s: Stan) {
  const ob = objaw(s.objaw), o = s.o;
  if (!ob || !o) return { pytania: [] as Pytanie[], kontrole: null as string[] | null };
  const pytania: Pytanie[] = [];
  let id: string | undefined = tekst(ob.start, o);
  while (id) {
    const p = ob.pytania.find((x) => x.id === id)!;
    pytania.push(p);
    const op = p.opcje.find((x) => x.id === s.odp[p.id]);
    if (!op) return { pytania, kontrole: null };
    if (op.kontrole) return { pytania, kontrole: op.kontrole };
    id = op.dalej;
  }
  return { pytania, kontrole: null };
}

/** Odpowiedź na pytanie: usuwa odpowiedzi i wyniki kontroli, które nie pasują już do ścieżki. */
export function odpowiedz(s: Stan, pytanie: string, opcja: string): Stan {
  const n: Stan = { ...s, odp: { ...s.odp, [pytanie]: opcja } }, sc = sciezka(n), na = new Set(sc.pytania.map((p) => p.id));
  const odp = Object.fromEntries(Object.entries(n.odp).filter(([k]) => na.has(k))), k = new Set(sc.kontrole ?? []);
  return { ...n, odp, wyniki: Object.fromEntries(Object.entries(s.wyniki).filter(([id]) => k.has(id))) };
}
export const wybierz = (s: Stan, zmiana: Partial<Pick<Stan, "o" | "objaw">>): Stan => ({ ...s, ...zmiana, odp: {}, wyniki: {} });

/** Bieżąca kontrola, potwierdzona przyczyna i brakujące dane. */
export function wynik(s: Stan) {
  const sc = sciezka(s), lista = (sc.kontrole ?? []).map((id) => KONTROLE[id]);
  const potw = lista.find((k) => s.wyniki[k.id] === "potwierdzone"), biez = potw ? undefined : lista.find((k) => !s.wyniki[k.id]);
  const braki = sc.pytania.filter((p) => s.odp[p.id] === "nw").map((p) => p.brak).concat(lista.filter((k) => s.wyniki[k.id] === "brak").map((k) => k.co.toLowerCase()));
  return { gotowy: sc.kontrole !== null, lista, potw, biez, braki, nierozstrzygniete: sc.kontrole !== null && !potw && !biez };
}

/* ───────────── ćwiczenie 1: średnica wałka ───────────── */
export const WALEK = { nom: 30, tol: 0.02, wyniki: [30.004, 30.009, 30.014, 30.019] };
export function walek(w = WALEK) {
  const g = w.nom + w.tol, d = w.nom - w.tol, ost = w.wyniki[w.wyniki.length - 1];
  const kroki = w.wyniki.slice(1).map((x, i) => x - w.wyniki[i]);
  return { gorna: g, dolna: d, ostatni: ost, doGranicy: g - ost, przyrost: kroki.reduce((a, b) => a + b, 0) / kroki.length, rosnie: kroki.every((k) => k > 0) };
}

/* ───────────── ćwiczenie 2: ścianki kieszeni ───────────── */
export const SCIANKI = [{ id: "a", t: "ścianka A", g: 3 }, { id: "b", t: "ścianka B", g: 12 }, { id: "c", t: "ścianka C", g: 10 }, { id: "d", t: "ścianka D", g: 12 }];
export function kieszen(zazn: string[]) {
  if (!zazn.length) return null;
  const cienka = SCIANKI.filter((s) => s.g < 5).map((s) => s.id);
  if (zazn.length === SCIANKI.length) return "wszystkie" as const;
  if (zazn.every((z) => cienka.includes(z))) return "cienka" as const;
  return "czesc" as const;
}
