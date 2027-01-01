"use client";

import { useId, useState } from "react";
import { Dim, Fig, Pt, T } from "@/components/fig";
import { FrezPion } from "@/components/fig-narzedzia";
import { Odtworz, Przyciski, Przywroc, Suwak, useClock, zPrzykladem } from "@/components/sterowanie";
import { glebokoscSpirali, KIESZEN_OKR, koniecSpirali, przekrojSpirali, spirala, SPIRALA_PLYTKI } from "@/lib/spirala";

/* Lekcja F6.3: promień toru i zejście na zwój a kąt wejścia, naddatek na ścianie i rdzeń. Rachunek: lib/spirala.ts. */
const K = 6.2, CX = 92, CY = 100, SX = 268, SZ = 118, RK = KIESZEN_OKR.d / 2, U0 = 16, UY = 222, UK = 6.6;
const r1 = (x: number) => Math.round(x * 10) / 10, pl = (x: number, n = 1) => x.toFixed(n).replace(/\.0$/, "").replace(".", ",").replace("-", "−");
const adres = (x: number) => (Number.isInteger(x) ? `${x}.` : String(x));
const XS = Array.from({ length: 131 }, (_, i) => -13 + i * 0.2);
/** próbki co 0,2 mm i po obu stronach pionowych ścian, żeby ściana była na rysunku pionowa */
const probki = (sciany: number[]) => [...XS, ...sciany.flatMap((x) => [-x - 0.01, -x + 0.01, x - 0.01, x + 0.01])].sort((a, b) => a - b);
const OBR = 0.55; // obrotu środka freza na sekundę

function Kat() {
  const id = useId(), [r, setR] = useState(SPIRALA_PLYTKI.r), [P, setP] = useState(SPIRALA_PLYTKI.P), [D, setD] = useState(String(SPIRALA_PLYTKI.D));
  const [ref, t, play, setPlay] = useClock(), [t0, setT0] = useState(0);
  const d = Number(D), s = spirala({ r, P, D: d, F: SPIRALA_PLYTKI.F }), kon = koniecSpirali(P), caly = kon / (2 * Math.PI) / OBR + 1;
  const fi = play ? Math.min(kon, ((t - t0) % caly) * OBR * 2 * Math.PI) : kon, z = glebokoscSpirali(fi, P), zle = s.stan === "sciana" || s.stan === "rdzen";
  const px = r1(CX + r * Math.cos(fi) * K), py = r1(CY - r * Math.sin(fi) * K), xs = probki([s.zasieg, s.rdzen / 2]), dno = przekrojSpirali({ r, P, D: d }, fi, xs), X = (x: number) => r1(SX + x * K), Z = (h: number) => r1(SZ + h * K);
  const pow = `M${X(-13)} ${Z(0)}${xs.map((x, i) => `L${X(x)} ${Z(dno[i])}`).join("")}L${X(13)} ${Z(0)}`, L = r1(s.obwod * UK), H = r1(P * UK), ux = r1(U0 + ((fi % (2 * Math.PI)) / (2 * Math.PI)) * L);
  return (
    <Fig id="f63spi" code="G03" title="Wejście po linii śrubowej: promień toru i kąt" h={262} legend={[["arc", "tor środka freza"], ["acc", "ściana kieszeni ⌀20"], ["stock", "materiał"]]}
      znak="uproszczony" znakOpis="Kieszeń ma średnicę 20 mm i głębokość 4 mm, jak w programie płytki. Czoło freza narysowano jako płaskie. Dopuszczalny kąt wejścia i najmniejszą średnicę otworu podaje katalog freza."
      caption={<>U góry widok kieszeni z góry i przekrój przez jej środek. Na dole jeden zwój rozwinięty na prostą, w tej samej skali w obu kierunkach.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <Przyciski label="Średnica freza" v={D} set={setD} items={[["8", "⌀8"], ["10", "⌀10"], ["12", "⌀12"]]} />
        <div className="ws-rows">
          <Suwak id={`${id}-r`} n="Promień toru środka freza" sym="r" min={2} max={7} step={0.5} v={r} set={setR} txt={`${pl(r)} mm`} />
          <Suwak id={`${id}-p`} n="Zejście na jeden zwój" sym="P" min={0.5} max={3} step={0.5} v={P} set={setP} txt={`${pl(P)} mm`} />
        </div>
        <dl className="mht-dl">
          <div><dt>Pierwszy zwój</dt><dd><code>G03 I-{adres(r)} Z-{adres(P)}</code></dd></div>
          <div><dt>Kąt wejścia</dt><dd><b>{pl(s.kat)}°</b></dd></div>
          <div><dt>Wybrana średnica</dt><dd className={s.stan === "sciana" ? "t-bad" : undefined}><b>{pl(s.wybrana)} mm</b></dd></div>
          <div><dt>Naddatek na stronę</dt><dd className={s.naddatek < 0 ? "t-bad" : undefined}>{s.naddatek < 0 ? "brak" : `${pl(s.naddatek)} mm`}</dd></div>
          <div><dt>Posuw krawędzi przy F{SPIRALA_PLYTKI.F}</dt><dd>{Math.round(s.vfm)} mm/min</dd></div>
        </dl>
        <p className={`t83-dna${zle ? " t-bad" : ""}`} aria-live="polite">{s.stan === "sciana" ? `Frez wcina się w ścianę o ${pl(-s.naddatek)} mm na stronę. Zmniejsz promień toru albo średnicę freza.`
          : s.stan === "rdzen" ? `Promień toru jest większy niż promień freza. Na środku zostaje rdzeń o średnicy ${pl(s.rdzen)} mm.`
          : s.stan === "bez-naddatku" ? "Frez dochodzi do samej ściany. Na wykończenie nie zostaje materiał."
          : `Do głębokości ${KIESZEN_OKR.gl} mm potrzeba ${s.zwoje} zwojów i pełnego okręgu na dnie. Kąt porównaj z katalogiem freza.`}</p>
        <div className="ia-akcje"><Odtworz play={play} set={(v) => { if (v) setT0(t); setPlay(v); }} /><Przywroc /></div>
      </div>}>
      {(c) => <g ref={ref}>
        {/* widok z góry */}
        <rect x={r1(CX - 13 * K)} y={r1(CY - 13 * K)} width={r1(26 * K)} height={r1(26 * K)} className="p-con plyta" />
        {s.naddatek < 0 && <circle cx={CX} cy={CY} r={r1(s.zasieg * K)} className="p-fill-bad" />}
        <circle cx={CX} cy={CY} r={r1(Math.min(s.zasieg, RK) * K)} className="panel-bg" />
        {s.rdzen > 0 && <circle cx={CX} cy={CY} r={r1((s.rdzen / 2) * K)} className="p-fill-bad" />}
        <circle cx={CX} cy={CY} r={r1(RK * K)} className="p-acc" fill="none" />
        <path d={`M${r1(CX + r * K)} ${CY}A${r1(r * K)} ${r1(r * K)} 0 1 0 ${r1(CX + r * K * Math.cos(0.35))} ${r1(CY + r * K * Math.sin(0.35))}`} className="p-arc thick" fill="none" markerEnd={c.a("arc")} />
        <circle cx={px} cy={py} r={r1((d / 2) * K)} className="tool" />
        <Pt x={px} y={py} dot="pt-acc" />
        <Pt x={CX} y={CY} />
        {/* przekrój przez środek */}
        <path d={`${pow}V${Z(8)}H${X(-13)}Z`} fill={c.hatch} />
        <path d={pow} className="p-con" fill="none" />
        {[-1, 1].map((k) => <line key={k} x1={X(k * RK)} x2={X(k * RK)} y1={Z(-2)} y2={Z(KIESZEN_OKR.gl)} className="p-acc" />)}
        <line x1={SX} x2={SX} y1={Z(-13)} y2={Z(8)} className="axis-c" />
        <FrezPion x={X(r * Math.cos(fi))} yTip={Z(z)} d={d * K} lc={13 * K} ch={3 * K} opacity={0.82} />
        <T x={X(-13)} y={Z(0) - 5} cls="t-mono t-sm">Z0</T>
        {/* rozwinięty zwój */}
        <line x1={U0} x2={r1(U0 + L)} y1={UY} y2={UY} className="p-cons" />
        <path d={`M${U0} ${UY}L${r1(U0 + L)} ${r1(UY + H)}`} className="p-arc thick" fill="none" />
        <circle cx={ux} cy={r1(UY + ((ux - U0) / L) * H)} r={3} className="pt-acc" />
        <Dim c={c} x1={U0} y1={UY - 10} x2={r1(U0 + L)} y2={UY - 10} label={`obwód ${pl(s.obwod)}`} />
        <T x={r1(Math.min(U0 + L + 8, 302))} y={r1(UY + H + 4)} cls="t-sm t-b">{pl(s.kat)}°</T>
      </g>}
    </Fig>
  );
}
export default zPrzykladem(Kat);
