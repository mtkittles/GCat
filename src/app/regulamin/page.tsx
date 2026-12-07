import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import { LEGAL, MAILTO } from "@/lib/legal";
import PageHead from "@/components/ui/PageHead";
import { meta } from "@/lib/seo";

export const metadata: Metadata = meta({
  tytul: "Regulamin — GCat",
  opis: "Zasady korzystania z bezpłatnego serwisu edukacyjnego GCat: usługi, odpowiedzialność, zgłoszenia i reklamacje.",
  sciezka: "/regulamin",
});

export default function TermsPage() {
  return (
    <div className="grid gap-6 max-w-3xl">
      <Breadcrumbs items={[{ href: "/", label: "GCat" }, { label: "Regulamin" }]} />
      <PageHead title="Regulamin serwisu GCat" lead={<>Obowiązuje od: {LEGAL.effective}</>} />

      <article className="article grid gap-4">
        <h2>1. Postanowienia ogólne</h2>
        <ol>
          <li>Regulamin określa zasady korzystania z serwisu GCat — serwisu edukacyjnego o programowaniu obrabiarek CNC w G‑kodzie, dostępnego pod adresem tej strony.</li>
          <li>Usługodawcą jest <strong>{LEGAL.admin}</strong>, osoba fizyczna prowadząca serwis GCat (gcat.pl). Kontakt: <a href={MAILTO}>{LEGAL.email}</a>.</li>
          <li>Regulamin jest regulaminem w rozumieniu ustawy o świadczeniu usług drogą elektroniczną. Korzystając z serwisu, akceptujesz regulamin.</li>
          <li>Punktem kontaktowym dla użytkowników oraz dla organów państw członkowskich UE, Komisji Europejskiej i Rady Usług Cyfrowych (art. 11 i 12 rozporządzenia (UE) 2022/2065 — akt o usługach cyfrowych) jest adres <a href={MAILTO}>{LEGAL.email}</a>. Komunikacja odbywa się po polsku lub po angielsku.</li>
        </ol>

        <h2>2. Usługi</h2>
        <ol>
          <li>Serwis jest bezpłatny i działa bez konta: lekcje, karty kodów, słownik, symulator z eksportem, zadania, przykładowe programy, fiszki i kalkulatory.</li>
          <li>Postęp nauki, wyniki zadań i programy zapisują się tylko w Twojej przeglądarce. Kopię pobierzesz na stronie <Link href="/konto">Twój postęp</Link>.</li>
          <li>Wymagania techniczne: aktualna przeglądarka internetowa z włączonym JavaScriptem i dostęp do internetu.</li>
          <li>Logowanie i konta są obecnie wyłączone. Przed ich uruchomieniem albo przed wprowadzeniem płatnych funkcji regulamin zostanie uzupełniony.</li>
        </ol>

        <h2>3. Charakter materiałów i odpowiedzialność</h2>
        <ol>
          <li><strong>GCat jest materiałem edukacyjnym.</strong> Programy, przykłady, wyniki symulatora i kalkulatorów służą nauce i nie są gotowymi programami produkcyjnymi.</li>
          <li><strong>Nie gwarantujemy, że program z serwisu zadziała poprawnie i bezpiecznie na konkretnej maszynie.</strong> Składnia, cykle i parametry różnią się między sterowaniami (Fanuc, Sinumerik, Heidenhain), modelami maszyn i ich konfiguracją. Symulator nie odtwarza kinematyki, uchwytów, kolizji ani limitów Twojej maszyny.</li>
          <li>Przed uruchomieniem programu na obrabiarce sprawdź go z dokumentacją producenta sterowania i maszyny, wykonaj symulację na sterowaniu, test „na sucho” i pierwszy przebieg z obniżonym posuwem. Za uruchomienie programu na maszynie odpowiada operator.</li>
          <li>Usługodawca nie odpowiada za szkody wynikające z użycia materiałów z serwisu na maszynie, w tym uszkodzenia narzędzi, przedmiotów i maszyn. Wyłączenie nie dotyczy szkód wyrządzonych umyślnie oraz odpowiedzialności, której wobec konsumentów nie można wyłączyć ani ograniczyć.</li>
          <li>Dokładamy starań, żeby serwis działał bez przerw, ale mogą zdarzyć się przerwy techniczne. Kopię swojego postępu możesz w każdej chwili pobrać na stronie „Twój postęp”.</li>
        </ol>

        <h2>4. Zasady korzystania</h2>
        <ol>
          <li>Nie wolno dostarczać treści bezprawnych, w tym w zgłoszeniach uwag.</li>
          <li>Nie wolno zakłócać działania serwisu ani próbować uzyskać dostępu do cudzych kont lub danych.</li>
          <li>Treści bezprawne zauważone w serwisie zgłaszaj na adres <a href={MAILTO}>{LEGAL.email}</a>, z adresem strony i opisem. Usługodawca rozpatrzy zgłoszenie bez zbędnej zwłoki.</li>
          <li>Treści serwisu (teksty, rysunki, programy przykładowe) są chronione prawem autorskim. Możesz z nich korzystać do własnej nauki. Kopiowanie i publikowanie ich w całości lub dużych częściach wymaga zgody usługodawcy.</li>
        </ol>

        <h2>5. Reklamacje</h2>
        <ol>
          <li>Reklamacje dotyczące działania serwisu zgłaszaj na adres <a href={MAILTO}>{LEGAL.email}</a>. Opisz problem i podaj adres strony, której dotyczy. Błędy w treści możesz też zgłosić przyciskiem „Zgłoś uwagę” na stronie.</li>
          <li>Odpowiemy w ciągu 14 dni od otrzymania reklamacji.</li>
        </ol>

        <h2>6. Dane osobowe</h2>
        <p>Zasady przetwarzania danych opisuje <Link href="/polityka-prywatnosci">polityka prywatności</Link>.</p>

        <h2>7. Postanowienia końcowe</h2>
        <ol>
          <li>Regulamin może się zmienić, na przykład po uruchomieniu kont lub płatności. O zmianach poinformujemy na stronie co najmniej 7 dni przed ich wejściem w życie.</li>
          <li>W sprawach nieuregulowanych stosuje się prawo polskie. Postanowienia regulaminu nie ograniczają praw konsumentów wynikających z bezwzględnie obowiązujących przepisów.</li>
        </ol>
      </article>
    </div>
  );
}
