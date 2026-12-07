import { NAVIGATION_KEYS } from "./constants";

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
