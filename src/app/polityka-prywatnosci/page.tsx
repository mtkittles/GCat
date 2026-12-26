import type { Metadata } from "next";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import { LEGAL, MAILTO } from "@/lib/legal";
import PageHead from "@/components/ui/PageHead";
import { meta } from "@/lib/seo";

export const metadata: Metadata = meta({
  tytul: "Polityka prywatności — GCat",
  opis: "Jakie dane przetwarza GCat, w jakim celu, komu je powierzamy i jakie masz prawa (RODO).",
  sciezka: "/polityka-prywatnosci",
});

/*
  Wersja bez kont (src/lib/funkcje.ts: KONTA_WLACZONE = false, decyzja 2026-12-07).
  Po włączeniu kont przywrócić opis kont, logowania Google i synchronizacji z wersji PR #231 (commit 1f59894)
  i zmienić LEGAL.effective.
*/
export default function PrivacyPage() {
  return (
    <div className="grid gap-6 max-w-3xl">
      <Breadcrumbs items={[{ href: "/", label: "GCat" }, { label: "Polityka prywatności" }]} />
      <PageHead title="Polityka prywatności" lead={<>Obowiązuje od: {LEGAL.effective}</>} />

      <article className="article grid gap-4">
        <p>Ten dokument wyjaśnia, jakie dane przetwarza serwis GCat, po co, na jakiej podstawie i jakie prawa Ci przysługują zgodnie z RODO (rozporządzenie Parlamentu Europejskiego i Rady (UE) 2016/679).</p>
        <p><strong>GCat działa bez kont i bez logowania.</strong> Cały serwis — lekcje, karty kodów, symulator, zadania, fiszki i kalkulatory — jest dostępny bezpłatnie, a Twój postęp zostaje tylko w Twojej przeglądarce. Nie zbieramy danych, które pozwalają Cię zidentyfikować, chyba że sam do nas napiszesz.</p>

        <h2>1. Administrator danych</h2>
        <p>Administratorem danych osobowych jest <strong>{LEGAL.admin}</strong>, osoba fizyczna prowadząca serwis GCat (gcat.pl). We wszystkich sprawach dotyczących danych pisz na adres <a href={MAILTO}>{LEGAL.email}</a>. Adres do korespondencji pocztowej podamy na prośbę wysłaną na ten adres.</p>

        <h2>2. Jakie dane przetwarzamy</h2>
        <ul>
          <li><strong>Statystyki odwiedzin (Vercel Web Analytics)</strong> — adres odwiedzonej strony, strona, z której przyszedłeś, kraj, rodzaj urządzenia, system i przeglądarka. Vercel rozpoznaje kolejne odsłony tej samej wizyty po skrócie (hashu) obliczanym z żądania; skrót nie jest zapisywany na Twoim urządzeniu i wygasa po 24 godzinach. Nie używamy przy tym ciasteczek.</li>
          <li><strong>Statystyki Google Analytics — tylko po Twojej zgodzie</strong> — losowy identyfikator przeglądarki w ciasteczkach <code>_ga</code>, odwiedzone strony i czas wizyty, strona, z której przyszedłeś, przybliżona lokalizacja (kraj, region, miasto), rodzaj urządzenia, system i przeglądarka. Google Analytics nie zapisuje adresu IP użytkowników z UE — używa go tylko do ustalenia przybliżonej lokalizacji i od razu odrzuca. Nie włączamy funkcji reklamowych ani Google Signals.</li>
          <li><strong>Dziennik kroków w zadaniach</strong> — przy zadaniach programistycznych zapisujemy: które zadanie otwarto, wynik i numer próby sprawdzenia, czy otwarto podpowiedź lub rozwiązanie, rodzaj ekranu (telefon, tablet, komputer), czas zdarzenia i losowy identyfikator ważny do przeładowania strony. Nie zapisujemy treści Twojego programu ani adresu IP.</li>
          <li><strong>Kod uczestnika pilotażu</strong> — tylko jeśli wejdziesz z linku z dopiskiem <code>?pilot=…</code>, który dostajesz, zgadzając się na udział w badaniu. Wtedy kod i losowy identyfikator zostają w Twojej przeglądarce, żeby łączyć Twoje próby między wizytami. Link z <code>?pilot=0</code> je usuwa.</li>
          <li><strong>Zgłoszenia „Zgłoś uwagę”</strong> — opis, który wpiszesz, adres strony, oznaczenie elementu (np. rysunku) i wersja strony. Formularz nie pyta o dane osobowe; nie wpisuj ich w opisie.</li>
          <li><strong>Korespondencja</strong> — jeśli napiszesz na {LEGAL.email}: Twój adres e‑mail i treść wiadomości.</li>
          <li><strong>Dane techniczne</strong> — adres IP, typ przeglądarki i czas żądania zapisywane w dziennikach serwera, potrzebne do działania i bezpieczeństwa serwisu.</li>
        </ul>

        <h2>3. Cele i podstawy prawne</h2>
        <ul>
          <li><strong>Statystyki odwiedzin, dziennik kroków i zgłoszenia uwag</strong> — sprawdzanie, które materiały są używane, gdzie uczący się utykają i co trzeba poprawić — prawnie uzasadniony interes administratora (art. 6 ust. 1 lit. f RODO). Dane z dziennika uczestników pilotażu — zgoda wyrażona przy zapisie na badanie (art. 6 ust. 1 lit. a RODO), którą możesz w każdej chwili wycofać.</li>
          <li><strong>Statystyki Google Analytics</strong> — zgoda (art. 6 ust. 1 lit. a RODO oraz art. 399 ustawy Prawo komunikacji elektronicznej). Zgodę wyrażasz w banerze i możesz ją w każdej chwili wycofać linkiem „Ustawienia ciasteczek” w stopce strony. Wycofanie nie wpływa na zgodność z prawem wcześniejszego przetwarzania.</li>
          <li><strong>Bezpieczeństwo serwisu</strong>, w tym wykrywanie nadużyć i obsługa błędów — prawnie uzasadniony interes administratora (art. 6 ust. 1 lit. f RODO).</li>
          <li><strong>Odpowiedzi na Twoje wiadomości i wnioski dotyczące danych</strong> — wypełnienie obowiązku prawnego (art. 6 ust. 1 lit. c RODO) oraz prawnie uzasadniony interes (art. 6 ust. 1 lit. f RODO).</li>
        </ul>
        <p>Nie podejmujemy wobec Ciebie decyzji opartych wyłącznie na zautomatyzowanym przetwarzaniu, w tym profilowania.</p>

        <h2>4. Dostawcy usług</h2>
        <p>Serwis działa dzięki zewnętrznym dostawcom, którzy przetwarzają dane w związku z jego działaniem:</p>
        <ul>
          <li><strong>Supabase Inc.</strong> — baza danych dziennika kroków w zadaniach i zgłoszeń uwag, w regionie {LEGAL.supabaseRegion}, na podstawie umowy powierzenia przetwarzania danych (DPA Supabase).</li>
          <li><strong>Vercel Inc.</strong> — hosting strony i obsługa żądań, w tym dzienniki serwera, oraz statystyki odwiedzin (Vercel Web Analytics), na zasadach warunków usługi i informacji o prywatności Vercel.</li>
          <li><strong>Google Ireland Limited</strong> — statystyki Google Analytics (tylko po Twojej zgodzie), na zasadach warunków przetwarzania danych Google Analytics. Dane z urządzeń w UE są zbierane przez serwery w UE.</li>
          <li><strong>OVH SAS</strong> — domena gcat.pl i poczta e‑mail. Wiadomości wysłane na {LEGAL.email} są przechowywane na serwerach OVH w Unii Europejskiej.</li>
        </ul>
        <p>Supabase i Vercel to firmy z USA, a Google Ireland należy do Google LLC z USA. Jeśli dane trafiają poza Europejski Obszar Gospodarczy, odbywa się to na podstawie mechanizmów przewidzianych w RODO — standardowych klauzul umownych zatwierdzonych przez Komisję Europejską lub decyzji o odpowiednim stopniu ochrony (EU‑US Data Privacy Framework) — opisanych w dokumentach tych dostawców.</p>
        <p>Nie sprzedajemy danych i nie udostępniamy ich nikomu w celach marketingowych.</p>

        <h2>5. Jak długo przechowujemy dane</h2>
        <ul>
          <li><strong>Zgłoszenia uwag</strong> — do czasu rozpatrzenia zgłoszenia, nie dłużej niż 12 miesięcy.</li>
          <li><strong>Dziennik kroków w zadaniach</strong> — nie dłużej niż 12 miesięcy.</li>
          <li><strong>Statystyki Google Analytics</strong> — dane powiązane z identyfikatorem przeglądarki przez 14 miesięcy (ustawienie przechowywania w Google Analytics), potem są usuwane. Ciasteczka <code>_ga</code> wygasają po 2 latach albo wcześniej, gdy wycofasz zgodę lub wyczyścisz dane witryny.</li>
          <li><strong>Statystyki odwiedzin</strong> — w zbiorczej postaci w panelu Vercel, przez okres zależny od planu usługi Vercel.</li>
          <li><strong>Dzienniki techniczne</strong> — przez krótki okres określony przez dostawców (Vercel, Supabase), potrzebny do działania i bezpieczeństwa serwisu.</li>
          <li><strong>Korespondencja</strong> — przez czas potrzebny do załatwienia sprawy, a potem do upływu okresu przedawnienia ewentualnych roszczeń.</li>
        </ul>

        <h2>6. Twoje prawa</h2>
        <p>Masz prawo do:</p>
        <ul>
          <li><strong>dostępu</strong> do swoich danych i otrzymania ich kopii,</li>
          <li><strong>sprostowania</strong> danych nieprawidłowych,</li>
          <li><strong>usunięcia</strong> danych,</li>
          <li><strong>ograniczenia przetwarzania</strong>,</li>
          <li><strong>przenoszenia danych</strong>,</li>
          <li><strong>sprzeciwu</strong> wobec przetwarzania opartego na prawnie uzasadnionym interesie,</li>
          <li><strong>wniesienia skargi do Prezesa Urzędu Ochrony Danych Osobowych</strong> (ul. Stawki 2, 00‑193 Warszawa, uodo.gov.pl), jeśli uważasz, że przetwarzamy dane niezgodnie z prawem.</li>
        </ul>
        <p>Wnioski wyślij na adres <a href={MAILTO}>{LEGAL.email}</a>. Odpowiemy bez zbędnej zwłoki, najpóźniej w ciągu miesiąca. Dane w pamięci Twojej przeglądarki usuniesz sam — punkt 7.</p>

        <h2 id="ciasteczka">7. Pamięć przeglądarki i ciasteczka</h2>
        <p>GCat <strong>nie używa ciasteczek reklamowych</strong>. Nie ma tu reklam ani pikseli reklamowych. Statystyki odwiedzin Vercel działają bez ciasteczek i bez zapisu czegokolwiek na Twoim urządzeniu. Czcionki są serwowane z naszej domeny.</p>
        <p><strong>Ciasteczka analityczne Google Analytics</strong> ustawiamy tylko po Twojej zgodzie w banerze. Bez zgody skrypt Google w ogóle się nie wczytuje, a strona działa tak samo. Ciasteczka:</p>
        <ul>
          <li><code>_ga</code> — odróżnia kolejne wizyty tej samej przeglądarki, wygasa po 2 latach,</li>
          <li><code>_ga_&lt;identyfikator&gt;</code> — zapamiętuje stan bieżącej wizyty, wygasa po 2 latach.</li>
        </ul>
        <p>Zgodę zmienisz albo wycofasz w każdej chwili linkiem „Ustawienia ciasteczek” w stopce strony. Po wycofaniu usuwamy ciasteczka <code>_ga</code> z Twojej przeglądarki. O decyzję pytamy ponownie po 12 miesiącach.</p>
        <p>W pamięci przeglądarki (localStorage) zapisujemy tylko dane potrzebne do działania strony. Zostają na Twoim urządzeniu i nie trafiają do nas:</p>
        <ul>
          <li>postęp nauki, zaliczone zadania, zapisane programy i fiszki,</li>
          <li>ostatnio czytany artykuł i sekcja, żeby strona główna mogła do niego wrócić,</li>
          <li>wpisy z karty kontroli cieczy, jeśli z niej korzystasz,</li>
          <li>lista zabiegów z kalkulatora czasu obróbki, jeśli z niego korzystasz,</li>
          <li>ustawienia: motyw jasny/ciemny, układ symulatora, filtry listy kodów,</li>
          <li>Twoja decyzja w sprawie ciasteczek analitycznych i jej data,</li>
          <li>u uczestników pilotażu — kod uczestnika i losowy identyfikator (punkt 2); zapisują się tylko po wejściu z linku pilotażu, czyli za Twoją zgodą.</li>
        </ul>
        <p>Jedyne ciasteczka ustawia panel redakcji treści po zalogowaniu przez GitHub. Dotyczy to tylko osób redagujących serwis, nie uczących się.</p>
        <p>To przechowywanie jest niezbędne do świadczenia usługi, o którą prosisz, więc zgodnie z ustawą Prawo komunikacji elektronicznej nie wymaga osobnej zgody. Dane usuniesz, czyszcząc dane witryny w ustawieniach przeglądarki; kopię postępu pobierzesz na stronie „Twój postęp”.</p>

        <h2>8. Bezpieczeństwo</h2>
        <ul>
          <li>Cała komunikacja ze stroną jest szyfrowana (HTTPS). Strona wysyła nagłówki bezpieczeństwa, które ograniczają skrypty i połączenia do naszej domeny i wymienionych wyżej dostawców.</li>
          <li>Nie prowadzimy kont użytkowników i nie przechowujemy haseł.</li>
          <li>Zgłoszenia uwag i dziennik kroków można tylko dopisywać; odczytuje je wyłącznie administrator.</li>
        </ul>
        <p>Jeśli zauważysz problem z bezpieczeństwem serwisu, napisz na <a href={MAILTO}>{LEGAL.email}</a>.</p>

        <h2>9. Zmiany polityki</h2>
        <p>Gdy zmienimy sposób przetwarzania danych — na przykład po uruchomieniu kont, wsparcia finansowego lub reklam — zaktualizujemy ten dokument i datę na górze strony, zanim zmiana wejdzie w życie.</p>
      </article>
    </div>
  );
}
