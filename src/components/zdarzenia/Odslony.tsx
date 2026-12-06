"use client";

import { useEffect } from "react";
import { useParams, usePathname } from "next/navigation";

/**
 * Vercel Web Analytics bez pakietu @vercel/analytics (konflikt opcjonalnych zależności w npm).
 * Skrypt z /_vercel/insights/script.js z wyłączonym auto-śledzeniem; odsłonę zgłaszamy sami
 * przy każdej zmianie ścieżki (nawigacja kliencka App Routera), z trasą w postaci /zadania/[slug].
 * Odpowiednik komponentu <Analytics /> z @vercel/analytics/next 2.0.1.
 */
type Va = (ev: "pageview", d: { route: string; path: string }) => void;
declare global {
  interface Window {
    va?: Va;
    vaq?: unknown[];
  }
}

const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** /zadania/pierwszy-ruch + {slug:"pierwszy-ruch"} → /zadania/[slug] */
export function trasa(path: string, params: Record<string, string | string[]> | null): string {
  if (!params) return path;
  let r = path;
  for (const [k, v] of Object.entries(params)) {
    if (Array.isArray(v)) continue;
    r = r.replace(new RegExp(`/${esc(v)}(?=[/?#]|$)`), `/[${k}]`);
  }
  for (const [k, v] of Object.entries(params)) {
    if (!Array.isArray(v)) continue;
    r = r.replace(new RegExp(`/${esc(v.join("/"))}(?=[/?#]|$)`), `/[...${k}]`);
  }
  return r;
}

let ostatnia: string | null = null;

export default function Odslony() {
  const path = usePathname();
  const params = useParams() as Record<string, string | string[]> | null;
  const route = trasa(path, params);

  useEffect(() => {
    if (document.querySelector("script[data-gcat-va]")) return;
    window.va = window.va || ((...a: unknown[]) => { (window.vaq = window.vaq || []).push(a); });
    const s = document.createElement("script");
    s.src = "/_vercel/insights/script.js";
    s.defer = true;
    s.dataset.gcatVa = "1";
    s.dataset.sdkn = "@vercel/analytics/next";
    s.dataset.disableAutoTrack = "1";
    document.head.appendChild(s);
  }, []);

  useEffect(() => {
    if (ostatnia === path) return; // StrictMode w dev wywołuje efekt dwa razy
    ostatnia = path;
    window.va?.("pageview", { route, path });
  }, [route, path]);

  return null;
}
