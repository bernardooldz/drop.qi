"use client";

import { useEffect } from "react";
import { recordVisit } from "@/lib/visits";

// Marca o drop exibido como visto: alimenta a sequência e o calendário.
export function VisitTracker({ dateKey }: { dateKey: string }) {
  useEffect(() => recordVisit(dateKey), [dateKey]);
  return null;
}
