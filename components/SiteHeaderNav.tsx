"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, CalendarDays } from "lucide-react";
import { StreakBadge } from "@/components/StreakBadge";
import { VaultLink } from "@/components/VaultLink";

export function SiteHeaderNav() {
  const pathname = usePathname();

  if (pathname === "/landingpage") {
    return (
      <nav aria-label="Navegação da landing page" className="flex items-center gap-3 sm:gap-5">
        <a
          href="#como-funciona"
          className="hidden font-display text-sm font-bold uppercase tracking-wide underline-offset-4 hover:underline md:inline"
        >
          Como funciona
        </a>
        <a
          href="#categorias"
          className="hidden font-display text-sm font-bold uppercase tracking-wide underline-offset-4 hover:underline md:inline"
        >
          Categorias
        </a>
        <Link
          href="/"
          className="btn-brutal-sm inline-flex items-center gap-1.5 bg-category-history px-3 py-1.5 font-display text-xs font-bold uppercase sm:text-sm"
        >
          Abrir o app
          <ArrowRight aria-hidden className="size-4" strokeWidth={2.5} />
        </Link>
      </nav>
    );
  }

  return (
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
  );
}
