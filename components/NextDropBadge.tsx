"use client";

import { Clock } from "lucide-react";
import { isTodayDateKey } from "@/lib/dates";
import { useHydrated } from "@/lib/local-store";

// Avaliado no cliente para refletir a virada da meia-noite em BRT mesmo com a página cacheada.
export function NextDropBadge({ dateKey }: { dateKey: string }) {
  const hydrated = useHydrated();
  // Antes das 8h o drop exibido é o de ontem e o próximo sai hoje mesmo.
  const when = hydrated ? (isTodayDateKey(dateKey) ? " amanhã" : " hoje") : "";

  return (
    <p className="inline-flex -rotate-1 items-center gap-2 border-[3px] border-ink bg-white px-4 py-2 font-display text-sm font-bold shadow-brutal-sm">
      <Clock aria-hidden className="size-4" strokeWidth={2.5} />
      Próximo drop{when} às 08:00
    </p>
  );
}
