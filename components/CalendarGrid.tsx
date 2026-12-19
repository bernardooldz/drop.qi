"use client";

import Image from "next/image";
import { useRef, useState, type CSSProperties } from "react";
import { Lock, X } from "lucide-react";
import { DropCard } from "@/components/DropCard";
import { SeasonalEffect } from "@/components/SeasonalEffect";
import { formatDropDate } from "@/lib/dates";
import { resolveDropTheme } from "@/lib/events";
import { useHydrated } from "@/lib/local-store";
import { useVisits } from "@/lib/visits";
import type { DailyDrop } from "@/types/drop";

export interface CalendarDayData {
  day: number;
  dateKey: string;
  drop?: DailyDrop;
  isCurrent: boolean;
  isFuture: boolean;
}

interface CalendarGridProps {
  leadingBlanks: number;
  totalDays: number;
  days: CalendarDayData[];
}

type DayState = "future" | "empty" | "pending" | "current" | "seen" | "missed" | "archive";

const WEEKDAYS = ["D", "S", "T", "Q", "Q", "S", "S"];

// Inclinação "de figurinha colada à mão", fixa por dia para não mudar a cada render.
const TILTS = ["-2deg", "1.5deg", "-1deg", "2deg", "0deg", "-1.5deg", "1deg"];

// Listras diagonais para dias perdidos ou ainda bloqueados.
const HATCH = "repeating-linear-gradient(135deg, rgba(0,0,0,0.07) 0 4px, transparent 4px 9px)";

export function CalendarGrid({ leadingBlanks, totalDays, days }: CalendarGridProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState<DailyDrop | null>(null);
  const hydrated = useHydrated();
  const visits = useVisits();
  const visited = new Set(visits);
  // Chaves YYYY-MM-DD ordenam como texto: o menor é a primeira visita.
  const firstVisit = visits.length > 0 ? visits.reduce((min, key) => (key < min ? key : min)) : null;

  function stateOf({ dateKey, drop, isCurrent, isFuture }: CalendarDayData): DayState {
    if (isFuture) return "future";
    if (!drop) return "empty";
    if (isCurrent) return "current";
    // Antes de ler as visitas não dá para saber se foi visto: neutro em vez de piscar "perdido".
    if (!hydrated) return "pending";
    if (visited.has(dateKey)) return "seen";
    // Antes de a pessoa conhecer o app não existe "perdido": o dia fica só como arquivo para ler.
    return firstVisit && dateKey >= firstVisit ? "missed" : "archive";
  }

  const seenCount = hydrated ? days.filter((data) => data.drop && (data.isCurrent || visited.has(data.dateKey))).length : 0;

  function open(drop: DailyDrop) {
    setSelected(drop);
    dialogRef.current?.showModal();
  }

  return (
    <>
      <div className="mt-3 flex items-center gap-3">
        <div
          role="progressbar"
          aria-label="Drops vistos no mês"
          aria-valuenow={seenCount}
          aria-valuemin={0}
          aria-valuemax={totalDays}
          className="h-4 flex-1 border-[3px] border-ink bg-cream"
        >
          <div style={{ width: `${(seenCount / totalDays) * 100}%` }} className="h-full bg-ink transition-[width] duration-500" />
        </div>
        <span className="shrink-0 font-display text-sm font-bold">
          {hydrated ? seenCount : "–"}/{totalDays} vistos
        </span>
      </div>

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
          <CalendarDay key={data.day} day={data.day} drop={data.drop} state={stateOf(data)} onOpen={open} />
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
  const theme = resolveDropTheme(drop);
  const peeker = theme.mascots[0].poses?.idle;

  return (
    <>
      {theme.effect && <SeasonalEffect effect={theme.effect} />}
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
        <DropCard drop={drop} showTodayBadge={false} headingLevel="h2" />
      </div>
    </>
  );
}

interface CalendarDayProps {
  day: number;
  drop?: DailyDrop;
  state: DayState;
  onOpen: (drop: DailyDrop) => void;
}

// Figurinha "levanta" no hover e afunda no clique, como os botões.
const PRESSABLE =
  "cursor-pointer transition-[translate,box-shadow] duration-100 hover:-translate-y-1 hover:shadow-brutal-sm active:translate-y-0 active:shadow-none focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-ink";

const NUMBER = "absolute left-1 top-0.5 font-display text-xs font-bold sm:left-1.5 sm:text-sm";

function CalendarDay({ day, drop, state, onOpen }: CalendarDayProps) {
  const tilt = TILTS[day % TILTS.length];

  if (state === "future") {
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

  if (state === "empty" || state === "pending" || !drop) {
    return (
      <div
        aria-label={state === "pending" ? `Dia ${day}` : `Dia ${day}, sem drop`}
        className="relative aspect-square border-2 border-ink/30 bg-white/70 text-ink/40"
      >
        <span className={NUMBER}>{day}</span>
      </div>
    );
  }

  const theme = resolveDropTheme(drop);
  const Icon = theme.icon;
  const tile = theme.calendarTile;
  const label = formatDropDate(drop.id);
  const tileStyle: CSSProperties = tile
    ? ({
        backgroundColor: drop.themeColor,
        backgroundImage: tile.backgroundImage,
        "--event-glow": tile.glowColor,
      } as CSSProperties)
    : { backgroundColor: drop.themeColor };

  if (state === "missed") {
    return (
      <button
        type="button"
        onClick={() => onOpen(drop)}
        aria-label={`${label}: drop perdido, ${drop.categoryName}. Abrir drop`}
        style={{ backgroundImage: HATCH, rotate: tilt }}
        className={`relative aspect-square border-2 border-ink bg-white ${PRESSABLE}`}
      >
        <span className={NUMBER}>{day}</span>
        <span
          aria-hidden
          className="absolute bottom-0 right-1 font-display text-base font-bold leading-none text-ink/40 sm:bottom-0.5 sm:right-1.5 sm:text-2xl"
        >
          ×
        </span>
      </button>
    );
  }

  if (state === "current") {
    return (
      <button
        type="button"
        onClick={() => onOpen(drop)}
        aria-label={`${label}, drop atual: ${drop.categoryName}. Abrir drop`}
        aria-current="date"
        style={tileStyle}
        className={`relative z-10 flex aspect-square flex-col items-center justify-center border-4 border-ink ${
          tile ? "calendar-event-glow" : "shadow-brutal-sm motion-safe:animate-breathe"
        } ${PRESSABLE}`}
      >
        <span
          className={`mt-1 flex flex-col items-center justify-center sm:mt-0 ${
            tile ? "rounded-sm border-2 border-ink bg-white/95 px-1.5 py-0.5" : ""
          }`}
        >
          <span className="font-display text-base font-bold leading-none sm:text-xl">{day}</span>
          <Icon aria-hidden className="mt-0.5 hidden size-4 sm:block" strokeWidth={2.5} />
        </span>
        <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 -rotate-6 whitespace-nowrap border-2 border-ink bg-category-history px-1 font-display text-[8px] font-bold uppercase leading-tight sm:-top-3 sm:text-[10px]">
          Hoje
        </span>
      </button>
    );
  }

  const isArchive = state === "archive";

  return (
    <button
      type="button"
      onClick={() => onOpen(drop)}
      aria-label={`${label}: ${drop.categoryName}${isArchive ? ", antes da sua primeira visita" : ""}. Abrir drop`}
      style={{ ...tileStyle, rotate: tilt }}
      className={`relative aspect-square border-2 border-ink ${
        tile ? "z-[1] calendar-event-glow" : "shadow-[2px_2px_0_0_rgba(0,0,0,1)]"
      } ${PRESSABLE} ${isArchive ? "opacity-45 hover:opacity-100" : ""}`}
    >
      <span
        className={
          tile
            ? "absolute left-1 top-1 border border-ink bg-white/95 px-1 font-display text-[11px] font-bold leading-tight sm:left-1.5 sm:top-1.5 sm:text-xs"
            : NUMBER
        }
      >
        {day}
      </span>
      <Icon
        aria-hidden
        className={
          tile
            ? "absolute bottom-1 right-1 size-4 border border-ink bg-white/95 p-0.5 sm:bottom-1.5 sm:right-1.5 sm:size-5"
            : "absolute bottom-1 right-1 size-3 sm:bottom-1.5 sm:right-1.5 sm:size-4"
        }
        strokeWidth={2.5}
      />
    </button>
  );
}
