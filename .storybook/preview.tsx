import type { Preview } from "@storybook/nextjs-vite";
import "./storybook.css";

const preview: Preview = {
  parameters: {
    layout: "centered",
    backgrounds: {
      disable: true,
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
  decorators: [
    (Story) => (
      <div className="min-h-[240px] w-full bg-cream p-6 font-sans text-ink antialiased">
        <Story />
      </div>
    ),
  ],
};

export default preview;
