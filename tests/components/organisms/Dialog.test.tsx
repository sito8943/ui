import { act, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";

import { Dialog } from "@/main";

const StackedDialogs = () => {
  const [confirmOpen, setConfirmOpen] = useState(false);

  return (
    <Dialog
      dialogId="share-dialog"
      title="Share"
      open
      onClose={vi.fn()}
      closeOnBackdropClick
    >
      <button type="button" onClick={() => setConfirmOpen(true)}>
        Remove person
      </button>
      <Dialog
        dialogId="confirm-dialog"
        title="Remove person?"
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        closeOnBackdropClick
        exitDurationMs={0}
      >
        <button type="button">Cancel</button>
        <button type="button">Remove</button>
      </Dialog>
    </Dialog>
  );
};

const getBackdropById = (dialogId: string) => {
  const backdrop = document.querySelector<HTMLElement>(`#backdrop-${dialogId}`);

  if (!backdrop) {
    throw new Error(`Expected backdrop for ${dialogId} to render.`);
  }

  return backdrop;
};

const getDialogBackdrop = () => {
  const backdrop = document.querySelector<HTMLElement>(
    '[data-sito-ui="dialog-backdrop"]',
  );

  if (!backdrop) {
    throw new Error("Expected dialog backdrop to render.");
  }

  return backdrop;
};

describe("Dialog", () => {
  it("does not render while closed", () => {
    render(
      <Dialog ariaLabel="Settings" open={false} onClose={vi.fn()}>
        Settings content
      </Dialog>,
    );

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("renders accessible dialog semantics and calls onClose from close controls", async () => {
    const user = userEvent.setup();
    const handleClose = vi.fn();

    render(
      <Dialog title="Settings" open onClose={handleClose} closeOnBackdropClick>
        Settings content
      </Dialog>,
    );

    const dialog = screen.getByRole("dialog", { name: "Settings" });
    const backdrop = getDialogBackdrop();

    expect(dialog).toHaveAttribute("aria-modal", "true");
    expect(dialog).toHaveAttribute("data-state", "open");
    expect(document.body).toHaveStyle({ overflow: "hidden" });

    await user.click(screen.getByRole("button", { name: "Close dialog" }));
    await user.keyboard("{Escape}");
    expect(backdrop).toBeInTheDocument();

    await user.click(backdrop);

    expect(handleClose).toHaveBeenCalledTimes(3);
  });

  it("uses a neutral close button by default and supports an explicit color", () => {
    const { rerender } = render(
      <Dialog title="Settings" open onClose={vi.fn()}>
        Settings content
      </Dialog>,
    );

    expect(screen.getByRole("button", { name: "Close dialog" })).toHaveClass(
      "sito-ui-button--default",
    );

    rerender(
      <Dialog title="Settings" open onClose={vi.fn()} closeButtonColor="error">
        Settings content
      </Dialog>,
    );

    expect(screen.getByRole("button", { name: "Close dialog" })).toHaveClass(
      "sito-ui-button--error",
    );
  });

  it("keeps Escape and backdrop close behavior configurable", async () => {
    const user = userEvent.setup();
    const handleClose = vi.fn();

    render(
      <Dialog
        ariaLabel="Preferences"
        open
        onClose={handleClose}
        closeOnEscape={false}
        closeOnBackdropClick={false}
      >
        Preferences content
      </Dialog>,
    );

    const backdrop = getDialogBackdrop();

    await user.keyboard("{Escape}");
    expect(backdrop).toBeInTheDocument();

    await user.click(backdrop);

    expect(handleClose).not.toHaveBeenCalled();
  });

  it("only lets the topmost dialog handle dismissal", async () => {
    const user = userEvent.setup();
    const handleOuterClose = vi.fn();
    const handleInnerClose = vi.fn();

    const { rerender } = render(
      <>
        <Dialog
          dialogId="outer-dialog"
          title="Outer dialog"
          open
          onClose={handleOuterClose}
          closeOnBackdropClick
        >
          Outer content
        </Dialog>
        <Dialog
          title="Inner dialog"
          open
          onClose={handleInnerClose}
          closeOnBackdropClick
        >
          Inner content
        </Dialog>
      </>,
    );

    await user.keyboard("{Escape}");

    expect(handleInnerClose).toHaveBeenCalledTimes(1);
    expect(handleOuterClose).not.toHaveBeenCalled();

    const outerBackdrop = document.querySelector<HTMLElement>(
      "#backdrop-outer-dialog",
    );
    outerBackdrop?.click();

    expect(handleOuterClose).not.toHaveBeenCalled();

    rerender(
      <>
        <Dialog
          dialogId="outer-dialog"
          title="Outer dialog"
          open
          onClose={handleOuterClose}
          closeOnBackdropClick
        >
          Outer content
        </Dialog>
        <Dialog
          title="Inner dialog"
          open={false}
          onClose={handleInnerClose}
          closeOnBackdropClick
        >
          Inner content
        </Dialog>
      </>,
    );

    await user.keyboard("{Escape}");

    expect(handleOuterClose).toHaveBeenCalledTimes(1);
  });

  it("submits form content through the dialog submit handler", async () => {
    const user = userEvent.setup();
    const handleSubmit = vi.fn();

    render(
      <Dialog
        title="Create item"
        open
        onClose={vi.fn()}
        onSubmit={handleSubmit}
      >
        <label htmlFor="item-name">Name</label>
        <input id="item-name" />
        <button type="submit">Create</button>
      </Dialog>,
    );

    await user.click(screen.getByRole("button", { name: "Create" }));

    expect(handleSubmit).toHaveBeenCalledTimes(1);
    expect(handleSubmit.mock.calls[0]?.[0].defaultPrevented).toBe(true);
  });

  it("forwards class hooks for higher-level dialog wrappers", () => {
    render(
      <Dialog
        title="Wrapped dialog"
        open
        onClose={vi.fn()}
        headerClassName="wrapper-header"
        titleClassName="wrapper-title"
        closeButtonClassName="wrapper-close"
      >
        Dialog content
      </Dialog>,
    );

    expect(screen.getByText("Wrapped dialog").parentElement).toHaveClass(
      "wrapper-header",
    );
    expect(screen.getByText("Wrapped dialog")).toHaveClass("wrapper-title");
    expect(screen.getByRole("button", { name: "Close dialog" })).toHaveClass(
      "wrapper-close",
    );
  });

  it("moves focus to the requested initial target and restores previous focus", () => {
    render(<button type="button">Open settings</button>);

    const launcher = screen.getByRole("button", { name: "Open settings" });
    launcher.focus();

    const { unmount } = render(
      <Dialog
        title="Settings"
        open
        onClose={vi.fn()}
        initialFocus="first-input"
      >
        <label htmlFor="setting-name">Name</label>
        <input id="setting-name" />
        <button type="submit">Save</button>
      </Dialog>,
    );

    expect(screen.getByLabelText("Name")).toHaveFocus();

    unmount();

    expect(launcher).toHaveFocus();
  });

  it.each([
    ["keyboard", true],
    ["mouse", false],
  ])("restores focus to a %s-focused opener: %s", (_, visible) => {
    render(<button type="button">Open settings</button>);

    const launcher = screen.getByRole("button", { name: "Open settings" });
    launcher.focus();
    const originalMatches = launcher.matches.bind(launcher);
    vi.spyOn(launcher, "matches").mockImplementation((selector: string) =>
      selector === ":focus-visible" ? visible : originalMatches(selector),
    );
    const focusSpy = vi.spyOn(launcher, "focus");

    const { unmount } = render(
      <Dialog title="Settings" open onClose={vi.fn()}>
        <button type="button">Inside</button>
      </Dialog>,
    );

    unmount();

    if (visible) {
      expect(focusSpy).toHaveBeenCalledWith({
        preventScroll: true,
        focusVisible: true,
      });
      expect(launcher).toHaveFocus();
    } else {
      // A mouse opener is not refocused, so no ring shows after closing.
      expect(focusSpy).not.toHaveBeenCalled();
      expect(launcher).not.toHaveFocus();
    }
  });

  it("keeps the portal mounted during a configured exit duration", () => {
    vi.useFakeTimers();

    const handleExitComplete = vi.fn();
    const handleClose = vi.fn();
    render(<button type="button">Open profile</button>);
    const launcher = screen.getByRole("button", { name: "Open profile" });
    launcher.focus();

    const { rerender } = render(
      <Dialog
        title="Profile"
        open
        onClose={handleClose}
        exitDurationMs={50}
        onExitComplete={handleExitComplete}
      >
        Profile content
      </Dialog>,
    );

    rerender(
      <Dialog
        title="Profile"
        open={false}
        onClose={handleClose}
        exitDurationMs={50}
        onExitComplete={handleExitComplete}
      >
        Profile content
      </Dialog>,
    );

    expect(screen.getByRole("dialog", { name: "Profile" })).toHaveAttribute(
      "data-state",
      "closing",
    );
    expect(document.body).toHaveStyle({ overflow: "hidden" });
    expect(launcher).not.toHaveFocus();

    act(() => {
      vi.advanceTimersByTime(50);
    });

    expect(
      screen.queryByRole("dialog", { name: "Profile" }),
    ).not.toBeInTheDocument();
    expect(handleExitComplete).toHaveBeenCalledTimes(1);
    expect(launcher).toHaveFocus();
    expect(document.body).not.toHaveStyle({ overflow: "hidden" });
  });

  it("does not restore focus if focus moved outside during the exit animation", () => {
    vi.useFakeTimers();

    render(
      <>
        <button type="button">Open profile</button>
        <button type="button">Other action</button>
      </>,
    );
    const launcher = screen.getByRole("button", { name: "Open profile" });
    const otherAction = screen.getByRole("button", { name: "Other action" });
    launcher.focus();

    const { rerender } = render(
      <Dialog title="Profile" open onClose={vi.fn()} exitDurationMs={50}>
        Profile content
      </Dialog>,
    );

    rerender(
      <Dialog
        title="Profile"
        open={false}
        onClose={vi.fn()}
        exitDurationMs={50}
      >
        Profile content
      </Dialog>,
    );

    otherAction.focus();
    act(() => {
      vi.advanceTimersByTime(50);
    });

    expect(otherAction).toHaveFocus();
  });

  it("uses the built-in exit duration when no duration is provided", () => {
    vi.useFakeTimers();

    const { rerender } = render(
      <Dialog title="Profile" open onClose={vi.fn()}>
        Profile content
      </Dialog>,
    );

    rerender(
      <Dialog title="Profile" open={false} onClose={vi.fn()}>
        Profile content
      </Dialog>,
    );

    act(() => {
      vi.advanceTimersByTime(179);
    });
    expect(screen.getByRole("dialog", { name: "Profile" })).toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(1);
    });
    expect(
      screen.queryByRole("dialog", { name: "Profile" }),
    ).not.toBeInTheDocument();
  });

  it("skips the exit delay when reduced motion is preferred", () => {
    vi.stubGlobal(
      "matchMedia",
      vi.fn(() => ({ matches: true })),
    );

    const { rerender } = render(
      <Dialog title="Profile" open onClose={vi.fn()}>
        Profile content
      </Dialog>,
    );

    rerender(
      <Dialog title="Profile" open={false} onClose={vi.fn()}>
        Profile content
      </Dialog>,
    );

    expect(
      screen.queryByRole("dialog", { name: "Profile" }),
    ).not.toBeInTheDocument();

    vi.unstubAllGlobals();
  });

  it("unmounts immediately when exitDurationMs is zero", () => {
    const { rerender } = render(
      <Dialog title="Profile" open onClose={vi.fn()} exitDurationMs={0}>
        Profile content
      </Dialog>,
    );

    rerender(
      <Dialog title="Profile" open={false} onClose={vi.fn()} exitDurationMs={0}>
        Profile content
      </Dialog>,
    );

    expect(
      screen.queryByRole("dialog", { name: "Profile" }),
    ).not.toBeInTheDocument();
  });

  describe("stacked dialogs", () => {
    it("shows a dialog opened from another above it, keeping the lower one mounted", async () => {
      const user = userEvent.setup();
      render(<StackedDialogs />);

      await user.click(screen.getByRole("button", { name: "Remove person" }));

      const shareBackdrop = getBackdropById("share-dialog");
      const confirmBackdrop = getBackdropById("confirm-dialog");

      expect(screen.getByText("Share")).toBeInTheDocument();
      expect(shareBackdrop).toHaveAttribute("inert");
      expect(shareBackdrop).toHaveAttribute("data-covered", "true");
      expect(
        shareBackdrop.style.getPropertyValue("--sito-ui-dialog-layer"),
      ).toBe("0");
      expect(confirmBackdrop).not.toHaveAttribute("inert");
      expect(
        confirmBackdrop.style.getPropertyValue("--sito-ui-dialog-layer"),
      ).toBe("1");
    });

    it("closes only the top dialog on Escape and on its backdrop", async () => {
      const user = userEvent.setup();
      render(<StackedDialogs />);
      const opener = screen.getByRole("button", { name: "Remove person" });

      await user.click(opener);
      await user.keyboard("{Escape}");

      expect(
        screen.queryByRole("dialog", { name: "Remove person?" }),
      ).not.toBeInTheDocument();
      expect(screen.getByRole("dialog", { name: "Share" })).toBeInTheDocument();

      await user.click(opener);
      await user.click(getBackdropById("confirm-dialog"));

      expect(
        screen.queryByRole("dialog", { name: "Remove person?" }),
      ).not.toBeInTheDocument();
      expect(screen.getByRole("dialog", { name: "Share" })).toBeInTheDocument();
    });

    it("keeps Tab inside the top dialog", async () => {
      const user = userEvent.setup();
      render(<StackedDialogs />);

      await user.click(screen.getByRole("button", { name: "Remove person" }));

      const confirmDialog = screen.getByRole("dialog", {
        name: "Remove person?",
      });
      for (let step = 0; step < 6; step += 1) {
        await user.tab();
        expect(confirmDialog.contains(document.activeElement)).toBe(true);
      }
      for (let step = 0; step < 6; step += 1) {
        await user.tab({ shift: true });
        expect(confirmDialog.contains(document.activeElement)).toBe(true);
      }
    });

    it("returns focus to the opener inside the lower dialog on close", async () => {
      const user = userEvent.setup();
      render(<StackedDialogs />);
      const opener = screen.getByRole("button", { name: "Remove person" });

      await user.click(opener);
      await user.click(
        within(
          screen.getByRole("dialog", { name: "Remove person?" }),
        ).getByRole("button", { name: "Close dialog" }),
      );

      await waitFor(() => expect(opener).toHaveFocus());
      expect(getBackdropById("share-dialog")).not.toHaveAttribute("inert");
    });
  });
});
