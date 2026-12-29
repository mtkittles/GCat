/*
  Uchwyt trójszczękowy w scenie 3D: ten sam na tokarce i na 4. osi. Wymiary (czoło szczęk, zasięg, korpus) podaje symulator,
  bo z tych samych liczb korzysta kontrola kolizji; szczęki dochodzą do średnicy pręta i naprawdę go trzymają.
  Oś uchwytu wzdłuż X sceny, detal po stronie +X. Kształt szczęk (podstawa i stopień) poglądowy.
*/
import * as THREE from "three";
import { WYGLAD_OPRZYRZAD, WYGLAD_SZCZEKI } from "./wyglad3d";

export interface Uchwyt3D { /** czoło szczęk */ x: number; /** długość chwytu szczęk */ chwyt: number; R: number; jawR: number; bodyR: number; bodyLen: number }

export function uchwyt3d(u: Uchwyt3D): THREE.Group {
  const g = new THREE.Group(), stal = new THREE.MeshStandardMaterial({ ...WYGLAD_OPRZYRZAD }), szcz = new THREE.MeshStandardMaterial({ ...WYGLAD_SZCZEKI }), ciemny = new THREE.MeshStandardMaterial({ color: 0x17191c, metalness: 0.3, roughness: 0.8 });
  const xc = u.x - u.chwyt, f = Math.min(2.5, u.bodyR * 0.05), otw = Math.min(u.R + 3, u.bodyR * 0.55);
  const obrot = (p: [number, number][], n = 96) => { const q = new THREE.LatheGeometry(p.map(([x, r]) => new THREE.Vector2(r, x)), n); q.rotateZ(-Math.PI / 2); return q; };
  // korpus: fazy na krawędziach, rowek na czole, otwór na pręt; twarde krawędzie dają osobne odcinki profilu
  const prof: [number, number][] = [[xc - u.bodyLen, otw], [xc - u.bodyLen, u.bodyR - f], [xc - u.bodyLen + f, u.bodyR], [xc - f, u.bodyR], [xc, u.bodyR - f], [xc, otw], [xc - u.bodyLen * 0.6, otw]];
  for (let i = 1; i < prof.length; i++) g.add(new THREE.Mesh(obrot([prof[i - 1], prof[i]]), stal));
  stal.side = THREE.DoubleSide;
  const b = Math.max(9, Math.min(22, u.R * 0.62)), podst = Math.min(8, u.chwyt * 0.42), rz = u.bodyR - f * 1.6;
  for (let k = 0; k < 3; k++) {
    const s = new THREE.Group(); s.rotation.x = (k * 2 * Math.PI) / 3; g.add(s);
    // zarys szczęki w płaszczyźnie (x, promień): podstawa przy czole uchwytu i stopień do zadanego zasięgu
    const sf = Math.min(1.2, b * 0.08), z = (x: number, r: number) => new THREE.Vector2(x, r);
    const ks = new THREE.Shape([z(xc, u.R), z(u.x - sf, u.R), z(u.x, u.R + sf), z(u.x, u.jawR - sf), z(u.x - sf, u.jawR), z(xc + podst, u.jawR), z(xc + podst, rz - sf), z(xc + podst - sf, rz), z(xc, rz)]);
    const ge = new THREE.ExtrudeGeometry(ks, { depth: b - 2 * sf, bevelEnabled: true, bevelThickness: sf, bevelSize: sf * 0.8, bevelOffset: -sf * 0.8, bevelSegments: 1 });
    ge.translate(0, 0, -(b - 2 * sf) / 2); s.add(new THREE.Mesh(ge, szcz));
    // rowek prowadzący w korpusie i śruba w podstawie szczęki
    const row = new THREE.Mesh(new THREE.PlaneGeometry(b + 2.4, u.bodyR - f - otw), ciemny); row.rotation.y = Math.PI / 2; row.position.set(xc + 0.05, (u.bodyR - f + otw) / 2, 0); s.add(row);
    const rs = (u.jawR + rz) / 2, sr = Math.min(3.2, (rz - u.jawR) * 0.28);
    if (sr > 1) { const w = new THREE.Mesh(new THREE.CircleGeometry(sr, 24), ciemny); w.rotation.y = Math.PI / 2; w.position.set(xc + podst + 0.05, rs, 0); s.add(w); }
  }
  // pręt w szczękach i w otworze uchwytu: surowy, dalszy ciąg półfabrykatu
  return g;
}
