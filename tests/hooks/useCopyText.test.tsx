import { act, renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { COPY_RESET_MS, useCopyText } from "@/main";

const mockClipboard = (writeText: () => Promise<void>) =>
  Object.defineProperty(navigator, "clipboard", {
    value: { writeText },
    configurable: true,
  });

describe("useCopyText", () => {
  it("copies and resets to idle", async () => {
    vi.useFakeTimers();
    const writeText = vi.fn(async () => {});
    mockClipboard(writeText);
    const { result } = renderHook(() => useCopyText("abc"));
    await act(async () => result.current.copy());
    expect(writeText).toHaveBeenCalledWith("abc");
    expect(result.current.status).toBe("copied");
    act(() => vi.advanceTimersByTime(COPY_RESET_MS));
    expect(result.current.status).toBe("idle");
  });

  it("reports failed when the clipboard refuses", async () => {
    mockClipboard(async () => {
      throw new Error("denied");
    });
    const { result } = renderHook(() => useCopyText("abc"));
    await act(async () => result.current.copy());
    expect(result.current.status).toBe("failed");
  });
});
