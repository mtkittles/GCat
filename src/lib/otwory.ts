/*
  Otwory (raport 01–09, karty 04.08–04.10): stożek wierzchołka, pełna średnica, nawiercenie, faza po wierceniu,
  wiertło z płytkami przesunięte w X. Kąty w stopniach, długości w mm. Geometria idealnych stożków: ścin, szlif i bicie pomijamy.
*/
const tg = (deg: number) => Math.tan((deg * Math.PI) / 360); // tangens połowy kąta

/** Długość stożka wierzchołka L = D / (2 · tan(φ/2)). */
export const stozek = (D: number, phi: number) => D / (2 * tg(phi));
/** Głębokość, na której kończy się pełna średnica, gdy wierzchołek jest na Z (Z ujemne w dół od Z0). */
export const pelnaDo = (Z: number, D: number, phi: number) => Z + stozek(D, phi);
/** Z wierzchołka dla wymaganej głębokości pełnej średnicy h (otwór nieprzelotowy). */
export const zDlaPelnej = (h: number, D: number, phi: number) => -(h + stozek(D, phi));

/** Średnica nawiercenia na powierzchni d = 2 · z · tan(φn/2) i odwrotnie. */
export const dNawiercenia = (z: number, phiN: number) => 2 * z * tg(phiN);
export const zNawiercenia = (d: number, phiN: number) => d / (2 * tg(phiN));
/** Faza po wierceniu narzędziem o kącie φ: średnica na powierzchni, szerokość promieniowa i Z wierzchołka teoretycznego. */
export function faza(dOtworu: number, szer: number, phi = 90) {
  const d = dOtworu + 2 * szer;
  return { d, z: -zNawiercenia(d, phi), szer };
}
/**
  Pierwszy styk wiertła z nawierceniem (idealne współosiowe stożki): nawiercenie płaskie od wiertła — czubek w osi;
  równe kąty — cała wspólna tworząca; nawiercenie ostrzejsze — na największym wspólnym promieniu: brzeg wgłębienia,
  gdy jest węższe od wiertła, albo naroża wiertła. Rzeczywisty styk zmieniają ścin, szlif i bicie.
*/
export function styk(phiN: number, phiW: number, dSpot: number, D: number) {
  if (phiN > phiW) return { gdzie: "czubek" as const, r: 0 };
  const r = Math.min(dSpot, D) / 2;
  if (phiN === phiW) return { gdzie: "tworzaca" as const, r };
  return { gdzie: dSpot < D ? ("brzeg" as const) : ("naroza" as const), r };
}

/** Wiertło z płytkami na tokarce: przesunięcie osi e, średnica teoretyczna i wartość X w programie średnicowym. */
export const przesuniecie = (D: number, Do: number) => { const e = (Do - D) / 2; return { e, X: 2 * e }; };
/** Prędkość skrawania [m/min] na promieniu r [mm] przy n [obr/min]: zero w osi, największa na obwodzie. */
export const vNaPromieniu = (r: number, n: number) => (2 * Math.PI * r * n) / 1000;
/** Obroty dla prędkości vc na średnicy D. */
export const obrotyDla = (vc: number, D: number) => (1000 * vc) / (Math.PI * D);

/** Głębokość wierzchołka wiertła (od powierzchni, w dół dodatnio) przy pierwszym styku z nawierceniem o głębokości z. */
export function glebokoscStyku(z: number, phiN: number, phiW: number, D: number) {
  const a = dNawiercenia(z, phiN) / 2, R = D / 2, tN = tg(phiN), tW = tg(phiW);
  const wglebieniu = (r: number) => z - r / tN + r / tW;     // r ≤ a: styk ze stożkiem wgłębienia
  const nadPowierzchnia = (r: number) => r / tW;              // r ≥ a: styk z płaską powierzchnią
  const k = [wglebieniu(0), wglebieniu(Math.min(a, R))];
  if (R > a) k.push(nadPowierzchnia(a), nadPowierzchnia(R));
  return Math.min(...k);
}
