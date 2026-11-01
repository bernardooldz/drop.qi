"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { Lock, X } from "lucide-react";
import { DropCard } from "@/components/DropCard";
import { CATEGORY_THEMES } from "@/lib/categories";
import type { DailyDrop } from "@/types/drop";

export interface CalendarDayData {
  day: number;
  drop?: DailyDrop;
  isToday: boolean;
  isFuture: boolean;
}

interface CalendarGridProps {
  leadingBlanks: number;
  days: CalendarDayData[];
}

const WEEKDAYS = ["D", "S", "T", "Q", "Q", "S", "S"];

// Inclinação "de figurinha colada à mão", fixa por dia para não mudar a cada render.
const TILTS = ["-2deg", "1.5deg", "-1deg", "2deg", "0deg", "-1.5deg", "1deg"];

// Listras diagonais para dias sem drop (perdidos ou ainda bloqueados).
const HATCH = "repeating-linear-gradient(135deg, rgba(0,0,0,0.07) 0 4px, transparent 4px 9px)";

export function CalendarGrid({ leadingBlanks, days }: CalendarGridProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState<DailyDrop | null>(null);

  function open(drop: DailyDrop) {
    setSelected(drop);
    dialogRef.current?.showModal();
  }

  return (
    <>
      <div className="mt-5 grid grid-cols-7 gap-1.5 sm:gap-2.5">
        {WEEKDAYS.map((weekday, i) => (
          <div
            key={i}
            aria-hidden
            className="bg-ink py-1 text-center font-display text-[10px] font-bold text-cream sm:text-xs"
          >
            {weekday}
          </div>
        ))}

        {Array.from({ length: leadingBlanks }, (_, i) => (
          <div key={`blank-${i}`} aria-hidden />
        ))}

        {days.map((data) => (
          <CalendarDay key={data.day} {...data} onOpen={open} />
        ))}
      </div>

      <dialog
        ref={dialogRef}
        aria-label={selected ? `Drop de ${selected.id.replaceAll("-", "/")}` : undefined}
        onClose={() => setSelected(null)}
        // Clique no backdrop chega com target = o próprio <dialog>.
        onClick={(event) => event.target === event.currentTarget && dialogRef.current?.close()}
        className="m-auto w-[min(36rem,calc(100%-2rem))] overflow-visible bg-transparent p-0 backdrop:bg-ink/75 backdrop:backdrop-blur-sm"
      >
        {selected && <DropModalContent drop={selected} onClose={() => dialogRef.current?.close()} />}
      </dialog>
    </>
  );
}

function DropModalContent({ drop, onClose }: { drop: DailyDrop; onClose: () => void }) {
  const peeker = CATEGORY_THEMES[drop.categoryId].mascots[0].poses?.idle;

  return (
    <div className="relative pt-20 motion-safe:animate-drop-in">
      {peeker && (
        <div className="pointer-events-none absolute left-6 top-1 aspect-[3/4] w-20 motion-safe:animate-float">
          <Image src={peeker} alt="" fill sizes="80px" className="object-contain" />
        </div>
      )}
      <button
        type="button"
        onClick={onClose}
        autoFocus
        className="btn-brutal-sm absolute right-1 top-8 inline-flex items-center gap-1 bg-white px-2 py-1 font-display text-sm font-bold uppercase"
      >
        <X aria-hidden className="size-4" strokeWidth={3} />
        Fechar
      </button>
      <DropCard drop={drop} isToday={false} headingLevel="h2" />
    </div>
  );
}

interface CalendarDayProps extends CalendarDayData {
  onOpen: (drop: DailyDrop) => void;
}

function CalendarDay({ day, drop, isToday, isFuture, onOpen }: CalendarDayProps) {
  if (isFuture) {
    return (
      <div
        aria-label={`Dia ${day}, bloqueado`}
        style={{ backgroundImage: HATCH }}
        className="relative flex aspect-square items-center justify-center border-2 border-dashed border-ink/25 text-ink/25"
      >
        {/* Mobile: só o número (a célula é pequena demais para os dois). */}
        <span className="font-display text-xs font-bold sm:absolute sm:left-1.5 sm:top-0.5">{day}</span>
        <Lock aria-hidden className="hidden size-4 sm:block" strokeWidth={2.5} />
      </div>
    );
  }

  if (!drop) {
    return (
      <div
        aria-label={`Dia ${day}, drop perdido`}
        style={{ backgroundImage: HATCH, rotate: TILTS[day % TILTS.length] }}
        className="relative aspect-square border-2 border-ink bg-white"
      >
        <span className="absolute left-1 top-0.5 font-display text-xs font-bold sm:left-1.5 sm:text-sm">{day}</span>
        <span
          aria-hidden
          className="absolute bottom-0 right-1 font-display text-base font-bold leading-none text-ink/40 sm:bottom-0.5 sm:right-1.5 sm:text-2xl"
        >
          ×
        </span>
      </div>
    );
  }

  const Icon = CATEGORY_THEMES[drop.categoryId].icon;
  // Figurinha "levanta" no hover e afunda no clique, como os botões.
  const pressable =
    "cursor-pointer transition-[translate,box-shadow] duration-100 hover:-translate-y-1 hover:shadow-brutal-sm active:translate-y-0 active:shadow-none focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-ink";

  if (isToday) {
    return (
      <button
        type="button"
        onClick={() => onOpen(drop)}
        aria-label={`Hoje, dia ${day}: ${drop.categoryName}. Abrir drop`}
        aria-current="date"
        style={{ backgroundColor: drop.themeColor }}
        className={`relative z-10 flex aspect-square flex-col items-center justify-center border-4 border-ink shadow-brutal-sm motion-safe:animate-breathe ${pressable}`}
      >
        <span className="mt-1 font-display text-base font-bold leading-none sm:mt-0 sm:text-xl">{day}</span>
        <Icon aria-hidden className="mt-0.5 hidden size-4 sm:block" strokeWidth={2.5} />
        <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 -rotate-6 whitespace-nowrap border-2 border-ink bg-category-history px-1 font-display text-[8px] font-bold uppercase leading-tight sm:-top-3 sm:text-[10px]">
          Hoje
        </span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={() => onOpen(drop)}
      aria-label={`Dia ${day}: ${drop.categoryName}. Abrir drop`}
      style={{ backgroundColor: drop.themeColor, rotate: TILTS[day % TILTS.length] }}
      className={`relative aspect-square border-2 border-ink shadow-[2px_2px_0_0_rgba(0,0,0,1)] ${pressable}`}
    >
      <span className="absolute left-1 top-0.5 font-display text-xs font-bold sm:left-1.5 sm:text-sm">{day}</span>
      <Icon aria-hidden className="absolute bottom-1 right-1 size-3 sm:bottom-1.5 sm:right-1.5 sm:size-4" strokeWidth={2.5} />
    </button>
  );
}
