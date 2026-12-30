/*
  Normy wycofane, na które powołują się artykuły (audyt, paczka 6c, 2026-12-27). Decyzja Łukasza: przy numerze stoi
  dopisek „wycofana, zastąpiona przez…”, bez osobnej strony ze spisem. Pilnuje tests/normy-statusy.test.ts.
  Status sprawdzony na stronach wydawców norm; nowy wpis tylko z adresem w polu `dowod`.
  Obowiązują nadal (sprawdzone tego samego dnia): ISO 3685:1993, DIN EN 1550:2008, VDI 3323:1996, DIN 69893-5:2024, ISO 286-1:2010.
  Bez potwierdzenia: PN-83/M-01250 (nie ma jej w wynikach wyszukiwarki, sprawdza się na stronie PKN).
*/
export interface NormaWycofana { nr: string; zastapiona: string; dowod: string }

export const NORMY_WYCOFANE: NormaWycofana[] = [
  { nr: "ISO 4287", zastapiona: "ISO 21920-2:2021", dowod: "https://www.digitalsurf.com/blog/what-are-the-differences-between-iso-4287-and-iso-21920/" },
  { nr: "ISO 4288", zastapiona: "ISO 21920-3:2021", dowod: "https://www.digitalsurf.com/blog/what-are-the-differences-between-iso-4287-and-iso-21920/" },
  { nr: "ISO 13565-2", zastapiona: "ISO 21920-2:2021", dowod: "https://www.digitalsurf.com/blog/what-are-the-differences-between-iso-4287-and-iso-21920/" },
  { nr: "ISO 1302", zastapiona: "ISO 21920-1:2021", dowod: "https://www.digitalsurf.com/blog/what-are-the-differences-between-iso-4287-and-iso-21920/" },
  { nr: "PN-EN 20286-1", zastapiona: "PN-EN ISO 286-1:2011", dowod: "https://www.iso.org/standard/45975.html" },
  { nr: "ISO/TR 11255", zastapiona: "ISO 513:2004, dziś ISO 513:2012", dowod: "https://www.iso.org/standard/19233.html" },
  { nr: "ISO 8062:1994", zastapiona: "ISO 8062-3:2023 i ISO 8062-4:2023", dowod: "https://www.iso.org/standard/15083.html" },
  { nr: "ISO 1938-1:2015", zastapiona: "ISO 1938-1:2026", dowod: "https://www.iso.org/standard/87858.html" },
  { nr: "ISO 965-1:1998", zastapiona: "ISO 965-1:2013, dziś ISO 965-1:2026", dowod: "https://www.din.de/de/mitwirken/normenausschuesse/natg/veroeffentlichungen/wdc-beuth:din21:402056858/toc-3695372/download" },
  { nr: "ISO 965-2:1998", zastapiona: "ISO 965-2:2024", dowod: "https://www.iso.org/standard/87890.html" },
  { nr: "DIN 69871", zastapiona: "DIN ISO 7388-1:2014", dowod: "https://www.dinmedia.de/en/standard/din-69871-1/2620243" },
  { nr: "DIN 69893-1", zastapiona: "ISO 12164-1:2023", dowod: "https://www.dinmedia.de/de/norm/din-69893-1/139746118" },
  { nr: "DIN 69880", zastapiona: "DIN ISO 10889-1:2023", dowod: "https://www.dinmedia.de/de/norm/din-iso-10889-1/368578164" },
  { nr: "BN-67/1063-01", zastapiona: "normy branżowe miały ustąpić Polskim Normom do końca 1997 r.", dowod: "https://eli.gov.pl/api/acts/DU/1995/471/text/T/D19950471L.pdf" },
];
/** Słowa, z których czytelnik pozna, że norma jest nieaktualna. */
export const DOPISEK = /wycofan|zastąpi|dawn(iej|a|ej)|starsz|dziś|nowe wydanie/i;
