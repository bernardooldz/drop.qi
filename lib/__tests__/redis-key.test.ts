import { afterEach, describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

import { formatRedisKey, redisKey } from "@/lib/drops/store";

const sampleDate = { year: 2026, month: 12, day: 13 };

describe("redisKey / formatRedisKey", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("mantém o formato padrão sem prefixo", () => {
    expect(formatRedisKey(sampleDate)).toBe("daily_drop_2026-12-13");
    expect(formatRedisKey(sampleDate, "")).toBe("daily_drop_2026-12-13");
    expect(formatRedisKey(sampleDate, "   ")).toBe("daily_drop_2026-12-13");
  });

  it("adiciona prefixo normalizando espaços e dois-pontos finais", () => {
    expect(formatRedisKey(sampleDate, "dev")).toBe("dev:daily_drop_2026-12-13");
    expect(formatRedisKey(sampleDate, "dev:")).toBe("dev:daily_drop_2026-12-13");
    expect(formatRedisKey(sampleDate, " preview:: ")).toBe("preview:daily_drop_2026-12-13");
  });

  it("lê REDIS_KEY_PREFIX do ambiente em redisKey", () => {
    vi.stubEnv("REDIS_KEY_PREFIX", "dev");
    expect(redisKey(sampleDate)).toBe("dev:daily_drop_2026-12-13");

    vi.stubEnv("REDIS_KEY_PREFIX", "");
    expect(redisKey(sampleDate)).toBe("daily_drop_2026-12-13");
  });
});
