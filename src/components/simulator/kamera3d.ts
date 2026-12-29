/*
  Kamera widoku 3D stoi tam, gdzie ustawił ją użytkownik (uwaga Łukasza, 2026-12-29). Obraz ruszały trzy rzeczy:
  zmiana wysokości okna (panel pod widokiem raz niższy, raz wyższy, pasek adresu w telefonie), bezwładność po puszczeniu palca
  liczona w klatkach, więc na obciążonym telefonie długa, oraz ponowne zbudowanie sceny po powrocie z 2D albo zmianie motywu.
*/
import type * as THREE from "three";

export interface Okno { w: number; h: number }

/**
  Projekcja po zmianie rozmiaru okna przy kamerze ustawionej przez użytkownika. Sama zmiana wysokości (do jednej piątej) odsłania
  albo zasłania pas u dołu, a każdy punkt modelu zostaje w tym samym miejscu ekranu, licząc od górnej krawędzi. Inna szerokość
  albo zupełnie inny układ: zwykłe dopasowanie proporcji. Zwraca okno, od którego liczyć następne zmiany.
*/
export function poZmianieOkna(kamera: THREE.PerspectiveCamera, okno: Okno, w: number, h: number, ustawiona: boolean): Okno {
  if (ustawiona && Math.abs(w - okno.w) < 1 && h > okno.h * 0.8 && h < okno.h * 1.25) {
    kamera.setViewOffset(okno.w, okno.h, 0, 0, w, h); // przelicza też macierz projekcji
    return okno;
  }
  kamera.clearViewOffset(); kamera.aspect = w / h; kamera.updateProjectionMatrix();
  return { w, h };
}

/** Bezwładność po puszczeniu: udział ruchu dołożony w klatce trwającej `dt` sekund. Po 0,4 s kamera stoi, niezależnie od liczby klatek. */
export const tlumienie = (dt: number) => 1 - Math.exp(-Math.max(0, dt) / 0.07);
export const DOJAZD = 400; // ms

/**
  Czy to inny program, a nie poprawka w tym samym. Poprawka zostawia wspólny początek i koniec, więc kamera się nie rusza;
  po wybraniu innego programu detal ma inny rozmiar i widok kadruje się od nowa.
*/
export function innyProgram(a: string, b: string): boolean {
  if (a === b) return false;
  const n = Math.min(a.length, b.length), m = Math.max(a.length, b.length); if (!n) return true;
  let p = 0; while (p < n && a[p] === b[p]) p++;
  let k = 0; while (k < n - p && a[a.length - 1 - k] === b[b.length - 1 - k]) k++;
  return p + k < m * 0.5;
}

/** Ostatnie położenie ustawione przez użytkownika: wraca, gdy scena tego samego programu buduje się od nowa. */
interface Zapis { program: string; tryb: string; poz: [number, number, number]; cel: [number, number, number] }
let ostatnia: Zapis | null = null;
export const zapamietaj = (z: Zapis | null) => { ostatnia = z; };
export const zapamietana = (program: string, tryb: string) => (ostatnia && ostatnia.tryb === tryb && !innyProgram(ostatnia.program, program) ? ostatnia : null);
