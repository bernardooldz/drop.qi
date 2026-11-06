import { Clock, Sparkles, type LucideIcon } from "lucide-react";
import { SaveButton } from "@/components/SaveButton";
import { ShareButton } from "@/components/ShareButton";
import { CATEGORY_THEMES } from "@/lib/categories";
import { formatDropDate } from "@/lib/dates";
import type { DailyDrop } from "@/types/drop";

interface DropCardProps {
  drop: DailyDrop;
  isToday?: boolean;
  // h2 quando o card aparece dentro de outra seção (modal do calendário).
  headingLevel?: "h1" | "h2";
}

export function DropCard({ drop, isToday = true, headingLevel = "h1" }: DropCardProps) {
  const Heading = headingLevel;
  const CategoryIcon = CATEGORY_THEMES[drop.categoryId].icon;

  return (
    <article
      // Cor vem do dado em runtime (HEX da categoria), por isso inline e não classe.
      style={{ backgroundColor: drop.themeColor }}
      className="relative w-full border-4 border-ink p-6 pt-8 shadow-brutal-lg sm:-rotate-1 sm:p-8 sm:pt-10"
    >
      <CardTexture Icon={CategoryIcon} />

      {/* Fita adesiva "segurando" o card. */}
      <div
        aria-hidden
        className="absolute -top-4 left-1/2 h-8 w-28 -translate-x-1/2 rotate-[-4deg] border-2 border-ink/15 bg-white/70"
      />
      {isToday && <TodaySticker />}

      <div className="relative flex flex-wrap items-center justify-between gap-3">
        <span className="inline-flex items-center gap-1.5 border-[3px] border-ink bg-white px-3 py-1 font-display text-xs font-bold uppercase tracking-wide shadow-brutal-sm">
          <CategoryIcon aria-hidden className="size-4" strokeWidth={2.5} />
          {drop.categoryName}
        </span>
        <time className="font-display text-sm font-bold capitalize">{formatDropDate(drop.id)}</time>
      </div>

      <div className="relative mt-7 flex items-center justify-between gap-3">
        <p className="inline-flex -rotate-2 items-center gap-1.5 bg-ink px-2 py-1 font-display text-[11px] font-bold uppercase tracking-[0.2em] text-cream">
          <Sparkles aria-hidden className="size-3.5" strokeWidth={2.5} />
          Você sabia?
        </p>
        <span className="inline-flex items-center gap-1 font-display text-xs font-bold uppercase tracking-wider">
          <Clock aria-hidden className="size-4" strokeWidth={2.5} />
          {readingSeconds(drop.content)} seg
          <span className="hidden sm:inline">de leitura</span>
        </span>
      </div>

      <Heading className="relative mt-3 font-display text-3xl font-bold leading-[1.3] tracking-tight sm:text-[2.75rem] sm:leading-[1.2]">
        {/* Marca-texto: o fundo branco acompanha cada linha quebrada do título. */}
        <span className="box-decoration-clone bg-white px-2">{drop.title}</span>
      </Heading>

      <p className="relative mt-6 text-base leading-relaxed first-letter:float-left first-letter:mr-2 first-letter:mt-1 first-letter:font-display first-letter:text-6xl first-letter:font-bold first-letter:leading-[0.8] sm:text-lg">
        {drop.content}
      </p>

      <div className="relative mt-8 flex flex-col gap-3 sm:flex-row sm:justify-end">
        <ShareButton drop={drop} />
        <SaveButton drop={drop} />
      </div>
    </article>
  );
}

// ~200 palavras por minuto, arredondado para múltiplos de 5s.
function readingSeconds(text: string): number {
  const words = text.trim().split(/\s+/).length;
  return Math.max(5, Math.round(words / 3.3 / 5) * 5);
}

// Camada decorativa recortada no card: ícone gigante da categoria e retícula no canto.
function CardTexture({ Icon }: { Icon: LucideIcon }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div
        className="absolute -right-4 -top-4 size-44"
        style={{
          backgroundImage: "radial-gradient(rgba(0,0,0,0.28) 1.6px, transparent 1.8px)",
          backgroundSize: "10px 10px",
          maskImage: "radial-gradient(circle at top right, black 10%, transparent 70%)",
        }}
      />
      <Icon className="absolute -bottom-12 -right-10 size-64 -rotate-12 opacity-[0.13]" strokeWidth={1.5} />
    </div>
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
