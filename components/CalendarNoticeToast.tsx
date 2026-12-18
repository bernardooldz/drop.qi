"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { X } from "lucide-react";

type NoticeKind = "passado" | "futuro";

const DEFAULT_MASCOT = {
  src: "/mascots/cerebro/cerebro-05-acenando.png",
  width: 233,
  height: 190,
  positionClass: "-top-18 right-3 w-24 sm:-top-20 sm:right-6 sm:w-28",
};

const NOTICES: Record<
  NoticeKind,
  {
    text: string;
    bgClass: string;
    mascot: { src: string; width: number; height: number; positionClass: string };
  }
> = {
  passado: {
    text: "Ei, nessa época eu ainda era das cavernas! Começamos em nov/2026.",
    bgClass: "bg-category-history",
    mascot: {
      src: "/mascots/cerebro/cerebro-06-passado.png",
      width: 360,
      height: 335,
      positionClass: "-top-21 right-3 w-24 sm:-top-24 sm:right-6 sm:w-28",
    },
  },
  futuro: {
    text: "Calma, viajante! Sem spoilers do futuro por aqui.",
    bgClass: "bg-category-science",
    mascot: {
      src: "/mascots/cerebro/cerebro-07-futuro.png",
      width: 360,
      height: 287,
      positionClass: "-top-19 right-3 w-26 sm:-top-22 sm:right-6 sm:w-30",
    },
  },
};

const AUTO_DISMISS_MS = 7500;

export function CalendarNoticeToast() {
  const [notice, setNotice] = useState<NoticeKind | null>(null);

  useEffect(() => {
    const param = new URLSearchParams(window.location.search).get("aviso");
    if (param !== "passado" && param !== "futuro") return;

    setNotice(param);
    // Limpa o query param para não repetir a reação se o usuário recarregar a página.
    window.history.replaceState(null, "", window.location.pathname);

    const timer = window.setTimeout(() => setNotice(null), AUTO_DISMISS_MS);
    return () => window.clearTimeout(timer);
  }, []);

  const active = notice ? NOTICES[notice] : null;
  const mascot = active ? active.mascot : DEFAULT_MASCOT;

  return (
    <>
      {active && (
        <div
          role="status"
          aria-live="polite"
          className="absolute -top-21 right-28 z-20 sm:-top-22 sm:right-36"
        >
          <div
            className={`relative flex max-w-[13.5rem] -rotate-2 items-start gap-2 border-[3px] border-ink px-3 py-2 font-display text-xs font-bold leading-snug shadow-brutal-sm motion-safe:animate-[pop-in_0.3s_ease-out_both] sm:max-w-xs sm:text-sm ${active.bgClass}`}
          >
            <span>{active.text}</span>
            <button
              type="button"
              onClick={() => setNotice(null)}
              aria-label="Fechar aviso"
              className="-mr-1 -mt-0.5 inline-flex size-5 shrink-0 cursor-pointer items-center justify-center text-ink/70 hover:text-ink focus-visible:outline-2 focus-visible:outline-ink"
            >
              <X aria-hidden className="size-3.5" strokeWidth={3} />
            </button>

            {/* Pontinha do balão apontando para o mascote à direita. */}
            <span
              aria-hidden
              className={`absolute -right-2 top-1/2 size-3.5 -translate-y-1/2 rotate-45 border-r-[3px] border-t-[3px] border-ink ${active.bgClass}`}
            />
          </div>
        </div>
      )}

      {/* Mascote espiando por cima da borda do calendário — troca de pose ao reagir a passado/futuro. */}
      <div className={`pointer-events-none absolute ${mascot.positionClass}`}>
        <div
          key={notice ?? "idle"}
          className={notice ? "motion-safe:animate-[pop-in_0.35s_ease-out_both]" : "motion-safe:animate-breathe"}
        >
          <Image src={mascot.src} alt="" width={mascot.width} height={mascot.height} className="h-auto w-full" />
        </div>
      </div>
    </>
  );
}
