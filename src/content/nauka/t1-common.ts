/* Wspólny początek i koniec programów z modułu T1: nóż zgrubny z limitem obrotów i stałą prędkością skrawania. */
export const T1_TOOL = `T0101 (NOZ ZEWN. CNMG R0.8)
G50 S3000
G96 S200 M03
M08
G00 X44. Z2.`;

export const T1_TAIL = `M09
M05
G28 U0.
G28 W0.
M30`;
