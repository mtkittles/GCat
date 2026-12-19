/* Scena „siły na zębie frezu”: X — posuw, scena Y — oś frezu w górę, scena −Z — normalna do posuwu (oś Y modelu). 1 mm = 7 jednostek. */
import * as THREE from "three";
import type { ScenaM } from "@/components/tolerancje3d/hak-sceny";
import { podstawa, T2, type V } from "@/components/tolerancje3d/scena-wspolna";
import { FREZ, katyPracy, silyFrezu, type UstFrez } from "@/lib/sily";
import { strzalki, type Strzalka } from "./strzalki";

export interface UstFrez3 extends UstFrez { kat: number; suma: boolean; przedmiot: boolean }
export interface ScenaF extends ScenaM { ustaw(u: UstFrez3): void }
const M = 7, R = (FREZ.d / 2) * M, RAD = Math.PI / 180, NPS = 0.42;   // NPS — jednostek sceny na niuton
const poz = (kat: number, r = R): [number, number] => [r * Math.sin(kat * RAD), -r * Math.cos(kat * RAD)];

export function utworz(el: HTMLElement, po: () => void): ScenaF | null {
  const S = podstawa(el); if (!S) return null;
  const st = strzalki(S), mF = S.D(new THREE.MeshStandardMaterial({ color: 0x8d96a3, metalness: 0.7, roughness: 0.3 })), mM = S.D(new THREE.MeshStandardMaterial({ color: 0xb9c0c9, metalness: 0.35, roughness: 0.5 }));
  const frez = new THREE.Group(); S.grupa.add(frez);
  const H = 62, HEL = Math.tan(FREZ.helisa * RAD) / R; let nz = 0, klucz = "", mat: THREE.Mesh[] = [], gotowe = false;
  const trzon = new THREE.Mesh(S.D(new THREE.CylinderGeometry(R, R, 26, 48)), mF); trzon.position.y = H + 13; frez.add(trzon);
  const ostrza = S.pow(144, 36, mF); const bryla = S.grupa.children[S.grupa.children.length - 1]; S.grupa.remove(bryla); frez.add(bryla);
  /** Promień przekroju: ostrze na R, za nim grzbiet i rowek. */
  const prof = (a: number, z: number) => { const t = ((a * z) / T2) % 1, u = t < 0 ? t + 1 : t; return R * (u < 0.26 ? 1 - 0.08 * (u / 0.26) : u < 0.5 ? 0.92 - 0.34 * ((u - 0.26) / 0.24) : u < 0.86 ? 0.58 : 0.58 + 0.42 * ((u - 0.86) / 0.14)); };
  const czolo = S.pow(144, 1, mF); const cz = S.grupa.children[S.grupa.children.length - 1]; S.grupa.remove(cz); frez.add(cz);
  const ksztalt = (z: number) => {
    if (z === nz) return; nz = z;
    // ząb nr 1 leży na kącie 0 (oś −Z sceny) przy dolnym czole; helisa prawa: wyżej położony punkt ostrza jest opóźniony
    ostrza.licz((u, v) => { const a = u * T2, y = v * H, r = prof(a, z), f = -a - y * HEL; return { p: [r * Math.sin(f), y, -r * Math.cos(f)] }; });
    czolo.licz((u, v) => { const a = u * T2, r = prof(a, z) * v; return { p: [r * Math.sin(-a), 0, -r * Math.cos(-a)] }; });
  }
  const material = (u: UstFrez) => {
    const k = `${u.ae}|${u.ap}|${u.wsp}`; if (k === klucz) return; klucz = k;
    for (const m of mat) { S.grupa.remove(m); m.geometry.dispose(); } mat = [];
    const L = 62, W = 46, s = u.wsp ? -1 : 1, [a, b] = katyPracy(u), y0 = (R - u.ae * M) * s;
    // obrys widziany z góry (x, y modelu): ściana gotowa, łuk po frezie, powierzchnia przed frezem
    const p: [number, number][] = [[-L, R * s], [0, R * s]];
    for (let i = 1; i <= 24; i++) { const f = u.wsp ? b - ((b - a) * i) / 24 : a + ((b - a) * i) / 24; p.push([R * Math.sin(f * RAD), R * Math.cos(f * RAD)]); }
    p.push([L, y0], [L, (R + W) * s], [-L, (R + W) * s]);
    const dodaj = (q: [number, number][], od: number, h: number) => { const t = new THREE.Shape(); q.forEach(([x, y], i) => (i ? t.lineTo(x, y) : t.moveTo(x, y))); t.closePath(); const g = new THREE.ExtrudeGeometry(t, { depth: h, bevelEnabled: false }); g.rotateX(-Math.PI / 2); g.translate(0, od, 0); const m = new THREE.Mesh(g, mM); S.grupa.add(m); mat.push(m); };
    dodaj(p, 0, u.ap * M); dodaj([[-L, -R - (s < 0 ? W : 18)], [L, -R - (s < 0 ? W : 18)], [L, R + (s > 0 ? W : 18)], [-L, R + (s > 0 ? W : 18)]], -14, 13.8);
  }
  S.start(() => gotowe, { poz: [60, 190, 235], cel: [4, 16, -8], k: 1 }, po); st.motyw();
  return {
    ustaw(u) {
      ksztalt(u.z); material(u); frez.rotation.y = -u.kat * RAD;
      const { zeby, suma } = silyFrezu(u, u.kat), q = u.przedmiot ? -1 : 1, pr = u.przedmiot ? "′" : "", l: Strzalka[] = [];
      const sc = (v: V): V => [v[0] * NPS * q, v[2] * NPS * q, -v[1] * NPS * q];
      if (u.suma) l.push({ od: [0, (u.ap * M) / 2, 0], wek: sc(suma), k: "r", t: `F${pr}` });
      else for (const t of zeby) if (t.ft > 0) {
        const [x, z] = poz(t.kt), s = Math.sin(t.kt * RAD), c = Math.cos(t.kt * RAD), od: V = [x, t.wys * M, z];
        l.push({ od, wek: sc([-t.ft * c, t.ft * s, 0]), k: "c", t: `Ft${pr}` }, { od, wek: sc([-t.fr * s, -t.fr * c, 0]), k: "f", t: `Fr${pr}` }, { od, wek: sc([0, 0, -t.fa]), k: "p", t: `Fa${pr}` });
      }
      st.ustaw(l); gotowe = true; S.render();
    },
    reset: S.reset, motyw() { S.motyw(); st.motyw(); S.render(); }, etykiety: st.etykiety,
    zwolnij() { for (const m of mat) m.geometry.dispose(); S.zwolnij(); },
  };
}
