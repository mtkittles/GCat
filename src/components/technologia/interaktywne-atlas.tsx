"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";
import { Fig } from "@/components/fig";
import { GALEZIE, metoda, wGalezi, type Galaz } from "@/lib/metody";
import { Odtworz, Przyciski, Suwak, useClock } from "./interaktywne-obliczenia";
import { Pytanie } from "./interaktywne-przedmiot";
import { MECHANIZMY, SCHEMATY } from "./schematy-metod";

/*
  Lekcja 1.2 (raport 01–09, F2b1): atlas 17 metod z drzewem gałęzi i model „Co usuwa materiał?”.
  Przebieg: zegar (pętla z krótkim postojem na końcu) albo ręcznie suwakiem. Bez ruchu schemat stoi w połowie pracy.
*/
const OKRES = 9, PRACA = 7.6, STOP = 0.55;

/** Postęp 0…1 z zegara albo z suwaka; ręczna zmiana zatrzymuje ruch. */
export function usePrzebieg() {
  const [ref, t, play, setPlay] = useClock(true);
  const [reczny, setReczny] = useState<number | null>(null);
  const [t0, setT0] = useState(0);
  const auto = t === 0 ? STOP : Math.min(1, ((t - t0) % OKRES) / PRACA);
  return {
    ref, u: reczny ?? auto, play: play && reczny === null,
    przelacz: (v: boolean) => { if (reczny !== null) { setT0(t - reczny * PRACA); setReczny(null); } setPlay(v); },
    ustaw: (v: number) => { setPlay(false); setReczny(v); },
    /** nowy schemat od początku, chyba że ruch jest zatrzymany */
    odNowa: () => { if (play && reczny === null) setT0(t); },
  };
}

export function AtlasMetod() {
  const id = useId(), k = id.replace(/[^a-zA-Z0-9]/g, "");
  const [wyb, setWyb] = useState("toczenie");
  const [otw, setOtw] = useState<Galaz | null>("wiorowa");
  const [zoom, setZoom] = useState(false);
  const p = usePrzebieg();
  const m = metoda(wyb), g = GALEZIE.find((x) => x.id === m.galaz)!;
  const wybierz = (x: string) => { setWyb(x); p.odNowa(); };
  const Z = 2.4;
  return (
    <Fig id="tam" title={`Atlas metod: ${m.nazwa}`} h={220}
      legend={[["acc", "ruch główny, miejsce skrawania"], ["con", "ruch posuwowy"], "stock"]}
      caption="Schemat ruchu, bez skali."
      notes={<div className="wzor-suwaki fig-ws met-atlas">
        <div className="met-ster">
          <div className="ws-rows met-suwak"><Suwak id={`${id}-u`} sym="Przebieg" min={0} max={100} step={1} v={Math.round(p.u * 100)} set={(v) => p.ustaw(v / 100)} txt={`${Math.round(p.u * 100)}%`} /></div>
          <div className="ia-akcje"><Odtworz play={p.play} set={p.przelacz} /><button type="button" className="ia-play" aria-pressed={zoom} onClick={() => setZoom(!zoom)}>{zoom ? "Cały schemat" : "Powiększ strefę"}</button></div>
        </div>
        <div className="met-drzewo" role="group" aria-label="Metody obróbki ubytkowej">
          {GALEZIE.map((x) => {
            const o = otw === x.id;
            return (
              <div key={x.id} className="met-galaz">
                <button type="button" className="met-g" aria-expanded={o} aria-controls={`${id}-${x.id}`} onClick={() => setOtw(o ? null : x.id)}>
                  <span><small>{x.rodzic}</small><b>{x.nazwa}</b></span><span className="met-ile">{wGalezi(x.id).length}</span><ChevronDown aria-hidden />
                </button>
                <div id={`${id}-${x.id}`} hidden={!o}>
                  <p className="met-go">{x.opis}</p>
                  <div className="mht-chips">{wGalezi(x.id).map((q) => <button key={q.id} type="button" aria-pressed={q.id === wyb} onClick={() => wybierz(q.id)}>{q.nazwa}</button>)}</div>
                </div>
              </div>
            );
          })}
        </div>
        <div className="met-karta" aria-live="polite">
          <p className="met-tyt"><b>{m.nazwa}</b> <span lang="en">{m.en}</span></p>
          <p className="t83-dna">{m.patrz}</p>
          <dl className="met-dl">
            <div><dt>Gałąź</dt><dd>{g.nazwa.toLowerCase()}</dd></div>
            <div><dt>Co usuwa materiał</dt><dd>{m.usuwa}</dd></div>
            <div><dt>Ruch główny</dt><dd>{m.glowny}</dd></div>
            <div><dt>Ruch posuwowy</dt><dd>{m.posuw}</dd></div>
            <div><dt>Narzędzie</dt><dd>{m.narzedzie}</dd></div>
            <div><dt>Obrabiarka</dt><dd>{m.obrabiarka}</dd></div>
            <div><dt>Przykład</dt><dd>{m.przyklad}</dd></div>
          </dl>
          {m.lekcja && <Link href={`/technologia/${m.lekcja}`} className="met-link">Lekcja i programy<ArrowRight aria-hidden /></Link>}
          {m.karta && <Link href={`/technologia/${m.karta}`} className="met-link">Zobacz narzędzie<ArrowRight aria-hidden /></Link>}
        </div>
      </div>}>
      {(c) => {
        const s = SCHEMATY[wyb](p.u, c, `${k}${wyb}`), [zx, zy] = s.z;
        return (
          <g ref={p.ref}>
            <g transform={zoom ? `translate(${(180 - Z * zx).toFixed(2)} ${(110 - Z * zy).toFixed(2)}) scale(${Z})` : undefined}>{s.g}</g>
            {!zoom && s.l}
          </g>
        );
      }}
    </Fig>
  );
}

/* ================= co usuwa materiał: ten sam otwór, cztery mechanizmy ================= */
const CZTERY: Record<string, { schemat: string; nazwa: string; grupa: string; opis: string }> = {
  wiercenie: { schemat: "wiercenie", nazwa: "Wiercenie", grupa: "Skrawanie, obróbka wiórowa", opis: "Krawędź wiertła wchodzi w metal i oddziela wiór. Przed krawędzią jest pełny materiał, za nią nowa powierzchnia." },
  honowanie: { schemat: "honowanie", nazwa: "Honowanie", grupa: "Skrawanie, obróbka ścierna", opis: "Ziarna osełki są związane spoiwem. Każde żłobi drobną rysę i oddziela mikroskopijny wiór." },
  edm: { schemat: "edm", nazwa: "EDM", grupa: "Obróbka elektroerozyjna", opis: "Wyładowanie przeskakuje przez dielektryk, topi i odparowuje odrobinę metalu. Zostaje mały krater, a elektroda nie dotyka przedmiotu." },
  ecm: { schemat: "ecm", nazwa: "ECM", grupa: "Obróbka elektrochemiczna", opis: "Przedmiot jest anodą (+), elektroda katodą (−). Metal rozpuszcza się w elektrolicie, który unosi produkty reakcji." },
};

export function CoUsuwaMaterial() {
  const id = useId(), k = id.replace(/[^a-zA-Z0-9]/g, "");
  const [v, setV] = useState("wiercenie");
  const p = usePrzebieg();
  const q = CZTERY[v];
  return (
    <Fig id="tcu" title="Co usuwa materiał?" h={206}
      caption={<>Z lewej otwór w przekroju, z prawej powiększona strefa zaznaczona kółkiem. To porównanie czterech metod, a nie kolejność obróbki jednej tulei.</>}
      notes={<div className="wzor-suwaki fig-ws fig-obok">
        <Przyciski label="Metoda" radio v={v} set={(x) => { setV(x); p.odNowa(); }} items={Object.entries(CZTERY).map(([a, b]) => [a, b.nazwa])} />
        <div className="ws-rows met-suwak"><Suwak id={`${id}-u`} sym="Przebieg" min={0} max={100} step={1} v={Math.round(p.u * 100)} set={(x) => p.ustaw(x / 100)} txt={`${Math.round(p.u * 100)}%`} /></div>
        <div className="ia-akcje"><Odtworz play={p.play} set={p.przelacz} /></div>
        <div aria-live="polite"><p className="met-tyt"><b>{q.nazwa}</b> <span>{q.grupa}</span></p><p className="t83-dna">{q.opis}</p></div>
      </div>}>
      {(c) => {
        const s = SCHEMATY[q.schemat](p.u, c, `${k}${v}`), S = 0.62, X = (x: number) => -30 + S * x, Y = (y: number) => 34 + S * y;
        const zx = X(s.z[0]), zy = Y(s.z[1]), cx = 262, cy = 103, R = 84, r = 11;
        return (
          <g ref={p.ref}>
            <clipPath id={`${k}l`}><rect x={2} y={0} width={162} height={206} /></clipPath><clipPath id={`${k}k`}><circle cx={cx} cy={cy} r={R} /></clipPath>
            <g clipPath={`url(#${k}l)`}><g transform={`translate(-30 34) scale(${S})`}>{s.g}</g></g>
            <circle cx={zx.toFixed(2)} cy={zy.toFixed(2)} r={r} className="p-acc" />
            <path d={`M${zx.toFixed(2)} ${(zy - r).toFixed(2)}L${cx - 30} ${cy - 78}M${zx.toFixed(2)} ${(zy + r).toFixed(2)}L${cx - 30} ${cy + 78}`} className="p-ext" />
            <g clipPath={`url(#${k}k)`}><circle cx={cx} cy={cy} r={R} className="met-pole" /><g transform={`translate(${cx} ${cy})`}>{MECHANIZMY[v](p.u, c)}</g></g>
            <circle cx={cx} cy={cy} r={R} className="p-acc" />
          </g>
        );
      }}
    </Fig>
  );
}

export function SprawdzMetody() {
  return (
    <div className="wzor-suwaki fig-ws od-sprawdz">
      <Pytanie q="Na karcie operacji widzisz zapis „wykonanie otworu na obrabiarce CNC”. Czy to wystarczy, żeby zaliczyć operację do obróbki wiórowej?" dobra={1}
        odp={["Tak", "Nie"]}
        wyj={() => <>CNC określa sposób sterowania obrabiarką. Otwór mógł powstać za pomocą wiertła albo elektrody. Potrzebujesz informacji o sposobie usuwania materiału.</>} />
      <Pytanie q="Osełka i docierak używają ziaren ściernych. Czym różni się praca ziaren?" dobra={0}
        odp={["W osełce są związane, przy docieraniu luźne", "W osełce są luźne, przy docieraniu związane", "Niczym"]}
        wyj={() => <>Osełka trzyma ziarna w spoiwie. Przy docieraniu ziarna są w zawiesinie albo paście między docierakiem a przedmiotem.</>} />
    </div>
  );
}
