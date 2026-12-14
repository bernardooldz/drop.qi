"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { AlertTriangle, Cpu, Home, RotateCcw } from "lucide-react";

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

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
              src="/mascots/programador/programador-03-programando.png"
              alt=""
              width={188}
              height={259}
              sizes="(min-width: 1024px) 144px, 96px"
              className="h-auto w-full"
            />
          </div>
        </div>

        <div
          aria-hidden
          className="pointer-events-none absolute -top-24 right-2 w-20 sm:w-24 lg:-right-44 lg:top-1/2 lg:w-36 lg:-translate-y-1/2"
        >
          <div className="motion-safe:animate-float-delayed">
            <Image
              src="/mascots/robo/robo-03-programando.png"
              alt=""
              width={199}
              height={262}
              sizes="(min-width: 1024px) 144px, 96px"
              className="h-auto w-full"
            />
          </div>
        </div>

        {/* Pilha de folhas atrás do card, seguindo o padrão do DropStage. */}
        <div aria-hidden className="absolute inset-0 hidden sm:block">
          <div className="absolute inset-0 translate-x-4 translate-y-3 rotate-[4deg] border-4 border-ink bg-cream shadow-brutal" />
          <div className="absolute inset-0 -translate-x-3 translate-y-2 rotate-[-3deg] border-4 border-ink bg-category-tech opacity-60 saturate-50" />
        </div>

        <section
          role="alert"
          className="relative w-full border-4 border-ink bg-category-tech p-6 pt-8 shadow-brutal-lg motion-safe:animate-drop-in sm:-rotate-1 sm:p-8 sm:pt-10"
        >
          {/* Fita adesiva "segurando" o card. */}
          <div
            aria-hidden
            className="absolute -top-4 left-1/2 h-8 w-28 -translate-x-1/2 rotate-[-4deg] border-2 border-ink/15 bg-white/70"
          />

          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-1.5 border-[3px] border-ink bg-white px-3 py-1 font-display text-xs font-bold uppercase tracking-wide shadow-brutal-sm">
              <AlertTriangle aria-hidden className="size-4" strokeWidth={2.5} />
              Algo deu errado
            </span>
            <p className="inline-flex -rotate-2 items-center gap-1.5 bg-ink px-2 py-1 font-display text-[11px] font-bold uppercase tracking-[0.2em] text-cream">
              <Cpu aria-hidden className="size-3.5" strokeWidth={2.5} />
              Bug ou feature?
            </p>
          </div>

          <h1 className="mt-6 font-display text-3xl font-bold leading-[1.3] tracking-tight sm:text-4xl sm:leading-[1.2]">
            <span className="box-decoration-clone bg-white px-2">Ops! Ocorreu um curto-circuito</span>
          </h1>

          <p className="mt-5 text-base leading-relaxed sm:text-lg">
            Não conseguimos carregar esta página agora. Você pode tentar novamente ou voltar para a página inicial.
          </p>

          {error.digest && (
            <p className="mt-4 inline-block border-2 border-ink bg-cream px-2.5 py-1 font-display text-xs font-bold uppercase tracking-wider">
              Código: {error.digest}
            </p>
          )}

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={reset}
              className="btn-brutal inline-flex cursor-pointer items-center justify-center gap-2 bg-white px-5 py-3 font-display text-sm font-bold uppercase sm:text-base"
            >
              <RotateCcw aria-hidden className="size-5" strokeWidth={2.5} />
              Tentar novamente
            </button>
            <Link
              href="/"
              className="btn-brutal inline-flex items-center justify-center gap-2 bg-cream px-5 py-3 font-display text-sm font-bold uppercase sm:text-base"
            >
              <Home aria-hidden className="size-5" strokeWidth={2.5} />
              Ir para a home
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
