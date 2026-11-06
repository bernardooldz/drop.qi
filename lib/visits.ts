"use client";

import { createLocalList } from "@/lib/local-store";

// Datas (YYYY-MM-DD) dos drops que a pessoa viu: base da sequência e dos "dias perdidos".
const MAX_VISITS = 400;
const visitList = createLocalList("dropqi:visits", (value): value is string => typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value));

export function useVisits() {
  return visitList.useItems();
}

export function recordVisit(dateKey: string) {
  const current = visitList.read();
  if (current.includes(dateKey)) return;
  visitList.write([dateKey, ...current].slice(0, MAX_VISITS));
}
