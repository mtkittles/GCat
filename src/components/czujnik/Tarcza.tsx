import { T } from "@/components/fig";
import { katWskazowki } from "@/lib/czujniki";

/*
  Wspólna tarcza czujnika zegarowego (raport 01–09, E4; audyt, paczka 5b): ten sam odczyt w Mocowaniu i w Pomiarze.
  Domyślnie działka 0,01 mm, 100 działek na obrót, opis 0–50–0; `um`: działka 0,001 mm, 200 działek, opis 0–100–0.
  Wskazanie w mm, znak + zgodnie z ruchem wskazówek. `gesta`: każda działka ma kreskę; `mala`: położenie małej wskazówki
  (pełne obroty); `napisy={false}`: bez cyfr, przy małych tarczach; `opis={null}` chowa liczbę pod tarczą (ćwiczenie). Czysty SVG bez stanu, współrzędne zaokrąglone (hydratacja).
*/
const r1 = (x: number) => Math.round(x * 10) / 10;
const pl3 = (v: number) => (v >= 0 ? "+" : "−") + Math.abs(v).toFixed(3).replace(".", ",");

export function Tarcza({ cx, cy, r, v, opis = "mm", um = false, gesta = false, mala, napisy = true }: { cx: number; cy: number; r: number; v: number; opis?: string | null; um?: boolean; gesta?: boolean; mala?: number; napisy?: boolean }) {
  const n = um ? 200 : 100, kat = katWskazowki(v, um ? 0.2 : 1); // stopnie od zera (u góry), zgodnie z ruchem wskazówek
  const pt = (deg: number, rr: number, x = cx, y = cy) => { const a = ((deg - 90) * Math.PI) / 180; return [r1(x + rr * Math.cos(a)), r1(y + rr * Math.sin(a))]; };
  const [nx, ny] = pt(kat, r * 0.82), [tx, ty] = pt(kat + 180, r * 0.2);
  const krok = gesta ? 1 : n / 50, my = cy + r * (r >= 80 ? 0.47 : 0.4), mr = r * 0.24;
  const cyfry = Array.from({ length: n / 10 }, (_, i) => i * 10).filter((d) => mala === undefined || Math.abs(d - n / 2) > (um ? 0 : r < 80 ? 10 : 5));
  return (
    <g className="cz-tarcza" aria-hidden>
      <circle cx={cx} cy={cy} r={r} className="cz-lico" />
      {Array.from({ length: n / krok }, (_, i) => {
        const nr = i * krok; if (!napisy && nr % 10) return null;
        const d = (nr / n) * 360, dl = nr % 10 === 0 ? (gesta ? 0.15 : 0.2) : nr % 5 === 0 && gesta ? 0.11 : gesta ? 0.07 : 0.11;
        const [x1, y1] = pt(d, r * (0.96 - dl)), [x2, y2] = pt(d, r * 0.96);
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} className={gesta && nr % 5 ? "cz-kreska is-drobna" : "cz-kreska"} />;
      })}
      {napisy && cyfry.filter((d) => gesta || d !== n / 2).map((d) => { const [x, y] = pt((d / n) * 360, r * (gesta ? 0.7 : 0.6)); return <T key={d} x={x} y={y + (gesta ? 4 : 3)} anchor="middle" cls="t-tick">{d <= n / 2 ? d : n - d}</T>; })}
      {mala !== undefined && (() => {
        const [mx, mmy] = pt(mala * 36, mr * 0.86, cx, my);
        return <g><circle cx={cx} cy={r1(my)} r={r1(mr)} className="cz-lico" />
          {Array.from({ length: 10 }, (_, i) => { const [x1, y1] = pt(i * 36, mr * 0.78, cx, my), [x2, y2] = pt(i * 36, mr, cx, my); return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} className="cz-kreska" />; })}
          {r >= 80 && [0, 2, 4, 6, 8].map((i) => { const [x, y] = pt(i * 36, mr * 1.36, cx, my); return <T key={i} x={x} y={y + 4} anchor="middle" cls="t-tick">{i}</T>; })}
          <line x1={cx} y1={r1(my)} x2={mx} y2={mmy} className="cz-mala" /><circle cx={cx} cy={r1(my)} r={1.8} className="cz-os" /></g>;
      })()}
      <line x1={gesta ? tx : cx} y1={gesta ? ty : cy} x2={nx} y2={ny} className="cz-wskazowka" />
      <circle cx={cx} cy={cy} r={3} className="cz-os" />
      {opis !== null && <T x={cx} y={cy + r + 16} anchor="middle" cls="t-sm t-mono t-b">{pl3(v)} {opis}</T>}
    </g>
  );
}
