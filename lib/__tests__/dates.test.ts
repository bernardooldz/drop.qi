import { describe, expect, it } from "vitest";
import { addDays, dropIdToDateKey, formatDropDate, isTodayDateKey, todayParts, toDateKey, toDropId } from "@/lib/dates";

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

  it("retorna false entre 00:00 e 08:00 BRT para o drop do dia anterior", () => {
    // 03:00 UTC = 00:00 BRT; 10:59 UTC = 07:59 BRT.
    expect(isTodayDateKey("2026-11-01", new Date("2026-11-02T03:00:00Z"))).toBe(false);
    expect(isTodayDateKey("2026-11-01", new Date("2026-11-02T10:59:59Z"))).toBe(false);
  });

  it("retorna true após o drop do novo dia ser publicado", () => {
    // 11:00 UTC de 2 nov = 08:00 BRT de 2 nov.
    expect(isTodayDateKey("2026-11-02", new Date("2026-11-02T11:00:00Z"))).toBe(true);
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
