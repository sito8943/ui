import type { HTMLAttributes } from "react";

export const SKELETON_VARIANTS = {
  ROWS: "rows",
  LINES: "lines",
  BLOCK: "block",
} as const;

export type SkeletonVariant =
  (typeof SKELETON_VARIANTS)[keyof typeof SKELETON_VARIANTS];

export interface SkeletonProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  "aria-busy" | "children" | "role"
> {
  /**
   * `rows`: list rows with a title and a meta line. `lines`: a few lines of
   * text. `block`: one tall block.
   */
  variant?: SkeletonVariant | undefined;
  /** How many rows or lines (ignored by `block`). */
  count?: number | undefined;
  /**
   * What is loading, read once by screen readers. Without it the skeleton is
   * decorative (`aria-hidden`).
   */
  label?: string | undefined;
}
