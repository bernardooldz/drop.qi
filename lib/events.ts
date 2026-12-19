import { Gift, PartyPopper } from "lucide-react";
import { CATEGORY_THEMES, mascot, type DropTheme } from "@/lib/categories";
import type { DateParts } from "@/lib/dates";
import type { DailyDrop } from "@/types/drop";

export type SeasonalEventId = "christmas" | "new-year";

interface MonthDay {
  month: number; // 1–12
  day: number; // 1–31
}

export interface SeasonalEvent extends DropTheme {
  id: SeasonalEventId;
  // Janela anual recorrente (inclusive). Suporta virada de ano (ex.: 30/12 → 01/01).
  window: { start: MonthDay; end: MonthDay };
  // Descrição do tema para o prompt do Gemini (substitui a categoria durante o evento).
  promptTopic: string;
  // Clichês específicos do evento que a IA deve evitar.
  promptAvoidCliches: string;
}

export const SEASONAL_EVENTS: Record<SeasonalEventId, SeasonalEvent> = {
  christmas: {
    id: "christmas",
    name: "Especial de Natal",
    color: "#ff5252",
    icon: Gift,
    catchphrase: "Ho-ho-ho! Sabia?!",
    kicker: "Edição de Natal",
    decorSymbol: "❄",
    tapeColor: "#00e676",
    calendarTile: {
      // Listras diagonais festivas de vermelho, branco e verde.
      backgroundImage:
        "repeating-linear-gradient(-45deg, #ff5252 0 7px, #ffffff 7px 12px, #00c853 12px 19px, #ffffff 19px 24px)",
      glowColor: "rgba(255, 82, 82, 0.8)",
    },
    effect: "snow",
    window: {
      start: { month: 12, day: 24 },
      end: { month: 12, day: 25 },
    },
    promptTopic:
      "Natal (tradições natalinas pelo mundo, história da data, símbolos, músicas, comidas, ciência do inverno/neve ou curiosidades culturais ligadas ao Natal)",
    promptAvoidCliches:
      "evite clichês batidos como a Coca-Cola ter inventado o Papai Noel vermelho ou o Natal ter nascido da Saturnália",
    mascots: [
      mascot("Papai Noel", "eventos/natal/papai-noel", "lendo", ["idea"]),
      mascot("Rena", "eventos/natal/rena", "investigando", ["action"]),
    ],
  },
  "new-year": {
    id: "new-year",
    name: "Especial de Ano Novo",
    color: "#ffd740",
    icon: PartyPopper,
    catchphrase: "Ano novo, QI novo!",
    kicker: "Edição de Ano Novo",
    decorSymbol: "✦",
    tapeColor: "#00e5ff",
    calendarTile: {
      // Detalhe diagonal festivo de amarelo dourado e branco.
      backgroundImage: "repeating-linear-gradient(-45deg, #ffd740 0 9px, #ffffff 9px 17px)",
      glowColor: "rgba(255, 215, 64, 0.9)",
    },
    effect: "fireworks",
    window: {
      start: { month: 12, day: 31 },
      end: { month: 1, day: 1 },
    },
    promptTopic:
      "Ano Novo e Réveillon (tradições de virada pelo mundo, história dos calendários, fogos de artifício, fusos horários da virada, superstições ou recordes ligados ao Ano Novo)",
    promptAvoidCliches:
      "evite clichês batidos como apenas dizer que o ano novo chinês muda de data ou que pular 7 ondas traz sorte",
    mascots: [
      mascot("Estrela", "eventos/ano-novo/estrela", "investigando", ["idea"]),
      mascot("Festeiro", "eventos/ano-novo/festeiro", "investigando", ["action"]),
    ],
  },
};

function toMonthDayKey({ month, day }: MonthDay): number {
  return month * 100 + day;
}

export function isDateInWindow(date: DateParts, start: MonthDay, end: MonthDay): boolean {
  const current = toMonthDayKey(date);
  const startKey = toMonthDayKey(start);
  const endKey = toMonthDayKey(end);

  if (startKey <= endKey) {
    return current >= startKey && current <= endKey;
  }
  // Janela que cruza a virada do ano (ex.: 30/12 a 01/01).
  return current >= startKey || current <= endKey;
}

export function getActiveEvent(date: DateParts): SeasonalEvent | null {
  for (const event of Object.values(SEASONAL_EVENTS)) {
    if (isDateInWindow(date, event.window.start, event.window.end)) {
      return event;
    }
  }
  return null;
}

export function getSeasonalEvent(eventId?: string): SeasonalEvent | null {
  if (!eventId || !Object.hasOwn(SEASONAL_EVENTS, eventId)) return null;
  return SEASONAL_EVENTS[eventId as SeasonalEventId];
}

// Resolve o tema visual de qualquer drop: usa o evento sazonal quando válido, ou faz fallback para a categoria.
export function resolveDropTheme(drop: Pick<DailyDrop, "categoryId" | "eventId">): DropTheme {
  return getSeasonalEvent(drop.eventId) ?? CATEGORY_THEMES[drop.categoryId];
}
