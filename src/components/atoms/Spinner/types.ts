import type { HTMLAttributes } from "react";

export interface SpinnerProps extends Omit<
  HTMLAttributes<HTMLSpanElement>,
  "aria-hidden" | "aria-label" | "children" | "role"
> {
  label?: string | undefined;
  /**
   * Milliseconds to wait after mounting before showing the spinner, so a quick
   * answer shows none. Once shown it stays at least 200 ms. Omit to show it
   * at once.
   */
  delay?: number | undefined;
}
