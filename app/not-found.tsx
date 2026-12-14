import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Compass, Sparkles } from "lucide-react";

export const metadata: Metadata = {
  title: "Página não encontrada",
  description: "Esse drop se perdeu no caminho. Volte para a curiosidade do dia.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-col items-center px-4 pb-16 pt-14 sm:px-6 lg:pt-20">
      {/* Mobile: mascotes "espiam" por cima do card. Desktop: ficam nas laterais. */}
      <div className="relative mt-20 w-full max-w-xl lg:mt-0">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-24 left-2 w-20 sm:w-24 lg:-left-44 lg:top-1/2 lg:w-36 lg:-translate-y-1/2"
        >
          <div className="motion-safe:animate-float">
            <Image
              src="/mascots/explorador/explorador-03-investigando.png"
              alt=""
              width={187}
              height={263}
              sizes="(min-width: 1024px) 144px, 96px"
              className="h-auto w-full"
            />
          </div>
        </div>

        <div
          aria-hidden
          className="pointer-events-none absolute -top-20 right-2 w-24 sm:w-28 lg:-right-44 lg:top-1/2 lg:w-40 lg:-translate-y-1/2"
        >
          <div className="motion-safe:animate-float-delayed">
            <Image
              src="/mascots/mumia/mumia-05-investigando-mapa.png"
              alt=""
              width={303}
              height={240}
              sizes="(min-width: 1024px) 160px, 112px"
              className="h-auto w-full"
            />
          </div>
        </div>

        {/* Pilha de folhas atrás do card, seguindo o padrão do DropStage. */}
        <div aria-hidden className="absolute inset-0 hidden sm:block">
          <div className="absolute inset-0 translate-x-4 translate-y-3 rotate-[4deg] border-4 border-ink bg-cream shadow-brutal" />
          <div className="absolute inset-0 -translate-x-3 translate-y-2 rotate-[-3deg] border-4 border-ink bg-category-history opacity-60 saturate-50" />
        </div>

        <section className="relative w-full border-4 border-ink bg-category-history p-6 pt-8 shadow-brutal-lg motion-safe:animate-drop-in sm:-rotate-1 sm:p-8 sm:pt-10">
          {/* Fita adesiva "segurando" o card. */}
          <div
            aria-hidden
            className="absolute -top-4 left-1/2 h-8 w-28 -translate-x-1/2 rotate-[-4deg] border-2 border-ink/15 bg-white/70"
          />

          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-1.5 border-[3px] border-ink bg-white px-3 py-1 font-display text-xs font-bold uppercase tracking-wide shadow-brutal-sm">
              <Compass aria-hidden className="size-4" strokeWidth={2.5} />
              Erro 404
            </span>
            <p className="inline-flex -rotate-2 items-center gap-1.5 bg-ink px-2 py-1 font-display text-[11px] font-bold uppercase tracking-[0.2em] text-cream">
              <Sparkles aria-hidden className="size-3.5" strokeWidth={2.5} />
              Fora do mapa
            </p>
          </div>

          <h1 className="mt-6 font-display text-3xl font-bold leading-[1.3] tracking-tight sm:text-4xl sm:leading-[1.2]">
            <span className="box-decoration-clone bg-white px-2">Esse drop se perdeu no caminho</span>
          </h1>

          <p className="mt-5 text-base leading-relaxed sm:text-lg">
            Procuramos com lupa e mapa, mas a página que você tentou acessar não existe ou mudou de lugar.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/"
              className="btn-brutal inline-flex items-center justify-center gap-2 bg-white px-5 py-3 font-display text-sm font-bold uppercase sm:text-base"
            >
              <ArrowLeft aria-hidden className="size-5" strokeWidth={2.5} />
              Voltar ao drop do dia
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
