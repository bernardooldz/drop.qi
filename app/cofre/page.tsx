import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { VaultList } from "@/components/VaultList";

export const metadata: Metadata = {
  title: "Cofre",
  description: "Os drops que você salvou neste dispositivo.",
  // Conteúdo só existe no navegador de cada pessoa: nada para o Google indexar.
  robots: { index: false, follow: true },
};

export default function VaultPage() {
  return (
    <main className="mx-auto w-full max-w-5xl px-4 pb-16 pt-8 sm:px-6">
      <PageHeader
        kicker="Guardado neste dispositivo"
        kickerColor="bg-category-history"
        title="Seu Cofre"
        description="Os drops que você salvou ficam aqui, prontos para impressionar alguém no almoço."
      />
      <VaultList />
    </main>
  );
}
