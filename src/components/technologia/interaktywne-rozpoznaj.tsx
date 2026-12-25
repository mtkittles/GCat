"use client";

import PasekRysunku from "@/components/PasekRysunku";
import { useId, useState } from "react";
import { Dim, Fig, FigDefs, figCtx, T, type Ctx } from "@/components/fig";
import { metoda, type Pkt } from "@/lib/metody";
import { etapy, KORPUS, ODPOWIEDZI, R_GLOW, R_LOZ, RYS, SEKWENCJE, stan, WSKAZOWKI, X, zawez, type Wsk, type Zabieg } from "@/lib/zabiegi";
import { usePrzebieg } from "./interaktywne-atlas";
import { Odtworz, Przyciski, Suwak } from "@/components/sterowanie";
import { Pytanie } from "./interaktywne-przedmiot";
import { Glowny, mod1, n2, obrotV, P, Posuw, Proste, Rowki, SCHEMATY, TAU } from "./schematy-metod";
import { zOpisami } from "@/lib/opisy";

/*
  Lekcja 1.3 (raport 01–09, F2b2): cztery sekwencje na jednym korpusie, wiercenie na tokarce i zawężanie po wskazówkach.
  Do wyboru odpowiedzi rysunek nie nazywa zabiegu; po wyborze wyróżnia pracujące krawędzie i nazywa ruchy.
*/

const { yT, yB, nad, rK0, rK } = RYS;

/** Korpus z dwoma otworami; xe: dokąd dojechała głowica (null = płaszczyzna gotowa). */
function Korpus({ c, id, praca }: { c: Ctx; id: Zabieg; praca: number }) {
  const s = stan(id, praca), xL = X(KORPUS.lozysko.x), xK = X(KORPUS.kolek.x), x0 = X(0), x1 = X(KORPUS.dl);
  const gora = (x: number) => (s.xe === null || x <= s.xe ? yT : yT - nad);
  const brzeg = (a: number, b: number): Pkt[] => (s.xe !== null && s.xe > a && s.xe < b ? [[a, yT], [s.xe, yT], [s.xe, yT - nad], [b, yT - nad]] : [[a, gora(b)], [b, gora(b)]]);
  const bok = (cx: number, h: Pkt[], z: 1 | -1): Pkt[] => h.map(([r, y], i) => [cx + z * r, i ? y : Math.min(y, gora(cx + z * r))]);
  const lewy = bok(xL, s.lozysko, -1), prawy = bok(xL, s.lozysko, 1);
  const czesci: Pkt[][] = [[...brzeg(x0, lewy[0][0]).slice(0, -1), ...lewy, [x0, yB]]];
  const lacz = (pts: Pkt[]) => czesci.push(pts);
  if (!s.kolek) lacz([[prawy[prawy.length - 1][0], yB], ...prawy.slice().reverse(), ...brzeg(prawy[0][0], x1).slice(1), [x1, yB]]);
  else {
    const kl = bok(xK, s.kolek, -1), kp = bok(xK, s.kolek, 1), slepy = s.kolek[s.kolek.length - 1][0] < 1e-6;
    if (slepy) lacz([...prawy.slice().reverse(), ...kl, ...kp.slice(0, -1).reverse(), [x1, yT], [x1, yB]]);
    else { lacz([...prawy.slice().reverse(), ...kl]); lacz([...kp.slice().reverse(), [x1, yT], [x1, yB]]); }
  }
  const r0 = s.lozysko[0][0];
  return (
    <g>
      {czesci.map((p, i) => <path key={i} d={P(p)} fill={c.hatch} className="p-con" />)}
      <path d={`M${n2(xL - r0)} ${gora(xL)}H${n2(xL + r0)}M${n2(xL - s.lozysko[s.lozysko.length - 1][0])} ${yB}H${n2(xL + s.lozysko[s.lozysko.length - 1][0])}`} className="p-ext" />
      <line x1={xL} y1={yT - 12} x2={xL} y2={yB + 10} className="axis-c" />{s.kolek && <line x1={xK} y1={yT - 12} x2={xK} y2={yB + 10} className="axis-c" />}
    </g>
  );
}

function Narzedzie({ id, praca, odjazd, k, ostrza }: { id: Zabieg; praca: number; odjazd: number; k: string; ostrza: string }) {
  const { x, y: y0 } = stan(id, praca).narz, y = y0 - 250 * odjazd, ph = praca * 24;
  if (id === "frezowanie") return (
    <g>
      <rect x={n2(x - 24)} y={-10} width={48} height={62} className="holder" />
      <path d={P([[x - 34, 52], [x + 34, 52], [x + R_GLOW - 7, yT - 26], [x + R_GLOW - 7, yT - 5], [x - R_GLOW + 7, yT - 5], [x - R_GLOW + 7, yT - 26]])} className="cutter" />
      {Array.from({ length: 6 }, (_, i) => { const a = mod1((i + praca * 40) / 6) * TAU, q = x + (R_GLOW - 5) * Math.cos(a), w = 3 + 5 * Math.abs(Math.sin(a)); return Math.sin(a) > -0.05 ? <path key={i} d={P([[q - w, yT - 16], [q + w, yT - 16], [q + w * 0.8, yT], [q - w * 0.8, yT]])} className={ostrza} /> : null; })}
    </g>
  );
  if (id === "wiercenie") { const yk = y - 6.1; return (
    <g>
      <rect x={n2(x - 17)} y={n2(y - 162)} width={34} height={36} className="holder" />
      <path d={P([[x - rK0, y - 126], [x + rK0, y - 126], [x + rK0, yk], [x, y], [x - rK0, yk]])} className="cutter" />
      <Rowki id={`${k}r`} x={x - rK0} y={y - 112} w={2 * rK0} h={105} ph={ph} skok={24} />
      <path d={`M${n2(x - rK0)} ${n2(yk)}L${n2(x)} ${n2(y)}L${n2(x + rK0)} ${n2(yk)}`} className={ostrza} fill="none" />
    </g>
  ); }
  if (id === "rozwiercanie") { const yk = y - rK, yc = y - rK0 + 2; return (
    <g>
      <rect x={n2(x - 17)} y={n2(y - 170)} width={34} height={36} className="holder" /><rect x={n2(x - 8)} y={n2(y - 134)} width={16} height={56} className="cutter" />
      <path d={P([[x - rK, y - 80], [x + rK, y - 80], [x + rK, yk], [x + rK0 - 2, yc], [x - rK0 + 2, yc], [x - rK, yk]])} className="cutter" />
      <Proste r={rK} y0={y - 80} y1={yk} ph={ph} cx={x} />
      <path d={`M${n2(x - rK)} ${n2(yk)}L${n2(x - rK0 + 2)} ${n2(yc)}M${n2(x + rK)} ${n2(yk)}L${n2(x + rK0 - 2)} ${n2(yc)}`} className={ostrza} fill="none" />
    </g>
  ); }
  const a = praca * 11 * TAU, q = Math.cos(a), przod = Math.sin(a) >= 0, w = 40;
  const plytka = <path d={P([[x + (w - 8) * q, y - 9], [x + R_LOZ * q, y], [x + (R_LOZ - 4) * q, y + 10], [x + (w - 8) * q, y + 11]])} className={ostrza} />;
  return (
    <g>
      {!przod && plytka}
      <rect x={n2(x - 46)} y={n2(y - 170)} width={92} height={42} className="holder" /><rect x={n2(x - w)} y={n2(y - 128)} width={2 * w} height={144} className="cutter" />
      {przod && plytka}
    </g>
  );
}

/** Średnica obrabianego otworu przed zabiegiem i po nim, do porównania. */
function Wymiar({ c, id, praca }: { c: Ctx; id: Zabieg; praca: number }) {
  if (id === "frezowanie" || (praca > 0 && praca < 1) || (id === "wiercenie" && praca === 0)) return null;
  const o = id === "wytaczanie" ? KORPUS.lozysko : KORPUS.kolek, po = praca === 1, s = stan(id, praca), h = id === "wytaczanie" ? s.lozysko : s.kolek!, r = h[h.length - 1][0], x = X(o.x);
  const txt = `⌀${(po && id !== "wiercenie" ? o.d : o.wstepny).toLocaleString("pl-PL")}${po && id === "rozwiercanie" ? " H7" : ""}`;
  return id === "wytaczanie" ? <Dim c={c} x1={x - r} y1={yB} x2={x + r} y2={yB} off={16} label={txt} lside={1} />
    : <g><line x1={n2(x - r)} y1={yB} x2={n2(x - r)} y2={yB + 16} className="p-ext" /><line x1={n2(x + r)} y1={yB} x2={n2(x + r)} y2={yB + 16} className="p-ext" /><T x={x} y={yB + 28} anchor="middle" cls="t-mono t-dim">{txt}</T></g>;
}

/** Strzałki ruchu; nazwy dopiero po odpowiedzi. */
function Ruchy({ c, id, praca, nazwy }: { c: Ctx; id: Zabieg; praca: number; nazwy: boolean }) {
  const { x } = stan(id, praca).narz;
  if (id === "frezowanie" && (x < 10 || x > 345)) return null;
  if (id === "frezowanie") { const xs = Math.min(290, Math.max(60, x)), z = xs < 180; return <g>
    <Glowny c={c} d={obrotV(30, 36, xs)} /><Posuw c={c} d={z ? `M${n2(xs + 50)} 12h36` : `M${n2(xs - 86)} 12h36`} />
    {nazwy && <><T x={n2(z ? xs + 92 : xs - 92)} y={16} anchor={z ? "start" : "end"} cls="t-sm">posuw</T><T x={n2(z ? xs + 44 : xs - 44)} y={36} anchor={z ? "start" : "end"} cls="t-sm t-acc">ruch główny</T></>}
  </g>; }
  const r = id === "wytaczanie" ? 58 : 26, lewo = id !== "wytaczanie";
  return <g>
    <Glowny c={c} d={obrotV(36, r, x)} /><Posuw c={c} d={lewo ? `M${n2(x - r - 14)} 20V52` : `M${n2(x + r + 16)} 20V52`} />
    {nazwy && (lewo ? <><T x={n2(x - r - 22)} y={34} anchor="end" cls="t-sm">posuw</T><T x={n2(x - r - 22)} y={48} anchor="end" cls="t-sm t-acc">i obrót (ruch główny)</T></>
      : <><T x={n2(x + r + 24)} y={34} cls="t-sm">posuw</T><T x={n2(x + r + 24)} y={48} cls="t-sm t-acc">i obrót (ruch główny)</T></>)}
  </g>;
}

export function RozpoznajZabieg() {
  const id = useId(), k = id.replace(/[^a-zA-Z0-9]/g, "");
  const [nr, setNr] = useState(0);
  const [odp, setOdp] = useState<Partial<Record<Zabieg, Zabieg>>>({});
  const p = usePrzebieg();
  const s = SEKWENCJE[nr], o = odp[s.id], trafione = SEKWENCJE.filter((x) => odp[x.id] === x.id).length, { praca, odjazd } = etapy(p.u);
  const nazwa = (z: Zabieg) => ODPOWIEDZI.find(([a]) => a === z)![1];
  return (
    <Fig id="trz" title={`Rozpoznaj zabieg: sekwencja ${nr + 1} z 4`} h={238}
      caption="Jeden korpus w przekroju, cztery zabiegi. Schemat bez skali: naddatek płaszczyzny i otworu pod kołek jest pogrubiony. Wymiary to przykład GCat."
      notes={<div className="wzor-suwaki fig-ws rz-notes">
        <Przyciski label="Sekwencja" radio v={String(nr)} set={(v) => { setNr(Number(v)); p.odNowa(); }} items={SEKWENCJE.map((_, i) => [String(i), `${i + 1}`])} />
        <p className="t83-dna">{s.widac}</p>
        <div className="ws-rows"><Suwak id={`${id}-u`} n="Przebieg" min={0} max={100} step={1} v={Math.round(p.u * 100)} set={(v) => p.ustaw(v / 100)} txt={`${Math.round(p.u * 100)}%`} /></div>
        <div className="ia-akcje"><Odtworz play={p.play} set={p.przelacz} /><button type="button" className="ia-play" onClick={() => p.ustaw(0)}>Przed</button><button type="button" className="ia-play" onClick={() => p.ustaw(1)}>Po</button></div>
        <div className="rz-grupa">
          <p className="mz-q">Jaki to zabieg?</p>
          <div className="wq-odp rz-odp" role="group" aria-label="Odpowiedzi">
            {ODPOWIEDZI.map(([z, n]) => <button key={z} type="button" aria-pressed={o === z} className={o === z ? (z === s.id ? "is-ok" : "is-zle") : undefined} onClick={() => setOdp({ ...odp, [s.id]: z })}>{n}</button>)}
          </div>
          <div aria-live="polite">
            {o && <div className="met-karta">
              <p className="mz-wyj"><b>{o === s.id ? "Tak. " : "Nie. "}</b>To {nazwa(s.id).toLowerCase()}. {s.wniosek}</p>
              <dl className="met-dl"><div><dt>Przed zabiegiem</dt><dd>{s.przed}</dd></div><div><dt>Krawędzie</dt><dd>{s.krawedzie}</dd></div><div><dt>Posuw</dt><dd>{s.ruch}</dd></div></dl>
            </div>}
            <p className="met-go">Rozpoznane: {trafione} z 4</p>
          </div>
        </div>
      </div>}>
      {(c) => (
        <g ref={p.ref}>
          <Korpus c={c} id={s.id} praca={praca} />
          <Narzedzie id={s.id} praca={praca} odjazd={odjazd} k={`${k}${s.id}`} ostrza={o ? "rz-ostrze is-on" : "rz-ostrze"} />
          <Wymiar c={c} id={s.id} praca={praca} />
          {odjazd === 0 && <Ruchy c={c} id={s.id} praca={praca} nazwy={!!o} />}
        </g>
      )}
    </Fig>
  );
}

/* ================= wiercenie na tokarce: obraca się przedmiot ================= */
export function WiercenieNaTokarce() {
  const id = useId(), k = id.replace(/[^a-zA-Z0-9]/g, "");
  const p = usePrzebieg();
  const { praca, odjazd } = etapy(p.u), y = 108, r = 46, xL = 54, xR = 214, R = 17, tip = 10;
  const xw = xR + 10 - 118 * praca, xs = xw + 118 * odjazd, xk = xw + tip; // wierzchołek na końcu pracy i po odjeździe
  const otwor: Pkt[] = xw >= xR ? [] : xk >= xR ? [[xR, y - (R * (xR - xw)) / tip], [xw, y], [xR, y + (R * (xR - xw)) / tip]] : [[xR, y - R], [xk, y - R], [xw, y], [xk, y + R], [xR, y + R]];
  return (
    <Fig id="twt-obrot" title="Co się tu obraca?" h={196}
      caption="Pręt w uchwycie tokarki w przekroju. Narzędzie po prawej się nie obraca."
      notes={<div className="wzor-suwaki fig-ws">
        <div className="ws-rows"><Suwak id={`${id}-u`} n="Przebieg" min={0} max={100} step={1} v={Math.round(p.u * 100)} set={(v) => p.ustaw(v / 100)} txt={`${Math.round(p.u * 100)}%`} /></div>
        <div className="ia-akcje"><Odtworz play={p.play} set={p.przelacz} /></div>
        <Pytanie q="Obraca się przedmiot. Wzdłuż jego osi przesuwa się narzędzie, które się nie obraca, i w pełnym materiale powstaje otwór. Jaki to zabieg?" dobra={1}
          odp={["Toczenie", "Wiercenie", "Wytaczanie"]}
          wyj={() => <>To wiercenie na tokarce. Ruch obrotowy wykonuje przedmiot. Odpowiedź podpowiadają geometria wiertła i to, że otwór powstaje w pełnym materiale.</>} />
      </div>}>
      {(c) => (
        <g ref={p.ref}>
          <rect x={14} y={y - 66} width={40} height={132} className="holder" /><rect x={54} y={y - 66} width={18} height={20} className="holder" /><rect x={54} y={y + 46} width={18} height={20} className="holder" />
          <path d={P([[xL, y - r], [xR, y - r], ...otwor, [xR, y + r], [xL, y + r]])} fill={c.hatch} className="p-con" />
          {[0, 1, 2, 3, 4].map((i) => { const a = mod1(i / 5 + p.u * 6) * Math.PI, q = r * Math.cos(a); return Math.abs(q) > R + 2 ? <path key={i} d={`M76 ${n2(y - q)}H${xR - 3}`} className="met-obrot" opacity={n2(0.25 + 0.6 * Math.sin(a))} /> : null; })}
          <path d={P([[xs, y], [xs + tip, y - R], [xs + 128, y - R], [xs + 128, y + R], [xs + tip, y + R]])} className="cutter" />
          <clipPath id={`${k}t`}><rect x={n2(xs + tip)} y={y - R} width={108} height={2 * R} /></clipPath>
          <g clipPath={`url(#${k}t)`}>{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${n2(xs + tip + i * 26 - 24)} ${y - R}l25 ${2 * R}`} className="met-rowek" />)}</g>
          <path d={`M${n2(xs + tip)} ${y - R}L${n2(xs)} ${y}L${n2(xs + tip)} ${y + R}`} className="rz-ostrze" fill="none" />
          <rect x={n2(xs + 128)} y={y - 30} width={60} height={60} className="holder" /><line x1={6} y1={y} x2={354} y2={y} className="axis-c" />
          <Glowny c={c} d={`M34 ${y - 26}A9 26 0 0 1 34 ${y + 26}`} />{odjazd === 0 && <Posuw c={c} d={`M${n2(Math.min(350, xs + 178))} ${y - 42}h-40`} />}
        </g>
      )}
    </Fig>
  );
}

/* ================= zawężanie po trzech wskazówkach ================= */
export const TrzyWskazowki = zOpisami("trzy-wskazowki", function TrzyWskazowki() {
  const id = useId(), k = id.replace(/[^a-zA-Z0-9]/g, "");
  const [w, setW] = useState<Partial<Record<Wsk, string>>>({});
  const lista = zawez(w), ile = Object.values(w).filter(Boolean).length;
  return (
    <figure className="fig rz-zaw" aria-label="Zawężanie metod po trzech wskazówkach">
      <PasekRysunku title="Trzy wskazówki: co zostaje?" skala={false} />
      <div className="wzor-suwaki fig-ws">
        {WSKAZOWKI.map((q) => (
          <div key={q.id} className="rz-grupa">
            <p className="mz-q">{q.pytanie}</p>
            <Przyciski label={q.pytanie} radio v={w[q.id] ?? ""} set={(v) => setW({ ...w, [q.id]: v })} items={[["", "Nie wiem"], ...q.opcje]} />
          </div>
        ))}
      </div>
      <p className="mz-wyj" role="status">{lista.length === 0 ? "Żadna z siedmiu metod nie ma takiego zestawu cech. Zmień jedną ze wskazówek." : lista.length === 1 ? <>Zostaje jedna metoda: <b>{metoda(lista[0]).nazwa.toLowerCase()}</b>.</> : `Pasuje ${lista.length} z 7 metod.${ile ? "" : " Zaznacz to, co widzisz."}`}</p>
      <ul className="rz-siatka">
        {lista.map((m) => { const kid = `${k}${m}`, c = figCtx(kid); return (
          <li key={m}><svg viewBox="40 0 280 210" aria-hidden><FigDefs id={kid} />{SCHEMATY[m](0.55, c, kid).g}</svg><span>{metoda(m).nazwa}</span></li>
        ); })}
      </ul>
    </figure>
  );
});
