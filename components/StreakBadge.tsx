"use client";

import { useEffect, useRef, useState } from "react";
import { Flame } from "lucide-react";
import { burstConfetti } from "@/lib/confetti";
import { toDateKey, todayParts } from "@/lib/dates";
import { useHydrated } from "@/lib/local-store";
import { computeStreak } from "@/lib/streak";
import { useVisits } from "@/lib/visits";

const MILESTONES = new Set([3, 7, 14, 21, 30, 50, 100, 365]);
const CELEBRATED_KEY = "dropqi:celebrated-streak";

export function StreakBadge() {
  const hydrated = useHydrated();
  const visits = useVisits();
  const streak = hydrated ? computeStreak(visits, toDateKey(todayParts())) : 0;
  const ref = useRef<HTMLSpanElement>(null);
  const [celebrating, setCelebrating] = useState(false);

  // Comemora cada marco uma única vez por dispositivo.
  useEffect(() => {
    if (!MILESTONES.has(streak)) return;
    try {
      if (localStorage.getItem(CELEBRATED_KEY) === String(streak)) return;
      localStorage.setItem(CELEBRATED_KEY, String(streak));
    } catch {
      return;
    }

    const showTimer = setTimeout(() => {
      const rect = ref.current?.getBoundingClientRect();
      if (rect) burstConfetti({ x: rect.left + rect.width / 2, y: rect.bottom }, 48);
      setCelebrating(true);
    }, 900);
    const hideTimer = setTimeout(() => setCelebrating(false), 5000);
    return () => {
      clearTimeout(showTimer);
      clearTimeout(hideTimer);
    };
  }, [streak]);

  return (
    <span className="relative">
      <span
        ref={ref}
        aria-label={hydrated ? `Sequência de ${streak} dias` : "Sequência de dias"}
        className="inline-flex items-center gap-1 border-[3px] border-ink bg-category-tech px-2 py-1.5 font-display text-sm font-bold shadow-brutal-sm sm:px-3"
      >
        <Flame aria-hidden className="size-4 motion-safe:animate-breathe" strokeWidth={2.5} />
        {/* Antes de ler o storage o número é desconhecido: traço em vez de um 0 enganoso. */}
        {hydrated ? streak : "–"}
        <span className="hidden sm:inline">{streak === 1 ? "dia" : "dias"}</span>
      </span>

      {celebrating && (
        <span
          role="status"
          className="absolute right-0 top-full z-20 mt-3 w-max rotate-2 border-[3px] border-ink bg-category-history px-3 py-2 font-display text-sm font-bold shadow-brutal-sm motion-safe:animate-[pop-in_0.3s_ease-out_both]"
        >
          🔥 {streak} dias seguidos!
        </span>
      )}
    </span>
  );
}
