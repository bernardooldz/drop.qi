"use client";

import { useSyncExternalStore } from "react";

// Lista persistida no localStorage, validada item a item e sincronizada entre componentes e abas.
export function createLocalList<T>(key: string, isValid: (value: unknown) => value is T) {
  const EMPTY: T[] = [];
  const listeners = new Set<() => void>();
  let cachedRaw: string | null = null;
  let cachedItems: T[] = EMPTY;

  function read(): T[] {
    let raw: string | null;
    try {
      raw = localStorage.getItem(key);
    } catch {
      return EMPTY;
    }
    // useSyncExternalStore exige a mesma referência enquanto o dado não muda.
    if (raw === cachedRaw) return cachedItems;
    cachedRaw = raw;
    try {
      const parsed: unknown = raw ? JSON.parse(raw) : [];
      // Storage é editável pelo usuário: só aceita itens com o formato esperado.
      cachedItems = Array.isArray(parsed) ? parsed.filter(isValid) : EMPTY;
    } catch {
      cachedItems = EMPTY;
    }
    return cachedItems;
  }

  function write(items: T[]) {
    try {
      localStorage.setItem(key, JSON.stringify(items));
    } catch {
      // Storage cheio ou bloqueado (aba anônima): o dado só não persiste.
    }
    listeners.forEach((notify) => notify());
  }

  function subscribe(notify: () => void) {
    listeners.add(notify);
    const onStorage = (event: StorageEvent) => event.key === key && notify();
    window.addEventListener("storage", onStorage);
    return () => {
      listeners.delete(notify);
      window.removeEventListener("storage", onStorage);
    };
  }

  return {
    read,
    write,
    useItems: () => useSyncExternalStore(subscribe, read, () => EMPTY),
  };
}

const noopSubscribe = () => () => {};

// false no servidor e na hidratação; true depois. Evita mostrar estado vazio antes de ler o storage.
export function useHydrated() {
  return useSyncExternalStore(noopSubscribe, () => true, () => false);
}
