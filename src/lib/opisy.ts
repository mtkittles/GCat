import { cloneElement, createElement, Fragment, isValidElement, type FunctionComponent, type ReactElement, type ReactNode } from "react";
import dane from "../../content/.generated/opisy.json";
import { zlamane } from "@/lib/jsx/akapit";
import { klucz, rowny, zLiczbami, type Wpis } from "@/lib/opisy-zapis";

/*
  Opisy rysunków do edycji (audyt 2026-12-25, paczka 3): `content/opisy/<id rysunku>.yaml` podmienia teksty grafiki
  bez zmiany kodu. Tekst w kodzie zostaje jako domyślny, plik powstaje dopiero po zmianie w edytorze (/edytor/rysunki).

  Jednostką jest blok: element HTML albo SVG, w którym stoi zwykły tekst (napis, tytuł, podpis, wpis legendy, nazwa suwaka).
  Zapis bloku: `**pogrubienie**`, `` `kod` `` i `{1}`, `{2}` w miejscu części, których się nie edytuje (symbol, odnośnik, wzór).
  Liczby wynikają z kształtu, więc dopasowanie je pomija („posuw 0,2 mm” i „posuw 0,3 mm” to ten sam opis),
  a podmieniony tekst dostaje liczby z rysunku. Dzięki temu opis działa też w grafikach z suwakami.

  Działa tak samo na serwerze i w przeglądarce, bez hooków i kontekstu. Gdy rysunek nie ma pliku, nic się nie dzieje.
*/

type Mapa = Map<string, string>;
const mapa = (w: Wpis[]): Mapa => new Map(w.map((x) => [klucz(x.bylo), x.jest]));
const PLIKI = new Map(Object.entries(dane as Record<string, Wpis[]>).map(([id, w]) => [id, mapa(w)]));

/* ── wersja robocza z edytora: tylko w przeglądarce, dla jednego rysunku naraz ── */
interface Kontekst { mapa: Mapa; zbieraj: boolean }
let robocze: (Kontekst & { id: string }) | null = null;
/** Edytor podaje tu zmieniane opisy; `zbieraj` dopisuje blokom atrybuty `data-opis…`, z których edytor robi listę pól. */
export function ustawRobocze(id: string | null, wpisy: Wpis[] = [], zbieraj = true) { if (typeof window === "undefined") return; robocze = id ? { id, mapa: mapa(wpisy), zbieraj } : null; }
const kontekst = (id: string): Kontekst | undefined => (robocze?.id === id ? robocze : PLIKI.has(id) ? { mapa: PLIKI.get(id)!, zbieraj: false } : undefined);

/* ── zapis bloku jako tekst i z powrotem ── */
type El = ReactElement<Record<string, unknown> & { children?: ReactNode }>;
type Typ = FunctionComponent<Record<string, unknown>> & { $$typeof?: symbol; opis?: "kod" | "pomin" };
const KLIENT = Symbol.for("react.client.reference"), MEMO = Symbol.for("react.memo");
const el = (n: ReactNode): n is El => isValidElement(n);
const slowo = (n: ReactNode): n is string | number => typeof n === "string" || typeof n === "number";
/** dzieci bez tablic i fragmentów */
const plasko = (n: ReactNode): ReactNode[] => (Array.isArray(n) ? n.flatMap(plasko) : n === null || n === undefined || typeof n === "boolean" ? [] : el(n) && n.type === Fragment ? plasko(n.props.children) : [n]);
const czysty = (n: ReactNode): string | null => { const p = plasko(n); return p.length && p.every(slowo) ? p.join("") : null; };
const rodzaj = (e: El): "b" | "kod" | "x" => (czysty(e.props.children) === null ? "x" : e.type === "b" || e.type === "strong" ? "b" : e.type === "code" || (e.type as Typ).opis === "kod" ? "kod" : "x");

const LITERA = /\p{L}/u;
/** ikona, kolorowy znaczek legendy albo numer w kółku na brzegu bloku: zostaje na miejscu, poza zapisem */
const ozdoba = (n: ReactNode): boolean => el(n) && typeof n.type === "string" && plasko(n.props.children).every((x) => (slowo(x) ? !LITERA.test(String(x)) : n.type === "svg" || ozdoba(x)));
function brzegi(ch: ReactNode[]): [ReactNode[], ReactNode[], ReactNode[]] {
  let a = 0, b = ch.length;
  while (a < b && ozdoba(ch[a])) a++;
  while (b > a && ozdoba(ch[b - 1])) b--;
  return [ch.slice(0, a), ch.slice(a, b), ch.slice(b)];
}

function zapisz(ch: ReactNode[]) {
  const czesci: El[] = []; let tekst = "";
  for (const n of ch) {
    if (slowo(n)) tekst += n;
    else if (el(n)) { const r = rodzaj(n); if (r === "b") tekst += `**${czysty(n.props.children)}**`; else if (r === "kod") tekst += `\`${czysty(n.props.children)}\``; else { czesci.push(n); tekst += `{${czesci.length}}`; } }
  }
  return { tekst, czesci };
}
/** Tekst z pliku z powrotem na elementy: te same symbole i odnośniki, liczby z rysunku. */
function zloz(jest: string, bylo: string, ch: ReactNode[], czesci: ReactNode[]): ReactNode[] {
  const t = zLiczbami(jest, bylo);
  const kody = ch.filter((n): n is El => el(n) && rodzaj(n) === "kod"), grube = ch.find((n): n is El => el(n) && rodzaj(n) === "b");
  const out: ReactNode[] = []; let od = 0;
  for (const m of t.matchAll(/\*\*([^*]+)\*\*|`([^`]+)`|\{(\d+)\}/g)) {
    if (m.index > od) out.push(t.slice(od, m.index));
    if (m[1] !== undefined) out.push(createElement(grube?.type ?? "b", { ...grube?.props, key: `b${m.index}` }, m[1]));
    else if (m[2] !== undefined) { const w = kody.find((k) => czysty(k.props.children) === m[2]) ?? kody[0]; out.push(createElement(w?.type ?? "code", { ...w?.props, key: `k${m.index}` }, m[2])); }
    else out.push(czesci[+m[3] - 1]);
    od = m.index + m[0].length;
  }
  if (od < t.length) out.push(t.slice(od));
  return out;
}

const nazwaCzesci = (e: El): string => czysty(e.props.children) ?? (typeof e.props.s === "string" ? e.props.s : typeof e.props.k === "string" ? e.props.k : "symbol");

/* ── przejście przez drzewo elementów ── */
const OWINIETE = new Map<string, WeakMap<Typ, Typ>>();
/** Komponent, którego wynik też przechodzi podmianę. Jeden na typ i rysunek, żeby React zachował stan suwaków. */
function owin(typ: Typ, id: string): Typ {
  let m = OWINIETE.get(id); if (!m) OWINIETE.set(id, (m = new WeakMap()));
  let w = m.get(typ);
  if (!w) { const Opisany: Typ = (p) => przejdz(typ(p) as ReactNode, id); Opisany.displayName = typ.displayName ?? typ.name; m.set(typ, (w = Opisany)); }
  return w;
}

/** `wBloku`: pogrubienie i kod należą do zapisu bloku, w którym stoją, więc nie są osobnym opisem */
function przejdz(n: ReactNode, id: string, wBloku = false): ReactNode {
  if (Array.isArray(n)) return n.map((x) => przejdz(x, id, wBloku));
  if (!el(n) || (wBloku && rodzaj(n) !== "x")) return n;
  const k = kontekst(id); if (!k) return n;
  const { type, props } = n, fragment = (type as unknown) === Fragment;
  if (typeof type === "function" || (typeof type === "object" && (type as Typ | null)?.$$typeof === MEMO)) {
    const typ = (typeof type === "function" ? type : (type as unknown as { type: Typ }).type) as Typ;
    if (typ.opis === "pomin") return n;
    if (typ.$$typeof === KLIENT) return cloneElement(n, naWprost(props, k)); // komponent przeglądarki widziany z serwera: znamy tylko jego pola
    if (typeof typ !== "function" || typ.prototype?.isReactComponent) return n;
    const { children, ...pola } = props;
    return createElement(owin(typ, id), n.key === null ? pola : { ...pola, key: n.key }, ...(children === undefined ? [] : Array.isArray(children) ? children : [children]));
  }
  if (!fragment && typeof type !== "string") return n;
  if (type === "style" || type === "script" || type === "defs" || props.dangerouslySetInnerHTML) return n;
  const atr: Record<string, unknown> = fragment ? {} : naWprost(props, k, ["aria-label"]);
  const ch = plasko(props.children), blok = !fragment && ch.some((x) => typeof x === "string" && LITERA.test(x));
  if (blok) {
    const [przed, srodek, po] = brzegi(ch), { tekst, czesci } = zapisz(srodek), jest = k.mapa.get(klucz(tekst));
    if (k.zbieraj) Object.assign(atr, { "data-opis": klucz(tekst), "data-opis-bylo": rowny(tekst), "data-opis-czesci": JSON.stringify(czesci.map(nazwaCzesci)) });
    // nowe dzieci nie przechodzą przez `jsx()`, więc łamanie wierszy dostają tutaj
    if (jest !== undefined) return cloneElement(n, atr, ...zlamane(type as "p", { children: [...przed, ...zloz(jest, tekst, srodek, czesci.map((x) => przejdz(x, id))), ...po] }).children);
  }
  if (props.children === undefined) return Object.keys(atr).length ? cloneElement(n, atr) : n;
  const dzieci = przejdz(props.children, id, blok || (fragment && wBloku));
  return Array.isArray(props.children) ? cloneElement(n, atr, ...(dzieci as ReactNode[])) : cloneElement(n, atr, dzieci);
}
/** Pola tekstowe podmieniane wprost: tytuł, kod i zastrzeżenie paska, etykieta dla czytnika ekranu. */
function naWprost(props: Record<string, unknown>, k: Kontekst, pola = ["title", "code", "znakOpis"]): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const p of pola) { const v = props[p]; if (typeof v !== "string") continue; const jest = k.mapa.get(klucz(v)); if (jest !== undefined) out[p] = zloz(jest, v, [], []).map((x) => (typeof x === "string" ? x : czysty((x as El).props.children) ?? "")).join(""); }
  return out;
}

/** Rysunek z opisami: `Fig` podaje swój wynik, a tu dostaje teksty z pliku (jeśli jest). */
export const opisane = (id: string, wynik: ReactElement): ReactElement => (kontekst(id) ? (przejdz(wynik, id) as ReactElement) : wynik);

/** Grafika bez `Fig` (modele 3D, ćwiczenia HTML): `export default zOpisami("bicie", Bicie3D)`. Id może zależeć od pól. */
export function zOpisami<P extends object>(id: string | ((p: P) => string), C: (p: P) => ReactElement): (p: P) => ReactElement {
  const Opisana = (p: P) => {
    const i = typeof id === "string" ? id : id(p), w = C(p) as El;
    return opisane(i, typeof w.type === "string" ? cloneElement(w, { "data-opisy": i }) : w);
  };
  return Opisana;
}
