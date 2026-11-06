"use client";

import Link from "next/link";
import { Archive } from "lucide-react";
import { useVault } from "@/lib/vault";

export function VaultLink() {
  const { drops } = useVault();

  return (
    <Link
      href="/cofre"
      aria-label={`Cofre, ${drops.length} drops salvos`}
      className="btn-brutal-sm relative inline-flex items-center gap-1.5 bg-white px-2 py-1.5 font-display text-sm font-bold uppercase sm:px-3"
    >
      <Archive aria-hidden className="size-4" strokeWidth={2.5} />
      {/* Mobile: só o ícone, para caber com sequência e calendário no cabeçalho. */}
      <span className="hidden sm:inline">Cofre</span>
      {drops.length > 0 && (
        <span
          aria-hidden
          // key remonta o contador para o "pop" tocar a cada novo salvo.
          key={drops.length}
          className="absolute -right-2.5 -top-2.5 flex size-6 items-center justify-center rounded-full border-2 border-ink bg-category-pop text-xs motion-safe:animate-[pop-in_0.3s_ease-out_both]"
        >
          {drops.length}
        </span>
      )}
    </Link>
  );
}
