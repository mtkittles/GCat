import type { CheckResult } from "@/lib/checker";
import type { Vec3 } from "@/lib/parser";

/*
  Protokół sprawdzenia zadania (pakiet G, audyt 12.2026): zamiast samego procentu — tabela jak protokół pomiarowy:
  cecha, wymaganie, wynik, ocena OK/NOK, a pod nią blok programu, od którego warto zacząć poprawkę.
  Geometria pochodzi z checkExercise().geo; czerwone fragmenty na rysunku rysuje Simulator (prop deviation).
*/
const mm = (n: number) => n.toFixed(2).replace(".", ",");
const num = (n: number) => String(Math.round(n * 1000) / 1000).replace(".", ",");
const pt = (p: Vec3) => `X${num(p.x)}\u00a0Y${num(p.y)}`; // para współrzędnych nie łamie się w środku

export default function Protokol({ res, source }: { res: CheckResult; source: string }) {
  const g = res.geo;
  const lines = source.split("\n");
  const block = (i: number | null) => (i == null ? null : { no: i + 1, text: (lines[i] ?? "").trim() });
  if (!g) return null;
    const okOut = g.out.dev <= g.tol, okMiss = g.miss.dev <= g.tol;
  const length = res.checks.find((c) => c.label.startsWith("Tor nie jest nadmiernie"));
  const culprit = block(!okMiss ? g.miss.line : !okOut ? g.out.line : null);
  return (
    <div className="prot">
      <table className="prot-t">
        <caption>Protokół toru · tolerancja {mm(g.tol)} mm</caption>
        <thead><tr><th scope="col">Cecha</th><th scope="col">Wynik</th><th scope="col">Ocena</th></tr></thead>
        <tbody>
          <tr className={okMiss ? "is-ok" : "is-nok"}>
            <th scope="row">Pokrycie wymaganego toru</th>
            <td>{okMiss ? "pełne" : <>brak {g.miss.from && g.miss.to ? <span className="prot-c">{pt(g.miss.from)} → {pt(g.miss.to)}</span> : "fragmentu"} · <b>{mm(g.miss.dev)} mm</b></>}</td>
            <td><span className="prot-v">{okMiss ? "OK" : "NOK"}</span></td>
          </tr>
          <tr className={okOut ? "is-ok" : "is-nok"}>
            <th scope="row">Tor poza wymaganym</th>
            <td>{okOut ? "brak" : <><b>{mm(g.out.dev)} mm</b>{g.out.at ? <> przy <span className="prot-c">{pt(g.out.at)}</span></> : null}</>}</td>
            <td><span className="prot-v">{okOut ? "OK" : "NOK"}</span></td>
          </tr>
          {length && (
            <tr className={length.ok ? "is-ok" : "is-nok"}>
              <th scope="row">Długość toru</th>
              <td>{length.ok ? "w normie" : length.detail}</td>
              <td><span className="prot-v">{length.ok ? "OK" : "NOK"}</span></td>
            </tr>
          )}
        </tbody>
      </table>
      {culprit && (
        <p className="prot-hint">
          Zacznij od bloku <b>{culprit.no}</b> <code>{culprit.text}</code> (podświetlony w edytorze).
          Na rysunku ciągła czerwona linia to brakujący fragment toru, przerywana — tor poza wymaganym.
        </p>
      )}
    </div>
  );
}
