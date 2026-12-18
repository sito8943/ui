import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import {
  LOADING_MIN_VISIBLE_MS,
  LOADING_SHOW_DELAY_MS,
  useDelayedFlag,
} from "@/main";

beforeEach(() => vi.useFakeTimers());
afterEach(() => vi.useRealTimers());

const setup = (active: boolean) =>
  renderHook(({ on }) => useDelayedFlag(on), { initialProps: { on: active } });

describe("useDelayedFlag", () => {
  it("never shows for a wait shorter than the delay", () => {
    const { result, rerender } = setup(true);
    act(() => vi.advanceTimersByTime(LOADING_SHOW_DELAY_MS - 1));
    rerender({ on: false });
    act(() => vi.advanceTimersByTime(LOADING_SHOW_DELAY_MS));
    expect(result.current).toBe(false);
  });

  it("shows once the wait passes the delay", () => {
    const { result } = setup(true);
    expect(result.current).toBe(false);
    act(() => vi.advanceTimersByTime(LOADING_SHOW_DELAY_MS));
    expect(result.current).toBe(true);
  });

  it("stays shown for the minimum even when the wait ends right away", () => {
    const { result, rerender } = setup(true);
    act(() => vi.advanceTimersByTime(LOADING_SHOW_DELAY_MS));
    rerender({ on: false });
    act(() => vi.advanceTimersByTime(LOADING_MIN_VISIBLE_MS - 1));
    expect(result.current).toBe(true);
    act(() => vi.advanceTimersByTime(1));
    expect(result.current).toBe(false);
  });

  it("hides at once when it was already shown long enough", () => {
    const { result, rerender } = setup(true);
    act(() =>
      vi.advanceTimersByTime(LOADING_SHOW_DELAY_MS + LOADING_MIN_VISIBLE_MS),
    );
    rerender({ on: false });
    act(() => vi.advanceTimersByTime(0));
    expect(result.current).toBe(false);
  });
});
