import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { DropCard } from "@/components/DropCard";
import { DropStage } from "@/components/DropStage";
import { SAMPLE_DROPS } from "./fixtures";

const meta: Meta<typeof DropCard> = {
  title: "Design System/DropCard",
  component: DropCard,
  parameters: {
    layout: "centered",
  },
  decorators: [
    (Story) => (
      <div className="w-full max-w-xl py-6">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof DropCard>;

export const Science: Story = {
  name: "Categoria: Ciência & Espaço",
  args: { drop: SAMPLE_DROPS.science },
};

export const History: Story = {
  name: "Categoria: História Bizarra",
  args: { drop: SAMPLE_DROPS.history },
};

export const Nature: Story = {
  name: "Categoria: Natureza & Biologia",
  args: { drop: SAMPLE_DROPS.nature },
};

export const Pop: Story = {
  name: "Categoria: Cultura Pop",
  args: { drop: SAMPLE_DROPS.pop },
};

export const Tech: Story = {
  name: "Categoria: Tech & Invenções",
  args: { drop: SAMPLE_DROPS.tech },
};

export const Christmas: Story = {
  name: "Sazonal: Especial de Natal",
  args: { drop: SAMPLE_DROPS.christmas },
};

export const NewYear: Story = {
  name: "Sazonal: Especial de Ano Novo",
  args: { drop: SAMPLE_DROPS.newYear },
};

export const ModalVariant: Story = {
  name: "Variante Modal (sem selo Hoje)",
  args: {
    drop: SAMPLE_DROPS.science,
    showTodayBadge: false,
    headingLevel: "h2",
  },
};

export const StageChristmas: StoryObj<typeof DropStage> = {
  name: "Palco Sazonal: Natal (com mascotes e neve)",
  parameters: { layout: "fullscreen" },
  decorators: [
    (Story) => (
      <div className="flex min-h-[680px] w-full items-center justify-center overflow-hidden bg-cream px-6 py-16">
        <Story />
      </div>
    ),
  ],
  render: () => <DropStage drop={SAMPLE_DROPS.christmas} />,
};

export const StageNewYear: StoryObj<typeof DropStage> = {
  name: "Palco Sazonal: Ano Novo (com mascotes e fogos)",
  parameters: { layout: "fullscreen" },
  decorators: [
    (Story) => (
      <div className="flex min-h-[680px] w-full items-center justify-center overflow-hidden bg-cream px-6 py-16">
        <Story />
      </div>
    ),
  ],
  render: () => <DropStage drop={SAMPLE_DROPS.newYear} />,
};
