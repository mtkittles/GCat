/*
  Układ lokalny G52 (karta G52 G53): to samo przesunięcie w dwóch układach przedmiotu. mm, układ maszyny.
  G52 działa w każdym układzie G54–G59 (FANUC B-64304EN/03, rozdz. 7.3, s. 87).
*/
export type XY = readonly [number, number];
export type Uklad = "G54" | "G55";
/** położenie punktu W obu przedmiotów w układzie maszyny, przyjęte do rysunku */
export const REJESTR: Record<Uklad, XY> = { G54: [-320, -210], G55: [-245, -210] };
/** przedmiot: naroże w punkcie W */
export const PRZEDMIOT = { x: 60, y: 45 } as const;
/** rowek z podprogramu O1001, współrzędne z programu */
export const ROWEK_O1001: readonly XY[] = [[0, 0], [20, 0], [20, 10]];
export const G52_START: XY = [20, 15];
export const ZAKRES_G52 = { x: [0, 35], y: [0, 30] } as const;

export const maszyna = (u: Uklad, g52: XY, p: XY): [number, number] => [REJESTR[u][0] + g52[0] + p[0], REJESTR[u][1] + g52[1] + p[1]];
