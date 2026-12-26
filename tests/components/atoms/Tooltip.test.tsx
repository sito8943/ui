import { act, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { CSSProperties } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { Button, IconButton, Tooltip } from "@/main";

const setSize = (element: Element, size: Record<string, number>) => {
  for (const [name, value] of Object.entries(size)) {
    Object.defineProperty(element, name, { configurable: true, value });
  }
};

const mockRect = (
  element: Element,
  left: number,
  top: number,
  width: number,
  height: number,
) => {
  vi.spyOn(element, "getBoundingClientRect").mockReturnValue(
    new DOMRect(left, top, width, height),
  );
};

/** Trigger near the top left corner of a 360x300 panel at (400, 200). */
const renderInPanel = (
  panelStyle: CSSProperties,
  wrapperStyle?: CSSProperties,
) => {
  setSize(document.documentElement, { clientWidth: 1200, clientHeight: 800 });
  render(
    <div data-testid="panel" style={panelStyle}>
      <div style={wrapperStyle}>
        <Tooltip label="A long label">
          <Button>i</Button>
        </Tooltip>
      </div>
    </div>,
  );
  const panel = screen.getByTestId("panel");
  const root = screen.getByRole("button").parentElement;
  const content = root?.querySelector(".sito-ui-tooltip__content");
  if (!root || !content) throw new Error("Tooltip was not rendered");

  setSize(panel, { clientWidth: 360, clientHeight: 300 });
  mockRect(panel, 400, 200, 360, 300);
  mockRect(root, 410, 210, 20, 20);
  mockRect(content, 320, 142, 200, 60);
  fireEvent.pointerEnter(root);

  return root;
};

describe("Tooltip", () => {
  afterEach(() => {
    Reflect.deleteProperty(document.documentElement, "clientWidth");
    Reflect.deleteProperty(document.documentElement, "clientHeight");
  });

  it("shifts, flips and narrows to stay inside a clipping ancestor", () => {
    const root = renderInPanel({ overflow: "auto" });

    expect(root.style.getPropertyValue("--sito-ui-tooltip-shift-x")).toBe(
      "88px",
    );
    expect(
      root.style.getPropertyValue("--sito-ui-tooltip-available-width"),
    ).toBe("344px");
    expect(root).toHaveAttribute("data-side", "bottom");
  });

  it("uses only the viewport when no ancestor clips", () => {
    const root = renderInPanel({});

    expect(root.style.getPropertyValue("--sito-ui-tooltip-shift-x")).toBe(
      "0px",
    );
    expect(root).toHaveAttribute("data-side", "top");
  });

  it("ignores a clipping ancestor that a fixed box escapes", () => {
    const root = renderInPanel({ overflow: "auto" }, { position: "fixed" });

    expect(root.style.getPropertyValue("--sito-ui-tooltip-shift-x")).toBe(
      "0px",
    );
    expect(root).toHaveAttribute("data-side", "top");
  });

  it("renders its label as decorative content around a trigger", () => {
    render(
      <Tooltip label="Next slide">
        <IconButton aria-label="Next slide" icon=">" />
      </Tooltip>,
    );

    expect(
      screen.getByRole("button", { name: "Next slide" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Next slide")).toHaveAttribute(
      "aria-hidden",
      "true",
    );
  });

  it("shows a hotkey after the label, hidden from assistive technology", () => {
    render(
      <Tooltip label="Next slide" hotkey="→">
        <IconButton aria-label="Next slide" icon=">" />
      </Tooltip>,
    );

    const hotkey = screen.getByText("→");
    expect(hotkey.tagName).toBe("KBD");
    expect(hotkey.closest("[aria-hidden='true']")).toHaveTextContent(
      "Next slide→",
    );
  });

  it("renders no hotkey when none is given", () => {
    const { container } = render(
      <Tooltip label="Help">
        <Button>Help</Button>
      </Tooltip>,
    );

    expect(container.querySelector("kbd")).toBeNull();
  });

  it("supports side and alignment options", () => {
    render(
      <Tooltip label="Help" side="bottom" align="end">
        <Button>Help</Button>
      </Tooltip>,
    );

    expect(screen.getByRole("button").parentElement).toHaveAttribute(
      "data-side",
      "bottom",
    );
    expect(screen.getByRole("button").parentElement).toHaveAttribute(
      "data-align",
      "end",
    );
  });

  it("can be dismissed with Escape while the trigger has focus", async () => {
    const user = userEvent.setup();
    render(
      <Tooltip label="Next slide">
        <IconButton aria-label="Next slide" icon=">" />
      </Tooltip>,
    );

    await user.tab();
    await user.keyboard("{Escape}");

    expect(screen.getByRole("button").parentElement).toHaveAttribute(
      "data-dismissed",
      "true",
    );
  });

  it("opens on focus reached with Tab", async () => {
    const user = userEvent.setup();
    render(
      <Tooltip label="Next slide">
        <IconButton aria-label="Next slide" icon=">" />
      </Tooltip>,
    );

    await user.tab();

    expect(screen.getByRole("button").parentElement).toHaveAttribute(
      "data-keyboard-focus",
      "true",
    );
  });

  it("opens on focus moved by an arrow key (roving focus)", () => {
    render(
      <Tooltip label="Next slide">
        <IconButton aria-label="Next slide" icon=">" />
      </Tooltip>,
    );
    const button = screen.getByRole("button");

    fireEvent.keyDown(document.body, { key: "ArrowRight" });
    act(() => button.focus());
    fireEvent.keyUp(document.body, { key: "ArrowRight" });

    expect(button.parentElement).toHaveAttribute("data-keyboard-focus", "true");
  });

  it("stays closed when a clicked trigger keeps focus and a key is pressed", async () => {
    const user = userEvent.setup();
    render(
      <Tooltip label="Toggle panel">
        <Button>Panel</Button>
      </Tooltip>,
    );
    const button = screen.getByRole("button");

    await user.click(button);
    await user.keyboard("{Shift}{ArrowDown}");

    expect(button).toHaveFocus();
    expect(button.parentElement).not.toHaveAttribute("data-keyboard-focus");
  });

  it("stays closed when focus is restored programmatically after Escape", () => {
    render(
      <Tooltip label="Open menu">
        <Button>Menu</Button>
      </Tooltip>,
    );
    const button = screen.getByRole("button");

    fireEvent.keyDown(document.body, { key: "Escape" });
    act(() => button.focus());
    fireEvent.keyUp(document.body, { key: "Escape" });

    expect(button.parentElement).not.toHaveAttribute("data-keyboard-focus");
  });

  it("closes when the keyboard-focused trigger is clicked or blurred", async () => {
    const user = userEvent.setup();
    render(
      <Tooltip label="Next slide">
        <IconButton aria-label="Next slide" icon=">" />
      </Tooltip>,
    );
    const button = screen.getByRole("button");

    await user.tab();
    await user.click(button);
    expect(button.parentElement).not.toHaveAttribute("data-keyboard-focus");

    await user.tab();
    await user.tab();
    await user.tab();
    expect(button).not.toHaveFocus();
    expect(button.parentElement).not.toHaveAttribute("data-keyboard-focus");
  });

  it("wraps disabled triggers so their tooltip can receive pointer hover", () => {
    render(
      <Tooltip label="Unavailable">
        <Button disabled>Save</Button>
      </Tooltip>,
    );

    expect(screen.getByRole("button")).toBeDisabled();
    expect(screen.getByText("Unavailable")).toBeInTheDocument();
  });

  it("keeps the same horizontal shift across repeated pointer enters", () => {
    render(
      <Tooltip label="Help">
        <Button>Help</Button>
      </Tooltip>,
    );
    const root = screen.getByRole("button").parentElement;
    if (!(root instanceof HTMLSpanElement)) {
      throw new Error("Tooltip root was not rendered");
    }
    const content = root.querySelector(".sito-ui-tooltip__content");
    if (!(content instanceof HTMLSpanElement)) {
      throw new Error("Tooltip content was not rendered");
    }

    Object.defineProperty(document.documentElement, "clientWidth", {
      configurable: true,
      value: 100,
    });
    vi.spyOn(root, "getBoundingClientRect").mockReturnValue({
      top: 40,
      bottom: 60,
      left: 20,
      right: 40,
      width: 20,
      height: 20,
      x: 20,
      y: 40,
      toJSON: () => ({}),
    });
    vi.spyOn(content, "getBoundingClientRect").mockImplementation(() => {
      const left =
        -10 +
        Number.parseFloat(
          root.style.getPropertyValue("--sito-ui-tooltip-shift-x") || "0",
        );

      return {
        top: 0,
        bottom: 10,
        left,
        right: left + 40,
        width: 40,
        height: 10,
        x: left,
        y: 0,
        toJSON: () => ({}),
      };
    });

    fireEvent.pointerEnter(root);
    const firstShift = root.style.getPropertyValue("--sito-ui-tooltip-shift-x");
    fireEvent.pointerEnter(root);

    expect(firstShift).toBe("18px");
    expect(root.style.getPropertyValue("--sito-ui-tooltip-shift-x")).toBe(
      firstShift,
    );
  });
});
