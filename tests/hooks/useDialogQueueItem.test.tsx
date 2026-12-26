import { render, renderHook, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { StrictMode, useState } from "react";
import { describe, expect, it, vi } from "vitest";

import {
  Dialog,
  DIALOG_QUEUE_PRIORITY,
  DialogQueueProvider,
  type DialogQueuePriority,
  useDialogQueueItem,
} from "@/main";

type Item = { id: string; wants?: boolean; priority?: DialogQueuePriority };

const QueuedItem = ({ id, wants = true, priority }: Item) => {
  const open = useDialogQueueItem(id, wants, priority);
  return open ? <p>{id}</p> : null;
};

const Queue = ({ items }: { items: Item[] }) => (
  <StrictMode>
    <DialogQueueProvider>
      <main>
        {items.map((item) => (
          <QueuedItem key={item.id} {...item} />
        ))}
      </main>
    </DialogQueueProvider>
  </StrictMode>
);

const { HIGH, NORMAL } = DIALOG_QUEUE_PRIORITY;
const expectVisible = (text: string) =>
  expect(screen.getByRole("main")).toHaveTextContent(new RegExp(`^${text}$`));

const StackedApp = () => {
  const [wantsFirst, setWantsFirst] = useState(true);
  const [wantsUrgent, setWantsUrgent] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const first = useDialogQueueItem("first", wantsFirst);
  const urgent = useDialogQueueItem("urgent", wantsUrgent, HIGH);

  return (
    <>
      <Dialog
        title="First"
        open={first}
        onClose={() => setWantsFirst(false)}
        exitDurationMs={0}
      >
        <button type="button" onClick={() => setConfirming(true)}>
          Ask
        </button>
      </Dialog>
      <Dialog
        title="Confirm"
        open={confirming}
        onClose={() => setConfirming(false)}
        exitDurationMs={0}
      >
        <button type="button" onClick={() => setWantsUrgent(true)}>
          Queue urgent
        </button>
      </Dialog>
      <Dialog
        title="Urgent"
        open={urgent}
        onClose={() => setWantsUrgent(false)}
        exitDurationMs={0}
      />
    </>
  );
};

describe("useDialogQueueItem", () => {
  it("shows one dialog at a time in arrival order", () => {
    const { rerender } = render(<Queue items={[{ id: "a" }, { id: "b" }]} />);
    expectVisible("a");

    rerender(<Queue items={[{ id: "a", wants: false }, { id: "b" }]} />);
    expectVisible("b");

    rerender(<Queue items={[{ id: "a" }, { id: "b" }]} />);
    expectVisible("b");
  });

  it("shows the next dialog when the active one unmounts", () => {
    const { rerender } = render(<Queue items={[{ id: "a" }, { id: "b" }]} />);

    rerender(<Queue items={[{ id: "b" }]} />);
    expectVisible("b");

    rerender(<Queue items={[]} />);
    expectVisible("");
  });

  it("starts with the highest priority among dialogs queued together", () => {
    render(<Queue items={[{ id: "a" }, { id: "b", priority: HIGH }]} />);
    expectVisible("b");
  });

  it("keeps the visible dialog until it closes, then goes by priority", () => {
    const { rerender } = render(<Queue items={[{ id: "a" }, { id: "b" }]} />);
    const urgent = { id: "c", priority: HIGH };

    rerender(<Queue items={[{ id: "a" }, { id: "b" }, urgent]} />);
    expectVisible("a");

    rerender(<Queue items={[{ id: "b" }, urgent]} />);
    expectVisible("c");
  });

  it("reorders waiting dialogs when a priority changes, keeping their place", () => {
    const { rerender } = render(
      <Queue items={[{ id: "a" }, { id: "b" }, { id: "c" }]} />,
    );

    rerender(
      <Queue items={[{ id: "a" }, { id: "b" }, { id: "c", priority: HIGH }]} />,
    );
    rerender(<Queue items={[{ id: "b" }, { id: "c", priority: HIGH }]} />);
    expectVisible("c");
  });

  it("does not lose the place in line after a priority round trip", () => {
    const { rerender } = render(
      <Queue items={[{ id: "a" }, { id: "b" }, { id: "c" }]} />,
    );

    for (const priority of [HIGH, NORMAL]) {
      rerender(
        <Queue items={[{ id: "a" }, { id: "b", priority }, { id: "c" }]} />,
      );
    }
    rerender(<Queue items={[{ id: "b" }, { id: "c" }]} />);
    expectVisible("b");
  });

  it("leaves a confirm stacked over the active dialog alone", async () => {
    const user = userEvent.setup();
    render(
      <DialogQueueProvider>
        <StackedApp />
      </DialogQueueProvider>,
    );

    await user.click(screen.getByRole("button", { name: "Ask" }));
    await user.click(screen.getByRole("button", { name: "Queue urgent" }));
    expect(screen.getByRole("dialog", { name: "Confirm" })).toBeVisible();
    expect(screen.queryByText("Urgent")).not.toBeInTheDocument();

    await user.keyboard("{Escape}");
    expect(screen.queryByText("Confirm")).not.toBeInTheDocument();
    expect(screen.getByRole("dialog", { name: "First" })).toBeVisible();

    await user.keyboard("{Escape}");
    expect(screen.queryByText("First")).not.toBeInTheDocument();
    expect(screen.getByRole("dialog", { name: "Urgent" })).toBeVisible();
  });

  it("throws outside a DialogQueueProvider", () => {
    const consoleError = vi
      .spyOn(console, "error")
      .mockImplementation(() => undefined);

    expect(() => renderHook(() => useDialogQueueItem("a", true))).toThrow(
      "useDialogQueueItem must be used inside a DialogQueueProvider.",
    );
    consoleError.mockRestore();
  });
});
