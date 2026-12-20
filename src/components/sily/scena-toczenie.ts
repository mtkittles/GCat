/* Scena „siły przy toczeniu wzdłużnym”: oś wałka X (uchwyt po lewej), Y w górę, nóż od strony widza. Geometria poglądowa, κr 95°, płytka C. */
import type { ScenaM } from "@/components/tolerancje3d/hak-sceny";
import { podstawa, type V } from "@/components/tolerancje3d/scena-wspolna";
import { bryly, R2, XT } from "./bryly-toczenie";
import { wektoryToczenia } from "./wektory";
import { strzalki, type Strzalka } from "./strzalki";

export interface UstTocz { kat: number; fc: number; ff: number; fp: number; przedmiot: boolean; wypadkowa: boolean; nazwy: [string, string, string, string] }
export interface ScenaT extends ScenaM { ustaw(u: UstTocz): void }

export function utworz(el: HTMLElement, po: () => void): ScenaT | null {
  const S = podstawa(el); if (!S) return null;
  const st = strzalki(S), { wal } = bryly(S);
  let gotowe = false;
  S.start(() => gotowe, { poz: [150, 120, 250], cel: [4, -4, 18], k: 1.12 }, po); st.motyw();
  return {
    ustaw(u) {
      wal.rotation.x = u.kat; const w = wektoryToczenia(u), o: V = [XT, 0, R2], l: Strzalka[] = [{ od: o, wek: w.c, k: "c", t: u.nazwy[0] }, { od: o, wek: w.f, k: "f", t: u.nazwy[1] }, { od: o, wek: w.p, k: "p", t: u.nazwy[2] }];
      if (u.wypadkowa) l.push({ od: o, wek: w.r, k: "r", t: u.nazwy[3] });
      st.ustaw(l); gotowe = true; S.render();
    },
    reset: S.reset, motyw() { S.motyw(); st.motyw(); S.render(); }, etykiety: st.etykiety, zwolnij: S.zwolnij,
  };
}
