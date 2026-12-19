import { z } from "zod";
import { CATEGORY_THEMES } from "@/lib/categories";
import { toDropId, type DateParts } from "@/lib/dates";
import { ALL_CATEGORIES } from "@/lib/drops/pick-category";
import type { SeasonalEvent } from "@/lib/events";
import type { DailyDrop, DropCategory } from "@/types/drop";

// Limites do produto: título curto de manchete e conteúdo de no máximo 300 caracteres.
export const TITLE_MAX = 80;
export const CONTENT_MAX = 300;

// Só o que a IA escreve. Categoria, nome e cor vêm do nosso código, nunca do modelo.
export const generatedDropSchema = z.object({
  title: z.string().trim().min(5).max(TITLE_MAX),
  content: z.string().trim().min(40).max(CONTENT_MAX),
});

export type GeneratedDrop = z.infer<typeof generatedDropSchema>;

// Usado ao ler do Redis: dado de fora do processo é validado antes de chegar na UI.
export const dailyDropSchema = z.object({
  id: z.string().regex(/^\d{2}-\d{2}-\d{4}$/),
  categoryId: z.enum(ALL_CATEGORIES),
  categoryName: z.string(),
  themeColor: z.string().regex(/^#[0-9a-fA-F]{6}$/),
  title: z.string(),
  content: z.string(),
  eventId: z.string().min(1).max(40).optional(),
});

export function buildDailyDrop(
  date: DateParts,
  categoryId: DropCategory,
  generated: GeneratedDrop,
  event?: SeasonalEvent | null,
): DailyDrop {
  const theme = event ?? CATEGORY_THEMES[categoryId];
  return {
    id: toDropId(date),
    categoryId,
    categoryName: theme.name,
    themeColor: theme.color,
    title: generated.title,
    content: generated.content,
    ...(event ? { eventId: event.id } : {}),
  };
}
