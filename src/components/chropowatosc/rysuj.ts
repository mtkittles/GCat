/** Ścieżka profilu: z każdych czterech punktów zostaje ten najdalej od zera, żeby nie zgubić szczytów ani rowków. */
export function rysujProfil(z: number[], x0: number, w: number, Y: (v: number) => number, co = 4): string {
  const n = z.length - 1, d: string[] = [];
  for (let i = 0; i <= n; i += co) { let j = i; for (let q = i; q < Math.min(i + co, n + 1); q++) if (Math.abs(z[q]) > Math.abs(z[j])) j = q; d.push(`${d.length ? "L" : "M"}${Math.round((x0 + (w * j) / n) * 10) / 10} ${Y(z[j])}`); }
  return d.join("");
}
