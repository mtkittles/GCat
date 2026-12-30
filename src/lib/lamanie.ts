/*
  Łamanie wierszy (uwaga Łukasza z 2026-12-30): wiersz nie kończy się pojedynczą literą („a”, „w”, „o”) ani jednym słowem
  nowego zdania. Zwykłą spację zastępuje w tych miejscach spacja nierozdzielająca (U+00A0), więc przeglądarka przenosi
  całość do następnego wiersza na każdej szerokości ekranu. Napis ma po zmianie tyle samo znaków.

  Łączone są (w tej kolejności, dopóki całość mieści się w `MAKS` znaków):
  1. spójnik albo przyimek z jednej litery i następne słowo: „w osi”, „a narzędzie”,
  2. liczba i jednostka: „20 mm”, „80 m/min”,
  3. skrót i następne słowo („ok. 80”), nazwa osi i jej litera („osi Z”),
  4. początek zdania: pierwsze słowo z następnym, a krótkie słowa aż do ok. 8 znaków („Co może się”),
  5. pauza z poprzednim słowem (wiersz nie zaczyna się od „–”),
  6. krótkie ostatnie słowo akapitu z poprzednim.

  Treść w plikach zostaje ze zwykłymi spacjami. Zamiana dzieje się przy składaniu strony, dla wszystkich akapitów, list,
  podpisów i komórek naraz (`src/lib/jsx/`). Bloki programu, kod w zdaniu i pola formularza zostają bez zmian.
*/
export const NBSP = "\u00a0";
/** U+2060, niewidoczny łącznik: nie pozwala złamać wiersza tam, gdzie sama twarda spacja nie wystarcza */
export const LACZNIK = "\u2060";
/** Zastępuje znak kodu, wzoru albo ikony w napisie przekazanym do `zlamTekst` (całość liczy się jako jedno słowo). */
export const KOD = "\ue000";
/** Najdłuższy ciąg bez miejsca na złamanie wiersza. */
export const MAKS = 24;

const JEDNOSTKI = new Set(["mm", "cm", "m", "µm", "μm", "nm", "s", "min", "h", "ms", "°C", "K", "kW", "W", "N", "kN", "Nm", "MPa", "GPa", "bar", "l", "ml", "kg", "g", "%", "zł", "MB", "KB", "mm/min", "m/min", "mm/obr", "mm/ostrze", "obr/min", "obr", "obrotów", "cm³/min", "l/min", "HRC", "HB", "HV", "mm²", "mm³", "cm³", "N/mm²", "×"]);
const SKROTY = new Set(["ok.", "np.", "nr", "tj.", "tzn.", "tzw.", "rys.", "tab.", "poz.", "s.", "wyd.", "por.", "pkt", "wg", "ust.", "rozdz.", "m.in.", "św.", "ang.", "niem.", "al.", "itp.", "itd."]);
const OS = /^(oś|osi|osią|osie|osiach|osiami)$/i;
const przed = (w: string) => w.replace(/^[„"«([]+/, "");
const za = (w: string) => w.replace(/[.,;:!?…”"»)\]]+$/, "");
/** adres z wartością (`X-20.`, `Y10.`): w linii programu kropka po liczbie nie kończy zdania, a `M30` nie jest ostatnim słowem */
const ADRES = /^[A-Z]{1,2}-?\d[\d.]*$/;
const konczyZdanie = (w: string) => /[.!?…][”"»)\]]*$/.test(w) && !SKROTY.has(przed(w).toLowerCase());
const zaczyna = (w: string) => /^[A-ZĄĆĘŁŃÓŚŹŻ⌀\d\ue000]/.test(przed(w));

/**
 * Zamienia wybrane spacje w napisie na nierozdzielające. Znaki `KOD` stoją w miejscu kodu i wzorów.
 * `maks` mniejsze niż domyślne podaje się dla wąskich miejsc (komórka tabeli, nagłówek).
 */
export function zlamTekst(t: string, maks = MAKS): string {
  if (!/[ \n]/.test(t)) return t;
  // słowa i odstępy; łączyć można przez pojedynczą spację albo koniec wiersza w pliku
  const sl: { w: string; od: number; do: number }[] = [];
  for (const m of t.matchAll(/[^\s]+/g)) sl.push({ w: m[0], od: m.index, do: m.index + m[0].length });
  const n = sl.length;
  const sp = (i: number) => i >= 0 && i < n - 1 && /^(?: |[ \t]*\n[ \t]*)$/.test(t.slice(sl[i].do, sl[i + 1].od)); // "\n": wiersz złamany w pliku treści
  // razem[i]: słowo i złączone z i + 1; spacje już zamienione zostają, więc drugie przejście niczego nie zmienia
  const razem = sl.map((s, i) => i < n - 1 && sl[i + 1].od === s.do + 1 && t[s.do] === NBSP);
  const lacz = (i: number) => {
    if (razem[i]) return true;
    if (!sp(i)) return false;
    let a = i, b = i + 1;
    while (a > 0 && razem[a - 1]) a--;
    while (b < n - 1 && razem[b]) b++;
    if (sl[b].do - sl[a].od > maks) return false;
    return (razem[i] = true);
  };
  const nowe = (i: number) => i > 0 && konczyZdanie(sl[i - 1].w) && zaczyna(sl[i].w) && !(ADRES.test(sl[i - 1].w) && ADRES.test(sl[i].w));

  for (let i = 0; i < n - 1; i++) if (/^[aiouwz]$/.test(przed(sl[i].w)) || (/^[AIOUWZ]$/.test(przed(sl[i].w)) && (i === 0 || nowe(i)))) lacz(i);
  for (let i = 0; i < n - 1; i++) if (/\d$/.test(sl[i].w) && JEDNOSTKI.has(za(sl[i + 1].w))) lacz(i);
  for (let i = 0; i < n - 1; i++) {
    if (SKROTY.has(przed(sl[i].w).toLowerCase()) && !/^it[pd]\.$/i.test(sl[i].w)) lacz(i);
    else if (OS.test(przed(sl[i].w)) && /^[A-Z]$/.test(za(sl[i + 1].w))) lacz(i);
  }
  for (let i = 1; i < n - 1; i++) if (nowe(i)) for (let j = i; j < n - 1 && j < i + 3 && (j === i || sl[j].do - sl[i].od < 8); j++) if (!lacz(j)) break;
  for (let i = 1; i < n; i++) if (/^[–—]$/.test(sl[i].w)) lacz(i - 1);
  if (n >= 6 && za(sl[n - 1].w).length <= 4 && !ADRES.test(sl[n - 1].w)) lacz(n - 2);

  let out = "", k = 0;
  for (let i = 0; i < n - 1; i++) if (razem[i] && t[sl[i].do] !== NBSP) { out += t.slice(k, sl[i].do) + NBSP + LACZNIK.repeat(sl[i + 1].od - sl[i].do - 1); k = sl[i + 1].od; }
  return out + t.slice(k);
}

/** Napis zawierający zapis treści (`kod`, **pogrubienie**, [[klucz|tekst]], \(wzór\)): zmienia tylko tekst widoczny jako zdanie. */
export function zlamCzesci(cz: { s: string; kod?: boolean }[], maks = MAKS): string[] {
  const t = zlamTekst(cz.map((c) => (c.kod ? KOD.repeat(Math.max(1, c.s.length)) : c.s)).join(""), maks);
  let i = 0;
  return cz.map((c) => { const d = c.kod ? Math.max(1, c.s.length) : c.s.length; const w = c.kod ? c.s : t.slice(i, i + d); i += d; return w; });
}
