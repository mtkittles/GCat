"use client";
import Link from "next/link";
import { useId, useState, type ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { liczba, obrotyPosuw, pozycja, szukajKodu, type KodMini } from "./rachunki";

/*
  Strona główna: „Policz i sprawdź”. Trzy działające widżety, po jednym na obszar: kod G/M, obroty i posuw, odchyłka
  pozycji otworu. Wartości na start przykładowe. Poniżej 1000 px widać jeden widżet naraz (zakładki, klasa is-off). Rachunki w rachunki.ts.
*/
const c = (v: number, d = 0) => v.toLocaleString("pl-PL", { minimumFractionDigits: d, maximumFractionDigits: d });
function Pole({ sym, opis, ukryj, jedn, v, set }: { sym: ReactNode; opis: string; ukryj?: boolean; jedn: string; v: string; set: (s: string) => void }) {
  const id = useId(), zle = v.trim() !== "" && liczba(v) === null;
  return (
    <div className="pl-pole">
      <label htmlFor={id}><b>{sym}</b> <span className={ukryj ? "sr-only" : undefined}>{opis}</span></label>
      <span className={zle ? "is-zle" : undefined}><input id={id} type="text" inputMode="decimal" autoComplete="off" value={v} aria-invalid={zle || undefined} onChange={(e) => set(e.target.value)} /><i>{jedn}</i></span>
    </div>
  );
}
function Karta({ ob, h, href, link, on, children }: { ob: string; h: string; href: string; link: string; on: boolean; children: ReactNode }) {
  return <section className={`pl-k${on ? "" : " is-off"}`}><p className="dd-ob">{ob}</p><h3>{h}</h3>{children}<Link href={href} className="h3-link">{link} <ArrowRight aria-hidden /></Link></section>;
}

function Kod({ kody, on }: { kody: KodMini[]; on: boolean }) {
  const id = useId(), [q, setQ] = useState("G02"), w = szukajKodu(kody, q), [a, ...inne] = w;
  return (
    <Karta on={on} ob="Programowanie CNC" h="Co robi ten kod?" href="/kody" link="Wszystkie kody G i M">
      <div className="pl-pole is-szer"><label htmlFor={id}>Kod albo słowo, np. „gwint”</label><span><input id={id} type="text" autoComplete="off" autoCapitalize="characters" spellCheck={false} value={q} onChange={(e) => setQ(e.target.value)} /></span></div>
      <div className="pl-chips" role="group" aria-label="Częste kody">{["G00", "G41", "G54", "G81", "M03"].map((k) => <button key={k} type="button" aria-pressed={q.toUpperCase() === k} onClick={() => setQ(k)}>{k}</button>)}</div>
      <div className="pl-wyn" aria-live="polite">
        {a ? <Link href={`/kody/${a.slug}`} className="pl-kod"><code>{a.code}</code><b>{a.name}</b><span>{a.short}</span></Link> : <p>Nie ma takiego kodu. Spróbuj „łuk”, „posuw” albo „M08”.</p>}
        {inne.length > 0 && <p className="pl-inne">Podobne: {inne.map((x) => <Link key={x.slug} href={`/kody/${x.slug}`}>{x.code}</Link>)}</p>}
      </div>
    </Karta>
  );
}
function Obroty({ on }: { on: boolean }) {
  const [vc, setVc] = useState("120"), [d, setD] = useState("10"), [fz, setFz] = useState("0,05"), [z, setZ] = useState("4"), w = obrotyPosuw(liczba(vc), liczba(d), liczba(fz), liczba(z));
  return (
    <Karta on={on} ob="Technologia" h="Obroty i posuw freza" href="/kalkulator" link="Pełny kalkulator">
      <div className="pl-siatka">
        <Pole sym="Vc" opis="prędkość" jedn="m/min" v={vc} set={setVc} /><Pole sym="D" opis="średnica" jedn="mm" v={d} set={setD} />
        <Pole sym="fz" opis="na ostrze" jedn="mm" v={fz} set={setFz} /><Pole sym="z" opis="ostrza" jedn="szt." v={z} set={setZ} />
      </div>
      <dl className="pl-wyn pl-dwa" aria-live="polite"><div><dt>Obroty n</dt><dd>{w ? c(w.n) : "—"}<small> obr/min</small></dd></div><div><dt>Posuw vf</dt><dd>{w?.vf ? c(w.vf) : "—"}<small> mm/min</small></dd></div></dl>
      <p className="pl-uw">Wartości na start są przykładowe. Vc i fz weź z katalogu narzędzia.</p>
    </Karta>
  );
}
function Otwor({ on }: { on: boolean }) {
  const [x, setX] = useState("0,03"), [y, setY] = useState("-0,04"), [t, setT] = useState("0,2"), dx = liczba(x), dy = liczba(y), tol = liczba(t), w = pozycja(dx, dy, tol);
  // pole ⌀t zawsze tej samej wielkości; punkt poza rysunkiem zatrzymuje się na brzegu
  const k = tol && tol > 0 ? 34 / (tol / 2) : 0, px = (dx ?? 0) * k, py = -(dy ?? 0) * k, r = Math.hypot(px, py), s = r > 52 ? 52 / r : 1, zl = (v: number) => Math.round(v * 10) / 10;
  return (
    <Karta on={on} ob="Pomiar i jakość" h="Czy otwór jest w tolerancji?" href="/pomiar/tolerancje-geometryczne/tolerancje-polozenia" link="Skąd ten wzór">
      <div className="pl-otw">
        <svg viewBox="-60 -60 120 120" role="img" aria-label={w ? `Oś otworu ${w.ok === false ? "poza polem" : "w polu"} tolerancji` : "Pole tolerancji pozycji"}>
          <path d="M-56 0H56M0 -56V56" className="pl-os" /><circle r="34" className={`pl-pole-t${w?.ok === false ? " is-zle" : ""}`} /><path d={`M0 0L${zl(px * s)} ${zl(py * s)}`} className="pl-wek" /><circle cx={zl(px * s)} cy={zl(py * s)} r="4.5" className="pl-pkt" />
        </svg>
        <div><Pole sym="Δx" opis="przesunięcie osi w X" ukryj jedn="mm" v={x} set={setX} /><Pole sym="Δy" opis="przesunięcie osi w Y" ukryj jedn="mm" v={y} set={setY} /><Pole sym="⌀t" opis="tolerancja pozycji" ukryj jedn="mm" v={t} set={setT} /></div>
      </div>
      <dl className="pl-wyn pl-dwa" aria-live="polite"><div><dt>Odchyłka pozycji</dt><dd>{w ? <>⌀{c(w.p, 3)}</> : "—"}<small> mm</small></dd></div><div className={w?.ok === true ? "is-ok" : w?.ok === false ? "is-zle" : undefined}><dt>Ocena</dt><dd>{!w || w.ok === null ? "—" : w.ok ? "zgodny" : "niezgodny"}</dd></div></dl>
      <p className="pl-uw">Δx i Δy to różnica między zmierzonym a rysunkowym położeniem osi, bez premii Ⓜ.</p>
    </Karta>
  );
}
export default function Policz({ kody }: { kody: KodMini[] }) {
  const [w, setW] = useState(1);
  return (
    <div className="pl3-w">
      <div className="mz-tab pl-tab" role="group" aria-label="Narzędzie">{["Kod", "Obroty", "Otwór"].map((t, i) => <button key={t} type="button" aria-pressed={w === i} onClick={() => setW(i)}>{t}</button>)}</div>
      <div className="pl3"><Kod kody={kody} on={w === 0} /><Obroty on={w === 1} /><Otwor on={w === 2} /></div>
    </div>
  );
}
