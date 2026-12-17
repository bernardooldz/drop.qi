"use client";

import { isTodayDateKey } from "@/lib/dates";
import { useHydrated } from "@/lib/local-store";

// Estrela de 16 pontas gerada em polar: raio alterna entre ponta (48) e vale (38).
const STAR_POINTS = Array.from({ length: 32 }, (_, i) => {
  const angle = (Math.PI * i) / 16;
  const radius = i % 2 === 0 ? 48 : 38;
  return `${50 + radius * Math.cos(angle)},${50 + radius * Math.sin(angle)}`;
}).join(" ");

// Avaliado no cliente: a página é estática (revalidate 24h) e entre 00:00 e 06:00 BRT
// o HTML cacheado do dia anterior não pode exibir "Hoje!" para o drop de ontem.
export function TodaySticker({ dateKey }: { dateKey: string }) {
  const hydrated = useHydrated();
  if (!hydrated || !isTodayDateKey(dateKey)) return null;

  return (
    // Abaixo de lg os mascotes ocupam os cantos de cima; o selo vai para o canto inferior esquerdo.
    <div className="absolute -bottom-14 -left-3 z-10 size-20 -rotate-12 lg:-right-8 lg:-top-12 lg:bottom-auto lg:left-auto lg:size-24 lg:rotate-12 motion-safe:animate-pop-in">
      <svg aria-hidden viewBox="0 0 100 100" className="absolute inset-0 size-full motion-safe:animate-spin-slow">
        <polygon points={STAR_POINTS} fill="#ffde59" stroke="#000" strokeWidth="4" strokeLinejoin="round" />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center font-display text-sm font-bold uppercase sm:text-base">
        Hoje!
      </span>
    </div>
  );
}
