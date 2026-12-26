/** Minimum distance in px between the tooltip and the edge of its bounds. */
export const TOOLTIP_EDGE_MARGIN = 8;

/** Distance in px between the tooltip and its trigger. */
export const TOOLTIP_TRIGGER_GAP = 8;

/** Computed `overflow` values that cut off what does not fit. */
export const CLIPPING_OVERFLOW = new Set(["auto", "scroll", "hidden", "clip"]);

/** Keys whose default action or common handlers move focus between controls. */
export const NAVIGATION_KEYS = new Set([
  "Tab",
  "ArrowUp",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "Home",
  "End",
]);
