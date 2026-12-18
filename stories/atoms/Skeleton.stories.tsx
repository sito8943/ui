import type { Meta, StoryObj } from "@storybook/react-vite";

import { Skeleton } from "@/main";

const meta = {
  title: "Atoms/Skeleton",
  component: Skeleton,
  tags: ["autodocs"],
  args: { label: "Loading" },
} satisfies Meta<typeof Skeleton>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Rows: Story = { args: { variant: "rows" } };

export const Lines: Story = { args: { variant: "lines" } };

export const Block: Story = { args: { variant: "block" } };
