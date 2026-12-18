import "server-only";
import { unstable_cache } from "next/cache";
import {
  addDays,
  daysInMonth,
  parseDateKey,
  parseMonthKey,
  toDateKey,
  toMonthKey,
  type DateParts,
  type MonthParts,
} from "@/lib/dates";
import { getDropStore } from "@/lib/drops/store";
import type { DailyDrop } from "@/types/drop";

// O cron invalida esta tag ao publicar; o revalidate de 24h é só uma rede de segurança.
export const DROPS_TAG = "drops";
const ONE_DAY = 86_400;
const THIRTY_DAYS = 30 * ONE_DAY;

// unstable_cache: o SDK do Upstash usa fetch com no-store, o que tornaria a página dinâmica
// e consultaria o Redis a cada acesso. Os argumentos (datas) entram na chave do cache.
const getDropsByDateKeys = unstable_cache(
  async (dateKeys: string[]) => getDropStore().getMany(dateKeys.map(parseDateKey)),
  ["drops-by-date"],
  { tags: [DROPS_TAG], revalidate: ONE_DAY },
);

export interface CurrentDrop {
  drop: DailyDrop;
  date: DateParts;
}

// Antes das 6h o drop de hoje ainda não existe: o "atual" é o de ontem.
export async function getCurrentDrop(today: DateParts): Promise<CurrentDrop | null> {
  const candidates = [today, addDays(today, -1)];
  const drops = await getDropsByDateKeys(candidates.map(toDateKey));
  const index = drops.findIndex(Boolean);
  return index === -1 ? null : { drop: drops[index]!, date: candidates[index] };
}

// Drops do mês de `upTo`, do dia 1 até ele, indexados pelo dia do mês.
export async function getMonthDrops(upTo: DateParts): Promise<Record<number, DailyDrop>> {
  const days = Array.from({ length: Math.min(upTo.day, daysInMonth(upTo)) }, (_, i) => i + 1);
  const drops = await getDropsByDateKeys(days.map((day) => toDateKey({ ...upTo, day })));

  const byDay: Record<number, DailyDrop> = {};
  drops.forEach((drop, i) => {
    if (drop) byDay[days[i]] = drop;
  });
  return byDay;
}

// Meses passados são imutáveis: cache por YYYY-MM sem DROPS_TAG para não ser invalidado pelo cron diário.
const getPastMonthDropsByKey = unstable_cache(
  async (monthKey: string): Promise<Record<number, DailyDrop>> => {
    const month = parseMonthKey(monthKey);
    if (!month) return {};

    const days = Array.from({ length: daysInMonth(month) }, (_, i) => i + 1);
    const drops = await getDropStore().getMany(days.map((day) => ({ ...month, day })));

    const byDay: Record<number, DailyDrop> = {};
    drops.forEach((drop, i) => {
      if (drop) byDay[days[i]] = drop;
    });
    return byDay;
  },
  ["past-month-drops"],
  { revalidate: THIRTY_DAYS },
);

export function getPastMonthDrops(month: MonthParts): Promise<Record<number, DailyDrop>> {
  return getPastMonthDropsByKey(toMonthKey(month));
}
