"""
Krój src/app/fonts/inter-znaki.woff2 (paczka 6a, 2026-12-26): znaki, których nie ma w podzbiorach Inter, Sora i JetBrains Mono.
Ⓔ Ⓜ Ⓛ Ⓟ, indeksy dolne i Σ pochodzą z Inter 4.1 (npm inter-ui), ⌀ jest narysowany tutaj, bo Inter go nie ma:
okrąg i kreska na wysokość cyfr, grubość linii jak w Inter, oś wght 400–800.
Osobno powstają znaki-400.ttf i znaki-700.ttf: te same znaki w stałej grubości dla obrazów OG (src/app/og), które nie czytają woff2 ani osi wght.
Użycie: pip install fonttools brotli; npm pack inter-ui i rozpakować;
python3 -I scripts/kroj-znaki.py <InterVariable.woff2> src/app/fonts/inter-znaki.woff2 src/app/og
"""
import math, sys, tempfile
from fontTools import subset
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.ttLib import TTFont
from fontTools.ttLib.tables.TupleVariation import TupleVariation
from fontTools.varLib import instancer

ZRODLO, WYNIK, OG = sys.argv[1:4]
SREDNICA = 0x2300
ZNAKI = [SREDNICA] + [ord(c) for c in "ⒺⓂⓁⓅΣₐₑₘₙₚₛₜₓ"] + list(range(0x2080, 0x208A))
CX, CY, R, KAT, WYSTAJE, SZER = 730, 745, 610, 52, 215, 1460   # w jednostkach kroju (2048 na em), cyfry mają 0–1490


def znak(grubosc: float):
    """Pierścień i ukośna kreska; ta sama liczba punktów dla każdej grubości, żeby oś wght była zwykłą różnicą położeń."""
    pen = TTGlyphPen(None)
    def okrag(r, kier):
        n = 8; k = r / math.cos(math.pi / n)
        p = lambda i, q: (round(CX + q * math.cos(kier * math.pi * i / n)), round(CY + q * math.sin(kier * math.pi * i / n)))
        pen.moveTo(p(0, r))
        for i in range(n): pen.qCurveTo(p(2 * i + 1, k), p(2 * i + 2, r))
        pen.closePath()
    okrag(R, -1); okrag(R - grubosc, 1)
    a = math.radians(KAT); dx, dy = math.cos(a), math.sin(a); l, h = R + WYSTAJE, grubosc / 2
    rog = [(-l, h), (l, h), (l, -h), (-l, -h)]
    pt = [(round(CX + u * dx - v * dy), round(CY + u * dy + v * dx)) for u, v in rog]
    pen.moveTo(pt[0]); [pen.lineTo(q) for q in pt[1:]]; pen.closePath()
    return pen.glyph()


f = instancer.instantiateVariableFont(TTFont(ZRODLO, recalcTimestamp=False), {"opsz": 14, "wght": (400, 400, 800)})
for t in f["cmap"].tables:
    if t.isUnicode() and 0x2205 in t.cmap: t.cmap[SREDNICA] = t.cmap[0x2205]
with tempfile.NamedTemporaryFile(suffix=".ttf") as posredni:   # zapis i odczyt uzupełnia gvar o glify bez odmian
    f.flavor = None; f.save(posredni.name); f = TTFont(posredni.name, recalcTimestamp=False)
    o = subset.Options(); o.layout_features = []; o.hinting = False; o.notdef_outline = True
    s = subset.Subsetter(o); s.populate(unicodes=ZNAKI); s.subset(f)
    n = f.getBestCmap()[SREDNICA]
    a, b = znak(166), znak(300); f["glyf"][n] = a
    ca, cb = a.getCoordinates(f["glyf"])[0], b.getCoordinates(f["glyf"])[0]
    f["gvar"].variations[n] = [TupleVariation({"wght": (0.0, 1.0, 1.0)}, [(x2 - x1, y2 - y1) for (x1, y1), (x2, y2) in zip(ca, cb)] + [(0, 0)] * 4)]
    a.recalcBounds(f["glyf"]); f["hmtx"][n] = (SZER, a.xMin)
    if "HVAR" in f: del f["HVAR"]   # szerokości zmienia sam gvar
    f.flavor = "woff2"; f.save(WYNIK)
    f.flavor = None; f.save(posredni.name)
    for w in (400, 700): instancer.instantiateVariableFont(TTFont(posredni.name, recalcTimestamp=False), {"wght": w}).save(f"{OG}/znaki-{w}.ttf")
print(WYNIK, "".join(chr(c) for c in f.getBestCmap()))
