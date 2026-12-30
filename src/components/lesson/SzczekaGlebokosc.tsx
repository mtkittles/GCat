"use client";

import { useId, useState } from "react";
import { Dim, Fig, T } from "@/components/fig";
import { FrezPion } from "@/components/fig-narzedzia";
import { Urwanie } from "@/components/fig-tokarka";
import { Przywroc, Suwak, zPrzykladem } from "@/components/sterowanie";
import { nadSzczeka, PLYTKA, zSzczek } from "@/lib/szczeki";

/* Lekcja P.3, przykład: głębokość konturu względem górnej powierzchni szczęk (wytyczne 2026-12-30, p. 11.3). Rachunek: lib/szczeki.ts. */
const r1 = (x: number) => Math.round(x * 10) / 10;
const mm = (x: number) => String(Math.abs(x)).replace(".", ",");

function Szczeka() {
  const id = useId(), [g, setG] = useState(5);
  const { stan, odstep } = nadSzczeka(g), zs = zSzczek(PLYTKA.h, PLYTKA.wSzczekach), R = PLYTKA.frez / 2, zle = stan !== "odstep";
  // widok z przodu: 6 px na mm, z góry: 1,15 px na mm
  const k = 6, X = (x: number) => r1(104 + x * k), Y = (z: number) => r1(74 - z * k);
  const m = 1.15, U = (x: number) => r1(232 + (x + 12) * m), V = (y: number) => r1(58 + (PLYTKA.y - y) * m);
  const nad = (x0: number, x1: number) => `M${U(x1)} ${V(-R)}H${U(x0)}V${V(PLYTKA.y + R)}H${U(x1)}`;
  return (
    <Fig id="p3szcz" title="Kiedy frez zderzy się ze szczęką" h={206} legend={[["cut", "tor osi freza"], "plyta", "bad"]}
      znak="uproszczony" znakOpis="Model porównuje tylko czoło freza z górną powierzchnią szczęk. Nie obejmuje oprawki, kształtu szczęk ani dokładności ustawienia."
      caption={<>Płytka i zamocowanie są takie jak w przykładzie. Po prawej na czerwono są odcinki toru nad szczękami, na których frez dotyka szczęki albo się w nią zagłębia.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <div className="ws-rows"><Suwak id={`${id}-g`} n="Głębokość konturu" min={3} max={10} step={0.5} v={g} set={setG} txt={`${mm(g)} mm`} /></div>
        <dl className="mht-dl">
          <div><dt>Czoło freza</dt><dd>Z−{mm(g)}</dd></div>
          <div><dt>Szczęki</dt><dd>górna powierzchnia na Z−{mm(zs)}</dd></div>
          <div><dt>{stan === "kolizja" ? "Zagłębienie" : "Odstęp"}</dt><dd className={zle ? "t-bad" : undefined}><b>{mm(odstep)} mm</b></dd></div>
        </dl>
        <p className="t83-dna" aria-live="polite">{stan === "odstep" ? "W tym uproszczonym modelu frez nie dotyka szczęki. Nie oznacza to jeszcze bezpiecznej obróbki, bo zostają do sprawdzenia oprawka, kształt szczęk i wymagany zapas."
          : stan === "styk" ? "Czoło freza dotyka górnej powierzchni szczęki. Nie ma żadnego zapasu."
          : "Frez zderza się ze szczęką na odcinku toru, który przebiega nad nią. Taka głębokość wymaga zmiany sposobu zamocowania płytki."}</p>
        <div className="ia-akcje"><Przywroc /></div>
      </div>}>
      {(c) => <g>
        {/* widok z przodu, okolica lewej szczęki */}
        <rect x={X(-12)} y={Y(zs)} width={12 * k} height={r1(200 - Y(zs))} className="clamp" />
        <path d={`M${X(17)} ${Y(0)}H${X(0)}V${Y(-PLYTKA.h)}H${X(17)}`} className="p-con plyta" />
        <Urwanie x1={X(17)} y1={Y(0)} x2={X(17)} y2={Y(-PLYTKA.h)} />
        <FrezPion x={X(-R)} yTip={Y(-g)} d={PLYTKA.frez * k} lc={230} />
        {stan === "kolizja" && <rect x={X(-12)} y={Y(zs)} width={12 * k} height={r1(Y(-g) - Y(zs))} className="p-fill-bad" />}
        {stan === "styk" && <line x1={X(-12)} x2={X(0)} y1={Y(zs)} y2={Y(zs)} style={{ stroke: "var(--red)", strokeWidth: 3 }} />}
        <line x1={28} x2={X(-12)} y1={Y(zs)} y2={Y(zs)} className="p-cons" />
        <T x={26} y={Y(zs) + 4} anchor="end" cls="t-mono t-sm">Z−{mm(zs)}</T>
        <line x1={X(0)} x2={X(9)} y1={Y(-g)} y2={Y(-g)} className="p-cons" />
        <Dim c={c} x1={X(7)} y1={Y(0)} x2={X(7)} y2={Y(-g)} label={mm(g)} lside={1} />
        <circle cx={X(0)} cy={Y(0)} r={3.4} className="pt-acc" /><T x={X(0) + 8} y={Y(0) - 7} cls="t-acc t-b">W</T>
        <T x={X(0) + 8} y={14} cls="t-sm t-b">widok z przodu</T><T x={X(0) + 8} y={32} cls="t-sm">frez ⌀{PLYTKA.frez}</T>
        <T x={X(-6)} y={190} anchor="middle" cls="t-sm">szczęka</T><T x={X(8)} y={186} anchor="middle" cls="t-sm">płytka</T>
        {/* widok z góry: płytka, obie szczęki i tor osi freza */}
        <T x={U(40)} y={14} anchor="middle" cls="t-sm t-b">widok z góry</T>
        {[-12, 80].map((x) => <rect key={x} x={U(x)} y={V(64)} width={r1(12 * m)} height={r1(78 * m)} className="clamp" />)}
        <rect x={U(0)} y={V(PLYTKA.y)} width={r1(PLYTKA.x * m)} height={r1(PLYTKA.y * m)} className="p-con plyta" />
        <rect x={U(-R)} y={V(PLYTKA.y + R)} width={r1((PLYTKA.x + 2 * R) * m)} height={r1((PLYTKA.y + 2 * R) * m)} className="p-cut" />
        {zle && [[-R, R], [PLYTKA.x + R, PLYTKA.x - R]].map(([a, b]) => <path key={a} d={nad(a, b)} fill="none" style={{ stroke: "var(--red)", strokeWidth: 3 }} />)}
        <circle cx={U(-R)} cy={V(25)} r={r1(R * m)} className="tool" />
        <T x={U(40)} y={V(25) + 4} anchor="middle" cls="t-sm">płytka</T><T x={U(40)} y={V(-26)} anchor="middle" cls="t-sm">szczęki po bokach</T>
      </g>}
    </Fig>
  );
}
export default zPrzykladem(Szczeka);
