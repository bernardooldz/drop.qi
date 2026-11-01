import type { Metadata } from "next";
import { VaultList } from "@/components/VaultList";

export const metadata: Metadata = {
  title: "Cofre — Drop.QI",
};

export default function VaultPage() {
  return (
    <main className="mx-auto w-full max-w-5xl px-4 pb-16 pt-12 sm:px-6">
      <div className="relative mb-12">
        <span className="inline-block -rotate-2 border-[3px] border-ink bg-category-history px-3 py-1 font-display text-xs font-bold uppercase tracking-wider shadow-brutal-sm">
          Guardado neste dispositivo
        </span>
        <h1 className="mt-4 font-display text-5xl font-bold tracking-tight sm:text-6xl">Seu Cofre</h1>
        <p className="mt-2 max-w-md text-ink/70">Os drops que você salvou ficam aqui, prontos para impressionar alguém no almoço.</p>
      </div>

      <VaultList />
    </main>
  );
}
