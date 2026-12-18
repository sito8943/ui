import type { HTMLAttributes, ReactNode } from "react";

export interface LoadErrorProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  "children" | "role"
> {
  /** What failed. */
  message: ReactNode;
  retryLabel: ReactNode;
  onRetry: () => void;
  /** Glyph before the message (decorative). */
  icon?: ReactNode;
  /** Glyph inside the retry button (decorative). */
  retryIcon?: ReactNode;
  /** The server's request id for the failure: shown with a copy button. */
  errorId?: string | undefined;
  /** Text before the id, shown as `{errorIdLabel}: {errorId}`. */
  errorIdLabel?: string | undefined;
  /** Visible text and accessible name of the copy button. */
  copyLabel?: string | undefined;
  /** Replaces `copyLabel` after a successful copy. */
  copiedLabel?: string | undefined;
  /** Replaces `copyLabel` when the browser refuses to copy. */
  copyFailedLabel?: string | undefined;
  /**
   * In a dialog or a card: one line, no border or background of its own
   * (`data-compact`).
   */
  compact?: boolean | undefined;
}

export interface LoadingStatusProps extends Omit<
  HTMLAttributes<HTMLParagraphElement>,
  "children" | "role"
> {
  /** What is loading, read by screen readers too. */
  label: ReactNode;
}

export type LoadStatusState = "loading" | "error" | (string & {});

/**
 * A query's first answer: a skeleton or spinner while it loads, the failure
 * with a retry when it fails, nothing otherwise.
 */
export type LoadStatusProps = Omit<LoadErrorProps, "compact"> & {
  /** `loading` and `error` render; any other value renders nothing. */
  status: LoadStatusState;
  loadingLabel: ReactNode;
  /** Placeholders for the content, in place of the spinner (`Skeleton`). */
  skeleton?: ReactNode;
};

export interface EmptyStateProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  "children" | "title"
> {
  title?: ReactNode;
  /** Why it is empty. */
  text?: ReactNode;
  /** The one way forward: a button or link. */
  action?: ReactNode;
}

export interface NoResultsProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  "children" | "title"
> {
  /** The message naming what was searched, already formatted by the caller. */
  message: ReactNode;
  clearLabel: ReactNode;
  onClear: () => void;
  /** Glyph inside the clear button (decorative). */
  clearIcon?: ReactNode;
}
