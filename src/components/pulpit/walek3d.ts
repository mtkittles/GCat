import { noz2d, type Pkt } from "@/lib/noze2d";
import { linia, odcinek, szaryN, type Klatka3D, type Model3D, type Widok } from "./bryla3d";
import type { HDetal, HSeg } from "./heroData";

/*
  Wałek toczony na stronie głównej, w tym samym wyglądzie co detale frezowane (bryla3d.ts): zwykłe płótno 2D, to samo światło,
  metal i kolory toru. Zarys trzyma promień co `DZ` mm; nóż obniża go tam, gdzie przejechał. Wałek maluje się od uchwytu do czoła,
  odcinkami o stałym promieniu: ściana walcowa z gradientem w poprzek osi, na końcu odcinka elipsa czoła. Bliższy odcinek zasłania dalszy.
  Nóż i płytka z biblioteki src/lib/noze2d.ts, w skali wałka.
*/
const DZ = 0.25, TAU = Math.PI * 2, UCHWYT = { r: 36, g: 12 };

export class Walek3D implements Model3D {
  private r: Float32Array; private ciety: Uint8Array; private z0: number; private z1: number; private R0: number;
  private segs: HSeg[]; private seg = 0; private f = 0;
  private noz: { plytka: Pkt[]; oprawka: Pkt[]; krawedz: Pkt[]; otwor?: { c: Pkt; r: number } };
  constructor(d: HDetal) {
    this.segs = d.segs; this.z0 = d.stock.x0; this.z1 = d.stock.x1; this.R0 = d.stock.y1;
    const n = Math.round((this.z1 - this.z0) / DZ); this.r = new Float32Array(n); this.ciety = new Uint8Array(n); this.noz = noz2d("zgrubny", 70); this.czysc();
  }
  private czysc() { this.r.fill(this.R0); this.ciety.fill(0); this.seg = 0; this.f = 0; }

  wytnij(seg: number, f: number) {
    if (seg < this.seg || (seg === this.seg && f < this.f)) this.czysc();
    for (let i = this.seg; i <= seg && i < this.segs.length; i++) {
      const s = this.segs[i], do_ = i < seg ? 1 : f, od = i === this.seg ? this.f : 0;
      if (do_ <= od || s.kind === "rapid") continue;
      const p = odcinek(s.pts, od, do_);
      for (let k = 1; k < p.length; k++) {
        const [a, b] = [p[k - 1], p[k]], lo = Math.min(a[0], b[0]), hi = Math.max(a[0], b[0]);
        for (let j = Math.max(0, Math.floor((lo - this.z0) / DZ)); j < Math.min(this.r.length, Math.ceil((hi - this.z0) / DZ)); j++) {
          const z = this.z0 + (j + 0.5) * DZ, u = hi - lo < 1e-9 ? 1 : Math.min(1, Math.max(0, (z - a[0]) / (b[0] - a[0]))), r = a[1] + (b[1] - a[1]) * u;
          if (r < this.r[j] - 1e-6) { this.r[j] = r; this.ciety[j] = 1; }
        }
      }
    }
    this.seg = seg; this.f = f;
  }
  /** Zarys jako odcinki o tym samym promieniu (faza zostaje schodkami co `DZ`). */
  odcinki(): { z0: number; z1: number; r: number; ciety: boolean }[] {
    const out: { z0: number; z1: number; r: number; ciety: boolean }[] = [];
    this.r.forEach((r, j) => { const o = out.at(-1), c = !!this.ciety[j]; if (o && Math.abs(o.r - r) < 1e-3 && o.ciety === c) o.z1 = this.z0 + (j + 1) * DZ; else out.push({ z0: this.z0 + j * DZ, z1: this.z0 + (j + 1) * DZ, r, ciety: c }); });
    return out;
  }

  rysuj(c: CanvasRenderingContext2D, W: number, H: number, dpr: number, w: Widok, { st, kol, tor, goraca }: Klatka3D) {
    // widok z boku i lekko z góry; czoło wałka obrócone do patrzącego. `az` 0 to sam bok
    const az = Math.min(1.15, Math.max(0.18, w.az)), ca = Math.cos(az), sa = Math.sin(az), ce = Math.cos(w.el), se = Math.sin(w.el), dl = this.z1 - this.z0 + UCHWYT.g;
    const wyj = 26, s = Math.min((W * 0.92) / ((dl + wyj) * ca + UCHWYT.r * 2 * sa), (H * 0.92) / ((UCHWYT.r + this.R0 + 26) * ce + (dl + wyj) * sa * se));
    // punkt (z, x, y): oś wałka, w górę, od patrzącego
    const rx = ((dl + wyj) * ca) * s, ox = (W - rx) / 2 + UCHWYT.g * ca * s, oy = H * 0.05 + s * ((this.R0 + 26) * ce) + s * 0.2 * dl * sa * se;
    const P = (z: number, x: number, y = 0): [number, number] => { const zz = z - this.z0; return [ox + s * (zz * ca + y * sa), oy + s * (zz * sa * se - x * ce - y * ca * se)]; };
    c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, W, H);

    // przekrój prostopadły do osi to elipsa: krótsza półoś wzdłuż rzutu osi
    const kat = Math.atan2(sa * se, ca), spl = sa * ce, elipsa = (z: number, r: number, a0 = 0, a1 = TAU) => { const [x, y] = P(z, 0); c.ellipse(x, y, r * s * spl, r * s, kat, a0, a1); };
    const jas = (v: number) => szaryN(v + (kol.jasny ? 22 : 0));
    const walec = (r: number, z: number, [ciemny, sredni, jasny]: readonly number[]) => { const [x, y] = P(z, 0), gx = -Math.sin(kat) * r * s, gy = Math.cos(kat) * r * s, g = c.createLinearGradient(x - gx, y - gy, x + gx, y + gy); for (const [o, v] of [[0, ciemny + 30], [0.2, sredni], [0.34, jasny], [0.5, sredni], [0.8, ciemny], [1, ciemny * 0.72]] as const) g.addColorStop(o, jas(v)); return g; };
    const bryla = (z0: number, z1: number, r: number, bok: readonly number[], czolo: string) => {
      const [x0, y0] = P(z0, 0), [x1, y1] = P(z1, 0), nx = Math.sin(kat) * r * s, ny = -Math.cos(kat) * r * s;
      c.fillStyle = walec(r, z0, bok); c.beginPath(); elipsa(z0, r); c.fill();
      c.beginPath(); c.moveTo(x0 + nx, y0 + ny); c.lineTo(x1 + nx, y1 + ny); c.lineTo(x1 - nx, y1 - ny); c.lineTo(x0 - nx, y0 - ny); c.closePath(); c.fill();
      c.fillStyle = czolo; c.beginPath(); elipsa(z1, r); c.fill();
    };
    const SUR = [58, 112, 150], SWIEZY = [86, 158, 236], STAL = [30, 58, 84];
    // cień na dole
    { const [x, y] = P((this.z0 + this.z1) / 2, -UCHWYT.r - 6); c.save(); c.translate(x, y); c.scale(1, 0.16); const g = c.createRadialGradient(0, 0, 0, 0, 0, dl * 0.72 * s); g.addColorStop(0, kol.jasny ? "rgba(40,36,30,.26)" : "rgba(0,0,0,.7)"); g.addColorStop(1, "rgba(0,0,0,0)"); c.fillStyle = g; c.beginPath(); c.arc(0, 0, dl * 0.72 * s, 0, TAU); c.fill(); c.restore(); }
    // uchwyt trójszczękowy; szczęki obracają się z wrzecionem
    bryla(this.z0 - UCHWYT.g, this.z0 - 3, UCHWYT.r, STAL, jas(66));
    for (let k = 0; k < 3; k++) {
      const a = st.obrot * 0.35 + (k * TAU) / 3, cs = Math.cos(a), sn = Math.sin(a), pkt = (z: number, r: number, b: number): [number, number] => P(z, r * cs - b * sn, r * sn + b * cs);
      for (let z = this.z0 - 3, dz = Math.max(0.15, 0.8 / s); z <= this.z0 + 5; z += dz) { c.fillStyle = jas(z > this.z0 + 5 - dz ? 118 : 74); linia(c, [pkt(z, this.R0, -5.5), pkt(z, UCHWYT.r - 4, -5.5), pkt(z, UCHWYT.r - 4, 5.5), pkt(z, this.R0, 5.5)]); c.closePath(); c.fill(); }
    }
    for (const o of this.odcinki()) bryla(o.z0, o.z1, o.r, o.ciety ? SWIEZY : SUR, jas(o.ciety ? 176 : 128));

    // tor ostrza
    if (tor > 0) {
      c.lineCap = "round"; c.lineJoin = "round";
      for (let i = 0; i <= st.seg && i < this.segs.length; i++) {
        const sg = this.segs[i], teraz = i === st.seg, gor = goraca === sg.line; if (sg.kind === "rapid" && !teraz && !gor) continue;
        const p = teraz ? odcinek(sg.pts, 0, st.f) : sg.pts; if (p.length < 2) continue;
        c.globalAlpha = tor * (teraz || gor ? 1 : 0.6); c.lineWidth = gor ? 4 : teraz ? 2.4 : 1.5; c.strokeStyle = sg.kind === "rapid" ? kol.g0 : sg.kind === "arc" ? kol.g2 : kol.g1; c.setLineDash(sg.kind === "rapid" ? [4, 4] : []);
        linia(c, p.map(([z, x]) => P(z, x))); c.stroke();
      }
      c.setLineDash([]); c.globalAlpha = 1;
    }
    if (st.narzedzie > 0) {
      this.nozNa(c, P, s, st.pos[0], st.pos[1], st, kol, jas);
      // trzonek wychodzi poza kadr: gaśnie ku górze, jak trzon freza
      const g = c.createLinearGradient(0, 0, 0, H * 0.2); g.addColorStop(0, "#000"); g.addColorStop(1, "transparent"); c.globalCompositeOperation = "destination-out"; c.fillStyle = g; c.fillRect(0, 0, W, H * 0.2); c.globalCompositeOperation = "source-over";
    }
  }

  /**
    Nóż w płaszczyźnie osi, jak przy M03 i głowicy za osią: natarcie płytki zwrócone od patrzącego, oprawka przed nią, dlatego
    przezroczysta (ten sam układ co w symulatorze, simulator/narzedzia3d.ts).
  */
  private nozNa(c: CanvasRenderingContext2D, P: (z: number, x: number, y?: number) => [number, number], s: number, z: number, x: number, st: Klatka3D["st"], kol: Klatka3D["kol"], jas: (v: number) => string) {
    const { plytka, oprawka, krawedz, otwor } = this.noz, obrys = (p: Pkt[], y: number) => { linia(c, p.map(([a, b]) => P(z + a, x + b, y))); };
    c.save(); c.globalAlpha = st.narzedzie;
    const krok = Math.max(0.5, 0.9 / s), G = 4.7; // grubość płytki w głąb
    c.fillStyle = jas(92); for (let y = G; y > 0; y -= krok) { obrys(plytka, y); c.closePath(); c.fill(); }
    c.fillStyle = jas(204); obrys(plytka, 0); c.closePath(); c.fill(); c.strokeStyle = jas(60); c.lineWidth = 0.8; c.stroke();
    if (otwor) { c.fillStyle = jas(92); c.beginPath(); for (let k = 0; k <= 20; k++) { const a = (k / 20) * TAU, [u, v] = P(z + otwor.c[0] + otwor.r * Math.cos(a), x + otwor.c[1] + otwor.r * Math.sin(a)); if (k) c.lineTo(u, v); else c.moveTo(u, v); } c.fill(); }
    // pracuje tylko krawędź przy narożu, na długości około głębokości skrawania
    if (st.skrawa) { const [a, b] = krawedz, L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, t = Math.min(1, 4 / L); c.strokeStyle = kol.akcent; c.lineWidth = 2.6; c.lineCap = "round"; linia(c, [P(z, x), P(z + a[0], x + a[1]), P(z + a[0] + (b[0] - a[0]) * t, x + a[1] + (b[1] - a[1]) * t)]); c.stroke(); }
    // oprawka od strony patrzącego: wszystkie plastry w jednej ścieżce, więc krycie się nie sumuje
    const pelna = c.globalAlpha; c.globalAlpha = pelna * (kol.jasny ? 0.5 : 0.56); c.fillStyle = jas(96); c.beginPath();
    for (let y = 0; y >= -14; y -= krok) { oprawka.forEach(([a, b], i) => { const q = P(z + a, x + b, y); if (i) c.lineTo(...q); else c.moveTo(...q); }); c.closePath(); }
    c.fill(); c.globalAlpha = pelna * 0.55; obrys(oprawka, -14); c.closePath(); c.strokeStyle = jas(120); c.lineWidth = 0.9; c.stroke();
    c.restore();
  }
}
