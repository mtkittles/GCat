/*
  Otoczenie sceny 3D symulatora (paczka „wygląd symulatora”, 2026-12-29): neutralne tło ze strony głównej (daje je CSS,
  płótno jest przezroczyste), światło studyjne, cień na podłodze, siatka co 10 mm blednąca ku brzegom, osie i kadr.
  Kolory toru się nie zmieniają: bez mapowania tonów.
*/
import * as THREE from "three";

/** Odbicia: jasny sufit i dwa pasy światła po bokach, dół ciemny. Metal ma jeden wyraźny blik zamiast wielu. */
export function otoczenie(renderer: THREE.WebGLRenderer, jasny: boolean): THREE.Texture {
  const s = new THREE.Scene(), pokoj = new THREE.Mesh(new THREE.SphereGeometry(10, 32, 24), new THREE.ShaderMaterial({
    side: THREE.BackSide, uniforms: { g: { value: jasny ? 0.86 : 0.55 }, d: { value: jasny ? 0.2 : 0.1 } },
    vertexShader: "varying vec3 p; void main(){ p = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",
    fragmentShader: "uniform float g, d; varying vec3 p; void main(){ float k = mix(d, g, smoothstep(-.35, .85, p.y)); gl_FragColor = vec4(vec3(k, k * 1.01, k * 1.03), 1.); }",
  }));
  s.add(pokoj);
  const lampa = (w: number, h: number, moc: number, x: number, y: number, z: number) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(moc, moc, moc * 1.02), side: THREE.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); };
  lampa(8, 4, jasny ? 3.2 : 3.6, -3.4, 6.6, 4.4); // poza zenitem, żeby wierzch detalu widziany z góry nie był białą plamą
  lampa(2.2, 9, jasny ? 2.4 : 2.8, -8, 2.5, 3.5); lampa(1.4, 8, 1.6, 7.5, 3, -4);
  const pm = new THREE.PMREMGenerator(renderer), t = pm.fromScene(s, 0.035).texture;
  pm.dispose(); s.traverse((o) => { const m = o as THREE.Mesh; if (m.isMesh) { m.geometry.dispose(); (m.material as THREE.Material).dispose(); } });
  return t;
}

/** Światło kierunkowe z cieniem obejmującym dokładnie to, co stoi na scenie. */
export function swiatlo(scene: THREE.Scene, jasny: boolean, cien: boolean) {
  scene.add(new THREE.HemisphereLight(0xffffff, jasny ? 0x8d939c : 0x20242a, jasny ? 0.4 : 0.3));
  const l = new THREE.DirectionalLight(0xffffff, jasny ? 1.55 : 1.6); l.castShadow = cien;
  l.shadow.mapSize.set(2048, 2048); l.shadow.bias = -0.0004; l.shadow.radius = 7; scene.add(l, l.target);
  return {
    /** `bb` — obrabiana część z uchwytem; `top` — najwyższy punkt narzędzia, żeby jego cień też padał. */
    ustaw(bb: THREE.Box3) {
      const c = bb.getCenter(new THREE.Vector3()), R = Math.max(20, bb.getSize(new THREE.Vector3()).length() * 0.62);
      l.position.copy(c).add(new THREE.Vector3(-0.5, 1.5, 0.55).normalize().multiplyScalar(R * 2.4)); l.target.position.copy(c); l.target.updateMatrixWorld();
      const k = l.shadow.camera; k.left = k.bottom = -R; k.right = k.top = R; k.near = R * 0.6; k.far = R * 4.4; k.updateProjectionMatrix();
      l.shadow.normalBias = R * 0.0016;
    },
  };
}

/** Podłoga: miękka plama cienia, cień kierunkowy i siatka co 10 mm (co 50 mm mocniejsza), która blednie ku brzegom. */
export function podloga(scene: THREE.Scene, jasny: boolean, cien: boolean) {
  const g = new THREE.Group(); g.name = "podloga"; scene.add(g);
  const cv = document.createElement("canvas"); cv.width = cv.height = 256;
  const c = cv.getContext("2d")!, gr = c.createRadialGradient(128, 128, 0, 128, 128, 128);
  for (const [o, a] of [[0, 1], [0.45, 0.78], [0.7, 0.34], [0.88, 0.08], [1, 0]] as const) gr.addColorStop(o, jasny ? `rgba(40,36,30,${a * 0.34})` : `rgba(0,0,0,${a * 0.8})`);
  c.fillStyle = gr; c.fillRect(0, 0, 256, 256);
  const plama = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(cv), transparent: true, depthWrite: false, toneMapped: false }));
  plama.rotation.x = -Math.PI / 2; plama.renderOrder = -3; g.add(plama);
  const lapie = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.ShadowMaterial({ opacity: jasny ? 0.13 : 0.4, depthWrite: false, transparent: true }));
  lapie.rotation.x = -Math.PI / 2; lapie.receiveShadow = true; lapie.visible = cien; lapie.renderOrder = -2; g.add(lapie);
  const mat = new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false });
  let siatka: THREE.LineSegments | null = null, klucz = "";
  return {
    grupa: g,
    ustaw(bb: THREE.Box3, y: number) {
      const cx = (bb.min.x + bb.max.x) / 2, cz = (bb.min.z + bb.max.z) / 2, sx = bb.max.x - bb.min.x, sz = bb.max.z - bb.min.z;
      const k = [bb.min.x, bb.max.x, bb.min.z, bb.max.z, y].map((v) => v.toFixed(1)).join("|"); if (k === klucz) return; klucz = k;
      g.position.y = y; plama.position.set(cx, 0.02, cz); plama.scale.set(sx * 1.5 + 14, sz * 1.5 + 14, 1); lapie.position.set(cx, 0.03, cz); lapie.scale.setScalar(Math.max(sx, sz) * 5);
      // linie dzielone na odcinki, żeby krycie malało z odległością od detalu
      const R = Math.max(90, Math.max(sx, sz) * 1.15), krok = R > 420 ? 50 : 10, pos: number[] = [], kol: number[] = [], b = jasny ? [0.36, 0.38, 0.42] : [0.72, 0.76, 0.82];
      const dodaj = (x0: number, z0: number, x1: number, z1: number, m: number) => { for (const [x, z] of [[x0, z0], [x1, z1]]) { const d = Math.hypot(x - cx, z - cz) / R, a = Math.max(0, 1 - d) ** 1.25 * m; pos.push(x, 0, z); kol.push(b[0], b[1], b[2], a); } };
      const N = 28, ile = Math.ceil(R / krok);
      for (const os of [0, 1]) for (let i = -ile; i <= ile; i++) {
        const w = (Math.round((os ? cz : cx) / krok) + i) * krok, m = (w % (krok * 5) === 0 ? 0.42 : 0.2) * (jasny ? 1 : 0.62);
        for (let j = 0; j < N; j++) { const u = -R + (2 * R * j) / N, v = -R + (2 * R * (j + 1)) / N; if (os) dodaj(cx + u, w, cx + v, w, m); else dodaj(w, cz + u, w, cz + v, m); }
      }
      const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute("color", new THREE.Float32BufferAttribute(kol, 4));
      if (siatka) { g.remove(siatka); siatka.geometry.dispose(); }
      siatka = new THREE.LineSegments(geo, mat); siatka.renderOrder = -4; g.add(siatka);
    },
  };
}

/** Osie układu w zerze detalu: kreska i grot. Kierunki jak w programie (Y od patrzącego), nie osie three.js. */
export function osie(lista: { kier: [number, number, number]; kolor: number }[], dl: number): THREE.Group {
  const g = new THREE.Group(); g.name = "osie";
  for (const { kier, kolor } of lista) {
    const m = new THREE.MeshBasicMaterial({ color: kolor }), o = new THREE.Group(), r = dl * 0.011;
    const w = new THREE.Mesh(new THREE.CylinderGeometry(r, r, dl * 0.9, 10), m); w.position.y = dl * 0.45; const s = new THREE.Mesh(new THREE.ConeGeometry(r * 3.4, dl * 0.12, 16), m); s.position.y = dl * 0.94;
    o.add(w, s); o.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(...kier)); g.add(o);
  }
  return g;
}

/**
  Kadr: kamera na kierunku `kier`, tak blisko, jak się da, żeby wszystkie punkty zmieściły się w polu z marginesami
  (w częściach okna: góra, prawo, dół, lewo; tam leżą przyciski). Zwraca położenie kamery i punkt, na który patrzy.
*/
export function kadr(pkt: THREE.Vector3[], kier: THREE.Vector3, fovPion: number, proporcje: number, marg: [number, number, number, number]): { poz: THREE.Vector3; cel: THREE.Vector3 } {
  const f = kier.clone().normalize().negate(), r = new THREE.Vector3().crossVectors(f, new THREE.Vector3(0, 1, 0)); if (r.lengthSq() < 1e-8) r.set(1, 0, 0); r.normalize();
  const u = new THREE.Vector3().crossVectors(r, f), tv = Math.tan((fovPion * Math.PI) / 360), th = tv * proporcje, [mg, mp, md, ml] = marg;
  const zakres = (os: THREE.Vector3, tp: number, tl: number) => { let A = -Infinity, B = Infinity; for (const p of pkt) { const x = p.dot(os), z = p.dot(f); A = Math.max(A, x - tp * z); B = Math.min(B, x + tl * z); } const cz = (B - A) / (tp + tl); return { cz, c: (z: number) => (A + tp * z + (B - tl * z)) / 2 }; };
  const X = zakres(r, th * (1 - 2 * mp), th * (1 - 2 * ml)), Y = zakres(u, tv * (1 - 2 * mg), tv * (1 - 2 * md)), z = Math.min(X.cz, Y.cz);
  const poz = r.clone().multiplyScalar(X.c(z)).addScaledVector(u, Y.c(z)).addScaledVector(f, z);
  // punkt obrotu kamery w środku części, na osi patrzenia
  const srodek = pkt.reduce((s, p) => s + p.dot(f), 0) / pkt.length;
  return { poz, cel: poz.clone().addScaledVector(f, Math.max(1, srodek - z)) };
}
