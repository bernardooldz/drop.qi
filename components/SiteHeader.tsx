import Image from "next/image";
import Link from "next/link";
import { CalendarDays } from "lucide-react";
import { Marquee } from "@/components/Marquee";
import { StreakBadge } from "@/components/StreakBadge";
import { VaultLink } from "@/components/VaultLink";

export function SiteHeader() {
  return (
    <>
      <Marquee />
      <header className="mx-auto flex w-full max-w-5xl items-center justify-between gap-3 px-4 pt-5 sm:px-6 sm:pt-6">
        <Link href="/" aria-label="Drop.QI, início" className="transition-transform hover:-rotate-2">
          <Image
            src="/logo/drop-qi-horizontal-sem-slogan.png"
            alt="Drop.QI"
            width={769}
            height={308}
            priority
            sizes="(min-width: 640px) 192px, 128px"
            className="h-auto w-32 sm:w-48"
          />
        </Link>
        <div className="flex items-center gap-2 sm:gap-3">
          <StreakBadge />
          <Link
            href="/calendario"
            aria-label="Calendário"
            className="btn-brutal-sm inline-flex items-center gap-1.5 bg-white px-2 py-1.5 font-display text-sm font-bold uppercase sm:px-3"
          >
            <CalendarDays aria-hidden className="size-4" strokeWidth={2.5} />
            <span className="hidden sm:inline">Calendário</span>
          </Link>
          <VaultLink />
        </div>
      </header>
    </>
  );
}
