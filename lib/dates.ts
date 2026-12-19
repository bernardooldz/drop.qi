// Datas do app sempre no fuso de Brasília: servidor (UTC na Vercel) e navegador precisam concordar sobre "hoje".
export const TIME_ZONE = "America/Sao_Paulo";

export interface MonthParts {
  year: number;
  month: number; // 1–12
}

export interface DateParts extends MonthParts {
  day: number;
}

// Mês em que o Drop.QI entrou no ar (limite inferior do histórico no calendário).
export const FIRST_CALENDAR_MONTH: MonthParts = { year: 2026, month: 11 };

const MONTH_KEY_RE = /^(\d{4})-(0[1-9]|1[0-2])$/;
const DATE_KEY_RE = /^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/;

const dateKeyFormatter = new Intl.DateTimeFormat("en-CA", {
  timeZone: TIME_ZONE,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

export function todayParts(now?: Date): DateParts {
  // Permite simular outra data em desenvolvimento local (ex.: DROPQI_DEV_DATE=2026-12-24).
  if (!now && process.env.NODE_ENV !== "production") {
    const override = process.env.DROPQI_DEV_DATE?.trim();
    if (override && DATE_KEY_RE.test(override)) return parseDateKey(override);
  }
  return parseDateKey(dateKeyFormatter.format(now ?? new Date()));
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

export function toMonthKey({ year, month }: MonthParts): string {
  return `${year}-${pad(month)}`;
}

export function parseMonthKey(key: string): MonthParts | null {
  const match = MONTH_KEY_RE.exec(key);
  if (!match) return null;
  return { year: Number(match[1]), month: Number(match[2]) };
}

export function addMonths(parts: MonthParts, amount: number): MonthParts {
  const date = new Date(Date.UTC(parts.year, parts.month - 1 + amount, 1));
  return { year: date.getUTCFullYear(), month: date.getUTCMonth() + 1 };
}

export function compareMonths(a: MonthParts, b: MonthParts): number {
  return a.year - b.year || a.month - b.month;
}

export function daysInMonth({ year, month }: MonthParts): number {
  return new Date(Date.UTC(year, month, 0)).getUTCDate();
}

// 0 = domingo.
export function firstWeekdayOfMonth({ year, month }: MonthParts): number {
  return new Date(Date.UTC(year, month - 1, 1)).getUTCDay();
}

export function formatMonthLabel({ year, month }: MonthParts): string {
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
