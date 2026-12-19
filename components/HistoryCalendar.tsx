import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { CalendarGrid } from "@/components/CalendarGrid";
import { CalendarNoticeToast } from "@/components/CalendarNoticeToast";
import { CATEGORY_THEMES } from "@/lib/categories";
import { getSeasonalEvent, type SeasonalEvent } from "@/lib/events";
import {
  addMonths,
  compareMonths,
  daysInMonth,
  FIRST_CALENDAR_MONTH,
  firstWeekdayOfMonth,
  formatMonthLabel,
  toDateKey,
  toMonthKey,
  type DateParts,
  type MonthParts,
} from "@/lib/dates";
import type { DailyDrop } from "@/types/drop";

interface HistoryCalendarProps {
  // Data do drop atual: define o limite máximo de navegação e o dia destacado no mês atual.
  current: DateParts;
  // Mês exibido no calendário (padrão: mês de `current`).
  month?: MonthParts;
  monthDrops: Record<number, DailyDrop>;
}

export function HistoryCalendar({ current, month, monthDrops }: HistoryCalendarProps) {
  const activeMonth: MonthParts = month ?? { year: current.year, month: current.month };
  const isCurrentMonth = compareMonths(activeMonth, current) === 0;
  const totalDays = daysInMonth(activeMonth);

  const prevMonth = addMonths(activeMonth, -1);
  const nextMonth = addMonths(activeMonth, 1);
  const canGoPrev = compareMonths(activeMonth, FIRST_CALENDAR_MONTH) > 0;
  const canGoNext = compareMonths(activeMonth, current) < 0;
  const prevHref = `/calendario/${toMonthKey(prevMonth)}`;
  const nextHref = compareMonths(nextMonth, current) === 0 ? "/calendario" : `/calendario/${toMonthKey(nextMonth)}`;
  const monthEvents = Array.from(
    new Map(
      Object.values(monthDrops)
        .map((drop) => getSeasonalEvent(drop.eventId))
        .filter((event): event is SeasonalEvent => event !== null)
        .map((event) => [event.id, event]),
    ).values(),
  );

  return (
    <section
      aria-labelledby="history-title"
      className="relative w-full border-4 border-ink bg-white p-4 pt-8 shadow-brutal sm:p-6 sm:pt-10"
    >
      <span className="absolute -top-4 left-4 -rotate-2 border-[3px] border-ink bg-category-pop px-3 py-1 font-display text-xs font-bold uppercase tracking-wider shadow-brutal-sm">
        Seu histórico
      </span>

      {/* Mascote do site espiando por cima da borda do calendário (reage a avisos de passado/futuro). */}
      <CalendarNoticeToast />

      <div className="flex items-center justify-between gap-2">
        <h2 id="history-title" className="font-display text-xl font-bold sm:text-3xl">
          {formatMonthLabel(activeMonth)}
        </h2>

        <nav aria-label="Navegar entre meses" className="flex shrink-0 items-center gap-1.5">
          {canGoPrev ? (
            <Link
              href={prevHref}
              prefetch={false}
              aria-label={`Mês anterior: ${formatMonthLabel(prevMonth)}`}
              className="btn-brutal-sm inline-flex size-9 items-center justify-center bg-cream text-ink sm:size-10"
            >
              <ChevronLeft aria-hidden className="size-5" strokeWidth={2.75} />
            </Link>
          ) : (
            <span
              aria-disabled="true"
              aria-label="Início do histórico"
              className="inline-flex size-9 cursor-not-allowed items-center justify-center border-[3px] border-ink/25 bg-cream/50 text-ink/25 sm:size-10"
            >
              <ChevronLeft aria-hidden className="size-5" strokeWidth={2.75} />
            </span>
          )}

          {canGoNext ? (
            <Link
              href={nextHref}
              aria-label={`Próximo mês: ${formatMonthLabel(nextMonth)}`}
              className="btn-brutal-sm inline-flex size-9 items-center justify-center bg-cream text-ink sm:size-10"
            >
              <ChevronRight aria-hidden className="size-5" strokeWidth={2.75} />
            </Link>
          ) : (
            <span
              aria-disabled="true"
              aria-label="Mês atual"
              className="inline-flex size-9 cursor-not-allowed items-center justify-center border-[3px] border-ink/25 bg-cream/50 text-ink/25 sm:size-10"
            >
              <ChevronRight aria-hidden className="size-5" strokeWidth={2.75} />
            </span>
          )}
        </nav>
      </div>

      <CalendarGrid
        leadingBlanks={firstWeekdayOfMonth(activeMonth)}
        totalDays={totalDays}
        days={Array.from({ length: totalDays }, (_, i) => {
          const date = { ...activeMonth, day: i + 1 };
          return {
            day: date.day,
            dateKey: toDateKey(date),
            drop: monthDrops[date.day],
            isCurrent: isCurrentMonth && date.day === current.day,
            isFuture: isCurrentMonth && date.day > current.day,
          };
        })}
      />

      <ul className="mt-5 flex flex-wrap gap-2 text-xs font-bold">
        {Object.entries(CATEGORY_THEMES).map(([id, theme]) => {
          const Icon = theme.icon;
          return (
            <li
              key={id}
              style={{ backgroundColor: theme.color }}
              className="inline-flex items-center gap-1 border-2 border-ink px-2 py-0.5"
            >
              <Icon aria-hidden className="size-3.5" strokeWidth={2.5} />
              {theme.name}
            </li>
          );
        })}
        {monthEvents.map((event) => {
          const Icon = event.icon;
          return (
            <li
              key={`event-${event.id}`}
              style={{ backgroundColor: event.color }}
              className="inline-flex items-center gap-1 border-2 border-ink px-2 py-0.5"
            >
              <Icon aria-hidden className="size-3.5" strokeWidth={2.5} />
              {event.name}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
