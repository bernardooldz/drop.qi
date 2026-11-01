"use client";

import { useSyncExternalStore } from "react";
import { CATEGORY_THEMES } from "@/lib/categories";
import type { DailyDrop } from "@/types/drop";

// Cofre de favoritos persistido no dispositivo (sem conta de usuário, por design).
const STORAGE_KEY = "dropqi:vault";
const EMPTY: DailyDrop[] = [];

const listeners = new Set<() => void>();
let cachedRaw: string | null = null;
let cachedDrops: DailyDrop[] = EMPTY;

// Storage é editável pelo usuário: só aceita itens com o formato esperado.
function isDailyDrop(value: unknown): value is DailyDrop {
  if (typeof value !== "object" || value === null) return false;
  const drop = value as Record<string, unknown>;
  return (
    typeof drop.id === "string" &&
    typeof drop.categoryId === "string" &&
    drop.categoryId in CATEGORY_THEMES &&
    typeof drop.categoryName === "string" &&
    typeof drop.themeColor === "string" &&
    typeof drop.title === "string" &&
    typeof drop.content === "string"
  );
}

function read(): DailyDrop[] {
  let raw: string | null = null;
  try {
    raw = localStorage.getItem(STORAGE_KEY);
  } catch {
    return EMPTY;
  }
  // useSyncExternalStore exige a mesma referência enquanto o dado não muda.
  if (raw === cachedRaw) return cachedDrops;
  cachedRaw = raw;
  try {
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    cachedDrops = Array.isArray(parsed) ? parsed.filter(isDailyDrop) : EMPTY;
  } catch {
    cachedDrops = EMPTY;
  }
  return cachedDrops;
}

function write(drops: DailyDrop[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(drops));
  } catch {
    // Storage cheio ou bloqueado (aba anônima): o favorito só não persiste.
  }
  listeners.forEach((notify) => notify());
}

function subscribe(notify: () => void) {
  listeners.add(notify);
  // Mantém abas diferentes sincronizadas.
  const onStorage = (event: StorageEvent) => event.key === STORAGE_KEY && notify();
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(notify);
    window.removeEventListener("storage", onStorage);
  };
}

export function useVault() {
  const drops = useSyncExternalStore(subscribe, read, () => EMPTY);

  return {
    drops,
    has: (id: string) => drops.some((drop) => drop.id === id),
    toggle: (drop: DailyDrop): boolean => {
      const current = read();
      const exists = current.some((saved) => saved.id === drop.id);
      write(exists ? current.filter((saved) => saved.id !== drop.id) : [drop, ...current]);
      return !exists;
    },
    remove: (id: string) => write(read().filter((drop) => drop.id !== id)),
  };
}

const noopSubscribe = () => () => {};

// false no servidor e na hidratação; true depois. Evita mostrar "cofre vazio" antes de ler o storage.
export function useHydrated() {
  return useSyncExternalStore(noopSubscribe, () => true, () => false);
}
