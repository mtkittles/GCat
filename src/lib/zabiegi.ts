import { dziura, type Pkt } from "./metody";

/*
  Lekcja 1.3 „Jak rozpoznać sposób obróbki?” (raport 01–09, F2b2). Wspólny korpus w przekroju: płaszczyzna, otwór ⌀62
  pod łożysko (odlany ⌀58, wytaczany) i otwór ⌀10 H7 pod kołek (wiercony ⌀9,8, rozwiercany). Wymiary: przykład GCat.
  Dwa różne otwory, bo wytaczanie i rozwiercanie tego samego otworu po kolei nie jest regułą.
*/
/** wymiary korpusu [mm], X od lewej krawędzi */
export const KORPUS = { dl: 130, wys: 40, naddatek: 3, lozysko: { x: 45, wstepny: 58, d: 62 }, kolek: { x: 108, wstepny: 9.8, d: 10 } };

/** skala i położenie rysunku; naddatek kołka i płaszczyzny pogrubione (promień rozwiertaka 12 px przy wiertle 10,2) */
export const RYS = { s: 2.4, x0: 24, yT: 104, yB: 200, nad: 7, rK0: 10.2, rK: 12 };
export const X = (mm: number) => RYS.x0 + RYS.s * mm;
export const R_LOZ0 = (KORPUS.lozysko.wstepny / 2) * RYS.s, R_LOZ = (KORPUS.lozysko.d / 2) * RYS.s;
/** promień głowicy frezowej ⌀63 [px] */
export const R_GLOW = 31.5 * RYS.s;

export type Zabieg = "frezowanie" | "wiercenie" | "wytaczanie" | "rozwiercanie";
export const ODPOWIEDZI: [Zabieg, string][] = [["frezowanie", "Frezowanie czołowe"], ["rozwiercanie", "Rozwiercanie"], ["wiercenie", "Wiercenie"], ["wytaczanie", "Wytaczanie"]];
export interface Sekwencja { id: Zabieg; widac: string; przed: string; krawedzie: string; ruch: string; wniosek: string }
export const SEKWENCJE: Sekwencja[] = [
  { id: "frezowanie", widac: "Obracająca się głowica przesuwa się nad górną powierzchnią korpusu.", przed: "płaska powierzchnia z naddatkiem", krawedzie: "kilka ostrzy na obwodzie i czole głowicy", ruch: "w poprzek osi narzędzia", wniosek: "Kolejne ostrza wchodzą w materiał i wychodzą z niego. Zostaje niższa płaszczyzna." },
  { id: "wiercenie", widac: "Obracające się narzędzie schodzi wzdłuż własnej osi w miejscu bez otworu.", przed: "pełny materiał", krawedzie: "dwie krawędzie na wierzchołku, od osi do obwodu", ruch: "wzdłuż osi narzędzia", wniosek: "W przekroju widać, że otwór powstaje od początku." },
  { id: "wytaczanie", widac: "Obracające się narzędzie z jedną płytką z boku schodzi w dużym otworze.", przed: "otwór odlany, ⌀58 mm", krawedzie: "jedna płytka wysunięta z boku", ruch: "wzdłuż osi otworu", wniosek: "Średnica rośnie do ⌀62 mm. Porównaj ją przed przejściem i po nim. Są też wytaczadła wieloostrzowe." },
  { id: "rozwiercanie", widac: "Obracające się narzędzie z kilkoma prostymi ostrzami schodzi w małym otworze.", przed: "otwór wywiercony, ⌀9,8 mm", krawedzie: "kilka ostrzy przy wejściu do otworu", ruch: "wzdłuż osi otworu", wniosek: "Z otworu znika cienka warstwa. Narzędzie nadaje końcowy wymiar ⌀10 H7." },
];

/** Praca do 0,85 przebiegu, potem narzędzie odjeżdża i widać gotowy kształt. */
export const etapy = (u: number) => ({ praca: Math.min(1, u / 0.85), odjazd: Math.min(1, Math.max(0, (u - 0.85) / 0.15)) });

/** Zarysy korpusu [promień, y] i górna powierzchnia dla chwili `praca`; kolek = null, gdy otworu jeszcze nie ma. */
export interface Stan { xe: number | null; lozysko: Pkt[]; kolek: Pkt[] | null; narz: { x: number; y: number } }
export function stan(id: Zabieg, praca: number): Stan {
  const { yT, yB, rK0, rK } = RYS, prosty = (r: number): Pkt[] => [[r, yT], [r, yB]], xL = X(KORPUS.lozysko.x), xK = X(KORPUS.kolek.x);
  if (id === "frezowanie") {
    const a = X(0) - R_GLOW - 6, b = X(KORPUS.dl) + R_GLOW + 30, x = a + (b - a) * praca;
    return { xe: Math.min(X(KORPUS.dl), Math.max(X(0), x + R_GLOW)), lozysko: prosty(R_LOZ0), kolek: null, narz: { x, y: yT } };
  }
  if (id === "wiercenie") {
    const y = yT - 10 + (yB - yT + 24) * praca, h = dziura(rK0, 6.1, y, yT, yB);
    return { xe: null, lozysko: prosty(R_LOZ0), kolek: h.length > 1 ? h : null, narz: { x: xK, y } };
  }
  if (id === "wytaczanie") {
    const y = yT - 10 + (yB - yT + 18) * praca;
    return { xe: null, lozysko: y <= yT ? prosty(R_LOZ0) : y >= yB ? prosty(R_LOZ) : [[R_LOZ, yT], [R_LOZ, y], [R_LOZ0, y], [R_LOZ0, yB]], kolek: prosty(rK0), narz: { x: xL, y } };
  }
  const y = yT + 2 + (yB - yT + 16) * praca; // y: wierzchołek pozorny nakroju 45°
  return { xe: null, lozysko: prosty(R_LOZ), kolek: dziura(rK, rK, y, yT, yB, rK0), narz: { x: xK, y } };
}

/* ---------- zawężanie po trzech wskazówkach: siedem metod z obracającym się narzędziem ---------- */
export type Wsk = "przed" | "ostrza" | "ruch";
export const WSKAZOWKI: { id: Wsk; pytanie: string; opcje: [string, string][] }[] = [
  { id: "przed", pytanie: "Co było przed zabiegiem?", opcje: [["pelny", "Pełny materiał"], ["otwor", "Gotowy otwór"], ["plaska", "Powierzchnia z naddatkiem"]] },
  { id: "ostrza", pytanie: "Które krawędzie pracują?", opcje: [["wierzcholek", "Na wierzchołku"], ["bok", "Płytka z boku"], ["nakroj", "Kilka przy wejściu do otworu"], ["czolo", "Na czole, wokół czopa"], ["gwint", "Zęby o zarysie gwintu"], ["obwod", "Na obwodzie i czole"]] },
  { id: "ruch", pytanie: "Jak przesuwa się narzędzie?", opcje: [["wzdluz", "Wzdłuż swojej osi"], ["poprzek", "W poprzek osi"]] },
];
export const CECHY: Record<string, Record<Wsk, string[]>> = {
  frezowanie: { przed: ["pelny", "plaska"], ostrza: ["obwod"], ruch: ["poprzek"] },
  wiercenie: { przed: ["pelny"], ostrza: ["wierzcholek"], ruch: ["wzdluz"] },
  powiercanie: { przed: ["otwor"], ostrza: ["wierzcholek"], ruch: ["wzdluz"] },
  rozwiercanie: { przed: ["otwor"], ostrza: ["nakroj"], ruch: ["wzdluz"] },
  wytaczanie: { przed: ["otwor"], ostrza: ["bok"], ruch: ["wzdluz"] },
  poglebianie: { przed: ["otwor"], ostrza: ["czolo"], ruch: ["wzdluz"] },
  gwintowanie: { przed: ["otwor"], ostrza: ["gwint"], ruch: ["wzdluz"] },
};
export const zawez = (w: Partial<Record<Wsk, string>>) => Object.keys(CECHY).filter((m) => (Object.keys(w) as Wsk[]).every((k) => !w[k] || CECHY[m][k].includes(w[k]!)));
