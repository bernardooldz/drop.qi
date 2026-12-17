"use client";

import Image from "next/image";
import { useStageReaction } from "@/components/StageReaction";
import type { Mascot, MascotPose } from "@/lib/categories";

interface MascotSlotProps {
  mascot: Mascot;
  // Posicionamento absoluto relativo ao card central.
  className: string;
  animation:
    | "motion-safe:animate-float"
    | "motion-safe:animate-float-delayed"
    | "motion-safe:animate-breathe";
}

const POSES: MascotPose[] = ["idle", "idea", "action", "celebrate"];

export function MascotSlot({ mascot, className, animation }: MascotSlotProps) {
  const { pose } = useStageReaction();

  return (
    <div className={`pointer-events-none absolute ${className}`}>
      {/* Animação no filho para não brigar com o transform do posicionamento. */}
      <div className={`relative aspect-[3/4] w-full ${animation}`}>
        {mascot.poses ? (
          // Todas as poses ficam montadas e trocam por opacidade: sem piscar carregando imagem nova.
          POSES.map((name) => {
            const flipped = mascot.flippedPoses?.includes(name);
            return (
              <div
                key={name}
                className={`absolute inset-0 motion-safe:transition-[opacity,scale] motion-safe:duration-300 ${
                  pose === name ? "scale-100 opacity-100" : "scale-95 opacity-0"
                }`}
              >
                <Image
                  src={mascot.poses![name]}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 144px, 96px"
                  className={`object-contain ${flipped ? "-scale-x-100" : ""}`}
                />
              </div>
            );
          })
        ) : (
          <div
            aria-hidden
            className="flex h-full w-full flex-col items-center justify-center gap-1 rounded-2xl border-4 border-dashed border-ink/40 bg-white/60 p-2 text-center font-display font-bold uppercase text-ink/50"
          >
            <span className="text-4xl leading-none lg:text-6xl">?</span>
            <span className="text-[10px] lg:text-xs">{mascot.name}</span>
          </div>
        )}
      </div>
    </div>
  );
}
