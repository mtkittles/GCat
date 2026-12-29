import { afterEach, describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import * as THREE from "three";
import { innyProgram, poZmianieOkna, tlumienie, DOJAZD, zapamietaj, zapamietana } from "@/components/simulator/kamera3d";
import { PROGRAMS } from "@/content/programy";

/* Kamera widoku 3D stoi tam, gdzie ustawił ją użytkownik (uwaga Łukasza z 2026-12-29: model skakał przy wymianie narzędzia). */
const PKT = [[0, 0, 0], [120, -25, -80], [40, 30, -10], [-20, 5, 60]].map(([x, y, z]) => new THREE.Vector3(x, y, z));
const kamera = (w: number, h: number) => { const k = new THREE.PerspectiveCamera(30, w / h, 1, 8000); k.position.set(150, 190, 210); k.lookAt(50, 0, -30); k.updateMatrixWorld(); k.updateProjectionMatrix(); return k; };
const naEkranie = (k: THREE.PerspectiveCamera, w: number, h: number) => PKT.map((p) => { const q = p.clone().project(k); return [((q.x + 1) / 2) * w, ((1 - q.y) / 2) * h]; });

describe("zmiana wysokości okna", () => {
  it("widok ustawiony przez użytkownika: każdy punkt modelu zostaje w tym samym miejscu ekranu", () => {
    const k = kamera(361, 488), przed = naEkranie(k, 361, 488); let okno = { w: 361, h: 488 };
    for (const h of [461, 488, 520, 430, 488]) { // panel wyższy i niższy, pasek adresu, powrót
      okno = poZmianieOkna(k, okno, 361, h, true);
      naEkranie(k, 361, h).forEach(([x, y], i) => { expect(x).toBeCloseTo(przed[i][0], 6); expect(y).toBeCloseTo(przed[i][1], 6); });
    }
    expect(okno).toEqual({ w: 361, h: 488 });
  });
  it("inna szerokość, zupełnie inny układ albo widok nieustawiony: zwykłe dopasowanie proporcji", () => {
    for (const [w, h, ust] of [[700, 488, true], [361, 300, true], [361, 461, false]] as const) {
      const k = kamera(361, 488); poZmianieOkna(k, { w: 361, h: 488 }, 361, 470, true);
      expect(poZmianieOkna(k, { w: 361, h: 488 }, w, h, ust)).toEqual({ w, h }); expect(k.aspect).toBeCloseTo(w / h, 9); expect(k.view?.enabled ?? false).toBe(false);
      const wzor = kamera(w, h); naEkranie(k, w, h).forEach((p, i) => { const q = naEkranie(wzor, w, h)[i]; expect(p[0]).toBeCloseTo(q[0], 6); expect(p[1]).toBeCloseTo(q[1], 6); });
    }
  });
});

describe("bezwładność", () => {
  it("zależy od czasu, nie od liczby klatek, i po dojeździe nic nie zostaje", () => {
    for (const fps of [15, 30, 60, 120]) { let reszta = 1; for (let t = 0; t < DOJAZD / 1000 - 1e-9; t += 1 / fps) reszta *= 1 - tlumienie(1 / fps); expect(reszta, `${fps}`).toBeLessThan(0.004); }
    expect(tlumienie(0)).toBe(0);
  });
});

describe("kiedy kadrować od nowa", () => {
  const a = PROGRAMS.find((p) => p.slug === "korpus-pelny")!.src;
  afterEach(() => zapamietaj(null));
  it("poprawka w programie zostawia widok, inny program nie", () => {
    expect(innyProgram(a, a)).toBe(false); expect(innyProgram(a, a.replace("X92 F450", "X90 F400"))).toBe(false); expect(innyProgram(a, a + "\n(KONIEC)")).toBe(false); expect(innyProgram(a, "")).toBe(true);
    for (const p of PROGRAMS) if (p.slug !== "korpus-pelny") expect(innyProgram(a, p.src), p.slug).toBe(true);
  });
  it("po ponownym zbudowaniu sceny wraca widok tego samego programu i trybu", () => {
    zapamietaj({ program: a, tryb: "mill", poz: [1, 2, 3], cel: [4, 5, 6] });
    expect(zapamietana(a, "mill")?.poz).toEqual([1, 2, 3]); expect(zapamietana(a, "lathe")).toBeNull(); expect(zapamietana(PROGRAMS.find((p) => p.slug === "plytka-gcat")!.src, "mill")).toBeNull();
  });
  it("panel pod podglądem na telefonie ma stałą wysokość", () => {
    const css = readFileSync("src/app/globals.css", "utf8"), sim = readFileSync("src/components/simulator/Simulator.tsx", "utf8");
    expect(css).toMatch(/\.m-hud \.fs-coords\.is-lathe \{[^}]*height: calc\(2 \*/); expect(css).toMatch(/\.m-hud \.fs-coords \{ flex-wrap: nowrap/); expect(sim).toContain('{!st ? <div className="fs-mod"');
  });
});
