"use client";
/* „Jak to policzono” dla jednego zabiegu: wzór i podstawione liczby. Rachunki: lib/czas-cyklu.ts. */
import { type Maszyna, obroty, type Wynik, type Zabieg } from "@/lib/czas-cyklu";
import { stozek } from "@/lib/otwory";
import { pl as odmiana } from "@/lib/plural";
import { Wz } from "../pola";
import { doTex } from "../wz";

const x = (v: number, c = 4) => doTex(v, c), S = String.raw;
/** Obroty z Vc albo z limitu maszyny. */
function Obroty({ vc, D, m, opis = "Obroty" }: { vc: number; D: number; m: Maszyna; opis?: string }) {
  const o = obroty(vc, D, m.nMax), licz = (1000 * vc) / (Math.PI * D);
  return <Wz label={o.limit ? `${opis}: ogranicza maszyna` : opis} f={S`n &= \frac{1000 \cdot V_c}{\pi \cdot D}`} sub={S`&= \frac{1000 \cdot ${x(vc)}}{\pi \cdot ${x(D)}} = ${o.limit ? S`${x(licz)} \\ n &= n_{max} = \mathbf{${x(m.nMax)}}` : S`\mathbf{${x(o.n)}}`}\ \text{obr/min}`} />;
}
const PosuwFr = ({ p, n }: { p: Zabieg["p"]; n: number }) => <Wz label="Posuw minutowy" f={S`v_f &= n \cdot z \cdot f_z`} sub={S`&= ${x(n)} \cdot ${x(p.z)} \cdot ${x(p.fz)} = \mathbf{${x(n * p.z * p.fz)}}\ \text{mm/min}`} />;

export default function Wzory({ z, w, m }: { z: Zabieg; w: Wynik; m: Maszyna }) {
  const p = z.p, L = w.L1 ?? 0, n = w.n?.[0] ?? 0, vf = w.vf?.[0] ?? 0;
  if (z.r === "inny") return <p className="calc-range">Czas wpisany wprost, bez obliczeń.</p>;
  if (z.r === "tocz") { const o = obroty(p.vc, p.d, m.nMax).n, t1 = (60 * L) / (p.f * o); return <>
    <Wz label="Liczba przejść (w górę do całości)" f={S`k &= \frac{D - d}{2 \cdot a_p}`} sub={S`&= \frac{${x(p.D)} - ${x(p.d)}}{2 \cdot ${x(p.ap)}} = ${x((p.D - p.d) / 2 / p.ap, 3)} \\ k &= \mathbf{${w.k}}`} />
    <Obroty vc={p.vc} D={p.d} m={m} opis="Obroty w ostatnim przejściu (D = średnica po)" />
    <Wz label="Czas ostatniego przejścia" f={S`T &= \frac{60 \cdot (l + l_d)}{f \cdot n}`} sub={S`&= \frac{60 \cdot (${x(p.l)} + ${x(p.dob)})}{${x(p.f)} \cdot ${x(o)}} = \mathbf{${x(t1, 3)}}\ \text{s}`} />
    {w.k > 1 && <p className="calc-range">Wcześniejsze przejścia mają większą średnicę, więc mniejsze obroty i dłuższy czas. Razem {odmiana(w.k, "przejście", "przejścia", "przejść")}: <b>{(Math.round(w.tg * 10) / 10).toString().replace(".", ",")} s</b>.</p>}</>; }
  if (z.r === "czolo") { const Rg = (1000 * p.vc) / (2 * Math.PI * m.nMax), R1 = p.D / 2 + p.dob, R2 = p.d / 2, g = Math.min(R1, Math.max(R2, Rg)), t1 = (60 * Math.PI * (R1 ** 2 - g ** 2)) / (1000 * p.vc * p.f), t2 = (60 * (g - R2)) / (p.f * m.nMax); return <>
    <Wz label="Promień, od którego obroty stoją na limicie" f={S`R_{gr} &= \frac{1000 \cdot V_c}{2 \cdot \pi \cdot n_{max}}`} sub={S`&= \frac{1000 \cdot ${x(p.vc)}}{2 \cdot \pi \cdot ${x(m.nMax)}} = \mathbf{${x(Rg)}}\ \text{mm}`} />
    {t1 > 0 && <Wz label="Czas na stałej prędkości skrawania" f={S`T_1 &= \frac{60 \cdot \pi \cdot (R_1^2 - R_g^2)}{1000 \cdot V_c \cdot f}`} sub={S`&= \frac{60 \cdot \pi \cdot (${x(R1)}^2 - ${x(g)}^2)}{1000 \cdot ${x(p.vc)} \cdot ${x(p.f)}} \\ &= \mathbf{${x(t1, 3)}}\ \text{s}`} />}
    {t2 > 0 && <Wz label="Czas na limicie obrotów" f={S`T_2 &= \frac{60 \cdot (R_g - R_2)}{f \cdot n_{max}}`} sub={S`&= \frac{60 \cdot (${x(g)} - ${x(R2)})}{${x(p.f)} \cdot ${x(m.nMax)}} = \mathbf{${x(t2, 3)}}\ \text{s}`} />}
    <Wz label="Razem (k: liczba przejść)" f={S`T &= k \cdot (T_1 + T_2)`} sub={S`&= ${w.k} \cdot (${x(t1, 3)} + ${x(t2, 3)}) = \mathbf{${x(w.tg, 3)}}\ \text{s}`} /></>; }
  if (z.r === "wierc") { const s = stozek(p.D, p.phi); return <>
    <Obroty vc={p.vc} D={p.D} m={m} />
    <Wz label="Stożek wiertła" f={S`L_s &= \frac{D}{2 \cdot \tan(\varphi / 2)}`} sub={S`&= \frac{${x(p.D)}}{2 \cdot \tan ${x(p.phi / 2)}^{\circ}} = \mathbf{${x(s, 3)}}\ \text{mm}`} />
    <Wz label="Droga z posuwem na otwór" f={p.Q > 0 ? S`L &= R + h + L_s + (k - 1) \cdot d` : S`L &= R + h + L_s`} sub={S`&= ${x(p.R)} + ${x(p.h)} + ${x(s, 3)}${p.Q > 0 ? S` + ${w.k - 1} \cdot ${x(Math.min(1, p.Q / 2))}` : ""} = \mathbf{${x(L)}}\ \text{mm}`} />
    <Wz label="Czas skrawania, i otworów" f={S`T &= \frac{60 \cdot i \cdot L}{n \cdot f}`} sub={S`&= \frac{60 \cdot ${p.i} \cdot ${x(L)}}{${x(n)} \cdot ${x(p.f)}} = \mathbf{${x(w.tg, 3)}}\ \text{s}`} />
    {p.Q > 0 && <p className="calc-range">G83 robi {w.k} wejść. Po każdym wraca na R i zjeżdża szybko na {String(Math.min(1, p.Q / 2)).replace(".", ",")} mm nad dno (luz d, przyjęty do rachunku).</p>}</>; }
  if (z.r === "gwint") return <>
    <Wz label="Posuw minutowy" f={S`v_f &= n \cdot P`} sub={S`&= ${x(n)} \cdot ${x(p.P)} = \mathbf{${x(vf)}}\ \text{mm/min}`} />
    <Wz label="Czas, tam i z powrotem" f={S`T &= \frac{60 \cdot i \cdot 2 \cdot (R + h)}{v_f}`} sub={S`&= \frac{60 \cdot ${p.i} \cdot 2 \cdot (${x(p.R)} + ${x(p.h)})}{${x(vf)}} = \mathbf{${x(w.tg, 3)}}\ \text{s}`} /></>;
  if (z.r === "kieszen") return <>
    <Obroty vc={p.vc} D={p.D} m={m} /><PosuwFr p={p} n={n} />
    <Wz label="Wydajność skrawania" f={S`Q &= \frac{a_p \cdot a_e \cdot v_f}{1000}`} sub={S`&= \frac{${x(p.ap)} \cdot ${x(p.ae)} \cdot ${x(vf)}}{1000} = \mathbf{${x(w.Q ?? 0)}}\ \text{cm}^3/\text{min}`} />
    <Wz label="Czas skrawania" f={S`T &= \frac{60 \cdot V}{Q}`} sub={S`&= \frac{60 \cdot ${x(p.V)}}{${x(w.Q ?? 0)}} = \mathbf{${x(w.tg, 3)}}\ \text{s}`} /></>;
  const plan = z.r === "plan";
  return <>
    <Obroty vc={p.vc} D={p.D} m={m} /><PosuwFr p={p} n={n} />
    {plan ? <Wz label={`Liczba przejść: ${w.rzedy} × ${w.warstwy} (rzędy, warstwy)`} f={S`k &= \frac{b}{a_e} \cdot \frac{\text{naddatek}}{a_p}`} sub={S`&\Rightarrow \left\lceil \tfrac{${x(p.b)}}{${x(p.ae)}} \right\rceil \cdot \left\lceil \tfrac{${x(p.nad)}}{${x(p.ap)}} \right\rceil = \mathbf{${w.k}}`} />
      : <Wz label="Liczba warstw (w górę do całości)" f={S`k &= \frac{h}{a_p}`} sub={S`&= \frac{${x(p.h)}}{${x(p.ap)}} = ${x(p.h / p.ap, 3)} \\ k &= \mathbf{${w.k}}`} />}
    <Wz label="Droga jednego przejścia" f={plan ? S`L &= l + D + 2 \cdot \text{luz}` : S`L &= l + l_d`} sub={plan ? S`&= ${x(p.l)} + ${x(p.D)} + 2 \cdot ${x(p.dob)} = \mathbf{${x(L)}}\ \text{mm}` : S`&= ${x(p.l)} + ${x(p.dob)} = \mathbf{${x(L)}}\ \text{mm}`} />
    <Wz label="Czas skrawania" f={S`T &= \frac{60 \cdot k \cdot L}{v_f}`} sub={S`&= \frac{60 \cdot ${w.k} \cdot ${x(L)}}{${x(vf)}} = \mathbf{${x(w.tg, 3)}}\ \text{s}`} /></>;
}
