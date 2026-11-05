import { describe, expect, it } from "vitest";
import { computeStreak } from "@/lib/streak";

describe("computeStreak", () => {
  it("conta dias seguidos até hoje", () => {
    expect(computeStreak(["2026-11-01", "2026-10-31", "2026-10-30"], "2026-11-01")).toBe(3);
  });

  it("continua viva se ainda não visitou hoje, mas visitou ontem", () => {
    expect(computeStreak(["2026-10-31", "2026-10-30"], "2026-11-01")).toBe(2);
  });

  it("zera quando o último dia visitado foi antes de ontem", () => {
    expect(computeStreak(["2026-10-30"], "2026-11-01")).toBe(0);
  });

  it("para no primeiro buraco", () => {
    expect(computeStreak(["2026-11-01", "2026-10-31", "2026-10-29"], "2026-11-01")).toBe(2);
  });

  it("atravessa a virada do mês", () => {
    expect(computeStreak(["2026-11-01", "2026-10-31"], "2026-11-01")).toBe(2);
  });
});
