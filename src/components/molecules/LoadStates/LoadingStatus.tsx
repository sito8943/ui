import { Spinner } from "@/components/atoms/Spinner";
import { classNames } from "@/utils";
import type { LoadingStatusProps } from "./types";

/** A spinner and what is loading, in muted text. Fades in after the delay. */
export const LoadingStatus = (props: LoadingStatusProps) => {
  const { label, className, ...rest } = props;
  return (
    <p
      data-sito-ui="loading-status"
      {...rest}
      role="status"
      className={classNames(
        "sito-ui-loading-status",
        "sito-ui-loading-in",
        className,
      )}
    >
      <Spinner />
      {label}
    </p>
  );
};
