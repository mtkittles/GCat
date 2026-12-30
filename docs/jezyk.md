# Język lekcji, kart i podpisów (audyt 2026-12-25, paczka 8)

Decyzje Łukasza z 2026-12-30: lekcje mówią prosto i do ucznia, tytuły mają postać „G00: ruch szybki”.
Zasady ogólne kart zostają w `docs/karty-kodow.md` §3a. Tu są zasady dla lekcji i dla podpisów w całym serwisie.
Przepisujemy moduł po module, ręcznie. Moduły gotowe są na liście w `tests/jezyk-lekcji.test.ts` i test ich pilnuje.

## Zdanie

1. Zdanie ma czasownik i jedną myśl, najwyżej 25 słów.
   „M08 włącza chłodziwo, M09 je wyłącza”, a nie „M08 — chłodziwo, M09 — wyłączone”.
2. Czynności ucznia w drugiej osobie: mierzysz, wpisujesz, sprawdzasz. Nie „mierzy się”, „wpisuje się”, „dobiera się”.
   O maszynie i sterowaniu piszemy zwyczajnie: sterowanie liczy, stół jedzie, wrzeciono obraca frez.
3. Bez form, które zdradzają płeć („nauczyłeś się”, „budowałeś”). Zamiast nich czas teraźniejszy albo przyszły.
4. Bez myślnika „ — ” i bez średnika. Dwukropek tylko przed wyliczeniem albo wyjaśnieniem.
5. Najpierw to, co uczeń ma zobaczyć albo zrobić, potem nazwa i wyjątek.
6. „W lekcjach” zamiast „w kursie” i „model kursu”, gdy mowa o przyjętej umowie.
7. Przykład zaczyna się od danych, bez słowa „Sytuacja:”.

## Znaczenie

Zmieniamy język, nie treść. Liczby, wzory, programy, warunki i ostrzeżenia zostają. „Zależy od sterowania” zostaje,
jeżeli od niego zależy. Gdy krótsze zdanie zgubi warunek, wygrywa dłuższe. Nowego faktu przy tej okazji nie dopisujemy.

## Podpisy i zastrzeżenia na rysunkach

- Podpis mówi, co widać i na co patrzeć.
- „Wartości przyjęte do rachunku” i „proporcje poglądowe” schodzą z podpisu do znacznika w pasku tytułu:
  pole `znak` („przykład”, „bez skali”, „uproszczony”) i `znakOpis` ze zdaniem, co jest przyjęte albo uproszczone.
  Czytelnik widzi je po dotknięciu znacznika.
- Zastrzeżenie, od którego zależy bezpieczeństwo albo wynik, zostaje w tekście.

## Producent w tekście

Nazwa producenta zostaje w zdaniu tylko wtedy, gdy zdanie jest o jego wyrobie albo sterowaniu
(„Na sterowaniu Haas pola długości nazywają się…”). Dopisek w nawiasie po zdaniu zastępuje źródło w polu `sources`.
