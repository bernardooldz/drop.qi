"use client";

import { Star } from "lucide-react";
import { useStageReaction } from "@/components/StageReaction";
import { burstConfetti } from "@/lib/confetti";
import { useVault } from "@/lib/vault";
import type { DailyDrop } from "@/types/drop";

export function SaveButton({ drop }: { drop: DailyDrop }) {
  const vault = useVault();
  const { celebrate } = useStageReaction();
  const saved = vault.has(drop.id);

  return (
    <button
      type="button"
      aria-pressed={saved}
      onClick={(event) => {
        const nowSaved = vault.toggle(drop);
        if (!nowSaved) return;
        const rect = event.currentTarget.getBoundingClientRect();
        const container = event.currentTarget.closest("dialog") ?? document.body;
        burstConfetti({ x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 }, 36, container);
        celebrate();
      }}
      className={`btn-brutal inline-flex items-center justify-center gap-2 whitespace-nowrap px-4 py-3 font-display text-sm font-bold uppercase sm:px-5 sm:text-base ${
        saved ? "bg-category-history" : "bg-white"
      }`}
    >
      <Star
        aria-hidden
        className={`size-5 transition-transform ${saved ? "rotate-[72deg] scale-110" : ""}`}
        fill={saved ? "currentColor" : "none"}
        strokeWidth={2.5}
      />
      {saved ? "Salvo no Cofre" : "Salvar no Cofre"}
    </button>
  );
}
