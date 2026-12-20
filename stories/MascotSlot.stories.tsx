import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { MascotSlot } from "@/components/MascotSlot";
import { ReactionProvider, useStageReaction } from "@/components/StageReaction";
import { CATEGORY_THEMES, type Mascot } from "@/lib/categories";
import { SEASONAL_EVENTS } from "@/lib/events";

const meta: Meta<typeof MascotSlot> = {
  title: "Design System/MascotSlot",
  component: MascotSlot,
  parameters: {
    layout: "centered",
  },
};

export default meta;
type Story = StoryObj<typeof MascotSlot>;

function InteractiveMascotStage({ mascot }: { mascot: Mascot }) {
  const { pose, celebrate } = useStageReaction();
  return (
    <div className="flex flex-col items-center gap-6">
      <div className="relative h-56 w-48 border-4 border-ink bg-white shadow-brutal">
        <MascotSlot
          mascot={mascot}
          animation="motion-safe:animate-float"
          className="inset-x-4 top-4 w-36"
        />
      </div>
      <div className="flex items-center gap-3">
        <span className="border-2 border-ink bg-cream px-3 py-1 font-display text-xs font-bold uppercase">
          Pose atual: {pose}
        </span>
        <button
          type="button"
          onClick={celebrate}
          className="btn-brutal-sm bg-category-history px-3 py-1.5 font-display text-xs font-bold uppercase"
        >
          Celebrar!
        </button>
      </div>
    </div>
  );
}

export const InteractiveCycle: Story = {
  name: "Ciclo automático + Celebração",
  render: () => (
    <ReactionProvider>
      <InteractiveMascotStage mascot={CATEGORY_THEMES.science.mascots[0]} />
    </ReactionProvider>
  ),
};

export const CategoryMascots: Story = {
  name: "Mascotes das 5 categorias",
  render: () => (
    <ReactionProvider>
      <div className="grid grid-cols-2 gap-6 sm:grid-cols-5">
        {Object.values(CATEGORY_THEMES).map((theme) => (
          <div key={theme.name} className="flex flex-col items-center gap-2">
            <div
              style={{ backgroundColor: theme.color }}
              className="relative h-44 w-36 border-4 border-ink shadow-brutal-sm"
            >
              <MascotSlot
                mascot={theme.mascots[0]}
                animation="motion-safe:animate-float"
                className="inset-x-3 top-2 w-28"
              />
            </div>
            <span className="font-display text-xs font-bold uppercase">{theme.mascots[0].name}</span>
          </div>
        ))}
      </div>
    </ReactionProvider>
  ),
};

export const SeasonalMascots: Story = {
  name: "Mascotes sazonais (Natal e Ano Novo)",
  render: () => {
    const seasonal = [
      { mascot: SEASONAL_EVENTS.christmas.mascots[0], color: SEASONAL_EVENTS.christmas.color },
      { mascot: SEASONAL_EVENTS.christmas.mascots[1], color: SEASONAL_EVENTS.christmas.color },
      { mascot: SEASONAL_EVENTS["new-year"].mascots[0], color: SEASONAL_EVENTS["new-year"].color },
      { mascot: SEASONAL_EVENTS["new-year"].mascots[1], color: SEASONAL_EVENTS["new-year"].color },
    ];
    return (
      <ReactionProvider>
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
          {seasonal.map(({ mascot, color }) => (
            <div key={mascot.name} className="flex flex-col items-center gap-2">
              <div
                style={{ backgroundColor: color }}
                className="relative h-44 w-36 border-4 border-ink shadow-brutal-sm"
              >
                <MascotSlot
                  mascot={mascot}
                  animation="motion-safe:animate-float"
                  className="inset-x-3 top-2 w-28"
                />
              </div>
              <span className="font-display text-xs font-bold uppercase">{mascot.name}</span>
            </div>
          ))}
        </div>
      </ReactionProvider>
    );
  },
};

export const Placeholder: Story = {
  name: "Placeholder (sem asset)",
  render: () => (
    <div className="relative h-48 w-36">
      <MascotSlot
        mascot={{ name: "Novo Mascote" }}
        animation="motion-safe:animate-breathe"
        className="inset-0 w-36"
      />
    </div>
  ),
};
