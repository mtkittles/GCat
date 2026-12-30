import { Code, Dim, Fig, mapper, Pt, Step, T } from "@/components/fig";
import { SladNoza } from "@/components/figs-lazy";
import { Noz, Walek } from "@/components/fig-narzedzia";
import { Glowica } from "@/components/fig-tokarka";

/* Rysunki modułu T2 — narzędzie, obroty, posuw na tokarce. */

/* ================= T2.1: głowica i słowo T ================= */
export function TurretT() {
  // tarcza ośmiopozycyjna w widoku od czoła: rozwartość 350 mm, trzonki 25 mm, wysięg noża 45 mm — w jednej skali
  const cx = 108, cy = 118, u = 0.34, r = 175 * u, naroz = (i: number, R: number) => { const a = (Math.PI / 8) * (2 * i + 1); return `${(cx + (R / Math.cos(Math.PI / 8)) * Math.cos(a)).toFixed(1)},${(cy + (R / Math.cos(Math.PI / 8)) * Math.sin(a)).toFixed(1)}`; };
  return (
    <Fig id="t21tu" code="T0101" title="Głowica rewolwerowa i słowo T0101" h={236} legend={[["acc", "nóż w pozycji pracy"], "noz"]}
      caption={<>Dwie pierwsze cyfry wybierają pozycję w głowicy, a dwie ostatnie rejestr korekcji. Nóż z pozycji 1 jest ustawiony do pracy.</>}>
      {() => (
        <g>
          <polygon points={Array.from({ length: 8 }, (_, i) => naroz(i, r)).join(" ")} className="uchwyt" />
          <circle cx={cx} cy={cy} r={40 * u} className="noz-op" />
          {Array.from({ length: 8 }, (_, i) => {
            const kat = 180 + i * 45, on = i === 0, wiert = i === 2 || i === 5;
            return (
              <g key={i}>
                {/* narzędzie w oprawce: nóż z boku (trzonek 25, płytka na wierzchu) albo wiertło w osi */}
                <g transform={`rotate(${kat} ${cx} ${cy})`}>
                  <rect x={cx + r - 34 * u} y={cy - 24 * u} width={40 * u} height={48 * u} rx={1.5} className="szczeka" />
                  {wiert
                    ? <path d={`M ${cx + r + 6 * u} ${cy - 10 * u} H ${cx + r + 48 * u} L ${cx + r + 54 * u} ${cy} L ${cx + r + 48 * u} ${cy + 10 * u} H ${cx + r + 6 * u} Z`} className="noz-pl" />
                    : <><rect x={cx + r + 6 * u} y={cy - 12.5 * u} width={36 * u} height={25 * u} className="noz-op" />
                      <rect x={cx + r + 33 * u} y={cy - 12.5 * u} width={13 * u} height={6 * u} className={on ? "p-fill-acc" : "noz-pl"} style={on ? { stroke: "var(--accent)", fill: "var(--accent)" } : undefined} /></>}
                </g>
                {(() => { const a = (kat * Math.PI) / 180, x = cx + Math.cos(a) * (r - 19), y = cy + Math.sin(a) * (r - 19); return <text x={x} y={y + 4} textAnchor="middle" style={{ font: "700 12px var(--font-mono)", fill: on ? "var(--accent)" : "var(--ink-2)" }}>{i + 1}</text>; })()}
              </g>
            );
          })}
          <T x={26} y={cy + 24} anchor="middle" cls="t-acc t-sm t-b">praca</T>
          <text x={272} y={96} textAnchor="middle" style={{ font: "700 30px var(--font-mono)", fill: "var(--ink)" }}>
            <tspan style={{ fill: "var(--cm-t)" }}>T</tspan><tspan style={{ fill: "var(--accent)" }}>01</tspan><tspan style={{ fill: "var(--cm-fs)" }}>01</tspan>
          </text>
          <line x1={272} y1={104} x2={250} y2={132} className="p-cons" />
          <line x1={300} y1={104} x2={308} y2={156} className="p-cons" />
          <T x={250} y={146} anchor="middle" cls="t-acc t-b">pozycja</T>
          <T x={250} y={159} anchor="middle" cls="t-mut t-sm">w głowicy</T>
          <T x={308} y={170} anchor="middle" cls="t-b" >korekcja</T>
          <T x={308} y={183} anchor="middle" cls="t-mut t-sm">rejestr nr 1</T>
        </g>
      )}
    </Fig>
  );
}

/* ================= T2.1: korekcje geometrii ================= */
export function ToolOffsets() {
  const m = mapper([-26, 104, -8, 88], [8, 8, 344, 236]);
  return (
    <Fig id="t21of" code="X Z" title="Korekcja geometrii noża" h={252} legend={[["acc", "korekcja X i Z"], "dim", "noz"]}
      notes={<><Code k="acc">geometria: z pomiaru noża</Code><Code k="con">zużycie: z pomiaru przedmiotu</Code></>}
      caption={<>Korekcja podaje położenie ostrza względem punktu bazowego głowicy. Każdy nóż ma własne wartości.</>}>
      {(c) => (
        <g>
          <Glowica m={m} z0={4} z1={76} r={58} rMax={86} />
          <line x1={m.X(4)} y1={m.Y(12)} x2={m.X(90)} y2={m.Y(12)} className="p-cons" />
          <line x1={m.X(64)} y1={m.Y(58)} x2={m.X(64)} y2={m.Y(-2)} className="p-cons" />
          <line x1={m.X(64)} y1={m.Y(58)} x2={m.X(90)} y2={m.Y(58)} className="p-cons" />
          <line x1={m.X(4)} y1={m.Y(12)} x2={m.X(4)} y2={m.Y(-2)} className="p-cons" />
          <Noz typ="zgrubny" tip={[m.X(4), m.Y(12)]} s={m.u} dl={52} kraw={0} />
          <rect x={m.X(8)} y={m.Y(70)} width={32 * m.u} height={20 * m.u} rx={2} className="szczeka" />
          <Pt x={m.X(64)} y={m.Y(58)} label="punkt bazowy" pos="n" cls="t-sm t-b" />
          <T x={m.X(24)} y={m.Y(76)} anchor="middle" cls="t-sm t-mut">głowica</T>
          <Pt x={m.X(4)} y={m.Y(12)} label="ostrze" pos="w" cls="t-acc t-b" dot="pt-acc" />
          <Dim x1={m.X(4)} y1={m.Y(0)} x2={m.X(64)} y2={m.Y(0)} off={0} label="korekcja Z" c={c} cls="t-acc t-b" lside={-1} />
          <Dim x1={m.X(86)} y1={m.Y(12)} x2={m.X(86)} y2={m.Y(58)} label="korekcja X" c={c} cls="t-acc t-b" lside={-1} lpos={0.5} />
        </g>
      )}
    </Fig>
  );
}


/* ================= T2.1: przykład — zmiana noża ================= */
export function ToolChange() {
  const m = mapper([-70, 112, -4, 112], [8, 8, 344, 222]);
  const tc = { z: 72, r: 62 };
  return (
    <Fig id="t21ch" code="T0202" title="Zmiana noża: odjazd, obrót głowicy, dojazd" h={240} legend={["rap", "walek", "noz"]}
      znak="uproszczony" znakOpis="Tor ruchu szybkiego w dwóch osiach zależy od ustawień maszyny. Położenie punktu referencyjnego jest umowne."
      notes={<><Code k="rap">1  G28 U0. → G28 W0.</Code><Code k="con">2  T0202 · 3  G96 S250 M03</Code><Code k="rap">4  G00 X44. Z2.</Code></>}
      caption={<>Głowica obraca się w punkcie referencyjnym, z dala od przedmiotu. Dopiero potem nóż wykańczający dojeżdża przed czoło.</>}>
      {(c) => (
        <g>
          <Walek m={m} pts={[[0, 18.2], [-54.8, 18.2], [-54.8, 20], [-70, 20]]} polowa urwany />
          <line x1={m.X(-70)} y1={m.Y(0)} x2={m.X(112)} y2={m.Y(0)} className="axis-c" />
          <Glowica m={m} z0={tc.z} z1={112} r={tc.r + 40} rMax={112} />
          <Noz typ="wykanczajacy" tip={[m.X(tc.z), m.Y(tc.r)]} s={m.u} dl={42} kraw={0} />
          <line x1={m.X(2)} y1={m.Y(21)} x2={m.X(2)} y2={m.Y(tc.r) + 3} className="p-rap thick" markerEnd={c.a("rap")} />
          <line x1={m.X(2)} y1={m.Y(tc.r)} x2={m.X(tc.z) - 6} y2={m.Y(tc.r)} className="p-rap thick" markerEnd={c.a("rap")} />
          <Step x={m.X(-6)} y={m.Y(46)} n={1} />
          <path d={`M ${m.X(tc.z - 6)} ${m.Y(tc.r + 46)} A ${9 * m.u} ${17 * m.u} 0 0 0 ${m.X(tc.z - 6)} ${m.Y(tc.r + 14)}`} className="p-acc" fill="none" markerEnd={c.a("acc")} />
          <Step x={m.X(tc.z - 22)} y={m.Y(tc.r + 37)} n={2} />
          <T x={m.X(tc.z - 27) - 4} y={m.Y(tc.r + 37) + 4} anchor="end" cls="t-mono t-acc t-b t-sm">T0202</T>
          <Step x={m.X(52)} y={m.Y(24)} n={3} />
          <T x={m.X(58)} y={m.Y(24) + 4} cls="t-mono t-sm">G96 S250 M03</T>
          <line x1={m.X(tc.z) - 3} y1={m.Y(tc.r) + 3} x2={m.X(2) + 4} y2={m.Y(22) - 2} className="p-rap" strokeDasharray="6 4" markerEnd={c.a("rap")} />
          <Step x={m.X(36)} y={m.Y(48)} n={4} />
          <Pt x={m.X(2)} y={m.Y(22)} label="X44 Z2" pos="e" cls="t-mono t-sm" />
          <T x={m.X(-33)} y={m.Y(9) + 4} anchor="middle" cls="t-mut t-sm">wałek po T0101</T>
        </g>
      )}
    </Fig>
  );
}

/* ================= T2.2: G96 i G50 ================= */
export function CssChart() {
  const L = 48, B = 176, Rr = 338, Tt = 26, DM = 80, NM = 4500;
  const X = (d: number) => L + (d / DM) * (Rr - L), Y = (n: number) => B - (n / NM) * (B - Tt);
  const curve = (lim: number) => Array.from({ length: 90 }, (_, i) => { const d = 1 + (i / 89) * (DM - 1); return `${X(d)},${Y(Math.min(lim, (1000 * 200) / (Math.PI * d)))}`; }).join(" ");
  const dL = (1000 * 200) / (Math.PI * 3000);
  return (
    <Fig id="t22cs" code="G96" title="Prędkość obrotowa a średnica przy G96 S200" h={214} legend={[["acc", "prędkość obrotowa"], ["bad", "ograniczenie G50"]]}
      notes={<><Code k="acc">n = 1000 · vc / (π · D)</Code><Code k="bad">G50 S3000, działa poniżej ⌀21,2</Code></>}
      caption={<>Mniejsza średnica wymaga większej prędkości obrotowej, aby prędkość skrawania pozostała taka sama. Blok G50 zatrzymuje jej wzrost na 3000 obr/min.</>}>
      {() => (
        <g>
          <line x1={L} y1={B} x2={Rr} y2={B} className="ax" /><line x1={L} y1={B} x2={L} y2={Tt} className="ax" />
          {[0, 20, 40, 60, 80].map((v) => <T key={v} x={X(v)} y={B + 14} anchor="middle" cls="t-tick">{v}</T>)}
          {[1000, 2000, 3000, 4000].map((v) => <T key={v} x={L - 5} y={Y(v) + 3} anchor="end" cls="t-tick">{v}</T>)}
          <T x={Rr} y={B + 28} anchor="end" cls="t-mut t-sm">średnica ⌀</T>
          <T x={L} y={Tt - 8} cls="t-mut t-sm">obr/min</T>
          <polyline points={curve(NM)} className="p-cons" style={{ fill: "none" }} />
          <polyline points={curve(3000)} className="p-acc thick" style={{ fill: "none" }} />
          <line x1={L} y1={Y(3000)} x2={Rr} y2={Y(3000)} className="p-bad" />
          <line x1={X(dL)} y1={B} x2={X(dL)} y2={Y(3000)} className="p-cons" />
          <T x={X(dL) + 4} y={B - 6} cls="t-mono t-sm">⌀21,2</T>
          <Pt x={X(40)} y={Y((1000 * 200) / (Math.PI * 40))} label="⌀40: 1592" pos="ne" cls="t-mono t-acc" />
        </g>
      )}
    </Fig>
  );
}


/* ================= T2.2: przykład — obroty przy planowaniu ================= */
export function FaceRpm() {
  const L = 48, B = 180, Rr = 330, Tt = 30, DM = 48, NM = 4000;
  const X = (d: number) => L + (d / DM) * (Rr - L), Y = (n: number) => B - (n / NM) * (B - Tt);
  const n = (d: number) => (1000 * 200) / (Math.PI * d);
  const dL = (1000 * 200) / (Math.PI * 3000);
  const curve = Array.from({ length: 80 }, (_, i) => { const d = dL + (i / 79) * (44 - dL); return `${X(d)},${Y(n(d))}`; }).join(" ");
  const ghost = Array.from({ length: 40 }, (_, i) => { const d = 15 + (i / 39) * (dL - 15); return `${X(d)},${Y(n(d))}`; }).join(" ");
  return (
    <Fig id="t22fr" code="G50" title="Prędkość obrotowa podczas planowania czoła" h={222} legend={[["acc", "stała prędkość skrawania"], ["bad", "ograniczenie G50"]]}
      notes={<><Code k="acc">⌀44 → ⌀21,2: vc = 200 m/min</Code><Code k="bad">⌀21,2 → oś: 3000 obr/min, vc maleje</Code></>}
      caption={<>Nóż przesuwa się od prawej do lewej strony wykresu. W zaznaczonym polu działa ograniczenie, więc prędkość skrawania maleje.</>}>
      {() => (
        <g>
          <rect x={L} y={Tt} width={X(dL) - L} height={B - Tt} className="p-fill-bad" opacity={0.18} />
          <line x1={L} y1={B} x2={Rr} y2={B} className="ax" /><line x1={L} y1={B} x2={L} y2={Tt} className="ax" />
          {[0, 10, 20, 30, 40].map((v) => <T key={v} x={X(v)} y={B + 14} anchor="middle" cls="t-tick">{v}</T>)}
          {[1000, 2000, 3000].map((v) => <T key={v} x={L - 5} y={Y(v) + 3} anchor="end" cls="t-tick">{v}</T>)}
          <T x={Rr} y={B + 28} anchor="end" cls="t-mut t-sm">średnica ⌀</T>
          <T x={L} y={Tt - 10} cls="t-mut t-sm">obr/min</T>
          <polyline points={ghost} className="p-cons" style={{ fill: "none" }} />
          <polyline points={curve} className="p-acc thick" style={{ fill: "none" }} />
          <line x1={L} y1={Y(3000)} x2={X(dL)} y2={Y(3000)} className="p-bad thick" style={{ strokeDasharray: "none" }} />
          <Pt x={X(44)} y={Y(n(44))} dot="pt-acc" />
          <T x={X(44) - 12} y={Y(n(44)) - 14} cls="t-mono t-acc t-sm">⌀44: 1447</T>
          <Step x={X(44)} y={Y(n(44)) + 18} n={1} />
          <Pt x={X(dL)} y={Y(3000)} label="⌀21,2" pos="ne" cls="t-mono t-sm t-b" />
          <Step x={X(dL) + 14} y={Y(3000) + 22} n={2} />
          <T x={X(dL / 2)} y={Y(3000) + 18} anchor="middle" cls="t-bad t-sm t-b">limit 3000</T>
          <Step x={X(dL / 2)} y={Y(3000) + 40} n={3} />
          <T x={X(dL / 2)} y={Y(1000)} anchor="middle" cls="t-bad t-sm">vc &lt; 200</T>
        </g>
      )}
    </Fig>
  );
}

/* ================= T2.3: chropowatość teoretyczna ================= */
export function Roughness() {
  const f = 64, re = 58, y0 = 120, n = 4, x0 = 44;
  const h = re - Math.sqrt(re * re - (f / 2) ** 2);
  const arcs = Array.from({ length: n }, (_, i) => {
    const cx = x0 + i * f;
    return `M ${cx - f / 2} ${y0 - h} A ${re} ${re} 0 0 0 ${cx + f / 2} ${y0 - h}`;
  });
  return (
    <Fig id="t23rt" code="Rt" title="Ślad naroża przy posuwie na obrót" h={206} legend={[["acc", "posuw i wysokość nierówności"], "walek"]}
      znak="bez skali" znakOpis="Wysokość nierówności jest znacznie powiększona w stosunku do posuwu."
      notes={<><Code k="acc">Rt ≈ f² / (8 · rε) · 1000 [µm]</Code><Code k="con">f 0,2, rε 0,8: Rt ≈ 6,3 µm, Ra ≈ 1,6 µm</Code></>}
      caption={<>Po każdym obrocie naroże zostawia rowek o szerokości f. Wysokość grzbietów między rowkami to teoretyczna wartość Rt.</>}>
      {(c) => (
        <g>
          <path d={`M ${x0 - f / 2} ${y0 - h} ${arcs.map((a) => a.replace(/^M [^A]+/, "")).join(" ")} L ${x0 + (n - 0.5) * f} 186 L ${x0 - f / 2} 186 Z`} className="p-con walek-kon" />
          <circle cx={x0 + f} cy={y0 - re} r={re} className="p-cons" />
          <Dim x1={x0 + f / 2} y1={y0 - h - 18} x2={x0 + 1.5 * f} y2={y0 - h - 18} off={0} label="f" c={c} cls="t-acc t-b t-mono" />
          <line x1={x0 + 1.5 * f} y1={y0 - h} x2={x0 + 1.5 * f + 40} y2={y0 - h} className="p-cons" />
          <line x1={x0 + 2 * f} y1={y0} x2={x0 + 1.5 * f + 40} y2={y0} className="p-cons" />
          <Dim x1={x0 + 1.5 * f + 34} y1={y0 - h} x2={x0 + 1.5 * f + 34} y2={y0} off={0} label="Rt" c={c} lside={1} cls="t-acc t-b t-mono" />
          <T x={x0 + f} y={y0 - re - 6} anchor="middle" cls="t-mut">naroże rε</T>
        </g>
      )}
    </Fig>
  );
}


/* ================= T2.3: przykład — planowanie czoła ================= */
export function FacePass() {
  const m = mapper([-26, 36, -5, 46], [8, 8, 344, 236]);
  return (
    <Fig id="t23fp" code="G01" title="Planowanie czoła wałka" h={252} legend={["rap", "cut", "allow", "walek", "noz"]}
      notes={<><Code k="rap">1  G00 X44. Z0.</Code><Code k="cut">2  G01 X-1.6 F0.15</Code><Code k="rap">3  G00 Z2.</Code></>}
      caption={<>Tor punktu P kończy się 0,8 mm za osią obrotu, na X−1,6. Naroże obrabia wtedy także środek czoła.</>}>
      {(c) => (
        <g>
          <Walek m={m} pts={[[0, 20], [-26, 20]]} polowa od={-5} urwany />
          <rect x={m.X(0)} y={m.Y(20)} width={0.5 * m.u} height={25 * m.u} className="allow" />
          <line x1={m.X(-26)} y1={m.Y(0)} x2={m.X(36)} y2={m.Y(0)} className="axis-c" />
          <T x={m.X(35)} y={m.Y(0) - 5} anchor="end" cls="t-mut t-sm">oś</T>
          <Noz typ="zgrubny" tip={[m.X(0), m.Y(22)]} s={m.u} dl={22} kraw={2} />
          <line x1={m.X(0)} y1={m.Y(42)} x2={m.X(0)} y2={m.Y(22) - 5} className="p-rap thick" markerEnd={c.a("rap")} />
          <Step x={m.X(-4)} y={m.Y(35)} n={1} />
          <line x1={m.X(0)} y1={m.Y(22)} x2={m.X(0)} y2={m.Y(-0.8) - 3} className="p-cut thick" markerEnd={c.a("cut")} />
          <Step x={m.X(5)} y={m.Y(10)} n={2} />
          <line x1={m.X(0)} y1={m.Y(-0.8)} x2={m.X(7)} y2={m.Y(-0.8)} className="p-rap thick" markerEnd={c.a("rap")} />
          <Step x={m.X(11)} y={m.Y(-2.4)} n={3} />
          <Pt x={m.X(0)} y={m.Y(22)} label="X44 Z0" pos="nw" cls="t-mono t-sm" />
          <Pt x={m.X(0)} y={m.Y(-0.8)} label="X−1,6" pos="sw" cls="t-mono t-cut t-b t-sm" />
          <T x={m.X(-14)} y={m.Y(10) + 4} anchor="middle" cls="t-mut t-sm">pręt ⌀40</T>
          <T x={m.X(3)} y={m.Y(16) + 4} cls="t-mut t-sm">naddatek 0,5</T>
        </g>
      )}
    </Fig>
  );
}

/* ================= T2.3: planowanie do osi ================= */
export function FaceCenter() {
  const m = mapper([-7, 5, -3, 5], [8, 8, 344, 212]);
  const re = 0.8;
  return (
    <Fig id="t23fc" code="oś" title="Koniec planowania na X−1,6 i na X0" h={228} legend={["cut", ["bad", "naroże, gdy ruch kończy się na X0"], "walek", "noz"]}
      notes={<><Code k="cut">G01 X-1.6 F0.15</Code><Code k="bad">G01 X0.: na środku zostaje czop</Code></>}
      caption={<>Na X0 naroże R0,8 nie sięga jeszcze środka czoła. Na X−1,6 styka się z czołem dokładnie na osi obrotu.</>}>
      {(c) => (
        <g>
          <defs><clipPath id="t23fc-c"><rect x={m.X(-7)} y={m.Y(5)} width={12 * m.u} height={8 * m.u} /></clipPath></defs>
          <Walek m={m} pts={[[0, 5], [-7, 5]]} polowa od={-3} urwany samoCzolo />
          <g clipPath="url(#t23fc-c)"><Noz typ="zgrubny" tip={[m.X(0), m.Y(-re)]} s={m.u} kraw={0} glowica={false} /></g>
          <line x1={m.X(-7)} y1={m.Y(0)} x2={m.X(5)} y2={m.Y(0)} className="axis-c" />
          <T x={m.X(-6.8)} y={m.Y(0) - 5} cls="t-mut t-sm">oś</T>
          <circle cx={m.X(re)} cy={m.Y(re)} r={re * m.u} className="p-bad" style={{ fill: "none" }} />
          <line x1={m.X(0)} y1={m.Y(4.8)} x2={m.X(0)} y2={m.Y(-re) - 3} className="p-cut thick" markerEnd={c.a("cut")} />
          <circle cx={m.X(re)} cy={m.Y(0)} r={re * m.u} className="p-cons" />
          <T x={m.X(-0.3)} y={m.Y(3)} anchor="end" cls="t-cut t-b t-mono">X−1.6</T>
          <T x={m.X(-0.3)} y={m.Y(1.2)} anchor="end" cls="t-bad">naroże przy X0</T>
          <Pt x={m.X(0)} y={m.Y(0)} label="W" pos="sw" cls="t-acc t-b" dot="pt-acc" />
        </g>
      )}
    </Fig>
  );
}

export const t2Figs = {
  "t21-turret": () => <TurretT />,
  "t21-offsets": () => <ToolOffsets />,
  "t21-change": () => <ToolChange />,
  "t22-css": () => <CssChart />,
  "t22-face": () => <FaceRpm />,
  "t23-rt": () => <Roughness />,
  "t23-slad": () => <SladNoza />,
  "t23-face": () => <FaceCenter />,
  "t23-pass": () => <FacePass />,
};
