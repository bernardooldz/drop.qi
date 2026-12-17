import type { Metadata } from "next";
import { HistoryCalendar } from "@/components/HistoryCalendar";
import { PageHeader } from "@/components/PageHeader";
import { todayParts } from "@/lib/dates";
import { shareMetadata } from "@/lib/site";
import { getCurrentDrop, getMonthDrops } from "@/lib/drops/queries";

const DESCRIPTION = "Todos os drops do mês num calendário: reveja as curiosidades que você viu e as que deixou passar.";

export const metadata: Metadata = {
  title: "Calendário",
  ...shareMetadata({ title: "Calendário — Drop.QI", description: DESCRIPTION, path: "/calendario" }),
};

// Mesma estratégia da página inicial: estática, revalidada pelo cron.
export const revalidate = 86400;

export default async function CalendarPage() {
  const current = await getCurrentDrop(todayParts());
  const monthDrops = current ? await getMonthDrops(current.date) : {};

  return (
    <main className="mx-auto w-full max-w-5xl px-4 pb-16 pt-8 sm:px-6">
      <PageHeader
        kicker="Um drop por dia"
        kickerColor="bg-category-science"
        title="Calendário"
        description="Toque num dia para reler o drop. Os coloridos você já viu; os riscados ficaram para trás."
      />

      {current ? (
        <div className="mx-auto mt-24 max-w-2xl">
          <HistoryCalendar current={current.date} monthDrops={monthDrops} />
        </div>
      ) : (
        <p className="border-4 border-dashed border-ink/40 bg-white/60 p-8 text-center font-display font-bold">
          O primeiro drop chega às 06:00. Volte depois para começar sua coleção!
        </p>
      )}
    </main>
  );
}
