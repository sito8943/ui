import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Skeleton } from "@/main";

describe("Skeleton", () => {
  it("announces itself once and hides its shapes", () => {
    const { container } = render(<Skeleton count={4} label="Loading" />);
    expect(screen.getByRole("status")).toHaveAttribute("aria-busy", "true");
    expect(screen.getByText("Loading")).toBeInTheDocument();
    expect(container.querySelectorAll(".sito-ui-skeleton__item")).toHaveLength(
      4,
    );
    expect(container.querySelector("[aria-hidden='true']")).not.toBeNull();
  });

  it("is decorative without a label", () => {
    const { container } = render(<Skeleton variant="block" />);
    const root = container.querySelector('[data-sito-ui="skeleton"]');
    expect(root).toHaveAttribute("aria-hidden", "true");
    expect(root).not.toHaveAttribute("role");
    expect(container.querySelectorAll(".sito-ui-skeleton__block")).toHaveLength(
      1,
    );
  });

  it("uses a default count per variant", () => {
    const { container } = render(<Skeleton variant="lines" />);
    expect(container.querySelectorAll(".sito-ui-skeleton__item")).toHaveLength(
      3,
    );
  });
});
