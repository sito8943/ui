import { Button } from "@/components/atoms/Button";
import { useCopyText } from "@/hooks/useCopyText";
import { classNames } from "@/utils";
import type { LoadErrorProps } from "./types";

/**
 * Something the server did not answer: what failed, an optional copyable
 * error id, and a button to ask again. A card on its own screen; `compact`
 * inside a dialog or a card.
 */
export const LoadError = (props: LoadErrorProps) => {
  const {
    message,
    retryLabel,
    onRetry,
    icon,
    retryIcon,
    errorId,
    errorIdLabel = "Error ID",
    copyLabel = "Copy",
    copiedLabel = "Copied",
    copyFailedLabel = "Copy failed",
    compact = false,
    className,
    ...rest
  } = props;
  const { status, copy } = useCopyText(errorId ?? "");
  const copyText =
    status === "copied"
      ? copiedLabel
      : status === "failed"
        ? copyFailedLabel
        : copyLabel;

  return (
    <div
      data-sito-ui="load-error"
      {...rest}
      role="alert"
      data-compact={compact || undefined}
      className={classNames("sito-ui-load-error", className)}
    >
      <p className="sito-ui-load-error__message">
        {icon && <span aria-hidden="true">{icon}</span>}
        {message}
      </p>
      {errorId && (
        <p className="sito-ui-load-error__id">
          {errorIdLabel}: {errorId}
          <button
            type="button"
            className="sito-ui-load-error__copy"
            onClick={() => void copy()}
            aria-label={`${copyLabel} ${errorIdLabel}`}
          >
            <span role="status" aria-live="polite">
              {copyText}
            </span>
          </button>
        </p>
      )}
      <Button variant="outlined" onClick={onRetry}>
        {retryIcon && <span aria-hidden="true">{retryIcon}</span>}
        {retryLabel}
      </Button>
    </div>
  );
};
