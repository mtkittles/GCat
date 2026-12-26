"use client";
/* Kalkulator „Czas obróbki” (SEO-09): lista zabiegów, czas cyklu i czas na sztukę w partii. Rachunki: lib/czas-cyklu.ts, zapis: lib/czas-cyklu-store.ts. */
import { useState, type ReactNode } from "react";
import Link from "next/link";
import PageHead from "@/components/ui/PageHead";
import { Przelaczniki } from "@/components/sterowanie";
import { blad, BLAD, czas, FREZARKA, LIMIT, type Plan, PUSTY, type Rodzaj, TOKARKA, type Wynik, type Zabieg, ZABIEGI, zsumuj, zyski } from "@/lib/czas-cyklu";
import { usePlan, zapiszPlan } from "@/lib/czas-cyklu-store";
import { nowyId } from "@/lib/karta-cieczy-store";
import { pl as odmiana } from "@/lib/plural";
import { Field, Out, pl, StaleNote, Wz } from "../pola";
import { doTex } from "../wz";
import OsCzasu from "./OsCzasu";
import Wzory from "./Wzory";

const st = (v: number, d = 1) => pl(Math.round(v * 10 ** d) / 10 ** d), tx = (v: number, c = 4) => doTex(v, c), S = String.raw;
const od = (z: [number, number], d = 0) => { const a = st(Math.min(...z), d), b = st(Math.max(...z), d); return a === b ? a : `${a}–${b}`; };
const GRUPY = [["tokarka", "Tokarka"], ["frezarka", "Frezarka"], ["otwory", "Otwory"], ["inne", "Inne"]] as const;
const nazwaZ = (z: Zabieg) => z.n.trim() || ZABIEGI[z.r].n;
/** Jedno zdanie o zabiegu na liście. */
function skrot({ r, p }: Zabieg, w: Wynik): string {
  if (r === "inny") return "czas wpisany ręcznie";
  const ile = r === "wierc" || r === "gwint" ? odmiana(p.i, "otwór", "otwory", "otworów") : r === "kieszen" ? `${st(w.Q ?? 0)} cm³/min` : r === "plan" || r === "tocz" || r === "czolo" ? odmiana(w.k, "przejście", "przejścia", "przejść") : odmiana(w.k, "warstwa", "warstwy", "warstw");
  return `${ile} · ${od(w.n!)} obr/min · ${od(w.vf!)} mm/min`;
}

function Karta({ z, i, w, t, ile, otwarta, otworz, onValid, zmien, akcje }: { z: Zabieg; i: number; w: Wynik; t: number; ile: number; otwarta: boolean; otworz: () => void; onValid: (id: string, ok: boolean) => void; zmien: (z: Zabieg) => void; akcje: { gora: () => void; dol: () => void; kopia: () => void; usun: () => void } }) {
  const o = ZABIEGI[z.r], e = blad(z), id = `cz-${z.id}`;
  return (
    <li className={`cz-zab${otwarta ? " is-open" : ""}`}>
      <button type="button" className="cz-glowka" aria-expanded={otwarta} aria-controls={id} onClick={otworz}>
        <span className="cz-nr">{i + 1}</span><span className="cz-naz"><b>{nazwaZ(z)}</b><small>{e ? <span className="calc-err">{BLAD[e]}</span> : skrot(z, w)}</small></span><span className="cz-t">{e ? "—" : czas(t)}</span>
        <svg viewBox="0 0 12 8" aria-hidden="true" className="cz-strz"><path d="M1 1.5l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
      </button>
      {otwarta && <div id={id} className="cz-srodek">
        <p className="calc-range">{o.n}: {o.krotko}.</p>
        <label className="calc-field cz-pole-n"><span>Nazwa na liście</span><span className="calc-inp"><input type="text" maxLength={60} autoComplete="off" value={z.n} placeholder={o.n} onChange={(x) => zmien({ ...z, n: x.target.value })} /></span></label>
        <div className="calc-grid">{o.pola.map((f) => <Field key={f.k} id={`${z.id}/${f.k}`} label={f.n} unit={f.j} value={z.p[f.k]} onChange={(v) => zmien({ ...z, p: { ...z.p, [f.k]: v } })} rule={{ min: 0, max: f.max, int: f.calk, minIncl: f.zero }} onValid={onValid} />)}</div>
        <Przelaczniki label="Przed zabiegiem" items={[{ n: "wymiana narzędzia", on: z.wym, set: (v) => zmien({ ...z, wym: v }) }]} />
        {!e && w.limit && <p className="calc-range">Obroty ogranicza maszyna. Z samej prędkości skrawania wyszłyby większe.</p>}
        <div className="ia-akcje cz-akcje">
          <button type="button" className="kkc-btn" disabled={i === 0} aria-label={`${nazwaZ(z)}: przesuń wyżej`} onClick={akcje.gora}>↑</button><button type="button" className="kkc-btn" disabled={i === ile - 1} aria-label={`${nazwaZ(z)}: przesuń niżej`} onClick={akcje.dol}>↓</button>
          <button type="button" className="kkc-btn" disabled={ile >= LIMIT} onClick={akcje.kopia}>Powiel</button><button type="button" className="kkc-btn is-zle" onClick={akcje.usun}>Usuń</button>
        </div>
      </div>}
    </li>
  );
}

export default function CzasObrobki({ children }: { children?: ReactNode }) {
  const { plan, zapis } = usePlan(), [otw, setOtw] = useState<string | null>(null), [dodaje, setDodaje] = useState(false), [bad, setBad] = useState<Record<string, boolean>>({}), [cofnij, setCofnij] = useState<{ plan: Plan; opis: string } | null>(null), [nr, setNr] = useState(0);
  const onValid = (i: string, ok: boolean) => setBad((b) => (b[i] === !ok ? b : { ...b, [i]: !ok }));
  const { zabiegi, maszyna, sztuka } = plan, zle = zabiegi.some((z) => blad(z)), stale = zle || Object.values(bad).some(Boolean);
  const s = zsumuj(plan), n = s.norma, zy = zyski(plan), ok = !stale && zabiegi.length > 0;
  /** zmiana, którą można cofnąć: usunięcie albo podmiana listy */
  const podmien = (f: (p: Plan) => Plan, opis: string) => { setCofnij({ plan, opis }); setBad({}); setNr((x) => x + 1); zapiszPlan(f); setOtw(null); };
  /** zwykła zmiana kończy możliwość cofnięcia: „Cofnij” nie może zabrać nowych wpisów */
  const zmien = (f: (p: Plan) => Plan) => { setCofnij(null); zapiszPlan(f); };
  const lista = (f: (z: Zabieg[]) => Zabieg[]) => zmien((p) => ({ ...p, zabiegi: f(p.zabiegi) }));
  const przesun = (i: number, d: 1 | -1) => lista((z) => { const a = [...z]; [a[i], a[i + d]] = [a[i + d], a[i]]; return a; });
  const dodaj = (r: Rodzaj) => { const id = nowyId(); lista((z) => [...z, { id, r, n: "", wym: r !== "inny", p: { ...ZABIEGI[r].start } }]); setOtw(id); setDodaje(false); };
  const powiel = (z: Zabieg, i: number) => { const id = nowyId(); lista((a) => [...a.slice(0, i + 1), { ...z, id, p: { ...z.p } }, ...a.slice(i + 1)]); setOtw(id); };
  const globalne = <T extends "maszyna" | "sztuka">(g: T, k: keyof Plan[T] & string, label: string, unit: string, max: number, o: { int?: boolean; minIncl?: boolean } = {}) => <Field key={`${nr}-${k}`} id={`${g}/${k}`} label={label} unit={unit} value={plan[g][k as never]} onChange={(v) => zmien((p) => ({ ...p, [g]: { ...p[g], [k]: v } }))} rule={{ min: 0, max, ...o }} onValid={onValid} />;
  const iWz = Math.max(0, zabiegi.findIndex((z) => z.id === otw)), wz = s.zab[iWz], topZ = Math.max(...Object.values(zy), 1e-9);

  return (
    <div className="calc-page kal cz">
      <PageHead title="Kalkulator czasu obróbki" lead="Dodaj zabiegi po kolei. Zobaczysz czas skrawania, czas cyklu i czas na sztukę w partii." crumbs={[{ href: "/", label: "Pulpit" }, { href: "/kalkulator", label: "Kalkulatory" }, { label: "Czas obróbki" }]} />
      <div className="kal-uklad">
        <section className="calc-card kal-in"><h2 className="calc-h">Zabiegi</h2>
            {zabiegi.length > 0 ? <ol className="cz-lista">{s.zab.map(({ z, w, t }, i) => <Karta key={`${nr}-${z.id}`} z={z} i={i} w={w} t={t} ile={zabiegi.length} otwarta={otw === z.id} otworz={() => setOtw(otw === z.id ? null : z.id)} onValid={onValid} zmien={(x) => lista((a) => a.map((y) => (y.id === z.id ? x : y)))}
              akcje={{ gora: () => przesun(i, -1), dol: () => przesun(i, 1), kopia: () => powiel(z, i), usun: () => podmien((p) => ({ ...p, zabiegi: p.zabiegi.filter((y) => y.id !== z.id) }), `Usunięto: ${nazwaZ(z)}.`) }} />)}</ol>
              : <p className="calc-range">Lista jest pusta. Dodaj pierwszy zabieg albo wczytaj przykład.</p>}
            {ok && <p className="cz-suma" aria-live="polite"><span>Cykl <b>{czas(s.cykl)}</b></span><span>Na sztukę <b>{czas(n.tk * 60)}</b></span></p>}
            {cofnij && <p className="cz-cofnij" role="status">{cofnij.opis} <button type="button" className="kkc-btn" onClick={() => { zapiszPlan(() => cofnij.plan); setCofnij(null); setBad({}); setNr((x) => x + 1); }}>Cofnij</button></p>}
            {!zapis && <p className="note note-warn">Przeglądarka nie zapisuje danych. Lista zniknie po zamknięciu strony.</p>}
            <div className="ia-akcje"><button type="button" className="btn" aria-expanded={dodaje} aria-controls="cz-dodaj" disabled={zabiegi.length >= LIMIT} onClick={() => setDodaje(!dodaje)}>Dodaj zabieg</button></div>
            {dodaje && <div id="cz-dodaj" className="cz-dodaj">{GRUPY.map(([g, l]) => <div key={g} role="group" aria-label={l}><span className="ster-n">{l}</span>{(Object.keys(ZABIEGI) as Rodzaj[]).filter((r) => ZABIEGI[r].grupa === g).map((r) => <button key={r} type="button" onClick={() => dodaj(r)}><b>{ZABIEGI[r].n}</b><small>{ZABIEGI[r].krotko}</small></button>)}</div>)}</div>}
            <div className="ia-akcje"><button type="button" className="kkc-btn" onClick={() => podmien(() => FREZARKA, "Wczytano przykład z frezarki.")}>Przykład: frezarka</button><button type="button" className="kkc-btn" onClick={() => podmien(() => TOKARKA, "Wczytano przykład z tokarki.")}>Przykład: tokarka</button>{zabiegi.length > 0 && <button type="button" className="kkc-btn" onClick={() => podmien((p) => ({ ...PUSTY, maszyna: p.maszyna, sztuka: p.sztuka }), "Wyczyszczono listę.")}>Wyczyść listę</button>}</div>
            <p className="calc-range">Lista zapisuje się w tej przeglądarce. Wartości w przykładach są przyjęte do rachunku.</p>
          </section>
        <div className="kal-kol cz-prawa">
          <section className="calc-card calc-side kal-out"><h2 className="calc-h">Wynik</h2><StaleNote show={stale} />
            <div className="calc-outs">
              <Out big label="Czas cyklu" value={czas(s.cykl)} unit="" stale={!ok} /><Out big label="Czas na sztukę" value={czas(n.tk * 60)} unit="" stale={!ok} />
              <Out label="Skrawanie" value={czas(s.tg)} unit="" stale={!ok} /><Out label="Udział skrawania w cyklu" value={st(s.cykl ? (100 * s.tg) / s.cykl : 0, 0)} unit="%" stale={!ok} />
              <Out label="Ruch szybki" value={czas(s.ts)} unit="" stale={!ok} /><Out label={`Wymiany narzędzi: ${s.wymian}`} value={czas(s.tw)} unit="" stale={!ok} />
              <Out label={`Partia ${sztuka.N} szt.`} value={czas(s.partia * 60)} unit="" stale={!ok} /><Out label="Sztuk na godzinę" value={st(60 / n.tk)} unit="szt." stale={!ok} />
            </div>
            {ok && <><h2 className="calc-h">Co skróci czas na sztukę</h2>
              <ul className="kal-por cz-por">{([["posuw większy o 10%", zy.posuw], ["mocowanie krótsze o 10\u00a0s", zy.mocowanie], ["każda wymiana krótsza o 1\u00a0s", zy.wymiana], ["partia dwa razy większa", zy.partia]] as [string, number][]).sort((a, b) => b[1] - a[1]).map(([l, v]) => <li key={l}><span>{l}</span><i style={{ width: `${Math.max(1, (100 * v) / topZ)}%` }} /><b>−{czas(v)}</b></li>)}</ul>
              <p className="calc-range">To rachunek, nie zalecenie. Większy posuw sprawdź pod kątem płytki, mocy i chropowatości.</p></>}
          </section>
          <div className="kal-fig">{ok ? <OsCzasu s={s} plan={plan} nazwa={(i) => nazwaZ(zabiegi[i])} setN={(N) => { zmien((p) => ({ ...p, sztuka: { ...p.sztuka, N } })); }} /> : <p className="note note-warn">{zabiegi.length ? "Popraw zaznaczone pola. Wtedy pokaże się oś czasu." : "Dodaj zabieg, żeby zobaczyć oś czasu."}</p>}</div>
        </div>

        <section className="calc-card cz-mas"><h2 className="calc-h">Maszyna</h2>
          <div className="calc-grid">{globalne("maszyna", "vr", "Ruch szybki", "m/min", 200)}{globalne("maszyna", "tw", "Wymiana narzędzia", "s", 600, { minIncl: true })}{globalne("maszyna", "nMax", "Najwyższe obroty", "obr/min", 100000)}</div>
          <p className="calc-range">Wymianę mierz od końca skrawania jednym narzędziem do początku następnym.</p>
          <h2 className="calc-h">Sztuka i partia</h2>
          <div className="calc-grid">{globalne("sztuka", "tm", "Mocowanie i zdjęcie", "s", 86400, { minIncl: true })}{globalne("sztuka", "ku", "Czas uzupełniający", "%", 200, { minIncl: true })}{globalne("sztuka", "tpz", "Ustawienie na partię", "min", 10000, { minIncl: true })}{globalne("sztuka", "N", "Sztuk w partii", "szt.", 1000000, { int: true })}</div>
        </section>

        <section className="calc-card calc-formulas kal-sz"><h2 className="calc-h">Jak to policzono{wz && `: ${iWz + 1}. ${nazwaZ(wz.z)}`}</h2>
          {!ok ? <p className="calc-range">Brak pełnych danych.</p> : <>
            <Wzory z={wz.z} w={wz.w} m={maszyna} />
            <p className="calc-range">Otwórz inny zabieg na liście, żeby zobaczyć jego wzory.</p>
            <Wz label="Czas cyklu: skrawanie, ruch szybki, wymiany, inne" f={S`t_c &= t_g + t_s + t_n + t_i`} sub={S`&= ${tx(s.tg)} + ${tx(s.ts, 3)} + ${tx(s.tw)} + ${tx(s.ti)} = \mathbf{${tx(s.cykl)}}\ \text{s}`} />
            <Wz label="Czas jednostkowy (tm: mocowanie, u: czas uzupełniający)" f={S`t_j &= (t_c + t_m) \cdot \left(1 + \tfrac{u}{100}\right)`} sub={S`&= (${tx(s.cykl)} + ${tx(sztuka.tm)}) \cdot ${tx(1 + sztuka.ku / 100)} \\ &= \mathbf{${tx(n.tj * 60)}}\ \text{s}`} />
            <Wz label="Czas na sztukę z ustawieniem" f={S`t_k &= t_j + \frac{60 \cdot t_{pz}}{N}`} sub={S`&= ${tx(n.tj * 60)} + \frac{60 \cdot ${tx(sztuka.tpz)}}{${tx(sztuka.N)}} = \mathbf{${tx(n.tk * 60)}}\ \text{s}`} />
          </>}
        </section>

        <section className="calc-card kal-sz"><h2 className="calc-h">Co obejmuje wynik</h2>
          <ul className="kal-lista">
            <li>Osie jadą od razu z pełną prędkością. Przy krótkich ruchach prawdziwy czas jest dłuższy, bo dochodzi rozpędzanie i hamowanie.</li>
            <li>Toczenie: obroty na G96 liczone są dla średnicy po przejściu, do limitu maszyny. Powrót noża jest szybki, a wyjazd po czole stopnia pominięty.</li>
            <li>Planowanie płaszczyzny: rzędy idą w jedną stronę, po każdym jest szybki powrót.</li>
            <li>Kieszeń: szacunek z objętości i wydajności. Nie obejmuje wejścia w materiał, naroży ani przejścia na gotowo.</li>
            <li>Gwintowanie: gwintownik wraca z tym samym posuwem. Bez czasu zmiany kierunku obrotów.</li>
            <li>12% czasu uzupełniającego to wartość z przykładu w źródle. Wpisz wartość ze swojej firmy.</li>
          </ul>
          <p className="calc-range">Gdy masz już program, dokładniejszy czas policzy <Link href="/symulator">symulator</Link>, bo bierze drogę z kodu. Skąd biorą się dobieg, wybieg i norma czasu, wyjaśnia artykuł <Link href="/technologia/obliczenia/czas-maszynowy">Czas przejścia i czas cyklu</Link>. Posuw i obroty policzysz w <Link href="/kalkulator">kalkulatorze parametrów</Link>.</p>
        </section>
        {children}
      </div>
    </div>
  );
}
