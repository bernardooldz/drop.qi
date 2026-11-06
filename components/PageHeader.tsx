import Link from "next/link";
import { ArrowLeft } from "lucide-react";

interface PageHeaderProps {
  kicker: string;
  title: string;
  description: string;
  // Classe de cor do selo acima do título (ex.: "bg-category-history").
  kickerColor: string;
}

// Cabeçalho das páginas internas (Cofre, Calendário): voltar para o drop do dia + título.
export function PageHeader({ kicker, title, description, kickerColor }: PageHeaderProps) {
  return (
    <div className="mb-12">
      <Link
        href="/"
        className="btn-brutal-sm inline-flex items-center gap-1.5 bg-white px-3 py-1.5 font-display text-sm font-bold uppercase"
      >
        <ArrowLeft aria-hidden className="size-4" strokeWidth={3} />
        Voltar
      </Link>

      <span
        className={`mt-10 block w-fit -rotate-2 border-[3px] border-ink px-3 py-1 font-display text-xs font-bold uppercase tracking-wider shadow-brutal-sm ${kickerColor}`}
      >
        {kicker}
      </span>
      <h1 className="mt-4 font-display text-5xl font-bold tracking-tight sm:text-6xl">{title}</h1>
      <p className="mt-2 max-w-md text-ink/70">{description}</p>
    </div>
  );
}
