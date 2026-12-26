import type { Meta, StoryObj } from "@storybook/react-vite";

import { Button, Tooltip } from "@/main";

const meta = {
  title: "Atoms/Tooltip",
  component: Tooltip,
  tags: ["autodocs"],
  args: {
    label: "Tooltip label",
    children: <Button variant="outlined">Hover or focus</Button>,
  },
  argTypes: {
    side: { control: "select", options: ["top", "bottom"] },
    align: { control: "select", options: ["start", "center", "end"] },
  },
} satisfies Meta<typeof Tooltip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const TopStart: Story = { args: { side: "top", align: "start" } };
export const TopCenter: Story = { args: { side: "top", align: "center" } };
export const TopEnd: Story = { args: { side: "top", align: "end" } };
export const BottomStart: Story = { args: { side: "bottom", align: "start" } };
export const BottomCenter: Story = {
  args: { side: "bottom", align: "center" },
};
export const BottomEnd: Story = { args: { side: "bottom", align: "end" } };

export const WithHotkey: Story = {
  args: { label: "Next slide", hotkey: "→", side: "bottom" },
};

export const DisabledTrigger: Story = {
  args: {
    label: "This action is unavailable",
    children: <Button disabled>Unavailable</Button>,
  },
};

/** The tooltip stays inside the scrolling panel instead of being cut off. */
export const InsideScrollingPanel: Story = {
  args: {
    label:
      "A long text of three or four lines that explains what this field does and when to change it.",
    children: <Button variant="outlined">i</Button>,
  },
  decorators: [
    (Story) => (
      <div
        style={{
          width: 360,
          height: 240,
          margin: "80px auto",
          padding: 8,
          overflow: "auto",
          border: "1px solid var(--sito-ui-color-border)",
        }}
      >
        <Story />
        <div style={{ height: 400 }} />
      </div>
    ),
  ],
};
