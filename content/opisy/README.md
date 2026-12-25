# Opisy rysunków

Jeden plik = zmienione teksty jednego rysunku z kodu strony: `content/opisy/<id rysunku>.yaml`.
Plików nie pisze się ręcznie. Powstają w edytorze: `/edytor/rysunki`, albo „Edytuj opisy” przy rysunku w trybie edycji.
Rysunek bez pliku ma teksty z kodu.

| Pole | Znaczenie |
|---|---|
| `id` | id rysunku, takie samo jak nazwa pliku |
| `tytul` | tytuł rysunku z kodu, dla orientacji |
| `teksty` | lista `{ bylo, jest }`: tekst z kodu i tekst, który go zastępuje |

- Liczby zostają te same i w tej samej kolejności, bo wynikają z kształtu. Przy dopasowaniu się nie liczą, więc opis
  działa też w grafice z suwakami.
- `**tekst**` to pogrubienie, `` `G01` `` kod, a `{1}` symbol albo odnośnik, którego nie edytuje się w tekście.
- Gdy tekst w kodzie się zmieni, stary wpis przestaje działać i na stronie widać tekst z kodu.

Reguły: `src/lib/opisy-reguly.ts`, podmiana: `src/lib/opisy.ts`, test: `tests/opisy.test.ts`.
