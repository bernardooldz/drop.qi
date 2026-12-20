import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useEffect } from "react";
import { CalendarGrid, type CalendarDayData } from "@/components/CalendarGrid";
import type { DailyDrop } from "@/types/drop";
import { SAMPLE_DROPS } from "./fixtures";

const ROTATION: DailyDrop[] = [
  SAMPLE_DROPS.science,
  SAMPLE_DROPS.history,
  SAMPLE_DROPS.nature,
  SAMPLE_DROPS.pop,
  SAMPLE_DROPS.tech,
];

function makeDropForDay(day: number): DailyDrop {
  const dd = String(day).padStart(2, "0");
  if (day === 24 || day === 25) {
    return { ...SAMPLE_DROPS.christmas, id: `${dd}-12-2026` };
  }
  if (day === 31) {
    return { ...SAMPLE_DROPS.newYear, id: "31-12-2026" };
  }
  const base = ROTATION[day % ROTATION.length];
  return { ...base, id: `${dd}-12-2026` };
}

function buildDecemberDays(currentDay: number): CalendarDayData[] {
  return Array.from({ length: 31 }, (_, index) => {
    const day = index + 1;
    const dateKey = `2026-12-${String(day).padStart(2, "0")}`;
    const isFuture = day > currentDay;
    const isCurrent = day === currentDay;
    // Dia 6 propositalmente sem drop para ilustrar o estado "empty".
    const drop = isFuture || day === 6 ? undefined : makeDropForDay(day);
    return { day, dateKey, drop, isCurrent, isFuture };
  });
}

// Visitas simuladas: primeira visita em 04/12, dias 08 e 14 perdidos, dias 01–03 como arquivo.
const SEEDED_VISITS = [
  "2026-12-04",
  "2026-12-05",
  "2026-12-07",
  "2026-12-09",
  "2026-12-10",
  "2026-12-11",
  "2026-12-12",
  "2026-12-13",
  "2026-12-15",
  "2026-12-16",
  "2026-12-17",
  "2026-12-18",
  "2026-12-19",
  "2026-12-20",
  "2026-12-21",
  "2026-12-22",
  "2026-12-23",
  "2026-12-24",
  "2026-12-25",
  "2026-12-26",
  "2026-12-27",
  "2026-12-28",
  "2026-12-29",
  "2026-12-30",
];

function SeedVisitsDecorator({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    window.localStorage.setItem("dropqi:visits", JSON.stringify(SEEDED_VISITS));
    window.dispatchEvent(new Event("dropqi:visits"));
  }, []);

  return (
    <div className="w-full max-w-2xl border-4 border-ink bg-white p-6 shadow-brutal">
      <h2 className="font-display text-2xl font-bold uppercase tracking-tight">Dezembro 2026</h2>
      {children}
    </div>
  );
}

const meta: Meta<typeof CalendarGrid> = {
  title: "Design System/CalendarGrid",
  component: CalendarGrid,
  parameters: {
    layout: "centered",
  },
  decorators: [
    (Story) => (
      <SeedVisitsDecorator>
        <Story />
      </SeedVisitsDecorator>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof CalendarGrid>;

export const MidMonthWithAllStates: Story = {
  name: "Mês em andamento (todos os estados)",
  args: {
    leadingBlanks: 2, // 01/12/2026 cai numa terça-feira.
    totalDays: 31,
    days: buildDecemberDays(19),
  },
};

export const DecemberSeasonalEvents: Story = {
  name: "Dezembro com Natal e Ano Novo",
  args: {
    leadingBlanks: 2,
    totalDays: 31,
    days: buildDecemberDays(31),
  },
};
