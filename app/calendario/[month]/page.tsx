import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { HistoryCalendar } from "@/components/HistoryCalendar";
import { PageHeader } from "@/components/PageHeader";
import { compareMonths, FIRST_CALENDAR_MONTH, formatMonthLabel, parseMonthKey, todayParts } from "@/lib/dates";
import { getCurrentDrop, getPastMonthDrops } from "@/lib/drops/queries";
import { shareMetadata } from "@/lib/site";

interface CalendarMonthPageProps {
  params: Promise<{ month: string }>;
}

export async function generateMetadata({ params }: CalendarMonthPageProps): Promise<Metadata> {
  const { month: monthParam } = await params;
  const parsed = parseMonthKey(monthParam);
  if (!parsed) return { title: "Calendário" };

  const label = formatMonthLabel(parsed);
  return {
    title: `Calendário — ${label}`,
    ...shareMetadata({
      title: `Calendário (${label}) — Drop.QI`,
      description: `Drops de ${label} no calendário do Drop.QI.`,
      path: `/calendario/${monthParam}`,
    }),
  };
}

export const revalidate = 86400;

export default async function CalendarMonthPage({ params }: CalendarMonthPageProps) {
  const { month: monthParam } = await params;
  const requestedMonth = parseMonthKey(monthParam);
  if (!requestedMonth) notFound();

  // Valida limites puros em memória antes de consultar cache/Redis (evita trabalho em varredura de meses arbitrários).
  const today = todayParts();
  if (compareMonths(requestedMonth, FIRST_CALENDAR_MONTH) < 0) redirect("/calendario?aviso=passado");
  if (compareMonths(requestedMonth, today) > 0) redirect("/calendario?aviso=futuro");

  const current = await getCurrentDrop(today);
  if (!current) redirect("/calendario");

  const monthDiff = compareMonths(requestedMonth, current.date);
  if (monthDiff > 0) redirect("/calendario?aviso=futuro");
  if (monthDiff === 0) redirect("/calendario");

  const monthDrops = await getPastMonthDrops(requestedMonth);

  return (
    <main className="mx-auto w-full max-w-5xl px-4 pb-16 pt-8 sm:px-6">
      <PageHeader
        kicker="Um drop por dia"
        kickerColor="bg-category-science"
        title="Calendário"
        description="Toque num dia para reler o drop. Os coloridos você já viu; os riscados ficaram para trás."
      />

      <div className="mx-auto mt-24 max-w-2xl">
        <HistoryCalendar current={current.date} month={requestedMonth} monthDrops={monthDrops} />
      </div>
    </main>
  );
}
