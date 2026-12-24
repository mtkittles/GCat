"use client";
/* Karta kontroli cieczy (raport 01–09, 07.L06B, moduł 5): zbiorniki, wpisy, trend, CSV i wydruk. Logika: lib/karta-cieczy.ts, zapis: lib/karta-cieczy-store.ts. */
import { useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import Link from "next/link";
import PageHead from "@/components/ui/PageHead";
import { Przyciski, Suwak } from "@/components/technologia/interaktywne-obliczenia";
import { CFU, CO_ILE_DNI, dataOk, dniOd, doCsv, GRANICE, ocena, OLEJ_MAX, przyklad, stezenie, TEKST, wpisyZb, zCsv, type Cfu, type Stan, type Wpis, type Zbiornik } from "@/lib/karta-cieczy";
import { nowyId, useDzis, useKarta, zapiszKarte } from "@/lib/karta-cieczy-store";
import { pl as odmiana } from "@/lib/plural";
import { check } from "../../pola";
import { Trend } from "./Trend";

const WYKRES = 26; // pół roku pomiarów co tydzień
const st = (v: number | null) => (v === null ? "" : String(v).replace(".", ","));
const dataPl = (d: string) => `${d.slice(8)}.${d.slice(5, 7)}.${d.slice(0, 4)}`;
const zakresTxt = (a: number | null, b: number | null, j: string) => (a === null && b === null ? "bez zakresu" : a === null ? `do ${st(b)}${j}` : b === null ? `od ${st(a)}${j}` : `${st(a)}–${st(b)}${j}`);
/** Twarda spacja w liczbach: „1 000 000” nie łamie się w połowie. */
const cfuTxt = (k: Cfu) => CFU[k].n.replace(/(\d) (?=\d{3})/g, "$1\u00a0");
const NA_LISCIE = 8;
const nieOk = (s: Stan) => s === "nisko" || s === "wysoko";

type Pola = Record<string, string>;
type Liczba = [k: string, label: string, jedn: string, g: keyof typeof GRANICE];
/** Puste pole jest poprawne; wpis sprawdza ta sama reguła, co w kalkulatorach. */
const blad = (v: string, g: keyof typeof GRANICE) => (v.trim() === "" ? null : check(v, { min: GRANICE[g][0], max: GRANICE[g][1], minIncl: g !== "wsp" }));
const liczba = (v: string) => (v.trim() === "" ? null : Number(v.replace(",", ".")));

function Pole({ id, label, jedn, v, set, err, typ = "text", max }: { id: string; label: string; jedn?: string; v: string; set: (v: string) => void; err?: string | null; typ?: "text" | "date" | "liczba"; max?: number }) {
  return <label className={`calc-field${err ? " is-invalid" : ""}`}><span>{label}</span>
    <span className="calc-inp"><input id={id} type={typ === "date" ? "date" : "text"} inputMode={typ === "liczba" ? "decimal" : undefined} maxLength={max} autoComplete="off" value={v} aria-label={jedn ? `${label} [${jedn}]` : label} aria-invalid={!!err} aria-describedby={err ? `${id}-e` : undefined} onChange={(e) => set(e.target.value)} />{jedn && <i aria-hidden="true">{jedn}</i>}</span>
    {err && <small id={`${id}-e`} className="calc-err" role="alert">{err}</small>}</label>;
}
/** Przenosi do pierwszego pola z błędem, żeby na telefonie było widać, co poprawić. */
const doBledu = (f: HTMLFormElement) => requestAnimationFrame(() => f.querySelector<HTMLInputElement>('[aria-invalid="true"]')?.focus());

const Z_POLA: Liczba[] = [["V", "Pojemność", "l", "V"], ["wsp", "Współczynnik cieczy", "", "wsp"], ["cMin", "Stężenie od", "%", "c"], ["cMax", "Stężenie do", "%", "c"], ["phMin", "pH od", "", "ph"], ["phMax", "pH do", "", "ph"]];
function FormZbiornik({ z, zapisz, anuluj }: { z?: Zbiornik; zapisz: (z: Omit<Zbiornik, "id">) => void; anuluj?: () => void }) {
  const id = useId(), [p, setP] = useState<Pola>(() => ({ maszyna: z?.maszyna ?? "", produkt: z?.produkt ?? "", V: st(z?.V ?? null), wsp: st(z?.wsp ?? 1), cMin: st(z?.cMin ?? null), cMax: st(z?.cMax ?? null), phMin: st(z?.phMin ?? null), phMax: st(z?.phMax ?? null) })), [proba, setProba] = useState(false);
  const e: Record<string, string | null> = Object.fromEntries(Z_POLA.map(([k, , , g]) => [k, blad(p[k], g)]));
  if (!p.maszyna.trim()) e.maszyna = "Wpisz nazwę maszyny albo zbiornika.";
  if (!p.wsp.trim()) e.wsp = "Wpisz współczynnik. Jeśli odczyt to od razu procent, wpisz 1.";
  for (const [a, b] of [["cMin", "cMax"], ["phMin", "phMax"]]) if (!e[a] && !e[b] && p[a].trim() && p[b].trim() && liczba(p[a])! >= liczba(p[b])!) e[b] = "Wartość „do” musi być większa niż „od”.";
  const wyslij = (ev: FormEvent<HTMLFormElement>) => { ev.preventDefault(); if (Object.values(e).some(Boolean)) { setProba(true); doBledu(ev.currentTarget); return; } zapisz({ maszyna: p.maszyna.trim(), produkt: p.produkt.trim(), V: liczba(p.V), wsp: liczba(p.wsp)!, cMin: liczba(p.cMin), cMax: liczba(p.cMax), phMin: liczba(p.phMin), phMax: liczba(p.phMax) }); };
  const set = (k: string) => (v: string) => setP((s) => ({ ...s, [k]: v }));
  return <form className="kkc-form" onSubmit={wyslij} noValidate>
    <div className="calc-grid"><Pole id={`${id}m`} label="Maszyna albo zbiornik" v={p.maszyna} set={set("maszyna")} err={proba ? e.maszyna : null} max={TEKST.nazwa} /><Pole id={`${id}p`} label="Nazwa cieczy" v={p.produkt} set={set("produkt")} max={TEKST.nazwa} />
      {Z_POLA.map(([k, l, j]) => <Pole key={k} id={`${id}${k}`} label={l} jedn={j} typ="liczba" v={p[k]} set={set(k)} err={proba ? e[k] : null} />)}</div>
    <p className="calc-range">Współczynnik i zakresy podaje karta produktu Twojej cieczy. Zakres możesz zostawić pusty.</p>
    <div className="ia-akcje"><button type="submit" className="btn">Zapisz zbiornik</button>{anuluj && <button type="button" className="btn ghost" onClick={anuluj}>Anuluj</button>}</div>
  </form>;
}

const W_POLA: Liczba[] = [["poziom", "Poziom cieczy", "l", "poziom"], ["brix", "Odczyt refraktometru", "°Bx", "brix"], ["wsp", "Współczynnik cieczy", "", "wsp"], ["ph", "pH", "", "ph"], ["temp", "Temperatura cieczy", "°C", "temp"], ["olej", "Olej obcy", "%", "olej"]];
function FormWpis({ z, w, dzis, zapisz, anuluj }: { z: Zbiornik; w?: Wpis; dzis: string; zapisz: (w: Omit<Wpis, "id" | "zb">) => void; anuluj?: () => void }) {
  const puste = (): Pola => ({ data: w?.data ?? "", poziom: st(w?.poziom ?? null), brix: st(w?.brix ?? null), wsp: st(w?.wsp ?? z.wsp), ph: st(w?.ph ?? null), temp: st(w?.temp ?? null), olej: st(w?.olej ?? null), cfu: w?.cfu ?? "", uwagi: w?.uwagi ?? "", dzialania: w?.dzialania ?? "" });
  const id = useId(), [p, setP] = useState<Pola>(puste), [proba, setProba] = useState(false), set = (k: string) => (v: string) => setP((s) => ({ ...s, [k]: v }));
  const data = p.data || dzis, e: Record<string, string | null> = Object.fromEntries(W_POLA.map(([k, , , g]) => [k, blad(p[k], g)]));
  if (!p.wsp.trim()) e.wsp = "Wpisz współczynnik.";
  if (!dataOk(data)) e.data = "Wybierz datę."; else if (dzis && data > dzis) e.data = "Data pomiaru nie może być z przyszłości.";
  const cos = ["poziom", "brix", "ph", "temp", "olej", "cfu", "uwagi", "dzialania"].some((k) => p[k].trim()), c = !e.brix && !e.wsp && p.brix.trim() ? stezenie({ brix: liczba(p.brix), wsp: liczba(p.wsp)! }) : null;
  const wyslij = (ev: FormEvent<HTMLFormElement>) => { ev.preventDefault(); if (!cos || Object.values(e).some(Boolean)) { setProba(true); doBledu(ev.currentTarget); return; }
    zapisz({ data, poziom: liczba(p.poziom), brix: liczba(p.brix), wsp: liczba(p.wsp)!, ph: liczba(p.ph), temp: liczba(p.temp), olej: liczba(p.olej), cfu: (p.cfu || null) as Cfu | null, uwagi: p.uwagi.replace(/\s+/g, " ").trim(), dzialania: p.dzialania.replace(/\s+/g, " ").trim() }); if (!w) { setP(puste()); setProba(false); } };
  return <form className="kkc-form" onSubmit={wyslij} noValidate>
    <div className="calc-grid"><Pole id={`${id}d`} label="Data" typ="date" v={data} set={set("data")} err={proba ? e.data : null} />
      {W_POLA.map(([k, l, j]) => <Pole key={k} id={`${id}${k}`} label={l} jedn={j} typ="liczba" v={p[k]} set={set(k)} err={proba ? e[k] : null} />)}
      <label className="calc-field"><span>Test na bakterie, CFU/ml</span><select value={p.cfu} onChange={(x) => set("cfu")(x.target.value)}><option value="">bez testu</option>{(Object.keys(CFU) as Cfu[]).map((k) => <option key={k} value={k}>{CFU[k].n}</option>)}</select></label></div>
    {c !== null && <p className="kkc-c" aria-live="polite">Stężenie z odczytu: <b>{st(c)}%</b></p>}
    {(["uwagi", "dzialania"] as const).map((k) => <label key={k} className="kkc-txt"><span>{k === "uwagi" ? "Obserwacje: zapach, piana, osad, kolor" : "Działania: dolewka, filtr, czyszczenie"}</span><textarea rows={2} maxLength={TEKST.opis} value={p[k]} onChange={(x) => set(k)(x.target.value)} /></label>)}
    {proba && !cos && <p className="calc-err" role="alert">Wpisz co najmniej jeden wynik albo obserwację.</p>}
    <div className="ia-akcje"><button type="submit" className="btn">{w ? "Zapisz zmiany" : "Dodaj wpis"}</button>{anuluj && <button type="button" className="btn ghost" onClick={anuluj}>Anuluj</button>}</div>
  </form>;
}

/** Usuwanie w dwóch krokach, bez okna przeglądarki. */
function Usun({ napis, pytanie, usun }: { napis: string; pytanie: string; usun: () => void }) {
  const [on, setOn] = useState(false);
  return on ? <span className="kkc-usun" role="group" aria-label={pytanie}><span>{pytanie}</span><button type="button" className="kkc-btn is-zle" autoFocus onClick={usun}>Usuń</button><button type="button" className="kkc-btn" onClick={() => setOn(false)}>Zostaw</button></span>
    : <button type="button" className="kkc-btn" aria-label={napis} onClick={() => setOn(true)}>Usuń</button>;
}

const OPIS: Record<Stan, string> = { ok: "w zakresie", nisko: "poniżej zakresu", wysoko: "powyżej zakresu", bez: "" };
function Kom({ v, s, etykieta }: { v: string; s: Stan; etykieta: string }) {
  return <td data-l={etykieta} className={nieOk(s) ? "is-zle" : undefined}>{v || <span className="kkc-brak">–</span>}{v && nieOk(s) && <><span aria-hidden="true"> {s === "nisko" ? "▼" : "▲"}</span><span className="sr-only"> {OPIS[s]}</span></>}</td>;
}
function Tabela({ z, wpisy, akcje }: { z: Zbiornik; wpisy: Wpis[]; akcje?: (w: Wpis) => ReactNode }) {
  return <table className="kkc-tab"><caption className="sr-only">Wpisy: {z.maszyna}, {akcje ? "od najnowszego" : "od najstarszego"}</caption>
    <thead><tr>{["Data", "Poziom [l]", "Odczyt [°Bx]", "Wsp.", "Stężenie [%]", "pH", "Temp. [°C]", "Olej [%]", "Bakterie [CFU/ml]", "Obserwacje", "Działania"].map((h) => <th key={h} scope="col">{h}</th>)}{akcje && <th scope="col"><span className="sr-only">Zmiana wpisu</span></th>}</tr></thead>
    <tbody>{wpisy.map((w) => { const o = ocena(w, z); return <tr key={w.id}>
      <th scope="row">{dataPl(w.data)}</th><Kom etykieta="Poziom [l]" v={st(w.poziom)} s="bez" /><Kom etykieta="Odczyt [°Bx]" v={st(w.brix)} s="bez" /><Kom etykieta="Współczynnik" v={st(w.wsp)} s="bez" /><Kom etykieta="Stężenie [%]" v={st(stezenie(w))} s={o.c} /><Kom etykieta="pH" v={st(w.ph)} s={o.ph} /><Kom etykieta="Temperatura [°C]" v={st(w.temp)} s="bez" /><Kom etykieta="Olej obcy [%]" v={st(w.olej)} s={o.olej} /><Kom etykieta="Bakterie [CFU/ml]" v={w.cfu ? cfuTxt(w.cfu) : ""} s={o.cfu} /><Kom etykieta="Obserwacje" v={w.uwagi} s="bez" /><Kom etykieta="Działania" v={w.dzialania} s="bez" />
      {akcje && <td className="kkc-akc">{akcje(w)}</td>}</tr>; })}</tbody></table>;
}

function Ostatni({ z, w, dzis }: { z: Zbiornik; w: Wpis; dzis: string }) {
  const o = ocena(w, z), c = stezenie(w), dni = dzis ? dniOd(w.data, dzis) : 0, cel = z.cMin !== null && z.cMax !== null ? (z.cMin + z.cMax) / 2 : null;
  const dolej = w.poziom !== null && w.brix !== null && z.V !== null && cel !== null && z.V > w.poziom ? `/kalkulator/ciecz?V0=${w.poziom}&b0=${w.brix}&w0=${w.wsp}&V1=${z.V}&c1=${Math.round(cel * 100) / 100}` : null;
  const poz: [string, string, Stan, ReactNode][] = [
    ["Stężenie", c === null ? "" : `${st(c)}%`, o.c, nieOk(o.c) && <>Zakres {zakresTxt(z.cMin, z.cMax, "%")}. {dolej ? <Link href={dolej}>Policz dolewkę z tych danych</Link> : <>Do policzenia dolewki potrzebne są poziom, pojemność i zakres stężenia.</>}</>],
    ["pH", st(w.ph), o.ph, nieOk(o.ph) && <>Zakres {zakresTxt(z.phMin, z.phMax, "")}. Powtórz pomiar, sprawdź stężenie i olej obcy, a zmianę uzgodnij z dostawcą cieczy.</>],
    ["Olej obcy", w.olej === null ? "" : `${st(w.olej)}%`, o.olej, nieOk(o.olej) && <>HSE zaleca poniżej {OLEJ_MAX}%. Zbierz olej i znajdź wyciek.</>],
    ["Bakterie", w.cfu ? `${cfuTxt(w.cfu)} CFU/ml` : "", o.cfu, w.cfu && nieOk(o.cfu) && <>Według HSE {CFU[w.cfu].ocena}. {CFU[w.cfu].rada}</>],
  ];
  const mam = poz.filter(([, v]) => v);
  return <div className="kkc-ost">
    <p className="calc-range">{dataPl(w.data)}{dzis && `, ${dni === 0 ? "dzisiaj" : dni === 1 ? "wczoraj" : `${odmiana(dni, "dzień", "dni", "dni")} temu`}`}</p>
    {mam.length > 0 ? <ul>{mam.map(([n, v, s, rada]) => <li key={n} className={nieOk(s) ? "is-zle" : undefined}><span>{n}</span><b>{v}</b><em>{n === "Bakterie" && w.cfu ? CFU[w.cfu].ocena : n === "Olej obcy" ? (s === "ok" ? "poniżej progu" : "powyżej progu") : s === "bez" ? "bez zakresu" : OPIS[s]}</em>{rada && <p>{rada}</p>}</li>)}</ul> : <p>Ten wpis nie ma wyników pomiaru.</p>}
    {dzis && dni > CO_ILE_DNI && <p className="note note-tip">Od ostatniego wpisu minęło więcej niż {CO_ILE_DNI} dni. HSE zaleca mierzyć stężenie i pH co tydzień.</p>}
  </div>;
}

export default function KartaCieczy({ children }: { children?: ReactNode }) {
  const { karta, zapis } = useKarta(), dzis = useDzis(), [wsz, setWsz] = useState(false), [zbId, setZbId] = useState(""), [tryb, setTryb] = useState<"" | "nowy" | "zmiana">(""), [edyt, setEdyt] = useState(""), [wyb, setWyb] = useState<number | null>(null), [kom, setKom] = useState<{ t: string; zle?: boolean } | null>(null), plik = useRef<HTMLInputElement>(null), idS = useId();
  const z = karta.zbiorniki.find((x) => x.id === zbId) ?? karta.zbiorniki[0], wpisy = z ? wpisyZb(karta, z.id) : [], naWykres = wpisy.slice(-WYKRES), i = Math.min(wyb ?? naWykres.length - 1, naWykres.length - 1), w = wpisy.find((x) => x.id === edyt);
  const wybierz = (id: string) => { setZbId(id); setTryb(""); setEdyt(""); setWyb(null); };
  const zapiszZb = (d: Omit<Zbiornik, "id">) => { const id = tryb === "zmiana" && z ? z.id : nowyId(); zapiszKarte((k) => ({ ...k, zbiorniki: tryb === "zmiana" ? k.zbiorniki.map((x) => (x.id === id ? { id, ...d } : x)) : [...k.zbiorniki, { id, ...d }] })); wybierz(id); setKom({ t: "Zapisano zbiornik." }); };
  const zapiszW = (d: Omit<Wpis, "id" | "zb">) => { if (!z) return; const id = w?.id ?? nowyId(); zapiszKarte((k) => ({ ...k, wpisy: w ? k.wpisy.map((x) => (x.id === id ? { id, zb: z.id, ...d } : x)) : [...k.wpisy, { id, zb: z.id, ...d }] })); setEdyt(""); setWyb(null); setKom({ t: w ? "Zapisano zmiany we wpisie." : `Dodano wpis z ${dataPl(d.data)}.` }); };
  const pokazPrzyklad = () => { const p = przyklad(dzis, nowyId); zapiszKarte((k) => ({ zbiorniki: [...k.zbiorniki, ...p.zbiorniki], wpisy: [...k.wpisy, ...p.wpisy] })); wybierz(p.zbiorniki[0].id); };
  const pobierz = () => { const a = document.createElement("a"), u = URL.createObjectURL(new Blob([doCsv(karta)], { type: "text/csv;charset=utf-8" })); a.href = u; a.download = `karta-cieczy-${dzis}.csv`; a.click(); setTimeout(() => URL.revokeObjectURL(u), 1000); };
  const wczytaj = async (f: File | undefined) => { if (!f) return; if (f.size > 2e6) { setKom({ t: "Plik jest za duży. Karta przyjmuje pliki do 2 MB.", zle: true }); return; }
    const b = await f.arrayBuffer(); let t: string; try { t = new TextDecoder("utf-8", { fatal: true }).decode(b); } catch { t = new TextDecoder("windows-1250").decode(b); } // Excel zapisuje „CSV” w kodowaniu systemu
    const byly = new Set(karta.wpisy.map((x) => x.zb)); let r: ReturnType<typeof zCsv> | null = null; r = zCsv(t, karta, nowyId);
    if (!r.ok) { setKom({ t: r.powod, zle: true }); return; }
    const nowa = r.karta; if (r.dodane) { zapiszKarte(() => nowa); const zb = nowa.zbiorniki.find((x) => !byly.has(x.id) && nowa.wpisy.some((y) => y.zb === x.id)); if (zb) wybierz(zb.id); }
    setKom({ t: [`Dodano ${odmiana(r.dodane, "wpis", "wpisy", "wpisów")}.`, r.powtorzone ? `Pominięto powtórzone: ${r.powtorzone}.` : "", r.bledne.length ? `Nie wczytano wierszy z błędem: ${r.bledne.slice(0, 10).join(", ")}${r.bledne.length > 10 ? "…" : ""}.` : ""].filter(Boolean).join(" "), zle: r.bledne.length > 0 }); };
  const drukuj = () => { const t = document.title; document.title = `Karta kontroli cieczy, ${z?.maszyna ?? ""}`; window.addEventListener("afterprint", () => { document.title = t; }, { once: true }); window.print(); };
  const polePliku = <input ref={plik} type="file" accept=".csv,text/csv" className="sr-only" tabIndex={-1} aria-label="Plik CSV z kartą" onChange={(e) => { void wczytaj(e.target.files?.[0]); e.target.value = ""; }} />;
  return (
    <div className="calc-page kal kkc">
      <PageHead title="Karta kontroli cieczy" lead="Zapisuj pomiary emulsji co tydzień. Zobacz, kiedy stężenie albo pH wychodzi poza zakres z karty produktu." crumbs={[{ href: "/", label: "Pulpit" }, { href: "/kalkulator", label: "Kalkulatory" }, { href: "/kalkulator/ciecz", label: "Ciecz obróbkowa" }, { label: "Karta kontroli" }]} />
      {!zapis && <p className="note note-warn" role="alert">Przeglądarka nie zapisała danych. Znikną po zamknięciu strony, więc pobierz plik CSV.</p>}
      <p className="kkc-kom" role="status">{kom && <span className={kom.zle ? "is-zle" : undefined}>{kom.t}</span>}</p>
      {!z && tryb === "" ? (
        <section className="calc-card kkc-pusta"><h2 className="calc-h">Zacznij od zbiornika</h2><p>Karta należy do jednej maszyny i jednej cieczy. Dane zostają w tej przeglądarce i nigdzie ich nie wysyłamy.</p>
          <div className="ia-akcje"><button type="button" className="btn" onClick={() => setTryb("nowy")}>Dodaj zbiornik</button><button type="button" className="btn ghost" disabled={!dzis} onClick={pokazPrzyklad}>Zobacz przykład</button><button type="button" className="btn ghost" onClick={() => plik.current?.click()}>Wczytaj CSV</button></div></section>
      ) : tryb !== "" ? (
        <section className="calc-card"><h2 className="calc-h">{tryb === "nowy" ? "Nowy zbiornik" : "Dane zbiornika"}</h2><FormZbiornik key={tryb + (z?.id ?? "")} z={tryb === "zmiana" ? z : undefined} zapisz={zapiszZb} anuluj={() => setTryb("")} /></section>
      ) : z && <>
        <section className="calc-card kkc-zb"><h2 className="calc-h">Zbiornik</h2>
          {karta.zbiorniki.length > 1 && <Przyciski radio label="Wybierz zbiornik" v={z.id} set={wybierz} items={karta.zbiorniki.map((x) => [x.id, x.maszyna])} />}
          <dl><div><dt>Maszyna</dt><dd>{z.maszyna}</dd></div><div><dt>Ciecz</dt><dd>{z.produkt || "–"}</dd></div><div><dt>Pojemność</dt><dd>{z.V === null ? "–" : `${st(z.V)} l`}</dd></div><div><dt>Stężenie</dt><dd>{zakresTxt(z.cMin, z.cMax, "%")}</dd></div><div><dt>pH</dt><dd>{zakresTxt(z.phMin, z.phMax, "")}</dd></div></dl>
          <div className="ia-akcje"><button type="button" className="kkc-btn" onClick={() => setTryb("zmiana")}>Zmień dane</button><button type="button" className="kkc-btn" onClick={() => setTryb("nowy")}>Dodaj zbiornik</button><Usun key={z.id} napis={`Usuń zbiornik ${z.maszyna}`} pytanie={`Usunąć zbiornik i ${odmiana(wpisy.length, "wpis", "wpisy", "wpisów")}?`} usun={() => { zapiszKarte((k) => ({ zbiorniki: k.zbiorniki.filter((x) => x.id !== z.id), wpisy: k.wpisy.filter((x) => x.zb !== z.id) })); wybierz(""); setKom({ t: "Usunięto zbiornik." }); }} /></div></section>
        <div className="kal-uklad">
          <section className="calc-card kal-in" id="wpis"><h2 className="calc-h">{w ? `Zmiana wpisu z ${dataPl(w.data)}` : "Nowy wpis"}</h2><FormWpis key={z.id + (w?.id ?? "")} z={z} w={w} dzis={dzis} zapisz={zapiszW} anuluj={w ? () => setEdyt("") : undefined} /></section>
          <section className="calc-card kal-out"><h2 className="calc-h">Ostatni wpis</h2>{wpisy.length ? <Ostatni z={z} w={wpisy[wpisy.length - 1]} dzis={dzis} /> : <p>Dodaj pierwszy wpis. Po dwóch zobaczysz przebieg w czasie.</p>}</section>
          <div className="kal-fig">{naWykres.length > 0 ? <Trend id="kkc" z={z} wpisy={naWykres} wyb={i} notes={naWykres.length > 1 && <div className="wzor-suwaki fig-ws"><div className="ws-rows"><Suwak id={`${idS}s`} sym="wpis" min={0} max={naWykres.length - 1} step={1} v={i} set={setWyb} txt={dataPl(naWykres[i].data)} /></div>
            <p className="t83-dna" aria-live="polite">{[naWykres[i].uwagi && `Obserwacje: ${naWykres[i].uwagi}.`, naWykres[i].dzialania && `Działania: ${naWykres[i].dzialania}.`].filter(Boolean).join(" ") || "Bez obserwacji i działań."}</p></div>} /> : <p className="note note-tip">Wykres pojawi się po pierwszym wpisie.</p>}</div>
        </div>
        {wpisy.length > 0 && <section className="calc-card"><h2 className="calc-h">Wpisy</h2><div className="kkc-prz" tabIndex={0} role="region" aria-label="Tabela wpisów"><Tabela z={z} wpisy={[...wpisy].reverse().slice(0, wsz ? undefined : NA_LISCIE)} akcje={(x) => <><button type="button" className="kkc-btn" aria-label={`Zmień wpis z ${dataPl(x.data)}`} onClick={() => { setEdyt(x.id); document.getElementById("wpis")?.scrollIntoView({ block: "start" }); }}>Zmień</button><Usun napis={`Usuń wpis z ${dataPl(x.data)}`} pytanie="Usunąć wpis?" usun={() => { zapiszKarte((k) => ({ ...k, wpisy: k.wpisy.filter((y) => y.id !== x.id) })); if (edyt === x.id) setEdyt(""); setWyb(null); setKom({ t: `Usunięto wpis z ${dataPl(x.data)}.` }); }} /></>} /></div>{wpisy.length > NA_LISCIE && <button type="button" className="kkc-btn kkc-wsz" aria-expanded={wsz} onClick={() => setWsz(!wsz)}>{wsz ? "Pokaż ostatnie" : `Pokaż wszystkie (${wpisy.length})`}</button>}</section>}
        <section className="calc-card"><h2 className="calc-h">Plik i wydruk</h2>
          <div className="ia-akcje"><button type="button" className="btn ghost" disabled={!karta.wpisy.length} onClick={pobierz}>Pobierz CSV</button><button type="button" className="btn ghost" onClick={() => plik.current?.click()}>Wczytaj CSV</button><button type="button" className="btn ghost" disabled={!wpisy.length} onClick={drukuj}>Drukuj albo zapisz PDF</button></div>
          <ul className="kal-lista"><li>CSV zawiera wszystkie zbiorniki. Otworzysz go w arkuszu i wczytasz z powrotem.</li><li>Wydruk obejmuje wybrany zbiornik. PDF zapiszesz w oknie drukowania.</li><li>Dane są tylko w tej przeglądarce. Wyczyszczenie danych witryny je usuwa, a niektóre przeglądarki robią to same po dłuższej przerwie. Rób kopię CSV.</li></ul></section>
        {wpisy.length > 0 && <div className="kkc-druk" data-theme="light"><h1>Karta kontroli cieczy obróbkowej</h1>
          <p><b>Maszyna:</b> {z.maszyna} · <b>Ciecz:</b> {z.produkt || "–"} · <b>Pojemność:</b> {z.V === null ? "–" : `${st(z.V)} l`} · <b>Stężenie:</b> {zakresTxt(z.cMin, z.cMax, "%")} · <b>pH:</b> {zakresTxt(z.phMin, z.phMax, "")}</p>
          <Trend id="kkcd" z={z} wpisy={naWykres} wyb={-1} /><Tabela z={z} wpisy={wpisy} /><p>▼ poniżej zakresu, ▲ powyżej zakresu albo progu HSE (olej obcy od {OLEJ_MAX}%, bakterie od 10 000 CFU/ml). Wydruk z {dzis && dataPl(dzis)}.</p><p className="kkc-podpis">Sprawdził: ........................................</p></div>}
      </>}
      {polePliku}
      <div className="kal-uklad">
        <section className="calc-card kal-sz"><h2 className="calc-h">Granice karty</h2>
          <ul className="kal-lista"><li>Karta porównuje wyniki z zakresami, które wpiszesz. Nie ocenia, czy ciecz nadaje się do pracy.</li><li>Progi oleju obcego i bakterii pochodzą z zaleceń brytyjskiego urzędu HSE. Pierwszeństwo ma procedura Twojego zakładu.</li><li>HSE zaleca przechowywać zapisy co najmniej pięć lat. Karta w przeglądarce nie zastępuje dokumentacji zakładu.</li></ul>
          <p className="calc-range">Jak pobrać próbkę i co oznaczają objawy: lekcja <Link href="/technologia/proces/kontrola-cieczy">Przygotowanie i kontrola cieczy</Link>.</p></section>
        {children}
      </div>
    </div>
  );
}
