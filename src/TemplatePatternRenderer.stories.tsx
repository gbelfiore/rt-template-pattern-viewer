import type { Meta, StoryObj } from "@storybook/react";
import { TemplatePatternRenderer } from "./TemplatePatternRenderer";
import { DEFAULT_RENDER_DATA, DEFAULT_TEMPLATE_PATTERN } from "./defaultData";

const meta: Meta<typeof TemplatePatternRenderer> = {
  title: "TemplatePattern/Renderer",
  component: TemplatePatternRenderer,
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div style={{ width: "1000px", border: "1px solid #cbd5e1", background: "#fff" }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof TemplatePatternRenderer>;

export const Default: Story = {
  args: {
    templatePattern: DEFAULT_TEMPLATE_PATTERN,
    data: DEFAULT_RENDER_DATA,
  },
};

export const MissingOfferAsEmpty: Story = {
  args: {
    templatePattern: DEFAULT_TEMPLATE_PATTERN,
    data: {
      ...DEFAULT_RENDER_DATA,
      offers: [DEFAULT_RENDER_DATA.offers[0]],
      options: {
        ...DEFAULT_RENDER_DATA.options,
        onMissingOffer: "empty",
      },
    },
  },
};

export const GridPositionOrdering: Story = {
  args: {
    templatePattern: DEFAULT_TEMPLATE_PATTERN,
    data: {
      ...DEFAULT_RENDER_DATA,
      options: {
        ...DEFAULT_RENDER_DATA.options,
        cellOrder: "by-grid-position",
      },
    },
  },
};
