import type { ReactNode } from "react";
import { AbsInc, ArcIJ, Comp, CycleRetract, LatheRough, LatheSingle, Peck, Planes, Polar, ToolLen } from "./figs";
import { G28Path } from "./lesson/figs-audit";
import { ToolChange } from "./lesson/figs-f2";
import { AxialDrill } from "./lesson/figs-t6";
import {
  Allowance, ApAe, Climb, CompEntry, ConstVc, DiaX, Dwell, FineBore, Groove, HelixTop, HelixViews, LatheFace, Linear,
  Probe, RapidClamp, RapidPath, Runout, RzDiag, Thinning, VcDiag, WorkOffset, Zone,
} from "./figs2";
import { ChipAreaDiag, FeedsDiag, HelixFeedDiag, KappaDiag, PitchDiag, RampDiag, TapChamferDiag } from "./figs-slownik";
import { BoreExit, CornerStop, G92vsG54, LocalZero, RotaryAxes, RotationG68, TcpC90, TiltPlane } from "./figs3";
import { AdresyG71, AdresyG72, AdresyG73, CyklProsty, DoborG73, KonturG71, KonturG72, SrodekObrotu, StozekR, UkladLokalny } from "./figs-lazy";
import { f0Figs } from "./lesson/figs-f0";
import { pFigs } from "./lesson/figs-p";
import { f1Figs } from "./lesson/figs-f1";
import { f2Figs } from "./lesson/figs-f2";
import { f3Figs } from "./lesson/figs-f3";
import { f4Figs } from "./lesson/figs-f4";
import { auditFigs } from "./lesson/figs-audit";
import { f5Figs } from "./lesson/figs-f5";
import { f6Figs } from "./lesson/figs-f6";
import { f7Figs } from "./lesson/figs-f7";
import { f8Figs } from "./lesson/figs-f8";
import { t0Figs } from "./lesson/figs-t0";
import { t1Figs } from "./lesson/figs-t1";
import { t2Figs } from "./lesson/figs-t2";
import { t3Figs } from "./lesson/figs-t3";
import { t4Figs } from "./lesson/figs-t4";
import { t5Figs } from "./lesson/figs-t5";
import { t6Figs } from "./lesson/figs-t6";
import { t7Figs } from "./lesson/figs-t7";
import { t8Figs } from "./lesson/figs-t8";
import { t9Figs } from "./lesson/figs-t9";
import { techFigs } from "./technologia/figs-tech";

/*
  Wszystkie rysunki techniczne serwisu — jeden styl (fig.tsx).
  Klucze: slug karty kodu albo nazwa tematu używana w artykułach i słowniku.
  Kody bez dopasowanego rysunku celowo nie mają żadnego — lepiej brak niż schemat od innego tematu.
*/
export const diagrams: Record<string, () => ReactNode> = {
  ...pFigs,
  ...f0Figs,
  ...f1Figs,
  ...f2Figs,
  ...f3Figs,
  ...f4Figs,
  ...auditFigs,
  ...f5Figs,
  ...f6Figs,
  ...f7Figs,
  ...f8Figs,
  ...t0Figs,
  ...t1Figs,
  ...t2Figs,
  ...t3Figs,
  ...t4Figs,
  ...t5Figs,
  ...t6Figs,
  ...t7Figs,
  ...t8Figs,
  ...t9Figs,
  ...techFigs,
  // tematy (artykuły, słownik, kalkulator)
  "rapid-path": () => <RapidPath />,
  "rapid-clamp": () => <RapidClamp />,
  "helix": () => <HelixTop />,
  "helix-z": () => <HelixViews />,
  "comp-entry": () => <CompEntry />,
  dia: () => <DiaX />,
  apae: () => <ApAe />,
  thinning: () => <Thinning />,
  vc: () => <VcDiag />,
  climb: () => <Climb />,
  rz: () => <RzDiag />,
  allowance: () => <Allowance />,
  runout: () => <Runout />,
  feeds: () => <FeedsDiag />,
  kappa: () => <KappaDiag />,
  "chip-area": () => <ChipAreaDiag />,
  pitch: () => <PitchDiag />,
  "tap-chamfer": () => <TapChamferDiag />,
  ramp: () => <RampDiag />,
  "helix-feed": () => <HelixFeedDiag />,
  // karty kodów
  g00: () => <RapidPath />,
  g01: () => <Linear />,
  g02: () => <ArcIJ dir={2} />,
  g03: () => <ArcIJ dir={3} />,
  g04: () => <Dwell />,
  "g15-g16": () => <Polar />,
  "g17-g19": () => <Planes />,
  "g22-g23": () => <Zone />,
  // G27–G30: ten sam rysunek co w artykule G28 (audyt kart §5.2 — dawny RefPoint zaczynał linię G90 nad narzędziem)
  g28: () => <G28Path />,
  "g27-g30": () => <G28Path />,
  g31: () => <Probe />,
  "g40-g42": () => <Comp />,
  "g43-g49": () => <ToolLen />,
  "g54-g59": () => <WorkOffset />,
  "g71-g70": () => <LatheRough />,
  g72: () => <LatheFace />,
  g73: () => <Peck />,
  g75: () => <Groove />,
  "g76-g89": () => <FineBore />,
  "g81-g83": () => <CycleRetract />,
  "g98-g99": () => <CycleRetract />,
  "g90-g91": () => <AbsInc />,
  "g90-g94-t": () => <LatheSingle />,
  "g96-g97": () => <ConstVc />,
  g50: () => <ConstVc />,
  // rysunki z lekcji na kartach krótkich (paczka Y2, audyt kart §5.3)
  m06: () => <ToolChange />,
  g74: () => <AxialDrill />,
  // nowe rysunki kart (paczka Y3, audyt kart §5.3); karty z artykułem wstawiają je przez <Diagram id="…" />
  "g09-g61-g64": () => <CornerStop />,
  "g52-g53": () => <LocalZero />,
  "g68-g69": () => <RotationG68 />,
  "g85-g86": () => <BoreExit />,
  g92: () => <G92vsG54 />,
  "osie-abc": () => <RotaryAxes />,
  "g68-2-g53-1": () => <TiltPlane />,
  "g43-4": () => <TcpC90 />,
  // grafiki z przeciąganiem na kartach (raport o języku, paczka 4)
  "g68-srodek": () => <SrodekObrotu />,
  "g52-uklady": () => <UkladLokalny />,
  "g71-adresy": () => <AdresyG71 />,
  "g71-kontur": () => <KonturG71 />,
  "g72-adresy": () => <AdresyG72 />,
  "g72-kontur": () => <KonturG72 />,
  "g73t-adresy": () => <AdresyG73 />,
  "g73t-naddatek": () => <DoborG73 />,
  "g90t-cykl": () => <CyklProsty />,
  "g90t-stozek": () => <StozekR />,
};
