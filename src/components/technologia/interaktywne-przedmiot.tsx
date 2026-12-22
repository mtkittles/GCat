"use client";

import { useState, type ReactNode } from "react";
import { Dim, Fig, Step, T, type Ctx } from "@/components/fig";
import { ELEMENTY, FUNKCJE, KOSTKA, WALEK, wymiarOtworu, wystaje, zgodne, type Funkcja } from "@/lib/mocowanie";
import { Przyciski } from "./interaktywne-obliczenia";

/*
  Dział Mocowanie, mocowanie przedmiotu (raport 01–09, paczka E4a, karty 08.01–08.03).
  Wspólna kostka 100 × 60 × 40 z `lib/mocowanie.ts`. Schematy poglądowe: nie dobierają siły mocowania.
*/

type Pt = [number, number];
const P = (pts: Pt[]) => pts.map(([x, y], i) => `${i ? "L" : "M"} ${x.toFixed(1)} ${y.toFixed(1)}`).join(" ") + " Z";
const R = (x: number, y: number, w: number, h: number) => P([[x, y], [x + w, y], [x + w, y + h], [x, y + h]]);
const pl = (x: number, d = 0) => x.toFixed(d).replace(".", ",").replace("-", "−");

/** Pytanie z odpowiedziami do wyboru i wyjaśnieniem po wyborze (raport 08.01, decyzja 4A: krótkie pytania przy schematach). */
export function Pytanie({ q, odp, dobra, wyj }: { q: ReactNode; odp: string[]; dobra: number; wyj: (i: number) => ReactNode }) {
  const [w, setW] = useState<number | null>(null);
  return (
    <div className="mz-pyt">
      <p className="mz-q">{q}</p>
      <div className="wq-odp" role="group" aria-label="Odpowiedzi">
        {odp.map((o, i) => (
          <button key={o} type="button" aria-pressed={w === i} className={w === i ? (i === dobra ? "is-ok" : "is-zle") : undefined} onClick={() => setW(i)}>{o}</button>
        ))}
      </div>
      <p className="mz-wyj" aria-live="polite">{w === null ? "" : <><b>{w === dobra ? "Tak. " : "Nie. "}</b>{wyj(w)}</>}</p>
    </div>
  );
}

/* ================= 08.01: funkcje elementów zamocowania, dwa widoki każdego układu ================= */
type Uklad = "kostka" | "walek";
type Rys = (k: string, i: number, ch: ReactNode) => ReactNode;

export function Zamocowania() {
  const [u, setU] = useState<Uklad>("kostka");
  const [sel, setSel] = useState(0);
  const [wyb, setWyb] = useState<Funkcja[]>([]);
  const [spr, setSpr] = useState(false);
  const els = ELEMENTY[u], el = els[Math.min(sel, els.length - 1)];
  const wybierz = (i: number) => { setSel(i); setWyb([]); setSpr(false); };
  const on = (k: string) => el.k === k;
  // element rysunku: klik wybiera, podświetlenie wybranego (klawiatura: przyciski „Element” obok rysunku)
  const E: Rys = (k, i, ch) => <g className={`mz-el${on(k) ? " is-on" : ""}`} onClick={() => wybierz(i)}>{ch}</g>;
  return (
    <Fig id="tzm" title="Co ustala, co dociska, co podpiera" h={u === "kostka" ? 196 : 178}
      legend={[["acc", "wybrany element"], "stock"]}
      caption={<>{u === "kostka" ? "Kostka w imadle: z lewej widok z góry, z prawej przekrój poprzeczny przez szczęki. Linia przerywana to podkładki pod kostką." : "Wałek w uchwycie: z lewej widok wzdłużny, z prawej widok od czoła uchwytu. Szczęki uproszczone do strefy chwytu."} Schemat nie dobiera siły mocowania.</>}
      notes={<div className="wzor-suwaki fig-ws fig-obok">
        <Przyciski label="Układ" radio v={u} set={(x) => { setU(x as Uklad); wybierz(0); }} items={[["kostka", "Kostka w imadle"], ["walek", "Wałek w uchwycie"]]} />
        <Przyciski label="Element" v={el.k} set={(k) => wybierz(els.findIndex((x) => x.k === k))} items={els.map((x, i) => [x.k, `${i + 1} · ${x.nazwa}`])} />
        <p className="mz-q">Jaką funkcję pełni element „{el.nazwa}”? Może mieć kilka.</p>
        <div className="mht-chips" role="group" aria-label="Funkcje elementu">
          {FUNKCJE.map(([f, n]) => <button key={f} type="button" aria-pressed={wyb.includes(f)} onClick={() => { setSpr(false); setWyb((w) => (w.includes(f) ? w.filter((x) => x !== f) : [...w, f])); }}>{n}</button>)}
        </div>
        <div className="ia-akcje"><button type="button" className="ia-play" disabled={!wyb.length} onClick={() => setSpr(true)}>Sprawdź</button></div>
        <p className="mz-wyj" aria-live="polite">{spr ? <><b>{zgodne(wyb, el) ? "Tak. " : `W tym układzie: ${el.f.map((f) => FUNKCJE.find(([k]) => k === f)![1].toLowerCase()).join(" i ")}. `}</b>{el.opis}</> : ""}</p>
      </div>}>
      {(c) => u === "kostka" ? <KostkaWidoki c={c} E={E} /> : <WalekWidoki c={c} E={E} />}
    </Fig>
  );
}

function KostkaWidoki({ c, E }: { c: Ctx; E: Rys }) {
  // widok z góry: X w prawo, Y w dół; 1 mm = 1,3 jedn.
  const s = 1.3, x0 = 28, yS = 40, kx = x0 + 10, ky = yS + 12, kw = KOSTKA.dl * s, kh = KOSTKA.szer * s;
  // przekrój: Y w prawo, Z w górę; 1 mm = 1,1 jedn.
  const q = 1.1, bx = 222, bz = 156, kyw = KOSTKA.szer * q, kzh = KOSTKA.wys * q, hp = 34;
  return (
    <g>
      <T x={92} y={20} anchor="middle" cls="t-b">Z góry</T>
      <T x={276} y={20} anchor="middle" cls="t-b">Przekrój</T>
      <line x1={180} y1={8} x2={180} y2={192} className="p-cons" />
      {/* z góry */}
      {E("stala", 0, <><path d={R(x0, yS, kw + 22, 12)} /></>)}
      {E("ruchoma", 1, <><path d={R(x0, ky + kh, kw + 22, 12)} /></>)}
      {E("opor", 2, <><path d={R(x0, ky + 14, 10, kh - 28)} /></>)}
      <path d={R(kx, ky, kw, kh)} fill={c.hatch} className="p-con" opacity={0.75} />
      {E("podkladki", 3, <><path d={R(kx, ky + 4, kw, 9)} strokeDasharray="4 3" fillOpacity={0.45} /><path d={R(kx, ky + kh - 13, kw, 9)} strokeDasharray="4 3" fillOpacity={0.45} /></>)}
      <T x={kx + kw / 2} y={ky + kh / 2 + 4} anchor="middle" cls="t-sm">kostka</T>
      <line x1={x0} y1={186} x2={x0 + 24} y2={186} className="p-dim" markerEnd={c.a("dim")} /><T x={x0 + 28} y={190} cls="t-sm t-mono">X</T>
      <line x1={x0} y1={186} x2={x0} y2={164} className="p-dim" markerEnd={c.a("dim")} /><T x={x0 - 4} y={160} cls="t-sm t-mono">Y</T>
      <Step x={x0 + kw + 34} y={yS + 6} n={1} />
      <Step x={x0 + kw + 34} y={ky + kh + 6} n={2} />
      <Step x={x0 - 12} y={ky + kh / 2} n={3} />
      <Step x={kx + kw - 14} y={ky + 8.5} n={4} />
      {/* przekrój: korpus, szczęki, podkładki */}
      <path d={R(bx - 30, bz, kyw + 60, 14)} className="holder" />
      {E("stala", 0, <><path d={R(bx - 18, bz - hp - kzh + 14, 18, hp + kzh - 14)} /></>)}
      {E("ruchoma", 1, <><path d={R(bx + kyw, bz - hp - kzh + 14, 18, hp + kzh - 14)} /></>)}
      {E("podkladki", 3, <><path d={R(bx + 3, bz - hp, 10, hp)} /><path d={R(bx + kyw - 13, bz - hp, 10, hp)} /></>)}
      <path d={R(bx, bz - hp - kzh, kyw, kzh)} fill={c.hatch} className="p-con" />
      {E("opor", 2, <><path d={R(bx + 8, bz - hp - kzh + 8, kyw - 16, kzh - 16)} strokeDasharray="3 3" fillOpacity={0.25} /></>)}
      <T x={bx + kyw / 2} y={bz + 28} anchor="middle" cls="t-sm t-mut">opór (3) za przekrojem</T>
      <line x1={bx - 36} y1={186} x2={bx - 12} y2={186} className="p-dim" markerEnd={c.a("dim")} /><T x={bx - 8} y={190} cls="t-sm t-mono">Y</T>
      <line x1={bx - 36} y1={186} x2={bx - 36} y2={164} className="p-dim" markerEnd={c.a("dim")} /><T x={bx - 40} y={160} cls="t-sm t-mono">Z</T>
    </g>
  );
}

function WalekWidoki({ c, E }: { c: Ctx; E: Rys }) {
  const ay = 92, r = 18, x0 = 40, w = WALEK.dl * 1.45, jz = WALEK.wsuniecie * 1.45;
  const cx = 302, cy = 92;
  const szczeka = (a: number) => {
    const ca = Math.cos((a * Math.PI) / 180), sa = Math.sin((a * Math.PI) / 180);
    const pts: Pt[] = [[r, -7], [r + 18, -7], [r + 18, 7], [r, 7]].map(([u, v]) => [cx + u * ca - v * sa, cy + u * sa + v * ca] as Pt);
    return P(pts);
  };
  return (
    <g>
      <T x={128} y={20} anchor="middle" cls="t-b">Wzdłuż osi</T>
      <T x={302} y={20} anchor="middle" cls="t-b">Od czoła</T>
      <line x1={256} y1={8} x2={256} y2={174} className="p-cons" />
      <path d={R(8, ay - 58, 26, 116)} className="holder" />
      <T x={21} y={ay + 74} anchor="middle" cls="t-sm t-mut">uchwyt</T>
      {E("opor", 1, <><path d={R(x0 - 8, ay - 12, 8, 24)} /></>)}
      <path d={R(x0, ay - r, w, 2 * r)} fill={c.hatch} className="p-con" />
      {E("szczeki", 0, <><path d={R(x0, ay - r - 14, jz, 14)} /><path d={R(x0, ay + r, jz, 14)} /></>)}
      {E("kiel", 2, <><path d={P([[x0 + w - 7, ay], [x0 + w + 12, ay - 11], [x0 + w + 12, ay + 11]])} /><path d={R(x0 + w + 12, ay - 14, 18, 28)} /></>)}
      <line x1={4} x2={252} y1={ay} y2={ay} className="axis-c" />
      <Step x={x0 + jz / 2} y={ay - r - 26} n={1} />
      <Step x={x0 - 4} y={ay + 34} n={2} />
      <Step x={x0 + w + 21} y={ay - 30} n={3} />
      {/* od czoła */}
      <circle cx={cx} cy={cy} r={46} className="holder" />
      <circle cx={cx} cy={cy} r={r} fill={c.hatch} className="p-con" />
      {E("szczeki", 0, <>{[-90, 30, 150].map((a) => <path key={a} d={szczeka(a)} />)}</>)}
      <line x1={cx - 52} x2={cx + 52} y1={cy} y2={cy} className="axis-c" /><line x1={cx} x2={cx} y1={cy - 52} y2={cy + 52} className="axis-c" />
      <T x={cx} y={cy + 66} anchor="middle" cls="t-sm t-mut">trzy szczęki</T>
    </g>
  );
}

/* ================= 08.01: zagadka 20/19 — przesunięcie kostki przy stałym zerze ================= */
type Poz = "-1" | "0" | "1" | "opor";
export function KostkaPrzesuniecie() {
  const [p, setP] = useState<Poz>("1");
  const mm = p === "opor" ? 0 : Number(p);
  const s = 2.2, pw = 6; // 1 mm przesunięcia rysowany jako 6 jedn. (powiększenie)
  const x0 = 70, y0 = 58, kw = KOSTKA.dl * s, kh = KOSTKA.szer * s * 0.85;
  const dx = mm * pw, ox = x0 + KOSTKA.otworX * s; // oś otworu względem stołu: stała
  const wym = wymiarOtworu(mm);
  return (
    <Fig id="tkp" title="Ten sam program, kostka przesunięta przed zaciśnięciem" h={214}
      legend={[["acc", "oś otworu: to samo miejsce względem stołu"], "stock", "dim"]}
      caption={<>Widok z góry. Program i zero przedmiotu się nie zmieniają, więc wiertło trafia w to samo miejsce stołu. Przesunięcie kostki pokazano w powiększeniu.</>}
      notes={<div className="wzor-suwaki fig-ws fig-obok">
        <Przyciski label="Położenie kostki przed zaciśnięciem" radio v={p} set={(x) => setP(x as Poz)} items={[["-1", "1 mm w lewo"], ["0", "Jak pierwsza"], ["1", "1 mm w prawo"], ["opor", "Dosunięta do oporu"]]} />
        <dl className="mht-dl" aria-live="polite">
          <div><dt>Przesunięcie</dt><dd>{p === "opor" ? "0, wyznacza je opór" : `${pl(mm)} mm`}</dd></div>
          <div><dt>Wymiar</dt><dd><b>{wym} mm</b> od lewego czoła do osi otworu</dd></div>
        </dl>
        <Pytanie q="Kostkę przesunięto o 1 mm w prawo. Jaki wymiar od lewego czoła do osi otworu wyjdzie na drugiej części?" odp={["21 mm", "20 mm", "19 mm"]} dobra={2}
          wyj={() => <>Wiertło trafia w to samo miejsce stołu, a lewe czoło przesunęło się o 1 mm w prawo. Zostaje 20 − 1 = 19 mm. Pomijamy pozostałe odchyłki.</>} />
      </div>}>
      {(c) => (
        <g>
          <path d={R(x0 - 14, y0 - 16, kw + 50, 12)} className="holder" />
          <path d={R(x0 - 14, y0 + kh + 4, kw + 50, 12)} className="holder" />
          <T x={x0 + kw + 32} y={y0 - 22} anchor="end" cls="t-sm t-mut">szczęka stała</T>
          {p === "opor" && <path d={R(x0 - 12, y0 + 12, 12, kh - 24)} className="cutter" />}
          {p === "opor" && <T x={x0 - 16} y={y0 + kh / 2 + 4} anchor="end" cls="t-sm">opór</T>}
          <g className="mz-ruch" style={{ transform: `translateX(${dx}px)` }}>
            <path d={R(x0, y0, kw, kh)} fill={c.hatch} className="p-con" />
          </g>
          <line x1={ox} x2={ox} y1={y0 - 30} y2={y0 + kh + 26} className="p-acc" strokeDasharray="6 3" />
          <circle cx={ox} cy={y0 + kh / 2} r={9} className="p-acc" fill="none" />
          <T x={ox + 6} y={y0 + kh + 38} cls="t-sm t-acc">oś otworu</T>
          <line x1={x0 + dx} x2={x0 + dx} y1={y0 + kh} y2={y0 + kh + 36} className="p-ext" />
          <Dim c={c} x1={x0 + dx} y1={y0 + kh + 30} x2={ox} y2={y0 + kh + 30} label={`${wym}`} />
          <line x1={x0} x2={x0} y1={y0 - 32} y2={y0 - 4} className="p-cons" strokeDasharray="2 3" />
          <T x={x0} y={y0 - 36} anchor="middle" cls="t-sm t-mut">pierwsza</T>
          <line x1={16} y1={204} x2={40} y2={204} className="p-dim" markerEnd={c.a("dim")} /><T x={44} y={208} cls="t-sm t-mono">X</T>
        </g>
      )}
    </Fig>
  );
}

/* ================= 08.01: wałek — opór osiowy wyznacza wysunięcie ================= */
type Wal = "a" | "b" | "opor";
export function WalekOpor() {
  const [v, setV] = useState<Wal>("b");
  const ws = v === "b" ? 34 : WALEK.wsuniecie;
  const s = 1.9, ay = 96, r = 17, xU = 64; // czoło uchwytu
  const xL = xU - ws * s;
  return (
    <Fig id="two" title="Dwa wałki tej samej długości w tym samym uchwycie" h={190}
      legend={["stock", "dim"]}
      caption={<>Wałek {WALEK.dl} mm, zaciśnięty na tej samej średnicy. Bez oporu głębokość wsunięcia zależy od tego, jak go włożono. Wartości przyjęte do rachunku.</>}
      notes={<div className="wzor-suwaki fig-ws fig-obok">
        <Przyciski label="Wałek" radio v={v} set={(x) => setV(x as Wal)} items={[["a", "Bez oporu, sztuka 1"], ["b", "Bez oporu, sztuka 2"], ["opor", "Z oporem osiowym"]]} />
        <dl className="mht-dl" aria-live="polite">
          <div><dt>Wsunięcie</dt><dd>{ws} mm</dd></div>
          <div><dt>Wystaje</dt><dd><b>{wystaje(ws)} mm</b></dd></div>
        </dl>
        <Pytanie q="Czy dwa wałki tej samej długości, zaciśnięte na tej samej średnicy, muszą wystawać z uchwytu na tę samą długość?" odp={["Tak", "Nie"]} dobra={1}
          wyj={() => <>Szczęki ustalają położenie osi, ale nie położenie wzdłuż niej. Trzeba jeszcze ustalić wałek w osi Z. Na rysunku robi to opór osiowy. To jeden z możliwych układów.</>} />
      </div>}>
      {(c) => (
        <g>
          <path d={R(8, ay - 64, xU - 8, 128)} className="holder" />
          <path d={R(xU - 36 * s, ay - r - 14, 36 * s, 14)} className="cutter" />
          <path d={R(xU - 36 * s, ay + r, 36 * s, 14)} className="cutter" />
          {v === "opor" && <path d={R(xL - 8, ay - 12, 8, 24)} className="p-fill-acc" />}
          <g className="mz-ruch" style={{ transform: `translateX(${xL - (xU - WALEK.wsuniecie * s)}px)` }}>
            <path d={R(xU - WALEK.wsuniecie * s, ay - r, WALEK.dl * s, 2 * r)} fill={c.hatch} className="p-con" />
          </g>
          <line x1={4} x2={356} y1={ay} y2={ay} className="axis-c" />
          <line x1={xU} x2={xU} y1={ay - 74} y2={ay + 70} className="p-ext" />
          <line x1={xL + WALEK.dl * s} x2={xL + WALEK.dl * s} y1={ay + r + 4} y2={ay + 70} className="p-ext" />
          <Dim c={c} x1={xU} y1={ay + 62} x2={xL + WALEK.dl * s} y2={ay + 62} label={`${wystaje(ws)}`} />
          <T x={xU + 4} y={ay - 64} cls="t-sm t-mut">czoło szczęk</T>
          {v === "opor" && <T x={xL - 10} y={ay - 18} anchor="end" cls="t-sm t-acc">opór</T>}
        </g>
      )}
    </Fig>
  );
}
