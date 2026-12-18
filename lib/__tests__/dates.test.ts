import { describe, expect, it } from "vitest";
import {
  addDays,
  addMonths,
  compareMonths,
  dropIdToDateKey,
  formatDropDate,
  isTodayDateKey,
  parseMonthKey,
  todayParts,
  toDateKey,
  toDropId,
  toMonthKey,
} from "@/lib/dates";

describe("todayParts", () => {
  it("usa o fuso de Brasília, não o UTC do servidor", () => {
    // 02:30 UTC de 2 nov = 23:30 de 1 nov em Brasília.
    expect(todayParts(new Date("2026-11-02T02:30:00Z"))).toEqual({ year: 2026, month: 11, day: 1 });
    expect(todayParts(new Date("2026-11-02T03:30:00Z"))).toEqual({ year: 2026, month: 11, day: 2 });
  });
});

describe("isTodayDateKey", () => {
  it("retorna true até 23:59 BRT mesmo após a virada em UTC", () => {
    // 02:59 UTC de 2 nov = 23:59 de 1 nov em Brasília.
    expect(isTodayDateKey("2026-11-01", new Date("2026-11-02T02:59:59Z"))).toBe(true);
  });

  it("retorna false entre 00:00 e 06:00 BRT para o drop do dia anterior", () => {
    // 03:00 UTC = 00:00 BRT; 08:59 UTC = 05:59 BRT.
    expect(isTodayDateKey("2026-11-01", new Date("2026-11-02T03:00:00Z"))).toBe(false);
    expect(isTodayDateKey("2026-11-01", new Date("2026-11-02T08:59:59Z"))).toBe(false);
  });

  it("retorna true após o drop do novo dia ser publicado", () => {
    // 09:00 UTC de 2 nov = 06:00 BRT de 2 nov.
    expect(isTodayDateKey("2026-11-02", new Date("2026-11-02T09:00:00Z"))).toBe(true);
  });
});

describe("addDays", () => {
  it("vira mês e ano", () => {
    expect(addDays({ year: 2026, month: 12, day: 31 }, 1)).toEqual({ year: 2027, month: 1, day: 1 });
    expect(addDays({ year: 2026, month: 3, day: 1 }, -1)).toEqual({ year: 2026, month: 2, day: 28 });
  });
});

describe("formatos de data", () => {
  const date = { year: 2026, month: 11, day: 1 };

  it("gera a chave do Redis e o id do drop", () => {
    expect(toDateKey(date)).toBe("2026-11-01");
    expect(toDropId(date)).toBe("01-11-2026");
    expect(dropIdToDateKey("01-11-2026")).toBe("2026-11-01");
  });

  it("formata com dia da semana", () => {
    expect(formatDropDate("01-11-2026")).toBe("dom · 01/11/2026");
  });
});

describe("helpers de mês", () => {
  it("formata e faz parse de chaves YYYY-MM válidas", () => {
    expect(toMonthKey({ year: 2026, month: 1 })).toBe("2026-01");
    expect(toMonthKey({ year: 2026, month: 11 })).toBe("2026-11");
    expect(parseMonthKey("2026-11")).toEqual({ year: 2026, month: 11 });
    expect(parseMonthKey("2026-00")).toBeNull();
    expect(parseMonthKey("2026-13")).toBeNull();
    expect(parseMonthKey("2026-1")).toBeNull();
    expect(parseMonthKey("invalido")).toBeNull();
  });

  it("soma e subtrai meses virando o ano", () => {
    expect(addMonths({ year: 2026, month: 12 }, 1)).toEqual({ year: 2027, month: 1 });
    expect(addMonths({ year: 2027, month: 1 }, -1)).toEqual({ year: 2026, month: 12 });
  });

  it("compara meses em ordem cronológica", () => {
    expect(compareMonths({ year: 2026, month: 11 }, { year: 2026, month: 12 })).toBeLessThan(0);
    expect(compareMonths({ year: 2026, month: 12 }, { year: 2026, month: 12 })).toBe(0);
    expect(compareMonths({ year: 2027, month: 1 }, { year: 2026, month: 12 })).toBeGreaterThan(0);
  });
});
