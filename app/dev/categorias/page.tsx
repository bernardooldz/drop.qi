// Rota temporária de pré-visualização: um card por categoria. Remover quando os dados reais entrarem.
import { notFound } from "next/navigation";
import { DropStage } from "@/components/DropStage";
import { CATEGORY_THEMES } from "@/lib/categories";
import { getMockDropNumber, toDropId } from "@/lib/mock-drops";
import type { DropCategory } from "@/types/drop";

export default function CategoriesPreviewPage() {
  if (process.env.NODE_ENV === "production") notFound();

  const today = new Date();
  const id = toDropId(today);
  const dropNumber = getMockDropNumber(today);
  const categories = Object.keys(CATEGORY_THEMES) as DropCategory[];

  return (
    <main className="mx-auto flex w-full max-w-5xl flex-col items-center gap-32 px-4 py-28 sm:px-6">
      {categories.map((categoryId) => {
        const theme = CATEGORY_THEMES[categoryId];
        return (
          <DropStage
            key={categoryId}
            dropNumber={dropNumber}
            drop={{
              id,
              categoryId,
              categoryName: theme.name,
              themeColor: theme.color,
              title: `Pré-visualização: ${theme.name}`,
              content: "Texto de exemplo para conferir cor do card, badge e mascotes desta categoria.",
            }}
          />
        );
      })}
    </main>
  );
}
