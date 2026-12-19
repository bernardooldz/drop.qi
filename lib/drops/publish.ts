import "server-only";
import { addDays, todayParts } from "@/lib/dates";
import { generateDrop } from "@/lib/drops/generator";
import { pickCategory } from "@/lib/drops/pick-category";
import { buildDailyDrop } from "@/lib/drops/schema";
import { getDropStore } from "@/lib/drops/store";
import { getActiveEvent } from "@/lib/events";
import type { DailyDrop } from "@/types/drop";

const LOOKBACK_DAYS = 30;
// Quantos dias seguidos uma categoria fica de fora depois de sair.
const CATEGORY_COOLDOWN = 2;

export type PublishResult = { status: "created" | "exists"; drop: DailyDrop };

// Idempotente: se o cron rodar duas vezes no mesmo dia, o segundo só devolve o drop existente.
export async function publishTodayDrop(now: Date = new Date()): Promise<PublishResult> {
  const today = todayParts(now);
  const store = getDropStore();

  const window = Array.from({ length: LOOKBACK_DAYS + 1 }, (_, i) => addDays(today, -i));
  const [existing, ...past] = await store.getMany(window);
  if (existing) return { status: "exists", drop: existing };

  const recent = past.filter((drop): drop is DailyDrop => drop !== null);
  const category = pickCategory(recent.slice(0, CATEGORY_COOLDOWN).map((drop) => drop.categoryId));
  const event = getActiveEvent(today);
  const generated = await generateDrop({ category, event, recentTitles: recent.map((drop) => drop.title) });
  const drop = buildDailyDrop(today, category, generated, event);

  // Duas execuções concorrentes: só a primeira grava; a outra devolve o que ficou salvo.
  if (await store.saveIfAbsent(today, drop)) return { status: "created", drop };
  const [saved] = await store.getMany([today]);
  return { status: "exists", drop: saved ?? drop };
}
