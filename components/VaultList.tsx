"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Trash2 } from "lucide-react";
import { CATEGORY_THEMES } from "@/lib/categories";
import { useHydrated } from "@/lib/local-store";
import { useVault } from "@/lib/vault";

const TILTS = ["-rotate-1", "rotate-1", "rotate-0", "-rotate-[0.5deg]"];

export function VaultList() {
  const vault = useVault();
  const hydrated = useHydrated();

  if (!hydrated) return <div className="min-h-64" />;

  if (vault.drops.length === 0) {
    return (
      <div className="flex flex-col items-center border-4 border-dashed border-ink/40 bg-white/60 px-6 py-12 text-center">
        <div className="w-32 motion-safe:animate-float">
          <Image src="/mascots/cerebro/cerebro-03-investigando.png" alt="" width={203} height={186} className="h-auto w-full" />
        </div>
        <h2 className="mt-4 font-display text-2xl font-bold">Seu cofre está vazio</h2>
        <p className="mt-1 max-w-xs text-ink/70">Toque em “Salvar no Cofre” num drop para guardar ele aqui.</p>
        <Link
          href="/"
          className="btn-brutal mt-6 inline-flex items-center gap-2 bg-category-science px-5 py-3 font-display font-bold uppercase"
        >
          Ver o drop de hoje
          <ArrowRight aria-hidden className="size-5" strokeWidth={2.5} />
        </Link>
      </div>
    );
  }

  return (
    <ul className="grid gap-8 sm:grid-cols-2">
      {vault.drops.map((drop, i) => {
        const Icon = CATEGORY_THEMES[drop.categoryId].icon;
        return (
          <li
            key={drop.id}
            style={{ backgroundColor: drop.themeColor }}
            className={`flex flex-col border-4 border-ink p-5 shadow-brutal transition-[translate,rotate] hover:-translate-y-1 hover:rotate-0 motion-safe:animate-[pop-in_0.35s_ease-out_both] ${TILTS[i % TILTS.length]}`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 border-[3px] border-ink bg-white px-2 py-0.5 font-display text-xs font-bold uppercase">
                <Icon aria-hidden className="size-3.5" strokeWidth={2.5} />
                {drop.categoryName}
              </span>
              <time className="font-display text-sm font-bold">{drop.id.replaceAll("-", "/")}</time>
            </div>
            <h2 className="mt-4 font-display text-2xl font-bold leading-tight">{drop.title}</h2>
            <p className="mt-2 flex-1 text-sm leading-relaxed">{drop.content}</p>
            <button
              type="button"
              onClick={() => vault.remove(drop.id)}
              aria-label={`Remover “${drop.title}” do Cofre`}
              className="btn-brutal-sm mt-5 inline-flex items-center gap-1.5 self-end bg-white px-3 py-1.5 font-display text-xs font-bold uppercase"
            >
              <Trash2 aria-hidden className="size-4" strokeWidth={2.5} />
              Remover
            </button>
          </li>
        );
      })}
    </ul>
  );
}
