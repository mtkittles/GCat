"""
Mniejsze pliki krojów Inter, JetBrains Mono i Sora (2026-12-30, wydajność na telefonie). Zostają: łaciński z polskimi znakami, greka,
interpunkcja, strzałki, znaki matematyczne i figury geometryczne. Odchodzą: cyrylica, wietnamski, odmiany stylistyczne liter i hinting.
Wygląd liter, osie grubości, kerning i ligatury kodu bez zmian. Skrypt można puścić ponownie na własnym wyniku.
Znak spoza zakresu, którego nagle brakuje na stronie: dopisz go tutaj i weź plik źródłowy z historii (przed 2026-12-30). Pilnuje tests/kroje.test.ts.
Użycie: pip install fonttools brotli; python3 -I scripts/kroj-podzbiory.py
"""
import os
from fontTools import subset
from fontTools.ttLib import TTFont

ZAKRES = [*range(0x20, 0x7F), *range(0xA0, 0x180), 0x192, 0x2BC, *range(0x391, 0x3CA), 0x1D63, 0x1E91, *range(0x2010, 0x2028), 0x202F,
          *range(0x2030, 0x2034), 0x2039, 0x203A, 0x20AC, 0x2113, 0x2122, *range(0x2190, 0x2200), *range(0x2200, 0x2300), *range(0x2300, 0x2400), *range(0x2500, 0x2600)]
CECHY = ["ccmp", "locl", "kern", "mark", "mkmk", "tnum", "pnum", "case", "frac", "calt", "liga", "rclt"]

for n in ("inter", "jetbrains-mono", "sora"):
    p = f"src/app/fonts/{n}.woff2"; bylo = os.path.getsize(p)
    f = TTFont(p, recalcTimestamp=False)
    o = subset.Options(); o.hinting = False; o.notdef_outline = True; o.layout_features = CECHY; o.name_IDs = ["*"]
    s = subset.Subsetter(o); s.populate(unicodes=ZAKRES); s.subset(f)
    f.flavor = "woff2"; f.save(p)
    print(p, f"{bylo} → {os.path.getsize(p)} B,", len(f.getBestCmap()), "znaków")
