"use client";
/*
  „Igła na powierzchni” (2026-12-16): próbka po obróbce w 3D, igła profilometru jedzie pod zadanym kątem do śladów, pod spodem
  rysuje się profil. Pokazuje, dlaczego mierzy się w poprzek śladów. Rachunki i powierzchnie: lib/chropowatosc.ts.
*/
import { useEffect, useId, useMemo, useState } from "react";
import PasekRysunku from "@/components/PasekRysunku";
import { Odtworz, Przyciski, Przywroc, Suwak, WidokPoczatkowy } from "@/components/sterowanie";
import { useModel3D, usePrzejazd } from "@/components/tolerancje3d/hak-sceny";
import { raSladu, slad, type Tekstura } from "@/lib/chropowatosc";
import { zOpisami } from "@/lib/opisy";

const laduj = (w: HTMLElement, po: () => void) => import("./scena-igla").then(({ utworz }) => utworz(w, po));
const RODZAJE: [Tekstura, string][] = [["toczona", "Toczona"], ["frezowana", "Frezowana czołem"], ["szlifowana", "Szlifowana"], ["gladzona", "Gładzona"]];
const pl = (v: number, d = 2) => v.toFixed(d).replace(".", ",");
function Igla3D() {
  const id = useId(), [t, setT] = useState<Tekstura>("toczona"), [kat, setKat] = useState(90);
  const { box, et, scena, stan } = useModel3D(laduj, "");
  const { s, mierzy, przelacz } = usePrzejazd(6000);
  useEffect(() => { if (stan === "gotowa") scena.current?.ustaw({ t, kat, s }); }, [stan, scena, t, kat, s]);
  const d = useMemo(() => slad(t, kat), [t, kat]), ra = raSladu(d), ra90 = useMemo(() => raSladu(slad(t, 90)), [t]);
  const m = d.reduce((a, q) => a + q.z, 0) / d.length, n = d.length - 1, k = Math.max(1, Math.round((s ?? 1) * n));
  const X = (i: number) => (10 + (340 * i) / n).toFixed(1), Y = (z: number) => Math.round(Math.min(88, Math.max(4, 44 - (z - m) * 6)) * 10) / 10;
  return (
    <figure className="n3d t3d" aria-label="Model 3D: igła profilometru na powierzchni po obróbce">
      <PasekRysunku title="Igła profilometru na powierzchni" skala={false} />
      <div className="n3d-view" ref={box}>
        <div className="t3d-ety" ref={et} aria-hidden />
        {stan !== "gotowa" && <p className="n3d-msg">{stan === "brak" ? "Ta przeglądarka nie wyświetla grafiki 3D (WebGL). Profil pod spodem działa bez niej." : "Model 3D ładuje się po przewinięciu do niego."}</p>}
      </div>
      <div className="ster">
        <Przyciski label="Powierzchnia" v={t} set={(x) => setT(x as Tekstura)} items={RODZAJE} />
      </div>
      <div className="ws-rows"><Suwak id={`${id}k`} n="Kąt pomiaru względem śladów" min={0} max={90} step={5} v={kat} set={setKat} txt={`${kat}°`} /></div>
      <svg viewBox="0 0 360 92" className="t3d-wyk" role="img" aria-label={`Profil pod kątem ${kat}° do śladów, Ra ${pl(ra)} µm.`}>
        <path d="M10 44H350" className="t3d-zero" />
        <path d={d.slice(0, k + 1).map((q, i) => `${i ? "L" : "M"}${X(i)} ${Y(q.z)}`).join("")} className="t3d-lin" /><circle cx={X(k)} cy={Y(d[k].z)} r="4" className="t3d-pkt" />
      </svg>
      <div className="ia-akcje">
        <Odtworz play={mierzy} set={przelacz} />
        <Przywroc zmienione={kat !== 90 || t !== "toczona"} onClick={() => { setKat(90); setT("toczona"); }} />
        <WidokPoczatkowy disabled={stan !== "gotowa"} onClick={() => scena.current?.reset()} />
      </div>
      <dl className="t3d-trzy">
        <div className="is-on"><dt>Ra w tym kierunku</dt><dd>{pl(ra)} µm</dd></div>
        <div><dt>Ra w poprzek śladów</dt><dd>{pl(ra90)} µm</dd></div>
      </dl>
      <p className="n3d-help">Kąt liczy się od śladów obróbki: 90° to pomiar w poprzek. Model można obrócić, przeciągając go w bok. Próbka ma 1,6 × 1,2 mm, wysokości są powiększone ok. 30 razy względem szerokości. Powierzchnie są przykładowe, Ra policzone z widocznego śladu bez filtru.</p>
    </figure>
  );
}

export default zOpisami("igla-3d", Igla3D);
