"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import NumberFlow from "@number-flow/react";
import { toast } from "sonner";
import { Copy } from "lucide-react";
import CalcFig from "./CalcFig";
import BentoCards, { type BentoItem } from "@/components/ui/BentoCards";
import { IcoBook, IcoCalc, IcoCube, IcoHolder, IcoInsert } from "@/components/obszary/icons";
import { RpmDro } from "@/components/obszary/previews";
import { PRZEWODNIK } from "@/lib/materialy";
import GcodeLine from "@/components/pulpit/gcodeTokens";
import TactileSegmentedControl from "@/components/tactile/TactileSegmentedControl";
import { GROUPS, MATERIALS, THREADS, TOOL_MATERIAL, hmDrill, hmMill, hmTurn, kcOf, mid } from "@/lib/machining";
import PageHead from "@/components/ui/PageHead";

type Tab = "mill" | "turn" | "drill" | "thread";

const BANNERS: Record<Tab, { title: string; sub: string }> = {
  mill:   { title: "Frezowanie",   sub: "Obroty i posuw dla frezu i materiału." },
  turn:   { title: "Toczenie",     sub: "Obroty i posuw przy toczeniu i wytaczaniu." },
  drill:  { title: "Wiercenie",    sub: "Obroty i posuw dla wiertła." },
  thread: { title: "Gwintowanie",  sub: "Obroty i posuw przy gwintowaniu." },
};

const r0 = (v: number) => (Number.isFinite(v) ? Math.round(v) : 0);
const r2 = (v: number) => (Number.isFinite(v) ? Math.round(v * 100) / 100 : 0);
const r3 = (v: number) => (Number.isFinite(v) ? Math.round(v * 1000) / 1000 : 0);
const pl = (v: number | string) => String(v).replace(".", ",");

/** Moc skrawania [kW] z wydajności Q [cm³/min] i oporu właściwego kc [N/mm²]. */
export const cutPower = (q: number, kc: number) => (q * kc) / 60000;
/** Moment na wrzecionie [Nm] z mocy [kW] i obrotów [obr/min]: M = P · 30 · 10³ / (π · n) (Sandvik Coromant). */
export const spindleTorque = (p: number, n: number) => (n > 0 ? (p * 30000) / (Math.PI * n) : 0);
/** Wydajność wiercenia [cm³/min]: pole przekroju otworu [mm²] · posuw minutowy [mm/min] / 1000. */
export const drillRate = (d: number, vf: number) => (Math.PI * d * d * vf) / 4000;
/** Wydajność toczenia [cm³/min] = Vc [m/min] · ap [mm] · f [mm/obr]. */
export const turnRate = (vc: number, ap: number, f: number) => vc * ap * f;

type Rule = { min: number; max: number; int?: boolean; minIncl?: boolean };

/** Sprawdza wpis: null = poprawny, tekst = komunikat do pokazania przy polu. */
export function check(raw: string, r: Rule): string | null {
  const t = raw.trim();
  if (t === "") return "Wpisz wartość.";
  if (!/^[0-9]*[.,]?[0-9]*$/.test(t) || t === "." || t === ",") return "To nie jest liczba.";
  const n = Number(t.replace(",", "."));
  if (!Number.isFinite(n)) return "To nie jest liczba.";
  if (r.int && !Number.isInteger(n)) return "Wpisz liczbę całkowitą.";
  if (r.minIncl ? n < r.min : n <= r.min) return r.min === 0 ? "Wartość musi być większa od zera." : `Najmniej ${String(r.min).replace(".", ",")}.`;
  if (n > r.max) return `Najwięcej ${String(r.max).replace(".", ",")}.`;
  return null;
}

/**
 * Pole liczbowe kalkulatora. Błędny wpis zostaje w polu (nie wraca do poprzedniej
 * wartości), komunikat pojawia się przy polu po opuszczeniu go, a wynik jest
 * oznaczany jako nieaktualny. Przecinek działa jak kropka. Podczas pisania
 * dozwolony jest wpis niekompletny („1,”), bez komunikatu.
 */
function Field({ id, label, unit, value, onChange, rule, preset, onValid, table }: {
  id: string; label: string; unit?: string; value: number; onChange: (v: number) => void;
  rule: Rule; preset?: boolean; onValid: (id: string, ok: boolean) => void;
  /** wartość z tabeli materiału; gdy pole ją nadpisuje, obok etykiety jest przycisk powrotu (onChange(0) = „weź z tabeli”) */
  table?: number;
}) {
  const [text, setText] = useState(String(value).replace(".", ","));
  const [focused, setFocused] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  // wartość zmieniona z zewnątrz (preset, zmiana materiału) — pole przyjmuje ją, o ile nie ma w nim błędu w trakcie edycji
  const [prev, setPrev] = useState(value);
  if (prev !== value) {
    setPrev(value);
    if (!focused && !err) setText(String(value).replace(".", ","));
  }
  const msgId = `${id}-msg`;
  return (
    <label className={`calc-field${err ? " is-invalid" : ""}`}>
      <span>{label}{preset && <em className="calc-preset" title="Wartość z tabeli dla wybranego materiału — orientacyjna">tabela</em>}
        {!preset && table !== undefined && (
          <button type="button" className="calc-preset is-back" title={`Wróć do wartości z tabeli: ${String(table).replace(".", ",")}`}
            aria-label={`${label}: wróć do wartości z tabeli`}
            onClick={(e) => { e.preventDefault(); setText(String(table).replace(".", ",")); setErr(null); onValid(id, true); onChange(0); }}>
            ↺ tabela
          </button>
        )}</span>
      <span className="calc-inp"><input
        type="text" inputMode="decimal" value={text} aria-label={unit ? `${label} [${unit}]` : label}
        aria-invalid={!!err} aria-describedby={err ? msgId : undefined}
        onFocus={(e) => { setFocused(true); e.currentTarget.select(); }}
        onBlur={() => {
          setFocused(false);
          const e = check(text, rule);
          setErr(e); onValid(id, !e);
          if (!e) onChange(Number(text.replace(",", ".")));
        }}
        onChange={(e) => {
          const raw = e.target.value;
          if (!/^[0-9]*[.,]?[0-9]*$/.test(raw)) return;
          setText(raw);
          const bad = check(raw, rule);
          onValid(id, !bad);
          if (!bad) { setErr(null); onChange(Number(raw.replace(",", "."))); }
        }} />{unit && <i aria-hidden="true">{unit}</i>}</span>
      {err && <small id={msgId} className="calc-err" role="alert">{err}</small>}
    </label>
  );
}

/* Wynik jak wyświetlacz DRO: cyfry stałej szerokości, zmiana wartości animowana (NumberFlow), przecinek dziesiętny. */
const NF = { useGrouping: false, maximumFractionDigits: 3 } as const;
function Out({ label, value, unit, big, stale }: { label: string; value: string | number; unit: string; big?: boolean; stale?: boolean }) {
  return (
    <div className={`calc-out ${big ? "big" : ""}${stale ? " is-stale" : ""}`}>
      <div className="calc-out-l">{label}</div>
      <div className="calc-out-v">{stale ? "—" : typeof value === "number" ? <NumberFlow value={value} format={NF} locales="pl-PL" /> : value} <span>{unit}</span></div>
    </div>
  );
}
/* KaTeX (~270 KiB) ładowany osobno, dopiero w przeglądarce (SEO-08 cz. 3) — liczby i wyniki są od razu, wzory chwilę później. */
type TexFn = (typeof import("@/components/Wzor"))["tex"];
let texFn: TexFn | null = null;
let texP: Promise<void> | null = null;
const ladujTex = () => (texP ??= import("@/components/Wzor").then((m) => { texFn = m.tex; }));
function useTex(): TexFn | null {
  const [fn, setFn] = useState<TexFn | null>(null);
  useEffect(() => { let on = true; ladujTex().then(() => { if (on) setFn(() => texFn); }); return () => { on = false; }; }, []);
  return fn;
}

/** Wzór z podstawieniem (standard treści): pierwszy wiersz — wzór, drugi — liczby i wynik; skład KaTeX jak w ramce <Wzor>. */
function Wz({ label, f, sub }: { label: string; f: string; sub: string }) {
  const tex = useTex();
  return (
    <div className="calc-wz">
      <div className="wzor-lab">{label}</div>
      {tex
        ? <div className="wzor-f" dangerouslySetInnerHTML={{ __html: tex(`\\begin{aligned}${f} \\\\[0.4em] ${sub}\\end{aligned}`, true) }} />
        : <div className="wzor-f is-wait" aria-busy="true" />}
    </div>
  );
}

/** Gotowy fragment G-kodu z kolorami ruchu i przyciskiem kopiowania (toast). */
function CodeOut({ text, stale }: { text: string; stale?: boolean }) {
  const copy = async () => {
    if (stale) return;
    try { await navigator.clipboard.writeText(text); toast.success("Skopiowano blok G-kodu"); }
    catch { toast.error("Przeglądarka nie pozwoliła skopiować — zaznacz tekst ręcznie."); }
  };
  return (
    <div className={`codeout cb${stale ? " is-stale" : ""}`}>
      <div className="cb-bar"><span>Blok G-kodu · Fanuc</span>
        <button type="button" className="cd-copy" disabled={stale} aria-disabled={stale} onClick={copy}><Copy aria-hidden /> Kopiuj blok G-kodu</button>
      </div>
      {stale
        ? <pre tabIndex={0} className="calc-code">Popraw zaznaczone pola — wynik nie jest aktualny.</pre>
        : <pre tabIndex={0} className="calc-code">{text.split("\n").map((l, i) => <code key={i}><GcodeLine raw={l} /></code>)}</pre>}
    </div>
  );
}

/** Komunikat nad wynikami, gdy któreś pole ma błędny wpis. */
function StaleNote({ show }: { show: boolean }) {
  return show ? <p className="calc-stale" role="status">Wynik nie jest aktualny — popraw pola zaznaczone na czerwono.</p> : null;
}

/** Inne przeliczniki i ściągi technologa (adresy sprawdza tests/bento.test.ts). */
const NARZEDZIA: BentoItem[] = [
  { key: "wzory", href: "/technologia/obliczenia", title: "Wzory skrawania", icon: <IcoCalc />, pv: (live) => <RpmDro live={live} />,
    short: "Prędkość, posuw, grubość wióra, moc, wydajność i czas maszynowy — każdy wzór z przykładem i źródłem.", foot: "dział Obliczenia" },
  { key: "luk", href: "/kody/g02#kalkulator-zamiany-r-i-j", title: "Łuk: R ↔ I, J", icon: <IcoBook />,
    short: "Zamiana promienia na środek łuku i z powrotem, z podglądem geometrii.", foot: "karta G02" },
  { key: "gwint", href: "/labs/wiertlo-pod-gwint", title: "Wiertło pod gwint", icon: <IcoInsert />,
    short: "Tabela M3–M20 i gwintów drobnych z granicami średnicy wewnętrznej 6H.", foot: "GCat Labs" },
  { key: "oprawki", href: "/technologia/plytki-iso/oznaczenie-oprawek-iso-5608", title: "Dekoder oprawek ISO 5608", icon: <IcoHolder />,
    short: "Wpisz oznaczenie oprawki tokarskiej i zobacz kąt przystawienia, mocowanie i wymiary.", foot: "Płytki i oprawki" },
  { key: "mat", href: PRZEWODNIK, title: "Przewodnik po materiałach", icon: <IcoCube />,
    short: "Grupy ISO P–H: skrawalność, zakresy Vc i gatunki narzędzi producentów.", foot: "Materiały obrabiane" },
];

export default function Calc() {
  const [tab, setTab] = useState<Tab>("mill");
  // pola z błędnym wpisem, per zakładka: id pola → true
  const [bad, setBad] = useState<Record<string, boolean>>({});
  const onValid = (id: string, ok: boolean) => setBad((b) => (b[id] === !ok ? b : { ...b, [id]: !ok }));
  const staleOf = (prefix: string) => Object.entries(bad).some(([k, v]) => v && k.startsWith(prefix));
  const [matId, setMatId] = useState("s235");
  const [toolMatId, setToolMatId] = useState("carbide");
  const mat = MATERIALS.find((m) => m.id === matId)!;
  const tm = TOOL_MATERIAL.find((t) => t.id === toolMatId)!;
  // ?mat=<id> — materiał ustawiony z karty materiału (Technologia → Materiały obrabiane)
  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get("mat");
    if (id && MATERIALS.some((m) => m.id === id)) setMatId(id); // eslint-disable-line react-hooks/set-state-in-effect -- jednorazowo z adresu
  }, []);

  // frezowanie
  const [d, setD] = useState(10);
  const [z, setZ] = useState(4);
  const [ap, setAp] = useState(5);
  const [ae, setAe] = useState(5);
  const [vcM, setVcM] = useState(0);
  const [fzM, setFzM] = useState(0);
  const vcMill = vcM || r0(mid(mat.vcMill) * tm.f);
  const fz = fzM || r3(mid(mat.fz));
  const nMill = (vcMill * 1000) / (Math.PI * d);
  // pocienianie wióra przy ae < d/2
  const thin = ae < d / 2 && ae > 0 ? d / (2 * Math.sqrt(ae * d - ae * ae)) : 1;
  const fzCorr = fz * thin;
  const vfMill = nMill * z * fzCorr;
  const qMill = (ap * ae * vfMill) / 1000; // cm³/min
  const hMill = hmMill(fzCorr, ae, d), kcMill = kcOf(mat, hMill);
  const pMill = cutPower(qMill, kcMill);
  const mMill = spindleTorque(pMill, nMill);

  // toczenie
  const [dT, setDT] = useState(50);
  const [apT, setApT] = useState(2);
  const [fT, setFT] = useState(0);
  const [vcT, setVcT] = useState(0);
  const [re, setRe] = useState(0.8);
  const vcTurn = vcT || r0(mid(mat.vcTurn) * tm.f);
  const fTurn = fT || r2(mid(mat.fTurn));
  const nTurn = (vcTurn * 1000) / (Math.PI * dT);
  const qTurn = turnRate(vcTurn, apT, fTurn);
  const hTurn = hmTurn(fTurn), kcTurn = kcOf(mat, hTurn);
  const pTurn = cutPower(qTurn, kcTurn);
  const mTurn = spindleTorque(pTurn, nTurn);
  const rz = ((fTurn * fTurn) / (8 * re)) * 1000;

  // wiercenie
  const [dD, setDD] = useState(8);
  const [fD, setFD] = useState(0);
  const [vcD, setVcD] = useState(0);
  const vcDrill = vcD || r0(mid(mat.vcDrill) * tm.f);
  const fDrill = fD || r3(Math.min(0.3, dD * 0.02));
  const nDrill = (vcDrill * 1000) / (Math.PI * dD);
  const vfDrill = nDrill * fDrill;
  const qDrill = drillRate(dD, vfDrill);
  const hDrill = hmDrill(fDrill), kcDrill = kcOf(mat, hDrill);
  const pDrill = cutPower(qDrill, kcDrill); // ten sam model co przy frezowaniu i toczeniu: P = Q · kc
  const mDrill = spindleTorque(pDrill, nDrill);

  // gwintowanie
  const [thr, setThr] = useState("M10");
  const th = THREADS.find((t) => t.name === thr)!;
  const [nTap, setNTap] = useState(400);
  const fTap = nTap * th.pitch;

  const reset = () => { setVcM(0); setFzM(0); setVcT(0); setFT(0); setVcD(0); };

  // wybór pary materiałów — te same pola w kartach „Dane” frezowania, toczenia i wiercenia
  const matBox = (range: [number, number]) => (
    <>
      <div className="calc-presets">
        <label className="calc-field wide"><span>Materiał obrabiany</span>
          <select value={matId} onChange={(e) => { setMatId(e.target.value); reset(); }}>
            {Object.entries(GROUPS).map(([g, gname]) => (
              <optgroup key={g} label={`${g} — ${gname}`}>
                {MATERIALS.filter((m) => m.group === g).map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}
              </optgroup>
            ))}
          </select></label>
        <label className="calc-field wide"><span>Materiał narzędzia</span>
          <select value={toolMatId} onChange={(e) => { setToolMatId(e.target.value); reset(); }}>
            {TOOL_MATERIAL.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}
          </select></label>
      </div>
      <p className="calc-range">
        Zakres Vc (węglik z powłoką) <b>{range[0]}–{range[1]} m/min</b> · <Link href="/slownik#kc-właściwy-opór-skrawania">właściwa siła skrawania</Link> kc1 <b>{mat.kc1} N/mm²</b>{mat.mc ? <>, mc <b>{pl(mat.mc)}</b></> : null} (ISCAR, grupa {mat.iscar}). Moc liczona z kc dla grubości wióra, przy kącie natarcia 0°
        {mat.note && <span className="calc-matnote">{mat.note}</span>}
      </p>
    </>
  );

  return (
    <div className="grid gap-5 calc-page">
      <header className="calc-head">
        <PageHead title="Kalkulator skrawania" lead={BANNERS[tab].sub} />
        <TactileSegmentedControl<Tab> label="Rodzaj obróbki" value={tab} onChange={setTab} className="calc-tabs"
          options={([["mill", "Frezowanie"], ["turn", "Toczenie"], ["drill", "Wiercenie"], ["thread", "Gwintowanie"]] as [Tab, string][]).map(([value, label]) => ({ value, label }))} />
      </header>

      {tab === "mill" && (
        <section className="grid gap-3 calc-section">
          <div className="calc-card calc-in"><h2 className="calc-h">Dane</h2>{matBox(mat.vcMill)}<div className="calc-grid">
            <Field id="m-vc" label="Prędkość skrawania Vc" unit="m/min" value={vcMill} onChange={setVcM} rule={{ min: 0, max: 2000 }} preset={!vcM} table={r0(mid(mat.vcMill) * tm.f)} onValid={onValid} />
            <Field id="m-d" label="Średnica freza D" unit="mm" value={d} onChange={setD} rule={{ min: 0, max: 200 }} onValid={onValid} />
            <Field id="m-z" label="Liczba ostrzy z" value={z} onChange={setZ} rule={{ min: 1, max: 20, int: true, minIncl: true }} onValid={onValid} />
            <Field id="m-fz" label="Posuw na ostrze fz" unit="mm" value={fz} onChange={setFzM} rule={{ min: 0, max: 2 }} preset={!fzM} table={r3(mid(mat.fz))} onValid={onValid} />
            <Field id="m-ap" label="Głębokość ap" unit="mm" value={ap} onChange={setAp} rule={{ min: 0, max: 100 }} onValid={onValid} />
            <Field id="m-ae" label="Szerokość ae" unit="mm" value={ae} onChange={setAe} rule={{ min: 0, max: Math.max(d, 0.001), minIncl: false }} onValid={onValid} />
          </div></div>
          <CalcFig kind="mill" d={d} ae={Math.min(ae, d)} ap={ap} z={z} />
          <div className="calc-card calc-side"><h2 className="calc-h">Wynik</h2>
          <StaleNote show={staleOf("m-")} />
          <div className="calc-outs">
            <Out big label="Obroty S" value={r0(nMill)} unit="obr/min" stale={staleOf("m-")} />
            <Out big label="Posuw F" value={r0(vfMill)} unit="mm/min" stale={staleOf("m-")} />
            <Out label="Wydajność Q" value={r2(qMill)} unit="cm³/min" stale={staleOf("m-")} />
            <Out label="Szacowana moc skrawania" value={r2(pMill)} unit="kW" stale={staleOf("m-")} />
            <Out label="Moment na wrzecionie" value={r2(mMill)} unit="Nm" stale={staleOf("m-")} />
          </div>
          <CodeOut text={`S${r0(nMill)} M03\nG01 X_ Y_ F${r0(vfMill)}`} stale={staleOf("m-")} />
          </div>
          {thin > 1.01 && (
            <div className="note note-tip max-w-prose">
              Przy ae {ae} mm i frezie ⌀{d} występuje <strong>pocienianie wióra</strong>: rzeczywista grubość wióra jest mniejsza niż fz.
              Posuw skorygowano współczynnikiem {r2(thin)}, czyli fz efektywne {r3(fzCorr)} mm. Bez korekty wiór byłby cieńszy, niż zakłada fz — ostrze może wtedy trzeć zamiast skrawać.
            </div>
          )}
          <div className="calc-card calc-formulas"><h2 className="calc-h">Jak to policzono</h2>
            <Wz label="Obroty wrzeciona" f={String.raw`n &= \frac{1000 \cdot V_c}{\pi \cdot D}`} sub={String.raw`&= \frac{1000 \cdot ${pl(vcMill)}}{\pi \cdot ${pl(d)}} = \mathbf{${pl(r0(nMill))}}\ \text{obr/min}`} />
            <Wz label="Posuw minutowy" f={String.raw`v_f &= n \cdot z \cdot f_z`} sub={String.raw`&= ${pl(r0(nMill))} \cdot ${pl(z)} \cdot ${pl(r3(fzCorr))} = \mathbf{${pl(r0(vfMill))}}\ \text{mm/min}`} />
            <Wz label="Wydajność skrawania" f={String.raw`Q &= \frac{a_p \cdot a_e \cdot v_f}{1000}`} sub={String.raw`&= \frac{${pl(ap)} \cdot ${pl(ae)} \cdot ${pl(r0(vfMill))}}{1000} = \mathbf{${pl(r2(qMill))}}\ \text{cm}^3\text{/min}`} />
            <Wz label="Średnia grubość wióra" f={String.raw`h_m &= \frac{2 \cdot f_z \cdot a_e / D}{\arccos(1 - 2 \cdot a_e / D)}`} sub={String.raw`&= \frac{2 \cdot ${pl(r3(fzCorr))} \cdot ${pl(ae)} / ${pl(d)}}{${pl(r3(Math.acos(1 - 2 * Math.min(ae / d, 1))))}} = \mathbf{${pl(r3(hMill))}}\ \text{mm}`} />
            <Wz label="Właściwa siła skrawania" f={String.raw`k_c &= k_{c1} \cdot h_m^{-m_c}`} sub={mat.mc ? String.raw`&= ${pl(mat.kc1)} \cdot ${pl(r3(hMill))}^{-${pl(mat.mc)}} = \mathbf{${pl(r0(kcMill))}}\ \text{N/mm}^2` : String.raw`&= k_{c1} = \mathbf{${pl(mat.kc1)}}\ \text{N/mm}^2\ \text{(brak } m_c \text{ w tabeli)}`} />
            <Wz label="Moc skrawania" f={String.raw`P &= \frac{Q \cdot k_c}{60\,000}`} sub={String.raw`&= \frac{${pl(r2(qMill))} \cdot ${pl(r0(kcMill))}}{60\,000} = \mathbf{${pl(r2(pMill))}}\ \text{kW}`} />
            <Wz label="Moment na wrzecionie" f={String.raw`M &= \frac{P \cdot 30\,000}{\pi \cdot n}`} sub={String.raw`&= \frac{${pl(r2(pMill))} \cdot 30\,000}{\pi \cdot ${pl(r0(nMill))}} = \mathbf{${pl(r2(mMill))}}\ \text{Nm}`} />
          </div>
          
        </section>
      )}

      {tab === "turn" && (
        <section className="grid gap-3 calc-section">
          <div className="calc-card calc-in"><h2 className="calc-h">Dane</h2>{matBox(mat.vcTurn)}<div className="calc-grid">
            <Field id="t-vc" label="Prędkość skrawania Vc" unit="m/min" value={vcTurn} onChange={setVcT} rule={{ min: 0, max: 2000 }} preset={!vcT} table={r0(mid(mat.vcTurn) * tm.f)} onValid={onValid} />
            <Field id="t-d" label="Średnica D" unit="mm" value={dT} onChange={setDT} rule={{ min: 0, max: 1000 }} onValid={onValid} />
            <Field id="t-f" label="Posuw f" unit="mm/obr" value={fTurn} onChange={setFT} rule={{ min: 0, max: 3 }} preset={!fT} table={r2(mid(mat.fTurn))} onValid={onValid} />
            <Field id="t-ap" label="Głębokość ap" unit="mm" value={apT} onChange={setApT} rule={{ min: 0, max: 50 }} onValid={onValid} />
            <Field id="t-re" label="Promień naroża rε" unit="mm" value={re} onChange={setRe} rule={{ min: 0, max: 5 }} onValid={onValid} />
          </div></div>
          <CalcFig kind="turn" d={dT} ap={apT} f={fTurn} re={re} rt={rz} />
          <div className="calc-card calc-side"><h2 className="calc-h">Wynik</h2>
          <StaleNote show={staleOf("t-")} />
          <div className="calc-outs">
            <Out big label="Obroty przy tej średnicy" value={r0(nTurn)} unit="obr/min" stale={staleOf("t-")} />
            <Out big label="Chropowatość Rt (teoret.)" value={r2(rz)} unit="µm" stale={staleOf("t-")} />
            <Out label="Wydajność Q" value={r2(qTurn)} unit="cm³/min" stale={staleOf("t-")} />
            <Out label="Szacowana moc skrawania" value={r2(pTurn)} unit="kW" stale={staleOf("t-")} />
            <Out label="Moment na wrzecionie" value={r2(mTurn)} unit="Nm" stale={staleOf("t-")} />
          </div>
          <CodeOut stale={staleOf("t-")} text={`G50 S${Math.min(4000, r0(nTurn * 2))}   (LIMIT OBROTOW - DOBIERZ DO UCHWYTU)\nG96 S${vcTurn} M03\nG99   (MM/OBR: FANUC SYSTEM A; SINUMERIK I FANUC B/C: G95)\nG01 X_ Z_ F${fTurn}`} />
          </div>
          <div className="calc-card calc-formulas"><h2 className="calc-h">Jak to policzono</h2>
            <Wz label="Obroty wrzeciona" f={String.raw`n &= \frac{1000 \cdot V_c}{\pi \cdot D}`} sub={String.raw`&= \frac{1000 \cdot ${pl(vcTurn)}}{\pi \cdot ${pl(dT)}} = \mathbf{${pl(r0(nTurn))}}\ \text{obr/min}`} />
            <Wz label="Wydajność skrawania" f={String.raw`Q &= V_c \cdot a_p \cdot f`} sub={String.raw`&= ${pl(vcTurn)} \cdot ${pl(apT)} \cdot ${pl(fTurn)} = \mathbf{${pl(r2(qTurn))}}\ \text{cm}^3\text{/min}`} />
            <Wz label="Średnia grubość wióra" f={String.raw`h_m &= f \cdot \sin \kappa_r`} sub={String.raw`&= ${pl(fTurn)} \cdot \sin 90^{\circ} = \mathbf{${pl(r3(hTurn))}}\ \text{mm}`} />
            <Wz label="Właściwa siła skrawania" f={String.raw`k_c &= k_{c1} \cdot h_m^{-m_c}`} sub={mat.mc ? String.raw`&= ${pl(mat.kc1)} \cdot ${pl(r3(hTurn))}^{-${pl(mat.mc)}} = \mathbf{${pl(r0(kcTurn))}}\ \text{N/mm}^2` : String.raw`&= k_{c1} = \mathbf{${pl(mat.kc1)}}\ \text{N/mm}^2\ \text{(brak } m_c \text{ w tabeli)}`} />
            <Wz label="Moc skrawania" f={String.raw`P &= \frac{Q \cdot k_c}{60\,000}`} sub={String.raw`&= \frac{${pl(r2(qTurn))} \cdot ${pl(r0(kcTurn))}}{60\,000} = \mathbf{${pl(r2(pTurn))}}\ \text{kW}`} />
            <Wz label="Moment na wrzecionie" f={String.raw`M &= \frac{P \cdot 30\,000}{\pi \cdot n}`} sub={String.raw`&= \frac{${pl(r2(pTurn))} \cdot 30\,000}{\pi \cdot ${pl(r0(nTurn))}} = \mathbf{${pl(r2(mTurn))}}\ \text{Nm}`} />
            <Wz label="Wysokość nierówności (teoretyczna)" f={String.raw`R_t &\approx \frac{f^2}{8 \cdot r_{\varepsilon}} \cdot 1000`} sub={String.raw`&= \frac{(${pl(fTurn)})^2}{8 \cdot ${pl(re)}} \cdot 1000 = \mathbf{${pl(r2(rz))}}\ \mu\text{m}`} />
          </div>
          <p className="text-sm text-muted max-w-prose">W tym modelu teoretyczna wysokość nierówności Rt zależy tylko od posuwu i promienia naroża — obroty we wzorze nie występują. Rzeczywista chropowatość zależy też od drgań, zużycia ostrza i materiału; potwierdza ją pomiar. Ra wynosi orientacyjnie ok. Rt / 4 (lekcja T2.3).</p>
          
        </section>
      )}

      {tab === "drill" && (
        <section className="grid gap-3 calc-section">
          <div className="calc-card calc-in"><h2 className="calc-h">Dane</h2>{matBox(mat.vcDrill)}<div className="calc-grid">
            <Field id="d-vc" label="Prędkość skrawania Vc" unit="m/min" value={vcDrill} onChange={setVcD} rule={{ min: 0, max: 500 }} preset={!vcD} table={r0(mid(mat.vcDrill) * tm.f)} onValid={onValid} />
            <Field id="d-d" label="Średnica wiertła D" unit="mm" value={dD} onChange={setDD} rule={{ min: 0, max: 100 }} onValid={onValid} />
            <Field id="d-f" label="Posuw f" unit="mm/obr" value={fDrill} onChange={setFD} rule={{ min: 0, max: 2 }} preset={!fD} table={r3(Math.min(0.3, dD * 0.02))} onValid={onValid} />
          </div></div>
          <CalcFig kind="drill" d={dD} f={fDrill} />
          <div className="calc-card calc-side"><h2 className="calc-h">Wynik</h2>
          <StaleNote show={staleOf("d-")} />
          <div className="calc-outs">
            <Out big label="Obroty S" value={r0(nDrill)} unit="obr/min" stale={staleOf("d-")} />
            <Out big label="Posuw F" value={r0(vfDrill)} unit="mm/min" stale={staleOf("d-")} />
            <Out label="Wydajność Q" value={r2(qDrill)} unit="cm³/min" stale={staleOf("d-")} />
            <Out label="Szacowana moc skrawania" value={r2(pDrill)} unit="kW" stale={staleOf("d-")} />
            <Out label="Moment na wrzecionie" value={r2(mDrill)} unit="Nm" stale={staleOf("d-")} />
          </div>
          <CodeOut stale={staleOf("d-")} text={`S${r0(nDrill)} M03\nG99 G83 X_ Y_ Z_ R2 Q${Math.max(1, Math.round(dD * 0.7))} F${r0(vfDrill)}\nG80`} />
          </div>
          <div className="calc-card calc-formulas"><h2 className="calc-h">Jak to policzono</h2>
            <Wz label="Obroty wrzeciona" f={String.raw`n &= \frac{1000 \cdot V_c}{\pi \cdot D}`} sub={String.raw`&= \frac{1000 \cdot ${pl(vcDrill)}}{\pi \cdot ${pl(dD)}} = \mathbf{${pl(r0(nDrill))}}\ \text{obr/min}`} />
            <Wz label="Posuw minutowy" f={String.raw`v_f &= n \cdot f`} sub={String.raw`&= ${pl(r0(nDrill))} \cdot ${pl(fDrill)} = \mathbf{${pl(r0(vfDrill))}}\ \text{mm/min}`} />
            <Wz label="Wydajność skrawania" f={String.raw`Q &= \frac{\pi \cdot D^2}{4} \cdot \frac{v_f}{1000}`} sub={String.raw`&= \frac{\pi \cdot (${pl(dD)})^2}{4} \cdot \frac{${pl(r0(vfDrill))}}{1000} = \mathbf{${pl(r2(qDrill))}}\ \text{cm}^3\text{/min}`} />
            <Wz label="Średnia grubość wióra" f={String.raw`h_m &= \frac{f}{2} \cdot \sin \kappa_r`} sub={String.raw`&= \frac{${pl(fDrill)}}{2} \cdot \sin 70^{\circ} = \mathbf{${pl(r3(hDrill))}}\ \text{mm}`} />
            <Wz label="Właściwa siła skrawania" f={String.raw`k_c &= k_{c1} \cdot h_m^{-m_c}`} sub={mat.mc ? String.raw`&= ${pl(mat.kc1)} \cdot ${pl(r3(hDrill))}^{-${pl(mat.mc)}} = \mathbf{${pl(r0(kcDrill))}}\ \text{N/mm}^2` : String.raw`&= k_{c1} = \mathbf{${pl(mat.kc1)}}\ \text{N/mm}^2\ \text{(brak } m_c \text{ w tabeli)}`} />
            <Wz label="Moc skrawania" f={String.raw`P &= \frac{Q \cdot k_c}{60\,000}`} sub={String.raw`&= \frac{${pl(r2(qDrill))} \cdot ${pl(r0(kcDrill))}}{60\,000} = \mathbf{${pl(r2(pDrill))}}\ \text{kW}`} />
            <Wz label="Moment na wrzecionie" f={String.raw`M &= \frac{P \cdot 30\,000}{\pi \cdot n}`} sub={String.raw`&= \frac{${pl(r2(pDrill))} \cdot 30\,000}{\pi \cdot ${pl(r0(nDrill))}} = \mathbf{${pl(r2(mDrill))}}\ \text{Nm}`} />
          </div>
          <p className="text-sm text-muted max-w-prose">Przy otworach głębszych niż ok. 3 × D stosuje się zwykle wiercenie z wycofaniem (G83, lekcja F5.2) — granicę podaje producent wiertła. Orientacyjny posuw na start: ok. 2% średnicy wiertła na obrót.</p>
          
        </section>
      )}

      {tab === "thread" && (
        <section className="grid gap-3 calc-section">
          <div className="calc-card calc-in"><h2 className="calc-h">Dane</h2><div className="calc-grid">
            <label className="calc-field"><span>Gwint</span>
              <select value={thr} onChange={(e) => setThr(e.target.value)}>{THREADS.map((t) => <option key={t.name}>{t.name}</option>)}</select></label>
            <Field id="g-n" label="Obroty gwintowania" unit="obr/min" value={nTap} onChange={setNTap} rule={{ min: 10, max: 10000, int: true, minIncl: true }} onValid={onValid} />
          </div></div>
          <CalcFig kind="thread" name={th.name} pitch={th.pitch} drill={th.drill} />
          <div className="calc-card calc-side"><h2 className="calc-h">Wynik</h2>
          <StaleNote show={staleOf("g-")} />
          <div className="calc-outs">
            <Out big label="Otwór pod gwintownik" value={th.drill} unit="mm" />
            <Out big label="Posuw gwintowania F" value={r0(fTap)} unit="mm/min" stale={staleOf("g-")} />
            <Out label="Skok" value={th.pitch} unit="mm" />
            <Out label="⌀ pod gwint zewnętrzny" value={th.outer} unit="mm" />
          </div>
          <CodeOut stale={staleOf("g-")} text={`M29 S${nTap}\nG99 G84 X_ Y_ Z_ R5 F${r0(fTap)}\nG80`} />
          </div>
          <div className="calc-card calc-formulas"><h2 className="calc-h">Jak to policzono</h2>
            <Wz label="Posuw gwintowania (p — skok gwintu)" f={String.raw`F &= n \cdot p`} sub={String.raw`&= ${pl(nTap)} \cdot ${pl(th.pitch)} = \mathbf{${pl(r0(fTap))}}\ \text{mm/min}`} />
            <Wz label="Otwór pod gwintownik (d — średnica nominalna)" f={String.raw`d_o &\approx d - p`} sub={String.raw`&= ${pl(th.name.slice(1))} - ${pl(th.pitch)} = \mathbf{${pl(th.drill)}}\ \text{mm}`} />
          </div>
          <p className="note note-warn max-w-prose">Posuw gwintowania wynika ze skoku: przy G94 F = S · skok, przy G95 F = skok. Inna wartość rozjeżdża ruch osi Z z obrotem wrzeciona — przy gwintowaniu sztywnym grozi to zniszczeniem gwintu albo złamaniem gwintownika (lekcja F5.3).</p>
          
          <div className="calc-card calc-threads">
            <h2 className="calc-h">Gwinty metryczne zwykłe — wybierz rozmiar</h2>
            <div className="calc-picks">
              {THREADS.map((t) => (
                <button key={t.name} type="button" className="calc-pick" aria-pressed={t.name === thr} onClick={() => setThr(t.name)}>
                  <b>{t.name}</b>
                  <span>skok {pl(t.pitch)}</span>
                  <span>otwór {pl(t.drill)}</span>
                  <span>zewn. {pl(t.outer)}</span>
                </button>
              ))}
            </div>
            <p className="calc-range">Skok i średnica otworu w mm. „Zewn.” to średnica wałka pod gwint zewnętrzny.</p>
          </div>
        </section>
      )}

      {/* Narzędzia technologa (BentoCards, 2026-12-08): inne przeliczniki i ściągi z serwisu, pod kalkulatorem — operator liczy od razu */}
      <section className="pz" aria-labelledby="calc-narz">
        <header className="pz-head"><h2 id="calc-narz" className="pz-title">Narzędzia technologa</h2></header>
        <BentoCards className="hb-calc" items={NARZEDZIA} />
      </section>

      <div className="calc-notes">
        <section className="calc-card">
          <h2 className="calc-h">Wartości z tabeli</h2>
          <p>Vc, fz i f oznaczone „tabela” to orientacyjne punkty startowe dla wybranej pary materiałów — nie dane katalogowe konkretnego narzędzia. Przed obróbką porównaj je z katalogiem producenta. Każde pole możesz nadpisać, a przyciskiem „↺ tabela” wrócić do wartości z tabeli.</p>
        </section>
        <section className="calc-card">
          <h2 className="calc-h">Moc skrawania a moc wrzeciona</h2>
          <p>Szacowana moc skrawania to moc zużywana na samo skrawanie: P = Q · kc. Wymagana moc napędu wrzeciona jest większa: P / η, gdzie η to sprawność napędu z danych maszyny. Moment na wrzecionie można porównać z momentem wrzeciona z dokumentacji maszyny przy tych samych obrotach.</p>
        </section>
        <section className="calc-card">
          <h2 className="calc-h">W lekcjach</h2>
          <ul>
            <li><Link href="/nauka/frezowanie/f2-2-obroty-s-m03">F2.2 Obroty</Link></li>
            <li><Link href="/nauka/frezowanie/f2-3-posuw-f-g94">F2.3 Posuw na ostrze</Link></li>
            <li><Link href="/nauka/frezowanie/f5-3-g84-gwintowanie">F5.3 Gwintowanie</Link></li>
            <li><Link href="/nauka/toczenie/t2-2-g96-g97-limit-obrotow">T2.2 G96 i limit obrotów</Link></li>
            <li><Link href="/nauka/toczenie/t2-3-posuw-na-obrot">T2.3 Posuw na obrót i Rt</Link></li>
          </ul>
        </section>
        <section className="calc-card calc-src ls-src" aria-labelledby="calc-zrodla">
          <details className="ls-src-more">
            <summary><h2 id="calc-zrodla">Źródła <span className="ls-src-n">7</span></h2><span className="ls-src-names">Kuryjański · Storch · Sandvik Coromant · ISCAR · Tungaloy</span></summary>
          <ul>
            <li>Prędkość skrawania i posuw na ostrze (z nich wzory na n i Vf) — R. Kuryjański, <i>Obróbka skrawaniem i obrabiarki</i>, Warszawa 2011, rozdz. 3, s. 53–54 (wzory 3.1 i 3.4).</li>
            <li>Dobór parametrów jako kompromis dokładności, wydajności i kosztu — B. Storch, <i>Podstawy obróbki skrawaniem</i>, Koszalin (rok wydania nieustalony), rozdz. 4.1, s. 168.</li>
            <li>Wydajność Q i moc netto przy frezowaniu i toczeniu — Sandvik Coromant, <i>Milling formulas and definitions</i> oraz <i>Turning formulas and definitions</i> (sandvik.coromant.com, dostęp 2026-11-14). Wiercenie liczone tym samym modelem P = Q · kc, gdzie Q to pole przekroju otworu razy posuw minutowy.</li>
            <li>kc1 i mc materiałów — ISCAR, <i>Material groups according to DIN / ISO 513 and VDI 3323</i> (tabela grup 1–41); kc = kc1 · hm^(−mc) — Sandvik Coromant, <i>Metalcutting Technical Guide</i>, część D, s. D 23. Średnia grubość wióra przy frezowaniu — Tungaloy, <i>Slot Mills as a Machining Option</i>, rozdz. 6; przy toczeniu i wierceniu — Sandvik Coromant.</li>
            <li>Moment na wrzecionie M = P · 30 · 10³ / (π · n) — Sandvik Coromant, <i>Formulas and definitions for milling</i>; ta sama zależność mocy i obrotów (P = M · ω) przy toczeniu i wierceniu.</li>
            <li>Vc grup ISO P–H — ISCAR: frezowanie według karty 4557 (zalecane początkowe parametry skrawania) i tabeli frezów pełnowęglikowych (katalog frezowania 2021, s. 86, grupa N), toczenie według stron gatunków IC8250, IC6025, IC5010, IC20 i IC806, wiercenie według tabeli wierteł pełnowęglikowych IC908 ⌀3–20 mm (katalog gwintowania 2023, s. 431). Na start środek zakresu (zalecenie ISCAR dla wierteł IC908, przyjęte też dla frezowania i toczenia). Opis i karty materiałów: <Link href="/technologia/materialy/materialy-obrabiane">Materiały obrabiane</Link>. Źródło do uzupełnienia: wiercenie mosiądzu, miedzi i Inconelu.</li>
            <li>Rt i otwór pod gwint — źródło do uzupełnienia.</li>
          </ul>
          </details>
        </section>
      </div>
    </div>
  );
}
