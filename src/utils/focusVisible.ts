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
 * Gives focus back to an element after a dialog or menu closes.
 *
 * A keyboard opener gets focus back with its ring. A mouse opener outside any
 * dialog is not refocused: Chrome ignores `FocusOptions.focusVisible` and draws
 * a ring after any key press (Escape, typing in the dialog), so the clicked
 * card or button would show a ring the user never asked for. Openers inside
 * another dialog are always refocused so that dialog keeps its focus trap.
 * @param element Element to focus.
 * @param wasFocusVisible Whether the element showed a focus ring before.
 */
export const focusWithVisibility = (
  element: HTMLElement,
  wasFocusVisible: boolean,
) => {
  if (!wasFocusVisible && !element.closest('[role="dialog"], dialog')) {
    const active = element.ownerDocument.activeElement;
    if (active instanceof HTMLElement && active !== element.ownerDocument.body)
      active.blur();
    return;
  }
  element.focus({ preventScroll: true, focusVisible: wasFocusVisible });
};
