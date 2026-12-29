/*
  Program pokazowy strony głównej: płytka 90 × 60 × 12 ze stopniem 80 × 50 × 3 o narożach R6, dwa narzędzia, cztery operacje.
  Boki i spód 90 × 60 są gotowe przed tym zamocowaniem (bazy A, B, C), a kontur stopnia powstaje na głębokości 3 mm (paczka 7).
  Kontur bez kompensacji (G40): współrzędne to tor środka freza ⌀10, odsunięty od krawędzi stopnia o 5 mm —
  proste w X−5 / X85 / Y−5 / Y55, naroża R6 + 5 = R11. Kierunek jak w lekcji F3.3 (G02, współbieżnie).
  Naroże R6, nie R10: przy naddatku 5 mm frez ⌀10 sięga wtedy naroży podstawy (√2 · 11 ≤ 6 + 10). Przy R10 zostawałyby tam słupki (2026-12-29).
  Przedmiot w oknie strony głównej: 90 × 60 (frez zbiera 5 mm wokół stopnia, heroData.ts).
  Wymiary w zapisie Fanuc mają kropkę: bez niej znaczenie liczby zależy od parametru 3401#0 DPI (test strona-glowna).
*/
export const HOME_DEMO = `(PLYTKA 90 x 60 x 12 ZE STOPNIEM)
(STOPIEN 80 x 50 x 3 R6, ZERO W JEGO LEWYM DOLNYM NAROZU)
G21 G90 G94 G17 G54 G40 G80
T01 M06 (FREZ FI10)
G00 G43 H01 Z50.
S2400 M03
(KONTUR 80 x 50 R6 - TOR SRODKA FREZA FI10 ODSUNIETY O 5 MM)
G00 X-20. Y6. Z5.
G01 Z-3. F120
G01 X-5. F400
G01 Y44.
G02 X6. Y55. R11.
G01 X74.
G02 X85. Y44. R11.
G01 Y6.
G02 X74. Y-5. R11.
G01 X6.
G02 X-5. Y6. R11.
G00 Z5.
(KIESZEN OKRAGLA FI30 W SRODKU - DWA PRZEJSCIA WOKOL X40 Y25)
G00 X40. Y25.
G01 Z-2. F120
G01 X34. F300
G02 I6. J0.
G01 X30.
G02 I10. J0.
G01 X40.
G00 Z5.
(DWA ROWKI POPRZECZNE)
G00 X8. Y25.
G01 Z-2. F120
G01 X18. F350
G00 Z5.
G00 X62. Y25.
G01 Z-2. F120
G01 X72. F350
G00 Z5.
(CZTERY OTWORY MOCUJACE)
G00 Z50.
T02 M06 (WIERTLO FI6)
G00 G43 H02 Z50.
S1400 M03
G99 G81 X12. Y10. Z-14. R2. F130
X68.
Y40.
X12.
G80
G00 Z50.
M30`;

/** Pierwsze linie czterech operacji (komentarze w programie) — podział na rozdziały sekcji przewijanej. */
export const HOME_DEMO_OPS = ["(KONTUR", "(KIESZEN", "(DWA ROWKI", "(CZTERY OTWORY"];

/*
  Ten sam program w języku Sinumerika (pulpit na stronie głównej, przełącznik Fanuc / Sinumerik).
  Różnice wg lekcji F5.1 i karty G81–G83: wywołanie narzędzia T D + M6 (korekcja długości bez G43),
  G71 = wymiary w mm, promień łuku CR=, pełny okrąg z punktem końcowym = punkt startu,
  cykl wiercenia MCALL CYCLE81(RTP, RFP, SDIS, DP) zamiast G99 G81 … R, puste MCALL kasuje wywołanie.
  Tylko do pokazu: symulator czyta zapis ISO (Fanuc), więc „Otwórz w symulatorze” wysyła HOME_DEMO.
*/
export const HOME_DEMO_SINUMERIK = `; PLYTKA 90 x 60 x 12 ZE STOPNIEM
; STOPIEN 80 x 50 x 3 R6, ZERO W JEGO LEWYM DOLNYM NAROZU
G17 G90 G94 G54 G40 G71
T1 D1 ; FREZ FI10
M6
G0 Z50
S2400 M3
; KONTUR 80 x 50 R6 - TOR SRODKA FREZA FI10 ODSUNIETY O 5 MM
G0 X-20 Y6 Z5
G1 Z-3 F120
G1 X-5 F400
G1 Y44
G2 X6 Y55 CR=11
G1 X74
G2 X85 Y44 CR=11
G1 Y6
G2 X74 Y-5 CR=11
G1 X6
G2 X-5 Y6 CR=11
G0 Z5
; KIESZEN OKRAGLA FI30 W SRODKU - DWA PRZEJSCIA WOKOL X40 Y25
G0 X40 Y25
G1 Z-2 F120
G1 X34 F300
G2 X34 Y25 I6 J0
G1 X30
G2 X30 Y25 I10 J0
G1 X40
G0 Z5
; DWA ROWKI POPRZECZNE
G0 X8 Y25
G1 Z-2 F120
G1 X18 F350
G0 Z5
G0 X62 Y25
G1 Z-2 F120
G1 X72 F350
G0 Z5
; CZTERY OTWORY MOCUJACE
G0 Z50
T2 D1 ; WIERTLO FI6
M6
G0 Z50
S1400 M3
F130
MCALL CYCLE81(2, 0, 2, -14)
X12 Y10
X68
Y40
X12
MCALL
G0 Z50
M30`;

export const HOME_DEMO_SINUMERIK_OPS = ["; KONTUR", "; KIESZEN", "; DWA ROWKI", "; CZTERY OTWORY"];
