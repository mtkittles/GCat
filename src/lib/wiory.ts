/*
  Atlas wiórów (raport 01–09, 07.L02): kształty liczone jako wstęgi w przestrzeni — z tych samych punktów powstaje model 3D
  (components/wiory/scena-wiory.ts) i rysunek SVG na kartach oraz w quizie. Kształty poglądowe, bez skali.
  Opisy ze źródeł artykułu; litera grupy ISO oznacza opisany przykład, nie stałą cechę całej grupy.
*/
export type P3 = [number, number, number];
/** Wstęga: oś, kierunek szerokości (jednostkowy) i szerokość w każdym punkcie; `zew` — druga oś (grzbiet wióra o zmiennej grubości). */
export interface Wstega { os: P3[]; kier: P3[]; w: number[]; zew?: P3[] }

const T2 = Math.PI * 2;
const norm = (v: P3): P3 => { const l = Math.hypot(...v) || 1; return [v[0] / l, v[1] / l, v[2] / l]; };
/** `n` punktów krzywej f(u), u od 0 do 1. */
const wst = (n: number, f: (u: number) => { p: P3; k: P3; w: number }): Wstega => {
  const o: Wstega = { os: [], kier: [], w: [] };
  for (let i = 0; i <= n; i++) { const q = f(i / n); o.os.push(q.p); o.kier.push(norm(q.k)); o.w.push(q.w); }
  return o;
};
/** Zwój wokół osi X: `z` zwojów, skok, promień zależny od u. */
const zwoj = (z: number, skok: number, r: (u: number) => number, w: number, x0 = -(z * skok) / 2, faza = 0): Wstega =>
  wst(Math.round(z * 14), (u) => { const a = u * z * T2 + faza; return { p: [x0 + u * z * skok, r(u) * Math.cos(a), r(u) * Math.sin(a)], k: [1, 0, 0], w }; });
const przesun = (s: Wstega, d: P3, obr = 0): Wstega => {
  const c = Math.cos(obr), n = Math.sin(obr), R = (v: P3): P3 => [v[0] * c - v[1] * n, v[0] * n + v[1] * c, v[2]];
  return { os: s.os.map((p) => { const q = R(p); return [q[0] + d[0], q[1] + d[1], q[2] + d[2]] as P3; }), kier: s.kier.map(R), w: s.w };
};

export type KsztaltW = "splot" | "dluga" | "krotka" | "jeden" | "drobny" | "odlamki" | "schodki" | "przecinek" | "stozek" | "wstega" | "wachlarz" | "segment" | "zygzak" | "igly";
export const KSZTALTY_W: Record<KsztaltW, () => Wstega[]> = {
  splot: () => [wst(150, (u) => { const a = u * 34; return { p: [13 * Math.sin(a * 0.31) + 7 * Math.sin(a * 0.83), 8 * Math.cos(a * 0.53) + 4 * Math.sin(a * 1.1), 9 * Math.sin(a * 0.67 + 1)], k: [Math.sin(a * 0.4), Math.cos(a * 0.4), Math.sin(a * 0.23)], w: 2.1 }; })],
  dluga: () => [zwoj(10, 4.4, () => 5, 3.1)],
  krotka: () => [zwoj(3.4, 4.6, (u) => 6 + u, 3.6)],
  jeden: () => [wst(26, (u) => { const a = u * T2 * 1.05; return { p: [0, (6 + 2.4 * u) * Math.cos(a), (6 + 2.4 * u) * Math.sin(a)], k: [1, 0, 0], w: 5 }; })],
  drobny: () => [[-13, 5, 1], [-5, -6, 4], [4, 6, -3], [12, -3, 3], [2, -1, -6], [-12, -5, -4], [14, 7, 2]].map((d, i) => przesun(wst(6, (u) => { const a = u * 2.1; return { p: [0, 3 * Math.cos(a), 3 * Math.sin(a)], k: [1, 0, 0], w: 3 }; }), d as P3, i * 1.1)),
  odlamki: () => [[-14, 4, 2], [-7, -5, -3], [0, 5, 4], [7, -4, 1], [14, 4, -3], [-2, -1, -6], [11, 9, 3], [-10, 10, -2], [4, -10, 4]].map((d, i) => przesun(wst(2, (u) => ({ p: [0, (u - 0.5) * (3.4 + (i % 3)), 0.6 * Math.sin(i + u * 3)], k: [1, 0.15 * (i % 2), 0.3], w: 2.2 + (i % 4) * 0.7 })), d as P3, i * 0.9)),
  // gładki spód (od strony natarcia) i ząbkowany grzbiet: zbocze łagodne, potem strome
  schodki: () => { const luk = (r: (i: number) => number) => wst(80, (u) => { const a = -0.3 + u * 3.3, q = r(Math.round(u * 80)); return { p: [0, q * Math.cos(a) - 3, q * Math.sin(a) - 5], k: [1, 0, 0], w: 8 }; }); return [{ ...luk(() => 11.4), zew: luk((i) => 12.4 + [0, 0.8, 1.6, 2.4][i % 4]).os }]; },
  przecinek: () => [[-11, 2, 0], [2, -4, 3], [13, 4, -2]].map((d, i) => przesun(wst(16, (u) => { const a = u * T2 * 0.62; return { p: [0, (3.4 + 3.6 * u) * Math.cos(a), (3.4 + 3.6 * u) * Math.sin(a)], k: [1, 0, 0], w: 5.4 }; }), d as P3, i * 0.5)),
  stozek: () => [zwoj(4.2, 5.2, (u) => 1.6 + 6.6 * u, 4.2)],
  wstega: () => [wst(60, (u) => { const a = u * T2 * 1.6; return { p: [(u - 0.5) * 48, 2.6 * Math.sin(u * 7), 2 * Math.cos(u * 5)], k: [0.15, Math.cos(a), Math.sin(a)], w: 5 }; })],
  wachlarz: () => [[-9, 0, 0], [9, 1, 2]].map((d, i) => przesun(wst(14, (u) => { const a = 0.4 + u * 2.5; return { p: [2.5 * u, 6.4 * Math.cos(a), 6.4 * Math.sin(a)], k: [0.35, Math.cos(a), Math.sin(a)], w: 8 }; }), d as P3, i * 0.6)),
  segment: () => [[-10, 1, 0], [9, -1, 2]].map((d, i) => przesun(zwoj(0.95, 5, (u) => 3 + 4.6 * u, 4.6, -2, i), d as P3, i * 0.4)),
  zygzak: () => [wst(40, (u) => { const s = u * 10, k = Math.floor(s), t = s - k, y = (k % 2 ? 1 - 2 * t : 2 * t - 1) * 6.5; return { p: [(u - 0.5) * 34, y, 1.6 * Math.sin(u * 9)], k: [0, 0, 1], w: 5.4 }; })],
  igly: () => Array.from({ length: 13 }, (_, i) => przesun(wst(3, (u) => ({ p: [(u - 0.5) * 9, 0, 0.5 * Math.sin(u * 3 + i)], k: [0, 0.3, 1], w: 0.95 })), [(i % 5) * 6 - 12 + (i % 3), Math.floor(i / 5) * 7 - 7 + (i % 2) * 2, ((i * 3) % 5) - 2], i * 0.8)),
};

const dod = (p: P3, q: P3, s: number): P3 => [p[0] + q[0] * s, p[1] + q[1] * s, p[2] + q[2] * s];
/** Cztery naroża przekroju w każdym punkcie wstęgi: spód lewy i prawy, grzbiet prawy i lewy; `gr` — grubość, gdy wstęga nie ma własnego grzbietu. */
export function przekroje(s: Wstega, gr: number): [P3, P3, P3, P3][] {
  const n = s.os.length;
  return s.os.map((p, i) => {
    const a = s.os[Math.max(0, i - 1)], b = s.os[Math.min(n - 1, i + 1)], k = s.kier[i], t: P3 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], h = s.w[i] / 2;
    const g = s.zew?.[i] ?? dod(p, norm([t[1] * k[2] - t[2] * k[1], t[2] * k[0] - t[0] * k[2], t[0] * k[1] - t[1] * k[0]]), gr);
    return [dod(p, k, h), dod(p, k, -h), dod(g, k, -h), dod(g, k, h)];
  });
}

/** Ściany wstęg rzutowane na ekran (widok z ukosa), od najdalszej; `j` 0…1 — jasność z kierunku ściany. */
export function rzutWstegi(k: KsztaltW, wys: number, szer: number, obr = 0.62, poch = 0.42): { d: string; j: number }[] {
  const co = Math.cos(obr), so = Math.sin(obr), cp = Math.cos(poch), sp = Math.sin(poch);
  const R = ([x, y, z]: P3): P3 => { const x1 = x * co + z * so, z1 = -x * so + z * co; return [x1, y * cp - z1 * sp, y * sp + z1 * cp]; };
  const sciany: { p: P3[]; z: number; j: number }[] = [];
  for (const s of KSZTALTY_W[k]()) {
    const br = przekroje(s, 0).map((q) => q.map(R)), pary = s.zew ? [[0, 1], [1, 2], [2, 3], [3, 0]] : [[0, 1]];   // cienka wstęga: sama powierzchnia
    for (let i = 1; i < br.length; i++) for (const [c, e] of pary) {
      const p = [br[i - 1][c], br[i][c], br[i][e], br[i - 1][e]];
      const a = [0, 1, 2].map((m) => p[1][m] - p[0][m]), b = [0, 1, 2].map((m) => p[3][m] - p[0][m]);
      const n = norm([a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]);
      sciany.push({ p, z: p.reduce((t, q) => t + q[2], 0), j: Math.min(1, Math.abs(n[0] * -0.35 + n[1] * 0.72 + n[2] * 0.6)) });
    }
  }
  const xs = sciany.flatMap((s) => s.p.map((q) => q[0])), ys = sciany.flatMap((s) => s.p.map((q) => q[1]));
  const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys), m = Math.min((szer - 8) / (x1 - x0), (wys - 8) / (y1 - y0));
  const f = (v: number) => Math.round(v * 10) / 10, X = (v: number) => f(szer / 2 + (v - (x0 + x1) / 2) * m), Y = (v: number) => f(wys / 2 - (v - (y0 + y1) / 2) * m);
  return sciany.sort((a, b) => a.z - b.z).map((s) => ({ d: `M${s.p.map((q) => `${X(q[0])} ${Y(q[1])}`).join("L")}Z`, j: Math.round(s.j * 4) / 4 }));
}

/* ───────────── atlas ───────────── */
export type Oper = "toczenie" | "frezowanie" | "wiercenie";
export type GrupaW = "P" | "M" | "K" | "N" | "S" | "H";
export type Postac = "dluga" | "krotka" | "drobna";
export const POSTAC: Record<Postac, string> = { dluga: "długa", krotka: "krótka", drobna: "drobna" };
export interface WpisAtlasu {
  id: string; nazwa: string; ksztalt: KsztaltW; oper: Oper; postac: Postac;
  /** grupy, dla których źródło opisuje ten przykład; pusta = źródło nie wiąże postaci z materiałem */
  grupy: GrupaW[];
  ocena: "dobrze" | "uwaga" | "zalezy"; widac: string; sprawdz: string; zrodlo: string;
}
export const ATLAS: WpisAtlasu[] = [
  { id: "a", nazwa: "Splątana wstęga (typ A)", ksztalt: "splot", oper: "toczenie", postac: "dluga", grupy: ["P"], ocena: "uwaga", widac: "Nieregularny, ciągły wiór bez wyraźnych zwojów. Owija się wokół noża i detalu.", sprawdz: "Po zatrzymaniu maszyny porównaj posuw i głębokość z wykresem łamacza.", zrodlo: "Mitsubishi Materials, Sumitomo Electric" },
  { id: "b", nazwa: "Długa, regularna spirala (typ B)", ksztalt: "dluga", oper: "toczenie", postac: "dluga", grupy: ["P"], ocena: "uwaga", widac: "Równe zwoje, odcinek dłuższy niż 50 mm.", sprawdz: "Czy wióry swobodnie spadają i nie zapychają przenośnika.", zrodlo: "Mitsubishi Materials, Sumitomo Electric" },
  { id: "c", nazwa: "Krótka spirala (typ C)", ksztalt: "krotka", oper: "toczenie", postac: "krotka", grupy: ["P"], ocena: "dobrze", widac: "Od 1 do 5 zwojów, odcinek krótszy niż 50 mm.", sprawdz: "Stan ostrza i powierzchnię. Sam dobry kształt ich nie zastępuje.", zrodlo: "Mitsubishi Materials" },
  { id: "d", nazwa: "Pojedynczy zwój (typ D)", ksztalt: "jeden", oper: "toczenie", postac: "krotka", grupy: ["P"], ocena: "dobrze", widac: "Mniej więcej jeden zwój.", sprawdz: "Stan ostrza i powierzchnię, jak przy typie C.", zrodlo: "Mitsubishi Materials" },
  { id: "e", nazwa: "Drobne kawałki (typ E)", ksztalt: "drobny", oper: "toczenie", postac: "drobna", grupy: ["P"], ocena: "uwaga", widac: "Odcinki krótsze niż jeden zwój. Mogą się rozpryskiwać.", sprawdz: "Posuw, wykruszenia krawędzi i ślady drgań na powierzchni.", zrodlo: "Mitsubishi Materials, Sumitomo Electric" },
  { id: "k", nazwa: "Oddzielne odłamki", ksztalt: "odlamki", oper: "toczenie", postac: "drobna", grupy: ["K"], ocena: "zalezy", widac: "Nieregularne kawałki bez zwojów. Przy żeliwie szarym wiór łamie się samoczynnie.", sprawdz: "Czy to oddzielne fragmenty, czy złamana spirala. Żeliwo sferoidalne może dać wiór ciągły.", zrodlo: "Sandvik Coromant, Mitsubishi Materials" },
  { id: "s", nazwa: "Wiór segmentowy", ksztalt: "schodki", oper: "toczenie", postac: "dluga", grupy: ["S", "H"], ocena: "zalezy", widac: "Ząbki na zewnętrznej stronie, na rysunku wycinek wióra. Opisano je dla Inconelu 718 i stali 100Cr6 o twardości 62 HRC.", sprawdz: "Przekrój w powiększeniu. Z widoku ogólnego segmentów można nie rozpoznać.", zrodlo: "Liu i in. (2021), Čep i in. (2008)" },
  { id: "f", nazwa: "Krótki wiór z jednego zęba", ksztalt: "przecinek", oper: "frezowanie", postac: "krotka", grupy: [], ocena: "zalezy", widac: "Zakrzywiony kawałek. Jest krótki, bo ząb wychodzi z materiału.", sprawdz: "Czy wióry nie zalegają w kieszeni i czy na dnie nie ma rys.", zrodlo: "Sandvik Coromant" },
  { id: "w1", nazwa: "Stożkowa spirala", ksztalt: "stozek", oper: "wiercenie", postac: "krotka", grupy: [], ocena: "dobrze", widac: "Zwoje o rosnącej średnicy. Powstaje przy materiale ciągliwym i małym posuwie.", sprawdz: "Czy łamie się po kilku zwojach.", zrodlo: "Mitsubishi Materials" },
  { id: "w2", nazwa: "Długa wstęga", ksztalt: "wstega", oper: "wiercenie", postac: "dluga", grupy: [], ocena: "uwaga", widac: "Wychodzi z rowka bez zwijania i owija się wokół wiertła.", sprawdz: "Posuw i sposób łamania wióra, po zatrzymaniu maszyny.", zrodlo: "Mitsubishi Materials" },
  { id: "w3", nazwa: "Wachlarz", ksztalt: "wachlarz", oper: "wiercenie", postac: "krotka", grupy: [], ocena: "zalezy", widac: "Szeroki, krótki łuk. Łamią go rowek i ścianka otworu przy dużym posuwie.", sprawdz: "Czy rowek odprowadza wióry na całej głębokości.", zrodlo: "Mitsubishi Materials" },
  { id: "w4", nazwa: "Odcinek złamanej spirali", ksztalt: "segment", oper: "wiercenie", postac: "krotka", grupy: [], ocena: "dobrze", widac: "Spirala złamana o ściankę otworu. Dobrze się odprowadza.", sprawdz: "Nie myl jej z wiórem segmentowym: tu złamał się zwój, tam ząbki powstają w samym materiale.", zrodlo: "Mitsubishi Materials" },
  { id: "w5", nazwa: "Zygzak", ksztalt: "zygzak", oper: "wiercenie", postac: "krotka", grupy: [], ocena: "uwaga", widac: "Wiór złożony jak harmonijka przez kształt rowka. Łatwo zapycha rowek.", sprawdz: "Odprowadzanie wiórów po pierwszych otworach.", zrodlo: "Mitsubishi Materials" },
  { id: "w6", nazwa: "Igły", ksztalt: "igly", oper: "wiercenie", postac: "drobna", grupy: [], ocena: "uwaga", widac: "Cienkie kawałki. Powstają przy drganiach albo w kruchym materiale i mogą się zbijać w rowku.", sprawdz: "Drgania i to, czy rowek jest drożny.", zrodlo: "Mitsubishi Materials" },
];
export const OCENA: Record<WpisAtlasu["ocena"], string> = { dobrze: "korzystny w opisanym przykładzie", uwaga: "wymaga uwagi", zalezy: "zależy od przypadku" };
export interface FiltrW { oper: Oper | null; grupa: GrupaW | null; postac: Postac | null }
/** Filtr materiału zostawia też wpisy bez przypisanej grupy: źródło nie wiąże ich z materiałem. */
export const filtruj = (f: FiltrW) => ATLAS.filter((x) => (!f.oper || x.oper === f.oper) && (!f.postac || x.postac === f.postac) && (!f.grupa || !x.grupy.length || x.grupy.includes(f.grupa)));

/* ───────────── quiz „Rozpoznaj wiór” ───────────── */
export interface PytanieW { id: string; oper: Oper; ksztalt: KsztaltW; pyt: string; odp: string[]; ok: number; dlaczego: string; brak?: string }
export const QUIZ: PytanieW[] = [
  { id: "t1", oper: "toczenie", ksztalt: "splot", pyt: "Toczysz wałek ze stali. Wiór owija się wokół noża. Co robisz najpierw?", odp: ["Zatrzymuję obróbkę", "Zwiększam posuw", "Zmieniam płytkę"], ok: 0, dlaczego: "Najpierw bezpieczeństwo. Dopiero po zatrzymaniu maszyny sprawdza się posuw, głębokość i łamacz." },
  { id: "t2", oper: "toczenie", ksztalt: "krotka", pyt: "Toczenie stali daje krótkie spirale po 3–4 zwoje. Czy to znaczy, że ostrze jest w dobrym stanie?", odp: ["Tak", "Nie", "Za mało danych"], ok: 2, dlaczego: "Kształt jest korzystny dla odprowadzania wióra. O stanie ostrza nic pewnego nie mówi.", brak: "Wygląd krawędzi, wymiar i powierzchnia części." },
  { id: "t3", oper: "toczenie", ksztalt: "drobny", pyt: "Po zmianie parametrów wióry ze stali są bardzo drobne i rozpryskują się. Jak to ocenić?", odp: ["Im krótszy wiór, tym lepiej", "Trzeba sprawdzić posuw i krawędź", "To typ C"], ok: 1, dlaczego: "To typ E. Producenci wiążą go z rozpryskiem, drganiami i wykruszeniami, więc sam krótki wiór nie jest celem." },
  { id: "t4", oper: "toczenie", ksztalt: "odlamki", pyt: "Przy toczeniu żeliwa szarego widać oddzielne odłamki. Czy łamacz jest źle dobrany?", odp: ["Tak, powinny być spirale", "Nie wynika to z kształtu", "Tak, to typ E"], ok: 1, dlaczego: "Żeliwo szare łamie się samoczynnie. Typy A–E opisują wióry ze stali, więc nie przenosi się ich na żeliwo." },
  { id: "t5", oper: "toczenie", ksztalt: "schodki", pyt: "Masz zdjęcie całego wióra z Inconelu 718, bez powiększenia. Czy możesz stwierdzić, że wiór jest segmentowy?", odp: ["Tak, zawsze jest segmentowy", "Nie, Inconel daje wiór ciągły", "Za mało danych"], ok: 2, dlaczego: "Segmenty widać w przekroju pod powiększeniem. Przy małej prędkości opisano też wiór ciągły.", brak: "Zdjęcie przekroju ze skalą i prędkość skrawania." },
  { id: "f1", oper: "frezowanie", ksztalt: "przecinek", pyt: "Wióry po frezowaniu są krótkie, a na dnie kieszeni widać rysy. Czy wióry odprowadzają się prawidłowo?", odp: ["Tak, bo są krótkie", "Nie, rysy zawsze robi wiór", "Za mało danych"], ok: 2, dlaczego: "Krótki kształt wynika z przerywanej pracy zęba. Rysy mogą pochodzić od zalegających wiórów, ale mają też inne przyczyny.", brak: "Czy w kieszeni zostają wióry i czy następny ząb może je ponownie skrawać." },
  { id: "f2", oper: "frezowanie", ksztalt: "przecinek", pyt: "Dlaczego wiór z frezowania jest krótki nawet bez łamacza?", odp: ["Ząb wychodzi z materiału", "Frez łamie go rowkiem", "Materiał jest kruchy"], ok: 0, dlaczego: "Każdy ząb skrawa tylko na części obrotu, więc wiór kończy się razem z jego wyjściem z materiału." },
  { id: "w1", oper: "wiercenie", ksztalt: "zygzak", pyt: "Z otworu wychodzą wióry złożone w harmonijkę. Na co uważać?", odp: ["Na zapchanie rowka", "Na za krótki wiór", "Na nic, to dobry kształt"], ok: 0, dlaczego: "Wiór zygzakowaty gnie się w rowku i łatwo go zapycha. Po pierwszych otworach sprawdź odprowadzanie." },
  { id: "w2", oper: "wiercenie", ksztalt: "segment", pyt: "Wiertło daje krótkie odcinki spirali. Czy to wiór segmentowy, jak przy tytanie?", odp: ["Tak, to samo zjawisko", "Nie, to złamana spirala", "Tak, jeśli materiał jest twardy"], ok: 1, dlaczego: "Spirala złamała się o ściankę otworu. Wiór segmentowy ma ząbki, które powstają w samym materiale." },
  { id: "w3", oper: "wiercenie", ksztalt: "igly", pyt: "Przy wierceniu pojawiły się cienkie igły. Czy na pewno wiertło drga?", odp: ["Tak", "Nie, igły są zawsze normalne", "Za mało danych"], ok: 2, dlaczego: "Igły powstają przy drganiach, ale też w kruchym materiale.", brak: "Rodzaj materiału, dźwięk i ślad w otworze." },
];
