type Odc = readonly { line: number }[];

/**
 * Pierwszy odcinek bloku `line`: w kolejności wykonania, nie numerów linii. Kontur G70–G73 i podprogram
 * wykonują się po liniach o większych numerach, więc samo „linia ≥ line” trafiało w inny blok.
 */
const pierwszy = (segments: Odc, line: number) => segments.findIndex((s) => s.line === line);

/**
 * Postęp (mm drogi) na początku bloku `line`: suma długości odcinków przed pierwszym odcinkiem tej linii
 * albo — gdy linia nie ma ruchu (T1 M06, S… M03) — przed pierwszym odcinkiem kolejnej linii z ruchem.
 * Tak samo działa kliknięcie linii w panelu kodu symulatora. null — po tej linii nie ma już ruchu.
 */
export function progressAtLine(segments: Odc, lengths: readonly number[], line: number): number | null {
  const hit = pierwszy(segments, line), to = hit >= 0 ? hit : segments.findIndex((s) => s.line >= line);
  if (to < 0) return null;
  let acc = 0;
  for (let i = 0; i < to; i++) acc += lengths[i] ?? 0;
  return acc + 1e-3;
}

/**
 * Postęp po wykonaniu bloku `line` (opcja „klik w linię”): narzędzie w punkcie końcowym bloku, linia nadal wskazana.
 * Blok bez ruchu: koniec ostatniego ruchu przed nim.
 */
export function progressAfterLine(segments: Odc, lengths: readonly number[], line: number): number {
  const hit = pierwszy(segments, line);
  let end = hit;
  if (hit >= 0) while (end + 1 < segments.length && segments[end + 1].line === line) end++;
  else { const n = segments.findIndex((s) => s.line > line); end = (n < 0 ? segments.length : n) - 1; }
  let acc = 0, total = 0;
  for (let i = 0; i < segments.length; i++) { total += lengths[i] ?? 0; if (i <= end) acc += lengths[i] ?? 0; }
  // ostatni ruch programu: tuż przed końcem, żeby linia została podświetlona
  return hit >= 0 && acc >= total - 1e-9 ? Math.max(0, acc - 1e-5) : acc;
}
