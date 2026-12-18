import { useCallback, useEffect, useRef, useState } from "react";

import { COPY_RESET_MS } from "./constants";
import type { CopyStatus, UseCopyTextReturn } from "./types";

/**
 * Copies `text` to the clipboard: `copied`, or `failed` when the browser
 * refuses (no permission, insecure page), back to `idle` after a moment.
 * @param text The text to copy.
 * @returns The current status and the `copy` action.
 */
export function useCopyText(text: string): UseCopyTextReturn {
  const [status, setStatus] = useState<CopyStatus>("idle");
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const settle = useCallback((next: CopyStatus) => {
    window.clearTimeout(timer.current);
    setStatus(next);
    timer.current = window.setTimeout(() => setStatus("idle"), COPY_RESET_MS);
  }, []);
  const copy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(text);
      settle("copied");
    } catch {
      settle("failed");
    }
  }, [text, settle]);
  return { status, copy };
}
