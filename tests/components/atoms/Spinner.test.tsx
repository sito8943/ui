import { act, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { Spinner } from "@/main";

describe("Spinner", () => {
  it("exposes an accessible status when a label is provided", () => {
    render(<Spinner className="custom-spinner" label="Loading messages" />);

    const spinner = screen.getByRole("status", {
      name: "Loading messages",
    });

    expect(spinner).toHaveAttribute("data-sito-ui", "spinner");
    expect(spinner).toHaveClass("sito-ui-spinner", "custom-spinner");
    expect(spinner).not.toHaveAttribute("aria-hidden");
  });

  it("is decorative when no label is provided", () => {
    const { container } = render(<Spinner />);
    const spinner = container.querySelector('[data-sito-ui="spinner"]');

    expect(spinner).toHaveAttribute("aria-hidden", "true");
    expect(spinner).not.toHaveAttribute("role");
  });
});

describe("Spinner delay", () => {
  afterEach(() => vi.useRealTimers());

  it("renders nothing until the delay passes", () => {
    vi.useFakeTimers();
    const { container } = render(<Spinner delay={500} />);
    expect(container.querySelector('[data-sito-ui="spinner"]')).toBeNull();
    act(() => vi.advanceTimersByTime(500));
    expect(
      container.querySelector('[data-sito-ui="spinner"]'),
    ).toBeInTheDocument();
  });
});
