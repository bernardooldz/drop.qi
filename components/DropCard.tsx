import { SaveButton } from "@/components/SaveButton";
import { ShareButton } from "@/components/ShareButton";
import { CATEGORY_THEMES } from "@/lib/categories";
import type { DailyDrop } from "@/types/drop";

interface DropCardProps {
  drop: DailyDrop;
  // Ausente em drops antigos abertos pelo calendário.
  dropNumber?: number;
  isToday?: boolean;
  // h2 quando o card aparece dentro de outra seção (modal do calendário).
  headingLevel?: "h1" | "h2";
}

export function DropCard({ drop, dropNumber, isToday = true, headingLevel = "h1" }: DropCardProps) {
  const Heading = headingLevel;
  const CategoryIcon = CATEGORY_THEMES[drop.categoryId].icon;

  return (
    <article
      // Cor vem do dado em runtime (HEX da categoria), por isso inline e não classe.
      style={{ backgroundColor: drop.themeColor }}
      className="relative w-full border-4 border-ink p-6 pt-8 shadow-brutal-lg sm:-rotate-1 sm:p-8 sm:pt-10"
    >
      {/* Fita adesiva "segurando" o card. */}
      <div
        aria-hidden
        className="absolute -top-4 left-1/2 h-8 w-28 -translate-x-1/2 rotate-[-4deg] border-2 border-ink/15 bg-white/70"
      />
      {isToday && <TodaySticker />}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="inline-flex items-center gap-1.5 border-[3px] border-ink bg-white px-3 py-1 font-display text-xs font-bold uppercase tracking-wide shadow-brutal-sm">
          <CategoryIcon aria-hidden className="size-4" strokeWidth={2.5} />
          {drop.categoryName}
        </span>
        <span className="font-display text-sm font-bold">
          {dropNumber !== undefined && `Nº ${dropNumber} · `}
          <time>{drop.id.replaceAll("-", "/")}</time>
        </span>
      </div>

      <Heading className="mt-6 font-display text-3xl font-bold leading-[1.05] tracking-tight sm:text-5xl">
        {drop.title}
      </Heading>
      <p className="mt-5 border-l-4 border-ink pl-4 text-base leading-relaxed sm:text-lg">{drop.content}</p>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-end">
        <ShareButton drop={drop} />
        <SaveButton drop={drop} />
      </div>
    </article>
  );
}

function TodaySticker() {
  // Estrela de 16 pontas gerada em polar: raio alterna entre ponta (48) e vale (38).
  const points = Array.from({ length: 32 }, (_, i) => {
    const angle = (Math.PI * i) / 16;
    const radius = i % 2 === 0 ? 48 : 38;
    return `${50 + radius * Math.cos(angle)},${50 + radius * Math.sin(angle)}`;
  }).join(" ");

  return (
    // Abaixo de lg os mascotes ocupam os cantos de cima; o selo vai para o canto inferior esquerdo.
    <div className="absolute -bottom-14 -left-3 z-10 size-20 -rotate-12 lg:-right-8 lg:-top-12 lg:bottom-auto lg:left-auto lg:size-24 lg:rotate-12 motion-safe:animate-pop-in">
      <svg aria-hidden viewBox="0 0 100 100" className="absolute inset-0 size-full motion-safe:animate-spin-slow">
        <polygon points={points} fill="#ffde59" stroke="#000" strokeWidth="4" strokeLinejoin="round" />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center font-display text-sm font-bold uppercase sm:text-base">
        Hoje!
      </span>
    </div>
  );
}
