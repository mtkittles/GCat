import { Code, Dim, Fig, T } from "./fig";
import { Gwintownik, Ostrza } from "./fig-narzedzia";
import { sciezkaZarysu } from "@/lib/zarys-gwintu";

/* Rysunki haseł słownika (paczka UE): posuwy, kąt przystawienia, przekrój warstwy skrawanej. */

/* ================= posuw na obrót i posuw minutowy ================= */
export function FeedsDiag() {
  const top = 78, f = 20, marks = [150, 130, 110, 90];
  return (
    <Fig id="feeds" code="F" title="Posuw na obrót fn i posuw minutowy vf" h={212} legend={[["acc", "posuw na obrót fn"], ["cut", "posuw minutowy vf"], "plyta"]}
      notes={<><Code k="cut">vf = fn · n</Code><Code k="acc">frezowanie: fn = fz · z</Code></>}
      caption={<>Posuw na obrót <b>fn</b> to droga narzędzia na jeden obrót wrzeciona, posuw minutowy <b>vf</b> — droga na minutę.</>}>
      {(c) => (
        <g>
          <T x={86} y={22} anchor="middle" cls="t-b">jeden obrót</T>
          <rect x={22} y={top} width={128} height={84} className="p-con plyta" />
          <line x1={10} y1={top + 42} x2={164} y2={top + 42} className="axis-c" />
          {marks.map((x) => <line key={x} x1={x} y1={top} x2={x} y2={top + 84} className="p-cons" />)}
          <path d={`M ${marks[3]} ${top} l -9 -30 h 26 l -5 30 z`} className="p-fill-acc" />
          <path d={`M ${marks[3]} ${top} l -9 -30 h 26 l -5 30 z`} className="p-acc" />
          <Dim x1={marks[2]} y1={top - 10} x2={marks[1]} y2={top - 10} label="fn" c={c} lside={-1} cls="t-mono t-acc t-b" />
          <path d="M 156 96 A 10 26 0 0 1 156 144" className="rot" markerEnd={c.a("dim")} />
          <T x={172} y={104} cls="t-mono">n</T>
          <T x={86} y={186} anchor="middle" cls="t-mut">odstęp śladów fn</T>

          <line x1={184} y1={34} x2={184} y2={196} className="p-cons" />
          <T x={272} y={22} anchor="middle" cls="t-b">jedna minuta</T>
          <line x1={202} y1={120} x2={340} y2={120} className="p-cut thick" markerEnd={c.a("cut")} />
          {Array.from({ length: 6 }, (_, i) => <line key={i} x1={202 + i * f} y1={112} x2={202 + i * f} y2={128} className="p-dim" />)}
          <Dim x1={202} y1={104} x2={202 + f} y2={104} label="fn" c={c} lside={-1} cls="t-mono t-acc t-b" />
          <T x={272} y={150} anchor="middle" cls="t-cut t-b">vf — droga w ciągu minuty</T>
          <T x={272} y={168} anchor="middle" cls="t-mut">n obrotów, każdy po fn</T>
        </g>
      )}
    </Fig>
  );
}

/* ================= kąt przystawienia a grubość wióra ================= */
export function KappaDiag() {
  const y1 = 70, y2 = 150, f = 40;
  return (
    <Fig id="kappa" code="κr" title="Kąt przystawienia a grubość wióra" h={214} legend={[["acc", "krawędź i przekrój wióra"], "dim", ["cut", "kierunek posuwu"]]}
      notes={<Code k="acc">h = f · sin κr</Code>}
      caption={<>Pomarańczowe pole to przekrój warstwy zbieranej w jednym obrocie. Przy mniejszym <b>κr</b> ten sam posuw rozkłada się na dłuższy odcinek krawędzi: wiór jest cieńszy i szerszy.</>}>
      {(c) => (
        <g>
          <T x={92} y={24} anchor="middle" cls="t-b">κr = 90°</T>
          <path d={`M 72 ${y2} V ${y1} h ${f} V ${y2} z`} className="p-fill-acc" />
          <line x1={72} y1={y2} x2={72} y2={y1} className="p-acc thick" />
          <line x1={72 + f} y1={y2} x2={72 + f} y2={y1} className="p-acc" />
          <Dim x1={72} y1={y1 - 12} x2={72 + f} y2={y1 - 12} label="h = f" c={c} lside={-1} cls="t-mono t-acc t-b" />
          <Dim x1={48} y1={y1} x2={48} y2={y2} label="ap" c={c} lside={-1} cls="t-mono" />
          <line x1={36} y1={y2} x2={150} y2={y2} className="p-con" />
          <path d={`M 90 ${y2} A 18 18 0 0 0 72 ${y2 - 18}`} className="p-dim" />
          <line x1={72} y1={176} x2={72 + f} y2={176} className="p-cut" markerEnd={c.a("cut")} />
          <T x={72 + f + 8} y={180} cls="t-cut">posuw f</T>

          <line x1={180} y1={34} x2={180} y2={196} className="p-cons" />
          <T x={272} y={24} anchor="middle" cls="t-b">κr = 45°</T>
          <path d={`M 212 ${y2} L 292 ${y1} h ${f} L ${212 + f} ${y2} z`} className="p-fill-acc" />
          <line x1={212} y1={y2} x2={292} y2={y1} className="p-acc thick" />
          <line x1={212 + f} y1={y2} x2={292 + f} y2={y1} className="p-acc" />
          <Dim x1={252} y1={110} x2={272} y2={130} label="h" c={c} lside={1} cls="t-mono t-acc t-b" />
          <line x1={196} y1={y2} x2={346} y2={y2} className="p-con" />
          <path d={`M 234 ${y2} A 22 22 0 0 0 227.6 ${y2 - 15.6}`} className="p-dim" />
          <T x={240} y={y2 - 6} cls="t-mono">κr</T>
          <line x1={212} y1={176} x2={212 + f} y2={176} className="p-cut" markerEnd={c.a("cut")} />
          <T x={212 + f + 8} y={180} cls="t-cut">ten sam posuw f</T>
        </g>
      )}
    </Fig>
  );
}

/* ================= przekrój warstwy skrawanej i siła ================= */
export function ChipAreaDiag() {
  return (
    <Fig id="chiparea" code="kc" title="Przekrój warstwy skrawanej i siła skrawania" h={190} legend={[["acc", "przekrój warstwy"], "dim", ["fc", "siła skrawania Fc"]]}
      notes={<Code k="acc">Fc = kc · ap · fn</Code>}
      caption={<>Przy toczeniu ostrze zbiera w jednym obrocie warstwę o przekroju <b>ap · fn</b>. Opór właściwy <b>kc</b> mówi, ile niutonów siły skrawania przypada na każdy milimetr kwadratowy tego przekroju.</>}>
      {(c) => (
        <g>
          <rect x={70} y={48} width={64} height={104} className="p-fill-acc" />
          <rect x={70} y={48} width={64} height={104} className="p-acc" />
          <T x={102} y={104} anchor="middle" cls="t-mono t-b">ap · fn</T>
          <Dim x1={70} y1={166} x2={134} y2={166} label="fn" c={c} lside={1} cls="t-mono t-acc t-b" />
          <Dim x1={46} y1={48} x2={46} y2={152} label="ap" c={c} lside={-1} cls="t-mono t-acc t-b" />
          <line x1={196} y1={56} x2={196} y2={140} className="p-fc thick" markerEnd={c.a("bad")} />
          <T x={208} y={92} cls="t-fc t-b">Fc — siła skrawania</T>
          <T x={208} y={110} cls="t-mut">kc niutonów na każdy mm²</T>
          <T x={208} y={126} cls="t-mut">przekroju</T>
        </g>
      )}
    </Fig>
  );
}

/* ================= skok gwintu P ================= */
export function PitchDiag() {
  const P = 32, y0 = 88, x0 = 18, n = 4;
  // zarys metryczny 60° w przekroju, od środka wierzchołka do środka wierzchołka
  const d = `M ${x0} ${y0 + 70} V ${y0} ${sciezkaZarysu({ P, n, x0, y0 })} V ${y0 + 70} Z`;
  return (
    <Fig id="pitch" code="P" title="Skok gwintu P a posuw" h={210} legend={["con", ["acc", "jeden obrót"], "dim"]}
      notes={<><Code k="acc">G94: F = n · P</Code><Code k="acc">G95: F = P</Code><Code k="dim">otwór pod gwintownik ≈ D − P</Code></>}
      caption={<>Skok <b>P</b> to odległość między sąsiednimi grzbietami wzdłuż osi. Na jeden obrót wrzeciona narzędzie przesuwa się dokładnie o P.</>}>
      {(c) => (
        <g>
          <path d={d} fill={c.hatch} className="p-con" />
          <line x1={10} y1={y0 + 70} x2={x0 + n * P + 14} y2={y0 + 70} className="axis-c" />
          <T x={x0 + n * P / 2} y={y0 + 84} anchor="middle" cls="t-mut t-sm">oś gwintu</T>
          {[1, 2].map((k) => <line key={k} x1={x0 + k * P} y1={y0 - 2} x2={x0 + k * P} y2={y0 - 18} className="p-ext" />)}
          <Dim x1={x0 + P} y1={y0 - 14} x2={x0 + 2 * P} y2={y0 - 14} label="P" c={c} lside={-1} cls="t-mono t-acc t-b" />
          <line x1={x0 + n * P} y1={y0} x2={x0 + n * P + 18} y2={y0} className="p-ext" />
          <Dim x1={x0 + n * P + 14} y1={y0} x2={x0 + n * P + 14} y2={y0 + 70} label="D/2" c={c} lside={-1} cls="t-mono" />
          <T x={x0 + n * P / 2} y={y0 + 48} anchor="middle" cls="t-mut t-sm">gwint zewnętrzny</T>

          <line x1={192} y1={28} x2={192} y2={176} className="p-cons" />
          <T x={278} y={28} anchor="middle" cls="t-b">jeden obrót → droga P</T>
          <g transform="translate(240 96)"><Ostrza x={0} y={0} d={52} z={3} obrot={30} okrag={false} /></g>
          <path d="M 240 64 A 32 32 0 1 1 212.3 80" className="p-acc thick" fill="none" markerEnd={c.a("acc")} />
          <T x={240} y={100} anchor="middle" cls="t-mono t-sm">n</T>
          <line x1={282} y1={96} x2={340} y2={96} className="p-acc thick" markerEnd={c.a("acc")} />
          <Dim x1={282} y1={80} x2={340} y2={80} label="P" c={c} lside={-1} cls="t-mono t-acc t-b" />
          <T x={311} y={118} anchor="middle" cls="t-mut t-sm">ruch osi</T>
          <T x={278} y={160} anchor="middle" cls="t-mut">posuw na obrót = skok</T>
        </g>
      )}
    </Fig>
  );
}

/* ================= nakrój gwintownika a głębokość otworu ================= */
export function TapChamferDiag() {
  // gwintownik ⌀52 px, skok 13 px, nakrój 2,5 zwoju; ścianki według zapisu gwintu wewnętrznego: linia gruba na średnicy otworu, cienka na średnicy gwintu
  const top = 54, P = 13, gw = 8 * P, nak = 2.5 * P, zap = 20, r = 26, rk = r - 0.54 * P, cx = 112, kon = rk / Math.tan((59 * Math.PI) / 180);
  const yG = top + gw, yN = yG + nak, bottom = yN + zap, dol = bottom + kon + 14, xP = 196;
  return (
    <Fig id="tap-chamfer" code="nakrój" title="Nakrój gwintownika a głębokość otworu" h={262} legend={["con", ["acc", "koniec pełnego gwintu"], "stock", "dim"]}
      notes={<Code k="dim">L_otw ≥ L_gw + z · P + zapas</Code>}
      caption={<>Pełny zarys gwintu kończy się tam, gdzie zaczyna się stożkowy nakrój — kilka zwojów wyżej, niż stoi czubek gwintownika. Otwór nieprzelotowy musi więc być głębszy niż gwint o długość nakroju (forma C: 2–3 zwoje, forma E: 1,5–2) i o zapas na wiór nad stożkiem wiertła.</>}>
      {(c) => (
        <g>
          <path d={`M 26 ${top} H ${cx - rk} V ${bottom} L ${cx} ${bottom + kon} L ${cx + rk} ${bottom} V ${top} H ${xP} V ${dol} H 26 Z`} fill={c.hatch} className="p-con" />
          {[-1, 1].map((s) => <line key={s} x1={cx + s * r} y1={top} x2={cx + s * r} y2={yG} className="p-dim" />)}
          <line x1={cx - rk} y1={bottom} x2={cx + rk} y2={bottom} className="p-cons" />
          <Gwintownik id="slw-gw" x={cx} yTip={yN} d={2 * r} p={P} gw={11 * P} nakroj={nak} l={yN - 14} rowki="proste" />
          <line x1={cx - r - 6} y1={yG} x2={334} y2={yG} className="p-acc" />
          {[top, yN, bottom].map((y) => <line key={y} x1={y === top ? xP : cx + 8} y1={y} x2={y === yN ? 292 : 334} y2={y} className="p-ext" />)}
          <Dim x1={228} y1={top} x2={228} y2={yG} label="" c={c} /><T x={234} y={(top + yG) / 2 + 4} cls="t-mono t-acc t-b">L_gw</T>
          <Dim x1={228} y1={yG} x2={228} y2={yN} label="" c={c} /><T x={234} y={(yG + yN) / 2 + 4} cls="t-mono">z · P</T>
          <Dim x1={228} y1={yN} x2={228} y2={bottom} label="" c={c} /><T x={234} y={(yN + bottom) / 2 + 4} cls="t-mono">zapas</T>
          <Dim x1={314} y1={top} x2={314} y2={bottom} label="" c={c} /><T x={320} y={(top + yG) / 2 + 4} cls="t-mono t-b">L_otw</T>
          <T x={cx + r + 8} y={28} cls="t-b">gwintownik</T>
          <T x={cx - 14} y={bottom + kon + 2} anchor="end" cls="t-mut t-sm">stożek wiertła</T>
        </g>
      )}
    </Fig>
  );
}

/* ================= wejście po rampie ================= */
export function RampDiag() {
  const y0 = 86, ap = 44, x0 = 40, L = 220, r = 16;
  const x1 = x0 + L;
  return (
    <Fig id="ramp" code="rampa" title="Wejście po rampie: kąt, głębokość i długość" h={214} legend={["cut", "tool", "con", "dim"]}
      notes={<><Code k="dim">L = ap / tan α</Code><Code k="cut">G01 X… Z… F…</Code></>}
      caption={<>Frez zjeżdża na głębokość <b>ap</b> ruchem jednocześnie w płaszczyźnie i w Z. Mały kąt <b>α</b> oznacza długą rampę.</>}>
      {(c) => (
        <g>
          <rect x={14} y={y0} width={332} height={96} fill={c.hatch} className="p-con" />
          <path d={`M ${x0 - r} ${y0} L ${x1 + r} ${y0 + ap} V ${y0} Z`} className="cut-zone" />
          <line x1={x0} y1={y0} x2={x1} y2={y0 + ap} className="p-cut thick" markerEnd={c.a("cut")} />
          <rect x={x0 - r} y={y0 - 60} width={2 * r} height={60} className="tool" />
          <rect x={x1 - r} y={y0 + ap - 60} width={2 * r} height={60} className="tool" />
          <line x1={x0 - r} y1={y0} x2={x1 + r} y2={y0 + ap} className="p-con" />
          <Dim x1={x0} y1={y0 + ap + 36} x2={x1} y2={y0 + ap + 36} label="L" c={c} lside={-1} cls="t-mono t-b" />
          <Dim x1={x1 + r + 14} y1={y0} x2={x1 + r + 14} y2={y0 + ap} label="ap" c={c} lside={-1} cls="t-mono t-acc t-b" />
          <path d={`M ${x0 - r + 60} ${y0} A 60 60 0 0 1 ${x0 - r + 60 * Math.cos(Math.atan2(ap, L + 2 * r))} ${y0 + 60 * Math.sin(Math.atan2(ap, L + 2 * r))}`} className="p-dim" />
          <T x={x0 - r + 66} y={y0 + 16} cls="t-mono t-dim">α</T>
          <T x={180} y={y0 - 68} anchor="middle" cls="t-mut t-sm">frez na początku i na końcu rampy</T>
        </g>
      )}
    </Fig>
  );
}

/* ================= helisa: posuw środka a posuw na obwodzie ================= */
export function HelixFeedDiag() {
  const cx = 120, cy = 112, Rm = 72, Rc = 20, Rv = Rm - Rc;
  return (
    <Fig id="helix-feed" code="Vf" title="Frezowanie otworu po helisie: tor środka i posuw" h={226} legend={["con", "tool", ["cons", "tor środka D_vf"], ["acc", "posuw na obwodzie Vfm"], ["cut", "posuw środka Vf"]]}
      notes={<><Code k="dim">D_vf = D_m − D_c</Code><Code k="cut">Vf = Vfm · (D_m − D_c) / D_m</Code></>}
      caption={<>Ostrza krążą po otworze <b>D_m</b>, a środek freza po mniejszym okręgu <b>D_vf</b>. Dlatego posuw środka <b>Vf</b> jest mniejszy od posuwu na obwodzie <b>Vfm</b>.</>}>
      {(c) => (
        <g>
          <rect x={16} y={cy - 92} width={208} height={184} className="p-con plyta" />
          <circle cx={cx} cy={cy} r={Rm} className="hole-top" />
          <circle cx={cx} cy={cy} r={Rv} className="p-cons" />
          <circle cx={cx + Rv} cy={cy} r={Rc} className="tool" />
          <circle cx={cx + Rv} cy={cy} r={2} className="pt" />
          <path d={`M ${cx + Rv} ${cy - 34} A ${Rv} ${Rv} 0 0 0 ${cx + Rv * Math.cos(-1.1)} ${cy + Rv * Math.sin(-1.1)}`} className="p-cut thick" markerEnd={c.a("cut")} />
          <path d={`M ${cx + Rm} ${cy - 30} A ${Rm} ${Rm} 0 0 0 ${cx + Rm * Math.cos(-1.1)} ${cy + Rm * Math.sin(-1.1)}`} className="p-acc thick" markerEnd={c.a("acc")} />
          <T x={cx + Rv - 28} y={cy - 46} anchor="end" cls="t-cut t-b">Vf</T>
          <T x={cx + Rm + 4} y={cy - 36} cls="t-acc t-b">Vfm</T>
          <Dim x1={cx - Rm} y1={cy + Rm + 14} x2={cx + Rm} y2={cy + Rm + 14} label="D_m" c={c} lside={-1} cls="t-mono t-b" />
          <Dim x1={cx - Rv} y1={cy + 30} x2={cx + Rv} y2={cy + 30} label="D_vf" c={c} lside={-1} cls="t-mono" />
          <Dim x1={cx + Rv - Rc} y1={cy + Rc + 12} x2={cx + Rv + Rc} y2={cy + Rc + 12} label="D_c" c={c} lside={1} cls="t-mono" />

          <line x1={244} y1={30} x2={244} y2={194} className="p-cons" />
          <T x={302} y={44} anchor="middle" cls="t-b">przykład</T>
          <T x={302} y={70} anchor="middle" cls="t-mono t-sm">D_m 40, D_c 10</T>
          <T x={302} y={90} anchor="middle" cls="t-mono t-sm">D_vf = 30 → R15</T>
          <T x={302} y={118} anchor="middle" cls="t-mono t-sm t-acc">Vfm 300 mm/min</T>
          <T x={302} y={138} anchor="middle" cls="t-mono t-sm t-cut">Vf = 300 · 30/40</T>
          <T x={302} y={156} anchor="middle" cls="t-mono t-sm t-cut">= 225 mm/min</T>
        </g>
      )}
    </Fig>
  );
}
