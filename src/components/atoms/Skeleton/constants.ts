import type { SkeletonVariant } from "./types";

/** Placeholders shown per variant when the caller does not say. */
export const SKELETON_COUNT: Record<SkeletonVariant, number> = {
  rows: 3,
  lines: 3,
  block: 1,
};
