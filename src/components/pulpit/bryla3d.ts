import type { HDetal, HSeg, PoleScian } from "./heroData";
import { Walek3D } from "./walek3d";

/*
  Detale frezowane na stronie głównej (płytka i korpus), rysowane na zwykłym płótnie 2D, bez three.js, żeby pierwszy ekran wczytał się
  od razu. Ten sam model pokazują pokaz na górze, etap „Program” w drodze detalu i okno programu; wałek rysuje walek3d.ts.
  Rzut równoległy z góry: płaszczyzna na stałym Z to jedno przekształcenie afiniczne, więc materiał dzieli się na warstwy między
  głębokościami z programu, maluje w widoku z góry, wycina śladem narzędzia i układa cienkimi plastrami od dołu.
  Plaster wyższy zawsze zasłania niższy, dlatego ściany stopnia, kieszeni, wyspy, rowków i otworów wychodzą same z programu.
  Szybkość: gotowy obraz detalu leży na osobnym płótnie. Gdy kamera stoi, przemalowuje się tylko okolica narzędzia,
  cały detal tylko przy obrocie, zmianie motywu albo rozmiaru.
*/
const K = 6; // piksele obrazu warstwy na 1 mm
const M = 2; // zapas wokół detalu [mm]
const TAU = Math.PI * 2;

export interface Widok { az: number; el: number }
export interface Stan { seg: number; f: number; pos: [number, number, number]; dia: number; wiertlo: boolean; skrawa: boolean; obrot: number; narzedzie: number }
export interface Kolory { g0: string; g1: string; g2: string; akcent: string; jasny: boolean }

/** Rzut punktu na płótno względem środka `sr`: oś Z w górę ekranu, kamera pod kątem `el` nad stołem. */
export function rzut(p: readonly number[], w: Widok, s: number, ox: number, oy: number, sr: readonly [number, number, number]): [number, number] {
  const c = Math.cos(w.az), d = Math.sin(w.az), X = p[0] - sr[0], Y = p[1] - sr[1], Z = p[2] - sr[2];
  return [ox + s * (c * X - d * Y), oy - s * ((d * X + c * Y) * Math.sin(w.el) + Z * Math.cos(w.el))];
}

/** Wspólny sposób użycia obu modeli: wytnij materiał do chwili, potem narysuj klatkę. */
export interface Klatka3D { st: Stan; kol: Kolory; tor: number; podglad?: { pts: HSeg["pts"]; f: number } | null; goraca?: number | null }
export interface Model3D { wytnij(seg: number, f: number): void; rysuj(c: CanvasRenderingContext2D, W: number, H: number, dpr: number, w: Widok, k: Klatka3D): void }
export const WIDOK_FREZ: Widok = { az: -0.52, el: 0.72 }, WIDOK_TOK: Widok = { az: 0.5, el: 0.3 };
export const nowyModel = (d: HDetal): Model3D => (d.mode === "lathe" ? new Walek3D(d) : new Bryla3D(d));

type Prost = [number, number, number, number]; // x0, y0, x1, y1 w mm
const suma = (a: Prost | null, b: Prost): Prost => (a ? [Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.max(a[2], b[2]), Math.max(a[3], b[3])] : b);
interface Warstwa { dno: number; gora: number; maska: CanvasRenderingContext2D; sciana: CanvasRenderingContext2D; wierzch: CanvasRenderingContext2D }

/** Głębokości, na których frez zostawia dno, od najpłytszej: między nimi leżą warstwy materiału. */
export const poziomy = (segs: HSeg[]) => [...new Set(segs.filter((s) => s.cut).map((s) => s.pts.at(-1)![2]))].filter((z) => z < 0).sort((a, b) => b - a);

export class Bryla3D implements Model3D {
  private R: { x0: number; y0: number; x1: number; y1: number; spod: number; dno: number };
  private SR: readonly [number, number, number];
  private TW: number; private TH: number; private CALA: Prost; private pola: PoleScian[];
  private w: Warstwa[]; // od dołu
  private dno: CanvasRenderingContext2D; // najniższa obrobiona płaszczyzna w bieżącym oświetleniu
  private mat: CanvasRenderingContext2D | null = null; // gotowy obraz detalu bez narzędzia
  private tlo: CanvasRenderingContext2D | null = null; // cień i boki podstawy, nie zależą od obróbki
  private klucz = "";
  private brudne: Prost | null;
  private otwory: [number, number, number][] = [];
  private seg = 0; private f = 0; private segs: HSeg[];
  constructor(d: HDetal) {
    const z = poziomy(d.segs), dno = z.at(-1)!, b = d.stock; this.segs = d.segs; this.pola = d.bryla!.pola;
    this.R = { ...b, spod: d.bryla!.spod, dno }; this.SR = [(b.x0 + b.x1) / 2, (b.y0 + b.y1) / 2, d.bryla!.spod / 2];
    this.TW = Math.round((b.x1 - b.x0 + 2 * M) * K); this.TH = Math.round((b.y1 - b.y0 + 2 * M) * K); this.CALA = [b.x0 - M, b.y0 - M, b.x1 + M, b.y1 + M];
    this.w = z.map((dolny, i) => ({ dno: dolny, gora: i ? z[i - 1] : 0, maska: this.plotno(), sciana: this.plotno(), wierzch: this.plotno() })).reverse(); this.dno = this.plotno();
    this.brudne = this.CALA; this.czysc();
  }
  private plotno() { const c = document.createElement("canvas"); c.width = this.TW; c.height = this.TH; return c.getContext("2d")!; }
  private wx(x: number) { return (x - this.R.x0 + M) * K; }
  private wy(y: number) { return (this.R.y1 + M - y) * K; }

  private czysc() {
    const { R } = this;
    for (const { maska: c } of this.w) { c.globalCompositeOperation = "source-over"; c.clearRect(0, 0, this.TW, this.TH); c.fillStyle = "#fff"; c.fillRect(this.wx(R.x0), this.wy(R.y1), (R.x1 - R.x0) * K, (R.y1 - R.y0) * K); c.globalCompositeOperation = "destination-out"; c.lineCap = "round"; c.lineJoin = "round"; }
    this.otwory = []; this.seg = 0; this.f = 0; this.brudne = this.CALA;
  }
  /** Wycina ślad narzędzia do ruchu `seg` i jego części `f`; cofnięcie czasu maluje materiał od nowa. */
  wytnij(seg: number, f: number) {
    if (seg < this.seg || (seg === this.seg && f < this.f)) this.czysc();
    for (let i = this.seg; i <= seg && i < this.segs.length; i++) {
      const s = this.segs[i], do_ = i < seg ? 1 : f, od = i === this.seg ? this.f : 0;
      if (do_ <= od) continue;
      if (s.hole) {
        const [x, y, r] = s.hole, z = s.pts.at(-1)![2];
        if (do_ > 0.35 && od <= 0.35) {
          for (const { maska: c, dno } of this.w) if (z <= dno + 1e-6) { c.beginPath(); c.arc(this.wx(x), this.wy(y), r * K, 0, TAU); c.fill(); }
          if (z < this.R.dno - 1e-6) this.otwory.push([x, y, r]);
          this.brudne = suma(this.brudne, [x - r - 1, y - r - 1, x + r + 1, y + r + 1]);
        }
      } else if (s.cut) {
        const z = s.pts[0][2], pkt = odcinek(s.pts, od, do_), r = s.dia / 2 + 1;
        for (const { maska: c, dno } of this.w) if (z <= dno + 1e-6) {
          c.lineWidth = s.dia * K; c.beginPath(); pkt.forEach((p, k) => (k ? c.lineTo(this.wx(p[0]), this.wy(p[1])) : c.moveTo(this.wx(p[0]), this.wy(p[1])))); c.stroke();
        }
        for (const [x, y] of pkt) this.brudne = suma(this.brudne, [x - r, y - r, x + r, y + r]);
      }
    }
    this.seg = seg; this.f = f;
  }

  rysuj(c: CanvasRenderingContext2D, W: number, H: number, dpr: number, w: Widok, { st, kol, tor, podglad, goraca }: Klatka3D) {
    const { R, SR, TW, TH, CALA } = this, wx = this.wx.bind(this), wy = this.wy.bind(this), sz = R.x1 - R.x0, dl = R.y1 - R.y0, gr0 = -R.spod, prz = Math.hypot(sz, dl);
    const se = Math.sin(w.el), ce = Math.cos(w.el);
    const s = Math.min(W * 0.93 / prz, H * 0.9 / (prz * se + (gr0 + 34) * ce));
    const ox = W / 2, oy = H - s * ((prz * se + gr0 * ce) / 2) - H * 0.05;
    const ca = Math.cos(w.az), sa = Math.sin(w.az);
    const P = (p: readonly number[]) => rzut(p, w, s, ox, oy, SR);
    // światło stoi w miejscu (z lewej, od patrzącego), obraca się przedmiot
    const jas = (kat: number) => { const v = Math.cos(kat + w.az + 2.2); return kol.jasny ? 148 + 40 * v : 104 + 42 * v; };
    const szary = (v: number) => `rgb(${Math.round(v)},${Math.round(v + 6)},${Math.round(v + 14)})`;

    // 1. warstwy w oświetleniu: całe po zmianie widoku, poza tym tylko świeżo obrobione miejsce
    const nowyKlucz = [w.az.toFixed(4), w.el.toFixed(4), W, H, dpr, kol.jasny].join("|"), calosc = nowyKlucz !== this.klucz, obraca = calosc && this.klucz !== "" && !this.brudne;
    if (calosc) { this.klucz = nowyKlucz; this.brudne = CALA; }
    const pole = this.brudne; this.brudne = null;
    if (pole) {
      const [bx, by, bw, bh] = [Math.floor(wx(pole[0])), Math.floor(wy(pole[3])), Math.ceil((pole[2] - pole[0]) * K) + 2, Math.ceil((pole[3] - pole[1]) * K) + 2];
      const wPolu = (t: CanvasRenderingContext2D, maluj: () => void) => { t.save(); t.beginPath(); t.rect(bx, by, bw, bh); t.clip(); t.globalCompositeOperation = "source-over"; t.clearRect(bx, by, bw, bh); maluj(); t.restore(); };
      const wierzch = kol.jasny ? [206, 184] : [176, 142], swiezy = kol.jasny ? [228, 206] : [205, 170];
      const gx = Math.cos(-w.az + 2.4) * TW / 2, gy = -Math.sin(-w.az + 2.4) * TW / 2;
      const swiatlo = (t: CanvasRenderingContext2D, [j, ci]: number[]) => { const gr = t.createLinearGradient(TW / 2 + gx, TH / 2 + gy, TW / 2 - gx, TH / 2 - gy); gr.addColorStop(0, szary(j)); gr.addColorStop(1, szary(ci)); return gr; };
      const stozek = (t: CanvasRenderingContext2D, wsp: number, pole: PoleScian) => {
        const [px, py] = pole.srodek, gr = t.createConicGradient(0, wx(px), wy(py)), odcien = (n: number) => szary(jas(pole.doSrodka ? n + Math.PI : n) * wsp);
        // kąt na płótnie rośnie w dół, więc kąt normalnej ma przeciwny znak
        if (pole.okrag) { for (let i = 0; i <= 24; i++) gr.addColorStop(i / 24, odcien((-i / 24) * TAU)); return gr; }
        // prostokąt: ściana ma jeden odcień aż do naroża
        const nr = Math.atan2(pole.wys, pole.szer);
        const boki: [number, number][] = [[-nr, 0], [nr, 0], [nr, -Math.PI / 2], [Math.PI - nr, -Math.PI / 2], [Math.PI - nr, Math.PI], [Math.PI + nr, Math.PI], [Math.PI + nr, Math.PI / 2], [TAU - nr, Math.PI / 2], [TAU - nr, 0], [TAU, 0]];
        for (const [k, n] of boki) gr.addColorStop(Math.max(0, Math.min(1, k / TAU)), odcien(n)); return gr;
      };
      const zewn: PoleScian = { srodek: [SR[0], SR[1]], szer: sz, wys: dl };
      for (const { maska, sciana, wierzch: gora, gora: z } of this.w) {
        wPolu(sciana, () => {
          sciana.drawImage(maska.canvas, 0, 0); sciana.globalCompositeOperation = "source-atop"; sciana.fillStyle = stozek(sciana, 0.96, zewn); sciana.fillRect(bx, by, bw, bh);
          // kieszeń, rowki i otwory: widać ścianę dalszą, z normalną do środka; wyspa ma normalne na zewnątrz
          for (const p of this.pola) { sciana.fillStyle = stozek(sciana, p.doSrodka ? 0.74 : 0.92, p); sciana.beginPath(); if (p.okrag) sciana.arc(wx(p.srodek[0]), wy(p.srodek[1]), (p.szer / 2) * K, 0, TAU); else sciana.rect(wx(p.srodek[0] - p.szer / 2), wy(p.srodek[1] + p.wys / 2), p.szer * K, p.wys * K); sciana.fill(); }
        });
        wPolu(gora, () => { gora.drawImage(maska.canvas, 0, 0); gora.globalCompositeOperation = "source-atop"; gora.fillStyle = swiatlo(gora, z === 0 ? wierzch : swiezy); gora.fillRect(bx, by, bw, bh); });
      }
      // dno stopnia: świeżo obrobiona płaszczyzna Z−3 z otworami na wylot
      wPolu(this.dno, () => { const t = this.dno; t.fillStyle = swiatlo(t, swiezy); t.fillRect(wx(R.x0), wy(R.y1), sz * K, dl * K); t.fillStyle = kol.jasny ? "#4a5059" : "#15181c"; for (const [x, y, r] of this.otwory) { t.beginPath(); t.arc(wx(x), wy(y), r * K, 0, TAU); t.fill(); } });
    }

    // 2. plastry: obraz warstwy na wysokości z przez przekształcenie afiniczne
    const krok = Math.max(0.12, (obraca ? 1.5 : 1) / (s * ce * Math.min(dpr, 2)));
    const plaster = (t: CanvasRenderingContext2D, img: CanvasImageSource, z: number) => { const k = s / K, [tx, ty] = P([R.x0 - M, R.y1 + M, z]); t.setTransform(dpr * k * ca, -dpr * k * sa * se, dpr * k * sa, dpr * k * ca * se, dpr * tx, dpr * ty); t.drawImage(img, 0, 0); t.setTransform(dpr, 0, 0, dpr, 0, 0); };
    const warstwy = (t: CanvasRenderingContext2D, coPlaster: (z: number) => void) => {
      plaster(t, this.dno.canvas, R.dno);
      for (const { sciana, wierzch, dno, gora } of this.w) { for (let z = dno; z < gora; z += krok) { plaster(t, sciana.canvas, z); coPlaster(z); } plaster(t, wierzch.canvas, gora); }
    };
    const okno = (t: CanvasRenderingContext2D, [x0, y0, x1, y1]: Prost, z0: number, z1: number) => {
      const q = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]].flatMap(([x, y]) => [P([x, y, z0]), P([x, y, z1])]), X = q.map((p) => p[0]), Y = q.map((p) => p[1]);
      const l = Math.floor(Math.min(...X) * dpr - 2) / dpr, g = Math.floor(Math.min(...Y) * dpr - 2) / dpr; t.beginPath(); t.rect(l, g, Math.ceil(Math.max(...X) - l + 2), Math.ceil(Math.max(...Y) - g + 2)); t.clip();
    };
    this.mat ??= document.createElement("canvas").getContext("2d")!; this.tlo ??= document.createElement("canvas").getContext("2d")!;
    const m = this.mat, t = this.tlo;
    for (const x of [m, t]) if (x.canvas.width !== c.canvas.width || x.canvas.height !== c.canvas.height) { x.canvas.width = c.canvas.width; x.canvas.height = c.canvas.height; }
    if (calosc) {
      t.setTransform(dpr, 0, 0, dpr, 0, 0); t.clearRect(0, 0, W, H);
      // cień na stole
      const [cx, cy] = P([SR[0], SR[1], R.spod]), rc = prz * 0.555;
      t.save(); t.translate(cx, cy + 5 * s * ce); t.scale(1, se); const cien = t.createRadialGradient(0, 0, 0.2 * rc * s, 0, 0, rc * s);
      cien.addColorStop(0, kol.jasny ? "rgba(40,36,30,.30)" : "rgba(0,0,0,.75)"); cien.addColorStop(1, "rgba(0,0,0,0)"); t.fillStyle = cien; t.beginPath(); t.arc(0, 0, rc * s, 0, TAU); t.fill(); t.restore();
      // boki dolnej części: widać te, których ściana patrzy na oglądającego
      const nar: [number, number][] = [[R.x0, R.y0], [R.x1, R.y0], [R.x1, R.y1], [R.x0, R.y1]];
      for (let i = 0; i < 4; i++) {
        const n = [-Math.PI / 2, 0, Math.PI / 2, Math.PI][i];
        if (Math.sin(n + w.az) > -1e-3) continue;
        const p = nar[i], q = nar[(i + 1) % 4], v = jas(n);
        const [ax, ay] = P([...p, R.dno]), [bx, by] = P([...q, R.dno]), [dx, dy] = P([...q, R.spod]), [ex, ey] = P([...p, R.spod]);
        const gr = t.createLinearGradient(0, Math.min(ay, by), 0, Math.max(dy, ey)); gr.addColorStop(0, szary(v)); gr.addColorStop(1, szary(v * 0.8));
        t.fillStyle = gr; t.beginPath(); t.moveTo(ax, ay); t.lineTo(bx, by); t.lineTo(dx, dy); t.lineTo(ex, ey); t.closePath(); t.fill();
      }
    }
    if (pole) {
      m.save(); m.setTransform(dpr, 0, 0, dpr, 0, 0); if (pole !== CALA) okno(m, pole, R.dno, 0);
      m.clearRect(0, 0, W, H); m.setTransform(1, 0, 0, 1, 0, 0); m.drawImage(t.canvas, 0, 0); warstwy(m, () => {}); m.restore();
    }

    // 3. klatka: gotowa płytka, a przy narzędziu poniżej wierzchu plastry przeplatane z narzędziem
    c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, c.canvas.width, c.canvas.height); c.drawImage(m.canvas, 0, 0); c.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = this.narzedzie(c, s, st, kol, P, se, ce);
    if (st.narzedzie > 0 && st.pos[2] < 0) { const r = st.dia / 2 + 0.5, [x, y, z] = st.pos; c.save(); okno(c, [x - r, y - r, x + r, y + r], Math.max(z, R.dno), 0); warstwy(c, n.plaster); c.restore(); c.setTransform(dpr, 0, 0, dpr, 0, 0); }

    // tor środka narzędzia: przejechany ślad, na pierwszym planie bieżący ruch
    if (tor > 0) {
      c.lineCap = "round"; c.lineJoin = "round";
      for (let i = 0; i <= st.seg && i < this.segs.length; i++) {
        const sg = this.segs[i]; const teraz = i === st.seg; if ((sg.hole && sg.g !== "G01") || (sg.kind === "rapid" && !teraz)) continue; const pts = i < st.seg ? sg.pts : odcinek(sg.pts, 0, st.f); if (pts.length < 2) continue;
        const gor = goraca === sg.line; c.globalAlpha = tor * (teraz || gor ? 1 : 0.72); c.lineWidth = gor ? 4 : teraz ? 2.4 : 1.6;
        c.strokeStyle = sg.kind === "rapid" ? kol.g0 : sg.kind === "arc" ? kol.g2 : kol.g1; c.setLineDash(sg.kind === "rapid" ? [4, 4] : []); linia(c, pts.map(P)); c.stroke();
      }
      c.setLineDash([]); c.globalAlpha = 1;
    }
    if (podglad && podglad.f > 0) { c.strokeStyle = kol.g2; c.lineWidth = 2.4; c.setLineDash([5, 5]); linia(c, odcinek(podglad.pts, 0, podglad.f).map(P)); c.stroke(); c.setLineDash([]); }
    n.gora();
  }

  /** Frez ⌀10 (trzy ostrza, jak w drogaData.ts) albo wiertło ⌀6 (dwa): plastry poniżej wierzchu płytki i trzon nad nim. */
  private narzedzie(c: CanvasRenderingContext2D, s: number, st: Stan, kol: Kolory, P: (p: readonly number[]) => [number, number], se: number, ce: number) {
    if (st.narzedzie <= 0) return { plaster() {}, gora() {} };
    const [x, y, z] = st.pos, r = st.dia / 2, stozek = st.wiertlo ? r / Math.tan((59 * Math.PI) / 180) : 0, ostrza = st.wiertlo ? 2 : 3, skret = Math.tan((st.wiertlo ? 28 : 38) * Math.PI / 180) / r;
    const dlO = st.wiertlo ? 28 : 22, dl = st.wiertlo ? 44 : 40;
    const prom = (h: number) => (h < stozek ? (r * h) / stozek : r);
    const metal = (cx: number, q: number) => { const g = c.createLinearGradient(cx - q, 0, cx + q, 0), t = kol.jasny ? 14 : 0; for (const [o, v] of [[0, 84], [0.22, 205], [0.4, 238], [0.62, 158], [1, 62]] as const) g.addColorStop(o, szaryN(v + t)); return g; };
    return {
      plaster: (h: number) => { const q = prom(h - z) * s; if (h < z || q <= 0) return; const [px, py] = P([x, y, h]); c.globalAlpha = st.narzedzie; c.fillStyle = metal(px, q); c.beginPath(); c.ellipse(px, py, q, q * se, 0, 0, TAU); c.fill(); c.globalAlpha = 1; },
      gora: () => {
        const od = Math.max(z, 0), R = r * s; const [px, p0] = P([x, y, od]); const yy = (h: number) => p0 - (h - od) * s * ce;
        c.save(); c.globalAlpha = st.narzedzie;
        const gora = z + dl, sciecie = Math.max(od, z + stozek);
        // trzon gaśnie ku górze, dalej jest oprawka poza kadrem
        c.beginPath(); c.moveTo(px - R, yy(gora)); c.lineTo(px - R, yy(sciecie));
        if (st.wiertlo && z >= 0) { c.lineTo(px, yy(z)); c.lineTo(px + R, yy(sciecie)); } else c.ellipse(px, yy(sciecie), R, R * se, 0, Math.PI, 0, true);
        c.lineTo(px + R, yy(gora)); c.closePath(); c.fillStyle = metal(px, R); c.fill(); c.clip();
        // rowki i krawędzie po linii śrubowej; tylko strona od patrzącego
        for (let j = 0; j < ostrza; j++) for (const [dk, szer, kolor] of [[0, r * s * (st.wiertlo ? 0.62 : 0.42), kol.jasny ? "rgba(58,64,72,.85)" : "rgba(24,28,33,.88)"], [st.wiertlo ? 0.52 : 0.34, 1.1, "rgba(255,255,255,.75)"]] as const) {
          c.strokeStyle = kolor; c.lineWidth = szer; c.lineCap = "butt"; let rys = false; c.beginPath();
          for (let h = 0; h <= dlO; h += 0.7) { const kat = st.obrot + (j * TAU) / ostrza + dk + h * skret, wid = Math.sin(kat) < 0.12; const q = prom(h) * s, X = px + q * Math.cos(kat), Y = yy(z + h) - q * Math.sin(kat) * se; if (wid) { if (rys) c.lineTo(X, Y); else c.moveTo(X, Y); } rys = wid; }
          c.stroke();
        }
        const zg = c.createLinearGradient(0, yy(gora), 0, yy(z + dl * 0.62)); zg.addColorStop(0, "#000"); zg.addColorStop(1, "transparent"); c.globalAlpha = 1; c.globalCompositeOperation = "destination-out"; c.fillStyle = zg; c.fillRect(px - R - 1, yy(gora) - 2, 2 * R + 2, dl * 0.4 * s * ce + 2);
        c.restore();
        // pracująca krawędź: tylko ona jest pomarańczowa
        if (st.skrawa) { c.strokeStyle = kol.akcent; c.lineWidth = 2.2; c.lineCap = "round"; c.beginPath(); c.ellipse(px, p0, R, R * se, 0, 0.12 * Math.PI, 0.88 * Math.PI); c.stroke(); }
      },
    };
  }
}
export const szaryN = (v: number) => `rgb(${Math.min(255, v)},${Math.min(255, v + 4)},${Math.min(255, v + 9)})`;
export const linia = (c: CanvasRenderingContext2D, p: [number, number][]) => { c.beginPath(); p.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); };

/** Część toru od ułamka `a` do `b` jego długości (3D). */
export function odcinek(pts: HSeg["pts"], a: number, b: number): HSeg["pts"] {
  if (a <= 0 && b >= 1) return pts;
  const L = [0]; for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1], pts[i][2] - pts[i - 1][2]));
  const cel = L.at(-1)!, A = Math.max(0, a) * cel, B = Math.min(1, b) * cel;
  const w = (d: number): [number, number, number] => { let i = 1; while (i < L.length - 1 && L[i] < d) i++; const t = (d - L[i - 1]) / (L[i] - L[i - 1] || 1), p = pts[i - 1], q = pts[i]; return [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t, p[2] + (q[2] - p[2]) * t]; };
  return [w(A), ...pts.filter((_, i) => L[i] > A && L[i] < B), w(B)];
}

/** Stan narzędzia w chwili (ruch, ułamek ruchu), wspólny dla pokazu, drogi detalu i okna programu. */
export function stanNarzedzia(d: HDetal, seg: number, f: number, obrot: number, narzedzie = 1, gra = true): Stan {
  const s = d.segs[seg], pos = odcinek(s.pts, 0, f).at(-1)!, tok = d.mode === "lathe";
  return { seg, f, pos, dia: s.dia, wiertlo: /wiertło/.test(d.ops[s.op].tool), skrawa: gra && s.kind !== "rapid" && (tok || ((s.cut || !!s.hole) && pos[2] <= 0)), obrot, narzedzie };
}
