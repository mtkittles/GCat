/*
  Nazwy i opisy części do dymków modelu 3D — kopia list oznaczeń „(n) Nazwa: opis” z artykułów.
  Zgodność z artykułami sprawdza tests/narzedzie3d-opisy.test.ts (po zmianie listy w artykule popraw też tutaj).
*/
export interface OpisCzesci { nazwa: string; opis: string }
export const OPISY: Record<string, OpisCzesci[]> = {
  "noz-tokarski-zewnetrzny": [
    {
      "nazwa": "Trzonek oprawki",
      "opis": "mocuje nóż w głowicy rewolwerowej albo w imaku."
    },
    {
      "nazwa": "Płytka wymienna",
      "opis": "ma krawędź główną, krawędź pomocniczą i naroże. Kształt płytki wyznacza kąt naroża."
    },
    {
      "nazwa": "Docisk płytki",
      "opis": "śruba, dźwignia albo docisk od góry. Trzyma płytkę w gnieździe."
    },
    {
      "nazwa": "Podkładka",
      "opis": "leży pod płytką, między płytką a gniazdem oprawki. Pokazuje ją przekrój gniazda w ramce."
    },
    {
      "nazwa": "Naroże z promieniem rε",
      "opis": "wykańcza powierzchnię. Od promienia naroża i posuwu zależy teoretyczna wysokość śladów posuwu."
    }
  ],
  "frez-trzpieniowy-walcowy": [
    {
      "nazwa": "Chwyt",
      "opis": "część mocowana w tulejce zaciskowej albo w oprawce."
    },
    {
      "nazwa": "Szyjka",
      "opis": "odcinek między ostrzami a chwytem. Frezy do głębokich kieszeni mają szyjkę dłuższą i cieńszą niż część robocza."
    },
    {
      "nazwa": "Część robocza",
      "opis": "odcinek z ostrzami. Jej długość (długość robocza) ogranicza głębokość, na jaką frez skrawa bokiem."
    },
    {
      "nazwa": "Ostrze obwodowe",
      "opis": "skrawa bokiem."
    },
    {
      "nazwa": "Ostrze czołowe",
      "opis": "skrawa czołem."
    },
    {
      "nazwa": "Rowki wiórowe",
      "opis": "odprowadzają wiór ze strefy skrawania."
    },
    {
      "nazwa": "Kąt pochylenia linii śrubowej",
      "opis": "kąt między krawędzią skrawającą a osią narzędzia. Zwykle wynosi 30°. Większy kąt daje ostrzejsze skrawanie, ale też większą siłę osiową, która wciąga frez w materiał."
    }
  ],
  "wiertlo-krete": [
    {
      "nazwa": "Chwyt",
      "opis": "część mocowana w oprawce."
    },
    {
      "nazwa": "Część robocza",
      "opis": "odcinek z rowkami. Dobierz rowki wystarczająco długie do odprowadzania wiórów. Ogranicz wysięg, zachowując odstęp oprawki od części i mocowania."
    },
    {
      "nazwa": "Rowek wiórowy",
      "opis": "wyprowadza wiór. Kąt pochylenia linii śrubowej wynosi zwykle około 30°."
    },
    {
      "nazwa": "Krawędź skrawająca",
      "opis": "dwie krawędzie tworzą stożek o kącie wierzchołkowym φ."
    },
    {
      "nazwa": "Ścin",
      "opis": "krótka krawędź w osi, łącząca obie krawędzie skrawające. Im dłuższy ścin, tym większa siła osiowa."
    },
    {
      "nazwa": "Łysinka",
      "opis": "wąski pas na obwodzie, który prowadzi wiertło po ściance otworu."
    },
    {
      "nazwa": "Rdzeń",
      "opis": "środkowa część między rowkami. Grubszy rdzeń to sztywniejsze wiertło, ale dłuższy ścin. Podszlifowanie przy wierzchołku skraca ścin i może zmniejszyć siłę osiową."
    }
  ],
  "nawiertak": [
    {
      "nazwa": "Część prowadząca",
      "opis": "wierci mały otwór na dnie nakiełka."
    },
    {
      "nazwa": "Stożek 60°",
      "opis": "wykonuje stożkową część nakiełka."
    },
    {
      "nazwa": "Nakiełek",
      "opis": "gniazdo w czole wałka, na którym opiera się kieł."
    }
  ],
  "rozwiertak": [
    {
      "nazwa": "Chwyt",
      "opis": "część mocowana w oprawce."
    },
    {
      "nazwa": "Część prowadząca",
      "opis": "wąskie powierzchnie na obwodzie ostrzy prowadzą narzędzie. Większość naddatku usuwa nakrój."
    },
    {
      "nazwa": "Nakrój",
      "opis": "stożkowe ścięcie na czole, w tym modelu pod kątem 45°. To on skrawa."
    },
    {
      "nazwa": "Warstwa naddatku",
      "opis": "w przekroju otworu, między otworem wstępnym d a średnicą D. Na stronę wynosi a/2."
    }
  ],
  "gwintownik": [
    {
      "nazwa": "Chwyt",
      "opis": "część mocowana w oprawce. Na jego końcu jest kwadrat napędowy."
    },
    {
      "nazwa": "Część gwintowana",
      "opis": "zwoje o zarysie gwintu, który powstaje w otworze."
    },
    {
      "nazwa": "Nakrój",
      "opis": "stożkowy początek części gwintowanej. Zwoje nakroju są ścięte i skrawają po kolei, a dopiero za nakrojem gwintownik ma pełny zarys."
    },
    {
      "nazwa": "Rowki",
      "opis": "odprowadzają wiór i doprowadzają ciecz. Wygniatak nie ma rowków wiórowych, ale może mieć rowek smarowy."
    }
  ],
  "frez-do-gwintow": [
    {
      "nazwa": "Część robocza z zarysem gwintu",
      "opis": "jeden rząd zarysu wzdłuż osi, możliwy na kilku ostrzach (frez jednozarysowy), albo kilka rzędów w odstępie skoku (frez wielozarysowy)."
    },
    {
      "nazwa": "Rowki",
      "opis": "proste albo śrubowe, jak we frezie trzpieniowym. Odprowadzają wiór."
    },
    {
      "nazwa": "Chwyt",
      "opis": "część mocowana w oprawce."
    }
  ],
  "frez-fazowy": [
    {
      "nazwa": "Chwyt",
      "opis": "część mocowana w oprawce."
    },
    {
      "nazwa": "Stożek z ostrzami",
      "opis": "krawędzie skrawające leżą na tworzącej stożka. Frez 90° ma kąt przystawienia 45° i robi fazę 45°."
    },
    {
      "nazwa": "Czoło",
      "opis": "płaskie o średnicy dt albo zaostrzone. Od kształtu czoła zależy, jak blisko ściany może zejść wierzchołek."
    }
  ],
  "frez-tarczowy-i-teowy": [
    {
      "nazwa": "Tarcza",
      "opis": "korpus z ostrzami albo z gniazdami na płytki."
    },
    {
      "nazwa": "Ostrza na obwodzie",
      "opis": "frezują dno rowka."
    },
    {
      "nazwa": "Ostrza boczne",
      "opis": "frezują ściany rowka."
    },
    {
      "nazwa": "Trzpień frezarski",
      "opis": "frez tarczowy z otworem osadza się na trzpieniu i ustala wpustem. Mniejsze frezy mają chwyt walcowy albo chwyt Weldon."
    },
    {
      "nazwa": "Szyjka",
      "opis": "łączy tarczę freza teowego z chwytem. Jest węższa od tarczy, żeby zmieściła się w rowku nad podcięciem."
    },
    {
      "nazwa": "Rowek",
      "opis": "pierwszy zabieg rowka teowego, wykonany frezem walcowym."
    },
    {
      "nazwa": "Podcięcie",
      "opis": "drugi zabieg, wykonany frezem teowym na dnie rowka."
    }
  ],
  "glowica-frezowa": [
    {
      "nazwa": "Korpus",
      "opis": "nośnik płytek. Mocuje się go na trzpieniu frezarskim albo w złączu modułowym oprawki."
    },
    {
      "nazwa": "Gniazdo",
      "opis": "miejsce w korpusie, do którego przykręca się płytkę. Kształt płytki i gniazda wyznacza kąt przystawienia κr."
    },
    {
      "nazwa": "Płytka wymienna",
      "opis": "przykręcana do gniazda korpusu."
    },
    {
      "nazwa": "Śruba",
      "opis": "mocuje płytkę w gnieździe."
    }
  ],
  "plytki-iso/oznaczenie-plytek-tokarskich": [
    {
      "nazwa": "Powierzchnia natarcia",
      "opis": "górna powierzchnia płytki. Po niej spływa wiór."
    },
    {
      "nazwa": "Powierzchnia przyłożenia",
      "opis": "boczna powierzchnia pod krawędzią skrawającą. W płytce pozytywowej jest pochylona o kąt przyłożenia α."
    },
    {
      "nazwa": "Krawędź skrawająca",
      "opis": "linia, w której powierzchnia natarcia styka się z powierzchnią przyłożenia."
    },
    {
      "nazwa": "Naroże",
      "opis": "łuk o promieniu rε między dwiema krawędziami skrawającymi."
    },
    {
      "nazwa": "Otwór",
      "opis": "służy do mocowania płytki w oprawce. Jego rodzaj podaje czwarta litera oznaczenia."
    },
    {
      "nazwa": "Łamacz wióra",
      "opis": "ukształtowanie powierzchni natarcia, które ułatwia zwijanie i łamanie wióra w określonym zakresie posuwu i głębokości."
    }
  ],
  "noz-tokarski-wewnetrzny": [
    {
      "nazwa": "Trzonek",
      "opis": "okrągły pręt stalowy, węglikowy albo z tłumikiem drgań. Od jego średnicy D i wysięgu L zależy sztywność."
    },
    {
      "nazwa": "Płytka wymienna",
      "opis": "zwykle pozytywowa, z małym kątem naroża i małym promieniem naroża."
    },
    {
      "nazwa": "Kanał chłodziwa",
      "opis": "doprowadza chłodziwo przez trzonek do ostrza i pomaga wypłukać wiór z otworu."
    },
    {
      "nazwa": "Tuleja mocująca",
      "opis": "trzyma trzonek w głowicy. Wysięg L liczy się od tulei do ostrza."
    }
  ],
  przecinak: [
    {
      "nazwa": "Oprawka",
      "opis": "trzyma ostrze nożowe w głowicy."
    },
    {
      "nazwa": "Ostrze nożowe",
      "opis": "wąska, wysoka płyta z gniazdem na płytkę. W systemie Seco 150.10 jest ze stali szybkotnącej. Jej wysokość decyduje o sztywności przy dużym wysięgu."
    },
    {
      "nazwa": "Płytka",
      "opis": "szerokość w wyznacza szerokość rowka albo nacięcia przy przecinaniu."
    },
    {
      "nazwa": "Czop",
      "opis": "resztka materiału przy osi, która zostaje na odciętym detalu albo na pręcie."
    }
  ],
  "noz-do-gwintow": [
    {
      "nazwa": "Oprawka",
      "opis": "trzyma płytkę i podkładkę, do gwintu zewnętrznego albo wewnętrznego."
    },
    {
      "nazwa": "Płytka gwintowa",
      "opis": "ma zarys gwintu, np. 60° dla gwintu metrycznego. Płytka z pełnym zarysem toczy też wierzchołki zarysu, płytka V — tylko bruzdę."
    },
    {
      "nazwa": "Podkładka",
      "opis": "nachyla płytkę wzdłuż osi o kąt wzniosu gwintu φ."
    },
    {
      "nazwa": "Docisk płytki",
      "opis": "śruba albo docisk od góry."
    }
  ],
  "wiertlo-z-plytkami": [
    {
      "nazwa": "Płytka środkowa",
      "opis": "skrawa pasmo od osi otworu."
    },
    {
      "nazwa": "Płytka obwodowa",
      "opis": "skrawa zewnętrzne pasmo i wyznacza średnicę otworu."
    },
    {
      "nazwa": "Korpus z rowkami wiórowymi",
      "opis": "prowadzi wiór z obu płytek."
    },
    {
      "nazwa": "Kanał chłodziwa",
      "opis": "doprowadza ciecz do płytek przez korpus."
    }
  ],
  "wytaczadlo": [
    {
      "nazwa": "Korpus z chwytem",
      "opis": "łączy głowicę z wrzecionem. Sandvik Coromant zaleca mocowanie z przyleganiem czołowym do wrzeciona, bo jest sztywniejsze."
    },
    {
      "nazwa": "Ostrza głowicy zgrubnej",
      "opis": "dwie płytki na suportach po obu stronach osi."
    },
    {
      "nazwa": "Ostrze głowicy dokładnej",
      "opis": "jedna płytka na suwaku, który przesuwa nastawa średnicy."
    },
    {
      "nazwa": "Skala nastawy",
      "opis": "śrubą regulacyjną przesuwasz suwak z płytką. Ze skali odczytujesz zmianę nastawy. Sprawdź w instrukcji, czy skala podaje zmianę promienia, czy średnicy."
    }
  ],
};
