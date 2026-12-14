// Datas do app sempre no fuso de Brasília: servidor (UTC na Vercel) e navegador precisam concordar sobre "hoje".
export const TIME_ZONE = "America/Sao_Paulo";

export interface DateParts {
  year: number;
  month: number; // 1–12
  day: number;
}

const dateKeyFormatter = new Intl.DateTimeFormat("en-CA", {
  timeZone: TIME_ZONE,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

export function todayParts(now: Date = new Date()): DateParts {
  return parseDateKey(dateKeyFormatter.format(now));
}

export function isTodayDateKey(dateKey: string, now: Date = new Date()): boolean {
  return dateKey === toDateKey(todayParts(now));
}

// Chave usada no Redis e no registro de visitas: YYYY-MM-DD.
export function toDateKey({ year, month, day }: DateParts): string {
  return `${year}-${pad(month)}-${pad(day)}`;
}

export function parseDateKey(key: string): DateParts {
  const [year, month, day] = key.split("-").map(Number);
  return { year, month, day };
}

// Formato do campo `id` do DailyDrop: DD-MM-YYYY.
export function toDropId({ year, month, day }: DateParts): string {
  return `${pad(day)}-${pad(month)}-${year}`;
}

export function dropIdToDateKey(id: string): string {
  const [day, month, year] = id.split("-");
  return `${year}-${month}-${day}`;
}

export function addDays(parts: DateParts, amount: number): DateParts {
  // Aritmética em UTC puro: sem horário de verão nem fuso interferindo na contagem de dias.
  const date = new Date(Date.UTC(parts.year, parts.month - 1, parts.day + amount));
  return { year: date.getUTCFullYear(), month: date.getUTCMonth() + 1, day: date.getUTCDate() };
}

export function daysInMonth({ year, month }: DateParts): number {
  return new Date(Date.UTC(year, month, 0)).getUTCDate();
}

// 0 = domingo.
export function firstWeekdayOfMonth({ year, month }: DateParts): number {
  return new Date(Date.UTC(year, month - 1, 1)).getUTCDay();
}

export function formatMonthLabel({ year, month }: DateParts): string {
  const label = new Date(Date.UTC(year, month - 1, 1)).toLocaleDateString("pt-BR", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
  // "novembro de 2026" → "Novembro de 2026" (a classe `capitalize` também maiusculizaria o "de").
  return label.charAt(0).toUpperCase() + label.slice(1);
}

// "dom · 01/11/2026"
export function formatDropDate(id: string): string {
  const { year, month, day } = parseDateKey(dropIdToDateKey(id));
  const weekday = new Date(Date.UTC(year, month - 1, day))
    .toLocaleDateString("pt-BR", { weekday: "short", timeZone: "UTC" })
    .replace(".", "");
  return `${weekday} · ${id.replaceAll("-", "/")}`;
}

function pad(value: number): string {
  return String(value).padStart(2, "0");
}
