import Image from "next/image";
import { CalendarGrid } from "@/components/CalendarGrid";
import { CATEGORY_THEMES } from "@/lib/categories";
import { daysInMonth, firstWeekdayOfMonth, formatMonthLabel, toDateKey, type DateParts } from "@/lib/dates";
import type { DailyDrop } from "@/types/drop";

interface HistoryCalendarProps {
  // Data do drop atual: define o mês exibido e o dia destacado.
  current: DateParts;
  monthDrops: Record<number, DailyDrop>;
}

export function HistoryCalendar({ current, monthDrops }: HistoryCalendarProps) {
  const totalDays = daysInMonth(current);

  return (
    <section
      aria-labelledby="history-title"
      className="relative w-full border-4 border-ink bg-white p-4 pt-8 shadow-brutal sm:p-6 sm:pt-10"
    >
      <span className="absolute -top-4 left-4 -rotate-2 border-[3px] border-ink bg-category-pop px-3 py-1 font-display text-xs font-bold uppercase tracking-wider shadow-brutal-sm">
        Seu histórico
      </span>

      {/* Mascote do site espiando por cima da borda do calendário. */}
      <div className="pointer-events-none absolute -top-18 right-3 w-24 sm:-top-20 sm:right-6 sm:w-28">
        <div className="motion-safe:animate-breathe">
          <Image src="/mascots/cerebro/cerebro-05-acenando.png" alt="" width={233} height={190} className="h-auto w-full" />
        </div>
      </div>

      <h2 id="history-title" className="font-display text-2xl font-bold sm:text-3xl">
        {formatMonthLabel(current)}
      </h2>

      <CalendarGrid
        leadingBlanks={firstWeekdayOfMonth(current)}
        totalDays={totalDays}
        days={Array.from({ length: totalDays }, (_, i) => {
          const date = { ...current, day: i + 1 };
          return {
            day: date.day,
            dateKey: toDateKey(date),
            drop: monthDrops[date.day],
            isCurrent: date.day === current.day,
            isFuture: date.day > current.day,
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
      </ul>
    </section>
  );
}
