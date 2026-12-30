"use client";

import { PrzelacznikZnak } from "@/components/Przelacznik";
import { jakoscDla, materialZProgramu, urzadzenie, useJakosc3d } from "./wyglad3d";
import { mono } from "./canvasFont";
import { useLightTheme } from "./simTheme";
import { SIM_DARK, SIM_LIGHT } from "./simPalette";
import { Fragment, useCallback, useEffect, useId, useMemo, useRef, useState, type ReactNode } from "react";
import dynamic from "next/dynamic";
import { createPortal } from "react-dom";
import Link from "next/link";
import { formatTime, validate, type Issue, type StockBox } from "@/lib/parser/validate";
import { applyCompensation, noseOf } from "./compensation";
import { autoStartOk, reduceMotion } from "./motion";
import { initLatheProfile, latheProfileCached, type LatheCache, latheChuck } from "./latheStock";
import { latheOutline } from "./latheInsert";
import { setLayout, useSimLayout, type SimView } from "./simLayout";
import { stockBoxes } from "./pieces";
import { isCyl } from "./cylinder";
import { drawUnrolled, type UnrollCache } from "./unrolled";
import SetupPanel from "./SetupPanel";
import LearnPanel, { BlockChanges } from "./LearnPanel";
import { download, pathToSvg } from "./exportPath";
import type { Sim3DApi } from "./Sim3D";
import { useAccount } from "@/lib/auth";
import { can } from "@/lib/entitlements";
import Sim3DBoundary from "./Sim3DBoundary";
import { TOOL_LABEL, cuttingRadius, defaultSetup, isLatheTool, toolOf, withProgramTools, type Setup, type Stock, type Tool } from "./setup";
import {
  detectKin,
  frameShift,
  inverseFrames,
  parseProgram,
  pointAt,
  playLength,
  wcsLabel,
  type Kin,
  type Segment,
  type Vec3, obroty, slowoT, stateOf } from "@/lib/parser";
import { isMultiAxis, toPartFrame } from "./multiaxis";
import { unionBox, voxCarve, voxInit, voxMeta, voxTopImage, type VoxMeta } from "./voxel";
import { buildGeo, drawEnt, drawMeas, measOf, pickEnt, placeLin, radOf, type Ent, type Meas2, type MeasTool, type Pt2 } from "./measure2d";

export type SimMode = "mill" | "lathe";
export type Dialect = "fanuc" | "sinumerik";

import { carveRange } from "./carveRange";
import { DEPTH_DEEP, DEPTH_DEEP_LIGHT, DEPTH_TOP, DEPTH_TOP_LIGHT, deepestCut, depthShade, pathWindow, PATH_MODES, segPart, toolColor, toolSpanAt, VIEW_BACKPLOT, VIEW_CLEAN, VIEW_LESSON, VIEW_MATERIAL, type PathMode, type PathView, type Span } from "./pathView";
import SplitHandle from "./SplitHandle";
import SimDro from "./SimDro";
import TactileSegmentedControl from "@/components/tactile/TactileSegmentedControl";
import OverrideKnob from "@/components/tactile/OverrideKnob";
import StatusLed from "@/components/tactile/StatusLed";
import StatusCapsule, { claimCapsule } from "./StatusCapsule";
import { advance, BASE_RATE, blockStops, cumulative, cumulativeSeconds, MODE_LABEL, MODE_TITLE, MODES, secondsAt, stepFeed, stopIndexAt, type RunMode } from "./transport";
import { segSeconds } from "@/lib/parser/stats";
import { useMedia } from "@/lib/ui/prefs";
import { useSimBarSlot } from "./simBarSlot";
import { framed } from "./frame";
import { miejsce, opisObrotow, opisRef, opisWrz, opisX, wierszeObrotow } from "./odczyt";
import OsCzasu from "./OsCzasu";
import { GRANICE_KONTROLI, kolizjaTu, useKolizje } from "./useKolizje";
import { osCzasu, zabiegi, type KartaZabieg } from "./zabiegi";
import type { Kolizja } from "./kolizje";
import { progressAfterLine, progressAtLine } from "./seek";
import { PROG_LINE_EVENT, progHash, type ProgLineDetail } from "@/lib/progHash";
const GcodeEditor = dynamic(() => import("./GcodeEditor"), { ssr: false, loading: () => <div className="gcode-editor skel skel-code" style={{ minHeight: 200 }} role="status" aria-busy="true" aria-label="Wczytywanie edytora" /> });
const GcodePad = dynamic(() => import("./GcodePad"), { ssr: false });
const StatsPanel = dynamic(() => import("./StatsPanel"), { ssr: false });
const FullscreenSim = dynamic(() => import("./FullscreenSim"), { ssr: false });
const Sim3D = dynamic(() => import("./Sim3D"), { ssr: false, loading: () => <div className="sim-canvas skel" style={{ height: 360 }} role="status" aria-busy="true" aria-label="Wczytywanie podglądu 3D" /> });

interface Props {
  source: string;
  mode?: SimMode;
  editable?: boolean;
  onSourceChange?: (s: string) => void;
  compact?: boolean;
  /** Start animacji bez kliknięcia. „wide” — tylko na szerokim ekranie (na telefonie pierwszy kadr i przycisk).
      Przy ustawieniu „ogranicz ruch” animacja nigdy nie startuje sama. */
  autoplay?: boolean | "wide";
  /** Pokaz z paskiem start/pauza/krok/reset (demonstracje w lekcjach i artykułach). */
  controls?: boolean;
  dialect?: Dialect;
  allow3d?: boolean;
  /** Wymiary półfabrykatu narzucone przez przykład lub lekcję. */
  stock?: Partial<Omit<Stock, "auto">>;
  /** Tabela narzędzi narzucona przez gotowy program — zastępuje domyślne narzędzia. */
  tools?: Record<number, Tool>;
  /** Tryb pokazowy: podgląd + kod z podświetlaną linią, odtwarzany w pętli. */
  showcase?: boolean;
  /** Tylko telefon: treść na górze zakładki „Kod” (np. zakładki programów, wybór przykładu). */
  codeTop?: ReactNode;
  /** Tylko telefon: dodatkowe ustawienia w zakładce „Ustawienia”. */
  settingsExtra?: ReactNode;
  /** Komputer, strona /symulator: pozycje strony (kopiuj, link) na początku menu „Plik” w pasku nad stanowiskiem. */
  fileItems?: ReactNode;
  /** Układ aplikacji na telefonie: zakładki Kod / Symulacja / Narzędzia / Ustawienia (strona /symulator). */
  appLayout?: boolean;
  /** Program wzorcowy (zadanie, rozwiązanie) do nałożenia na tor jako przerywana linia. */
  reference?: string;
  /** Zadanie (pakiet G): odchyłki toru od wzorca z sprawdzarki — rysowane na czerwono, bloki podświetlone w edytorze. */
  deviation?: { miss: Vec3[][]; out: Vec3[][]; lines: number[] } | null;
  /** Zadanie w lekcji: widoczne tylko edycja, widok i start/krok; narzędzia stanowiska pod „Więcej”. */
  lesson?: boolean;
  /** Widok na starcie w trybie osadzonym (treści: <Sim widok="3d">). Wiercenie i gwintowanie — 3D, bo z góry otwór to punkt. */
  initialView?: "2d" | "3d";
  /** Karta programu z galerii: nazwy zabiegów na osi czasu. */
  karta?: KartaZabieg[];
}

type MTab = "code" | "sim" | "tools" | "set";
const MTABS: { id: MTab; label: string; d: string }[] = [
  { id: "code", label: "Kod", d: "M9 8l-5 4 5 4M15 8l5 4-5 4" },
  { id: "sim", label: "Symulacja", d: "M12 2 3 7l9 5 9-5-9-5ZM3 7v10l9 5 9-5V7M12 12v10" },
  { id: "tools", label: "Narzędzia", d: "M14 4l6 6-9 9H5v-6zM12 6l6 6" },
  { id: "set", label: "Ustawienia", d: "M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0M14 4v4M8 10v4M16 16v4" },
];
/** Widok 2D bez powiększenia: punkt ekranu = punkt kadru · k + (tx, ty). */
const Z0 = { k: 1, tx: 0, ty: 0 };
const ZMIN = 0.5, ZMAX = 80;

/** Paleta bieżąca kanwy 2D — rysowanie przepisuje do niej SIM_DARK albo SIM_LIGHT (simPalette.ts). */
const COLORS = { ...SIM_DARK };

export default function Simulator({ source, mode = "mill", editable = true, onSourceChange, compact = false, autoplay = false, controls = false, dialect = "fanuc", allow3d = true, stock: stockProp, tools: toolsProp, showcase = false, codeTop, settingsExtra, fileItems, appLayout = false, reference, deviation = null, lesson = false, initialView = "2d", karta }: Props) {
  const [units, setUnits] = useState<"auto" | "mm" | "inch">("auto");
  // Kinematyka frezarki 4/5-osiowej: „auto” — z liter osi w programie (B → B/C, inaczej A/C).
  const [kinSel, setKinSel] = useState<Kin | "auto">("auto");
  const kinAuto = useMemo(() => detectKin(source), [source]);
  const kin: Kin = kinSel === "auto" ? kinAuto : kinSel;
  const program = useMemo(() => parseProgram(source, { diameterX: mode === "lathe", units, dialect, kin }), [source, mode, units, dialect, kin]);
  // Układ podglądu: na komputerze z ustawień zapamiętanych w przeglądarce, w trybie osadzonym — lokalnie.
  const layout = useSimLayout();
  const [localView, setLocalView] = useState<SimView>(initialView);
  const view: SimView = appLayout ? layout.view : localView;
  const setView = (v: SimView) => (appLayout ? setLayout({ view: v }) : setLocalView(v));
  const show3d = view !== "2d";
  const [mTab, setMTab] = useState<MTab>("sim");
  const [przelaczone, setPrzelaczone] = useState(false); // sekcje wtapiają się dopiero po przełączeniu, nie przy wczytaniu strony (LCP)
  const rootRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const [caret, setCaret] = useState<{ line: number; col: number } | null>(null);
  const [full, setFull] = useState(false);
  const [tall, setTall] = useState(false);
  // Warstwy podglądu jak w CAM: tryb „Tor” (bez materiału) albo „Materiał” (ubytek, tor jako ślad za narzędziem).
  // Na stronie symulatora zapamiętane w przeglądarce, w lekcjach i zadaniach — lokalnie (materiał i cały tor).
  const [pvLocal, setPvLocal] = useState<PathView>(VIEW_LESSON);
  const pv: PathView = appLayout ? layout.pv : pvLocal;
  const setPv = (patch: Partial<PathView>) => (appLayout ? setLayout({ pv: { ...layout.pv, ...patch } }) : setPvLocal((v) => ({ ...v, ...patch })));
  const showStock = pv.stock;
  // tor narzędzia na podglądzie — przy gęstych programach z CAM zasłania powierzchnię detalu
  const showPath = pv.path !== "none";
  const togglePath = () => setPv({ path: pv.path === "none" ? (pv.stock ? "tail" : "all") : "none" });
  // „2D + 3D” tylko tam, gdzie mieszczą się dwa podglądy obok siebie (jak dotąd .only-split od 1100 px)
  const wideDesk = useMedia("(min-width: 1100px)");
  // pasek strony /symulator (V5): miejsce na widok, warstwy i „Plik” — patrz `barTools` niżej
  const barSlot = useSimBarSlot();
  const deskBar = useMedia("(min-width: 768px)");
  // warstwy podglądu 2D: ruchy szybkie G00 i siatka współrzędnych
  const showRapid = pv.rapid;
  const [showGrid, setShowGrid] = useState(true);
  // poza stroną symulatora (lekcje): opcja „klik w linię” bez zapisu w przeglądarce
  const [jumpLocal, setJumpLocal] = useState(false);
  const [fs, setFs] = useState(false);
  // telefon: podgląd u góry, program pod spodem
  const [split, setSplit] = useState(false);
  const [sheet, setSheet] = useState(false);
  const linesRef = useRef<HTMLOListElement>(null);
  const layerRef = useRef<HTMLCanvasElement | null>(null);
  const layerState = useRef<{ key: string; segs: Segment[]; setup: Setup; program: ReturnType<typeof parseProgram>; progress: number } | null>(null);
  const ghostRef = useRef<{ key: string; segs: Segment[]; canvas: HTMLCanvasElement } | null>(null);
  const holdRef = useRef(0);
  const editorRef = useRef<{ insert: (t: string) => void; goToLine: (n: number) => void } | null>(null);
  const [gotoN, setGotoN] = useState("");
  const [probe, setProbe] = useState<{ h: number; v: number; px: number; py: number } | null>(null);
  const mapRef = useRef<{ P: (p: Vec3) => readonly [number, number]; inv: (px: number, py: number) => [number, number]; /** piksele na mm */ s?: number } | null>(null);
  // 2D: powiększenie/przesunięcie widoku i pomiary (wymiar między punktami, promień łuku)
  const [zoom, setZoom] = useState(Z0);
  const [measure, setMeasure] = useState(false);
  const [mTool, setMTool] = useState<MeasTool>("dist");
  const [meas, setMeas] = useState<Meas2[]>([]);
  // wskazane elementy (pierwszy z dwóch) i — dla wymiaru punkt–punkt — punkty czekające na położenie linii wymiarowej
  const [picks, setPicks] = useState<Ent[]>([]);
  const [placing, setPlacing] = useState<[Pt2, Pt2] | null>(null);
  const [hover, setHover] = useState<{ e: Ent | null; cur: Pt2 } | null>(null);
  const pending = picks.length > 0 || !!placing;
  const gest = useRef<{ pts: Map<number, { x: number; y: number }>; pinch: { d0: number; mx: number; my: number; z: typeof Z0 } | null; pan: { x: number; y: number; z: typeof Z0 } | null; panning: boolean; down: { x: number; y: number; id: number } | null }>({ pts: new Map(), pinch: null, pan: null, panning: false, down: null });
  const unrollRef = useRef<UnrollCache | null>(null);
  // 2D przy 4/5 osiach: model objętościowy (rzadszy niż w 3D) i jego obraz z góry
  const vox2d = useRef<{ key: string; f: Float32Array; meta: VoxMeta; top: number; bottom: number; progress: number; img: HTMLCanvasElement | null; imgAt: number } | null>(null);
  const [setup, setSetup] = useState<Setup>(() => {
    const d = defaultSetup(mode);
    const base = stockProp ? { ...d, stock: { ...d.stock, ...stockProp, auto: false } } : d;
    return toolsProp ? { ...base, tools: { ...toolsProp } } : base;
  });
  // gotowy program przynosi własną tabelę narzędzi
  const [prevTools, setPrevTools] = useState(toolsProp);
  const [toolsEpoch, setToolsEpoch] = useState(0);
  if (prevTools !== toolsProp) {
    setPrevTools(toolsProp);
    setToolsEpoch((e) => e + 1); // po zmianie tabeli narzędzia z programu dopasowują się od nowa
    setSetup((s2) => ({ ...s2, tools: toolsProp ? { ...toolsProp } : defaultSetup(mode).tools }));
  }
  const [prevMode, setPrevMode] = useState(mode);
  if (prevMode !== mode) { setPrevMode(mode); setZoom(Z0); setMeas([]); setPicks([]); setPlacing(null); setSetup({ ...defaultSetup(mode), ...(toolsProp ? { tools: { ...toolsProp } } : {}), stock: stockProp ? { ...defaultSetup(mode).stock, ...stockProp, auto: false } : defaultSetup(mode).stock }); }

  const stockKey = stockProp ? JSON.stringify(stockProp) : "";
  const [prevStockKey, setPrevStockKey] = useState(stockKey);
  if (prevStockKey !== stockKey) {
    setPrevStockKey(stockKey);
    // nowy program — półfabrykat od zera (inaczej kształt „walec” z poprzedniego programu zostaje przy kostce)
    setSetup((s2) => {
      const base = { ...defaultSetup(mode).stock, perWcs: s2.stock.perWcs };
      return { ...s2, stock: stockProp ? { ...base, ...stockProp, auto: false } : base };
    });
    setZoom(Z0); setMeas([]); setPicks([]); setPlacing(null);
  }
  // 4/5 osi (obrót stołu, TCP, płaszczyzna pochylona): podgląd i ubytek liczone w układzie detalu.
  const multi = useMemo(() => mode === "mill" && !isCyl(setup, mode) && isMultiAxis(program), [mode, setup, program]);
  const partSegs = useMemo(() => (multi ? toPartFrame(program.segments, kin) : null), [multi, program, kin]);
  const stockBox = useMemo<StockBox[] | undefined>(() => {
    if (mode !== "mill" || setup.stock.auto || isCyl(setup, mode) || multi) return undefined;
    return stockBoxes(program, program.segments, setup).map((b) => ({ minX: b.x0, maxX: b.x1, minY: b.y0, maxY: b.y1, top: b.top, bottom: b.bottom }));
  }, [mode, setup, program, multi]);
  // wysokości ruchów roboczych — skala cieniowania głębokości w 2D
  const cutZs = useMemo(() => { const z: number[] = []; for (const sg of program.segments) if (sg.kind !== "rapid" && sg.kind !== "dwell") z.push(sg.from.z, sg.to.z); return z; }, [program]);
  // promień narzędzia aktywnego w bloku z G41/G42 (dojazd sprawdzany względem właściwego freza)
  const compR = useMemo(() => (tool: number | null) => cuttingRadius(toolOf(setup, tool, mode)), [setup, mode]);
  const uwagiProgramu = useMemo(() => validate(program, dialect, undefined, undefined, compR), [program, dialect, compR]);

  // narzędzia użyte w programie -> uzupełnij tabelę
  const { usedTools, toolNotes } = useMemo(() => {
    const set = new Set<number>();
    const notes: Record<number, string> = {};
    for (const l of program.lines) {
      // komentarz-nagłówek operacji, np. „(T03 NOZ DO ROWKOW)”
      const hm = l.comment?.match(/^\s*T0*(\d+)\s+(.+)$/i);
      if (hm && !notes[Number(hm[1])]) notes[Number(hm[1])] = hm[2];
      for (const w of l.words) if (w.letter === "T") {
        const t = Math.floor(w.value);
        set.add(t);
        if (l.comment && !notes[t]) notes[t] = l.comment;
      }
    }
    return { usedTools: [...set].filter((n) => n > 0).sort((a, b) => a - b), toolNotes: notes };
  }, [program]);
  const toolsKey = `${toolsEpoch}|` + usedTools.map((t) => `${t}:${toolNotes[t] ?? ""}`).join(",");
  // pusty klucz startowy: narzędzia z programu trafiają do tabeli już przy pierwszym renderze
  const [prevToolsKey, setPrevToolsKey] = useState("");
  if (prevToolsKey !== toolsKey) { setPrevToolsKey(toolsKey); setSetup((s) => withProgramTools(s, usedTools, mode, toolNotes)); }
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const latheCache = useRef<LatheCache | null>(null);
  const fsCanvasRef = useRef<HTMLCanvasElement>(null);
  const [progress, setProgress] = useState(0); // mm przebyte
  // SINGLE BLOCK: ostatni wykonany blok (indeks w `stops`) i droga, przy której go wykonano
  const [sbk, setSbk] = useState<{ idx: number; p: number } | null>(null);
  // Pokaz (showcase) startuje dopiero, gdy jest widoczny — decyduje o tym obserwator niżej.
  const [playing, setPlaying] = useState(!!autoplay && !showcase && autoStartOk(autoplay));
  // Po pierwszym ręcznym sterowaniu (start, pauza, krok, suwak) pokaz nie wznawia się sam.
  const manual = useRef(false);
  const userPlay = useCallback((v: boolean | ((p: boolean) => boolean)) => { manual.current = true; setPlaying(v); }, []);
  // Kliknięcie w link (logo, menu, karta) zatrzymuje animację — inaczej ciągłe klatki
  // odkładały przejście na inną stronę aż do pauzy. Ukrycie karty przeglądarki też pauzuje.
  useEffect(() => {
    if (!playing) return;
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href]");
      const href = a?.getAttribute("href") ?? "";
      if (a && href && !href.startsWith("#")) setPlaying(false);
    };
    const onVis = () => { if (document.hidden) setPlaying(false); };
    document.addEventListener("click", onClick, true);
    document.addEventListener("visibilitychange", onVis);
    return () => { document.removeEventListener("click", onClick, true); document.removeEventListener("visibilitychange", onVis); };
  }, [playing]);
  // pulpit (Etap 11): override posuwu 0–150% i tryb pracy zamiast mnożnika prędkości
  const [feed, setFeed] = useState(100);
  const [runMode, setRunMode] = useState<RunMode>("auto");
  const capId = useId();
  const [prevSource, setPrevSource] = useState(source);
  if (prevSource !== source) { setPrevSource(source); setProgress(0); setSbk(null); setPlaying(!!autoplay && autoStartOk(autoplay)); }

  const [showComp, setShowComp] = useState(true);
  const [localLearn, setLocalLearn] = useState(false);
  // tryb nauki pod podglądem — tylko symulator w zadaniach i lekcjach; na /symulator jego treść jest w panelu „Stan sterowania” (V5c)
  const learn = appLayout ? false : localLearn;
  const setLearn = (v: boolean) => { if (!appLayout) setLocalLearn(v); };
  // telefon: panel jako arkusz na podglądzie — domyślnie wyłączony (jest pasek stanu pod podglądem), włącza go „Nauka”
  const [phonePanel, setPhonePanel] = useState(false);
  const togglePanel = () => setLayout({ hud: !layout.hud });
  const [showRef, setShowRef] = useState(false);
  const refProgram = useMemo(() => (reference ? parseProgram(reference, { diameterX: mode === "lathe", units, dialect }) : null), [reference, mode, units, dialect]);
  const refSegments = useMemo(() => (refProgram ? refProgram.segments.filter((sg) => sg.kind !== "rapid" && sg.kind !== "dwell") : null), [refProgram]);
  const api3d = useRef<Sim3DApi | null>(null);
  const onApi3d = useCallback((api: Sim3DApi | null) => { api3d.current = api; }, []);
  const account = useAccount();
  const plan = account.profile?.plan ?? "free";
  const proExports = can(plan, "exports");
  const comp = useMemo(() => applyCompensation(program, setup, mode), [program, setup, mode]);
  // wygląd 3D: materiał półfabrykatu (ustawienie albo komentarz programu) i jakość grafiki urządzenia
  const matProgramu = useMemo(() => materialZProgramu(program), [program]);
  const [jakoscPref] = useJakosc3d();
  const jakosc3d = jakoscDla(jakoscPref, urzadzenie());
  const material3d = setup.stock.mat ?? matProgramu ?? "stal";
  const segments: Segment[] = partSegs ?? (showComp && comp.active ? comp.segments : program.segments);
  // kadr 2D: przy 4/5 osiach z toru w układzie detalu, nie z osi maszyny
  const viewBounds = useMemo(() => {
    // frezarka: kadr obejmuje też półfabrykat i tor wzorcowy zadania (tokarka — bez zmian, pręt dokłada latheStockBox)
    if (!partSegs) return mode === "mill" ? framed(program.bounds, showStock && !compact && !showcase ? stockBox : undefined, refSegments) : program.bounds;
    const min = { x: 0, y: 0, z: 0 }, max = { x: 0, y: 0, z: 0 };
    for (const [i, sg] of partSegs.entries()) for (const p of [...(opisRef(partSegs[i - 1]) ? [] : [sg.from]), ...(opisRef(sg) ? [] : [sg.to])]) for (const k of ["x", "y", "z"] as const) { min[k] = Math.min(min[k], p[k]); max[k] = Math.max(max[k], p[k]); }
    return { min, max };
  }, [partSegs, program, mode, showStock, compact, showcase, stockBox, refSegments]);
  const lengths = useMemo(() => segments.map(playLength), [segments]);
  // kolizje na bieżącym materiale, liczone w tle (kolizje.ts); pokaz na stronie i miniatury ich nie potrzebują
  const styki = useKolizje(program, segments, lengths, setup, mode, !showcase && !compact);
  const issues = useMemo<Issue[]>(() => {
    if (!styki.length) return uwagiProgramu;
    const byly = new Set<string>(), w = styki.filter((k) => { const q = `${k.line}:${k.rodzaj}`; return byly.has(q) ? false : !!byly.add(q); });
    // „G00 w dół poniżej zera” na linii z prawdziwą kolizją powtarzałoby to samo
    return [...uwagiProgramu.filter((i) => !(/^G00 w dół/.test(i.msg) && byly.has(`${i.line}:material`))), ...w].sort((x, y) => x.line - y.line);
  }, [uwagiProgramu, styki]);
  const errorLines = useMemo(() => issues.filter((i) => i.level === "error").map((i) => i.line), [issues]);
  const warnLines = useMemo(() => [...new Set([...issues.filter((i) => i.level === "warn").map((i) => i.line), ...(deviation?.lines ?? [])])], [issues, deviation]);
  // fragment kodu w opisie artykułu (data-prog-line) ustawia ten symulator na wskazanej linii — standard treści 2026-11-22
  const srcHash = useMemo(() => progHash(source), [source]);
  useEffect(() => {
    const on = (e: Event) => {
      const d = (e as CustomEvent<ProgLineDetail>).detail;
      if (!d || d.hash !== srcHash) return;
      const p = progressAtLine(segments, lengths, d.line);
      if (p === null) return;
      userPlay(false);
      setProgress(p);
    };
    window.addEventListener(PROG_LINE_EVENT, on);
    return () => window.removeEventListener(PROG_LINE_EVENT, on);
  }, [srcHash, segments, lengths, userPlay]);
  // wymiary pręta na tokarce — widok musi objąć cały przekrój, nie tylko tor
  const latheStockBox = useMemo(() => {
    if (mode !== "lathe") return null;
    const pr = initLatheProfile(program, segments, setup);
    if (!pr) return null;
    // kadr obejmuje też szczęki uchwytu (czoło szczęk i ich wysokość nad prętem)
    const ch = latheChuck(pr, segments, setup.stock.auto);
    return { R0: ch.jawR, z0: ch.zFace - ch.jawLen, z1: pr.z1 };
  }, [mode, program, segments, setup]);
  const marks = useMemo(() => cumulative(lengths), [lengths]);
  const total = marks[marks.length - 1];

  // SINGLE BLOCK — jak na maszynie: stop po każdym bloku, także bez ruchu (M05, T1 M06, G54…).
  // `sbk` pamięta ostatni wykonany blok, dopóki droga się nie zmieni (blok bez ruchu nie przesuwa drogi);
  // po przewinięciu, kroku albo resecie ostatni blok wynika z samej drogi (stopIndexAt).
  const stops = useMemo(() => blockStops(program.lines, segments, marks), [program, segments, marks]);
  const sbkIdx = sbk && sbk.p === progress && sbk.idx < stops.length ? sbk.idx : stopIndexAt(stops, progress);
  const progressRef = useRef(0);
  // W ruchu drogę prowadzi pętla animacji (ref przed stanem); poza ruchem ref idzie za stanem
  // (suwak, krok, klik w linię, reset). Nowy program zaczyna od zera także w trakcie pokazu.
  useEffect(() => { if (!playing) progressRef.current = progress; }, [progress, playing]);
  useEffect(() => { progressRef.current = 0; }, [source]);
  const stopAtRef = useRef(Infinity);
  const sbkTarget = useRef<number | null>(null);
  useEffect(() => {
    if (!playing || runMode !== "single") { stopAtRef.current = Infinity; sbkTarget.current = null; return; }
    // przełączenie na SINGLE BLOCK w trakcie ruchu: stop na końcu bloku, który właśnie się wykonuje
    if (sbkTarget.current === null) {
      const p = progressRef.current;
      const i = stops.findIndex((st) => st.at > p + 1e-6);
      sbkTarget.current = i < 0 ? stops.length - 1 : i;
    }
    stopAtRef.current = stops[sbkTarget.current]?.at ?? Infinity;
  }, [playing, runMode, stops]);
  // kolizja zatrzymuje odtwarzanie w miejscu styku; CYCLE START jedzie dalej
  const stykiRef = useRef<number[]>([]);
  useEffect(() => { stykiRef.current = styki.filter((k) => k.stop).map((k) => k.od); }, [styki]);

  // pętla animacji
  useEffect(() => {
    if (!playing) return;
    let raf = 0; let last = performance.now();
    // W pokazie tempo dobieramy do długości programu — krótkie przykłady
    // przy stałej prędkości tylko migały.
    const base = showcase ? Math.min(BASE_RATE, Math.max(5, total / 14)) : BASE_RATE;
    const tick = (now: number) => {
      // po powrocie do karty albo zacięciu klatki — bez skoku o kilka sekund
      const dt = Math.min(0.1, (now - last) / 1000); last = now;
      // Krok liczony poza funkcją aktualizującą stan: zatrzymanie (SINGLE BLOCK, koniec programu)
      // zmienia inne stany, a funkcje aktualizujące React może wywołać później albo dwa razy.
      const p = progressRef.current;
      if (showcase && p >= total) {
        // pauza na gotowym torze, dopiero potem start od nowa
        if (holdRef.current === 0) holdRef.current = performance.now();
        else if (performance.now() - holdRef.current >= 1600) { holdRef.current = 0; progressRef.current = 0; setProgress(0); }
        raf = requestAnimationFrame(tick);
        return;
      }
      const styk = stykiRef.current.find((x) => x > p + 1e-3) ?? Infinity, r = advance(p, dt, { segments, lengths, marks, feed, mode: runMode, stopAt: Math.min(stopAtRef.current, styk), base });
      progressRef.current = r.p;
      setProgress(r.p);
      if (r.stop && !(showcase && r.p >= total)) {
        const idx = sbkTarget.current;
        if (idx !== null && r.p >= stopAtRef.current - 1e-6) setSbk({ idx, p: r.p });
        setPlaying(false);
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing, feed, runMode, total, lengths, marks, segments, showcase]);

  // pulpit: CYCLE START / FEED HOLD
  const single = runMode === "single";
  // koniec programu: w SINGLE BLOCK dopiero po ostatnim bloku (np. M30 po ostatnim ruchu)
  const atEnd = progress >= total - 1e-6 && (!single || sbkIdx >= stops.length - 1);
  const held = !playing && !atEnd && (progress > 1e-6 || (single && sbkIdx >= 0));
  const cycleStart = () => {
    claimCapsule(capId);
    let p = progress, done = sbkIdx;
    if (atEnd) { p = 0; done = -1; setProgress(0); progressRef.current = 0; }
    if (single) {
      const next = done + 1;
      if (next >= stops.length) return;
      // blok bez ruchu: wykonany od razu, narzędzie stoi
      if (stops[next].at <= p + 1e-6) { userPlay(false); setSbk({ idx: next, p }); return; }
      sbkTarget.current = next;
    }
    userPlay(true);
  };
  const resetProgram = () => { userPlay(false); setProgress(0); setSbk(null); };
  const feedHold = () => userPlay(false);
  const togglePlay = () => (playing ? feedHold() : cycleStart());
  // czas programu (przy zaprogramowanym F) pod bieżącym punktem — do kapsuły statusu
  const cumSecs = useMemo(() => cumulativeSeconds(segments, (sg) => segSeconds(sg, program)), [segments, program]);
  const opisNarzedzia = useCallback((t: number | null) => { const n = toolOf(setup, t, mode); return { t: slowoT(t, mode), nazwa: `${TOOL_LABEL[n.kind]} ${isLatheTool(n.kind) ? `rε ${n.d}` : `⌀${n.d}`}` }; }, [setup, mode]);
  const os = useMemo(() => osCzasu(zabiegi(program, segments, marks, cumSecs, karta, (t) => (t === null ? "Program" : `${slowoT(t, mode)} ${opisNarzedzia(t).nazwa}`)), marks, cumSecs), [program, segments, marks, cumSecs, karta, mode, opisNarzedzia]);
  const kolizja = kolizjaTu(styki, progress);
  /** Uwaga walidatora → miejsce w symulacji: kolizja dokładnie w punkcie styku, reszta na początku bloku. */
  const doUwagi = (i: Issue) => { const p = "od" in i ? (i as Kolizja).od : progressAtLine(segments, lengths, i.line); if (p !== null) { userPlay(false); setProgress(p); } };
  const dymekKolizji = kolizja && (
    <div className={`kol-dymek is-${kolizja.level}`} role="status">
      <b>{kolizja.level === "error" ? "Kolizja" : "Uwaga"}, linia {kolizja.line + 1}</b>
      <span>{kolizja.msg}</span>
    </div>
  );

  // aktualna linia i pozycja narzędzia
  const { line: motionLine, i: segIdx, pos: currentPos } = useMemo(() => miejsce(segments, lengths, progress, total), [segments, progress, lengths, total]);
  // SINGLE BLOCK na bloku bez ruchu: podświetlona ta linia, nie ostatni ruch
  const activeLine = single && !playing && sbk && sbk.p === progress && stops[sbk.idx] ? stops[sbk.idx].line : motionLine;
  // Stan sterowania dla tego odcinka (podprogram wywołany dwa razy ma dwa stany), dla bloku bez ruchu — z linii.
  const st = activeLine === null ? program.final ?? program.lines.at(-1)?.state
    : (activeLine === motionLine ? stateOf(program, segments[segIdx]) : undefined) ?? program.lines[activeLine]?.state;
  // Listy bloków zmieniają się przy zmianie bloku, nie w każdej klatce animacji. Bez memo cała lista
  // (setki <li>, kolorowanie składni) renderowała się przy każdej klatce odtwarzania.
  const showcaseItems = useMemo(() => program.lines.filter((l) => l.raw.trim()).map((l) => (
    <li key={l.index} className={l.index === activeLine ? "is-active" : ""}>
      <span className="ln">{String(l.index + 1).padStart(2, "0")}</span>
      <code>{highlight(l.raw.trim())}</code>
    </li>
  )), [program, activeLine]);
  const simLineItems = useMemo(() => program.lines.map((l) => (
    <li key={l.index} className={`${l.index === activeLine ? "is-active" : ""} ${l.errors.length ? "has-error" : ""} ${l.segments.length ? "is-clickable" : ""}`}
      onClick={() => {
        if (!l.segments.length) return;
        const p = progressAtLine(segments, lengths, l.index);
        if (p !== null) { userPlay(false); setProgress(p); }
      }}>
      <code>{l.raw || " "}</code>
      <span>{l.errors.length ? l.errors.join(" ") : l.description}</span>
    </li>
  )), [program, activeLine, segments, lengths, userPlay]);
  /** Zero aktywnego układu programu w maszynie (G54–G59/G54.1 + G52 + G92 + TRANS); null, gdy pokrywa się z początkiem kanwy. */
  const zeroMark = useMemo<Vec3 | null>(() => {
    if (!st) return null;
    const f = frameShift(st);
    return Math.hypot(f.x, f.y, f.z) > 1e-6 ? f : null;
  }, [st]);

  // W pokazie lista kodu podąża za wykonywaną linią, ale przewijamy wyłącznie
  // wnętrze konsoli. scrollIntoView pociągnąłby za sobą całą stronę i wyrywał
  // czytelnika z powrotem do symulacji przy każdym bloku.
  useEffect(() => {
    if (!showcase || activeLine === null) return;
    const list = linesRef.current;
    const el = list?.querySelector<HTMLLIElement>("li.is-active");
    if (!list || !el) return;
    const target = el.offsetTop - list.clientHeight / 2 + el.clientHeight / 2;
    const max = list.scrollHeight - list.clientHeight;
    const next = Math.max(0, Math.min(max, target));
    if (Math.abs(list.scrollTop - next) > 2) {
      list.scrollTo({ top: next, behavior: reduceMotion() ? "auto" : "smooth" });
    }
  }, [activeLine, showcase]);

  // Pokaz działa tylko wtedy, gdy jest widoczny — poza ekranem nie ma sensu
  // liczyć animacji ani zużywać baterii.
  // obserwowany jest cały podgląd pokazu (w widoku 3D kanwa 2D jest ukryta)
  const showViewRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!showcase) return;
    const el = showViewRef.current ?? canvasRef.current; if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) setPlaying(false);
      else if (autoplay && autoStartOk(autoplay) && !manual.current) setPlaying(true);
    }, { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, [showcase, autoplay]);

  // Program wgrany z zewnątrz bywa calowy — podpowiadamy, gdy wykryjemy G20.
  const hasG20 = useMemo(() => program.lines.some((l) => l.words.some((w) => w.letter === "G" && w.value === 20)), [program]);

  const activeToolNo = st?.tool ?? usedTools[0] ?? null;
  const activeTool = toolOf(setup, activeToolNo, mode);

  // Przerysowanie po zmianie rozmiaru kontenera — inaczej po obrocie telefonu
  // kanwa zostaje w starej rozdzielczości i rysunek jest rozmyty.
  const [resizeTick, setResizeTick] = useState(0);
  // motyw strony: jasny = papier techniczny (UI-9); zmiana motywu przerysowuje kanwę i przebudowuje scenę 3D
  const light = useLightTheme();
  useEffect(() => {
    if (typeof ResizeObserver === "undefined") return;
    let raf = 0;
    const ro = new ResizeObserver(() => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setResizeTick((t) => t + 1));
    });
    if (canvasRef.current) ro.observe(canvasRef.current);
    if (fsCanvasRef.current) ro.observe(fsCanvasRef.current);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); };
  }, [fs]);

  // rysowanie
  useEffect(() => {
    // W trybie pełnoekranowym rysujemy na kanwie powłoki, w zwykłym na osadzonej.
    const cv = (fs ? fsCanvasRef.current : canvasRef.current); if (!cv) return;
    const hudHtml = !fs && appLayout; // stan sterowania jest w panelu (albo panel wyłączony — czysta kanwa)
    Object.assign(COLORS, light ? SIM_LIGHT : SIM_DARK);
    const ctx = cv.getContext("2d"); if (!ctx) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const W = cv.clientWidth, H = cv.clientHeight;
    if (W < 8 || H < 8) return;   // kontener jeszcze bez wymiarów
    // Nowy rozmiar bufora tylko przy zmianie wymiarów; w kolejnych klatkach reset stanu i czyszczenie
    // bez ponownej alokacji (przypisanie width w każdej klatce tworzyło bufor od nowa).
    const reset = (ctx as CanvasRenderingContext2D & { reset?: () => void }).reset;
    if (cv.width !== Math.floor(W * dpr) || cv.height !== Math.floor(H * dpr) || typeof reset !== "function") { cv.width = W * dpr; cv.height = H * dpr; }
    else reset.call(ctx);
    ctx.scale(dpr, dpr);

    // Walec na 4. osi: zamiast rzutu z góry — rozwinięcie płaszcza (X × kąt detalu).
    if (isCyl(setup, mode)) {
      const u = drawUnrolled(ctx, W, H, { program, segments, lengths, progress, setup, cache: unrollRef, currentPos, compact, probe });
      mapRef.current = { P: () => [0, 0] as const, inv: u.inv };
      return;
    }

    const [ha, va] = mode === "mill" ? (["x", "y"] as const) : (["z", "x"] as const);
    const { min: bmin0, max: bmax0 } = viewBounds;
    const sb = showStock && !compact ? latheStockBox : null;
    const bmin = sb ? { ...bmin0, z: Math.min(bmin0.z, sb.z0) } : bmin0;
    const bmax = sb ? { ...bmax0, x: Math.max(bmax0.x, sb.R0), z: Math.max(bmax0.z, sb.z1) } : bmax0;
    // Tokarka: widok obu połówek wałka; w trybie pokazowym tylko górna połowa — większa skala.
    const min0 = mode === "lathe" ? { ...bmin, x: showcase ? Math.min(bmin.x, 0) : Math.min(bmin.x, -bmax.x) } : bmin;
    // margines kadru: promień narzędzia i kilka procent rozpiętości, żeby tor nie leżał na krawędzi widoku
    const toolR = mode === "mill" && !isLatheTool(activeTool.kind) ? cuttingRadius(activeTool) : 0;
    const mgn = Math.max(1.5, 0.05 * Math.max(bmax[ha] - min0[ha], bmax[va] - min0[va])) + toolR;
    const min = { ...min0, [ha]: min0[ha] - mgn, [va]: mode === "lathe" && showcase ? min0[va] : min0[va] - mgn } as Vec3;
    const max = { ...bmax, [ha]: bmax[ha] + mgn, [va]: bmax[va] + mgn } as Vec3;
    const spanH = Math.max(max[ha] - min[ha], 10);
    const spanV = Math.max(max[va] - min[va], 10);
    const pad = 28;
    const scale0 = Math.min((W - pad * 2) / spanH, (H - pad * 2) / spanV);
    const ox0 = pad + ((W - pad * 2) - spanH * scale0) / 2 - min[ha] * scale0;
    const oy0 = H - pad - ((H - pad * 2) - spanV * scale0) / 2 + min[va] * scale0;
    // powiększenie i przesunięcie widoku (kółko, szczypanie, przyciski): punkt ekranu = punkt kadru · k + t
    const zv = compact || showcase ? Z0 : zoom;
    const scale = scale0 * zv.k, ox = ox0 * zv.k + zv.tx, oy = oy0 * zv.k + zv.ty;
    const P = (p: Vec3) => [ox + p[ha] * scale, oy - p[va] * scale] as const;
    mapRef.current = { P, inv: (px, py) => [(px - ox) / scale, (oy - py) / scale], s: scale };

    ctx.clearRect(0, 0, W, H);

    // Siatka dwupoziomowa: cienka podziałka pomocnicza i wyraźniejsze linie
    // główne z opisem — układ znany z podręczników programowania. Zakres — to, co widać na kanwie.
    const vis = { h0: -ox / scale, h1: (W - ox) / scale, v0: (oy - H) / scale, v1: oy / scale };
    const step = niceStep(Math.max(spanH, spanV) / zv.k / 8);
    const minor = step / 5;
    if (showGrid && minor * scale > 4) {
      ctx.save();
      ctx.strokeStyle = COLORS.gridMinor; ctx.lineWidth = 1;
      // jedna ścieżka na całą podziałkę zamiast stroke() na każdą linię; jedyna różnica: przecięcia nie ciemnieją (krycie 0,09)
      ctx.beginPath();
      for (let v = Math.floor(vis.h0 / minor) * minor; v <= vis.h1 + minor; v += minor) {
        const [x] = P({ x: 0, y: 0, z: 0, [ha]: v } as Vec3);
        ctx.moveTo(x, 0); ctx.lineTo(x, H);
      }
      for (let v = Math.floor(vis.v0 / minor) * minor; v <= vis.v1 + minor; v += minor) {
        const [, y] = P({ x: 0, y: 0, z: 0, [va]: v } as Vec3);
        ctx.moveTo(0, y); ctx.lineTo(W, y);
      }
      ctx.stroke();
      ctx.restore();
    }
    ctx.lineWidth = 1; ctx.strokeStyle = COLORS.grid; ctx.font = mono(10); ctx.fillStyle = COLORS.axis;
    if (showGrid) for (let v = Math.floor(vis.h0 / step) * step; v <= vis.h1 + step; v += step) {
      const [x] = P({ x: 0, y: 0, z: 0, [ha]: v } as Vec3);
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
    }
    if (showGrid) for (let v = Math.floor(vis.v0 / step) * step; v <= vis.v1 + step; v += step) {
      const [, y] = P({ x: 0, y: 0, z: 0, [va]: v } as Vec3);
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
    }
    // siatka blednie ku brzegom, jak podłoga w 3D (rysowana jako pierwsza, więc nic innego nie ginie); opisy podziałki zostają pełne
    if (showGrid && !compact) {
      const g = ctx.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.3, W / 2, H / 2, Math.hypot(W, H) * 0.56);
      g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(1, "rgba(0,0,0,0.85)");
      ctx.save(); ctx.globalCompositeOperation = "destination-out"; ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore();
    }
    ctx.fillStyle = COLORS.opis;
    if (showGrid && !compact) {
      // telefon: w lewym górnym rogu leży skala głębokości
      const odY = W < 600 && mode === "mill" && showStock && pv.depth ? 48 : 0;
      for (let v = Math.floor(vis.h0 / step) * step; v <= vis.h1 + step; v += step) ctx.fillText(String(round(v)), P({ x: 0, y: 0, z: 0, [ha]: v } as Vec3)[0] + 2, H - 4);
      for (let v = Math.floor(vis.v0 / step) * step; v <= vis.v1 + step; v += step) { const y = P({ x: 0, y: 0, z: 0, [va]: v } as Vec3)[1] - 2; if (y > odY && y < H - 16) ctx.fillText(String(round(v)), 4, y); }
    }
    // osie zerowe
    ctx.strokeStyle = COLORS.axis;
    const [zx, zy] = P({ x: 0, y: 0, z: 0 });
    ctx.beginPath(); ctx.moveTo(zx, 0); ctx.lineTo(zx, H); ctx.moveTo(0, zy); ctx.lineTo(W, zy); ctx.stroke();
    ctx.fillStyle = COLORS.opis; ctx.font = mono(11);
    ctx.fillText(ha.toUpperCase(), W - 14, zy - 6);
    ctx.fillText(va.toUpperCase(), zx + 6, 14);

    // tokarka: oś obrotu + lustrzany zarys wałka
    if (mode === "lathe") {
      ctx.save(); ctx.strokeStyle = COLORS.center; ctx.setLineDash([8, 4, 2, 4]);
      const [, ay] = P({ x: 0, y: 0, z: 0 });
      ctx.beginPath(); ctx.moveTo(0, ay); ctx.lineTo(W, ay); ctx.stroke(); ctx.restore();
      // lustrzany tor tylko przy całym torze (w trybie „Materiał” ze śladem — dolna połowa bez linii)
      const cut = showcase || pv.path === "all" ? segments.filter((s) => s.kind !== "rapid") : [];
      ctx.save(); ctx.globalAlpha = 0.25;
      for (const sg of cut) {
        ctx.strokeStyle = COLORS[sg.kind]; ctx.lineWidth = 2; ctx.beginPath();
        const n = sg.kind === "arc" ? 48 : 1;
        const [x0, y0] = P({ ...sg.from, x: -sg.from.x }); ctx.moveTo(x0, y0);
        for (let i = 1; i <= n; i++) { const q = pointAt(sg, i / n); const [x, y] = P({ ...q, x: -q.x }); ctx.lineTo(x, y); }
        ctx.stroke();
      }
      ctx.restore();
    }

    // półfabrykat
    const cut = segments.filter((s) => s.kind !== "rapid");
    if (isCyl(setup, mode)) {
      // walec w osi X (4. oś): rzut z góry — prostokąt x0…x1 × ±R i oś obrotu
      const st = setup.stock, R = st.d / 2, x0 = -st.ox, x1 = x0 + st.len;
      const [ax, ay] = P({ x: x0, y: -R, z: 0 }); const [bx2, by2] = P({ x: x1, y: R, z: 0 });
      ctx.fillStyle = COLORS.stock; ctx.strokeStyle = COLORS.stockEdge; ctx.lineWidth = 1.5;
      ctx.fillRect(ax, by2, bx2 - ax, ay - by2); ctx.strokeRect(ax, by2, bx2 - ax, ay - by2);
      ctx.save(); ctx.strokeStyle = COLORS.center; ctx.setLineDash([8, 4, 2, 4]);
      const [, cy] = P({ x: 0, y: 0, z: 0 }); ctx.beginPath(); ctx.moveTo(ax - 10, cy); ctx.lineTo(bx2 + 10, cy); ctx.stroke(); ctx.restore();
      ctx.fillStyle = COLORS.opis; ctx.font = mono(11);
      ctx.fillText(`walec ⌀${st.d} × ${st.len} mm, oś A`, ax + 4, by2 - 6);
    } else if (!setup.stock.auto && mode === "mill") {
      const st = setup.stock;
      // jeden prostokąt na detal (G54, G55…)
      for (const b of stockBoxes(program, segments, setup)) {
        const [ax, ay] = P({ x: b.x0, y: b.y0, z: 0 }); const [bx2, by2] = P({ x: b.x1, y: b.y1, z: 0 });
        ctx.fillStyle = COLORS.stock; ctx.strokeStyle = COLORS.stockEdge; ctx.lineWidth = 1.5;
        ctx.fillRect(ax, by2, bx2 - ax, ay - by2); ctx.strokeRect(ax, by2, bx2 - ax, ay - by2);
        ctx.fillStyle = COLORS.opis; ctx.font = mono(11);
        ctx.fillText(`${st.x} × ${st.y} × ${st.z} mm`, ax + 4, by2 - 6);
      }
    } else if (cut.length && mode === "mill" && setup.stock.perWcs !== false && stockBoxes(program, segments, setup, false).length > 1) {
      for (const b of stockBoxes(program, segments, setup, false)) {
        const [x1, y1] = P({ x: b.x0, y: b.y0, z: 0 }); const [x2, y2] = P({ x: b.x1, y: b.y1, z: 0 });
        ctx.fillStyle = COLORS.stock; ctx.strokeStyle = COLORS.stockEdge;
        ctx.fillRect(x1, y2, x2 - x1, y1 - y2); ctx.strokeRect(x1, y2, x2 - x1, y1 - y2);
      }
    } else if (cut.length) {
      const b = boundsOf(cut, ha, va);
      const [x1, y1] = P({ x: 0, y: 0, z: 0, [ha]: b.minH, [va]: b.minV } as Vec3);
      const [x2, y2] = P({ x: 0, y: 0, z: 0, [ha]: b.maxH, [va]: b.maxV } as Vec3);
      ctx.fillStyle = COLORS.stock; ctx.strokeStyle = COLORS.stockEdge;
      ctx.fillRect(x1, y2, x2 - x1, y1 - y2); ctx.strokeRect(x1, y2, x2 - x1, y1 - y2);
    }

    // Zero aktywnego układu programu (gdy przesunięte względem początku kanwy): krzyżyk z etykietą.
    const st0 = activeLine !== null ? program.lines[activeLine]?.state : program.lines.at(-1)?.state;
    if (zeroMark && st0 && (!appLayout || layout.zero)) {
      const [mx, my] = P(zeroMark);
      ctx.save(); ctx.strokeStyle = COLORS.axis; ctx.fillStyle = COLORS.axis; ctx.lineWidth = 1.5; ctx.setLineDash([4, 3]);
      ctx.beginPath(); ctx.moveTo(mx - 14, my); ctx.lineTo(mx + 14, my); ctx.moveTo(mx, my - 14); ctx.lineTo(mx, my + 14); ctx.stroke();
      ctx.setLineDash([]); ctx.beginPath(); ctx.arc(mx, my, 5, 0, Math.PI * 2); ctx.stroke();
      if (!compact) { ctx.font = mono(11); ctx.fillText(`${wcsLabel(st0)} zero`, mx + 8, my - 8); }
      ctx.restore();
    }

    // Warstwa materiału: prostokąt półfabrykatu, z którego ODEJMUJEMY ślad
    // narzędzia. Dzięki temu widać, co zostało, a nie gdzie przejechał frez —
    // tak jak w symulatorach z podglądem ubytku.
    // 4/5 osi: materiał z modelu objętościowego, widziany z góry (ślad z boku i pod kątem też ubywa)
    if (multi && partSegs && showStock && mode === "mill" && !compact) {
      const key = JSON.stringify([source, kin, setup.stock, Object.entries(setup.tools).map(([n, t]) => [n, t.kind, t.d, t.corner, t.len, t.angle])]);
      let v = vox2d.current;
      if (!v || v.key !== key || progress < v.progress) {
        const box = unionBox(stockBoxes(program, segments, setup));
        if (box) { const meta = voxMeta(box, 120_000); v = { key, f: voxInit(meta, box), meta, top: box.top, bottom: box.bottom, progress: 0, img: null, imgAt: -1 }; }
        else v = null;
      }
      vox2d.current = v;
      if (v) {
        if (progress > v.progress) { voxCarve(v.f, v.meta, partSegs, lengths, program, setup, v.progress, progress, new Set()); v.progress = progress; }
        if (!v.img || v.imgAt !== v.progress) {
          const t = voxTopImage(v.f, v.meta, v.top, v.bottom);
          const c = v.img ?? document.createElement("canvas");
          c.width = t.w; c.height = t.h;
          c.getContext("2d")?.putImageData(new ImageData(t.data, t.w, t.h), 0, 0);
          v.img = c; v.imgAt = v.progress;
        }
        const m = v.meta;
        const [ax, ay] = P({ x: m.x0 - m.h / 2, y: m.y0 - m.h / 2, z: 0 });
        const [bx, by] = P({ x: m.x0 + (m.nx - 0.5) * m.h, y: m.y0 + (m.ny - 0.5) * m.h, z: 0 });
        ctx.save(); ctx.imageSmoothingEnabled = true;
        ctx.drawImage(v.img, Math.min(ax, bx), Math.min(ay, by), Math.abs(bx - ax), Math.abs(by - ay));
        ctx.restore();
      }
    }
    if (showStock && mode === "mill" && !isLatheTool(activeTool.kind) && !compact && !isCyl(setup, mode) && !multi) {
      const boxes = stockBoxes(program, segments, setup);
      if (boxes.length) {
        // Warstwa materiału: jedna kanwa na komponent, wycinana przyrostowo. W kolejnej klatce odtwarzania
        // dochodzi tylko ślad od poprzedniego postępu do bieżącego (wycięcie jest nieodwracalne i powtórne
        // wycięcie tego samego miejsca nic nie zmienia). Od zera — przy zmianie programu, ustawień, kadru,
        // rozmiaru albo cofnięciu postępu. Wcześniej: nowa kanwa i cały ślad od początku w każdej klatce.
        const layer = layerRef.current ?? (layerRef.current = document.createElement("canvas"));
        const lx = layer.getContext("2d");
        if (lx) {
          const rects = boxes.map((box) => { const [mx0, my0] = P({ x: box.x0, y: box.y0, z: 0 }); const [mx1, my1] = P({ x: box.x1, y: box.y1, z: 0 }); return [Math.min(mx0, mx1), Math.min(my0, my1), Math.abs(mx1 - mx0), Math.abs(my1 - my0)] as const; });
          const depth = pv.depth;
          const lkey = `${cv.width}x${cv.height}|${dpr}|${scale}|${ox}|${oy}|${mode}|${depth}|${light}|${rects.map((r) => r.join(",")).join(";")}`;
          const prev = layerState.current;
          const fresh = !prev || prev.key !== lkey || prev.segs !== segments || prev.setup !== setup || prev.program !== program || progress < prev.progress
            || layer.width !== cv.width || layer.height !== cv.height;
          const from = fresh ? 0 : prev.progress;
          if (fresh) {
            if (layer.width !== cv.width || layer.height !== cv.height) { layer.width = cv.width; layer.height = cv.height; }
            else { lx.setTransform(1, 0, 0, 1, 0, 0); lx.globalCompositeOperation = "source-over"; lx.clearRect(0, 0, layer.width, layer.height); }
            lx.setTransform(dpr, 0, 0, dpr, 0, 0);
            lx.globalCompositeOperation = "source-over";
            // cieniowanie głębokości: nieprzezroczysta powierzchnia (krycie przy nakładaniu na podgląd); bez — półprzezroczysty prostokąt
            lx.fillStyle = depth ? `rgb(${(light ? DEPTH_TOP_LIGHT : DEPTH_TOP).join(",")})` : COLORS.flat;
            for (const r of rects) lx.fillRect(...r);
          }

          // Wycięcie śladu narzędzia (od `from` do `progress`). Ruch nad materiałem nic nie zbiera.
          // Cieniowanie: ślad w barwie głębokości dna (koniec narzędzia), nakładany trybem „darken” —
          // zostaje najgłębsze przejście; na wylot — wycięcie do tła. Bez cieniowania — zdjęty materiał znika.
          // Uproszczenie: płaskie dno o szerokości średnicy skrawającej (frez kulisty i fazowy — jak walcowy).
          lx.setTransform(dpr, 0, 0, dpr, 0, 0);
          lx.lineCap = "round"; lx.lineJoin = "round";
          const pieces = (sg: Segment, d0: number, d1: number, box: { top: number; bottom: number }, deep: number) => {
            // podział wzdłuż Z tylko tam, gdzie zmienia się barwa głębokości (program z CAM: krótkie odcinki, 1 kawałek)
            const za = pointAt(sg, d0).z, zb = pointAt(sg, d1).z, dz = Math.abs(zb - za);
            const zSteps = depth && dz > 1e-6 && depthShade(za, box.top, box.bottom, deep, light) !== depthShade(zb, box.top, box.bottom, deep, light)
              ? Math.min(32, Math.max(2, Math.ceil(dz / 0.5))) : 1;
            // od początku odcinka — jak dotąd (40 kroków na łuk); dokładany kawałek — proporcjonalnie mniej
            const arcSteps = sg.kind === "arc" ? (d0 === 0 ? 40 : Math.max(1, Math.ceil(40 * (d1 - d0)))) : 1;
            return Math.max(zSteps, arcSteps);
          };
          const deeps = boxes.map((box) => deepestCut(cutZs, box.top, box.bottom));
          boxes.forEach((box, bi) => {
            const r = rects[bi];
            lx.save();
            lx.beginPath(); lx.rect(...r); lx.clip();
            for (const { i, d0, d1 } of carveRange(lengths, from, progress)) {
              const sg = segments[i];
              if (sg.kind === "rapid") continue;
              const tl = toolOf(setup, stateOf(program, sg)?.tool ?? null, mode);
              lx.lineWidth = Math.max(1.5, cuttingRadius(tl) * 2 * scale);
              const n = pieces(sg, d0, d1, box, deeps[bi]);
              // kolejne kawałki o tej samej barwie — jedna ścieżka (jak dotąd: jedna na odcinek)
              let style: string | null = null;
              const flush = () => { if (style !== null) lx.stroke(); style = null; };
              for (let k = 0; k < n; k++) {
                const a = pointAt(sg, d0 + (k / n) * (d1 - d0)), b = pointAt(sg, d0 + ((k + 1) / n) * (d1 - d0));
                const shade = depthShade(Math.min(a.z, b.z), box.top, box.bottom, deeps[bi], light);
                if (shade === null) { flush(); continue; }
                const st = !depth || shade === "through" ? "out" : shade;
                const [sx, sy] = P(a), [ex, ey] = P(b);
                if (st !== style) {
                  flush();
                  if (st === "out") { lx.globalCompositeOperation = "destination-out"; lx.strokeStyle = "#000"; }
                  else { lx.globalCompositeOperation = "darken"; lx.strokeStyle = st; }
                  style = st; lx.beginPath(); lx.moveTo(sx, sy);
                }
                lx.lineTo(ex, ey);
              }
              flush();
            }
            lx.restore();
          });
          layerState.current = { key: lkey, segs: segments, setup, program, progress };

          ctx.save();
          if (pv.depth) ctx.globalAlpha = light ? 0.86 : 0.7;
          ctx.drawImage(layer, 0, 0, W, H);
          ctx.restore();

          // obrys półfabrykatu — granica materiału pozostaje czytelna
          ctx.save();
          ctx.strokeStyle = COLORS.frame; ctx.lineWidth = 1.2;
          for (const r of rects) ctx.strokeRect(...r);
          ctx.restore();

          // skala głębokości (prawy górny róg): góra półfabrykatu → dół
          if (depth) {
            const b0 = boxes[0], lw = 96, lh = 6, lxp = W < 600 && hudHtml ? 14 : W - lw - 14, lyp = 22; // telefon: z lewej (z prawej przyciski widoku), chyba że tam tabelka
            ctx.save();
            ctx.globalAlpha = 0.85;
            const gr = ctx.createLinearGradient(lxp, 0, lxp + lw, 0);
            gr.addColorStop(0, `rgb(${(light ? DEPTH_TOP_LIGHT : DEPTH_TOP).join(",")})`); gr.addColorStop(1, `rgb(${(light ? DEPTH_DEEP_LIGHT : DEPTH_DEEP).join(",")})`);
            ctx.fillStyle = gr; ctx.fillRect(lxp, lyp, lw, lh);
            ctx.strokeStyle = COLORS.frame; ctx.lineWidth = 1; ctx.strokeRect(lxp + 0.5, lyp + 0.5, lw - 1, lh - 1);
            ctx.globalAlpha = 1; ctx.fillStyle = COLORS.opis; ctx.font = mono(10);
            ctx.fillText("GŁĘBOKOŚĆ", lxp, lyp - 5);
            ctx.fillText(`Z${round(b0.top)}`, lxp, lyp + lh + 12);
            const zb = `Z${round(deeps[0])}`; ctx.fillText(zb, lxp + lw - ctx.measureText(zb).width, lyp + lh + 12);
            ctx.restore();
          }
        }
      }
    }

    // tokarka: przekrój pręta — to, co zostało po dotychczasowych ruchach
    if (mode === "lathe" && showStock && !compact) {
      const pr = latheProfileCached(latheCache, program, segments, lengths, progress, setup);
      if (pr) {
        const n = pr.rout.length - 1;
        const every = Math.max(1, Math.floor(n / 1200));
        const halves = showcase ? [1] : [1, -1];
        for (const sgn of halves) {
          ctx.beginPath();
          for (let k = 0; k <= n; k += every) { const [x, y] = P({ x: sgn * pr.rout[k], y: 0, z: pr.z0 + k * pr.dz }); if (k) ctx.lineTo(x, y); else ctx.moveTo(x, y); }
          { const [x, y] = P({ x: sgn * pr.rout[n], y: 0, z: pr.z1 }); ctx.lineTo(x, y); }
          for (let k = n; k >= 0; k -= every) { const [x, y] = P({ x: sgn * pr.rin[k], y: 0, z: pr.z0 + k * pr.dz }); ctx.lineTo(x, y); }
          { const [x, y] = P({ x: sgn * pr.rin[0], y: 0, z: pr.z0 }); ctx.lineTo(x, y); }
          ctx.closePath();
          // blik w poprzek osi, jak na walcu oświetlonym z góry; dolna połowa to odbicie przekroju, więc bledsza
          const [, yo] = P({ x: 0, y: 0, z: 0 }), [, yr] = P({ x: sgn * pr.R0, y: 0, z: 0 }), gr = ctx.createLinearGradient(0, yr, 0, yo);
          (sgn > 0 ? [0.55, 0.9, 1, 0.8] : [0.5, 0.42, 0.36, 0.34]).forEach((a, q) => gr.addColorStop([0, 0.3, 0.45, 1][q], `rgba(${COLORS.metal},${a * (light ? 0.95 : 0.5)})`));
          ctx.fillStyle = gr;
          ctx.strokeStyle = sgn > 0 ? COLORS.latheEdge : COLORS.latheEdgeIn;
          ctx.lineWidth = 1.2;
          ctx.fill(); ctx.stroke();
        }
        // uchwyt: szczęki za końcem wysięgu, po obu stronach osi
        const ch = latheChuck(pr, segments, setup.stock.auto);
        ctx.save();
        for (const sgn of halves) {
          const [ax, ay] = P({ x: sgn * ch.R0, y: 0, z: ch.zFace - ch.jawLen }), [bx, by] = P({ x: sgn * ch.jawR, y: 0, z: ch.zFace });
          ctx.fillStyle = COLORS.chuckFill; ctx.strokeStyle = COLORS.chuckEdge; ctx.lineWidth = 1.2;
          ctx.fillRect(Math.min(ax, bx), Math.min(ay, by), Math.abs(bx - ax), Math.abs(by - ay));
          ctx.strokeRect(Math.min(ax, bx), Math.min(ay, by), Math.abs(bx - ax), Math.abs(by - ay));
        }
        { const [lx, ly] = P({ x: ch.jawR, y: 0, z: ch.zFace - ch.jawLen }); ctx.fillStyle = COLORS.label; ctx.font = mono(10); ctx.fillText("szczęki", lx, ly - 4); }
        ctx.restore();
      }
    }

    // tokarka: ślad naroża płytki — obwiednia promienia rε wokół toru środka naroża.
    // Jej krawędź od strony materiału to kontur, który nóż naprawdę zostawia.
    // Tylko przy całym torze (tryb „Tor”, lekcje); przy śladzie i czystym widoku to, co nóż zostawia, pokazuje przekrój pręta.
    if (mode === "lathe" && !compact && (showcase || pv.path === "all")) {
      // Jedna ścieżka dla ciągłych odcinków — półprzezroczysty pas nie ciemnieje na złączeniach.
      let accN = 0, open = false, lastR = 0, last: Vec3 | null = null;
      ctx.save();
      ctx.lineCap = "round"; ctx.lineJoin = "round";
      ctx.strokeStyle = COLORS.trace;
      const flush = () => { if (open) ctx.stroke(); open = false; };
      segments.forEach((sg, i) => {
        const len = lengths[i];
        const done = Math.min(1, Math.max(0, (progress - accN) / (len || 1)));
        accN += len;
        const nose = sg.kind === "rapid" || sg.kind === "dwell" || done <= 0 ? null
          : noseOf(toolOf(setup, stateOf(program, sg)?.tool ?? null, mode));
        if (!nose) { flush(); last = null; return; }
        const cont = open && last && lastR === nose.r && Math.hypot(sg.from.x - last.x, sg.from.z - last.z) < 1e-6;
        if (!cont) {
          flush();
          ctx.lineWidth = Math.max(1.5, 2 * nose.r * scale);
          ctx.beginPath(); open = true; lastR = nose.r;
          const [x0, y0] = P({ ...sg.from, z: sg.from.z - nose.tz, x: sg.from.x - nose.tx }); ctx.moveTo(x0, y0);
        }
        const n = sg.kind === "arc" ? 24 : 1;
        for (let k = 1; k <= n; k++) {
          const q = pointAt(sg, (k / n) * done);
          const [x, y] = P({ ...q, z: q.z - nose.tz, x: q.x - nose.tx });
          ctx.lineTo(x, y);
        }
        last = done >= 1 ? sg.to : null;
      });
      flush();
      ctx.restore();
    }

    // przy podglądzie korekcji: kontur z programu jako cienka linia przerywana
    // (w trybie „Materiał” tylko przy całym torze — przy śladzie i czystym widoku kontur programu by zaśmiecał)
    if (showComp && comp.active && !compact && !multi && (!pv.stock || pv.path === "all")) {
      ctx.save(); ctx.setLineDash([5, 4]); ctx.strokeStyle = COLORS.dashLight; ctx.lineWidth = 1.2;
      program.segments.forEach((sg) => {
        if (sg.kind === "rapid" || sg.kind === "dwell") return;
        const n = sg.kind === "arc" ? 32 : 1;
        ctx.beginPath();
        for (let k = 0; k <= n; k++) { const [x, y] = P(pointAt(sg, k / n)); if (k) ctx.lineTo(x, y); else ctx.moveTo(x, y); }
        ctx.stroke();
      });
      ctx.restore();
    }

    // wzorzec z zadania: tor roboczy rozwiązania jako przerywana linia pod torem użytkownika
    // Cel zadania (V5): obszar obróbki wzorca jako cień — szerokość freza wzorca, jedna ścieżka na promień,
    // więc nakładające się przejścia nie ciemnieją i nie widać kolejności ruchów. Dokładny tor — przełącznik „Wzorzec”.
    if (refSegments && refProgram && mode === "mill" && !compact && !showcase) {
      const top = stockBox?.length ? Math.max(...stockBox.map((b) => b.top)) : Infinity;
      const byR = new Map<number, Path2D>();
      for (const sg of refSegments) {
        if (Math.min(sg.from.z, sg.to.z) >= top - 0.01) continue; // nad materiałem nic nie zbiera
        const r = cuttingRadius(toolOf(setup, stateOf(refProgram, sg)?.tool ?? null, mode));
        const path = byR.get(r) ?? (byR.set(r, new Path2D()), byR.get(r)!);
        const n = sg.kind === "arc" ? 48 : 1;
        const [x0, y0] = P(sg.from); path.moveTo(x0, y0);
        for (let i = 1; i <= n; i++) { const [x, y] = P(pointAt(sg, i / n)); path.lineTo(x, y); }
      }
      ctx.save(); ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.strokeStyle = COLORS.refGhost;
      for (const [r, path] of byR) { ctx.lineWidth = Math.max(2, 2 * r * scale); ctx.stroke(path); }
      // opis pod skalą głębokości (prawy górny róg; telefon z tabelką — z lewej)
      if (byR.size) {
        const lx0 = W < 600 && hudHtml ? 14 : W - 110, ly0 = 60;
        ctx.fillStyle = COLORS.refFill; ctx.fillRect(lx0, ly0 - 7, 14, 8);
        ctx.fillStyle = COLORS.axis; ctx.font = mono(10); ctx.fillText("CEL ZADANIA", lx0 + 20, ly0);
      }
      ctx.restore();
    }
    if (showRef && refSegments) {
      ctx.save(); ctx.setLineDash([5, 4]); ctx.lineWidth = 1.4;
      for (const sg of refSegments) { ctx.strokeStyle = COLORS.ref; drawSeg(ctx, sg, P, 1, 0.9); }
      ctx.restore();
    }
    // ścieżka
    const bare = compact || showcase;
    // gęsty program (z CAM): tor przygaszony, żeby było widać materiał
    const dense = segments.length > 2500;
    // Tor wg ustawień warstw: cały / wykonany / ślad za narzędziem / bieżące narzędzie / brak.
    // Widok pokazowy i miniatury — zawsze cały tor w kolorach ruchów.
    const pmode: PathMode = bare ? "all" : pv.path;
    const byTool = !bare && pv.color === "tool";
    if (pmode !== "none") {
      const toolAt = (i: number) => stateOf(program, segments[i])?.tool ?? null;
      const span: Span | null = pmode === "tool" ? toolSpanAt(lengths, toolAt, progress) : null;
      const win = pathWindow(pmode, progress, total, span);
      const colorOf = (i: number) => (byTool && segments[i].kind !== "rapid" ? toolColor(toolAt(i), light) : undefined);
      const visible = (sg: Segment) => sg.kind !== "dwell" && (showRapid || sg.kind !== "rapid");
      // Przygaszony tor nie zmienia się w trakcie odtwarzania: rysujemy go raz na osobną kanwę
      // i w kolejnych klatkach tylko ją nakładamy. Nowa warstwa przy zmianie programu, kadru, rozmiaru, ustawień.
      if (win.ghost) {
        const ghostKey = `${cv.width}x${cv.height}|${dpr}|${scale}|${ox}|${oy}|${showcase}|${dense}|${showRapid}|${byTool}|${win.ghost.join(",")}`;
        let g = ghostRef.current;
        if (!g || g.key !== ghostKey || g.segs !== segments) {
          const c = g?.canvas ?? document.createElement("canvas");
          c.width = cv.width; c.height = cv.height;
          const gx = c.getContext("2d");
          if (gx) {
            gx.scale(dpr, dpr);
            let s0 = 0;
            segments.forEach((sg, i) => {
              const part = segPart(s0, lengths[i], win.ghost!); s0 += lengths[i];
              if (part && visible(sg)) drawSegPart(gx, sg, P, part[0], part[1], showcase ? 0.32 : dense ? 0.1 : 0.34, showcase, colorOf(i));
            });
          }
          g = ghostRef.current = { key: ghostKey, segs: segments, canvas: c };
        }
        ctx.drawImage(g.canvas, 0, 0, W, H);
      }
      let s0 = 0;
      segments.forEach((sg, i) => {
        const len = lengths[i];
        if (sg.kind === "dwell") { if (pmode === "all") drawDwell(ctx, sg, P, Math.min(1, Math.max(0, (progress - s0) / (len || 1))), bare, W, H); s0 += len; return; }
        const part = win.done ? segPart(s0, len, win.done) : null;
        const end = s0 + (part ? part[1] : 0) * len;
        s0 += len;
        if (!part || !visible(sg) || !win.done) return;
        // ślad za narzędziem wygasa ku tyłowi: starsza część — słabiej
        const fade = pmode === "tail" ? 0.3 + 0.7 * Math.min(1, Math.max(0, (end - win.done[0]) / Math.max(1e-6, win.done[1] - win.done[0]))) : 1;
        drawSegPart(ctx, sg, P, part[0], part[1], (dense ? 0.4 : 1) * fade, showcase, colorOf(i));
      });
    }

    // zakres obróbki (bounding box ruchów roboczych)
    if (cut.length && !bare && pv.path === "all") {
      const bb = boundsOf(cut, ha, va);
      const [bx1, by1] = P({ x: 0, y: 0, z: 0, [ha]: bb.minH, [va]: bb.minV } as Vec3);
      const [bx2, by2] = P({ x: 0, y: 0, z: 0, [ha]: bb.maxH, [va]: bb.maxV } as Vec3);
      ctx.save(); ctx.strokeStyle = COLORS.faint; ctx.setLineDash([2, 4]); ctx.lineWidth = 1;
      ctx.strokeRect(bx1, by2, bx2 - bx1, by1 - by2); ctx.restore();
    }

    // punkty charakterystyczne toru z podpisem współrzędnych (tryb pokazowy)
    if (showcase && !compact) {
      ctx.save();
      ctx.font = mono(10.5);
      const shown = new Set<string>();
      const placed: [number, number][] = [];
      let accP = 0;
      segments.forEach((sg, i) => {
        const len = lengths[i];
        const done = Math.min(1, Math.max(0, (progress - accP) / (len || 1)));
        accP += len;
        if (done < 1 || sg.kind === "rapid") return;
        const key = `${Math.round(sg.to.x)}:${Math.round(sg.to.y)}`;
        if (shown.has(key)) return;
        shown.add(key);
        const [px, py] = P(sg.to);
        ctx.fillStyle = COLORS.hudText;
        ctx.beginPath(); ctx.arc(px, py, 2.6, 0, Math.PI * 2); ctx.fill();
        // podpis tylko tam, gdzie nie nachodzi na poprzedni
        if (placed.some(([qx, qy]) => Math.abs(qx - px) < 70 && Math.abs(qy - py) < 13)) return;
        placed.push([px, py]);
        const label = mode === "lathe"
          ? `X${fmt(sg.to.x * 2)} Z${fmt(sg.to.z)}`
          : `X${fmt(sg.to.x)} Y${fmt(sg.to.y)}`;
        ctx.fillStyle = COLORS.hudMuted;
        ctx.fillText(label, px + 6, py - 5);
      });
      ctx.restore();
    }

    // znacznik zera detalu
    {
      // Celownik zera detalu: okrąg z krzyżem i zaczernionymi ćwiartkami —
      // oznaczenie stosowane na rysunkach warsztatowych.
      const [oxp, oyp] = P({ x: 0, y: 0, z: 0 });
      const r = 9;
      ctx.save();
      ctx.strokeStyle = COLORS.zero; ctx.fillStyle = COLORS.zero; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.arc(oxp, oyp, r, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(oxp, oyp); ctx.arc(oxp, oyp, r, 0, Math.PI / 2); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(oxp, oyp); ctx.arc(oxp, oyp, r, Math.PI, Math.PI * 1.5); ctx.closePath(); ctx.fill();
      ctx.beginPath();
      ctx.moveTo(oxp - r - 6, oyp); ctx.lineTo(oxp + r + 6, oyp);
      ctx.moveTo(oxp, oyp - r - 6); ctx.lineTo(oxp, oyp + r + 6);
      ctx.stroke();
      ctx.font = mono(10);
      ctx.fillText(mode === "lathe" ? "X0 Z0" : "X0 Y0", oxp + r + 8, oyp + r + 7);
      ctx.restore();
    }

    // protokół zadania: brakujący fragment wymaganego toru (gruba linia) i tor poza wymaganym (przerywana)
    if (deviation && mode === "mill" && !compact && !showcase) {
      ctx.save(); ctx.lineCap = "round"; ctx.lineJoin = "round";
      const poly = (pts: Vec3[]) => { ctx.beginPath(); pts.forEach((q, i) => { const [x, y] = P(q); if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y); }); ctx.stroke(); };
      ctx.strokeStyle = COLORS.devMiss; ctx.lineWidth = 4; ctx.globalAlpha = 0.9;
      for (const r of deviation.miss) if (r.length > 1) poly(r);
      ctx.strokeStyle = COLORS.devOut; ctx.lineWidth = 2; ctx.setLineDash([6, 5]); ctx.globalAlpha = 1;
      for (const r of deviation.out) if (r.length > 1) poly(r);
      ctx.restore();
    }
    // kolizje na przejechanej drodze: pas szerokości narzędzia od pierwszego styku do końca styku
    if (!compact && !showcase) for (const k of styki) {
      if (k.rodzaj === "ostrze" || k.od > progress + 1e-3) continue;
      const u = k.do > k.od ? Math.min(1, (progress - k.od) / (k.do - k.od)) : 1, [ax, ay] = P(k.a), [bx, by] = P({ x: k.a.x + (k.b.x - k.a.x) * u, y: k.a.y + (k.b.y - k.a.y) * u, z: k.a.z + (k.b.z - k.a.z) * u });
      ctx.save(); ctx.lineCap = "round"; ctx.strokeStyle = k.level === "error" ? COLORS.devMiss : COLORS.rapid; ctx.globalAlpha = 0.42; ctx.lineWidth = Math.max(7, mode === "mill" ? 2 * k.r * scale : 7);
      ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx + 0.01, by); ctx.stroke(); ctx.restore();
    }
    // narzędzie
    const [tx, ty] = P(currentPos);
    // Narzędzie: obrys o rzeczywistej średnicy plus krzyż w osi wrzeciona.
    const rPx = mode === "mill" && !isLatheTool(activeTool.kind) ? Math.max(4, cuttingRadius(activeTool) * scale) : 6;
    ctx.save();
    if (mode === "lathe" && !compact) {
      // Nóż tokarski: płytka w oprawce, ułożona wg kąta przystawienia; krzyż w punkcie P.
      const o = latheOutline(activeTool);
      const poly = (pts: [number, number][], fill: string, stroke: string) => {
        ctx.beginPath();
        pts.forEach(([dz, dx], k) => { const [x, y] = P({ ...currentPos, z: currentPos.z + dz, x: currentPos.x + dx }); if (k) ctx.lineTo(x, y); else ctx.moveTo(x, y); });
        ctx.closePath(); ctx.fillStyle = fill; ctx.fill(); ctx.strokeStyle = stroke; ctx.lineWidth = 1.2; ctx.stroke();
      };
      const trzonek = o.body ?? o.holder;
      if (trzonek) poly(trzonek, COLORS.holderFill, COLORS.holderEdge);
      poly(o.insert, COLORS.insertFill, COLORS.insertEdge);
    } else {
      const nose = mode === "lathe" ? noseOf(activeTool) : null;
      const [ncx, ncy] = nose ? P({ ...currentPos, z: currentPos.z - nose.tz, x: currentPos.x - nose.tx }) : [tx, ty];
      const nR = nose ? Math.max(2.5, nose.r * scale) : rPx;
      ctx.fillStyle = COLORS.toolFill;
      ctx.beginPath(); ctx.arc(ncx, ncy, nR, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = COLORS.tool; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(ncx, ncy, nR, 0, Math.PI * 2); ctx.stroke();
    }
    ctx.restore();
    ctx.beginPath(); ctx.moveTo(tx - 10, ty); ctx.lineTo(tx + 10, ty); ctx.moveTo(tx, ty - 10); ctx.lineTo(tx, ty + 10); ctx.stroke();

    // pomiary: wymiary jak na rysunku (żółte); ostatni z opisem szczegółów, podgląd pod kursorem
    if (!bare && (meas.length || pending || (measure && hover))) {
      const Q = (p: Pt2) => P({ x: 0, y: 0, z: 0, [ha]: p[0], [va]: p[1] } as Vec3);
      meas.forEach((m, i) => drawMeas(ctx, m, Q, W, H, mode, 1, i === meas.length - 1 && !pending));
      for (const e of picks) drawEnt(ctx, e, Q);
      if (measure && hover) {
        if (placing) drawMeas(ctx, placeLin(placing[0], placing[1], hover.cur), Q, W, H, mode, 0.8);
        else if (hover.e) {
          drawEnt(ctx, hover.e, Q, 0.65);
          if (picks.length === 1) { const r = measOf(mTool, picks[0], hover.e); if (r && !("place" in r)) drawMeas(ctx, r, Q, W, H, mode, 0.6); }
          else if (mTool === "dia" && hover.e.t === "c") drawMeas(ctx, radOf(hover.e), Q, W, H, mode, 0.55, false);
        }
      }
    }

    // celownik sondy pod palcem
    if (probe && !bare) {
      ctx.save();
      ctx.strokeStyle = COLORS.probe; ctx.lineWidth = 1;
      ctx.setLineDash([3, 3]);
      ctx.beginPath(); ctx.moveTo(probe.px, 0); ctx.lineTo(probe.px, H); ctx.moveTo(0, probe.py); ctx.lineTo(W, probe.py); ctx.stroke();
      ctx.setLineDash([]);
      ctx.beginPath(); ctx.arc(probe.px, probe.py, 4, 0, Math.PI * 2); ctx.strokeStyle = COLORS.probeDot; ctx.stroke();
      const label = mode === "mill"
        ? `X ${probe.h.toFixed(2)}  Y ${probe.v.toFixed(2)}`
        : `Z ${probe.h.toFixed(2)}  X ${(probe.v * 2).toFixed(2)}⌀`;
      ctx.font = mono(11);
      const w = ctx.measureText(label).width + 12;
      const bx = Math.min(W - w - 4, probe.px + 10), by = Math.max(16, probe.py - 10);
      ctx.fillStyle = COLORS.hudBg; ctx.fillRect(bx, by - 13, w, 18);
      ctx.fillStyle = COLORS.probeDot; ctx.fillText(label, bx + 6, by);
      ctx.restore();
    }

    // HUD: współrzędne, aktywna linia, narzędzie (na komputerze zastępuje go tabelka nad podglądem)
    if (!bare && !hudHtml) {
      const L = activeLine !== null ? program.lines[activeLine] : null;
      const rows = [
        mode === "mill"
          ? `X ${fmt(currentPos.x)}  Y ${fmt(currentPos.y)}  Z ${fmt(currentPos.z)}`
          : `${opisX(currentPos.x, mode)}  Z ${fmt(currentPos.z)}`,
        ...(opisRef(segments[segIdx]) ? [opisRef(segments[segIdx])!] : []),
        `${slowoT(activeToolNo, mode)}  ${TOOL_LABEL[activeTool.kind]}${isLatheTool(activeTool.kind) ? ` rε${activeTool.d}` : ` ⌀${activeTool.d}`}${activeTool.tiltA || activeTool.tiltB ? `  A${activeTool.tiltA}° B${activeTool.tiltB}°` : ""}`,
        L ? `linia ${L.index + 1}: ${(L.raw.trim() || "—").slice(0, 34)}` : "koniec programu",
      ];
      ctx.save();
      ctx.font = mono(11);
      const wMax = Math.max(...rows.map((r) => ctx.measureText(r).width));
      ctx.fillStyle = COLORS.hudBg2;
      ctx.fillRect(8, 8, wMax + 16, rows.length * 15 + 10);
      rows.forEach((r, i) => {
        ctx.fillStyle = i === 0 ? COLORS.dro0 : i === 1 ? COLORS.dro1 : COLORS.dro2;
        ctx.fillText(r, 16, 24 + i * 15);
      });
      ctx.restore();
    }

  }, [light, program, segments, segIdx, progress, lengths, total, mode, compact, showcase, currentPos, setup, styki, activeTool, activeLine, activeToolNo, probe, resizeTick, fs, showStock, comp, showComp, latheStockBox, appLayout, layout.hud, layout.zero, showRef, refSegments, refProgram, deviation, stockBox, zeroMark, viewBounds, multi, partSegs, kin, source, showPath, showRapid, showGrid, pv, cutZs, zoom, meas, picks, placing, pending, hover, measure, mTool]);

  /** Bieżący punkt we współrzędnych programu (po odjęciu przesunięć układu i obrotu). */
  const progPos = st ? inverseFrames(currentPos, st) : currentPos;
  const offsetActive = !!zeroMark;
  // obroty: przy G96 z bieżącej średnicy; w bloku G00 sterowanie liczy je dla punktu końcowego (FANUC)
  const curSeg = activeLine === motionLine ? segments[segIdx] : undefined;
  const obr = st ? opisObrotow(obroty(st, curSeg?.kind === "rapid" ? inverseFrames(curSeg.to, st).x : progPos.x), st.units) : null;
  const obrWiersze = obr ? wierszeObrotow(obr) : ["n —"];
  const sTekst = mode === "lathe" ? obrWiersze : [st?.css != null ? `S ${st.css}` : st?.spindle != null ? `S ${st.spindle}` : "S --"];
  const tSlowo = slowoT(activeToolNo, mode), xTekst = opisX(currentPos.x, mode), refTekst = opisRef(segments[segIdx]), wrzTekst = opisWrz(segments[segIdx], progress >= marks[segIdx + 1] - 1e-9);

  const readProbe = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const m = mapRef.current; if (!m) return;
    const r = e.currentTarget.getBoundingClientRect();
    const px = e.clientX - r.left, py = e.clientY - r.top;
    const [h, v] = m.inv(px, py);
    setProbe({ h, v, px, py });
  };

  /** Opcja „klik w linię”: symulacja staje po wykonaniu klikniętej linii (narzędzie w jej punkcie końcowym). */
  const jumpToLine = (idx: number) => { userPlay(false); setProgress(progressAfterLine(segments, lengths, idx)); };
  const jumpOn = appLayout ? layout.jump : jumpLocal;
  const setJump = (v: boolean) => (appLayout ? setLayout({ jump: v }) : setJumpLocal(v));
  const onLineClick = jumpOn ? jumpToLine : undefined;

  // ---- widok 2D: powiększanie, przesuwanie, pomiary ----
  const zoomable = !compact && !showcase && !isCyl(setup, mode);
  const [ha2, va2] = mode === "mill" ? (["x", "y"] as const) : (["z", "x"] as const);
  const geo = useMemo(() => {
    if (!measure || !zoomable) return null;
    const boxes = mode === "mill" && !setup.stock.auto ? stockBoxes(program, segments, setup) : [];
    return buildGeo(segments, ha2, va2, boxes);
  }, [measure, zoomable, segments, ha2, va2, mode, program, setup]);
  const zoomAt = useCallback((sx: number, sy: number, f: number) => {
    setZoom((z) => {
      const k = Math.min(ZMAX, Math.max(ZMIN, z.k * f)), r = k / z.k;
      return { k, tx: sx - (sx - z.tx) * r, ty: sy - (sy - z.ty) * r };
    });
  }, []);
  const zoomBtn = (f: number) => {
    const cv = fs ? fsCanvasRef.current : canvasRef.current; if (!cv) return;
    zoomAt(cv.clientWidth / 2, cv.clientHeight / 2, f);
  };
  // kółko myszy: na stronie symulatora i w pełnym ekranie zawsze, w lekcjach z Ctrl (nie zabiera przewijania strony)
  useEffect(() => {
    if (!zoomable) return;
    const els = [canvasRef.current, fsCanvasRef.current].filter((x): x is HTMLCanvasElement => !!x);
    const onWheel = (e: WheelEvent) => {
      if (!(appLayout || fs || e.ctrlKey || e.metaKey)) return;
      e.preventDefault();
      const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
      zoomAt(e.clientX - r.left, e.clientY - r.top, Math.exp(-e.deltaY * (e.deltaMode === 1 ? 0.05 : 0.0015)));
    };
    for (const el of els) el.addEventListener("wheel", onWheel, { passive: false });
    return () => { for (const el of els) el.removeEventListener("wheel", onWheel); };
  }, [zoomable, appLayout, fs, view, zoomAt]);
  /** Element pod kursorem (punkt, linia, okrąg — zależnie od narzędzia) i położenie kursora w mm. */
  const measAt = (x: number, y: number) => {
    const m = mapRef.current; if (!m?.s) return null;
    const [h, v] = m.inv(x, y);
    return { e: geo && !placing ? pickEnt(geo, mTool, h, v, 10 / m.s) : null, cur: [h, v] as Pt2 };
  };
  const pushMeas = (m: Meas2) => setMeas((ms) => [...ms.slice(-7), m]);
  const pickMeas = (x: number, y: number) => {
    const hit = measAt(x, y); if (!hit) return;
    if (placing) { pushMeas(placeLin(placing[0], placing[1], hit.cur)); setPlacing(null); return; }
    const e = hit.e; if (!e) return;
    if (mTool === "dia") { if (e.t === "c") pushMeas(radOf(e)); return; }
    if (mTool === "ang" && e.t !== "l") return;
    if (!picks.length) { setPicks([e]); return; }
    const r = measOf(mTool, picks[0], e);
    setPicks([]);
    if (!r) return;
    if ("place" in r) { setPlacing(r.place); setHover({ e: null, cur: hit.cur }); return; }
    pushMeas(r);
  };
  const cancelMeas = () => { setPicks([]); setPlacing(null); };
  // Esc przerywa wskazywanie
  useEffect(() => {
    if (!measure) return;
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") { setPicks([]); setPlacing(null); } };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [measure]);
  const local = (e: React.PointerEvent<HTMLCanvasElement>) => { const r = e.currentTarget.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
  // Mysz: przeciąganie przesuwa, najechanie pokazuje współrzędne. Palec: dwa palce — szczypanie i przesuwanie;
  // jeden — współrzędne pod palcem, a po powiększeniu albo w trybie pomiaru przesuwa widok. Stuknięcie w trybie pomiaru — punkt.
  const canvasEvents = {
    onPointerDown: (e: React.PointerEvent<HTMLCanvasElement>) => {
      if (compact) return;
      e.currentTarget.setPointerCapture(e.pointerId);
      const g = gest.current, p = local(e);
      g.pts.set(e.pointerId, p);
      if (g.pts.size === 2 && zoomable) {
        const [a, b] = [...g.pts.values()];
        g.pinch = { d0: Math.max(10, Math.hypot(a.x - b.x, a.y - b.y)), mx: (a.x + b.x) / 2, my: (a.y + b.y) / 2, z: zoom };
        g.pan = null; g.down = null; setProbe(null); return;
      }
      if (g.pts.size > 1) return;
      g.down = { ...p, id: e.pointerId }; g.panning = false;
      const panOk = zoomable && (e.pointerType === "mouse" ? e.button === 0 : measure || zoom.k > 1.01);
      g.pan = panOk ? { ...p, z: zoom } : null;
      if (!g.pan && !measure) readProbe(e);
    },
    onPointerMove: (e: React.PointerEvent<HTMLCanvasElement>) => {
      if (compact) return;
      const g = gest.current, p = local(e);
      if (g.pts.has(e.pointerId)) g.pts.set(e.pointerId, p);
      if (g.pinch && g.pts.size >= 2) {
        const [a, b] = [...g.pts.values()], z = g.pinch.z;
        const k = Math.min(ZMAX, Math.max(ZMIN, z.k * Math.hypot(a.x - b.x, a.y - b.y) / g.pinch.d0));
        const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
        setZoom({ k, tx: mx - (g.pinch.mx - z.tx) * (k / z.k), ty: my - (g.pinch.my - z.ty) * (k / z.k) });
        return;
      }
      if (g.pan && g.down && e.buttons) {
        if (!g.panning && Math.hypot(p.x - g.down.x, p.y - g.down.y) > 5) { g.panning = true; setProbe(null); }
        if (g.panning) { const z = g.pan.z; setZoom({ k: z.k, tx: z.tx + p.x - g.pan.x, ty: z.ty + p.y - g.pan.y }); return; }
      }
      if (measure && zoomable) { if (e.pointerType === "mouse" || !e.buttons || placing) setHover(measAt(p.x, p.y)); return; }
      if (e.pointerType === "mouse" ? true : e.buttons !== 0 && !g.pan) readProbe(e);
    },
    onPointerUp: (e: React.PointerEvent<HTMLCanvasElement>) => {
      const g = gest.current, p = local(e);
      const tap = g.down && g.down.id === e.pointerId && !g.panning && !g.pinch && Math.hypot(p.x - g.down.x, p.y - g.down.y) <= 6;
      g.pts.delete(e.pointerId);
      if (g.pts.size < 2) g.pinch = null;
      if (!g.pts.size) { g.pan = null; g.panning = false; g.down = null; }
      if (tap && measure && zoomable) pickMeas(p.x, p.y);
      if (e.pointerType !== "mouse") { setProbe(null); if (!pending) setHover(null); }
    },
    onPointerCancel: (e: React.PointerEvent<HTMLCanvasElement>) => {
      const g = gest.current; g.pts.delete(e.pointerId); g.pinch = null; g.pan = null; g.panning = false; g.down = null; setProbe(null);
    },
    onPointerLeave: () => { setProbe(null); if (!pending) setHover(null); },
    onDoubleClick: () => { if (zoomable && !measure) setZoom(Z0); },
  };
  const zoomTools = zoomable && (
    <div className="z2d" role="toolbar" aria-label="Powiększenie i pomiary 2D">
      <button type="button" className="z2d-desk" onClick={() => zoomBtn(1.5)} title="Przybliż (kółko myszy)" aria-label="Przybliż">+</button>
      <button type="button" className="z2d-desk" onClick={() => zoomBtn(1 / 1.5)} title="Oddal" aria-label="Oddal">−</button>
      {(zoom.k !== 1 || zoom.tx !== 0 || zoom.ty !== 0) && <button type="button" onClick={() => setZoom(Z0)} title="Cały program w kadrze (dwuklik)" aria-label="Dopasuj widok">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M3 9V3h6M21 15v6h-6M21 9V3h-6M3 15v6h6" /></svg>
      </button>}
      <button type="button" aria-pressed={measure} onClick={() => { setMeasure((v) => !v); cancelMeas(); setHover(null); }}
        title="Wymiarowanie jak w CAD: odległość (poziomo / pionowo / wyrównany / prostopadle do linii), kąt, średnica i promień" aria-label="Pomiar">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M3 17 17 3l4 4L7 21z" /><path d="m7 13 2 2M10 10l2 2M13 7l2 2" /></svg>
      </button>
      {measure && <>
        <span className="z2d-sep" aria-hidden />
        {([["dist", "Odległość: punkt–punkt (poziomo / pionowo / wyrównany — gdzie położysz linię wymiarową), punkt–linia, linia–linia równoległe; okrąg = jego środek", "↔"], ["ang", "Kąt między dwiema liniami", "∠"], ["dia", "Średnica okręgu / promień łuku", "⌀"]] as const).map(([k, t, l]) => (
          <button key={k} type="button" className="z2d-tool" aria-pressed={mTool === k} title={t} aria-label={t} onClick={() => { setMTool(k); cancelMeas(); }}>{l}</button>
        ))}
        {(meas.length > 0 || pending) && <button type="button" onClick={() => { setMeas([]); cancelMeas(); }} title="Usuń wymiary" aria-label="Usuń wymiary">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3" /></svg>
        </button>}
        <span className="z2d-hint">{placing ? "połóż linię wymiarową" : mTool === "dia" ? "wskaż okrąg lub łuk" : mTool === "ang" ? (picks.length ? "druga linia" : "pierwsza linia") : picks.length ? "drugi element" : "punkt, linia lub okrąg"}</span>
      </>}
    </div>
  );

  const onDrop = async (e: React.DragEvent) => {
    e.preventDefault(); setDragOver(false);
    const f = e.dataTransfer.files?.[0]; if (!f || !editable) return;
    const text = await f.text();
    onSourceChange?.(text.replace(/\r\n/g, "\n")); setFileName(f.name);
  };

  // W trybie pełnoekranowym kolejność jest odwrócona: podgląd zajmuje dwie trzecie
  // szerokości po lewej, konsola programu jedną trzecią po prawej.
  // Fragmenty współdzielone przez układ zwykły i pełnoekranowy.
  const viewSwitch = (
    <TactileSegmentedControl<SimView> label="Widok" size="sm" className="view-seg" value={view} onChange={setView}
      options={[
        { value: "2d", label: mode === "lathe" ? "ZX" : isCyl(setup, mode) ? <><span className="lbl-long">Rozwinięcie</span><span className="lbl-short">XA</span></> : "XY", title: isCyl(setup, mode) ? "Rozwinięcie płaszcza walca: X × kąt detalu" : "Widok 2D" },
        { value: "3d", label: "3D", title: "Widok 3D" },
        ...(appLayout && wideDesk ? [{ value: "split" as const, label: "2D + 3D", title: "Podgląd 2D i 3D obok siebie" }] : []),
      ]} />
  );
  // Menu układu (komputer): co pokazywać na stanowisku symulatora.
  const layoutMenu = appLayout && (
    <details className="lay-menu">
      <summary title="Układ ekranu symulatora" aria-label="Układ ekranu">
        <svg className="bar-ic" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M9 4v16" /><path d="M9 12h12" /></svg>
        <span className="lay-tx">Układ ▾</span>
      </summary>
      <div className="lay-pop">
        <fieldset className="lay-set">
          <legend>Układ ekranu</legend>
          {([["full", "Pełny", "program, podgląd i panel"], ["wide", "Szeroki podgląd", "wąska kolumna programu"], ["focus", "Skupienie", "sam podgląd i pulpit (F)"]] as const).map(([v, l, h]) => (
            <label key={v}><input type="radio" name="lay-preset" checked={(layout.focus ? "focus" : full ? "wide" : "full") === v}
              onChange={() => { setLayout({ focus: v === "focus" }); setFull(v === "wide"); }} /><span>{l}<small>{h}</small></span></label>
          ))}
        </fieldset>
        <fieldset className="lay-set">
          <legend>Panel „Stan sterowania”</legend>
          <label><input type="checkbox" role="switch" className="prz prz-m" checked={layout.hud} onChange={togglePanel} />Pokaż panel (P)</label>
          <label className={layout.hud ? undefined : "is-off"}><input type="radio" name="lay-panel" disabled={!layout.hud} checked={layout.panel === "right"} onChange={() => setLayout({ panel: "right" })} />Z prawej, obok podglądu</label>
          <label className={layout.hud ? undefined : "is-off"}><input type="radio" name="lay-panel" disabled={!layout.hud} checked={layout.panel === "over"} onChange={() => setLayout({ panel: "over" })} />Na podglądzie, półprzezroczysty</label>
          {layout.hud && layout.panel === "over" && (
            <div className="lay-corner" role="group" aria-label="Róg podglądu">
              {([["tl", "↖ lewy górny"], ["tr", "↗ prawy górny"], ["bl", "↙ lewy dolny"], ["br", "↘ prawy dolny"]] as const).map(([c, l]) => (
                <button key={c} type="button" className="key" aria-pressed={layout.corner === c} onClick={() => setLayout({ corner: c })}>{l}</button>
              ))}
            </div>
          )}
        </fieldset>
        {([["ticks", "Podziałka współrzędnych w 3D"], ["follow", "Konsola śledzi wykonywaną linię"], ["lines", "Opisy linii pod konsolą"], ["zero", "Znacznik zera aktywnego układu"]] as const).map(([k, l]) => (
          <label key={k}><input type="checkbox" role="switch" className="prz prz-m" checked={layout[k]} onChange={(e) => setLayout({ [k]: e.target.checked })} />{l}</label>
        ))}
                <label><input type="checkbox" role="switch" className="prz prz-m" checked={layout.jump} onChange={(e) => setLayout({ jump: e.target.checked })} />Klik w linię programu ustawia narzędzie</label>
        <label className="lay-units"><span>Jednostki</span>
          <select value={units} onChange={(e) => setUnits(e.target.value as "auto" | "mm" | "inch")}>
            <option value="auto">auto (G20/G21)</option><option value="mm">milimetry</option><option value="inch">cale</option>
          </select>
        </label>
      </div>
    </details>
  );

  const modeSeg = (
    <TactileSegmentedControl<RunMode> label="Tryb pracy" size="sm" className="mode-seg" value={runMode} onChange={setRunMode}
      options={MODES.map((m) => ({ value: m, label: MODE_LABEL[m], title: MODE_TITLE[m], led: true }))} />
  );
  const transportBar = (
    <div className={`sim-controls sim-panel${showcase ? " is-showcase" : ""}${lesson ? " is-lesson" : ""}`}>
      <div className="sp-cycle">
        <button type="button" className={`pb pb-start${playing ? " is-lit" : ""}`} onClick={cycleStart} aria-pressed={playing}
          aria-label="Start cyklu (CYCLE START)" title={runMode === "single" ? "CYCLE START — wykonaj następny blok" : "CYCLE START — start programu (Spacja)"}>
          <i className="pb-led" aria-hidden /><span className="pb-t">CYCLE<br />START</span>
        </button>
        <button type="button" className={`pb pb-hold${held ? " is-lit" : ""}`} onClick={feedHold} aria-pressed={held}
          aria-label="Wstrzymanie posuwu (FEED HOLD)" title="FEED HOLD — zatrzymaj ruch, dalej przyciskiem CYCLE START (Spacja)">
          <i className="pb-led" aria-hidden /><span className="pb-t">FEED<br />HOLD</span>
        </button>
      </div>
      <div className="sp-step">
        <button type="button" className="pb pb-ico" onClick={() => { userPlay(false); setProgress((p) => stepTo(p, lengths, -1)); }} aria-label="Poprzedni ruch" title="Poprzedni ruch (←)">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M17 4L7 12l10 8zM6 4h2v16H6z" /></svg>
        </button>
        <button type="button" className="pb pb-ico" onClick={() => { userPlay(false); setProgress((p) => stepTo(p, lengths, +1)); }} aria-label="Następny ruch" title="Następny ruch (→)">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M7 4l10 8L7 20zM16 4h2v16h-2z" /></svg>
        </button>
        <button type="button" className="pb pb-ico" onClick={resetProgram} aria-label="Reset" title="Reset — początek programu (Home)">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden><path d="M4 12a8 8 0 1 0 3-6.2M4 4v5h5" /></svg>
        </button>
      </div>
      {!showcase && !lesson && (
        <>
          {/* telefon: tryb jako przycisk przełączany po kolei; komputer: przełącznik z diodami */}
          <button type="button" className="pb mode-chip" aria-label={`Tryb pracy: ${MODE_LABEL[runMode]} — zmień`} title={MODE_TITLE[runMode]}
            onClick={() => setRunMode((m) => MODES[(MODES.indexOf(m) + 1) % MODES.length])}>
            {runMode === "auto" ? "AUTO" : runMode === "single" ? "SBK" : "DRY"}
          </button>
          {modeSeg}
        </>
      )}
      <div className="sp-feed">
        <OverrideKnob value={feed} onChange={setFeed} label="Override posuwu (FEED)" size={showcase ? 40 : 46} />
        <span className="sp-feed-cap" aria-hidden><b>FEED</b><span>%</span></span>
      </div>
      <OsCzasu os={os} progress={progress} skok={(p) => { userPlay(false); setProgress(p); }} kolizje={styki} light={light} wiersz={!!appLayout} narzedzie={opisNarzedzia} />
    </div>
  );

  const activeLineText = activeLine !== null ? program.lines[activeLine] : null;
  const blockLabel = (() => {
    if (!activeLineText) return "—";
    const n = activeLineText.words.find((w) => w.letter === "N");
    return n ? `N${n.value}` : `L${activeLineText.index + 1}`;
  })();
  // Panel „Stan sterowania” (V5, V5c): jedno miejsce na stan maszyny i tryb nauki (co zmienił blok).
  // Komputer: z prawej obok podglądu albo na podglądzie (półprzezroczysty, w rogu, zwijany). Włącza/wyłącza przycisk
  // „Nauka” albo klawisz P (layout.hud). Telefon: bez nakładki — karta pod podglądem ma już blok, XYZ, F, S, T i stan
  // modalny, więc „Nauka” dokłada do niej tylko opis bloku i „Co zmienił ten blok”.
  const asideOn = appLayout && !compact && deskBar && layout.hud;
  const phoneLearn = appLayout && !compact && !deskBar && phonePanel;
  const asideRight = asideOn && deskBar && layout.panel === "right";
  const asideOver = asideOn && !asideRight;
  const asideMin = layout.panelMin;
  const nErr = issues.filter((i) => i.level === "error").length, nWarn = issues.length - nErr;
  const asideLine = (
    <span className="sa-line">
      <b>{activeLineText ? String(activeLineText.index + 1).padStart(2, "0") : "—"}</b>
      <code>{activeLineText?.raw.trim() || "koniec programu"}</code>
      <span className="sa-line-pos">{mode === "lathe" ? `X ⌀${fmt(currentPos.x * 2)}` : `X ${fmt(currentPos.x)}`}{mode === "mill" ? ` Y ${fmt(currentPos.y)}` : ""} Z {fmt(currentPos.z)}</span>
    </span>
  );
  const stateAside = asideOn && (
    <aside className={`sim-aside${asideOver ? ` is-over c-${layout.corner}` : ""}${asideOver && asideMin ? " is-min" : ""}`} aria-label="Stan sterowania">
      <div className="sa-head">
        <h2 className="sa-h">Stan sterowania</h2>
        {asideOver && (
          <button type="button" className="sa-btn" aria-expanded={!asideMin}
            onClick={() => setLayout({ panelMin: !layout.panelMin })}
            aria-label={asideMin ? "Rozwiń panel" : "Zwiń panel do jednego wiersza"} title={asideMin ? "Rozwiń" : "Zwiń"}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              {asideMin === (layout.corner[0] === "b") ? <path d="m6 15 6-6 6 6" /> : <path d="m6 9 6 6 6-6" />}
            </svg>
          </button>
        )}
        <button type="button" className="sa-btn" onClick={togglePanel} aria-label="Ukryj panel (P)" title="Ukryj panel (P)">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden><path d="M18 6 6 18M6 6l12 12" /></svg>
        </button>
      </div>
      {asideOver && asideMin ? asideLine : <>
      <section className="sa-sec">
        <span className="sa-k">{activeLineText ? `Blok ${activeLineText.index + 1}` : "Blok"}</span>
        <code className="sa-code">{activeLineText?.raw.trim() || "koniec programu"}</code>
        {activeLineText && (activeLineText.errors.length ? <p className="sa-desc is-err">{activeLineText.errors.join(" ")}</p> : activeLineText.description ? <p className="sa-desc">{activeLineText.description}</p> : null)}
      </section>
      <section className="sa-sec sa-chg" aria-label="Co zmienił ten blok">
        <span className="sa-k">Co zmienił ten blok</span>
        <BlockChanges program={program} activeLine={activeLine} mode={mode} />
      </section>
      <section className="sa-sec sa-pos" aria-label="Pozycja">
        <span><i>{mode === "lathe" ? "X ⌀" : "X"}</i><SimDro v={mode === "lathe" ? currentPos.x * 2 : currentPos.x} live={playing} /></span>
        {mode === "lathe" && <span title="Promień: odległość ostrza od osi"><i>R</i><SimDro v={currentPos.x} live={playing} /></span>}
        {mode === "mill" && <span><i>Y</i><SimDro v={currentPos.y} live={playing} /></span>}
        <span><i>Z</i><SimDro v={currentPos.z} live={playing} /></span>
        {st?.rotary && (["a", "b", "c"] as const).filter((k) => st.rotary![k] !== undefined).map((k) => <span key={k}><i>{k.toUpperCase()}</i>{fmt(st.rotary![k]!)}°</span>)}
        {offsetActive && <span className="sa-prog" title="Bieżący punkt w układzie programu (wyżej: maszyna)"><i>prog</i>{fmt(mode === "lathe" ? progPos.x * 2 : progPos.x)}{mode === "mill" ? ` / ${fmt(progPos.y)}` : ""} / {fmt(progPos.z)}</span>}
      </section>
      <section className="sa-sec">
        <span className="sa-k">Stan modalny</span>
        <div className="sa-mod">
          <span>G{st?.motion ?? "--"}</span>{mode === "mill" && <span>G{st?.plane ?? 17}</span>}<span>{st?.units === "inch" ? "G20" : "G21"}</span>
          <span>{st?.absolute ? "G90" : "G91"}</span><span>G{st?.feedMode ?? (mode === "lathe" ? 95 : 94)}</span>
          <span title={zeroMark ? `Zero układu w maszynie: X${fmt(mode === "lathe" ? zeroMark.x * 2 : zeroMark.x)} Y${fmt(zeroMark.y)} Z${fmt(zeroMark.z)}` : "Układ współrzędnych"}>{st ? wcsLabel(st) : "G54"}</span>
          <span>G{st?.comp ?? 40}</span>
          <span>{st?.spindleOn === "off" ? "M05" : st?.spindleOn === "cw" ? "M03" : "M04"}</span><span>{st?.coolant ? "M08" : "M09"}</span>
        </div>
      </section>
      <section className="sa-sec sa-fs">
        <div><span className="sa-k">Posuw F</span><b>{st?.feed ?? "—"}</b><small>{st?.feedMode === 95 ? "mm/obr" : "mm/min"}</small></div>
        {mode === "lathe" && obr
          ? <div><span className="sa-k">Obroty n</span><b>{obr.n}</b><small>{[obr.jedn, obr.uwaga].filter(Boolean).join(" · ")}</small><small>{obr.vc !== null ? `G96 · vc ${obr.vc}` : "G97 · stałe obroty"}</small></div>
          : <div><span className="sa-k">Obroty S</span><b>{st?.spindle ?? "—"}</b><small>{st?.css ? `G96 · ${st.css} m/min` : "obr/min"}</small>{wrzTekst && <small>{wrzTekst}</small>}</div>}
      </section>
      <section className="sa-sec">
        <span className="sa-k">Narzędzie</span>
        <span className="sa-tool"><b title={mode === "lathe" && (activeToolNo ?? 0) >= 100 ? "dwie pierwsze cyfry: narzędzie, dwie ostatnie: korektor" : undefined}>{tSlowo}</b> {TOOL_LABEL[activeTool.kind]} {isLatheTool(activeTool.kind) ? `rε${activeTool.d}` : `⌀${activeTool.d}`}</span>
      </section>
      <section className="sa-sec">
        <span className="sa-k">Czas programu wg symulatora</span>
        <span className="sa-tool">{formatTime(program.seconds)}</span>
      </section>
      <p className="sa-val"><StatusLed state={nErr ? "error" : nWarn ? "warning" : "ready"} pulse={false} />
        {nErr || nWarn ? `Walidator: ${[nErr && `błędy ${nErr}`, nWarn && `ostrzeżenia ${nWarn}`].filter(Boolean).join(", ")}` : "Walidator: bez uwag"}</p>
      </>}
    </aside>
  );
  // Eksport: menu „Eksport” na komputerze, sekcja w Ustawieniach na telefonie
  const exportItems = (
    <>
      <button type="button" onClick={() => { canvasRef.current?.toBlob((b) => { if (b) download((fileName || "program").replace(/\.[^.]+$/, "") + ".png", b); }); }}>Podgląd 2D (PNG)</button>
      {proExports ? (
        <button type="button" onClick={() => download((fileName || "program").replace(/\.[^.]+$/, "") + ".svg", pathToSvg(segments, mode, fileName || "GCat"), "image/svg+xml")}>Tor narzędzia (SVG)</button>
      ) : <Link href="/konto/pro" className="exp-locked">Tor narzędzia (SVG) <span className="chip chip-accent">Pro</span></Link>}
      {proExports ? (
        <button type="button" disabled={!show3d} title={show3d ? "Bryła po obróbce z widoku 3D" : "Włącz widok 3D"} onClick={() => { const b = api3d.current?.exportStl(); if (b) download((fileName || "program").replace(/\.[^.]+$/, "") + ".stl", b); }}>Bryła po obróbce (STL){!show3d ? " — włącz 3D" : ""}</button>
      ) : <Link href="/konto/pro" className="exp-locked">Bryła po obróbce (STL) <span className="chip chip-accent">Pro</span></Link>}
    </>
  );
  const statusStrip = (
    <>
      <div className="fs-line">
        <span className="fs-line-no">{activeLineText ? String(activeLineText.index + 1).padStart(2, "0") : "—"}</span>
        <code>{activeLineText?.raw.trim() || "koniec programu"}</code>
      </div>
      <div className={`fs-coords${mode === "lathe" ? " is-lathe" : ""}`} tabIndex={0}>
        <span>{xTekst}</span>
        {mode === "mill" && <span>Y {fmt(currentPos.y)}</span>}
        <span>Z {fmt(currentPos.z)}</span>{refTekst && <span title="Położenie punktu referencyjnego zna tylko maszyna, symulator przyjmuje umowne">{refTekst}</span>}{wrzTekst && <span title="Zatrzymane w cyklu od dna otworu do końca wyjazdu">{wrzTekst}</span>}
        {st?.rotary && (["a", "b", "c"] as const).filter((k) => st.rotary![k] !== undefined).map((k) => <span key={k}>{k.toUpperCase()} {fmt(st.rotary![k]!)}°</span>)}
        {offsetActive && <span title="W układzie programu">prog X {fmt(mode === "lathe" ? progPos.x * 2 : progPos.x)}{mode === "mill" ? ` Y ${fmt(progPos.y)}` : ""} Z {fmt(progPos.z)}</span>}
        <span>{st?.feed != null ? `F ${st.feed}` : "F --"}</span>
        {sTekst.map((x) => <span key={x[0]}>{x}</span>)}
        <span className="is-tool">{tSlowo}</span>
      </div>
      {/* wiersz jest zawsze: gdy znikał, okno podglądu zmieniało wysokość i model w 3D skakał */}
      {!st ? <div className="fs-mod" aria-hidden><span>G --</span></div> : (
        <div className="fs-mod" aria-label="Kody modalne">
          <span>G{st.motion ?? "--"}</span><span>G{st.plane}</span><span>{st.absolute ? "G90" : "G91"}</span><span>{wcsLabel(st)}</span><span>G{st.comp}</span>
          <span>{st.spindleOn === "off" ? "M05" : st.spindleOn === "cw" ? "M03" : "M04"}</span><span>{st.coolant ? "M08" : "M09"}</span>
        </div>
      )}
    </>
  );

  if (showcase) {
    return (
      <div className="showcase">
        <div className="showcase-view" ref={showViewRef}>
          {/* widok 3D w pokazie (<Sim widok="3d">, przełącznik 2D/3D); kanwa 2D zostaje w drzewie, ukryta — wraca bez przebudowy */}
          {allow3d && show3d && (
            <div className="showcase-3d">
              <Sim3DBoundary><Sim3D key={`${light ? "paper" : "dark"}-${jakosc3d}`} jakosc={jakosc3d} material={material3d} source={source} mode={mode} progress={progress} setup={setup} segments={segments} zeroMark={zeroMark} showStock={showStock} kin={kin} showPath={showPath} onTogglePath={togglePath} pathMode={pv.path} rapid={pv.rapid} colorBy={pv.color} gra={playing} ghostStart hint={false} /></Sim3DBoundary>
            </div>
          )}
          <canvas ref={canvasRef} className="sim-canvas showcase-canvas" hidden={allow3d && show3d} />
          {allow3d && <div className="showcase-viewsw">{viewSwitch}</div>}
          {controls && <div className="showcase-ctrl">{transportBar}</div>}
          <ul className="showcase-legend">
            <li><i style={{ background: "var(--amber)" }} />G00 · szybki przejazd</li>
            <li><i style={{ background: "var(--green)" }} />G01 · ruch roboczy</li>
            <li><i style={{ background: "var(--blue)" }} />G02 / G03 · łuk</li>
          </ul>
        </div>
        <div className="showcase-code">
          <div className="codecard-head"><span className="codecard-dot" />Symulacja programu</div>
          <ol className="showcase-lines" ref={linesRef} tabIndex={0} aria-label="Program">
            {showcaseItems}
          </ol>
          <div className="showcase-state">
            <span>{xTekst}</span>{mode === "mill" && <span>Y {fmt(currentPos.y)}</span>}<span>Z {fmt(currentPos.z)}</span>{refTekst && <span title="Położenie punktu referencyjnego zna tylko maszyna, symulator przyjmuje umowne">{refTekst}</span>}{wrzTekst && <span title="Zatrzymane w cyklu od dna otworu do końca wyjazdu">{wrzTekst}</span>}
            {st?.feed != null && <span>F {st.feed}</span>}
            {(mode === "lathe" || st?.spindle != null) && sTekst.map((x) => <span key={x[0]}>{x}</span>)}
            <span className="is-tool">{tSlowo} · {TOOL_LABEL[activeTool.kind]}</span>
          </div>
        </div>
      </div>
    );
  }

  const simLines = (
          <ol tabIndex={0} aria-label="Opis bloków programu" className={`sim-lines${appLayout && !layout.lines ? " is-desk-hidden" : ""}`}>
            {simLineItems}
          </ol>
  );
  // Tryb podglądu i warstwy toru (jak w CAM): przełączenie trybu ustawia jego domyślne warstwy, kolor zostaje.
  const pvMode = pv.stock ? "stock" : "path";
  const setPvMode = (m: "stock" | "path") => setPv({ ...(m === "stock" ? VIEW_MATERIAL : VIEW_BACKPLOT), color: pv.color, depth: pv.depth });
  const pathLabel = PATH_MODES.find((m) => m.value === pv.path)?.label ?? "";
  const pvSwitch = (
    <TactileSegmentedControl<"path" | "stock"> label="Tryb podglądu" size="sm" value={pvMode} onChange={setPvMode} className="pv-seg"
      options={[{ value: "path", label: "Tor", title: "Sam tor narzędzia, bez materiału" }, { value: "stock", label: "Materiał", title: "Ubytek materiału; tor jako ślad za narzędziem" }]} />
  );
  const pvMenu = (
    <details className="lay-menu pv-menu">
      <summary title="Zakres toru, ruchy G00, kolory, cieniowanie głębokości">Tor: {pathLabel} ▾</summary>
      <div className="lay-pop pv-pop">
        <fieldset className="pv-modes">
          <legend>Tor narzędzia</legend>
          {PATH_MODES.map((m) => (
            <label key={m.value} title={m.hint}><input type="radio" name="pv-path" checked={pv.path === m.value} onChange={() => setPv({ path: m.value })} /><span>{m.label}<small>{m.hint}</small></span></label>
          ))}
        </fieldset>
        <label><input type="checkbox" role="switch" className="prz prz-m" checked={pv.rapid} onChange={(e) => setPv({ rapid: e.target.checked })} />Ruchy szybkie G00</label>
        <label><input type="checkbox" role="switch" className="prz prz-m" checked={pv.color === "tool"} onChange={(e) => setPv({ color: e.target.checked ? "tool" : "move" })} />Kolor toru wg narzędzia</label>
        <label className={pv.stock ? undefined : "is-off"}><input type="checkbox" role="switch" className="prz prz-m" checked={pv.depth} disabled={!pv.stock} onChange={(e) => setPv({ depth: e.target.checked })} />Cieniowanie głębokości (2D)</label>
        <div className="pv-acts">
          <button type="button" className="key" onClick={() => setPv({ ...VIEW_CLEAN, color: pv.color, depth: pv.depth })}>Czysty widok</button>
          <button type="button" className="key" onClick={() => setPv(pv.stock ? VIEW_MATERIAL : VIEW_BACKPLOT)}>Domyślne</button>
        </div>
      </div>
    </details>
  );
  // na /symulator (komputer) menu Układ jest tylko w pasku — dwie kopie z tymi samymi grupami radiowymi gasiły sobie zaznaczenie
  const portBar = appLayout && !compact && deskBar && !!barSlot && allow3d;
  const viewExtras = (
    <>
              {!portBar && layoutMenu}
              <span className="vb-desk pv-group">{pvSwitch}{pvMenu}</span>
              <button className="vb-desk vb-layer is-g00" aria-pressed={showRapid} onClick={() => setPv({ rapid: !showRapid })} title="Ruchy szybkie G00 na podglądzie 2D" aria-label="Ruchy szybkie G00">
                <span className="vb-tx"><b>G00</b></span>
              </button>
              <button className="vb-desk vb-layer" aria-pressed={showGrid} onClick={() => setShowGrid((v) => !v)} title="Siatka współrzędnych na podglądzie 2D" aria-label="Siatka">
                <span className="vb-tx">Siatka</span>
              </button>
              <label className="units">
                <span>Jednostki</span>
                <select value={units} onChange={(e) => setUnits(e.target.value as "auto" | "mm" | "inch")}>
                  <option value="auto">auto (G20/G21)</option>
                  <option value="mm">milimetry</option>
                  <option value="inch">cale</option>
                </select>
              </label>
              <button className="only-wide" aria-pressed={full} onClick={() => setFull((v) => !v)} title="Podgląd na dwie trzecie szerokości, konsola programu obok">
                {full ? "Zwykły układ" : "Szeroki podgląd"}
              </button>
              <button className="btn only-narrow fs-open" onClick={() => setFs(true)}>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M3 9V3h6M21 15v6h-6M21 9V3h-6M3 15v6h6" /></svg>
                Pełny ekran
              </button>
              <button className="icon-btn only-narrow" aria-pressed={tall} onClick={() => setTall((v) => !v)} aria-label="Powiększ podgląd" title="Powiększ podgląd">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  {tall ? <path d="M9 3v6H3M15 21v-6h6M3 15h6v6M21 9h-6V3" /> : <path d="M3 9V3h6M21 15v6h-6M3 15v6h6M21 9V3h-6" />}
                </svg>
              </button>
              <button aria-pressed={appLayout ? (deskBar ? layout.hud : phonePanel) : learn}
                onClick={() => {
                  if (!appLayout) { if (!learn) setSplit(false); setLearn(!learn); }
                  else if (deskBar) togglePanel();
                  else setPhonePanel(!phonePanel);
                }}
                title="Opis wykonywanego bloku i zmiany stanu maszyny krok po kroku (klawisze: spacja, ←, →, Home)" aria-label="Tryb nauki">
                <span className="vb-ic" aria-hidden><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10 12 5 2 10l10 5 10-5z" /><path d="M6 12v5c3 2 9 2 12 0v-5" /></svg></span><span className="vb-tx"><span className="lbl-long">Tryb nauki</span><span className="lbl-short">Nauka</span></span>
              </button>
              {appLayout && <button type="button" className="vb-m" aria-pressed={split} aria-label="Kod i podgląd"
                title="Podgląd u góry, program pod spodem"
                onClick={() => { const on = !split; setSplit(on); if (on) { setLearn(false); setMTab("sim"); } }}>
                <span className="vb-ic" aria-hidden><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M3 12h18" /><path d="M7 15.5h6M7 18.5h9" /></svg></span><span className="vb-tx">Kod + podgląd</span>
              </button>}
              {refSegments && refSegments.length > 0 && <button className="vb-desk" aria-pressed={showRef} onClick={() => setShowRef((v) => !v)} title="Nałóż tor wzorcowy jako przerywaną linię" aria-label="Wzorzec">
                <span className="vb-ic" aria-hidden><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 17 9 11l4 4 8-8" strokeDasharray="3 3" /><path d="M3 21h18" /></svg></span><span className="vb-tx"><span className="lbl-long">Wzorzec</span><span className="lbl-short">Wzór</span></span>
              </button>}
              <details className="lay-menu exp-menu vb-desk">
                <summary title="Eksport podglądu i toru" aria-label="Eksport"><span className="vb-ic" aria-hidden><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3v12" /><path d="m7 10 5 5 5-5" /><path d="M5 21h14" /></svg></span><span className="vb-tx">Eksport ▾</span></summary>
                <div className="lay-pop">{exportItems}</div>
              </details>
    </>
  );

  // ---- Pasek nad stanowiskiem (komputer, /symulator, V5): widok, warstwy, nauka, układ i „Plik” w jednym rzędzie
  // z programem i maszyną. Stronę z paskiem rozpoznajemy po #sim-bar-view; gdzie indziej (zadania, lekcje) zostaje .viewbar.
  const ported = portBar;
  const compLabel = mode === "lathe" ? "Tor ostrza P (G41/G42)" : "Tor rzeczywisty (G41/G42)";
  const layersSummary = [pv.stock ? "Materiał" : "Tor", pathLabel, showRapid ? "G00" : null, showGrid ? "Siatka" : null].filter(Boolean).join(" · ");
  const layersMenu = (
    <details className="lay-menu bar-menu">
      <summary title="Co widać na podglądzie: materiał, tor, ruchy G00, siatka, korekcja promienia">
        <span className="bar-k">Warstwy</span><span className="bar-sum">{layersSummary}</span><span aria-hidden>▾</span>
      </summary>
      <div className="lay-pop pv-pop bar-pop">
        <div className="bar-row"><span className="bar-l">Podgląd</span>{pvSwitch}</div>
        <fieldset className="pv-modes">
          <legend>Tor narzędzia</legend>
          {PATH_MODES.map((m) => (
            <label key={m.value} title={m.hint}><input type="radio" name="bar-pv-path" checked={pv.path === m.value} onChange={() => setPv({ path: m.value })} /><span>{m.label}<small>{m.hint}</small></span></label>
          ))}
        </fieldset>
        <label><input type="checkbox" role="switch" className="prz prz-m" checked={pv.rapid} onChange={(e) => setPv({ rapid: e.target.checked })} />Ruchy szybkie G00</label>
        <label><input type="checkbox" role="switch" className="prz prz-m" checked={showGrid} onChange={(e) => setShowGrid(e.target.checked)} />Siatka współrzędnych (2D)</label>
        <label><input type="checkbox" role="switch" className="prz prz-m" checked={pv.color === "tool"} onChange={(e) => setPv({ color: e.target.checked ? "tool" : "move" })} />Kolor toru wg narzędzia</label>
        <label className={pv.stock ? undefined : "is-off"}><input type="checkbox" role="switch" className="prz prz-m" checked={pv.depth} disabled={!pv.stock} onChange={(e) => setPv({ depth: e.target.checked })} />Cieniowanie głębokości (2D)</label>
        {comp.active
          ? <label><input type="checkbox" role="switch" className="prz prz-m" checked={showComp} onChange={(e) => setShowComp(e.target.checked)} />{compLabel}</label>
          : <p className="bar-note">{mode === "lathe"
            ? "G40: program określa położenie punktu P ostrza. Na fazach i łukach naroże zostawia materiał (pomarańczowy ślad)."
            : "G40: współrzędne opisują tor środka narzędzia, a nie kontur przedmiotu."}</p>}
        {refSegments && refSegments.length > 0 && <label><input type="checkbox" role="switch" className="prz prz-m" checked={showRef} onChange={(e) => setShowRef(e.target.checked)} />Tor wzorcowy (przerywana linia)</label>}
        <div className="pv-acts">
          <button type="button" className="key" onClick={() => setPv({ ...VIEW_CLEAN, color: pv.color, depth: pv.depth })}>Czysty widok</button>
          <button type="button" className="key" onClick={() => setPv(pv.stock ? VIEW_MATERIAL : VIEW_BACKPLOT)}>Domyślne</button>
        </div>
      </div>
    </details>
  );
  const fileMenu = (
    <details className="lay-menu bar-menu">
      <summary title="Kopiowanie, link do programu, eksport podglądu i toru"><span className="bar-k">Plik</span><span aria-hidden>▾</span></summary>
      <div className="lay-pop bar-pop is-right bar-file">
        {fileItems}
        {fileItems && <hr />}
        {exportItems}
      </div>
    </details>
  );
  const learnBtn = (
    <button type="button" className="bar-btn" aria-pressed={layout.hud} onClick={togglePanel}
      title="Panel nauki i stanu sterowania: blok, co zmienił, stan maszyny (klawisz P; krok po kroku: spacja, ←, →, Home)">
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M22 10 12 5 2 10l10 5 10-5z" /><path d="M6 12v5c3 2 9 2 12 0v-5" /></svg>
      <span className="bar-tx">Nauka</span>
    </button>
  );
  const barTools = ported && createPortal(
    <>{viewSwitch}{layersMenu}{learnBtn}{layoutMenu}{fileMenu}</>,
    barSlot,
  );

  return (
    <div ref={rootRef} data-mtab={appLayout && !compact ? mTab : undefined} data-przelaczone={przelaczone || undefined} tabIndex={-1}
      onKeyDown={(e) => {
        const el = e.target as HTMLElement;
        if (el.closest("input, textarea, select, [contenteditable=\"true\"], .cm-editor, button, a, summary")) return;
        if (appLayout && !compact && !e.ctrlKey && !e.metaKey && !e.altKey && (e.key === "p" || e.key === "P")) { e.preventDefault(); togglePanel(); }
        else if (appLayout && !compact && deskBar && !e.ctrlKey && !e.metaKey && !e.altKey && (e.key === "f" || e.key === "F")) { e.preventDefault(); setLayout({ focus: !layout.focus }); }
        else if (e.key === " ") { e.preventDefault(); togglePlay(); }
        else if ((e.key === "+" || e.key === "=") && !compact) { e.preventDefault(); setFeed((v) => stepFeed(v, 1)); }
        else if (e.key === "-" && !compact) { e.preventDefault(); setFeed((v) => stepFeed(v, -1)); }
        else if (e.key === "ArrowRight") { e.preventDefault(); userPlay(false); setProgress((p) => stepTo(p, lengths, +1)); }
        else if (e.key === "ArrowLeft") { e.preventDefault(); userPlay(false); setProgress((p) => stepTo(p, lengths, -1)); }
        else if (e.key === "Home") { e.preventDefault(); resetProgram(); }
      }}
      className={`${compact ? "grid gap-3" : "workbench"} ${appLayout && !compact ? "is-app" : ""} ${full ? "is-full" : ""} ${dragOver ? "is-dragover" : ""} ${show3d ? "is-3d" : ""} ${split && appLayout && !compact ? "is-split" : ""} ${appLayout && !compact && layout.focus ? "is-focus" : ""}`}
      onDragOver={(e) => { if (editable) { e.preventDefault(); setDragOver(true); } }}
      onDragLeave={() => setDragOver(false)}
      onDrop={onDrop}>
      {!compact && (
        <details className="panel m-code" open>
          <summary className="panel-head">Program</summary>
          <div className="flex flex-col gap-2 min-h-0 panel-body">
          {codeTop && <div className="code-top grid gap-2">{codeTop}</div>}
          {editable ? (
            <>
              <GcodeEditor value={source} onChange={(v) => onSourceChange?.(v)} activeLine={activeLine} errorLines={errorLines} warnLines={warnLines}
                follow={appLayout ? layout.follow : playing} onReady={(h) => { editorRef.current = h; }} onCaret={setCaret} onLineClick={onLineClick} />
              {!lesson && <div className="editor-status">
                <span className="caret-pos">kursor: <b>linia {caret?.line ?? 1}</b> · kol. {caret?.col ?? 1}</span>
                <label className="jump-opt" title="Kliknięcie w linię programu przestawia symulację na koniec tej linii: położenie narzędzia, stan maszyny, ubytek materiału">
                  <input type="checkbox" role="switch" className="prz prz-m" checked={jumpOn} onChange={(e) => setJump(e.target.checked)} />klik → narzędzie
                </label>
                <form className="goto" onSubmit={(e) => {
                  e.preventDefault();
                  const q = gotoN.trim().replace(/^n/i, "");
                  if (!q) return;
                  const n = Number(q);
                  if (!Number.isFinite(n)) return;
                  // najpierw szukamy bloku o numerze N, w razie braku traktujemy jako numer linii
                  const byBlock = program.lines.findIndex((l) => l.words.some((w) => w.letter === "N" && w.value === n));
                  editorRef.current?.goToLine((byBlock >= 0 ? byBlock : n - 1) + 1);
                }}>
                  <input value={gotoN} onChange={(e) => setGotoN(e.target.value)} placeholder="N / linia" aria-label="Idź do bloku" inputMode="numeric" />
                  <button type="submit">Idź</button>
                </form>
                <span className="editor-legend">
                  <i style={{ background: "var(--amber)" }} />G00
                  <i style={{ background: "var(--green)" }} />G01
                  <i style={{ background: "var(--blue)" }} />G02/G03
                </span>
              </div>}
              <GcodePad onInsert={(t) => editorRef.current?.insert(t)} />
            </>
          ) : null}
          {editable && !lesson && (
            <div className="file-bar">
              <label className="file-btn">
                Wczytaj plik
                {/* Bez atrybutu accept — iOS wygasza pliki .nc, .tap czy .mpf, bo nie zna ich typu MIME. */}
                <input type="file" onChange={async (e) => {
                  const f = e.target.files?.[0]; if (!f) return;
                  const text = await f.text();
                  onSourceChange?.(text.replace(/\r\n/g, "\n"));
                  setFileName(f.name);
                  e.target.value = "";
                }} />
              </label>
              <button onClick={() => {
                const blob = new Blob([source], { type: "text/plain;charset=utf-8" });
                const a = document.createElement("a");
                a.href = URL.createObjectURL(blob);
                a.download = fileName || "program.nc";
                a.click(); URL.revokeObjectURL(a.href);
              }}>Zapisz jako .nc</button>
              <button onClick={() => { navigator.clipboard?.writeText(source); }}>Kopiuj</button>
              <button onClick={() => onSourceChange?.(renumber(source))} title="Nadaj blokom numery N co 5">N-umeruj</button>
              <button onClick={() => onSourceChange?.(stripNumbers(source))} title="Usuń numery bloków">Bez N</button>
              {fileName && <span className="file-name">{fileName}</span>}
              <span className="file-hint">albo przeciągnij plik tutaj</span>
              <span className="file-stat">{program.lines.filter((l) => l.words.length).length} bloków · {program.segments.length} ruchów</span>
            </div>
          )}
          {units === "auto" && hasG20 && (
            <p className="units-note">Program zawiera G20 — współrzędne liczone w calach i przeliczane na milimetry (1&nbsp;cal = 25,4&nbsp;mm). Jeśli tor wygląda źle, wymuś jednostki przełącznikiem powyżej.</p>
          )}
          {issues.length > 0 && (
            <ul className="sim-issues">
              {issues.map((i, k) => <li key={k} className={i.level}><button type="button" onClick={() => doUwagi(i)} title="Pokaż to miejsce w symulacji">linia {i.line + 1}</button> {i.msg}</li>)}
            </ul>
          )}
          {lesson ? <details className="sim-lines-more"><summary>Opis bloków</summary>{simLines}</details> : simLines}
          </div>
        </details>

      )}
      {barTools}
      <div className={`flex flex-col gap-2 wb-main${asideRight ? " has-aside" : ""}`}>
        {appLayout && !compact && <SplitHandle />}
        {!compact && allow3d && (
            <div className={`viewbar m-sim${ported ? " is-ported" : ""}`}>
              {viewSwitch}
              <button type="button" className="vb-m vb-dim" onClick={() => setView(view === "2d" ? "3d" : "2d")}
                aria-label={view === "2d" ? "Przełącz na widok 3D" : "Przełącz na widok 2D"} title="Przełącz widok 2D / 3D">
                {view === "2d" ? "3D" : mode === "lathe" ? "ZX" : isCyl(setup, mode) ? "XA" : "XY"}
              </button>
              {lesson ? (
                <details className="lay-menu vb-more">
                  <summary title="Materiał, jednostki, tryb nauki, eksport">Więcej ▾</summary>
                  <div className="lay-pop vb-more-pop">{viewExtras}</div>
                </details>
              ) : viewExtras}
              {comp.active && <button className="vb-desk" aria-pressed={showComp} onClick={() => setShowComp((v) => !v)}
                title={mode === "lathe" ? "Tor punktu P ostrza z uwzględnieniem G41/G42 i promienia naroża" : "Tor środka narzędzia z uwzględnieniem G41/G42"}>
                <span className="lbl-long">{showComp ? (mode === "lathe" ? "Tor ostrza P (G41/G42)" : "Tor rzeczywisty (G41/G42)") : "Tor programowany"}</span>
                <span className="lbl-short">{showComp ? "G41/42" : "Tor prog."}</span></button>}
              {!comp.active && program.lines.some((l) => l.segments.some((sg) => sg.kind !== "rapid")) && (
                <span className="comp-note">{mode === "lathe"
                  ? "G40: program określa położenie punktu P ostrza. Na fazach i łukach naroże zostawia materiał (pomarańczowy ślad)"
                  : "G40: współrzędne opisują tor środka narzędzia, a nie kontur przedmiotu"}</span>
              )}
            </div>
        )}
        <div ref={stageRef} className={`stage-view m-sim v-${compact || !allow3d ? "2d" : view}`}>
          <div className="c2d m-sim">
            <canvas ref={canvasRef} className={`sim-canvas sim-canvas-2d${measure ? " is-measure" : ""}`} style={{ height: compact ? 220 : tall ? "62vh" : 380, touchAction: "none" }} {...canvasEvents} />
            {view !== "3d" && zoomTools}
          </div>
          {!compact && allow3d && show3d && <div className="sim3d-wrap m-sim"><Sim3DBoundary><Sim3D key={`${light ? "paper" : "dark"}-${jakosc3d}`} jakosc={jakosc3d} material={material3d} source={source} mode={mode} progress={progress} setup={setup} segments={segments} fill={appLayout} ticks={appLayout && layout.ticks} zeroMark={!appLayout || layout.zero ? zeroMark : null} onApi={onApi3d} showStock={showStock} kin={kin} showPath={showPath} onTogglePath={togglePath} pathMode={pv.path} rapid={pv.rapid} colorBy={pv.color} gra={playing} kolizje={styki} /></Sim3DBoundary></div>}
          {asideOver && stateAside}
          {dymekKolizji}
        </div>
        {asideRight && stateAside}
        {appLayout && !compact && (
          <div className="m-hud m-sim m-only">
            {statusStrip}
            {phoneLearn && (
              <section key={activeLine} className="m-learn" aria-label="Co zmienił ten blok" tabIndex={0}>
                {activeLineText && (activeLineText.errors.length ? <p className="sa-desc is-err">{activeLineText.errors.join(" ")}</p> : activeLineText.description ? <p className="sa-desc">{activeLineText.description}</p> : null)}
                <div className="sa-chg"><BlockChanges program={program} activeLine={activeLine} mode={mode} /></div>
              </section>
            )}
          </div>
        )}
        {transportBar}
        {!compact && appLayout && <p className="setup-hint sim-granice m-sim">{GRANICE_KONTROLI}</p>}
        {!compact && !appLayout && learn && <div className="m-sim learn-wrap"><LearnPanel program={program} activeLine={activeLine} mode={mode} /></div>}
        {!compact && st && !asideOn && (
          <div className="sim-state m-sim" aria-label="Stan maszyny">
            <span>{xTekst}</span>{mode === "mill" && <span>Y {fmt(currentPos.y)}</span>}<span>Z {fmt(currentPos.z)}</span>{refTekst && <span title="Położenie punktu referencyjnego zna tylko maszyna, symulator przyjmuje umowne">{refTekst}</span>}{wrzTekst && <span title="Zatrzymane w cyklu od dna otworu do końca wyjazdu">{wrzTekst}</span>}
            <span>G{st.motion ?? "--"}</span><span>G{st.plane}</span><span>{st.absolute ? "G90" : "G91"}</span>
            <span title="Aktywny układ współrzędnych">{wcsLabel(st)}</span>
            {zeroMark && <span title="Zero układu programu w maszynie (układ + G52 + G92 + TRANS)">zero X {fmt(mode === "lathe" ? zeroMark.x * 2 : zeroMark.x)}{mode === "mill" ? ` Y ${fmt(zeroMark.y)}` : ""} Z {fmt(zeroMark.z)}</span>}
            {offsetActive && <span title="Bieżący punkt w układzie programu">prog X {fmt(mode === "lathe" ? progPos.x * 2 : progPos.x)}{mode === "mill" ? ` Y ${fmt(progPos.y)}` : ""} Z {fmt(progPos.z)}</span>}
            <span>G{st.comp}</span>
            <span>F {st.feed ?? "--"}</span>{sTekst.map((x) => <span key={x[0]}>{x}</span>)}
            <span>{st.spindleOn === "off" ? "M05" : st.spindleOn === "cw" ? "M03" : "M04"}</span>
            <span>{st.coolant ? "M08" : "M09"}</span>
            <span>czas {formatTime(program.seconds)}</span>
            <span>{tSlowo} {TOOL_LABEL[activeTool.kind]} {isLatheTool(activeTool.kind) ? `rε${activeTool.d}` : `⌀${activeTool.d}`}</span>
          </div>
        )}

        {!compact && <div className="wb-aside-inline m-tools"><SetupPanel mode={mode} setup={setup} onChange={setSetup} activeTool={activeToolNo} defaultOpen={appLayout} matProgramu={matProgramu} kin={kinSel} kinAuto={kinAuto} onKin={setKinSel} /></div>}
        {!compact && <div className="wb-aside-inline m-sim"><StatsPanel program={program} setup={setup} mode={mode} /></div>}
        {appLayout && !compact && (
          <div className="m-settings m-set m-only">
            <div className="m-set-row">
              <span>Jednostki</span>
              <select aria-label="Jednostki" value={units} onChange={(e) => setUnits(e.target.value as "auto" | "mm" | "inch")}>
                <option value="auto">auto (G20/G21)</option>
                <option value="mm">milimetry</option>
                <option value="inch">cale</option>
              </select>
            </div>
            <div className="m-set-row">
              <span>Tryb podglądu</span>
              <div className="segmented m-seg" role="tablist" aria-label="Tryb podglądu">
                <button type="button" role="tab" aria-selected={!pv.stock} onClick={() => setPvMode("path")}>Tor</button>
                <button type="button" role="tab" aria-selected={pv.stock} onClick={() => setPvMode("stock")}>Materiał</button>
              </div>
            </div>
            <div className="m-set-row">
              <span>Tor narzędzia</span>
              <select aria-label="Tor narzędzia" value={pv.path} onChange={(e) => setPv({ path: e.target.value as PathMode })}>
                {PATH_MODES.map((m) => <option key={m.value} value={m.value}>{m.label}</option>)}
              </select>
            </div>
            <div className="m-set-row">
              <span>Ruchy szybkie G00</span>
              <button type="button" className="m-toggle" role="switch" aria-label="Ruchy szybkie G00" aria-checked={pv.rapid} onClick={() => setPv({ rapid: !pv.rapid })}><PrzelacznikZnak on={pv.rapid} /></button>
            </div>
            <div className="m-set-row">
              <span>Kolor toru wg narzędzia</span>
              <button type="button" className="m-toggle" role="switch" aria-label="Kolor toru wg narzędzia" aria-checked={pv.color === "tool"} onClick={() => setPv({ color: pv.color === "tool" ? "move" : "tool" })}><PrzelacznikZnak on={pv.color === "tool"} /></button>
            </div>
            {pv.stock && (
              <div className="m-set-row">
                <span>Cieniowanie głębokości</span>
                <button type="button" className="m-toggle" role="switch" aria-label="Cieniowanie głębokości" aria-checked={pv.depth} onClick={() => setPv({ depth: !pv.depth })}><PrzelacznikZnak on={pv.depth} /></button>
              </div>
            )}
            <div className="m-set-row">
              <span>Klik w linię programu ustawia narzędzie</span>
              <button type="button" className="m-toggle" role="switch" aria-label="Klik w linię programu ustawia narzędzie" aria-checked={jumpOn} onClick={() => setJump(!jumpOn)}><PrzelacznikZnak on={jumpOn} /></button>
            </div>
            {comp.active && (
              <div className="m-set-row">
                <span>{mode === "lathe" ? "Tor ostrza P (G41/G42)" : "Tor z korekcją G41/G42"}</span>
                <button type="button" className="m-toggle" role="switch" aria-label="Tor z korekcją promienia" aria-checked={showComp} onClick={() => setShowComp((v) => !v)}><PrzelacznikZnak on={showComp} /></button>
              </div>
            )}
            {refSegments && refSegments.length > 0 && (
              <div className="m-set-row">
                <span>Tor wzorcowy</span>
                <button type="button" className="m-toggle" role="switch" aria-label="Tor wzorcowy" aria-checked={showRef} onClick={() => setShowRef((v) => !v)}><PrzelacznikZnak on={showRef} /></button>
              </div>
            )}
            <div className="m-set-row m-set-mode">
              <span>Tryb pracy</span>
              {modeSeg}
            </div>
            <div className="m-set-row m-set-exp">
              <span>Eksport</span>
              <div className="m-set-exp-btns">{exportItems}</div>
            </div>
            {settingsExtra}
          </div>
        )}

        {!compact && (
          <FullscreenSim
            open={fs}
            onClose={() => { setFs(false); setSheet(false); }}
            title={mode === "lathe" ? "Toczenie" : "Frezowanie"}
            toolbar={viewSwitch}
            view={<>{show3d
              ? <Sim3DBoundary><Sim3D key={`${light ? "paper" : "dark"}-${jakosc3d}`} jakosc={jakosc3d} material={material3d} source={source} mode={mode} progress={progress} setup={setup} segments={segments} fill showStock={showStock} kin={kin} showPath={showPath} onTogglePath={togglePath} pathMode={pv.path} rapid={pv.rapid} colorBy={pv.color} gra={playing} kolizje={styki} /></Sim3DBoundary>
              : <div className="c2d c2d-fs"><canvas ref={fsCanvasRef} className={`fs-canvas${measure ? " is-measure" : ""}`} style={{ touchAction: "none" }} {...canvasEvents} />{zoomTools}</div>}{dymekKolizji}</>}
            status={statusStrip}
            transport={transportBar}
            sheetOpen={sheet}
            onSheetToggle={() => setSheet((v) => !v)}
            console={
              <div className="grid gap-2">
                <GcodeEditor value={source} onChange={(v) => onSourceChange?.(v)} activeLine={activeLine} errorLines={errorLines} warnLines={warnLines}
                  onReady={(h) => { editorRef.current = h; }} onCaret={setCaret} onLineClick={onLineClick} />
                <GcodePad onInsert={(t) => editorRef.current?.insert(t)} />
                {issues.length > 0 && (
                  <ul className="sim-issues">
                    {issues.slice(0, 8).map((i, k) => <li key={k} className={i.level}><button type="button" onClick={() => doUwagi(i)} title="Pokaż to miejsce w symulacji">linia {i.line + 1}</button> {i.msg}</li>)}
                  </ul>
                )}
              </div>
            }
          />
        )}
      </div>
      {appLayout && !compact && (
        <nav className="m-simtabs" aria-label="Sekcje symulatora">
          {/* Na telefonie ten pasek zastępuje dolną nawigację serwisu — „Start” prowadzi na stronę główną */}
          <Link href="/" className="m-simtabs-home" onClick={() => setPlaying(false)}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d="M3 11l9-8 9 8M5 10v10h14V10" /></svg>
            <span>Start</span>
          </Link>
          {MTABS.map((t) => (
            <button key={t.id} type="button" aria-pressed={mTab === t.id}
              onClick={() => {
                setMTab(t.id); setPrzelaczone(true);
                // Na telefonie sekcja wypełnia ekran — przewijamy tak, żeby stanowisko zaczynało się pod nagłówkiem.
                // Pozycję liczymy w następnej klatce: po zmianie zakładki znika wybór programu nad stanowiskiem.
                requestAnimationFrame(() => {
                  const el = rootRef.current; if (!el) return;
                  const top = el.getBoundingClientRect().top;
                  if (top < 0 || (t.id === "sim" && (top > 80 || window.scrollY > 0))) el.scrollIntoView({ block: "start", behavior: "smooth" });
                });
              }}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d={t.d} /></svg>
              <span>{t.label}</span>
              {mTab === t.id && <StatusLed state="on" pulse={false} className="dock-led" />}
            </button>
          ))}
        </nav>
      )}
      {!compact && !showcase && (
        <StatusCapsule id={capId} target={stageRef} active={playing || held} playing={playing} held={held}
          block={blockLabel} elapsed={secondsAt(progress, lengths, cumSecs)} total={cumSecs[cumSecs.length - 1] ?? 0}
          tool={tSlowo} mode={runMode} feed={feed} onToggle={togglePlay}
          onBack={appLayout ? () => { setMTab("sim"); setPrzelaczone(true); } : undefined} />
      )}
    </div>
  );
}

/**
 * Postój G04: narzędzie się nie porusza, więc zamiast toru rysujemy w tym miejscu
 * rosnący pierścień i odliczanie sekund — inaczej postój byłby na torze niewidoczny.
 */
function drawDwell(ctx: CanvasRenderingContext2D, sg: Extract<Segment, { kind: "dwell" }>, P: (p: Vec3) => readonly [number, number], done: number, bare: boolean, W: number, H: number) {
  const [dx, dy] = P(sg.from);

  // stały, przygaszony znacznik miejsca postoju — widoczny zawsze, jak reszta toru
  ctx.save();
  ctx.strokeStyle = COLORS.mLine; ctx.lineWidth = 1.3;
  ctx.beginPath(); ctx.arc(dx, dy, 5, 0, Math.PI * 2); ctx.stroke();
  ctx.restore();

  if (done <= 0) return;

  if (done < 1) {
    const ring = 5 + done * 15;
    ctx.save();
    ctx.strokeStyle = COLORS.dwell; ctx.lineWidth = 2; ctx.globalAlpha = 0.9 - done * 0.5;
    ctx.beginPath(); ctx.arc(dx, dy, ring, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
    if (!bare) {
      const remain = Math.max(0, sg.seconds * (1 - done));
      const label = `G04 · ${remain.toFixed(1)} s`;
      ctx.font = mono(11, 600);
      const w = ctx.measureText(label).width + 12;
      // Punkt postoju bywa w narożu podglądu (np. ostatni punkt konturu) — dymek
      // przerzucamy na stronę, po której jest miejsce, żeby nie wychodził z kanwy.
      const bx = dx + 12 + w > W ? dx - 12 - w : dx + 12;
      const by = dy - 20 < 0 ? Math.min(dy + 14, H - 20) : dy - 20;
      ctx.fillStyle = COLORS.hudBg; ctx.fillRect(bx, by, w, 18);
      ctx.strokeStyle = COLORS.mEdge; ctx.lineWidth = 1; ctx.strokeRect(bx, by, w, 18);
      ctx.fillStyle = COLORS.dwell; ctx.fillText(label, bx + 6, by + 13);
    }
  } else {
    ctx.save();
    ctx.fillStyle = COLORS.dwell;
    ctx.beginPath(); ctx.arc(dx, dy, 2.6, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
}

/** Część odcinka od ułamka t0 do t1; `color` — kolor narzędzia zamiast koloru ruchu. */
function drawSegPart(ctx: CanvasRenderingContext2D, sg: Segment, P: (p: Vec3) => readonly [number, number], t0: number, t1: number, alpha: number, bold = false, color?: string) {
  ctx.globalAlpha = alpha; ctx.lineWidth = sg.kind === "rapid" ? (bold ? 1.4 : 1) : (bold ? 2.6 : 1.8);
  ctx.setLineDash(sg.kind === "rapid" ? [5, 4] : []);
  ctx.strokeStyle = color ?? COLORS[sg.kind];
  ctx.beginPath();
  const n = sg.kind === "arc" ? Math.max(1, Math.ceil(48 * (t1 - t0))) : 1;
  const [x0, y0] = P(t0 === 0 ? sg.from : pointAt(sg, t0)); ctx.moveTo(x0, y0);
  for (let i = 1; i <= n; i++) { const [x, y] = P(pointAt(sg, t0 + (i / n) * (t1 - t0))); ctx.lineTo(x, y); }
  ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
}

function drawSeg(ctx: CanvasRenderingContext2D, sg: Segment, P: (p: Vec3) => readonly [number, number], t: number, alpha: number, bold = false) {
  ctx.globalAlpha = alpha; ctx.lineWidth = sg.kind === "rapid" ? (bold ? 1.4 : 1) : (bold ? 2.6 : 1.8);
  ctx.setLineDash(sg.kind === "rapid" ? [5, 4] : []);
  ctx.strokeStyle = COLORS[sg.kind];
  ctx.beginPath();
  const n = sg.kind === "arc" ? 48 : 1;
  const [x0, y0] = P(sg.from); ctx.moveTo(x0, y0);
  for (let i = 1; i <= n; i++) { const [x, y] = P(pointAt(sg, (i / n) * t)); ctx.lineTo(x, y); }
  ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
}

/** Kolorowanie słów G-kodu w widoku pokazowym. */
function highlight(line: string) {
  const parts = line.match(/\([^)]*\)|[A-Za-z][-+0-9.]*|\s+|[^\sA-Za-z]+/g) ?? [line];
  return parts.map((tok, i) => {
    const L = tok[0]?.toUpperCase();
    if (tok.startsWith("(")) return <span key={i} className="t-cm">{tok}</span>;
    if (L === "G") return <span key={i} className="t-g">{tok}</span>;
    if (L === "M") return <span key={i} className="t-m">{tok}</span>;
    if (L === "F" || L === "S") return <span key={i} className="t-fs">{tok}</span>;
    if (L === "T" || L === "H" || L === "D") return <span key={i} className="t-t">{tok}</span>;
    if (L && "XYZIJKR".includes(L)) return <span key={i} className="t-ax">{tok}</span>;
    return <span key={i}>{tok}</span>;
  });
}

/** Nadaje blokom numery N co 5, pomijając komentarze i puste linie. */
function renumber(src: string, step = 5) {
  let n = 0;
  return src.split("\n").map((raw) => {
    const body = raw.replace(/^\s*N\d+\s*/i, "");
    if (!body.trim() || /^\s*[(;%]/.test(body)) return body;
    n += step;
    return `N${n} ${body.trim()}`;
  }).join("\n");
}

/** Usuwa numery bloków. */
function stripNumbers(src: string) {
  return src.split("\n").map((l) => l.replace(/^\s*N\d+\s*/i, "")).join("\n");
}



/** Obrys półfabrykatu dobieranego automatycznie: zakres ruchów roboczych
    powiększony o promień największego narzędzia. */

function stepTo(p: number, lengths: number[], dir: 1 | -1) {
  let acc = 0; const marks = [0];
  for (const l of lengths) { acc += l; marks.push(acc); }
  if (dir > 0) return marks.find((m) => m > p + 1e-6) ?? acc;
  return [...marks].reverse().find((m) => m < p - 1e-6) ?? 0;
}

function boundsOf(segs: Segment[], ha: keyof Vec3, va: keyof Vec3) {
  let minH = Infinity, maxH = -Infinity, minV = Infinity, maxV = -Infinity;
  const add = (p: Vec3) => { minH = Math.min(minH, p[ha]); maxH = Math.max(maxH, p[ha]); minV = Math.min(minV, p[va]); maxV = Math.max(maxV, p[va]); };
  for (const s of segs) {
    add(s.from); add(s.to);
    if (s.kind === "arc") { for (let t = 0; t <= 1; t += 0.05) add(pointAt(s, t)); }
  }
  return { minH, maxH, minV, maxV };
}

function niceStep(x: number) {
  const p = Math.pow(10, Math.floor(Math.log10(x || 1)));
  const m = x / p;
  return (m < 2 ? 2 : m < 5 ? 5 : 10) * p;
}
const round = (v: number) => Math.round(v * 100) / 100;
const fmt = (v: number) => v.toFixed(2);
