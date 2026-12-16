/*
  Podglądy kart Pomiaru i jakości (2026-12-16): ruch w CSS tylko pod [data-live] (obszary.css, klasy pq-*).
  Rysunki schematyczne, aria-hidden. PomiarPreview (previews.tsx) pokazuje ten obszar na stronie głównej.
*/

/** Tolerancje geometryczne: zmierzona oś krąży w polu ⌀ obok ramki tolerancji. */
export function GdtPreview() {
  return (
    <div className="well pq-well" aria-hidden>
      <svg viewBox="0 0 560 220" preserveAspectRatio="xMidYMid meet">
        <path d="M30 110h200M130 14v192" className="pv-axis" />
        <circle cx="130" cy="110" r="72" className="pq-pole" />
        <rect x="79" y="59" width="102" height="102" className="pv-mut-s pv-dash" fill="none" />
        <g className="pq-os"><circle cx="130" cy="110" r="8" className="pq-pkt" /></g>
        <g className="pv-ink2-s"><rect x="276" y="62" width="244" height="44" fill="none" /><path d="M320 62v44M412 62v44M448 62v44M484 62v44" /><circle cx="298" cy="84" r="8" /><path d="M283 84h30M298 69v30" /></g>
        <g className="pv-code pv-t-ink2" style={{ fontSize: 20 }}>
          <text x="366" y="91" textAnchor="middle">⌀0,2</text><text x="430" y="91" textAnchor="middle">A</text><text x="466" y="91" textAnchor="middle">B</text><text x="502" y="91" textAnchor="middle">C</text>
        </g>
        <g className="pv-code" style={{ fontSize: 15 }}><text x="276" y="140" className="pv-t-mut">oś otworu w walcu ⌀0,2 mm</text><text x="276" y="164" className="pv-t-mut">liczonym od baz A, B i C</text></g>
      </svg>
    </div>
  );
}

/** Tolerancje i pasowania: pola H7 i g6 względem linii zerowej (⌀40: H7 0/+25 µm, g6 −9/−25 µm). */
export function FitPreview() {
  return (
    <svg viewBox="0 0 280 96" className="pq-svg" aria-hidden>
      <path d="M10 50h260" className="pv-mut-s" /><text x="10" y="44" className="pv-code pv-t-mut">0</text>
      <rect x="62" y="10" width="62" height="40" className="pq-pole" /><text x="93" y="35" textAnchor="middle" className="pv-code pv-t-ink2">H7</text>
      <rect x="156" y="64" width="62" height="26" className="pq-walek pq-ruch" /><text x="187" y="82" textAnchor="middle" className="pv-code pv-t-ink2 pq-ruch">g6</text>
    </svg>
  );
}

/** Przyrządy: szczęka suwmiarki dosuwa się do wałka. */
export function CaliperPreview() {
  return (
    <svg viewBox="0 0 280 96" className="pq-svg" aria-hidden>
      <rect x="20" y="10" width="244" height="16" rx="2" className="pv-shank" />
      {Array.from({ length: 23 }, (_, i) => <path key={i} d={`M${30 + i * 10} 26v${i % 5 ? -5 : -9}`} className="pv-mut-s" />)}
      <path d="M40 26v60l14-16V26z" className="pv-tool" /><circle cx="84" cy="62" r="30" className="pv-part" />
      <g className="pq-szczeka"><path d="M128 26v60l-14-16V26z" className="pv-tool" /><rect x="112" y="6" width="56" height="24" rx="3" className="pv-tool" /><path d="M114 70V34" className="pv-edge" /></g>
    </svg>
  );
}

/** Chropowatość: igła przesuwa się po profilu powierzchni. */
const PROFIL = Array.from({ length: 66 }, (_, i) => `${i ? "L" : "M"}${10 + i * 4} ${(58 + 9 * Math.sin(i * 0.9) + 5 * Math.sin(i * 2.3 + 1)).toFixed(1)}`).join("");
export function RoughPreview() {
  return (
    <svg viewBox="0 0 280 96" className="pq-svg" aria-hidden>
      <path d="M10 58h260" className="pv-axis" /><path d={PROFIL} className="pv-a pv-trace" pathLength={100} />
      <text x="10" y="90" className="pv-code pv-t-mut">profil powierzchni</text>
    </svg>
  );
}

/** CMM: sonda dotyka kolejnych punktów powierzchni. */
export function CmmPreview() {
  return (
    <svg viewBox="0 0 280 96" className="pq-svg" aria-hidden>
      <path d="M20 90V68h240v22z" className="pv-part" />
      {[60, 110, 160, 210].map((x) => <circle key={x} cx={x} cy="68" r="3" className="pv-mut-f" />)}
      <g className="pq-sonda"><path d="M60 8v48" className="pv-ink2" /><rect x="50" y="0" width="20" height="18" className="pv-tool" /><circle cx="60" cy="61" r="6" className="pq-rubin" /></g>
    </svg>
  );
}

/** FAI: kolejne cechy z rysunku dostają wynik pomiaru. */
export function FaiPreview() {
  return (
    <svg viewBox="0 0 280 96" className="pq-svg" aria-hidden>
      {["80 ±0,1", "R10", "4× ⌀6", "⌖ ⌀0,2"].map((t, i) => (
        <g key={t}>
          <circle cx="20" cy={14 + i * 23} r="8" className="pv-mut-s" fill="none" /><text x="20" y={18 + i * 23} textAnchor="middle" className="pv-code pv-t-mut">{i + 1}</text>
          <text x="40" y={18 + i * 23} className="pv-code pv-t-ink2">{t}</text>
          <path d={`M236 ${14 + i * 23}l6 6 11-13`} className="pv-ok pq-tak" pathLength={100} style={{ animationDelay: `${i * 0.7}s` }} />
        </g>
      ))}
    </svg>
  );
}

/** Czytanie rysunku: rzut z góry i rzut od prawej przechodzą z układu pierwszego kąta do trzeciego i z powrotem. */
export function RzutPreview() {
  return (
    <svg viewBox="0 0 280 96" className="pq-svg" aria-hidden>
      <path d="M112 34h14v13h24v7h-38z" className="pv-part" />
      <g className="pq-rz-g"><path d="M112 62h38v7h-10v6h10v7h-38zM126 62v20" className="pq-walek" /></g>
      <g className="pq-rz-p"><path d="M80 47v-7h7v-6h13v20H80zM80 47h20" className="pq-walek" /></g>
      <path d="M206 48h62" className="pv-axis" />
      <g className="pq-rz-k"><path d="M214 43l18-7v24l-18-7z" className="pq-pole" /></g>
      <g className="pq-rz-o"><circle cx="252" cy="48" r="12" className="pq-pole" /><circle cx="252" cy="48" r="5" className="pq-pole" /></g>
    </svg>
  );
}
