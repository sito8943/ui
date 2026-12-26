import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FocusEvent,
  type KeyboardEvent,
} from "react";

import { classNames } from "@/utils";
import { TOOLTIP_EDGE_MARGIN, TOOLTIP_TRIGGER_GAP } from "./constants";
import type { TooltipProps } from "./types";
import {
  getVisibleBounds,
  installFocusNavigationTracking,
  isFocusFromKeyboardNavigation,
} from "./utils";

export function Tooltip({
  label,
  hotkey,
  side = "top",
  align = "center",
  children,
  className,
}: TooltipProps) {
  const [dismissed, setDismissed] = useState(false);
  const [keyboardFocus, setKeyboardFocus] = useState(false);
  const [actualSide, setActualSide] = useState(side);
  const rootRef = useRef<HTMLSpanElement>(null);
  const contentRef = useRef<HTMLSpanElement>(null);

  const keepVisible = useCallback(() => {
    const root = rootRef.current;
    const content = contentRef.current;
    if (!root || !content) return;

    const bounds = getVisibleBounds(root);
    const minLeft = bounds.left + TOOLTIP_EDGE_MARGIN;
    const maxRight = bounds.right - TOOLTIP_EDGE_MARGIN;

    // Set before measuring: a narrower tooltip wraps and gets taller.
    root.style.setProperty(
      "--sito-ui-tooltip-available-width",
      `${Math.max(0, maxRight - minLeft)}px`,
    );
    root.style.setProperty("--sito-ui-tooltip-shift-x", "0px");
    const rootRect = root.getBoundingClientRect();
    const contentRect = content.getBoundingClientRect();
    const reservedSpace = TOOLTIP_EDGE_MARGIN + TOOLTIP_TRIGGER_GAP;
    const spaceAbove = rootRect.top - bounds.top - reservedSpace;
    const spaceBelow = bounds.bottom - rootRect.bottom - reservedSpace;
    let nextSide = side;

    if (
      side === "top" &&
      spaceAbove < contentRect.height &&
      spaceBelow > spaceAbove
    ) {
      nextSide = "bottom";
    } else if (
      side === "bottom" &&
      spaceBelow < contentRect.height &&
      spaceAbove > spaceBelow
    ) {
      nextSide = "top";
    }

    setActualSide(nextSide);
    let shift = 0;

    if (contentRect.left < minLeft) {
      shift = minLeft - contentRect.left;
    } else if (contentRect.right > maxRight) {
      shift = maxRight - contentRect.right;
    }

    root.style.setProperty("--sito-ui-tooltip-shift-x", `${shift}px`);
  }, [side]);

  useEffect(installFocusNavigationTracking, []);

  const handleFocus = () => {
    if (!isFocusFromKeyboardNavigation()) return;
    setKeyboardFocus(true);
    keepVisible();
  };

  const handleBlur = (event: FocusEvent<HTMLSpanElement>) => {
    if (event.currentTarget.contains(event.relatedTarget)) return;
    setKeyboardFocus(false);
    setDismissed(false);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLSpanElement>) => {
    if (event.key !== "Escape") return;
    setDismissed(true);
  };

  return (
    <span
      ref={rootRef}
      className={classNames("sito-ui-tooltip", className)}
      data-side={actualSide}
      data-align={align}
      data-dismissed={dismissed || undefined}
      data-keyboard-focus={keyboardFocus || undefined}
      onKeyDown={handleKeyDown}
      onPointerEnter={keepVisible}
      onFocusCapture={handleFocus}
      onPointerDown={() => setKeyboardFocus(false)}
      onPointerLeave={() => setDismissed(false)}
      onBlur={handleBlur}
    >
      {children}
      <span
        ref={contentRef}
        className="sito-ui-tooltip__content"
        aria-hidden="true"
      >
        {label}
        {hotkey && <kbd className="sito-ui-tooltip__hotkey">{hotkey}</kbd>}
      </span>
    </span>
  );
}
