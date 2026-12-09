/**
 * Whether an element currently shows keyboard focus (`:focus-visible`).
 * Returns false when the selector is unsupported.
 * @param element Element to inspect.
 */
export const isFocusVisible = (element: HTMLElement): boolean => {
  try {
    return element.matches(":focus-visible");
  } catch {
    return false;
  }
};

/**
 * Focuses an element keeping its previous focus-visible state, so restoring
 * focus after a mouse interaction does not draw a focus ring. Browsers
 * without `FocusOptions.focusVisible` ignore the option.
 * @param element Element to focus.
 * @param wasFocusVisible Whether the element showed a focus ring before.
 */
export const focusWithVisibility = (
  element: HTMLElement,
  wasFocusVisible: boolean,
) => {
  element.focus({ preventScroll: true, focusVisible: wasFocusVisible });
};
