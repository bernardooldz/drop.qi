import { Clock } from "lucide-react";
import { DropStage } from "@/components/DropStage";
import { HistoryCalendar } from "@/components/HistoryCalendar";
import { getMockDropNumber, getMockMonthHistory, getMockTodayDrop } from "@/lib/mock-drops";

export default function HomePage() {
  const today = new Date();
  const drop = getMockTodayDrop(today);
  const history = getMockMonthHistory(today);

  return (
    <main className="mx-auto flex w-full max-w-5xl flex-col items-center gap-28 px-4 pb-16 pt-14 sm:px-6 lg:pt-20">
      <DropStage drop={drop} dropNumber={getMockDropNumber(today)} />

      <div className="w-full max-w-xl">
        <HistoryCalendar today={today} history={history} />
      </div>

      <footer className="inline-flex -rotate-1 items-center gap-2 border-[3px] border-ink bg-white px-4 py-2 font-display text-sm font-bold shadow-brutal-sm">
        <Clock aria-hidden className="size-4" strokeWidth={2.5} />
        Próximo drop amanhã às 08:00
      </footer>
    </main>
  );
}
