import { defineConfig } from "vitest/config";
import path from "node:path";

export default defineConfig({
  resolve: { alias: { "@": path.resolve(__dirname, "src") } },
  // testy porównują tekst ze zwykłymi spacjami; łamanie wierszy (`jsxImportSource` w tsconfig) sprawdza tests/lamanie.test.ts
  esbuild: { jsx: "automatic", jsxImportSource: "react" },
  test: { include: ["tests/**/*.test.ts"], environment: "node", setupFiles: ["tests/setup-lazy.ts"] },
});
