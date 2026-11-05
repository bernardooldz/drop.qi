import type { DropCategory } from "@/types/drop";

export const ALL_CATEGORIES = ["science", "history", "nature", "pop", "tech"] as const satisfies readonly DropCategory[];

// Sorteia a categoria do dia evitando repetir as dos últimos dias, para o calendário ficar variado.
export function pickCategory(recent: DropCategory[], random: () => number = Math.random): DropCategory {
  const candidates = ALL_CATEGORIES.filter((category) => !recent.includes(category));
  const pool = candidates.length > 0 ? candidates : ALL_CATEGORIES;
  return pool[Math.floor(random() * pool.length)];
}
