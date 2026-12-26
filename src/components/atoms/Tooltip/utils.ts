import { CLIPPING_OVERFLOW, NAVIGATION_KEYS } from "./constants";
import type { TooltipBounds } from "./types";

let navigationKeyPressed = false;
let trackingInstalled = false;

function handleKeyDown(event: KeyboardEvent) {
  navigationKeyPressed =
    NAVIGATION_KEYS.has(event.key) &&
    !event.altKey &&
    !event.ctrlKey &&
    !event.metaKey;
}

function resetNavigation() {
  navigationKeyPressed = false;
}

/**
 * Listens once per document for the keys that move focus, so a tooltip can
 * tell keyboard navigation apart from pointer focus or a programmatic
 * `focus()` call (both can match `:focus-visible` in Chromium).
 */
export function installFocusNavigationTracking() {
  if (trackingInstalled || typeof document === "undefined") return;
  trackingInstalled = true;
  document.addEventListener("keydown", handleKeyDown, true);
  document.addEventListener("keyup", resetNavigation, true);
  document.addEventListener("pointerdown", resetNavigation, true);
}

/** True while a navigation key (Tab, arrows, Home, End) is held down. */
export function isFocusFromKeyboardNavigation() {
  return navigationKeyPressed;
}

/**
 * Gets the area where a tooltip is visible: the viewport cut by every ancestor
 * that clips its overflow. Ancestors that do not contain an absolute or fixed
 * box do not clip it. `html` and `body` overflow belongs to the viewport.
 * @param element Tooltip root, the positioned box its content hangs from.
 * @returns The visible area in viewport coordinates.
 */
export function getVisibleBounds(element: HTMLElement): TooltipBounds {
  const { body, documentElement } = document;
  const bounds: TooltipBounds = {
    top: 0,
    right: documentElement.clientWidth,
    bottom: documentElement.clientHeight,
    left: 0,
  };
  let position = getComputedStyle(element).position;

  for (
    let ancestor = element.parentElement;
    ancestor && ancestor !== body && ancestor !== documentElement;
    ancestor = ancestor.parentElement
  ) {
    if (position === "fixed") break;

    const style = getComputedStyle(ancestor);
    if (position === "absolute" && style.position === "static") continue;
    position = style.position;

    // Inline and `display: contents` boxes have no client size and never clip.
    if (ancestor.clientWidth === 0 || ancestor.clientHeight === 0) continue;

    const rect = ancestor.getBoundingClientRect();
    if (CLIPPING_OVERFLOW.has(style.overflowX)) {
      const left = rect.left + ancestor.clientLeft;
      bounds.left = Math.max(bounds.left, left);
      bounds.right = Math.min(bounds.right, left + ancestor.clientWidth);
    }
    if (CLIPPING_OVERFLOW.has(style.overflowY)) {
      const top = rect.top + ancestor.clientTop;
      bounds.top = Math.max(bounds.top, top);
      bounds.bottom = Math.min(bounds.bottom, top + ancestor.clientHeight);
    }
  }

  return bounds;
}
