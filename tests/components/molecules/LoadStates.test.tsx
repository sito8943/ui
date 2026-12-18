import { act, fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { EmptyState, LoadError, LoadStatus, NoResults, Skeleton } from "@/main";

const errorProps = {
  message: "Failed",
  retryLabel: "Retry",
  onRetry: () => {},
};

const base = { ...errorProps, loadingLabel: "Loading people" };

describe("LoadError", () => {
  it("shows no id line without an error id and retries", () => {
    const onRetry = vi.fn();
    render(<LoadError message="Failed" retryLabel="Retry" onRetry={onRetry} />);
    expect(screen.getByRole("alert")).toBeInTheDocument();
    expect(screen.queryByText(/Error ID/)).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Retry" }));
    expect(onRetry).toHaveBeenCalledOnce();
  });

  it("shows the error id and copies it", async () => {
    const writeText = vi.fn(async () => {});
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText },
      configurable: true,
    });
    render(<LoadError {...errorProps} errorId="abc-123" />);
    expect(screen.getByText(/Error ID: abc-123/)).toBeInTheDocument();
    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: "Copy Error ID" }));
    });
    expect(writeText).toHaveBeenCalledWith("abc-123");
    expect(screen.getByText("Copied")).toBeInTheDocument();
  });

  it("takes its labels from props", () => {
    render(
      <LoadError
        {...errorProps}
        errorId="x"
        errorIdLabel="ID de error"
        copyLabel="Copiar"
      />,
    );
    expect(screen.getByText(/ID de error: x/)).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Copiar ID de error" }),
    ).toBeInTheDocument();
  });
});

describe("LoadStatus", () => {
  it("shows the skeleton while loading, in place of the spinner", () => {
    const { container } = render(
      <LoadStatus
        {...base}
        status="loading"
        skeleton={<Skeleton label="Loading people" />}
      />,
    );
    expect(container.querySelector(".sito-ui-skeleton")).not.toBeNull();
    expect(container.querySelector(".sito-ui-loading-status")).toBeNull();
  });

  it("keeps the spinner without a skeleton", () => {
    const { container } = render(<LoadStatus {...base} status="loading" />);
    expect(container.querySelector(".sito-ui-loading-status")).not.toBeNull();
  });

  it("shows a compact error on error", () => {
    render(<LoadStatus {...base} status="error" />);
    expect(screen.getByRole("alert")).toHaveAttribute("data-compact", "true");
  });

  it("shows nothing once the content is there", () => {
    const { container } = render(<LoadStatus {...base} status="ready" />);
    expect(container.firstChild).toBeNull();
  });
});

describe("EmptyState and NoResults", () => {
  it("renders title, text and action", () => {
    render(
      <EmptyState
        title="No notes"
        text="Create one"
        action={<button>New</button>}
      />,
    );
    expect(
      screen.getByRole("heading", { name: "No notes" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Create one")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "New" })).toBeInTheDocument();
  });

  it("names the query and clears it", () => {
    const onClear = vi.fn();
    render(
      <NoResults
        message='Nothing for "cat"'
        clearLabel="Clear"
        onClear={onClear}
      />,
    );
    expect(screen.getByText('Nothing for "cat"')).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Clear" }));
    expect(onClear).toHaveBeenCalledOnce();
  });
});
