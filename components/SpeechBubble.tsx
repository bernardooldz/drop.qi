"use client";

import { useStageReaction } from "@/components/StageReaction";
import type { MascotPose } from "@/lib/categories";

const REACTION_TEXT: Record<Exclude<MascotPose, "idle">, string> = {
  idea: "Hmm… guarda essa!",
  action: "Olha só isso!",
  celebrate: "Foi pro Cofre! 🎉",
};

export function SpeechBubble({ catchphrase }: { catchphrase: string }) {
  const { pose } = useStageReaction();
  const text = pose === "idle" ? catchphrase : REACTION_TEXT[pose];

  return (
    <div
      aria-hidden
      // Mobile: à direita do mascote esquerdo. Desktop: acima dele.
      className="absolute -top-28 left-24 z-10 sm:left-28 lg:-left-52 lg:top-1/2 lg:-translate-y-50"
    >
      {/* key força remontar e repetir o "pop" a cada troca de fala. */}
      <div
        key={pose}
        className={`relative -rotate-3 border-[3px] border-ink max-w-[9.5rem] px-3 py-2 font-display text-sm font-bold leading-tight shadow-brutal-sm sm:max-w-none sm:text-base ${
          pose === "celebrate" ? "bg-category-history" : "bg-white"
        } ${pose === "idle" ? "motion-safe:animate-pop-in" : "motion-safe:animate-[pop-in_0.3s_ease-out_both]"}`}
      >
        {text}
        <span
          className={`absolute -bottom-2.25 left-4 size-4 rotate-45 border-b-[3px] border-r-[3px] border-ink ${
            pose === "celebrate" ? "bg-category-history" : "bg-white"
          }`}
        />
      </div>
    </div>
  );
}
