"use client";

import { useId, useRef, useState, type PointerEvent as RPE, type ReactNode } from "react";
import { Dim, Fig, Step, T, type Ctx } from "@/components/fig";
import { DROGA_IMADLO, ELEMENTY, FUNKCJE, katZadzior, odczyt, PRZEBIEGI_IMADLO, rozstep, WARUNEK_IMADLO, KOSTKA, przesuniecieZadzior, WALEK, wymiarOtworu, wystaje, zgodne, type Funkcja } from "@/lib/mocowanie";
import { Odtworz, Przyciski, Przywroc, Suwak, useClock, zPrzykladem } from "@/components/sterowanie";
import { Tarcza } from "@/components/czujnik/Tarcza";
import { chwyt } from "@/lib/ui/chwyt";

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
      <div className={odp.some((o) => o.length > 34 || o.split(/\s/).some((x) => x.length > 11)) ? "wq-odp wq-dlugie" : "wq-odp"} role="group" aria-label="Odpowiedzi">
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
      legend={[["acc", "wybrany element"], ["stock", "kostka w przekroju"]]}
      caption={<>{u === "kostka" ? "Kostka w imadle: z lewej widok z góry, z prawej przekrój poprzeczny przez szczęki. Linia przerywana to podkładki pod kostką." : "Wałek w uchwycie: z lewej widok wzdłużny, z prawej widok od czoła uchwytu. Szczęki uproszczone do strefy chwytu."} Schemat nie dobiera siły mocowania.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <Przyciski label="Układ" radio v={u} set={(x) => { setU(x as Uklad); wybierz(0); }} items={[["kostka", "Kostka w imadle"], ["walek", "Wałek w uchwycie"]]} />
        <Przyciski label="Element" v={el.k} set={(k) => wybierz(els.findIndex((x) => x.k === k))} items={els.map((x, i) => [x.k, `${i + 1} · ${x.nazwa}`])} />
        <p className="mz-q">Jaką funkcję pełni element „{el.nazwa}”? Może mieć kilka.</p>
        <div className="mht-chips" role="group" aria-label="Funkcje elementu">
          {FUNKCJE.map(([f, n]) => <button key={f} type="button" aria-pressed={wyb.includes(f)} onClick={() => { setSpr(false); setWyb((w) => (w.includes(f) ? w.filter((x) => x !== f) : [...w, f])); }}>{n}</button>)}
        </div>
        <div className="ia-akcje"><button type="button" className="ia-play" disabled={!wyb.length} onClick={() => setSpr(true)}>Sprawdź</button></div>
        <p className="mz-wyj" aria-live="polite">{spr ? <><b>{zgodne(wyb, el) ? "Tak. " : `W tym układzie: ${el.f.map((f) => FUNKCJE.find(([k]) => k === f)![1].toLowerCase()).join(" i ")}. `}</b>{el.opis}</> : ""}</p>
      </div>}>
      {(c) => u === "kostka" ? <KostkaWidoki c={c} E={E} /> : <WalekWidoki E={E} />}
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
      <path d={R(kx, ky, kw, kh)} className="p-con plyta" opacity={0.85} />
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
      <T x={276} y={36} anchor="middle" cls="t-sm t-mut">opór (3) za przekrojem</T>
      <line x1={bx - 36} y1={186} x2={bx - 12} y2={186} className="p-dim" markerEnd={c.a("dim")} /><T x={bx - 8} y={190} cls="t-sm t-mono">Y</T>
      <line x1={bx - 36} y1={186} x2={bx - 36} y2={164} className="p-dim" markerEnd={c.a("dim")} /><T x={bx - 40} y={160} cls="t-sm t-mono">Z</T>
    </g>
  );
}

function WalekWidoki({ E }: { E: Rys }) {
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
      <path d={R(x0, ay - r, w, 2 * r)} className="p-con walek-kon" />
      {E("szczeki", 0, <><path d={R(x0, ay - r - 14, jz, 14)} /><path d={R(x0, ay + r, jz, 14)} /></>)}
      {E("kiel", 2, <><path d={P([[x0 + w - 7, ay], [x0 + w + 12, ay - 11], [x0 + w + 12, ay + 11]])} /><path d={R(x0 + w + 12, ay - 14, 18, 28)} /></>)}
      <line x1={4} x2={252} y1={ay} y2={ay} className="axis-c" />
      <Step x={x0 + jz / 2} y={ay - r - 26} n={1} />
      <Step x={x0 - 4} y={ay + 34} n={2} />
      <Step x={x0 + w + 21} y={ay - 30} n={3} />
      {/* od czoła */}
      <circle cx={cx} cy={cy} r={46} className="holder" />
      <circle cx={cx} cy={cy} r={r} className="p-con walek-kon" />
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
    <Fig id="tkp-kostka" title="Ten sam program, kostka przesunięta przed zaciśnięciem" h={214}
      legend={[["acc", "oś otworu: to samo miejsce względem stołu"], "plyta", "dim"]}
      caption={<>Widok z góry. Program i zero przedmiotu się nie zmieniają, więc wiertło trafia w to samo miejsce stołu. Przesunięcie kostki pokazano w powiększeniu.</>}
      notes={<div className="wzor-suwaki fig-ws">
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
            <path d={R(x0, y0, kw, kh)} className="p-con plyta" />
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
  const s = 1.9, ay = 96, r = 17, xU = 104; // czoło uchwytu
  const xL = xU - ws * s;
  return (
    <Fig id="two-walki" title="Dwa wałki tej samej długości w tym samym uchwycie" h={190}
      legend={["walek", "dim"]}
      caption={<>Wałek {WALEK.dl} mm, zaciśnięty na tej samej średnicy. Bez oporu głębokość wsunięcia zależy od tego, jak go włożono. Wartości przyjęte do rachunku.</>}
      notes={<div className="wzor-suwaki fig-ws">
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
          <path d={R(14, ay - 64, xU - 14, 128)} className="holder" />
          <path d={R(xU - 36 * s, ay - r - 14, 36 * s, 14)} className="cutter" />
          <path d={R(xU - 36 * s, ay + r, 36 * s, 14)} className="cutter" />
          {v === "opor" && <path d={R(xL - 8, ay - 12, 8, 24)} className="p-fill-acc" />}
          <g className="mz-ruch" style={{ transform: `translateX(${xL - (xU - WALEK.wsuniecie * s)}px)` }}>
            <path d={R(xU - WALEK.wsuniecie * s, ay - r, WALEK.dl * s, 2 * r)} className="p-con walek-kon" />
          </g>
          <line x1={4} x2={356} y1={ay} y2={ay} className="axis-c" />
          <line x1={xU} x2={xU} y1={ay - 74} y2={ay + 70} className="p-ext" />
          <line x1={xL + WALEK.dl * s} x2={xL + WALEK.dl * s} y1={ay + r + 4} y2={ay + 70} className="p-ext" />
          <Dim c={c} x1={xU} y1={ay + 62} x2={xL + WALEK.dl * s} y2={ay + 62} label={`${wystaje(ws)}`} />
          <T x={xU + 4} y={ay - 64} cls="t-sm t-mut">czoło szczęk</T>
          {v === "opor" && <T x={Math.max(4, r1(xL - 38))} y={ay - 18} cls="t-sm t-acc">opór</T>}
        </g>
      )}
    </Fig>
  );
}

/* ================= 08.02: trzy grupy styków w dwóch rzutach, podświetlane razem ================= */
type Etap = "0" | "A" | "B" | "C" | "D";
const ETAPY: [Etap, string][] = [["0", "Bez styków"], ["A", "A · 3 podpory"], ["B", "B · 2 oparcia"], ["C", "C · 1 oparcie"], ["D", "Docisk"]];
const POZOSTALE: Record<Etap, number> = { "0": 6, A: 3, B: 1, C: 0, D: 0 };
const OPIS_ETAPU: Record<Etap, string> = {
  "0": "Swobodna kostka może się przesuwać wzdłuż X, Y i Z oraz obracać wokół każdej z tych osi.",
  A: "Trzy niewspółliniowe punkty na spodzie wyznaczają Z oraz obroty wokół X i Y. Zostają X, Y i obrót wokół Z.",
  B: "Dwa punkty na boku, rozstawione wzdłuż X, wyznaczają Y i obrót wokół Z. Zostaje X.",
  C: "Jeden punkt na czole wyznacza X. Położenie i orientacja są wyznaczone, dopóki kostka dotyka punktów.",
  D: "Docisk utrzymuje kontakt ze stykami podczas obróbki. Zero nie potwierdza jeszcze, że siła mocowania wystarczy.",
};
export function Rzuty321() {
  const [e, setE] = useState<Etap>("A");
  const n = ETAPY.findIndex(([k]) => k === e);
  const jest = (g: Etap) => ETAPY.findIndex(([k]) => k === g) <= n;
  const cls = (g: Etap) => (g === e ? "mz-on" : "cutter");
  const s = 1.3, fx = 24, fz = 150, tx = 204, ty = 150; // 1 mm = 1,3 jedn.
  const F = (x: number, z: number): Pt => [fx + x * s, fz - z * s];      // z przodu: X w prawo, Z w górę
  const G = (x: number, y: number): Pt => [tx + x * s, ty - y * s];      // z góry: X w prawo, Y w górę (bok B na dole)
  const triUp = ([x, y]: Pt) => P([[x, y], [x - 7, y + 11], [x + 7, y + 11]]);
  const triR = ([x, y]: Pt) => P([[x, y], [x - 11, y - 7], [x - 11, y + 7]]);
  const A = [[12, 10], [88, 10], [50, 50]] as const, Bx = [20, 80] as const;
  return (
    <Fig id="tbz" title="Ustalanie 3-2-1: trzy grupy styków w dwóch rzutach" h={212}
      legend={[["acc", "wybrana grupa, podświetlona w obu rzutach"], "plyta"]}
      caption={<>Kostka 100 × 60 × 40 mm z lekcji „Ustalanie, mocowanie i podparcie”. Linia przerywana: styk w głębi albo pod spodem. Układ punktów to model; w imadle szczęki i podkładki stykają się całą powierzchnią.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <Przyciski label="Etap" radio v={e} set={(x) => setE(x as Etap)} items={ETAPY} />
        <dl className="mht-dl" aria-live="polite">
          <div><dt>Pozostałe</dt><dd><b>{POZOSTALE[e]}</b> stopni swobody przy zachowaniu kontaktu</dd></div>
        </dl>
        <p className="t83-dna">{OPIS_ETAPU[e]}</p>
      </div>}>
      {(c) => (
        <g>
          <line x1={180} y1={8} x2={180} y2={206} className="p-cons" />
          <T x={90} y={20} anchor="middle" cls="t-b">Z przodu (XZ)</T>
          <T x={270} y={20} anchor="middle" cls="t-b">Z góry (XY)</T>
          {/* z przodu */}
          <path d={P([F(0, 0), F(100, 0), F(100, 40), F(0, 40)])} className="p-con plyta" />
          {jest("A") && <g>{[A[0], A[1]].map(([x]) => <path key={x} d={triUp(F(x, 0))} className={cls("A")} />)}<path d={triUp(F(A[2][0], 0))} className={cls("A")} strokeDasharray="2 2" opacity={0.7} /></g>}
          {jest("B") && Bx.map((x) => <circle key={x} cx={F(x, 20)[0]} cy={F(x, 20)[1]} r={5} className={cls("B")} />)}
          {jest("C") && <path d={triR(F(0, 20))} className={cls("C")} />}
          {jest("D") && <g><line x1={F(50, 40)[0]} y1={F(50, 40)[1] - 30} x2={F(50, 40)[0]} y2={F(50, 40)[1] - 3} className="p-acc" markerEnd={c.a("acc")} /><line x1={F(100, 20)[0] + 30} y1={F(100, 20)[1]} x2={F(100, 20)[0] + 3} y2={F(100, 20)[1]} className="p-acc" markerEnd={c.a("acc")} /></g>}
          <line x1={14} y1={194} x2={38} y2={194} className="p-dim" markerEnd={c.a("dim")} /><T x={42} y={198} cls="t-sm t-mono">X</T>
          <line x1={14} y1={194} x2={14} y2={172} className="p-dim" markerEnd={c.a("dim")} /><T x={10} y={168} cls="t-sm t-mono">Z</T>
          {/* z góry */}
          <path d={P([G(0, 0), G(100, 0), G(100, 60), G(0, 60)])} className="p-con plyta" />
          {jest("A") && A.map(([x, y]) => <circle key={`${x}-${y}`} cx={G(x, y)[0]} cy={G(x, y)[1]} r={5} className={cls("A")} strokeDasharray="2 2" />)}
          {jest("B") && Bx.map((x) => <path key={x} d={triUp(G(x, 0))} className={cls("B")} />)}
          {jest("C") && <path d={triR(G(0, 30))} className={cls("C")} />}
          {jest("D") && <g><line x1={G(50, 60)[0]} y1={G(50, 60)[1] - 28} x2={G(50, 60)[0]} y2={G(50, 60)[1] - 3} className="p-acc" markerEnd={c.a("acc")} /><line x1={G(100, 30)[0] + 28} y1={G(100, 30)[1]} x2={G(100, 30)[0] + 3} y2={G(100, 30)[1]} className="p-acc" markerEnd={c.a("acc")} /></g>}
          {jest("B") && <><T x={G(20, 0)[0]} y={G(20, 0)[1] + 26} anchor="middle" cls="t-sm">B1</T><T x={G(80, 0)[0]} y={G(80, 0)[1] + 26} anchor="middle" cls="t-sm">B2</T></>}
          <line x1={194} y1={194} x2={218} y2={194} className="p-dim" markerEnd={c.a("dim")} /><T x={222} y={198} cls="t-sm t-mono">X</T>
          <line x1={194} y1={194} x2={194} y2={172} className="p-dim" markerEnd={c.a("dim")} /><T x={190} y={168} cls="t-sm t-mono">Y</T>
        </g>
      )}
    </Fig>
  );
}

/* ================= 08.02: zadzior przy oparciu B2 i rozstaw oparć (przeciąganie B2) ================= */
const B1 = 20, XK = 100, POW = 25; // B1 20 mm od lewego czoła; przekrój kontrolny na prawym czole; kąt na rysunku ×25
export const Zadzior = zPrzykladem(function Zadzior() {
  const id = useId();
  const [L, setL] = useState(60);
  const [z, setZ] = useState<"0" | "1">("1");
  const svg = useRef<SVGGElement>(null);
  const drag = useRef(false);
  const delta = z === "1" ? 0.05 : 0, x = XK - B1;
  const d = przesuniecieZadzior(delta, x, L), a = katZadzior(delta, L);
  const s = 2.7, ox = 30, oy = 148; // 1 mm = 2,7 jedn.; oy — linia boku B (oparcia od dołu)
  const X = (v: number) => ox + v * s, Y = (v: number) => oy - v * s * 0.62;
  const kat = (a * 180 / Math.PI) * POW;
  const px = X(B1), py = oy;
  const ustaw = (e: RPE<SVGElement>) => {
    const g = svg.current, m = g?.getScreenCTM();
    if (!g || !m) return;
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse());
    setL(Math.round(Math.max(12, Math.min(80, (p.x - ox) / s - B1))));
  };
  const pl3 = (v: number) => v.toFixed(3).replace(".", ",");
  return (
    <Fig id="tzd" title="Zadzior przy oparciu B2 a rozstaw oparć" h={216}
      legend={[["acc", "położenie z zadziorem"], ["con", "położenie nominalne"], "dim"]}
      caption={<>Widok z góry. Kostka obraca się wokół oparcia B1, a zadzior δ odsuwa ją od B2. Kąt na rysunku powiększono {POW} ×. Przesuń oparcie B2 albo użyj suwaka.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <Przyciski label="Oparcie B2" radio v={z} set={(v) => setZ(v as "0" | "1")} items={[["0", "Czyste"], ["1", "Zadzior δ = 0,05 mm"]]} />
        <div className="ws-rows"><Suwak id={`${id}-L`} n="Rozstaw oparć" sym="L" min={12} max={80} step={1} v={L} set={setL} txt={`${L} mm`} /></div>
        <div className="ia-akcje"><Przywroc /></div>
        <dl className="mht-dl" aria-live="polite">
          <div><dt>Przekrój x</dt><dd>{x} mm od B1 (prawe czoło)</dd></div>
          <div><dt>Δ ≈ x·δ/L</dt><dd><b>{pl3(d)} mm</b></dd></div>
        </dl>
        <p className="t83-dna">{delta === 0 ? "Bez zadzioru kostka leży w położeniu nominalnym przy każdym rozstawie." : `Przy L = 12 mm Δ wynosi 0,333 mm, a przy L = 60 mm 0,067 mm. Wąski rozstaw zwiększa wrażliwość na zadzior, ale sam nie przesądza o kołysaniu.`}</p>
      </div>}>
      {(c) => (
        <g ref={svg}>
          <path d={P([[X(0), Y(0)], [X(100), Y(0)], [X(100), Y(60)], [X(0), Y(60)]])} className="p-con" fill="none" strokeDasharray="5 3" />
          <g className="mz-ruch" style={{ transform: `rotate(${-kat}deg)`, transformOrigin: `${px}px ${py}px` }}>
            <path d={P([[X(0), Y(0)], [X(100), Y(0)], [X(100), Y(60)], [X(0), Y(60)]])} className="p-acc plyta" />
          </g>
          <path d={P([[px, py], [px - 7, py + 12], [px + 7, py + 12]])} className="cutter" />
          <T x={px} y={py + 26} anchor="middle" cls="t-sm">B1</T>
          <g ref={chwyt} className="mz-uchwyt" onPointerDown={(e) => { drag.current = true; (e.target as Element).setPointerCapture(e.pointerId); ustaw(e); }}
            onPointerMove={(e) => drag.current && ustaw(e)} onPointerUp={() => { drag.current = false; }} onPointerCancel={() => { drag.current = false; }}>
            <circle cx={X(B1 + L)} cy={py + 6} r={16} fill="transparent" />
            <path d={P([[X(B1 + L), py], [X(B1 + L) - 7, py + 12], [X(B1 + L) + 7, py + 12]])} className={delta ? "p-fill-acc p-acc" : "cutter"} />
          </g>
          <T x={X(B1 + L)} y={py + 26} anchor="middle" cls="t-sm">B2</T>
          <line x1={px} x2={px} y1={py + 30} y2={py + 40} className="p-ext" /><line x1={X(B1 + L)} x2={X(B1 + L)} y1={py + 30} y2={py + 40} className="p-ext" />
          <Dim c={c} x1={px} y1={py + 38} x2={X(B1 + L)} y2={py + 38} lside={1} label={`L ${L}`} />
          <line x1={X(XK)} x2={X(XK)} y1={Y(60) - 12} y2={py + 8} className="p-cons" strokeDasharray="2 3" />
          <T x={X(XK) - 4} y={Y(60) - 16} anchor="end" cls="t-sm">przekrój x = {x}</T>
          {delta > 0 && <T x={X(XK) + 6} y={Y(30)} cls="t-sm t-acc t-b">Δ</T>}
        </g>
      )}
    </Fig>
  );
});

/* ================= 08.03: przejazd czujnikiem wzdłuż szczęki stałej, trzy przebiegi ================= */
const r1 = (x: number) => Math.round(x * 10) / 10;
const zn3 = (v: number) => (v >= 0 ? "+" : "−") + Math.abs(v).toFixed(3).replace(".", ",");
export const PrzejazdImadlo = zPrzykladem(function PrzejazdImadlo() {
  const id = useId();
  const [k, setK] = useState("B");
  const [sPos, setS] = useState(50);
  const [t0, setT0] = useState(0);
  const [ref, t, play, setPlay] = useClock();
  const pb = PRZEBIEGI_IMADLO.find((x) => x.k === k)!;
  const s = play ? Math.min(DROGA_IMADLO, (t - t0) * 25) : sPos;
  const v = odczyt(pb, s), roz = rozstep(pb), dotad = rozstep(pb, s);
  const x0 = 42, sc = 2.06, X = (q: number) => r1(x0 + q * sc);
  const jy = 54, cy0 = 196, VY = (q: number) => r1(cy0 - (q + 0.01) * 1700); // wykres: −0,01…+0,045 mm
  const pts: string[] = [];
  for (let q = 0; q <= s + 1e-9; q += 1) pts.push(`${pts.length ? "L" : "M"} ${X(q)} ${VY(odczyt(pb, q))}`);
  const caly = s >= DROGA_IMADLO - 1e-9;
  const ok = roz.r <= WARUNEK_IMADLO + 1e-9;
  return (
    <Fig id="tpi" title="Przejazd czujnikiem wzdłuż szczęki stałej" h={226}
      legend={[["acc", "wskazania z dotychczasowej drogi"], ["dim", "ruch końcówki względem szczęki"]]}
      caption={<>Widok z góry i wykres wskazań nad tą samą drogą 100 mm. Na maszynie zwykle stół przesuwa imadło, a czujnik stoi; strzałka pokazuje ruch względny. Przebiegi symulowane, warunek ćwiczenia: rozstęp do 0,020 mm.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <Przyciski label="Przebieg" radio v={k} set={(x) => { setPlay(false); setK(x); }} items={PRZEBIEGI_IMADLO.map((x) => [x.k, `Przebieg ${x.nazwa}`])} />
        <div className="ws-rows"><Suwak id={`${id}-s`} n="Droga czujnika" sym="s" min={0} max={DROGA_IMADLO} step={1} v={Math.round(s)} set={(x) => { setPlay(false); setS(x); }} txt={`${Math.round(s)} mm`} /></div>
        <dl className="mht-dl" aria-live={play ? "off" : "polite"}>
          <div><dt>Wskazanie</dt><dd>{zn3(v)} mm</dd></div>
          <div><dt>Rozstęp</dt><dd>{caly ? <b>{zn3(roz.r).slice(1)} mm na 100 mm</b> : `${zn3(dotad.r).slice(1)} mm na ${Math.round(s)} mm (przejedź całą drogę)`}</dd></div>
        </dl>
        <p className="t83-dna">{caly ? `${ok ? "" : "Rozstęp przekracza warunek ćwiczenia. "}${pb.opis}` : "Końce nie wystarczą. Oceniaj dopiero po przejechaniu całej drogi."}</p>
        <div className="ia-akcje"><Odtworz play={play} set={(x) => { if (x) setT0(t); else setS(Math.round(s)); setPlay(x); }} /><Przywroc /></div>
      </div>}>
      {(c) => (
        <g ref={ref}>
          {/* imadło z góry: szczęka stała i końcówka czujnika */}
          <path d={R(x0 - 8, jy - 16, DROGA_IMADLO * sc + 16, 14)} className="holder" />
          <line x1={x0 - 8} x2={X(DROGA_IMADLO) + 8} y1={jy - 2} y2={jy - 2} className="p-acc thick" />
          <T x={x0 - 8} y={jy - 22} cls="t-sm t-mut">szczęka stała</T>
          <path d={R(X(s) - 9, jy + 14, 18, 22)} className="cutter" />
          <line x1={X(s)} x2={X(s)} y1={jy + 14} y2={jy + 1} className="p-con" />
          <circle cx={X(s)} cy={jy} r={2.4} className="cz-os" />
          <line x1={X(30)} x2={X(70)} y1={jy + 50} y2={jy + 50} className="p-dim" markerEnd={c.a("dim")} />
          <T x={X(50)} y={jy + 62} anchor="middle" cls="t-sm t-mut">końcówka względem szczęki</T>
          {/* wykres */}
          <line x1={x0} x2={X(DROGA_IMADLO)} y1={VY(0)} y2={VY(0)} className="axis-c" />
          {[0, 0.02, 0.04].map((q) => <g key={q}><line x1={x0 - 3} x2={x0} y1={VY(q)} y2={VY(q)} className="ax" /><T x={x0 - 5} y={VY(q) + 3} anchor="end" cls="t-tick">{q.toFixed(2).replace(".", ",")}</T></g>)}
          {[0, 50, 100].map((q) => <T key={q} x={X(q)} y={cy0 + 26} anchor="middle" cls="t-tick">{q === 100 ? "100 mm" : q}</T>)}
          <T x={x0 - 5} y={VY(0.052)} anchor="end" cls="t-tick">mm</T>
          <path d={pts.join(" ")} className="p-acc" fill="none" strokeWidth={2} />
          <circle cx={X(s)} cy={VY(v)} r={3.2} className="p-fill-acc" />
          {caly && <><line x1={x0} x2={X(DROGA_IMADLO)} y1={VY(roz.max)} y2={VY(roz.max)} className="p-cons" strokeDasharray="3 3" /><line x1={x0} x2={X(DROGA_IMADLO)} y1={VY(roz.min)} y2={VY(roz.min)} className="p-cons" strokeDasharray="3 3" /></>}
          <Tarcza cx={308} cy={70} r={40} v={v} />
        </g>
      )}
    </Fig>
  );
});

/* ================= 08.03: przyleganie do podkładek i odniesienia G54 ================= */
export function Przyleganie() {
  const [st, setSt] = useState<"ok" | "uniesiona">("ok");
  const u = st === "uniesiona";
  const q = 1.7, bx = 116, bz = 160, hp = 30, kw = KOSTKA.szer * q, kh = KOSTKA.wys * q;
  const kat = u ? -3.2 : 0;
  return (
    <Fig id="tpr-kostka" title="Kostka w imadle: przylega czy uniesiona?" h={212}
      legend={[["acc", "odniesienia układu przedmiotu"], "plyta"]}
      caption={<>Przekrój poprzeczny przez szczęki, uniesienie powiększone. Szczęka stała daje odniesienie w Y, podkładki w Z, a opór przy końcu szczęki w X (poza przekrojem).</>}
      notes={<div className="wzor-suwaki fig-ws">
        <Przyciski label="Stan" radio v={st} set={(x) => setSt(x as "ok" | "uniesiona")} items={[["ok", "Przylega"], ["uniesiona", "Uniesiona przy szczęce ruchomej"]]} />
        <p className="t83-dna" aria-live="polite">{u ? "Przy zaciskaniu szczęka ruchoma uniosła kostkę po swojej stronie. Wymiar w Z od podkładek przestaje się zgadzać, a górna płaszczyzna wyjdzie skośna. Po zaciśnięciu sprawdź przyleganie według procedury stanowiska." : "Kostka leży na obu podkładkach i przylega do szczęki stałej. Wiele instrukcji warsztatowych każe po zaciśnięciu dobić ją do podkładek młotkiem z miękkim bijakiem."}</p>
      </div>}>
      {(c) => (
        <g>
          <path d={R(bx - 50, bz, kw + 100, 16)} className="holder" />
          <path d={R(bx - 26, bz - hp - kh + 18, 26, hp + kh - 18)} className="holder" />
          <line x1={bx} x2={bx} y1={bz - hp - kh + 18} y2={bz} className="p-acc thick" />
          <g className="mz-ruch" style={{ transform: `translateY(${u ? -6 : 0}px)` }}><path d={R(bx + kw, bz - hp - kh + 18, 26, hp + kh - 18)} className="holder" /></g>
          <path d={R(bx + 4, bz - hp, 14, hp)} className="cutter" />
          <path d={R(bx + kw - 18, bz - hp, 14, hp)} className="cutter" />
          <line x1={bx + 4} x2={bx + kw - 4} y1={bz - hp} y2={bz - hp} className="p-acc" strokeDasharray="5 3" />
          <g className="mz-ruch" style={{ transform: `rotate(${kat}deg)`, transformOrigin: `${bx}px ${bz - hp}px` }}>
            <path d={R(bx, bz - hp - kh, kw, kh)} className="p-con plyta" />
          </g>
          <line x1={bx + kw + 60} x2={bx + kw + 30} y1={bz - hp - kh / 2 + 10} y2={bz - hp - kh / 2 + 10} className="p-acc thick" markerEnd={c.a("acc")} />
          <T x={bx + kw + 62} y={bz - hp - kh / 2 + 6} cls="t-sm t-acc t-b">Fsp</T>
          <T x={bx - 6} y={bz - hp - kh - 8} anchor="end" cls="t-sm t-acc">Y: szczęka stała</T>
          <T x={bx + kw / 2} y={bz - hp + 22} anchor="middle" cls="t-sm t-acc">Z: podkładki</T>
          {u && <T x={bx + kw - 10} y={bz - hp - 6} anchor="end" cls="t-sm t-b">szczelina</T>}
          <T x={bx + kw / 2} y={bz + 32} anchor="middle" cls="t-sm t-mut">korpus imadła</T>
        </g>
      )}
    </Fig>
  );
}
