"use client";

import { useId, useState } from "react";
import { Dim, Fig, T } from "@/components/fig";
import { FREZ, grubosc, katOstrza, katStyku, krawedz, PLYTA, praca, srodekX, szerokosc, type Kierunek } from "@/lib/frezowanie-ruchy";
import type { Pkt } from "@/lib/metody";
import { usePrzebieg } from "./interaktywne-atlas";
import { Odtworz, Przyciski, Suwak } from "./interaktywne-obliczenia";
import { Pytanie } from "./interaktywne-przedmiot";
import { Glowny, n2, P, Posuw } from "./schematy-metod";

/* Lekcja 1.3.2 Frezowanie (raport 01–09, F2c2). Geometria w lib/frezowanie-ruchy.ts, wymiary z programów O3202–O3206. */
const L = (pts: Pkt[]) => pts.map(([x, y], i) => `${i ? "L" : "M"}${n2(x)} ${n2(y)}`).join("");
const pl1 = (v: number) => String(Math.round(v * 10) / 10).replace(".", ",").replace("-", "−");
const seria = (a: number, b: number, n: number) => Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n);

/* ================= które krawędzie freza pracują ================= */
const USTAW: Record<string, { nazwa: string; y: number; z: number }> = {
  sciana: { nazwa: "Bok płyty", y: -3, z: -12.5 },
  stopien: { nazwa: "Stopień", y: -1, z: -3 },
  rowek: { nazwa: "Rowek", y: 25, z: -3 },
};
const ODMIANA = ["", "swobodne: jedna powierzchnia", "niepełne: dwie powierzchnie", "pełne: trzy powierzchnie"];

export function KtoreKrawedzie() {
  const id = useId();
  const [k, setK] = useState("stopien"), [y, setY] = useState(USTAW.stopien.y);
  const z = USTAW[k].z, w = praca(y, z), R = FREZ.D / 2;
  const s = 5.2, X = (v: number) => 66 + s * v, Y = (v: number) => 98 - s * v;
  const lewa = Math.max(0, y - R), prawa = y + R, dol = Math.max(z, -PLYTA.z), tnie = w.ae > 0;
  const zarys: Pkt[] = !tnie ? [[0, 0], [PLYTA.y, 0], [PLYTA.y, -PLYTA.z], [0, -PLYTA.z]]
    : lewa > 0 ? [[0, 0], [lewa, 0], [lewa, dol], [prawa, dol], [prawa, 0], [PLYTA.y, 0], [PLYTA.y, -PLYTA.z], [0, -PLYTA.z]]
      : [[0, dol], [prawa, dol], [prawa, 0], [PLYTA.y, 0], [PLYTA.y, -PLYTA.z], [0, -PLYTA.z]];
  const pr = (p: Pkt[]) => p.map(([a, b]) => [X(a), Y(b)] as Pkt);
  const przez = lewa > 0 && !w.dno; // frez przeszedł przez całą grubość: dwie osobne części
  const co = !tnie ? "nic, frez nie dotyka płyty" : w.dno ? "obwód i czoło" : "tylko obwód";
  const pow = !tnie ? "brak" : [w.sciany === 2 ? "dwie ścianki" : "jedna ścianka", w.dno ? "dno" : ""].filter(Boolean).join(" i ");
  return (
    <Fig id="tkk" title="Które krawędzie freza pracują?" h={196} legend={[["acc", "pracujące krawędzie"], "stock", "tool"]}
      caption="Przekrój płyty 50 × 12 mm w poprzek posuwu, frez ⌀10. Wymiary w skali."
      notes={<div className="wzor-suwaki fig-ws fig-obok">
        <Przyciski label="Zabieg" radio v={k} set={(v) => { setK(v); setY(USTAW[v].y); }} items={Object.entries(USTAW).map(([a, b]) => [a, b.nazwa])} />
        <div className="ws-rows met-suwak"><Suwak id={`${id}-y`} sym="Oś freza Y" min={-7} max={25} step={1} v={y} set={setY} txt={`${pl1(y)} mm`} /></div>
        <dl className="met-dl" aria-live="polite">
          <div><dt>Szerokość ae</dt><dd>{pl1(w.ae)} mm</dd></div>
          <div><dt>Pracuje</dt><dd>{co}</dd></div>
          <div><dt>Powstaje</dt><dd>{pow}</dd></div>
          <div><dt>Frezowanie</dt><dd>{ODMIANA[w.ile] || "brak"}</dd></div>
        </dl>
      </div>}>
      {(c) => (
        <g>
          {przez ? <><path d={P(pr([[0, 0], [lewa, 0], [lewa, -12], [0, -12]]))} fill={c.hatch} className="p-con" /><path d={P(pr([[prawa, 0], [50, 0], [50, -12], [prawa, -12]]))} fill={c.hatch} className="p-con" /></>
            : <path d={P(pr(w.dno || !tnie ? zarys : [[prawa, 0], [50, 0], [50, -12], [prawa, -12]]))} fill={c.hatch} className="p-con" />}
          <rect x={n2(X(y - R))} y={26} width={R * 2 * s} height={n2(Y(z) - 26)} className="cutter" />
          <rect x={n2(X(y - R) - 5)} y={6} width={R * 2 * s + 10} height={20} className="holder" />
          {[0, 1, 2, 3, 4, 5].map((i) => { const a = 34 + i * 24, b = a + 20; return b < Y(z) - 1 ? <path key={i} d={`M${n2(X(y - R))} ${b}L${n2(X(y + R))} ${a}`} className="met-rowek" /> : null; })}
          <line x1={n2(X(y))} y1={2} x2={n2(X(y))} y2={n2(Y(z) + 8)} className="axis-c" />
          {tnie && <g className="p-acc thick"><path d={`M${n2(X(prawa))} ${Y(0)}V${n2(Y(dol))}`} />{lewa > 0 && <path d={`M${n2(X(lewa))} ${Y(0)}V${n2(Y(dol))}`} />}{w.dno && <path d={`M${n2(X(lewa))} ${n2(Y(z))}H${n2(X(prawa))}`} />}</g>}
          {tnie && w.ae < 3 && <g><path d={`M${n2(X(lewa))} ${Y(-12) + 3}v18M${n2(X(prawa))} ${Y(-12) + 3}v18`} className="p-ext" /><T x={n2(X(prawa) + 5)} y={Y(-12) + 20} cls="t-mono t-dim">{`ae ${pl1(w.ae)}`}</T></g>}
          {w.ae >= 3 && <Dim c={c} x1={X(lewa)} y1={Y(-12)} x2={X(prawa)} y2={Y(-12)} off={18} label={`ae ${pl1(w.ae)}`} lside={1} />}
          <T x={X(0) - 4} y={Y(-12) + 14} anchor="end" cls="t-mono t-dim">Y0</T>
        </g>
      )}
    </Fig>
  );
}

/* ================= współbieżne i przeciwbieżne ================= */
const KIER: Record<Kierunek, { nazwa: string; srodek: string; przedmiot: string; h: string; zwrot: string }> = {
  wsp: { nazwa: "Współbieżne", srodek: "w lewo, X90 → X−10", przedmiot: "w prawo", h: "od największej do zera", zwrot: "Zwroty są zgodne, więc to frezowanie współbieżne." },
  prz: { nazwa: "Przeciwbieżne", srodek: "w prawo, X−10 → X90", przedmiot: "w lewo", h: "od zera do największej", zwrot: "Zwroty są przeciwne, więc to frezowanie przeciwbieżne." },
};

export function KierunekFrezowania() {
  const id = useId(), k = id.replace(/[^a-zA-Z0-9]/g, "");
  const [kier, setKier] = useState<Kierunek>("wsp");
  const p = usePrzebieg();
  const o = KIER[kier], d = kier === "wsp" ? -1 : 1, R = FREZ.D / 2, A = katStyku(szerokosc(FREZ.Y));
  /* góra: cała płyta w skali */
  const s = 3.2, X = (x: number) => 52 + s * x, Y = (y: number) => 72 - s * y, cx = srodekX(kier, p.u);
  const dolna = seria(0, 80, 320).map((x) => [X(x), Y(krawedz(kier, x, cx))] as Pkt);
  const styk = seria(0, A, 24).map((a) => [cx + d * R * Math.sin(a), FREZ.Y + R * Math.cos(a)] as Pkt).filter(([x]) => x >= 0 && x <= 80).map(([x, y]) => [X(x), Y(y)] as Pkt);
  /* powiększenie: jedno ostrze, oś x′ w stronę posuwu freza */
  const q = 36, f = 0.7, zx = 180 - d * 72, zy = 238, U = (a: number, r: number): Pkt => [zx + d * q * r * Math.sin(a), zy - q * (r * Math.cos(a) + FREZ.Y)];
  const wew = (a: number) => Math.max(-f * Math.sin(a) + Math.sqrt(R * R - (f * Math.cos(a)) ** 2), -FREZ.Y / Math.cos(a));
  const at = katOstrza(kier, p.u), m = kier === "wsp" ? -1 : 1, ob = Math.min(A, Math.max(0, at));
  const plat = (a: number, b: number): Pkt[] => { const t = seria(a, b, 30); return [...t.map((v) => U(v, R)), ...t.reverse().map((v) => U(v, wew(v)))]; };
  const zostalo: [number, number] = kier === "wsp" ? [0, ob] : [ob, A], zdjete: [number, number] = kier === "wsp" ? [ob, A] : [0, ob];
  const tyl = d < 0 ? 356 : 4, przod = d < 0 ? 4 : 356;
  const cialo: Pkt[] = [[tyl, zy - q * 2], ...seria(0, A, 40).map((a) => U(a, R)), [przod, zy], [przod, 120], [tyl, 120]];
  const tip = U(at, R), zab: Pkt[] = [tip, U(at - m * 0.17, R - 0.12), U(at - m * 0.22, R - 1.25), U(at - m * 0.03, R - 1.25)];
  /* wykres pod powiększeniem: ta sama oś pozioma co łuk styku */
  const wy = 306, Hx = (a: number) => zx + d * q * R * Math.sin(a), Hy = (a: number) => wy - 42 * grubosc(a, 1);
  const wyk = (a: number, b: number): Pkt[] => [[Hx(a), wy], ...seria(a, b, 24).map((v) => [Hx(v), Hy(v)] as Pkt), [Hx(b), wy]];
  const wStyku = at > 0 && at < A, strz: Pkt[] = [U(at + m * 0.05, R - 1.15), U(at + m * 0.27, R - 1.15)];
  return (
    <Fig id="tkf" title={`Kierunek frezowania: ${o.nazwa.toLowerCase()}`} h={322} legend={[["acc", "ruch ostrza, łuk styku, warstwa"], ["con", "posuw"], "stock"]}
      caption="Widok od +Z, obroty M03. Górny rysunek jest w skali, a w powiększeniu grubość warstwy jest przesadzona."
      notes={<div className="wzor-suwaki fig-ws fig-obok">
        <Przyciski label="Kierunek" radio v={kier} set={(v) => { setKier(v as Kierunek); p.odNowa(); }} items={[["wsp", "Współbieżne"], ["prz", "Przeciwbieżne"]]} />
        <div className="ws-rows met-suwak"><Suwak id={`${id}-u`} sym="Przebieg" min={0} max={100} step={1} v={Math.round(p.u * 100)} set={(v) => p.ustaw(v / 100)} txt={`${Math.round(p.u * 100)}%`} /></div>
        <div className="ia-akcje"><Odtworz play={p.play} set={p.przelacz} /></div>
        <div aria-live="polite"><dl className="met-dl">
          <div><dt>Środek freza</dt><dd>{o.srodek}</dd></div>
          <div><dt>Przedmiot względem freza</dt><dd>{o.przedmiot}</dd></div>
          <div><dt>Ostrze u góry obwodu</dt><dd>w prawo</dd></div>
          <div><dt>Grubość warstwy</dt><dd>{o.h}</dd></div>
        </dl><p className="t83-dna">{o.zwrot}</p></div>
      </div>}>
      {(c) => (
        <g ref={p.ref}>
          <path d={P([[X(0), 16], ...dolna, [X(80), 16]])} fill={c.hatch} stroke="none" /><path d={L([[X(0), 16], ...dolna, [X(80), 16]])} className="p-con" fill="none" />
          <circle cx={n2(X(cx))} cy={Y(FREZ.Y)} r={R * s} className="cutter" />
          <Glowny c={c} d={`M${n2(X(cx) - 7)} ${n2(Y(FREZ.Y) + 5)}A8.6 8.6 0 1 1 ${n2(X(cx) + 7)} ${n2(Y(FREZ.Y) + 5)}`} />
          {styk.length > 1 && <path d={L(styk)} className="p-acc thick" fill="none" />}
          <Posuw c={c} d={`M${n2(X(cx) - d * 15)} 107H${n2(X(cx) + d * 15)}`} />
          <T x={X(80)} y={12} anchor="end" cls="t-sm t-mut">płyta 80 mm, krawędź Y0</T>
          <clipPath id={`${k}-z`}><rect x={4} y={122} width={352} height={132} /></clipPath>
          <g clipPath={`url(#${k}-z)`}>
            <path d={P(cialo)} fill={c.hatch} stroke="none" /><path d={L(cialo.slice(0, -2))} className="p-con" fill="none" />
            <circle cx={zx} cy={zy - q * FREZ.Y} r={q * R} className="p-cons" fill="none" />
            {zdjete[1] - zdjete[0] > 0.01 && <path d={P(plat(...zdjete))} className="p-cons" />}
            {zostalo[1] - zostalo[0] > 0.01 && <path d={P(plat(...zostalo))} className="met-wior-f" />}
            <path d={P(zab)} className="cutter" />{wStyku && <path d={L([tip, zab[3]])} className="p-acc thick" fill="none" />}
            <Glowny c={c} d={L(strz)} />
            <Posuw c={c} d={`M${180 + d * 20} 142H${180 - d * 20}`} />
          </g>
          <rect x={4} y={122} width={352} height={132} rx={6} fill="none" className="p-ext" />
          <T x={12} y={136} cls="t-sm t-mut">jedno ostrze</T><T x={348} y={136} anchor="end" cls="t-sm t-mut">posuw przedmiotu</T>
          <path d={P(wyk(0, A))} className="p-cons" />{zdjete[1] - zdjete[0] > 0.01 && <path d={P(wyk(...zdjete))} className="met-wior-f" />}
          <line x1={100} y1={wy} x2={260} y2={wy} className="p-dim" />
          <T x={96} y={wy - 8} anchor="end" cls="t-sm">wejście</T><T x={264} y={wy - 8} cls="t-sm">wyjście</T>
          <T x={180} y={wy + 13} anchor="middle" cls="t-sm t-mut">grubość warstwy na drodze ostrza</T>
        </g>
      )}
    </Fig>
  );
}

export function SprawdzFrezowanie() {
  return (
    <div className="wzor-suwaki fig-ws od-sprawdz">
      <Pytanie q="Masz gotowy stopień po frezowaniu. Czy z jego wymiarów odczytasz, czy frezowano współbieżnie?" dobra={1} odp={["Tak", "Nie"]}
        wyj={() => <>Oba programy dają stopień 2 × 3 mm. Kierunek poznasz z programu: sprawdź obroty, zwrot ruchu i stronę, po której leży materiał.</>} />
      <Pytanie q="Oś freza ⌀10 jedzie po Y−1, a krawędź płyty leży na Y0. Jak szeroki będzie stopień?" dobra={0} odp={["4 mm", "5 mm", "9 mm"]}
        wyj={() => <>Promień freza to 5 mm, więc obwód sięga do Y4. Tak pracuje program „Walcowo-czołowe”.</>} />
      <Pytanie q="Frez z obrotami M03 jedzie w lewo, ale teraz przy górnej krawędzi płyty. Czy to nadal frezowanie współbieżne?" dobra={1} odp={["Tak", "Nie"]}
        wyj={() => <>Materiał leży teraz pod frezem, a ostrze na dole obwodu porusza się w lewo. Przedmiot względem freza jedzie w prawo, więc zwroty są przeciwne. To frezowanie przeciwbieżne.</>} />
      <Pytanie q="Naroże obrysu ma R5, a frez ma promień 5 mm. Jaki promień ma tor środka freza?" dobra={2} odp={["R0", "R5", "R10"]}
        wyj={() => <>Przy narożu zewnętrznym do promienia obrysu dodajesz promień freza: 5 + 5 = 10 mm. Zobacz bloki G02 w programie „Kontur zewnętrzny”.</>} />
    </div>
  );
}
