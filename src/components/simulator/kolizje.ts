/*
  Kontrola kolizji na bieżącym materiale (paczka 3 symulatora, decyzje Łukasza z 2026-12-29). Program przechodzi raz po uproszczonym
  półfabrykacie, z którego materiał znika tak jak w podglądzie, więc G00 w gotowej kieszeni jest dozwolony, a w pełnym materiale nie.
    błąd: szybki ruch w materiale, uderzenie w szczęki, korpus uchwytu albo kieł konika (odtwarzanie staje),
    uwaga: oprawka albo trzonek w materiale (staje, ale wymiary oprawki są przykładowe), praca głębiej niż długość ostrza (nie staje).
  Liczenie jest generatorem: symulator wykonuje je porcjami między klatkami. Bez Reacta i three.js.
*/
import { pointAt, stateOf, slowoT, type Program, type Segment, type Vec3 } from "@/lib/parser";
import { angleAt, carveCyl, carveCylStep, cylCollisions, cylInit, cylMeta, isCyl, toolProfile } from "./cylinder";
import { carve, millMeta } from "./heightmap";
import { latheOutline } from "./latheInsert";
import { carveLathe, initLatheProfile, latheCollisions, type ZOsprzetem } from "./latheStock";
import type { PartSeg } from "./multiaxis";
import { millStockFromComments, stockBoxes, type PieceBox } from "./pieces";
import { cuttingRadius, toolOf, type Setup, type Tool } from "./setup";
import { unionBox, voxCarve, voxInit, voxMeta } from "./voxel";
import { fWytaczaka, oprawkaNarzedzia, WYTACZAK } from "./wysieg";

export type RodzajKolizji = "material" | "oprzyrzad" | "oprawka" | "ostrze";
export interface Kolizja {
  line: number; level: "error" | "warn"; msg: string; rodzaj: RodzajKolizji;
  /** droga od początku programu [mm]: pierwszy styk i koniec styku na tym odcinku */
  od: number; do: number;
  /** odtwarzanie staje w miejscu `od` */
  stop: boolean;
  /** położenie wierzchołka narzędzia na początku i na końcu styku, promień śladu */
  a: Vec3; b: Vec3; r: number;
  tool: number | null;
}
export interface DoKontroli { program: Program; /** odcinki podglądu (z korekcją promienia, przy 5 osiach w układzie detalu) */ segments: Segment[]; lengths: number[]; setup: Setup; mode: "mill" | "lathe" }

/** Najmniejsza głębokość wejścia uznawana za kolizję [mm]: poniżej są zaokrąglenia siatki. */
const TOL = 0.12, LIMIT = 200;
const f = (n: number) => { const v = Math.round(n * 100) / 100; return Object.is(v, -0) ? "0" : String(v).replace(".", ","); };
const skrawa = (sg: Segment) => sg.kind !== "rapid" && sg.kind !== "dwell";

/** Ułamki długości odcinka, w których `ok` jest spełnione: `n` próbek, a początek styku dokładnie, przez połowienie. */
function styk(sg: Segment, n: number, ok: (p: Vec3) => boolean): number[] {
  const t: number[] = []; for (let k = 0; k <= n; k++) if (ok(pointAt(sg, k / n))) t.push(k / n);
  if (t.length && t[0] > 0) { let a = t[0] - 1 / n, b = t[0]; for (let k = 0; k < 6; k++) { const c = (a + b) / 2; if (ok(pointAt(sg, c))) b = c; else a = c; } t[0] = b; }
  return t;
}

/** Zbiera zdarzenia z kolejnych próbek odcinka: jeden wpis na odcinek i rodzaj. */
class Zbior {
  out: Kolizja[] = [];
  constructor(private d: DoKontroli) {}
  /** `t` — ułamki długości odcinka, w których był styk (rosnąco). */
  dodaj(seg: number, start: number, t: number[], rodzaj: RodzajKolizji, level: "error" | "warn", r: number, msg: (p: Vec3) => string) {
    if (!t.length || this.out.length >= LIMIT) return;
    const { segments, lengths, program } = this.d, sg = segments[seg], len = lengths[seg], a = pointAt(sg, t[0]), b = pointAt(sg, t[t.length - 1]);
    this.out.push({ line: sg.line, level, msg: msg(a), rodzaj, od: start + len * t[0], do: start + len * t[t.length - 1], stop: rodzaj !== "ostrze", a, b, r, tool: stateOf(program, sg)?.tool ?? null });
  }
  gotowe(): Kolizja[] {
    // ten sam styk ciągnący się przez kilka bloków zatrzymuje odtwarzanie raz, a odsunięcie narzędzia już nie
    const k = this.out.sort((x, y) => x.od - y.od || (x.level === "error" ? -1 : 1)); let koniec = -1;
    for (const x of k) { if (!x.stop) continue; if (x.od <= koniec + 0.05) x.stop = false; koniec = Math.max(koniec, x.do); }
    return k;
  }
}

/** Kontrola całego programu. Generator oddaje sterowanie po każdym odcinku; wynik jest wartością końcową. */
export function* kolizje(d: DoKontroli): Generator<void, Kolizja[]> {
  const z = new Zbior(d);
  if (!d.segments.some(skrawa)) return [];
  if (d.mode === "lathe") yield* tokarka(d, z);
  else if (isCyl(d.setup, "mill")) yield* walecA(d, z);
  else if (d.segments.some((s) => !!(s as PartSeg).tax)) yield* piecOsi(d, z);
  else yield* frezarka(d, z);
  return z.gotowe();
}
/** Całość naraz: testy i audyt programów. */
export function kolizjeOdRazu(d: DoKontroli): Kolizja[] { const g = kolizje(d); for (;;) { const r = g.next(); if (r.done) return r.value; } }

/** Bloki, w których X, Y i Z to nie ruch, tylko dane: postój, przesunięcia, obrót układu, płaszczyzna pochylona. */
const NIE_RUCH = new Set([4, 10, 50, 51, 52, 65, 68, 68.2, 92]);
/**
 * Położenie narzędzia przed programem zna tylko maszyna, symulator zaczyna w zerze. Szybki ruch sprawdzamy dopiero wtedy, gdy program
 * ustawił już wszystkie osie wcześniejszymi blokami.
 */
function znaneOsie(program: Program, osie: ("x" | "y" | "z")[]) {
  const brak = new Set(osie), litery = { x: ["X", "U"], y: ["Y", "V"], z: ["Z", "W"] }; let linia = 0;
  /** Zwraca, czy położenie było znane przed tym odcinkiem. Blok z samą współrzędną równą zeru też ustawia oś, choć nie daje ruchu. */
  return (sg: Segment): boolean => {
    for (; brak.size && linia < Math.min(sg.line, program.lines.length); linia++) {
      const w = program.lines[linia].words; if (w.some((x) => x.letter === "G" && NIE_RUCH.has(x.value))) continue;
      for (const o of [...brak]) if (w.some((x) => litery[o].includes(x.letter))) brak.delete(o);
    }
    const znane = !brak.size; if (skrawa(sg)) brak.clear();
    return znane;
  };
}

const jeden = (program: Program, sg: Segment): Program => ({ ...program, segments: [sg] });
/** Po kolizji materiał na drodze narzędzia uznajemy za zebrany, żeby jeden błąd nie zgłaszał się w kolejnych blokach. */
const jakSkrawanie = (sg: Segment): Segment => (sg.kind === "rapid" ? { ...sg, kind: "linear" } : sg);
const naT = (program: Program, sg: Segment, mode: "mill" | "lathe") => slowoT(stateOf(program, sg)?.tool ?? null, mode);

/* ───────────── frezarka 3 osie: mapa wysokości ───────────── */

function* frezarka(d: DoKontroli, z: Zbior): Generator<void, void> {
  const { program, segments, lengths, setup } = d, cut = segments.filter(skrawa), boxes = stockBoxes(program, cut, setup);
  if (!boxes.length) return;
  // półfabrykat zgadywany z toru jest szerszy od detalu, więc przy brzegu nie rozstrzygamy
  const zgadywany = setup.stock.auto && !millStockFromComments(program), rMax = Math.max(3, ...Object.values(setup.tools).map(cuttingRadius)), brzeg = zgadywany ? 2 * rMax : 0;
  const siatka = segments.length > 3000 ? 110 : 180, mapy = boxes.map((b) => { const m = millMeta(b, boxes.length, siatka, true); return { m, h: new Float32Array((m.nx + 1) * (m.ny + 1)).fill(m.top) }; });
  const gora = Math.max(...boxes.map((b) => b.top)), znane = znaneOsie(program, ["x", "y", "z"]);
  /** Czy w kole o promieniu `r` wokół (x, y) jest materiał powyżej `dno(odległość)`; zwraca jego wysokość. */
  const materialNad = (x: number, y: number, r: number, dno: (q: number) => number, pas = 0): number | null => {
    let naj: number | null = null;
    for (const { m, h } of mapy) {
      const R = r - 0.75 * Math.max(m.cx, m.cy); if (R <= 0) continue;
      const i0 = Math.max(0, Math.ceil((Math.max(x - R, m.minX + pas) - m.minX) / m.cx)), i1 = Math.min(m.nx, Math.floor((Math.min(x + R, m.maxX - pas) - m.minX) / m.cx));
      const j0 = Math.max(0, Math.ceil((Math.max(y - R, m.minY + pas) - m.minY) / m.cy)), j1 = Math.min(m.ny, Math.floor((Math.min(y + R, m.maxY - pas) - m.minY) / m.cy));
      for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
        const q = Math.hypot(m.minX + i * m.cx - x, m.minY + j * m.cy - y); if (q > R) continue;
        const w = h[j * (m.nx + 1) + i]; if (w > m.bottom + 1e-3 && w > dno(q) + TOL && (naj === null || w > naj)) naj = w;
      }
    }
    return naj;
  };
  let acc = 0;
  for (let i = 0; i < segments.length; i++) {
    const sg = segments[i], len = lengths[i], start = acc; acc += len;
    if (sg.kind === "dwell") continue;
    const wiadomo = znane(sg); if (!(len > 0)) continue;
    const tl = toolOf(setup, stateOf(program, sg)?.tool ?? null, "mill"), r = cuttingRadius(tl), nizej = Math.min(sg.from.z, sg.to.z); let uderzyl = false;
    if (nizej < gora && (wiadomo || skrawa(sg))) {
      const prof = toolProfile(tl), op = oprawkaNarzedzia(tl), T = naT(program, sg, "mill");
      const n = Math.max(1, Math.min(400, Math.ceil(len / Math.max(0.5, Math.min(2, r / 3))))), proba = (ok: (p: Vec3) => boolean) => styk(sg, n, ok);
      if (sg.kind === "rapid") {
        const t = proba((p) => p.z < gora && materialNad(p.x, p.y, r, (q) => p.z + (prof ? prof(q) : 0), brzeg) !== null); uderzyl = t.length > 0;
        z.dodaj(i, start, t, "material", "error", r, (p) => `G00 wchodzi w materiał (X${f(p.x)} Y${f(p.y)} Z${f(p.z)}). Podnieś narzędzie nad detal albo przejedź na G01.`);
      } else if (!zgadywany && ["endmill", "ballnose", "bullnose", "drill", "reamer"].includes(tl.kind) && nizej + tl.len < gora - TOL) {
        let gl = 0; const t = proba((p) => { const g = materialNad(p.x, p.y, r, () => p.z + tl.len); if (g !== null) gl = Math.max(gl, g - p.z); return g !== null; });
        z.dodaj(i, start, t, "ostrze", "warn", r, () => `${T} pracuje na głębokości ${f(gl)} mm, a ostrze ma ${f(tl.len)} mm. Weź dłuższe narzędzie albo popraw długość ostrza w tabeli narzędzi.`);
      }
      if (op && !zgadywany && nizej + op.wys < gora - TOL) {
        const t = proba((p) => op.stopnie.some(([y, R]) => p.z + y < gora && materialNad(p.x, p.y, R, () => p.z + y) !== null));
        z.dodaj(i, start, t, "oprawka", "warn", r, (p) => `Oprawka ${T} uderza w detal na Z${f(p.z)}: narzędzie wystaje z niej tylko ${f(op.wys)} mm. Zwiększ wysięg albo weź dłuższe narzędzie. Wymiary oprawki są przykładowe.`);
      }
    }
    if (sg.kind !== "rapid" || uderzyl) for (const { m, h } of mapy) carve(h, m, jeden(program, jakSkrawanie(sg)), [len], setup, "mill", 0, len);
    yield;
  }
}

/* ───────────── tokarka: profil wałka ───────────── */

/** Zakres promieni zajęty przez wielokąt (z, x) w kolumnach co `krok`, względem punktu P. */
function pasma(poly: [number, number][], krok: number): { k0: number; lo: Float32Array; hi: Float32Array } | null {
  if (poly.length < 3) return null;
  const zs = poly.map((p) => p[0]), k0 = Math.ceil(Math.min(...zs) / krok - 1e-6), k1 = Math.floor(Math.max(...zs) / krok + 1e-6); if (k1 < k0) return null;
  const lo = new Float32Array(k1 - k0 + 1).fill(Infinity), hi = new Float32Array(k1 - k0 + 1).fill(-Infinity);
  for (let k = k0; k <= k1; k++) for (let i = 0; i < poly.length; i++) {
    const [z1, x1] = poly[i], [z2, x2] = poly[(i + 1) % poly.length], zk = k * krok; if (zk < Math.min(z1, z2) - 1e-9 || zk > Math.max(z1, z2) + 1e-9) continue;
    for (const x of z1 === z2 ? [x1, x2] : [x1 + ((zk - z1) / (z2 - z1)) * (x2 - x1)]) { lo[k - k0] = Math.min(lo[k - k0], x); hi[k - k0] = Math.max(hi[k - k0], x); }
  }
  return { k0, lo, hi };
}

const walecW = (x: number, r: number, z0: number, z1: number): [number, number][] => [[z0, x - r], [z1, x - r], [z1, x + r], [z0, x + r]];

/**
 * Kształt noża do kontroli: ostrze (przy szybkim ruchu) i trzonek noża pracującego w otworze (zawsze). Trzonka noża zewnętrznego nie
 * sprawdzamy: leży pod ostrzem, gdzie walec ucieka od niego, więc zarys w płaszczyźnie osi dawałby fałszywe alarmy.
 */
function ksztaltNoza(t: Tool): { ostrze: [number, number][]; trzonek: [number, number][][] } {
  const o = latheOutline(t);
  if (t.kind === "drill") { const r = t.d / 2, c = r / Math.tan(((t.angle || 118) * Math.PI) / 360); return { ostrze: [[0, 0], [c, r], [60, r], [60, 0]], trzonek: [] }; }
  // nóż do gwintów: sam zarys ostrza; przy wyjściu z bruzdy boki stykają się z gwintem
  if (t.kind === "threading") { const g = t.tip === 6 ? -1 : 1; return { ostrze: [[-0.2, g * 0.4], [0, 0], [0.2, g * 0.4]], trzonek: t.tip === 6 && o.holder ? [o.holder] : [] }; }
  return { ostrze: o.insert, trzonek: t.kind === "boring" ? [walecW(-fWytaczaka(WYTACZAK.D), WYTACZAK.D / 2, 0.6, WYTACZAK.L)] : [] };
}

function* tokarka(d: DoKontroli, z: Zbior): Generator<void, void> {
  const { program, segments, lengths, setup } = d, pr = initLatheProfile(program, segments, setup), znane = znaneOsie(program, ["x", "z"]); if (!pr) return;
  osprzet(d, z, latheCollisions(program, segments, setup), 2);
  const KROK = 0.2, n = pr.rout.length - 1, zMax = setup.stock.auto ? -0.2 : Infinity, rMax = setup.stock.auto ? pr.R0 - 0.5 : Infinity, /* średnica i czoło surówki zgadywane z toru: przy samej powierzchni nie rozstrzygamy */ pam = new Map<string, { o: ReturnType<typeof pasma>; t: ReturnType<typeof pasma>[] }>();
  /** Ile mm promienia zajmują jednocześnie narzędzie i materiał, gdy punkt P stoi w (z, x). */
  const wspolne = (q: ReturnType<typeof pasma>, p: Vec3): number => {
    let naj = 0; if (!q) return 0;
    for (let k = 0; k < q.lo.length; k++) {
      if (q.hi[k] < q.lo[k]) continue;
      const zk = p.z + (q.k0 + k) * KROK; if (zk > zMax) continue;
      const c = Math.round((zk - pr.z0) / pr.dz); if (c < 0 || c > n) continue;
      const a = pr.rin[c], b = Math.min(pr.rout[c], rMax); if (b - a < 0.02) continue;
      const lo = p.x + q.lo[k], hi = p.x + q.hi[k];
      naj = Math.max(naj, Math.min(hi, b) - Math.max(lo, a, 0), lo < 0 ? Math.min(-lo, b) - Math.max(-hi, a, 0) : 0); // narzędzie sięgające za oś trafia w przeciwną ściankę
    }
    return naj;
  };
  let acc = 0, poGwincie = false;
  for (let i = 0; i < segments.length; i++) {
    const sg = segments[i], len = lengths[i], start = acc; acc += len;
    if (sg.kind === "dwell") continue;
    const wiadomo = znane(sg); if (!(len > 0)) continue;
    const tl = toolOf(setup, stateOf(program, sg)?.tool ?? null, "lathe"), kl = JSON.stringify(tl);
    let k = pam.get(kl); if (!k) { const ks = ksztaltNoza(tl); pam.set(kl, (k = { o: pasma(ks.ostrze, KROK), t: ks.trzonek.map((x) => pasma(x, KROK)) })); }
    const N = Math.max(1, Math.min(600, Math.ceil(len / 0.4))), proba = (ok: (p: Vec3) => boolean) => styk(sg, N, ok);
    // wyjście noża z końca gwintu: profil wałka jest osiowy, a prawdziwa bruzda śrubowa, więc styku nie rozstrzygamy
    const t = sg.kind === "rapid" && wiadomo && !poGwincie ? proba((p) => wspolne(k.o, p) > TOL) : [];
    z.dodaj(i, start, t, "material", "error", 1.5, (p) => `G00 wchodzi w materiał (X${f(p.x * 2)} Z${f(p.z)}). Odsuń narzędzie od przedmiotu albo przejedź na G01.`);
    poGwincie = tl.kind === "threading" && skrawa(sg);
    if (sg.kind !== "rapid" || t.length) { const q = jakSkrawanie(sg); carveLathe(pr, jeden(program, q), [q], [len], 0, len, setup); }
    // trzonek po zebraniu warstwy: przedmiot się obraca, więc ostrze oczyszcza też stronę przeciwną do siebie
    if (wiadomo || skrawa(sg)) z.dodaj(i, start, proba((p) => k.t.some((q) => wspolne(q, p) > 0.3)), "oprawka", "warn", 3, (p) => `Trzonek noża ${naT(program, sg, "lathe")} nie mieści się w otworze (X${f(p.x * 2)} Z${f(p.z)}). Wymiary trzonka są przykładowe, sprawdź najmniejszą średnicę otworu dla swojego noża.`);
    yield;
  }
}

/* ───────────── 4. oś i 5 osi ───────────── */

/** Uderzenia w uchwyt i konik: liczą je latheStock.ts i cylinder.ts, tu dostają miejsce na drodze programu. */
function osprzet(d: DoKontroli, z: Zbior, lista: ZOsprzetem[], r: number) {
  if (!lista.length) return;
  const pocz: number[] = []; let acc = 0; for (const l of d.lengths) { pocz.push(acc); acc += l; }
  for (const k of lista) z.dodaj(k.seg, pocz[k.seg], [k.t, 1], "oprzyrzad", "error", r, () => k.msg);
}
/** Położenia próbne: szybki ruch poniżej wierzchu materiału sprawdzamy na kopii, jakby skrawał. */
const PROBKI = 24;

function* walecA(d: DoKontroli, z: Zbior): Generator<void, void> {
  const { program, segments, lengths, setup } = d, m = cylMeta(setup, 130), h = cylInit(m), pr = { ...program, segments };
  osprzet(d, z, cylCollisions(pr, setup), 4);
  const znane = znaneOsie(program, ["x", "y", "z"]); let acc = 0;
  for (let i = 0; i < segments.length; i++) {
    const sg = segments[i], len = lengths[i], start = acc; acc += len;
    if (sg.kind === "dwell") continue;
    const wiadomo = znane(sg); if (!(len > 0)) continue;
    const tl = toolOf(setup, stateOf(program, sg)?.tool ?? null, "mill"), rt = cuttingRadius(tl);
    if (sg.kind === "rapid") {
      if (wiadomo && Math.min(sg.from.z, sg.to.z) - m.axisZ < m.R) {
        const t: number[] = [], prof = toolProfile(tl), a0 = angleAt(pr, lengths, start + 1e-6), a1 = sg.a?.to ?? a0;
        for (let k = 0; k <= PROBKI; k++) {
          const p = pointAt(sg, k / PROBKI), kopia = h.slice(); if (!carveCylStep(kopia, m, p.x, p.y, p.z, a0 + ((a1 - a0) * k) / PROBKI, rt - 0.5, prof)) continue;
          let ile = 0; for (let q = 0; q < h.length; q++) if (h[q] - kopia[q] > 0.4) ile++;
          if (ile > 4) t.push(k / PROBKI);
        }
        z.dodaj(i, start, t, "material", "error", rt, (p) => `G00 wchodzi w materiał (X${f(p.x)} Y${f(p.y)} Z${f(p.z)}). Podnieś narzędzie nad wałek albo przejedź na G01.`);
        if (t.length) carveCyl(h, m, jeden(program, { ...jakSkrawanie(sg), a: sg.a ?? { from: a0, to: a0 } } as Segment), [len], setup, 0, len);
      }
    } else carveCyl(h, m, jeden(program, sg), [len], setup, 0, len);
    yield;
  }
}

function* piecOsi(d: DoKontroli, z: Zbior): Generator<void, void> {
  const { program, segments, lengths, setup } = d, box: PieceBox | null = unionBox(stockBoxes(program, segments.filter(skrawa), setup));
  if (!box || (setup.stock.auto && !millStockFromComments(program))) return;
  const m = voxMeta(box, 60_000), pole = voxInit(m, box), brudne = new Set<number>(), znane = znaneOsie(program, ["x", "y", "z"]); let acc = 0;
  for (let i = 0; i < segments.length; i++) {
    const sg = segments[i] as PartSeg, len = lengths[i], start = acc; acc += len;
    if (sg.kind === "dwell") continue;
    const wiadomo = znane(sg); if (!(len > 0)) continue;
    const rt = cuttingRadius(toolOf(setup, stateOf(program, sg)?.tool ?? null, "mill"));
    if (sg.kind === "rapid") {
      if (!wiadomo) continue;
      const pas = rt + 1, wBok = (q: "x" | "y" | "z", lo: number, hi: number) => Math.max(sg.from[q], sg.to[q]) > lo - pas && Math.min(sg.from[q], sg.to[q]) < hi + pas;
      if (wBok("x", box.x0, box.x1) && wBok("y", box.y0, box.y1) && wBok("z", box.bottom, box.top)) {
        const t: number[] = [], kopia = new Float32Array(pole.length);
        for (let k = 0; k <= PROBKI; k++) {
          const p = pointAt(sg, k / PROBKI), tax = sg.tax && { x: sg.tax.from.x + ((sg.tax.to.x - sg.tax.from.x) * k) / PROBKI, y: sg.tax.from.y + ((sg.tax.to.y - sg.tax.from.y) * k) / PROBKI, z: sg.tax.from.z + ((sg.tax.to.z - sg.tax.from.z) * k) / PROBKI };
          kopia.set(pole);
          voxCarve(kopia, m, [{ ...sg, kind: "linear", from: p, to: p, ...(tax ? { tax: { from: tax, to: tax } } : {}) } as PartSeg], [1], program, setup, 0, 1, brudne);
          // materiał, w który narzędzie weszło głębiej niż oczko siatki
          let ile = 0; for (let q = 0; q < pole.length; q++) if (pole[q] > 0 && kopia[q] < -m.h && ++ile > 3) break;
          if (ile > 3) t.push(k / PROBKI);
        }
        z.dodaj(i, start, t, "material", "error", rt, (p) => `G00 wchodzi w materiał (w układzie detalu X${f(p.x)} Y${f(p.y)} Z${f(p.z)}). Odsuń narzędzie od detalu przed obrotem stołu albo przejedź na G01.`);
        if (t.length) voxCarve(pole, m, [jakSkrawanie(sg) as PartSeg], [len], program, setup, 0, len, brudne);
      }
    } else voxCarve(pole, m, [sg], [len], program, setup, 0, len, brudne);
    yield;
  }
}
