import { describe, expect, it } from "vitest";
import { buildDailyDrop, CONTENT_MAX, dailyDropSchema, generatedDropSchema } from "@/lib/drops/schema";
import { SEASONAL_EVENTS } from "@/lib/events";

const valid = { title: "Polvos têm três corações", content: "Dois corações bombeiam sangue para as brânquias e um para o resto do corpo." };

describe("generatedDropSchema", () => {
  it("aceita uma resposta dentro dos limites", () => {
    expect(generatedDropSchema.parse(valid)).toEqual(valid);
  });

  it(`rejeita conteúdo acima de ${CONTENT_MAX} caracteres`, () => {
    expect(generatedDropSchema.safeParse({ ...valid, content: "a".repeat(CONTENT_MAX + 1) }).success).toBe(false);
  });

  it("rejeita campos faltando", () => {
    expect(generatedDropSchema.safeParse({ title: valid.title }).success).toBe(false);
  });
});

describe("buildDailyDrop", () => {
  it("monta o DailyDrop com nome e cor vindos do código, não da IA", () => {
    const drop = buildDailyDrop({ year: 2026, month: 11, day: 1 }, "nature", valid);
    expect(drop).toEqual({
      id: "01-11-2026",
      categoryId: "nature",
      categoryName: "Natureza & Biologia",
      themeColor: "#00e676",
      ...valid,
    });
    expect(dailyDropSchema.safeParse(drop).success).toBe(true);
  });

  it("dailyDropSchema rejeita cor fora do formato HEX", () => {
    const drop = buildDailyDrop({ year: 2026, month: 11, day: 1 }, "nature", valid);
    expect(dailyDropSchema.safeParse({ ...drop, themeColor: "red; background:url(x)" }).success).toBe(false);
  });

  it("monta o DailyDrop com eventId, nome e cor do evento sazonal", () => {
    const drop = buildDailyDrop({ year: 2026, month: 12, day: 24 }, "tech", valid, SEASONAL_EVENTS.christmas);
    expect(drop).toEqual({
      id: "24-12-2026",
      categoryId: "tech",
      categoryName: SEASONAL_EVENTS.christmas.name,
      themeColor: SEASONAL_EVENTS.christmas.color,
      eventId: "christmas",
      ...valid,
    });
    expect(dailyDropSchema.safeParse(drop).success).toBe(true);
  });
});
