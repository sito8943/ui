import { useEffect, useRef, useState } from "react";

import { LOADING_MIN_VISIBLE_MS, LOADING_SHOW_DELAY_MS } from "./constants";

/**
 * `active`, but late and steady: true only once `active` has lasted `delay`,
 * then kept at least `minVisible` even if `active` ends sooner. For loading
 * placeholders: a fast answer shows none, and a slow one never flashes.
 * @param active Whether the wait is running.
 * @param delay Milliseconds before the flag turns on.
 * @param minVisible Minimum milliseconds the flag stays on once shown.
 * @returns The delayed flag.
 */
export function useDelayedFlag(
  active: boolean,
  delay: number = LOADING_SHOW_DELAY_MS,
  minVisible: number = LOADING_MIN_VISIBLE_MS,
): boolean {
  const [shown, setShown] = useState(false);
  const shownAt = useRef(0);

  useEffect(() => {
    if (active && !shown) {
      const timer = setTimeout(() => {
        shownAt.current = Date.now();
        setShown(true);
      }, delay);
      return () => clearTimeout(timer);
    }
    if (!active && shown) {
      const left = shownAt.current + minVisible - Date.now();
      const timer = setTimeout(() => setShown(false), Math.max(0, left));
      return () => clearTimeout(timer);
    }
    return undefined;
  }, [active, shown, delay, minVisible]);

  return shown;
}
