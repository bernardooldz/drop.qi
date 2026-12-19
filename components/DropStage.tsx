import { DropCard } from "@/components/DropCard";
import { MascotSlot } from "@/components/MascotSlot";
import { SeasonalEffect } from "@/components/SeasonalEffect";
import { SpeechBubble } from "@/components/SpeechBubble";
import { ReactionProvider } from "@/components/StageReaction";
import { resolveDropTheme } from "@/lib/events";
import type { DailyDrop } from "@/types/drop";

interface DropStageProps {
  drop: DailyDrop;
}

// Card da curiosidade com os mascotes, o balão de fala e formas decorativas da categoria ou evento.
export function DropStage({ drop }: DropStageProps) {
  const theme = resolveDropTheme(drop);
  const [leftMascot, rightMascot] = theme.mascots;

  return (
    <ReactionProvider>
      {theme.effect && <SeasonalEffect effect={theme.effect} />}
      {/* Mobile: mascotes "espiam" por cima do card. Desktop: ficam nas laterais. */}
      <div className="relative mt-20 w-full max-w-xl lg:mt-0">
        <DecorShapes color={theme.color} symbol={theme.decorSymbol} />

        <MascotSlot
          mascot={leftMascot}
          animation="motion-safe:animate-float"
          className="-top-24 left-2 w-20 sm:w-24 lg:top-1/2 lg:-left-48 lg:w-36 lg:-translate-y-1/2"
        />
        <MascotSlot
          mascot={rightMascot}
          animation="motion-safe:animate-float-delayed"
          className="-top-24 right-2 w-20 sm:w-24 lg:top-1/2 lg:-right-48 lg:w-36 lg:-translate-y-1/2"
        />

        <SpeechBubble catchphrase={theme.catchphrase} />

        {/* Pilha de folhas atrás do card: o drop do dia "cai" em cima dela. */}
        <div aria-hidden className="absolute inset-0 hidden sm:block">
          <div className="absolute inset-0 translate-x-4 translate-y-3 rotate-[4deg] border-4 border-ink bg-cream shadow-brutal" />
          <div
            style={{ backgroundColor: theme.color }}
            className="absolute inset-0 -translate-x-3 translate-y-2 rotate-[-3deg] border-4 border-ink opacity-60 saturate-50"
          />
        </div>

        <div className="relative motion-safe:animate-drop-in">
          <DropCard drop={drop} />
        </div>
      </div>
    </ReactionProvider>
  );
}

function DecorShapes({ color, symbol = "✦" }: { color: string; symbol?: string }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 hidden lg:block">
      <div
        style={{ backgroundColor: color }}
        className="absolute -left-28 -bottom-6 size-12 rounded-full border-4 border-ink motion-safe:animate-drift"
      />
      <div
        style={{ backgroundColor: color }}
        className="absolute -right-32 -bottom-8 size-10 rotate-12 border-4 border-ink motion-safe:animate-drift [animation-delay:-3s]"
      />
      <div className="absolute -top-12 left-1/3 font-display text-4xl text-ink motion-safe:animate-spin-slow">
        {symbol}
      </div>
    </div>
  );
}
