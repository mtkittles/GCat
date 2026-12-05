import { parseProgram, pointAt, segmentLength, type Segment, type Vec3 } from "@/lib/parser";
import { validate } from "@/lib/parser/validate";

export interface CheckResult {
  passed: boolean;
  score: number;          // 0–100
  checks: { ok: boolean; label: string; detail?: string }[];
  /** Protokół geometrii (pakiet G): gdzie tor odbiega od wzorca — do tabeli OK/NOK i podświetlenia na rysunku. */
  geo?: CheckGeo;
}

/** Fragment toru (ciąg punktów) z największą odchyłką w nim. */
export interface DevRun { pts: Vec3[]; dev: number }
export interface CheckGeo {
  tol: number;
  /** tor użytkownika poza wymaganym torem (odchyłka > tol) */
  out: { dev: number; at: Vec3 | null; line: number | null; runs: DevRun[] };
  /** fragmenty wymaganego toru, których tor użytkownika nie pokrywa */
  miss: { dev: number; from: Vec3 | null; to: Vec3 | null; line: number | null; runs: DevRun[] };
  /** linie programu (0-based) do podświetlenia w edytorze */
  lines: number[];
}

const dist = (a: Vec3, b: Vec3) => Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z);

interface Sample { p: Vec3; line: number; seg: number }

/** Próbkuje tor roboczy (bez szybkich przejazdów) co ~0,5 mm; każdy punkt pamięta blok i odcinek. */
function sampleCut(segments: Segment[], step = 0.5): Sample[] {
  const out: Sample[] = [];
  segments.forEach((sg, k) => {
    if (sg.kind === "rapid" || sg.kind === "dwell") return;
    const len = segmentLength(sg);
    const n = Math.max(2, Math.ceil(len / step));
    for (let i = 0; i <= n; i++) out.push({ p: pointAt(sg, i / n), line: sg.line, seg: k });
  });
  return out;
}

/** Odległość każdego punktu z A od najbliższego punktu w B (jednostronna odległość Hausdorffa = maksimum). */
function deviations(a: Sample[], b: Sample[]): number[] {
  return a.map(({ p }) => {
    let best = Infinity;
    for (const { p: q } of b) { const d = dist(p, q); if (d < best) best = d; if (best < 1e-6) break; }
    return best;
  });
}

/** Ciągłe fragmenty punktów z odchyłką > tol (punkty sąsiednie na tym samym odcinku lub stykające się). */
function runsOver(a: Sample[], dev: number[], tol: number): DevRun[] {
  const runs: DevRun[] = [];
  let cur: DevRun | null = null, prev: Sample | null = null;
  a.forEach((s, i) => {
    const bad = dev[i] > tol;
    const joined = prev && cur && dist(prev.p, s.p) < 1.01;
    if (bad) {
      if (!cur || !joined) { cur = { pts: [], dev: 0 }; runs.push(cur); }
      // dołącz punkt graniczny poprzedni, żeby fragment zaczynał się na torze dobrym
      if (cur.pts.length === 0 && prev && dist(prev.p, s.p) < 1.01) cur.pts.push(prev.p);
      cur.pts.push(s.p); cur.dev = Math.max(cur.dev, dev[i]);
    } else if (cur) {
      if (joined) cur.pts.push(s.p);
      cur = null;
    }
    prev = s;
  });
  return runs;
}

const cutLength = (segs: Segment[]) => segs.filter((s) => s.kind !== "rapid").reduce((a, s) => a + segmentLength(s), 0);

export interface ExerciseSpec {
  mode: "mill" | "lathe";
  reference: string;
  tolerance?: number;      // dopuszczalne odchylenie toru [mm]
  requireCodes?: string[]; // kody, które muszą wystąpić (np. ["G02","G41"])
  forbidCodes?: string[];
  maxCutLength?: number;   // margines na długość toru roboczego, w procentach
}

export function checkExercise(source: string, spec: ExerciseSpec): CheckResult {
  const tol = spec.tolerance ?? 0.05;
  const dia = spec.mode === "lathe";
  const user = parseProgram(source, { diameterX: dia });
  const ref = parseProgram(spec.reference, { diameterX: dia });
  const checks: CheckResult["checks"] = [];

  const errs = user.lines.flatMap((l) => l.errors);
  const issues = validate(user).filter((i) => i.level === "error");
  checks.push({ ok: errs.length === 0 && issues.length === 0, label: "Program bez błędów składni", detail: [...errs, ...issues.map((i) => i.msg)][0] });

  const uCut = user.segments.filter((s) => s.kind !== "rapid");
  checks.push({ ok: uCut.length > 0, label: "Program zawiera ruchy robocze" });

  let geo: CheckGeo | undefined;
  if (uCut.length) {
    const a = sampleCut(user.segments), b = sampleCut(ref.segments);
    const dA = deviations(a, b), dB = b.length ? deviations(b, a) : [];
    const devA = a.length && b.length ? Math.max(...dA) : Infinity;   // czy nie skrawasz tam, gdzie nie trzeba
    const devB = a.length && b.length ? Math.max(...dB) : Infinity;   // czy nie brakuje fragmentu konturu
    geo = buildGeo(a, b, dA, dB, devA, devB, tol);
    checks.push({ ok: devA <= tol, label: "Tor roboczy nie wychodzi poza wymagany tor", detail: devA <= tol ? undefined : `największe odchylenie ${devA.toFixed(2)} mm` });
    checks.push({ ok: devB <= tol, label: "Pokryto cały wymagany tor", detail: devB <= tol ? undefined : `niepokryty fragment, odchylenie ${devB.toFixed(2)} mm` });

    if (spec.maxCutLength) {
      const lu = cutLength(user.segments), lr = cutLength(ref.segments);
      const ratio = lu / Math.max(1e-6, lr);
      checks.push({ ok: ratio <= 1 + spec.maxCutLength / 100, label: "Tor nie jest nadmiernie wydłużony", detail: ratio > 1 + spec.maxCutLength / 100 ? `${Math.round((ratio - 1) * 100)}% dłuższy niż wzorcowy` : undefined });
    }
  }

  const up = source.toUpperCase();
  const norm = (c: string) => new RegExp(`(^|[^0-9A-Z])${c[0]}0*${c.slice(1)}([^0-9]|$)`, "m");
  for (const c of spec.requireCodes ?? []) checks.push({ ok: norm(c).test(up), label: `Użyto ${c}` });
  for (const c of spec.forbidCodes ?? []) checks.push({ ok: !norm(c).test(up), label: `Nie użyto ${c}` });

  const passed = checks.every((c) => c.ok);
  const score = Math.round((checks.filter((c) => c.ok).length / checks.length) * 100);
  return { passed, score, checks, geo };
}

/** Miejsca odchyłek i bloki, które za nie odpowiadają. */
function buildGeo(a: Sample[], b: Sample[], dA: number[], dB: number[], devA: number, devB: number, tol: number): CheckGeo {
  const outRuns = runsOver(a, dA, tol), missRuns = runsOver(b, dB, tol);
  // tor poza wzorcem: blok z punktem największej odchyłki
  let iA = -1; dA.forEach((d, i) => { if (d > tol && (iA < 0 || d > dA[iA])) iA = i; });
  // brak fragmentu: najdłuższy niepokryty fragment; za brak odpowiada blok, przy którym tor użytkownika się od niego odrywa
  // (koniec ruchu użytkownika najbliższy początkowi albo końcowi luki)
  const longest = missRuns.reduce<DevRun | null>((m, r) => (!m || r.pts.length > m.pts.length ? r : m), null);
  let missLine: number | null = null;
  if (longest && a.length) {
    const ends = [longest.pts[0], longest.pts[longest.pts.length - 1]];
    let best = Infinity;
    for (const s of a) for (const e of ends) { const d = dist(s.p, e); if (d < best - 1e-9) { best = d; missLine = s.line; } }
  }
  const outLine = iA >= 0 ? a[iA].line : null;
  const lines = [...new Set([outLine, missLine].filter((x): x is number => x != null))];
  return {
    tol,
    out: { dev: Number.isFinite(devA) ? devA : 0, at: iA >= 0 ? a[iA].p : null, line: outLine, runs: outRuns },
    miss: { dev: Number.isFinite(devB) ? devB : 0, from: longest?.pts[0] ?? null, to: longest ? longest.pts[longest.pts.length - 1] : null, line: missLine, runs: missRuns },
    lines,
  };
}
