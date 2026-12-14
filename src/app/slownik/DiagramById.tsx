"use client";
import { diagrams } from "@/components/diagrams";

/** Rysunek z rejestru `diagrams` po id — ładowany leniwie przez `lazy.tsx`. */
export default function DiagramById({ id }: { id: string }) {
  const D = diagrams[id];
  return D ? <>{D()}</> : null;
}
