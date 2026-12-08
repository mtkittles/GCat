/**
  Nagłówki bezpieczeństwa dla wszystkich odpowiedzi (next.config.ts → headers()).

  CSP bez nonce: strony są statyczne (SSG), a nonce wymaga renderowania na każde żądanie
  (node_modules/next/dist/docs/01-app/02-guides/content-security-policy.md, „Without Nonces”).
  Dlatego skrypty inline Next.js i skrypt preferencji w layout.tsx przechodzą przez 'unsafe-inline';
  reszta polityki zamyka źródła do własnej domeny i kilku znanych usług:
  - Supabase (konto, synchronizacja, dziennik zadań, panel redakcji) — https/wss *.supabase.co,
  - GitHub (Keystatic w przeglądarce: api.github.com, awatary) — panel treści,
  - Vercel Web Analytics — skrypt i zgłoszenia z tej samej domeny (/_vercel/insights),
  - Google Analytics 4 (tylko po zgodzie, src/lib/zgoda.ts) — googletagmanager.com, *.google-analytics.com,
    *.google.com (https://developers.google.com/tag-platform/security/guides/csp, „Google Analytics” bez funkcji reklamowych),
  - pasek komentarzy Vercel (vercel.live) — tylko w podglądach (VERCEL_ENV=preview).
  Nowa usługa zewnętrzna = wpis tutaj + test w tests/security-headers.test.ts.
*/

export type Srodowisko = { dev?: boolean; preview?: boolean; https?: boolean; keystatic?: boolean };

type Zrodla = Record<string, string[]>;

export function cspZrodla({ dev = false, preview = false, https = false, keystatic = false }: Srodowisko = {}): Zrodla {
  const z: Zrodla = {
    "default-src": ["'self'"],
    "script-src": ["'self'", "'unsafe-inline'", "https://www.googletagmanager.com"],
    "style-src": ["'self'", "'unsafe-inline'"],
    "img-src": ["'self'", "data:", "blob:", "https://avatars.githubusercontent.com", "https://*.google-analytics.com", "https://*.analytics.google.com", "https://www.googletagmanager.com"],
    "font-src": ["'self'", "data:"],
    "connect-src": ["'self'", "https://*.supabase.co", "wss://*.supabase.co", "https://api.github.com", "https://*.google-analytics.com", "https://*.google.com", "https://www.googletagmanager.com"],
    "media-src": ["'self'", "data:", "blob:"],
    "worker-src": ["'self'", "blob:"],
    "frame-src": ["'self'"],
    "frame-ancestors": ["'self'"],          // podgląd strony w edytorze to iframe z tej samej domeny
    "object-src": ["'none'"],
    "base-uri": ["'self'"],
    "form-action": ["'self'", "https://github.com"],   // logowanie panelu treści przez GitHub
  };
  if (dev) {
    z["script-src"].push("'unsafe-eval'");             // React Refresh w `next dev`
    z["connect-src"].push("ws:", "wss:");              // HMR
  }
  if (keystatic) {
    // panel Keystatic (/keystatic) wczytuje czcionkę Inter z Google Fonts — tylko na tych adresach
    z["style-src"].push("https://fonts.googleapis.com");
    z["font-src"].push("https://fonts.gstatic.com");
  }
  if (preview) {
    // https://vercel.com/docs/vercel-toolbar/managing-toolbar („Using a Content Security Policy”)
    z["script-src"].push("https://vercel.live");
    z["style-src"].push("https://vercel.live");
    z["img-src"].push("https://vercel.live", "https://vercel.com");
    z["font-src"].push("https://vercel.live", "https://assets.vercel.com");
    z["connect-src"].push("https://vercel.live", "wss://ws-us3.pusher.com");
    z["frame-src"].push("https://vercel.live");
  }
  if (https) z["upgrade-insecure-requests"] = [];
  return z;
}

export function csp(env: Srodowisko = {}): string {
  return Object.entries(cspZrodla(env)).map(([k, v]) => [k, ...v].join(" ")).join("; ");
}

export function naglowkiBezpieczenstwa(env: Srodowisko = {}): { key: string; value: string }[] {
  return [
    { key: "Content-Security-Policy", value: csp(env) },
    { key: "X-Content-Type-Options", value: "nosniff" },
    { key: "X-Frame-Options", value: "SAMEORIGIN" },
    { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
    // pełny ekran (symulator na telefonie) i schowek zostają domyślne — dla własnej domeny
    { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()" },
    // logowanie Google (Supabase) i GitHub idą przekierowaniem, nie oknem — same-origin-allow-popups na zapas
    { key: "Cross-Origin-Opener-Policy", value: "same-origin-allow-popups" },
  ];
}

/** Środowisko z zmiennych procesu w czasie budowania (next.config.ts). */
export function srodowiskoZProcesu(e: NodeJS.ProcessEnv = process.env): Srodowisko {
  return {
    dev: e.NODE_ENV === "development",
    preview: e.VERCEL_ENV === "preview",
    https: !!e.VERCEL,                       // lokalny `next start` na http://localhost — bez upgrade
  };
}
