/**
 * Pytanie testu: opis sytuacji i samo pytanie (ostatnie zdanie) osobno, żeby pytanie zaczynało się od nowego wiersza.
 * Kropki w kodzie i wzorach nie dzielą zdań. Jedno zdanie: pusty opis.
 */
export function podzielPytanie(q: string): [string, string] {
  const t = q.replace(/`[^`]*`|\\\(.+?\\\)|\[\[[^\]]*\]\]/g, (m) => "\ue000".repeat(m.length));
  let i = -1;
  for (const m of t.matchAll(/([.!?:])\s+(?=[A-ZĄĆĘŁŃÓŚŹŻ\ue000])/g)) if (!/(?:^|\s)(?:np|ok|tj|tzn|tzw|nr|wyd|por|rys|poz)\.$/i.test(t.slice(0, m.index + 1))) i = m.index + 1;
  return i < 0 ? ["", q] : [q.slice(0, i), q.slice(i).trim()];
}
