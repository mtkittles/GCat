import type { Program, Vec3 } from "./types";
import { pointAt, segmentLength, stateOf } from "./index";

export interface StockBox { minX: number; maxX: number; minY: number; maxY: number; top: number; bottom: number }

export interface Issue { line: number; level: "error" | "warn"; msg: string; }

/** Sprawdzenia programowe wykraczające poza pojedynczy blok. Dialekt: fanuc | sinumerik. */
/** Komunikaty zgłaszane najwyżej raz na program — nie ma sensu powtarzać ich przy każdej linii. */
const ONCE = /wrzecion|G43|posuw F/i;

export function validate(program: Program, dialect: "fanuc" | "sinumerik" = "fanuc", stockIn?: StockBox | StockBox[], toolLen?: number, compRadius?: number | ((tool: number | null) => number | undefined)): Issue[] {
  const out: Issue[] = [];
  // Kilka detali (G54 i G55…): kolizję sprawdzamy z każdym półfabrykatem; głębokość — względem najwyższego.
  const stocks = stockIn === undefined ? [] : Array.isArray(stockIn) ? stockIn : [stockIn];
  const stock = stocks.length ? { ...stocks[0], top: Math.max(...stocks.map((s) => s.top)) } : undefined;
  const L = program.lines;
  let sawToolChange = false, sawG43 = false, sawM30 = false, sawSpindle = false, sawMotion = false;
  let firstCutLine: number | null = null;
  let pendingTilt: number | null = null;   // G68.2 bez G53.1 przed pierwszym ruchem

  L.forEach((l) => {
    for (const e of l.errors) out.push({ line: l.index, level: "error", msg: e });
    const gs = l.words.filter((w) => w.letter === "G").map((w) => w.value);
    const ms = l.words.filter((w) => w.letter === "M").map((w) => w.value);
    const has = (x: string) => l.words.some((w) => w.letter === x);

    // konflikty grup modalnych w jednym bloku
    const groups: number[][] = [[0, 1, 2, 3], [17, 18, 19], [90, 91], [20, 21], [40, 41, 42], [94, 95], [96, 97], [98, 99]];
    for (const g of groups) { const n = gs.filter((x) => g.includes(x)); if (n.length > 1) out.push({ line: l.index, level: "error", msg: `Dwie funkcje z tej samej grupy w bloku: G${n.join(" G")}.` }); }

    // dialekt
    if (dialect === "sinumerik") {
      if (gs.includes(20) || gs.includes(21)) out.push({ line: l.index, level: "warn", msg: "Sinumerik: jednostki to G70 (cale) / G71 (mm), nie G20/G21." });
      if (gs.includes(28)) out.push({ line: l.index, level: "warn", msg: "Sinumerik: G28 działa tylko w trybie ISO (G291). W języku natywnym najazd na punkt referencyjny to G74, na punkt stały — G75." });
      if (gs.includes(43)) out.push({ line: l.index, level: "warn", msg: "Sinumerik: długość narzędzia aktywuje T_ D_, nie G43." });
      if (has("R") && (gs.includes(2) || gs.includes(3))) out.push({ line: l.index, level: "warn", msg: "Sinumerik: promień łuku to CR=, nie R." });
      if (gs.includes(92) && l.state.plane === 17) out.push({ line: l.index, level: "warn", msg: "Sinumerik: nie ma G92 — przesunięcie programowalne to TRANS, limit obrotów LIMS=." });
      if (gs.includes(54.1)) out.push({ line: l.index, level: "warn", msg: "Sinumerik: zamiast G54.1 P_ dodatkowe układy to G505–G599." });
      if (gs.includes(10)) out.push({ line: l.index, level: "warn", msg: "Sinumerik: nie ma G10 — przesunięcia zapisuje się przez $P_UIFR[n], dane narzędzi przez $TC_DP…" });
      if (gs.includes(52)) out.push({ line: l.index, level: "warn", msg: "Sinumerik: zamiast G52 przesunięcie programowalne to TRANS / ATRANS." });
      if (gs.includes(68.2) || gs.includes(53.1)) out.push({ line: l.index, level: "warn", msg: "Sinumerik: płaszczyznę pochyloną ustawia CYCLE800 (z _DIR ≠ 0 obraca też stół), nie G68.2 / G53.1." });
      if (gs.includes(43.4)) out.push({ line: l.index, level: "warn", msg: "Sinumerik: sterowanie wierzchołkiem narzędzia (TCP) włącza TRAORI, wyłącza TRAFOOF — nie G43.4." });
    } else {
      if (gs.includes(70) || gs.includes(71)) if (l.state.plane === 17) out.push({ line: l.index, level: "warn", msg: "G70/G71 na frezarce Fanuc to nie jednostki (to cykle tokarskie). Jednostki: G20/G21." });
      const bare = l.raw.replace(/\([^)]*\)/g, "").replace(/;.*$/, "").toUpperCase();
      const kw = bare.match(/(^|[^A-Z])(ATRANS|TRANS|AROT|ROT|SUPA)(?![A-Z])/)?.[2];
      if (kw) out.push({ line: l.index, level: "warn", msg: `${kw} to składnia Sinumerika. Fanuc: ${kw === "SUPA" ? "G53" : kw.endsWith("ROT") ? "G68/G69" : "G52 (lokalnie) albo G92"}.` });
      if (gs.some((g) => g === 500 || (g >= 505 && g <= 599))) out.push({ line: l.index, level: "warn", msg: "G500/G505… to układy Sinumerika. Fanuc: G54–G59 i G54.1 P_." });
      if (/CYCLE800/.test(bare)) out.push({ line: l.index, level: "warn", msg: "CYCLE800 to cykl Sinumerika. Fanuc: płaszczyzna pochylona G68.2 X_ Y_ Z_ I_ J_ K_, potem G53.1 (obrót stołu)." });
      const tra = bare.match(/(^|[^A-Z])(TRAORI|TRAFOOF)(?![A-Z])/)?.[2];
      if (tra) out.push({ line: l.index, level: "warn", msg: `${tra} to składnia Sinumerika. Fanuc: ${tra === "TRAORI" ? "G43.4 H_ (TCP)" : "G49"}.` });
    }

    // G04 — postój
    if (gs.includes(4)) {
      const w = (x: string) => l.words.find((v) => v.letter === x);
      const others = l.words.filter((v) => !["G", "N", "P", "X", "U", "F", "S"].includes(v.letter) || (v.letter === "G" && v.value !== 4));
      if (others.length) out.push({ line: l.index, level: "warn", msg: "G04 zapisuj w osobnym bloku — bez ruchu i innych funkcji." });
      if (dialect === "sinumerik") {
        if (has("P") || has("X") || has("U")) out.push({ line: l.index, level: "warn", msg: "Sinumerik: postój to G4 F_ (sekundy) albo G4 S_ (obroty wrzeciona)." });
      } else {
        if (w("P")?.raw.includes(".")) out.push({ line: l.index, level: "error", msg: "Fanuc: w G04 adres P podaje się bez kropki, w milisekundach (P500 = 0,5 s)." });
        for (const a of ["X", "U"]) if (w(a) && !w(a)!.raw.includes(".")) out.push({ line: l.index, level: "warn", msg: `Fanuc: G04 ${a} bez kropki może zostać odczytane jako tysięczne sekundy. Pisz ${a}${w(a)!.value}.0.` });
        if (has("F") || has("S")) out.push({ line: l.index, level: "warn", msg: "Fanuc: czas postoju podaje X, U albo P. F i S w bloku G04 zmieniłyby posuw lub obroty." });
      }
      if (!has("P") && !has("X") && !has("U") && !has("F") && !has("S")) out.push({ line: l.index, level: "warn", msg: "G04 bez czasu postoju." });
    }

    if (ms.includes(6)) { sawToolChange = true; sawG43 = false; }
    if (gs.includes(43) || gs.includes(43.4)) sawG43 = true;
    // G68.2 ustawia tylko układ — bez G53.1 narzędzie zostaje pionowe, choć współrzędne są już pochylone
    if (gs.includes(68.2)) pendingTilt = l.index;
    if (gs.includes(53.1) || gs.includes(69)) pendingTilt = null;
    if (pendingTilt !== null && !gs.includes(68.2) && l.segments.some((sg) => sg.kind !== "dwell")) {
      out.push({ line: pendingTilt, level: "warn", msg: "Po G68.2 brak G53.1 — stół się nie obrócił, narzędzie stoi pionowo, a X Y Z są już w pochylonym układzie." });
      pendingTilt = null;
    }
    if (ms.includes(3) || ms.includes(4)) sawSpindle = true;
    if (ms.includes(5)) sawSpindle = false;
    if (ms.includes(30) || ms.includes(2)) sawM30 = true;
    if (gs.some((g) => g <= 3) || l.segments.some((sg) => sg.kind !== "dwell")) sawMotion = true;

    // Q jest wspólne: krok G73/G83 i odsunięcie G76 (FANUC B-64304EN-2/01, s. 44)
    const cy = l.state.cycle;
    if (cy && gs.includes(cy.code) && [73, 76, 83].includes(cy.code)) {
      if (cy.code === 76 && !cy.q) out.push({ line: l.index, level: "warn", msg: "G76 bez Q: ostrze nie odsunie się od ścianki przed wyjazdem." });
      else if (cy.q && cy.qZ && (cy.qZ === 76) !== (cy.code === 76)) out.push({ line: l.index, level: "warn", msg: `G${cy.code} bez Q przejmuje Q${+cy.q.toFixed(4)} z G${cy.qZ}: ${cy.code === 76 ? "to był krok, teraz będzie odsunięciem ostrza" : "to było odsunięcie ostrza, teraz będzie krokiem"}. Podaj Q w tym bloku.` });
    }

    let plungeFlagged = false;
    for (const sg of l.segments) {
      if (!plungeFlagged && sg.kind === "rapid" && l.state.plane === 17 && sg.to.z < sg.from.z && sg.to.z < 0 && !l.state.cycle) {
        out.push({ line: l.index, level: "warn", msg: `G00 w dół do Z${fmt(sg.to.z)} — poniżej zera detalu. Zagłębiaj na G01.` });
        plungeFlagged = true;
      }
      if (sg.kind !== "rapid") {
        if (firstCutLine === null) firstCutLine = l.index;
        // Linie podprogramu pod M30 mają stan z chwili wywołania — liczy się on, a nie kolejność w pliku.
        const spindleOn = sawM30 ? l.state.spindleOn !== "off" : sawSpindle;
        if (!spindleOn) out.push({ line: l.index, level: "warn", msg: "Ruch roboczy przy wyłączonym wrzecionie (brak M03/M04)." });
        if (dialect === "fanuc" && l.state.plane === 17 && sawToolChange && !sawG43) out.push({ line: l.index, level: "warn", msg: "Po wymianie narzędzia brak G43 H_ — długość narzędzia nieaktywna." });
        if (l.state.feed !== null && l.state.feedMode === 94 && l.state.plane === 18 && l.state.feed < 5) out.push({ line: l.index, level: "warn", msg: `Posuw F${l.state.feed} przy G94 (mm/min) wygląda na wartość mm/obr — sprawdź G95.` });
        if (l.state.feed !== null && l.state.feedMode === 95 && l.state.feed > 5) out.push({ line: l.index, level: "warn", msg: `Posuw F${l.state.feed} przy G95 (mm/obr) jest bardzo duży — to nie mm/min?` });
      }
    }
    if (ms.includes(99) && !L.some((x) => x.words.some((w) => w.letter === "O"))) { /* podprogram – ok */ }
  });

  if (L.some((l) => l.words.length) && !sawM30) out.push({ line: L.length - 1, level: "warn", msg: "Brak M30/M02 na końcu programu." });
  if (L.some((l) => l.words.length) && !sawMotion) out.push({ line: 0, level: "warn", msg: "Program nie zawiera żadnego ruchu (G00–G03)." });
  // Kierunek obiegu konturu kontra strona kompensacji.
  // Pole zorientowane zamkniętego toru mówi, w którą stronę obchodzimy kontur;
  // dla konturu zewnętrznego narzędzie musi zostać po jego zewnętrznej stronie.
  {
    const cut = program.segments.filter((sg) => sg.kind !== "rapid");
    const comped = cut.filter((sg) => {
      const c = stateOf(program, sg)?.comp;
      return c === 41 || c === 42;
    });
    // Pierwszy blok z aktywną kompensacją to dojazd — nie należy do konturu.
    const body = comped.length >= 4 ? comped.slice(1) : comped;
    if (body.length >= 3) {
      const pts: { x: number; y: number }[] = [];
      for (const sg of body) for (let t = 0; t <= 1; t += 0.5) { const q = pointAt(sg, t); pts.push({ x: q.x, y: q.y }); }
      let area2 = 0;
      for (let i = 0; i < pts.length; i++) {
        const j = (i + 1) % pts.length;
        area2 += pts[i].x * pts[j].y - pts[j].x * pts[i].y;
      }
      const closed = Math.hypot(pts[0].x - pts[pts.length - 1].x, pts[0].y - pts[pts.length - 1].y) < 1.5;
      const ccw = area2 > 0;
      const side = stateOf(program, comped[0])?.comp;
      if (closed && Math.abs(area2 / 2) > 25) {
        if (ccw && side === 41) {
          out.push({ line: body[0].line, level: "warn", msg: "Kontur obchodzony przeciwnie do wskazówek zegara przy G41 — narzędzie idzie po wewnętrznej stronie. Dla konturu zewnętrznego użyj G42 albo odwróć kolejność bloków." });
        } else if (!ccw && side === 42) {
          out.push({ line: body[0].line, level: "warn", msg: "Kontur obchodzony zgodnie z ruchem wskazówek zegara przy G42 — narzędzie idzie po wewnętrznej stronie. Dla konturu zewnętrznego użyj G41 albo odwróć kolejność bloków." });
        }
      }
    }
  }

  // kontrola poprawności kompensacji promienia
  {
    let prevComp: 40 | 41 | 42 = 40;
    let activatedAt: number | null = null;
    program.lines.forEach((l) => {
      const comp = l.state.comp;
      const gs = l.words.filter((w) => w.letter === "G").map((w) => w.value);

      // zmiana strony bez wyłączenia kompensacji
      if ((prevComp === 41 && comp === 42) || (prevComp === 42 && comp === 41)) {
        out.push({ line: l.index, level: "error", msg: "Zmiana strony kompensacji z G41 na G42 (lub odwrotnie) bez pośredniego G40. Tor przeskakuje na drugą stronę konturu — wyłącz kompensację, odjedź i włącz ją ponownie." });
      }

      // włączenie kompensacji
      if (prevComp === 40 && (comp === 41 || comp === 42)) {
        activatedAt = l.index;
        // Na tokarce (G18) włączenie korekcji ostrza ruchem G00 jest standardem.
        if (l.state.motion === 0 && l.state.plane !== 18) {
          out.push({ line: l.index, level: "warn", msg: "Kompensacja włączona w bloku szybkiego przejazdu. Blok dojazdowy powinien być ruchem G01 — na części sterowników G00 z G41/G42 kończy się alarmem." });
        }
        const move = l.segments.find((sg) => sg.kind !== "rapid") ?? l.segments[0];
        // promień narzędzia aktywnego w tym bloku (program z kilkoma frezami), albo jeden dla całego programu
        const rC = typeof compRadius === "function" ? compRadius(l.state.tool ?? null) : compRadius;
        if (move && rC) {
          const len = Math.hypot(move.to.x - move.from.x, move.to.y - move.from.y);
          if (len > 0 && len < rC * 1.05) {
            out.push({ line: l.index, level: "error", msg: `Blok dojazdowy ma ${fmt(len)} mm, a promień narzędzia to ${fmt(rC)} mm. Dojazd musi być dłuższy niż promień, inaczej sterownik zgłosi przecięcie toru.` });
          }
        }
        // Na tokarce (G18) oś Z leży w płaszczyźnie obróbki; kontur G72 zaczyna się ruchem tylko w Z.
        if (l.state.plane !== 18 && l.words.some((w) => w.letter === "Z") && !l.words.some((w) => w.letter === "X" || w.letter === "Y")) {
          out.push({ line: l.index, level: "warn", msg: "Kompensacji nie da się włączyć ruchem wyłącznie w osi Z — potrzebny jest ruch w płaszczyźnie obróbki." });
        }
      }

      // łuk w bloku włączającym
      if ((comp === 41 || comp === 42) && activatedAt === l.index && gs.some((g) => g === 2 || g === 3)) {
        out.push({ line: l.index, level: "error", msg: "Kompensacji nie wolno włączać w bloku z łukiem G02/G03 — użyj ruchu prostoliniowego." });
      }

      prevComp = comp;
    });
    if (prevComp !== 40 && program.lines.some((l) => l.words.length)) {
      out.push({ line: program.lines.length - 1, level: "warn", msg: "Program kończy się z aktywną kompensacją promienia. Dodaj G40 w bloku odjazdowym." });
    }
  }

  // kontrola kolizji z półfabrykatem
  if (stock) {
    for (const l of program.lines) {
      let flagged = false;
      for (const sg of l.segments) {
        if (flagged || sg.kind !== "rapid") continue;
        // Pionowe zjazdy i wycofania (także te generowane przez cykle) są normalne —
        // groźny jest dopiero szybki przejazd BOKIEM poniżej powierzchni materiału.
        const lateral = Math.hypot(sg.to.x - sg.from.x, sg.to.y - sg.from.y);
        if (lateral < 0.01) continue;
        const n = 12;
        for (let i = 0; i <= n; i++) {
          const p: Vec3 = pointAt(sg, i / n);
          const hit = stocks.find((s) => p.z < s.top - 0.01 && inside(p, s));
          if (hit) {
            out.push({ line: l.index, level: "error", msg: `Kolizja: szybki przejazd w poprzek materiału na Z${fmt(p.z)} (górna powierzchnia Z${fmt(hit.top)}). Podnieś narzędzie nad materiał albo przejedź na G01.` });
            flagged = true;
            break;
          }
        }
      }
      if (toolLen) {
        for (const sg of l.segments) {
          const dz = Math.min(sg.from.z, sg.to.z);
          if (sg.kind !== "rapid" && stock.top - dz > toolLen)
            out.push({ line: l.index, level: "warn", msg: `Głębokość ${fmt(stock.top - dz)} mm przekracza długość ostrza narzędzia (${fmt(toolLen)} mm).` });
        }
      }
    }
  }

  const seen = new Set<string>();
  const res: Issue[] = [];
  for (const i of out) {
    const key = ONCE.test(i.msg) ? i.msg : `${i.line}:${i.msg}`;
    if (seen.has(key)) continue;
    seen.add(key); res.push(i);
  }
  const sorted = res.sort((a, b) => a.line - b.line);
  if (sorted.length > 30) {
    const head = sorted.slice(0, 30);
    head.push({ line: sorted[30].line, level: "warn", msg: `…oraz ${sorted.length - 30} dalszych uwag. Popraw powyższe i sprawdź ponownie.` });
    return head;
  }
  return sorted;
}
const fmt = (n: number) => (Number.isInteger(n) ? String(n) : n.toFixed(2));
const inside = (p: Vec3, s: StockBox) => p.x > s.minX - 1e-6 && p.x < s.maxX + 1e-6 && p.y > s.minY - 1e-6 && p.y < s.maxY + 1e-6 && p.z > s.bottom - 1e-6;

/** Czas cyklu w formacie mm:ss. */
export function formatTime(sec: number) {
  const m = Math.floor(sec / 60), r = Math.round(sec % 60);
  return `${m}:${String(r).padStart(2, "0")}`;
}

export { segmentLength };
