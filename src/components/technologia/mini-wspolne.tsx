import type { ReactNode } from "react";
import { Fig, T, type Ctx } from "@/components/fig";
import type { Pkt } from "@/lib/metody";
import { Glowny, n2 } from "./schematy-metod";

/*
  Części wspólne miniatur list (figs-mini*.tsx): pole 320 × 180, jedna sylwetka albo jeden związek, akcent na tym, o czym mówi artykuł.
  Miniatura nie ma opisów do edycji ani numerów. Napis tylko wtedy, gdy bez niego rysunek nic nie znaczy, i nie mniejszy niż 14 jednostek
  (`Napis`), bo na tablecie miniatura ma 297 px szerokości.
*/
export const Mini = ({ id, title, children }: { id: string; title: string; children: (c: Ctx) => ReactNode }) => <Fig bezOpisow id={`mn-${id}`} title={title} w={320} h={180}>{children}</Fig>;
export const L = (pts: Pkt[]) => pts.map(([x, y], i) => `${i ? "L" : "M"}${n2(x)} ${n2(y)}`).join("");
/** materiał kreskowany z obrysem */
export const Mat = ({ c, d }: { c: Ctx; d: string }) => <path d={d} fill={c.hatch} className="p-con" />;
/** płyta albo korpus w widoku z góry lub z boku: bez kreskowania */
export const Pl = ({ d }: { d: string }) => <path d={d} className="p-con plyta" />;
/** pełny wałek w widoku: bez kreskowania, jak na rysunkach w artykułach; `kr` — krawędzie stopni */
export const Wal = ({ d, kr }: { d: string; kr?: string }) => <g><path d={d} className="p-con walek-kon" />{kr && <path d={kr} className="walek-kr" />}</g>;
/** krawędź robocza albo wielkość, o której mówi karta */
export const Kr = ({ d }: { d: string }) => <path d={d} className="p-acc thick" fill="none" />;
export const luk = (cx: number, cy: number, r: number, a0: number, a1: number): Pkt[] => Array.from({ length: 41 }, (_, i) => { const a = ((a0 + ((a1 - a0) * i) / 40) * Math.PI) / 180; return [cx + r * Math.cos(a), cy - r * Math.sin(a)]; });
/** strzałka obrotu narzędzia nad pionową osią */
export const Obrot = ({ c, x, y, r = 26 }: { c: Ctx; x: number; y: number; r?: number }) => <Glowny c={c} d={`M${x + r} ${y}A${r} ${n2(r * 0.34)} 0 0 1 ${x - r} ${y}`} />;
/** obrót przedmiotu na tokarce: łuk przy czole */
export const ObrotP = ({ c, x, y, r }: { c: Ctx; x: number; y: number; r: number }) => <Glowny c={c} d={`M${x} ${y - r}A${n2(r * 0.34)} ${r} 0 0 1 ${x} ${y + r}`} />;
export const Os = ({ d }: { d: string }) => <path d={d} className="axis-c" />;
export const Napis = ({ x, y, children, acc = false, a = "middle", px }: { x: number; y: number; children: string; acc?: boolean; a?: "middle" | "start" | "end"; px?: number }) =>
  px ? <text x={x} y={y} textAnchor={a} className={`t-b${acc ? " t-acc" : ""}`} style={{ fontSize: `${px}px` }}>{children}</text> : <T x={x} y={y} anchor={a} cls={`t-b t-big${acc ? " t-acc" : ""}`}>{children}</T>;
/** linia wymiarowa z dwoma grotami */
export const Wym = ({ c, d, acc = false }: { c: Ctx; d: string; acc?: boolean }) => <path d={d} className={acc ? "p-acc" : "p-dim"} fill="none" markerStart={c.a(acc ? "acc" : "dim")} markerEnd={c.a(acc ? "acc" : "dim")} />;
/** łamana funkcji y(x) */
export const krzywa = (f: (x: number) => number, x0: number, x1: number, dx = 1.5): Pkt[] => Array.from({ length: Math.round((x1 - x0) / dx) + 1 }, (_, i) => { const x = Math.min(x1, x0 + i * dx); return [x, f(x)] as Pkt; });
