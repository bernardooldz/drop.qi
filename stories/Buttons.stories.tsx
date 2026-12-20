import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useEffect } from "react";
import { SaveButton } from "@/components/SaveButton";
import { ShareButton } from "@/components/ShareButton";
import { ReactionProvider } from "@/components/StageReaction";
import { SAMPLE_DROPS } from "./fixtures";

const meta: Meta = {
  title: "Design System/Botões",
  parameters: {
    layout: "centered",
  },
};

export default meta;
type Story = StoryObj;

function ClearVaultDecorator({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    window.localStorage.setItem("dropqi:vault", "[]");
    window.dispatchEvent(new Event("dropqi:vault"));
  }, []);
  return <ReactionProvider>{children}</ReactionProvider>;
}

function SavedVaultDecorator({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    window.localStorage.setItem("dropqi:vault", JSON.stringify([SAMPLE_DROPS.science]));
    window.dispatchEvent(new Event("dropqi:vault"));
  }, []);
  return <ReactionProvider>{children}</ReactionProvider>;
}

export const SaveAndShareActions: Story = {
  name: "SaveButton + ShareButton (padrão)",
  decorators: [(Story) => <ClearVaultDecorator><Story /></ClearVaultDecorator>],
  render: () => (
    <div className="flex flex-wrap items-center gap-4">
      <ShareButton drop={SAMPLE_DROPS.science} />
      <SaveButton drop={SAMPLE_DROPS.science} />
    </div>
  ),
};

export const SaveButtonSaved: Story = {
  name: "SaveButton (salvo no Cofre)",
  decorators: [(Story) => <SavedVaultDecorator><Story /></SavedVaultDecorator>],
  render: () => <SaveButton drop={SAMPLE_DROPS.science} />,
};

export const BrutalPrimitives: Story = {
  name: "Classes .btn-brutal e .btn-brutal-sm",
  render: () => (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center gap-4">
        <button
          type="button"
          className="btn-brutal bg-white px-5 py-3 font-display text-sm font-bold uppercase"
        >
          Primário Branco
        </button>
        <button
          type="button"
          className="btn-brutal bg-ink px-5 py-3 font-display text-sm font-bold uppercase text-cream"
        >
          Primário Ink
        </button>
        <button
          type="button"
          className="btn-brutal bg-category-science px-5 py-3 font-display text-sm font-bold uppercase"
        >
          Ciência
        </button>
        <button
          type="button"
          className="btn-brutal bg-category-history px-5 py-3 font-display text-sm font-bold uppercase"
        >
          História
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          className="btn-brutal-sm bg-white px-3 py-1.5 font-display text-xs font-bold uppercase"
        >
          Compacto (.btn-brutal-sm)
        </button>
        <button
          type="button"
          className="btn-brutal-sm bg-category-nature px-3 py-1.5 font-display text-xs font-bold uppercase"
        >
          Natureza
        </button>
        <button
          type="button"
          className="btn-brutal-sm bg-category-pop px-3 py-1.5 font-display text-xs font-bold uppercase"
        >
          Cultura Pop
        </button>
        <button
          type="button"
          className="btn-brutal-sm bg-category-tech px-3 py-1.5 font-display text-xs font-bold uppercase"
        >
          Tech
        </button>
      </div>
    </div>
  ),
};
