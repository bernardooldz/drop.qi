"use client";

import { CATEGORY_THEMES } from "@/lib/categories";
import { createLocalList } from "@/lib/local-store";
import type { DailyDrop } from "@/types/drop";

// Validação manual em vez de zod: evita ~25 kB de zod no bundle do navegador por 7 campos.
function isDailyDrop(value: unknown): value is DailyDrop {
  if (typeof value !== "object" || value === null) return false;
  const drop = value as Record<string, unknown>;
  return (
    typeof drop.id === "string" &&
    /^\d{2}-\d{2}-\d{4}$/.test(drop.id) &&
    typeof drop.categoryId === "string" &&
    Object.hasOwn(CATEGORY_THEMES, drop.categoryId) &&
    typeof drop.categoryName === "string" &&
    typeof drop.themeColor === "string" &&
    /^#[0-9a-fA-F]{6}$/.test(drop.themeColor) &&
    typeof drop.title === "string" &&
    typeof drop.content === "string" &&
    (drop.eventId === undefined || typeof drop.eventId === "string")
  );
}

// Cofre de favoritos persistido no dispositivo (sem conta de usuário, por design).
const vaultList = createLocalList("dropqi:vault", isDailyDrop);

export function useVault() {
  const drops = vaultList.useItems();

  return {
    drops,
    has: (id: string) => drops.some((drop) => drop.id === id),
    toggle: (drop: DailyDrop): boolean => {
      const current = vaultList.read();
      const exists = current.some((saved) => saved.id === drop.id);
      vaultList.write(exists ? current.filter((saved) => saved.id !== drop.id) : [drop, ...current]);
      return !exists;
    },
    remove: (id: string) => vaultList.write(vaultList.read().filter((drop) => drop.id !== id)),
  };
}
