/**
  Adres produkcyjny strony — do sitemap, robots, adresów kanonicznych i metadanych OpenGraph.
  Na Vercel (produkcja i podglądy) zawsze gcat.pl: kanoniczny adres ma wskazywać domenę główną,
  a VERCEL_PROJECT_PRODUCTION_URL po podpięciu domeny nadal dawał gcat-alpha.vercel.app.
*/
export const SITE_DOMENA = "https://gcat.pl";
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim()
  || (process.env.VERCEL ? SITE_DOMENA : "http://localhost:3000")
).replace(/\/+$/, "");   // bez końcowego ukośnika — inaczej sitemap daje „gcat.pl//nauka”
