import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import { LEGAL, MAILTO } from "@/lib/legal";
import PageHead from "@/components/ui/PageHead";
import { meta } from "@/lib/seo";

export const metadata: Metadata = meta({
  tytul: "Polityka prywatności — GCat",
  opis: "Jakie dane przetwarza GCat, w jakim celu, komu je powierzamy i jakie masz prawa (RODO).",
  sciezka: "/polityka-prywatnosci",
});

export default function PrivacyPage() {
  return (
    <div className="grid gap-6 max-w-3xl">
      <Breadcrumbs items={[{ href: "/", label: "GCat" }, { label: "Polityka prywatności" }]} />
      <PageHead title="Polityka prywatności" lead={<>Obowiązuje od: {LEGAL.effective}</>} />

      <article className="article grid gap-4">
        <p>Ten dokument wyjaśnia, jakie dane osobowe przetwarza serwis GCat, po co, na jakiej podstawie i jakie prawa Ci przysługują zgodnie z RODO (rozporządzenie Parlamentu Europejskiego i Rady (UE) 2016/679).</p>
        <p><strong>Bez konta nie zbieramy danych, które pozwalają Cię zidentyfikować</strong>, chyba że sam wyślesz uwagę przez formularz „Zgłoś uwagę”. Zbieramy natomiast anonimowe statystyki odwiedzin i anonimowy dziennik kroków w zadaniach (punkt 2). Lekcje, karty kodów, symulator, zadania i kalkulatory działają bez logowania, a Twój postęp zostaje wtedy tylko w Twojej przeglądarce.</p>
        <p>Formularz „Zgłoś uwagę” zapisuje opis, który wpiszesz, adres strony, oznaczenie elementu (np. rysunku), wersję strony i — tylko jeśli go podasz — adres e‑mail, żebyśmy mogli odpowiedzieć. Zgłoszenia trafiają do bazy Supabase i służą wyłącznie do poprawiania serwisu.</p>

        <h2>1. Administrator danych</h2>
        <p>Administratorem danych osobowych jest <strong>{LEGAL.admin}</strong>, osoba fizyczna prowadząca serwis GCat (gcat.pl). We wszystkich sprawach dotyczących danych pisz na adres <a href={MAILTO}>{LEGAL.email}</a>. Adres do korespondencji pocztowej podamy na prośbę wysłaną na ten adres.</p>

        <h2>2. Jakie dane przetwarzamy</h2>
        <p>Tylko gdy założysz konto i się zalogujesz:</p>
        <ul>
          <li><strong>Adres e‑mail</strong> — identyfikuje konto i służy do logowania linkiem.</li>
          <li><strong>Nazwa wyświetlana</strong> — przy logowaniu przez Google: imię i nazwisko z konta Google; przy logowaniu e‑mailem: część adresu przed znakiem @. Możesz ją zmienić.</li>
          <li><strong>Dane z konta Google</strong> przy logowaniu przez Google — identyfikator konta Google, imię i nazwisko oraz adres zdjęcia profilowego, przekazane przez Google w trakcie logowania. Nie mamy dostępu do Twojego hasła Google.</li>
          <li><strong>Postęp nauki</strong> — które lekcje otwierasz i kiedy, oznaczenia „przeczytana”, najlepsze wyniki testów.</li>
          <li><strong>Wyniki zadań</strong> — które zadania programistyczne zaliczyłeś.</li>
          <li><strong>Zapisane programy</strong> — programy z symulatora (nazwa, treść G‑kodu, tryb frezowanie/toczenie, data zmiany).</li>
          <li><strong>Plan konta</strong> — Free albo Pro.</li>
          <li><strong>Dane techniczne</strong> — adres IP, typ przeglądarki i czas żądania zapisywane w dziennikach serwera i usługi logowania, potrzebne do działania i bezpieczeństwa serwisu.</li>
        </ul>

        <p>Bez logowania, u każdego odwiedzającego:</p>
        <ul>
          <li><strong>Statystyki odwiedzin (Vercel Web Analytics)</strong> — adres odwiedzonej strony, strona, z której przyszedłeś, kraj, rodzaj urządzenia, system i przeglądarka. Vercel rozpoznaje kolejne odsłony tej samej wizyty po skrócie (hashu) obliczanym z żądania; skrót nie jest zapisywany na Twoim urządzeniu i wygasa po 24 godzinach. Nie używamy przy tym ciasteczek.</li>
          <li><strong>Dziennik kroków w zadaniach</strong> — przy zadaniach programistycznych zapisujemy: które zadanie otwarto, wynik i numer próby sprawdzenia, czy otwarto podpowiedź lub rozwiązanie, rodzaj ekranu (telefon, tablet, komputer), czas zdarzenia i losowy identyfikator ważny do przeładowania strony. Nie zapisujemy treści Twojego programu, adresu IP ani niczego, co łączy wpis z kontem.</li>
          <li><strong>Kod uczestnika pilotażu</strong> — tylko jeśli wejdziesz z linku z dopiskiem <code>?pilot=…</code>, który dostajesz, zgadzając się na udział w badaniu. Wtedy kod i losowy identyfikator zostają w Twojej przeglądarce, żeby łączyć Twoje próby między wizytami. Link z <code>?pilot=0</code> je usuwa.</li>
        </ul>

        <h2>3. Cele i podstawy prawne</h2>
        <ul>
          <li><strong>Prowadzenie konta i synchronizacja postępu między urządzeniami</strong> — wykonanie umowy o świadczenie usługi drogą elektroniczną (art. 6 ust. 1 lit. b RODO), na zasadach z <Link href="/regulamin">regulaminu</Link>.</li>
          <li><strong>Statystyki odwiedzin i dziennik kroków w zadaniach</strong> — sprawdzanie, które materiały są używane i gdzie uczący się utykają, żeby poprawiać lekcje i zadania — prawnie uzasadniony interes administratora (art. 6 ust. 1 lit. f RODO). Dane z dziennika uczestników pilotażu — zgoda wyrażona przy zapisie na badanie (art. 6 ust. 1 lit. a RODO), którą możesz w każdej chwili wycofać.</li>
          <li><strong>Bezpieczeństwo serwisu</strong>, w tym wykrywanie nadużyć i obsługa błędów — prawnie uzasadniony interes administratora (art. 6 ust. 1 lit. f RODO).</li>
          <li><strong>Odpowiedzi na Twoje wiadomości i wnioski dotyczące danych</strong> — wypełnienie obowiązku prawnego (art. 6 ust. 1 lit. c RODO) oraz prawnie uzasadniony interes (art. 6 ust. 1 lit. f RODO).</li>
        </ul>
        <p>Podanie danych jest dobrowolne, ale bez adresu e‑mail nie da się założyć konta. Nie podejmujemy wobec Ciebie decyzji opartych wyłącznie na zautomatyzowanym przetwarzaniu, w tym profilowania.</p>

        <h2>4. Dostawcy usług</h2>
        <p>Serwis działa dzięki zewnętrznym dostawcom, którzy przetwarzają dane w związku z jego działaniem:</p>
        <ul>
          <li><strong>Supabase Inc.</strong> — baza danych (w tym dziennik kroków w zadaniach) i logowanie, na podstawie umowy powierzenia przetwarzania danych (DPA Supabase). Dane konta są przechowywane w regionie {LEGAL.supabaseRegion}.</li>
          <li><strong>Vercel Inc.</strong> — hosting strony i obsługa żądań, w tym dzienniki serwera, oraz statystyki odwiedzin (Vercel Web Analytics), na zasadach warunków usługi i informacji o prywatności Vercel.</li>
          <li><strong>OVH SAS</strong> — domena gcat.pl i poczta e‑mail. Wiadomości wysłane na {LEGAL.email} są przechowywane na serwerach OVH w Unii Europejskiej.</li>
        </ul>
        <p><strong>Google Ireland Ltd.</strong> uczestniczy w logowaniu tylko wtedy, gdy wybierzesz „Zaloguj przez Google”. Google przetwarza wtedy dane jako odrębny administrator, na zasadach własnej polityki prywatności.</p>
        <p>Supabase i Vercel to firmy z USA. Jeśli dane trafiają poza Europejski Obszar Gospodarczy, odbywa się to na podstawie mechanizmów przewidzianych w RODO — standardowych klauzul umownych zatwierdzonych przez Komisję Europejską lub decyzji o odpowiednim stopniu ochrony (EU‑US Data Privacy Framework) — opisanych w dokumentach tych dostawców.</p>
        <p>Nie sprzedajemy danych i nie udostępniamy ich nikomu w celach marketingowych.</p>

        <h2>5. Jak długo przechowujemy dane</h2>
        <ul>
          <li><strong>Dane konta</strong> (e‑mail, nazwa, postęp, wyniki, programy) — do czasu usunięcia konta. Konto usuniesz sam na stronie <Link href="/konto">Konto</Link> przyciskiem „Usuń konto”; dane znikają z bazy od razu.</li>
          <li><strong>Zgłoszenia uwag</strong> — do czasu rozpatrzenia zgłoszenia, nie dłużej niż 12 miesięcy.</li>
          <li><strong>Dziennik kroków w zadaniach</strong> — nie dłużej niż 12 miesięcy.</li>
          <li><strong>Statystyki odwiedzin</strong> — w zbiorczej postaci w panelu Vercel, przez okres zależny od planu usługi Vercel.</li>
          <li><strong>Dzienniki techniczne</strong> — przez krótki okres określony przez dostawców (Supabase, Vercel), potrzebny do działania i bezpieczeństwa serwisu.</li>
          <li><strong>Korespondencja</strong> (wiadomości na {LEGAL.email}) — przez czas potrzebny do załatwienia sprawy, a potem do upływu okresu przedawnienia ewentualnych roszczeń.</li>
        </ul>

        <h2>6. Twoje prawa</h2>
        <p>Masz prawo do:</p>
        <ul>
          <li><strong>dostępu</strong> do swoich danych i otrzymania ich kopii,</li>
          <li><strong>sprostowania</strong> danych nieprawidłowych,</li>
          <li><strong>usunięcia</strong> danych — najszybciej przyciskiem „Usuń konto” na stronie konta,</li>
          <li><strong>ograniczenia przetwarzania</strong>,</li>
          <li><strong>przenoszenia danych</strong> — na stronie konta pobierzesz swój postęp i programy jako plik JSON,</li>
          <li><strong>sprzeciwu</strong> wobec przetwarzania opartego na prawnie uzasadnionym interesie,</li>
          <li><strong>wniesienia skargi do Prezesa Urzędu Ochrony Danych Osobowych</strong> (ul. Stawki 2, 00‑193 Warszawa, uodo.gov.pl), jeśli uważasz, że przetwarzamy dane niezgodnie z prawem.</li>
        </ul>
        <p>Pozostałe wnioski wyślij na adres <a href={MAILTO}>{LEGAL.email}</a>. Odpowiemy bez zbędnej zwłoki, najpóźniej w ciągu miesiąca.</p>

        <h2>7. Pamięć przeglądarki i ciasteczka</h2>
        <p>GCat <strong>nie używa ciasteczek reklamowych ani analitycznych</strong> i nie śledzi Cię między stronami. Nie ma tu reklam ani pikseli śledzących. Statystyki odwiedzin (Vercel Web Analytics) działają bez ciasteczek i bez zapisu czegokolwiek na Twoim urządzeniu. Czcionki są serwowane z naszej domeny, bez zapytań do zewnętrznych serwerów.</p>
        <p>W pamięci przeglądarki (localStorage) zapisujemy tylko dane potrzebne do działania strony. Zostają na Twoim urządzeniu, dopóki ich nie usuniesz:</p>
        <ul>
          <li>postęp nauki, zaliczone zadania, zapisane programy i fiszki,</li>
          <li>ustawienia: motyw jasny/ciemny, układ symulatora, filtry listy kodów,</li>
          <li>u uczestników pilotażu — kod uczestnika i losowy identyfikator (punkt 2); zapisują się tylko po wejściu z linku pilotażu, czyli za Twoją zgodą,</li>
          <li>po zalogowaniu — token sesji logowania (Supabase), żeby nie trzeba było logować się przy każdej wizycie.</li>
        </ul>
        <p>Jedyne ciasteczka ustawia panel redakcji treści po zalogowaniu przez GitHub. Dotyczy to tylko osób redagujących serwis, nie uczących się.</p>
        <p>To przechowywanie jest niezbędne do świadczenia usługi, o którą prosisz, więc zgodnie z ustawą Prawo komunikacji elektronicznej nie wymaga osobnej zgody. Dane usuniesz, czyszcząc dane witryny w ustawieniach przeglądarki.</p>

        <h2>8. Bezpieczeństwo</h2>
        <ul>
          <li>Cała komunikacja ze stroną jest szyfrowana (HTTPS). Strona wysyła nagłówki bezpieczeństwa, które ograniczają skrypty i połączenia do naszej domeny i wymienionych wyżej dostawców.</li>
          <li>Logowanie odbywa się bez hasła: linkiem wysłanym na e‑mail albo przez Google. Nie przechowujemy haseł.</li>
          <li>Dostęp do danych w bazie ma tylko właściciel danego konta. Zgłoszenia uwag i dziennik kroków odczytuje wyłącznie administrator.</li>
        </ul>
        <p>Jeśli zauważysz problem z bezpieczeństwem serwisu, napisz na <a href={MAILTO}>{LEGAL.email}</a>.</p>

        <h2>9. Zmiany polityki</h2>
        <p>Gdy zmienimy sposób przetwarzania danych, na przykład po uruchomieniu płatności za plan Pro, zaktualizujemy ten dokument i datę na górze strony. O istotnych zmianach poinformujemy zalogowanych użytkowników na stronie konta.</p>
      </article>
    </div>
  );
}
