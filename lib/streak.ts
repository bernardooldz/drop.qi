import { addDays, parseDateKey, toDateKey } from "@/lib/dates";

// Dias seguidos com visita, contando para trás a partir de hoje.
// Se ainda não visitou hoje, a sequência segue viva a partir de ontem (só quebra quando o dia passa).
export function computeStreak(visitedKeys: Iterable<string>, todayKey: string): number {
  const visited = new Set(visitedKeys);
  let cursor = parseDateKey(todayKey);
  if (!visited.has(todayKey)) cursor = addDays(cursor, -1);

  let streak = 0;
  while (visited.has(toDateKey(cursor))) {
    streak++;
    cursor = addDays(cursor, -1);
  }
  return streak;
}
