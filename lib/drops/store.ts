import "server-only";
import { Redis } from "@upstash/redis";
import { addDays, toDateKey, todayParts, type DateParts } from "@/lib/dates";
import { dailyDropSchema, buildDailyDrop } from "@/lib/drops/schema";
import { EVENT_FIXTURE_FACTS, FIXTURE_FACTS, fixtureCategoryFor, fixturesAllowed } from "@/lib/drops/fixtures";
import { getActiveEvent } from "@/lib/events";
import type { DailyDrop } from "@/types/drop";

export interface DropStore {
  getMany(dates: DateParts[]): Promise<(DailyDrop | null)[]>;
  // false quando já existia drop nessa data (o cron nunca sobrescreve).
  saveIfAbsent(date: DateParts, drop: DailyDrop): Promise<boolean>;
}

export const formatRedisKey = (date: DateParts, rawPrefix = "") => {
  const prefix = rawPrefix.trim().replace(/:+$/, "");
  return `${prefix ? `${prefix}:` : ""}daily_drop_${toDateKey(date)}`;
};

export const redisKey = (date: DateParts) => formatRedisKey(date, process.env.REDIS_KEY_PREFIX);

class UpstashDropStore implements DropStore {
  constructor(private readonly redis: Redis) {}

  async getMany(dates: DateParts[]) {
    if (dates.length === 0) return [];
    const values = await this.redis.mget<unknown[]>(...dates.map(redisKey));
    return values.map((value) => {
      const parsed = dailyDropSchema.safeParse(value);
      return parsed.success ? parsed.data : null;
    });
  }

  async saveIfAbsent(date: DateParts, drop: DailyDrop) {
    const result = await this.redis.set(redisKey(date), drop, { nx: true });
    return result === "OK";
  }
}

// Sem chaves (dev ou DROPQI_USE_FIXTURES): memória do processo, semeada com fatos de exemplo até hoje.
class MemoryDropStore implements DropStore {
  private readonly drops = new Map<string, DailyDrop>();

  constructor() {
    const today = todayParts();
    for (let offset = 0; offset <= 40; offset++) {
      // Alguns buracos no histórico para exercitar o estado "sem drop" no calendário (nunca no dia atual).
      if (offset > 0 && offset % 9 === 0) continue;
      const date = addDays(today, -offset);
      const category = fixtureCategoryFor(date.day);
      const event = getActiveEvent(date);
      const facts = event ? EVENT_FIXTURE_FACTS[event.id] : FIXTURE_FACTS[category];
      this.drops.set(redisKey(date), buildDailyDrop(date, category, facts[date.day % facts.length], event));
    }
  }

  async getMany(dates: DateParts[]) {
    return dates.map((date) => this.drops.get(redisKey(date)) ?? null);
  }

  async saveIfAbsent(date: DateParts, drop: DailyDrop) {
    const key = redisKey(date);
    if (this.drops.has(key)) return false;
    this.drops.set(key, drop);
    return true;
  }
}

// Sobrevive ao hot reload do dev server, que reavalia os módulos.
const globalForStore = globalThis as unknown as { memoryDropStore?: MemoryDropStore };

export function getDropStore(): DropStore {
  const forceFixtures = process.env.NODE_ENV !== "production" && process.env.DROPQI_USE_FIXTURES === "1";
  if (!forceFixtures && process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN) {
    return new UpstashDropStore(Redis.fromEnv());
  }
  if (!fixturesAllowed()) {
    throw new Error("UPSTASH_REDIS_REST_URL/UPSTASH_REDIS_REST_TOKEN ausentes em produção.");
  }
  globalForStore.memoryDropStore ??= new MemoryDropStore();
  return globalForStore.memoryDropStore;
}
