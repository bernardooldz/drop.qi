import Image from "next/image";
import { CalendarGrid } from "@/components/CalendarGrid";
import { CATEGORY_THEMES } from "@/lib/categories";
import type { DailyDrop } from "@/types/drop";

interface HistoryCalendarProps {
  today: Date;
  history: Map<number, DailyDrop>;
}

export function HistoryCalendar({ today, history }: HistoryCalendarProps) {
  const year = today.getFullYear();
  const month = today.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const leadingBlanks = new Date(year, month, 1).getDay();
  const rawMonthLabel = today.toLocaleDateString("pt-BR", { month: "long", year: "numeric" });
  // "outubro de 2026" → "Outubro de 2026" (a classe `capitalize` também maiusculizaria o "de").
  const monthLabel = rawMonthLabel.charAt(0).toUpperCase() + rawMonthLabel.slice(1);
  const collected = history.size;
  const progress = Math.round((collected / daysInMonth) * 100);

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
        {monthLabel}
      </h2>

      <div className="mt-3 flex items-center gap-3">
        <div
          role="progressbar"
          aria-label="Drops coletados no mês"
          aria-valuenow={collected}
          aria-valuemin={0}
          aria-valuemax={daysInMonth}
          className="h-4 flex-1 border-[3px] border-ink bg-cream"
        >
          <div style={{ width: `${progress}%` }} className="h-full bg-ink" />
        </div>
        <span className="shrink-0 font-display text-sm font-bold">
          {collected}/{daysInMonth} drops
        </span>
      </div>

      <CalendarGrid
        leadingBlanks={leadingBlanks}
        days={Array.from({ length: daysInMonth }, (_, i) => {
          const day = i + 1;
          return { day, drop: history.get(day), isToday: day === today.getDate(), isFuture: day > today.getDate() };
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
