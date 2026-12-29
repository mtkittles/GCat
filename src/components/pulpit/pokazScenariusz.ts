import { WIDOK_FREZ } from "./bryla3d";
import type { HDetal } from "./heroData";

/*
  Scenariusz pokazu na pierwszym ekranie (uwagi Łukasza z 2026-12-29): kursor klika w pustą linię programu, wpisuje blok G02,
  frez jedzie po tym łuku, potem kursor uruchamia resztę programu, a na końcu łapie gotową płytkę i ją obraca.
  Wszystko jest funkcją czasu, dzięki temu pokaz można zatrzymać, wznowić i sprawdzić testem.
*/
export const BLOK = "G02 X6. Y55. R11.";
/** Chwile w sekundach. */
export const T = {
  doLinii: 0.5, klikLinia: 1.35, pisze: 1.6, napisane: 3.15, luk: 3.4, poLuku: 4.7,
  doStart: 4.6, klikStart: 5.45, program: 5.6, poProgramie: 13.4,
  doModelu: 13.1, chwyt: 14, puszcza: 17, koniec: 22, reset: 0.5,
} as const;

export const KROKI = ["Wpisany blok ruchu po łuku", "Uruchomiony program", "Obrócony gotowy detal"] as const;

const kl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
/** Łagodny start i koniec. */
export const gladko = (x: number) => { const t = kl(x); return t * t * t * (t * (6 * t - 15) + 10); };
const miedzy = (t: number, a: number, b: number) => gladko((t - a) / (b - a));

export interface Os { luk: number; start: number[]; razem: number; linia: number }
/** Oś przebiegu: który ruch należy do wpisywanego bloku i kiedy zaczynają się następne. */
export function osPokazu(d: HDetal): Os {
  const linia = d.code.findIndex((c) => c.t.trim() === BLOK), luk = d.segs.findIndex((s) => s.line === linia);
  if (linia < 0 || luk < 0) throw new Error("pokaz: w programie płytki nie ma bloku " + BLOK);
  let a = 0; const start = d.segs.map((s, i) => { if (i <= luk) return 0; const x = a; a += s.w; return x; });
  return { luk, start, razem: a, linia };
}

export interface Klatka {
  /** ile znaków bloku jest już wpisanych; -1: linia pusta, bez kursora tekstu */
  znaki: number;
  seg: number; f: number;
  /** linia programu podświetlona w kodzie */
  linia: number;
  /** wykonane kroki 0…3 */
  krok: number;
  /** postęp całego pokazu na osi 0…1 */
  os: number;
  /** widoczność narzędzia i toru */
  narzedzie: number; tor: number;
  gra: boolean;
}

export function klatka(t: number, d: HDetal, o: Os): Klatka {
  const znaki = t < T.klikLinia ? -1 : Math.round(BLOK.length * kl((t - T.pisze) / (T.napisane - T.pisze)));
  let seg = o.luk - 1, f = 1, gra = false;
  if (t >= T.luk) { seg = o.luk; f = miedzy(t, T.luk, T.poLuku); gra = f < 1; }
  if (t >= T.program) {
    const at = kl((t - T.program) / (T.poProgramie - T.program)) * o.razem;
    seg = d.segs.length - 1; for (let i = o.luk + 1; i < d.segs.length; i++) if (o.start[i] + d.segs[i].w > at) { seg = i; break; }
    f = t >= T.poProgramie ? 1 : kl((at - o.start[seg]) / d.segs[seg].w); gra = t < T.poProgramie;
  }
  const koniec = kl((t - T.poProgramie) / 0.7);
  return {
    znaki, seg, f, gra,
    linia: t < T.program ? o.linia : t >= T.poProgramie ? d.code.length - 1 : d.segs[seg].line,
    krok: t >= T.puszcza ? 3 : t >= T.poProgramie ? 2 : t >= T.poLuku ? 1 : 0,
    os: t < T.poLuku ? kl((t - T.klikLinia) / (T.poLuku - T.klikLinia)) / 3 : t < T.poProgramie ? (1 + kl((t - T.program) / (T.poProgramie - T.program))) / 3 : (2 + kl((t - T.chwyt) / (T.puszcza - T.chwyt))) / 3,
    narzedzie: 1 - koniec, tor: 1 - miedzy(t, T.chwyt - 0.4, T.chwyt + 0.6),
  };
}

/** Widok modelu: na końcu jeden spokojny obrót za kursorem (kąt w radianach) i pochylenie. */
export const WIDOK0 = WIDOK_FREZ;
const OBROT = -2.35;
export function widokPokazu(t: number) {
  const g = miedzy(t, T.chwyt + 0.15, T.puszcza + 0.35);
  return { az: WIDOK0.az + OBROT * g, el: WIDOK0.el - 0.16 * Math.sin(Math.PI * g) };
}

export type Cel = "bok" | "linia" | "start" | "model" | "modelKoniec";
/** Droga kursora: skąd, dokąd i jak daleko; `klik` 0…1 to jedno naciśnięcie. */
export function kursor(t: number): { a: Cel; b: Cel; u: number; klik: number; reka: boolean; widac: number } {
  const klik = (t0: number) => { const x = (t - t0) / 0.42; return x > 0 && x < 1 ? x : 0; };
  const reka = t >= T.chwyt && t < T.puszcza, w = (a: Cel, b: Cel, t0: number, t1: number, k = 0) => ({ a, b, u: miedzy(t, t0, t1), klik: k, reka, widac: kl(t / 0.4) * (1 - kl((t - T.puszcza - 0.9) / 0.5)) });
  if (t < T.doStart) return w("bok", "linia", T.doLinii, T.klikLinia, klik(T.klikLinia));
  if (t < T.doModelu) return w("linia", "start", T.doStart, T.klikStart, klik(T.klikStart));
  if (t < T.chwyt + 0.15) return w("start", "model", T.doModelu, T.chwyt, klik(T.chwyt));
  return w("model", "modelKoniec", T.chwyt + 0.15, T.puszcza);
}
