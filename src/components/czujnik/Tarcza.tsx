import { T } from "@/components/fig";

/*
  Wspólna tarcza czujnika zegarowego (raport 01–09, E4: ten sam odczyt w 08.03, 08.04 i 08.08,
  różne wielkości mierzone). Działka 0,01 mm, 100 działek na obrót; wskazanie w mm, znak + zgodnie ze skalą.
  Czysty SVG bez stanu: rysuje go rysunek, który zna wskazanie. Współrzędne zaokrąglone (hydratacja).
*/
const r1 = (x: number) => Math.round(x * 10) / 10;
const pl3 = (v: number) => (v >= 0 ? "+" : "−") + Math.abs(v).toFixed(3).replace(".", ",");

export function Tarcza({ cx, cy, r, v, opis = "mm" }: { cx: number; cy: number; r: number; v: number; opis?: string }) {
  const kat = (v / 0.01) * 3.6; // stopnie od zera (u góry), zgodnie z ruchem wskazówek
  const pt = (deg: number, rr: number) => { const a = ((deg - 90) * Math.PI) / 180; return [r1(cx + rr * Math.cos(a)), r1(cy + rr * Math.sin(a))]; };
  const [nx, ny] = pt(kat, r * 0.82);
  return (
    <g className="cz-tarcza" aria-hidden>
      <circle cx={cx} cy={cy} r={r} className="cz-lico" />
      {Array.from({ length: 50 }, (_, i) => {
        const d = i * 7.2, dl = i % 5 === 0 ? 0.2 : 0.11;
        const [x1, y1] = pt(d, r * (0.95 - dl)), [x2, y2] = pt(d, r * 0.95);
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} className="cz-kreska" />;
      })}
      {[0, 10, 20, 30, 40].map((n) => [n, n === 0 ? 0 : n * 3.6] as const).concat([[10, -36], [20, -72], [30, -108], [40, -144]]).map(([n, d]) => {
        const [x, y] = pt(d, r * 0.6);
        return <T key={`${n}${d}`} x={x} y={y + 3} anchor="middle" cls="t-tick">{n}</T>;
      })}
      <line x1={cx} y1={cy} x2={nx} y2={ny} className="cz-wskazowka" />
      <circle cx={cx} cy={cy} r={3} className="cz-os" />
      <T x={cx} y={cy + r + 16} anchor="middle" cls="t-sm t-mono t-b">{pl3(v)} {opis}</T>
    </g>
  );
}
