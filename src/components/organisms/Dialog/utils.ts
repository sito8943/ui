import { focusWithVisibility } from "@/utils";

import { focusableSelector } from "./constants";

let lockCount = 0;
let previousOverflow: string | null = null;
let dialogStack: readonly symbol[] = [];
const emptyDialogStack: readonly symbol[] = [];
const dialogStackListeners = new Set<() => void>();

const setDialogStack = (nextDialogStack: readonly symbol[]) => {
  dialogStack = nextDialogStack;
  dialogStackListeners.forEach((listener) => listener());
};

const hasBody = () => typeof document !== "undefined" && !!document.body;

/**
 * Prevents document body scrolling while a dialog is open.
 */
export const lockBodyScroll = () => {
  if (!hasBody()) return;

  if (lockCount === 0) {
    previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
  }

  lockCount += 1;
};

/**
 * Restores document body scrolling after dialogs close.
 */
export const unlockBodyScroll = () => {
  if (!hasBody() || lockCount === 0) return;

  lockCount -= 1;

  if (lockCount === 0) {
    document.body.style.overflow = previousOverflow ?? "";
    previousOverflow = null;
  }
};

/**
 * Finds enabled focusable descendants inside an element.
 * @param element Root element to search inside.
 * @returns Focusable descendants that are not aria-disabled.
 */
export const getFocusableElements = (element: HTMLElement) =>
  Array.from(element.querySelectorAll<HTMLElement>(focusableSelector)).filter(
    (focusableElement) =>
      focusableElement.getAttribute("aria-disabled") !== "true",
  );

/**
 * Gets the active element when it is an HTMLElement.
 * @returns Active HTMLElement, or null when unavailable.
 */
export const getActiveElement = (): HTMLElement | null => {
  if (typeof document === "undefined") return null;

  return document.activeElement instanceof HTMLElement
    ? document.activeElement
    : null;
};

/**
 * Registers an interactive dialog as the topmost dialog.
 * @param dialogStackId Stable internal identifier for the dialog instance.
 */
export const registerDialog = (dialogStackId: symbol) => {
  setDialogStack([
    ...dialogStack.filter((stackId) => stackId !== dialogStackId),
    dialogStackId,
  ]);
};

/**
 * Removes a dialog from the interactive dialog stack.
 * @param dialogStackId Stable internal identifier for the dialog instance.
 */
export const unregisterDialog = (dialogStackId: symbol) => {
  if (!dialogStack.includes(dialogStackId)) return;

  setDialogStack(dialogStack.filter((stackId) => stackId !== dialogStackId));
};

/**
 * Checks whether a dialog is currently the topmost interactive dialog.
 * @param dialogStackId Stable internal identifier for the dialog instance.
 * @returns Whether the dialog is at the top of the stack.
 */
export const isTopmostDialog = (dialogStackId: symbol) =>
  dialogStack[dialogStack.length - 1] === dialogStackId;

/**
 * Subscribes to dialog stack changes (for `useSyncExternalStore`).
 * @param listener Called after every stack change.
 * @returns Unsubscribe function.
 */
export const subscribeDialogStack = (listener: () => void) => {
  dialogStackListeners.add(listener);
  return () => {
    dialogStackListeners.delete(listener);
  };
};

/**
 * Gets the open dialogs in opening order, bottom first.
 * @returns Immutable snapshot of the dialog stack.
 */
export const getDialogStack = () => dialogStack;

/**
 * Gets the dialog stack during server rendering, where no dialog is open.
 * @returns An empty stack.
 */
export const getServerDialogStack = () => emptyDialogStack;

/**
 * Gets the layer of a dialog: its stack index while open; while it closes,
 * above every open dialog so its exit animation stays on top.
 * @param stack Current dialog stack snapshot.
 * @param dialogStackId Stable internal identifier for the dialog instance.
 * @returns Zero-based layer used to raise the dialog z-index.
 */
export const getDialogLayer = (
  stack: readonly symbol[],
  dialogStackId: symbol,
) => {
  const stackIndex = stack.indexOf(dialogStackId);
  return stackIndex >= 0 ? stackIndex : stack.length;
};

/**
 * Checks whether a dialog sits below another open dialog.
 * @param stack Current dialog stack snapshot.
 * @param dialogStackId Stable internal identifier for the dialog instance.
 * @returns Whether a dialog opened later is still open above it.
 */
export const isDialogCovered = (
  stack: readonly symbol[],
  dialogStackId: symbol,
) => {
  const stackIndex = stack.indexOf(dialogStackId);
  return stackIndex >= 0 && stackIndex < stack.length - 1;
};

/**
 * Focuses an element, waiting for the commit to finish when it is still inside
 * an inert dialog that is about to become interactive again.
 * @param element Element to focus.
 * @param wasFocusVisible Whether the element showed a focus ring when the
 * dialog opened; a mouse-opened trigger is restored without a ring.
 */
export const restoreFocus = (element: HTMLElement, wasFocusVisible = false) => {
  if (!element.closest("[inert]")) {
    focusWithVisibility(element, wasFocusVisible);
    return;
  }

  queueMicrotask(() => {
    if (element.isConnected) focusWithVisibility(element, wasFocusVisible);
  });
};
