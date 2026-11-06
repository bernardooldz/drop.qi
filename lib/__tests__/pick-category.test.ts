import { describe, expect, it } from "vitest";
import { ALL_CATEGORIES, pickCategory } from "@/lib/drops/pick-category";

describe("pickCategory", () => {
  it("nunca repete as categorias recentes", () => {
    for (let i = 0; i < 50; i++) {
      expect(["science", "history"]).not.toContain(pickCategory(["science", "history"]));
    }
  });

  it("usa o sorteio injetado", () => {
    expect(pickCategory([], () => 0)).toBe(ALL_CATEGORIES[0]);
    expect(pickCategory([], () => 0.99)).toBe(ALL_CATEGORIES[ALL_CATEGORIES.length - 1]);
  });

  it("cai para todas se todas forem recentes", () => {
    expect(ALL_CATEGORIES).toContain(pickCategory([...ALL_CATEGORIES]));
  });
});
