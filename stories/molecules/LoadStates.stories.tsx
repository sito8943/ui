import type { Meta, StoryObj } from "@storybook/react-vite";

import {
  Button,
  EmptyState,
  LoadError,
  LoadStatus,
  NoResults,
  Skeleton,
} from "@/main";

const meta = {
  title: "Molecules/LoadStates",
  component: LoadError,
  tags: ["autodocs"],
  args: {
    message: "Could not load your notes",
    retryLabel: "Retry",
    onRetry: () => {},
  },
} satisfies Meta<typeof LoadError>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Error: Story = {};

export const ErrorWithId: Story = { args: { errorId: "req-8f2a-41c9" } };

export const Compact: Story = { args: { compact: true, errorId: "req-8f2a" } };

export const Loading: Story = {
  render: () => (
    <LoadStatus
      status="loading"
      loadingLabel="Loading notes"
      message=""
      retryLabel=""
      onRetry={() => {}}
    />
  ),
};

export const LoadingSkeleton: Story = {
  render: () => (
    <LoadStatus
      status="loading"
      loadingLabel="Loading notes"
      skeleton={<Skeleton label="Loading notes" />}
      message=""
      retryLabel=""
      onRetry={() => {}}
    />
  ),
};

export const Empty: Story = {
  render: () => (
    <EmptyState
      title="No notes yet"
      text="Notes you create show up here."
      action={<Button variant="outlined">New note</Button>}
    />
  ),
};

export const SearchWithoutResults: Story = {
  render: () => (
    <NoResults
      message={'No notes match "groceries"'}
      clearLabel="Clear search"
      onClear={() => {}}
    />
  ),
};
