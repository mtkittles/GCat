import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { KOD, zlamCzesci, zlamTekst } from "@/lib/lamanie";
import { jsx, jsxs } from "@/lib/jsx/jsx-runtime";
import { podzielPytanie } from "@/lib/pytanie";

/** ~ zamiast twardej spacji, żeby było ją widać */
const w = (t: string, maks?: number) => zlamTekst(t, maks).replace(/\u00a0/g, "~");
const html = (e: React.ReactElement) => renderToStaticMarkup(e).replace(/\u00a0/g, "~");

describe("łamanie wierszy: reguła", () => {
  it("litera „a”, „w”, „o” idzie do następnego słowa", () => {
    expect(w("Osie kończą ruch w różnych chwilach, a narzędzie rusza dalej")).toBe("Osie kończą ruch w~różnych chwilach, a~narzędzie rusza dalej");
  });
  it("wiersz nie kończy się jednym słowem nowego zdania", () => {
    expect(w("z własną prędkością. Osie kończą wtedy ruch")).toBe("z~własną prędkością. Osie~kończą wtedy~ruch");
    expect(w("po linii łamanej. O sposobie ruchu decyduje parametr")).toBe("po linii łamanej. O~sposobie ruchu decyduje parametr");
    expect(w("przejazd nad dociskiem. Co może się stać dalej")).toBe("przejazd nad dociskiem. Co~może~się stać dalej");
  });
  it("krótkie ostatnie słowo nie zostaje samo w wierszu", () => {
    expect(w("Wpisz posuw i obroty, a potem uruchom blok")).toBe("Wpisz posuw i~obroty, a~potem uruchom~blok");
  });
  it("po skrócie nie zaczyna się zdanie, po liczbie tak", () => {
    expect(w("sterowania, np. Fanuc albo Haas, mają")).toBe("sterowania, np.~Fanuc albo Haas,~mają");
    expect(w("pasowanie według ISO 286. Artykuł z działu Pomiar")).toBe("pasowanie według ISO 286. Artykuł~z~działu Pomiar");
    expect(w("obroty ok. 800 na minutę dla freza")).toBe("obroty ok.~800 na minutę dla freza");
  });
  it("liczba zostaje z jednostką, a oś ze swoją literą", () => {
    expect(w("docisk ma 20 mm, a posuw 400 mm/min przy najeździe")).toBe("docisk ma 20~mm, a~posuw 400~mm/min przy najeździe");
    expect(w("ruch tylko w osi Z nad płytką")).toBe("ruch tylko w~osi~Z nad płytką");
  });
  it("nie powstaje ciąg dłuższy niż dozwolony", () => {
    expect(w("ruch. Interpolacja dziewięćdziesięciostopniowa jest")).toBe("ruch. Interpolacja dziewięćdziesięciostopniowa jest");
    for (const t of ["Tak. A w osi Z o 20 mm. I z w o a i u. Co to za pan", "w a o i u z w a o i u z w a o i u z"]) for (const c of zlamTekst(t, 12).split(" ")) expect(c.length).toBeLessThanOrEqual(12);
  });
  it("linia programu zostaje bez zmian, a drugie przejście niczego nie zmienia", () => {
    for (const t of ["G41 G01 X-5. Y10. D11 F200 M08 M30", "N10 G00 G90 X-20. Y10. Z-5.", "G83 G99 X10. Y10. Z-18. R2. Q4. F90"]) expect(zlamTekst(t)).toBe(t);
    const t = zlamTekst("Ruch w osi Z o 20 mm. Co może się stać w drugim bloku? A nic");
    expect(zlamTekst(t)).toBe(t);
    expect(t).toHaveLength("Ruch w osi Z o 20 mm. Co może się stać w drugim bloku? A nic".length);
  });
  it("wiersz złamany w pliku MDX i zdanie kończące się kodem", () => {
    expect(w("adresie P jak w\nFanucu, a potem\ndalej nic")).toBe("adresie P jak w~Fanucu, a~potem\ndalej~nic");
    expect(w("adresie P jak w\n  Fanucu i dalej").replace(/\u2060/g, "")).toBe("adresie P jak w~Fanucu i~dalej");
    expect(w(`po prawej ${KOD.repeat(3)}. ${KOD.repeat(3)} wyłącza korekcję`)).toBe(`po prawej ${KOD.repeat(3)}. ${KOD.repeat(3)}~wyłącza korekcję`);
  });
  it("kod w zdaniu liczy się jako jedno słowo", () => {
    expect(w(`bloki w ${KOD.repeat(7)} i dalej`)).toBe(`bloki w~${KOD.repeat(7)} i~dalej`);
    expect(zlamCzesci([{ s: "Bloki w " }, { s: "G00 Z5.", kod: true }, { s: " i dalej" }])).toEqual(["Bloki w\u00a0", "G00 Z5.", " i\u00a0dalej"]);
  });
});

describe("łamanie wierszy: składanie strony", () => {
  it("akapit z pogrubieniem i kodem", () => {
    expect(html(jsxs("p", { children: ["Ruch w ", h("b", { key: 1 }, "osi"), " kończy blok. ", h("code", { key: 2 }, "G00 X1. Y2."), " wraca. Osie stoją i koniec"] }))).toBe("<p>Ruch w~<b>osi</b> kończy blok. <code>G00 X1. Y2.</code>~wraca. Osie~stoją i~koniec</p>");
  });
  it("kod, blok programu i krótka etykieta bez zmian", () => {
    for (const t of ["pre", "code", "button", "option", "textarea"]) expect(html(jsx(t as "pre", { children: "ruch w osi a dalej o krok i jeszcze raz" }))).not.toContain("~");
    expect(html(jsx("span", { children: "ruch w osi Z" }))).toBe("<span>ruch w osi Z</span>");
    expect(html(jsx("span", { children: "(FREZ PALCOWY FI10. A POTEM w osi Z o 5 mm)" }))).not.toContain("~");
  });
  it("program pokazany jako lista wierszy zostaje bez twardych spacji", () => {
    for (const t of ["(TOR SRODKA FREZA FI10 ODSUNIETY O 5 MM)", "N40 G02 X74. Y16. R6. (NAROZE W PRAWO)"]) {
      expect(html(jsxs("li", { children: [h("em", { key: 1 }, 7), h("span", { key: 2 }, t)] }))).not.toContain("~");
      expect(html(jsx("li", { children: t }))).not.toContain("~");
    }
    expect(html(jsx("li", { children: h("span", { className: "k-cm" }, "(najazd w osi Z o 5 mm)") }))).not.toContain("~");
  });
  it("przy wzorze twardą spację trzyma niewidoczny łącznik", () => {
    const wzor = h("span", { key: 1, className: "m-inline", dangerouslySetInnerHTML: { __html: "v" } });
    expect(html(jsxs("p", { children: ["Prędkość w ", wzor, " rośnie. ", h("span", { key: 2, className: "m-inline", dangerouslySetInnerHTML: { __html: "n" } }), " maleje, a dalej nic"] })).replace(/\u2060/g, "+"))
      .toBe('<p>Prędkość w~+<span class="m-inline">v</span> rośnie. <span class="m-inline">n</span>+~maleje, a~dalej~nic</p>');
  });
  it("uwaga zawsze, opis w `span` od 20 znaków", () => {
    expect(html(jsx("div", { role: "note", children: "G41 w bloku" }))).toBe('<div role="note">G41 w~bloku</div>');
    expect(html(jsx("div", { children: "G41 w bloku" }))).toBe("<div>G41 w bloku</div>");
    expect(html(jsx("span", { children: "G40: tor środka, a nie kontur" }))).toBe("<span>G40: tor środka, a~nie kontur</span>");
    expect(html(jsx("span", { children: "G01 X50. F200 (najazd w osi)" }))).not.toContain("~");
    expect(html(jsx("span", { children: "Krótki wiór z jednego zęba" }))).toBe("<span>Krótki wiór z~jednego zęba</span>");
  });
  it("lista w punkcie listy przechodzi raz, a brak zmian zwraca te same dzieci", () => {
    const li = jsxs("li", { children: ["Ruch w osi", jsx("ul", { children: jsx("li", { children: "a potem o krok" }) })] });
    expect(html(li)).toBe("<li>Ruch w~osi<ul><li>a~potem o~krok</li></ul></li>");
    const d = ["Ruch", h("b", { key: 1 }, "dalej")]; expect((jsxs("p", { children: d }).props as { children: unknown }).children).toBe(d);
  });
});

describe("pytanie w teście", () => {
  it("ostatnie zdanie, czyli pytanie, stoi w osobnym wierszu", () => {
    expect(podzielPytanie("Program zawiera bloki `G00 Z5.` i `G00 X-20. Y10.`. Co może się stać w drugim bloku?")).toEqual(["Program zawiera bloki `G00 Z5.` i `G00 X-20. Y10.`.", "Co może się stać w drugim bloku?"]);
    expect(podzielPytanie("Co oznacza `G00`?")).toEqual(["", "Co oznacza `G00`?"]);
    expect(podzielPytanie("Frez ma średnicę np. 10 mm. Wpisz obroty.")).toEqual(["Frez ma średnicę np. 10 mm.", "Wpisz obroty."]);
    expect(podzielPytanie("Oś ma `X10. Y5.` i \\(a. B\\)?")).toEqual(["", "Oś ma `X10. Y5.` i \\(a. B\\)?"]);
  });
});
