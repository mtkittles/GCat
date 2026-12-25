/* Pierwszy import w tresci.ts. Generator wczytuje rysunki (ich nazwy sprawdza w treści), a rysunki czytają opisy.json, który dopiero powstanie.
   W świeżym klonie (CI, Vercel) pliku nie ma, więc zaczynamy od pustego. */
import { existsSync, mkdirSync, writeFileSync } from "node:fs";

const PLIK = "content/.generated/opisy.json";
if (!existsSync(PLIK)) { mkdirSync("content/.generated", { recursive: true }); writeFileSync(PLIK, "{}\n"); }
