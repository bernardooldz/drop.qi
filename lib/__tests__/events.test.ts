import { describe, expect, it, vi } from "vitest";
import { CATEGORY_THEMES } from "@/lib/categories";
import { getActiveEvent, resolveDropTheme, SEASONAL_EVENTS } from "@/lib/events";

vi.mock("server-only", () => ({}));

import { buildPrompt } from "@/lib/drops/generator";

describe("getActiveEvent", () => {
  it("ativa o Especial de Natal nos 2 dias entre 24/12 e 25/12", () => {
    expect(getActiveEvent({ year: 2026, month: 12, day: 23 })).toBeNull();
    expect(getActiveEvent({ year: 2026, month: 12, day: 24 })?.id).toBe("christmas");
    expect(getActiveEvent({ year: 2026, month: 12, day: 25 })?.id).toBe("christmas");
    expect(getActiveEvent({ year: 2026, month: 12, day: 26 })).toBeNull();
  });

  it("ativa o Especial de Ano Novo atravessando a virada (31/12 e 01/01)", () => {
    expect(getActiveEvent({ year: 2026, month: 12, day: 30 })).toBeNull();
    expect(getActiveEvent({ year: 2026, month: 12, day: 31 })?.id).toBe("new-year");
    expect(getActiveEvent({ year: 2027, month: 1, day: 1 })?.id).toBe("new-year");
    expect(getActiveEvent({ year: 2027, month: 1, day: 2 })).toBeNull();
  });
});

describe("resolveDropTheme", () => {
  it("usa o tema do evento quando eventId é válido", () => {
    const theme = resolveDropTheme({ categoryId: "tech", eventId: "christmas" });
    expect(theme.name).toBe(SEASONAL_EVENTS.christmas.name);
    expect(theme.color).toBe(SEASONAL_EVENTS.christmas.color);
    expect(theme.mascots).toEqual(SEASONAL_EVENTS.christmas.mascots);
    expect(theme.mascots[0].poses?.idle).toBe("/mascots/eventos/natal/papai-noel/papai-noel-01-neutro.png");
  });

  it("mantém retrocompatibilidade com drops sem eventId", () => {
    const theme = resolveDropTheme({ categoryId: "science" });
    expect(theme).toBe(CATEGORY_THEMES.science);
  });

  it("faz fallback para a categoria quando eventId é desconhecido", () => {
    const theme = resolveDropTheme({ categoryId: "pop", eventId: "evento-antigo" });
    expect(theme).toBe(CATEGORY_THEMES.pop);
  });
});

describe("buildPrompt com evento sazonal", () => {
  it("gera prompt puramente sobre o evento, ignorando a categoria e mantendo títulos recentes", () => {
    const prompt = buildPrompt(
      {
        category: "tech",
        event: SEASONAL_EVENTS.christmas,
        recentTitles: ["Título recente 1", "Título recente 2"],
      },
      "um bastidor curioso",
    );

    expect(prompt).toContain("Especial de Natal");
    expect(prompt).toContain("Natal");
    expect(prompt).not.toContain(CATEGORY_THEMES.tech.name);
    expect(prompt).toContain("- Título recente 1");
    expect(prompt).toContain("- Título recente 2");
  });

  it("gera prompt normal por categoria quando não há evento ativo", () => {
    const prompt = buildPrompt(
      { category: "science", recentTitles: [] },
      "um bastidor curioso",
    );

    expect(prompt).toContain(CATEGORY_THEMES.science.name);
    expect(prompt).not.toContain("Especial de Natal");
  });
});
