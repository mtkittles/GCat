"""
Krój tekstu src/app/fonts/tekst.woff2 (2026-12-29): Atkinson Hyperlegible Next (Braille Institute, licencja OFL 1.1, bez zastrzeżonej
nazwy), oś wght 400–700, łaciński z polskimi znakami. Zmiana względem oryginału: zero bez ukośnej kreski, bo obok znaku średnicy
„⌀10” przekreślone zero wygląda jak drugi symbol średnicy. Wnętrze zera powstaje z obu połówek oryginału odbitych względem osi znaku,
także dla osi grubości. Zmieniony krój ma własną nazwę („GCat Tekst”). Greckie litery i strzałki daje dalej Inter (stos w globals.css).
Użycie: pip install fonttools brotli; plik „AtkinsonHyperlegibleNext[wght].ttf” z github.com/googlefonts/atkinson-hyperlegible-next;
python3 -I scripts/kroj-tekst.py <AtkinsonHyperlegibleNext[wght].ttf> src/app/fonts/tekst.woff2 src/app/fonts/inter.woff2 src/app/fonts/inter-greka.woff2
Drugi wynik to mały wycinek Inter: greka, strzałki i znaki, których nie ma w kroju tekstu (zakres `GREKA` wpisany też w unicode-range w layout.tsx).
"""
import sys, tempfile
from fontTools import subset
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.ttLib import TTFont
from fontTools.ttLib.tables.TupleVariation import TupleVariation
from fontTools.ttLib.tables._g_l_y_f import GlyphCoordinates
from fontTools.varLib import instancer
from fontTools.varLib.iup import iup_delta

ZRODLO, WYNIK, INTER, WYNIK_GREKA = sys.argv[1:5]
GREKA = [0xB5, *range(0x391, 0x3CA), 0x1D63, 0x2011, 0x2032, 0x2033, *range(0x2190, 0x219A), 0x21B5, 0x21BA, 0x2318, 0x25A1, 0x25B2, 0x25B6, 0x25BC, 0x25CF]


def zero_bez_kreski(f: TTFont, n: str) -> None:
    glyf, gvar = f["glyf"], f["gvar"]
    g = glyf[n]
    xy, konce, flagi = g.getCoordinates(glyf)
    assert g.numberOfContours == 3, n
    a, b = konce[0] + 1, konce[1] + 1                      # początek lewej i prawej połówki wnętrza
    lewa, prawa = list(range(a, b)), list(range(b, konce[2] + 1))
    lewo = min(lewa, key=lambda i: xy[i][0] * 10 + (0 if flagi[i] & 1 else 5))    # skrajny punkt lewej i prawej strony
    prawo = max(prawa, key=lambda i: xy[i][0] * 10 + (5 if flagi[i] & 1 else 0))
    dol, gora = min(lewa, key=lambda i: (xy[i][1], -(flagi[i] & 1))), max(prawa, key=lambda i: (xy[i][1], flagi[i] & 1))
    cw = lambda zb, od, do: [zb[(zb.index(od) + k) % len(zb)] for k in range((zb.index(do) - zb.index(od)) % len(zb) + 1)]
    c1, c2 = cw(lewa, lewo, dol), cw(prawa, prawo, gora)    # ćwiartki, które oryginał ma w całości: lewa dolna i prawa górna
    # obieg: lewo → dół (jest) → prawo (odbicie c1) → góra (jest) → lewo (odbicie c2)
    plan = [(i, False) for i in c1] + [(i, True) for i in c1[-2::-1]][:-1] + [(i, False) for i in c2] + [(i, True) for i in c2[-2::-1]][:-1]
    zewn = list(range(a)); l0, p0 = min(zewn, key=lambda i: xy[i][0]), max(zewn, key=lambda i: xy[i][0])
    def nowe(p):
        os2 = p[l0][0] + p[p0][0]
        return [tuple(p[i]) for i in zewn] + [(os2 - p[i][0], p[i][1]) if odb else tuple(p[i]) for i, odb in plan]
    pts = nowe(xy)
    wariacje = []
    for tv in gvar.variations[n]:
        d = iup_delta(tv.coordinates, list(xy) + [(0, 0), (f["hmtx"][n][0], 0), (0, 0), (0, 0)], list(konce))
        wariacje.append(TupleVariation(tv.axes, [(round(x), round(y)) for x, y in nowe(d)] + [(round(x), round(y)) for x, y in d[-4:]]))
    pen = TTGlyphPen(None); pen.moveTo((0, 0)); pen.lineTo((1, 0)); pen.lineTo((0, 1)); pen.closePath()
    h = pen.glyph(); h.numberOfContours = 2; h.endPtsOfContours = [a - 1, len(pts) - 1]
    h.coordinates = GlyphCoordinates([(round(x), round(y)) for x, y in pts]); h.flags = type(flagi)([flagi[i] & 1 for i in zewn] + [flagi[i] & 1 for i, _ in plan])
    h.recalcBounds(glyf); glyf[n] = h; gvar.variations[n] = wariacje


f = TTFont(ZRODLO, recalcTimestamp=False)
for n in ("zero", "zero.tf"):
    if not f["glyf"][n].isComposite(): zero_bez_kreski(f, n)      # „zero.tf” (cyfry o równej szerokości) składa się z „zero”
    else: assert f["glyf"][n].components[0].glyphName == "zero"
f = instancer.instantiateVariableFont(f, {"wght": (400, 400, 700)})
with tempfile.NamedTemporaryFile(suffix=".ttf") as posredni:   # zapis i odczyt uzupełnia gvar o glify bez odmian
    f.save(posredni.name); f = TTFont(posredni.name, recalcTimestamp=False, lazy=False)
o = subset.Options(); o.hinting = False; o.notdef_outline = True; o.layout_features = ["ccmp", "locl", "kern", "mark", "mkmk", "tnum", "pnum", "case", "frac"]; o.name_IDs = ["*"]
s = subset.Subsetter(o)
s.populate(unicodes=[*range(0x20, 0x7F), *range(0xA0, 0x180), 0x2BC, *range(0x2010, 0x2028), 0x2030, 0x2039, 0x203A, 0x2032, 0x2033, 0x20AC, 0x2122, 0x2212, 0x2215, 0x221A, 0x221E, 0x2248, 0x2260, 0x2264, 0x2265])
s.subset(f)
for r in f["name"].names:
    if r.nameID in (1, 3, 4, 6, 16, 25): f["name"].setName("GCatTekst" if r.nameID in (3, 6, 25) else "GCat Tekst", r.nameID, r.platformID, r.platEncID, r.langID)
f.flavor = "woff2"; f.save(WYNIK)
print(WYNIK, len(f.getBestCmap()), "znaków")

g = TTFont(INTER, recalcTimestamp=False)
o = subset.Options(); o.hinting = False; o.layout_features = ["ccmp", "kern"]
s = subset.Subsetter(o); s.populate(unicodes=GREKA); s.subset(g); g.flavor = "woff2"; g.save(WYNIK_GREKA)
print(WYNIK_GREKA, "".join(chr(c) for c in g.getBestCmap()))
