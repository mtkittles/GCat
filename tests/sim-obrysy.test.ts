import * as THREE from "three";
import { describe, expect, it } from "vitest";
import { krawedzie } from "@/components/simulator/obrysy";

/* Szybkie krawędzie do obrysów w 3D: ten sam wynik co THREE.EdgesGeometry, kilka razy szybciej (płynność na telefonie). */
const seg = (g: THREE.BufferGeometry) => g.getAttribute("position").count / 2;
function teren(n: number) {
  // siatka jak mapa wysokości półfabrykatu: płaska góra, kieszeń prostokątna i otwór okrągły
  const g = new THREE.PlaneGeometry(100, 60, n, n);
  const p = g.getAttribute("position") as THREE.BufferAttribute;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i);
    const kiesz = Math.abs(x + 10) < 25 && Math.abs(y) < 15;
    const otw = Math.hypot(x - 35, y - 15) < 6;
    p.setZ(i, otw ? -20 : kiesz ? -8 : 0);
  }
  g.computeVertexNormals();
  return g;
}

describe("krawędzie do obrysów", () => {
  it("tyle samo odcinków co EdgesGeometry (sześcian, walec, sfera, torus, mapa wysokości)", () => {
    const geos = [new THREE.BoxGeometry(10, 20, 30), new THREE.CylinderGeometry(5, 5, 20, 48), new THREE.CylinderGeometry(5, 5, 20, 48, 1, true),
      new THREE.SphereGeometry(10, 32, 16), new THREE.TorusGeometry(10, 3, 16, 48), teren(80), teren(80).toNonIndexed()];
    for (const g of geos) for (const kat of [1, 30, 40]) expect(seg(krawedzie(g, kat)), `${g.type} ${kat}°`).toBe(seg(new THREE.EdgesGeometry(g, kat)));
  });
  it("szybsze od EdgesGeometry na siatce półfabrykatu (~160 tys. trójkątów)", () => {
    const g = teren(280);
    let t = performance.now(); const a = krawedzie(g, 30); const szybkie = performance.now() - t;
    t = performance.now(); const b = new THREE.EdgesGeometry(g, 30); const three = performance.now() - t;
    expect(seg(a)).toBe(seg(b));
    expect(szybkie).toBeLessThan(three);
  });
});
