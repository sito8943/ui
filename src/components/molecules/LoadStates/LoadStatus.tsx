import { LoadError } from "./LoadError";
import { LoadingStatus } from "./LoadingStatus";
import type { LoadStatusProps } from "./types";

/**
 * Renders `skeleton` (or `LoadingStatus` without one) while `status` is
 * `loading`, a compact `LoadError` when it is `error`, nothing otherwise.
 */
export const LoadStatus = (props: LoadStatusProps) => {
  const { status, loadingLabel, skeleton, ...error } = props;
  if (status === "loading")
    return skeleton ?? <LoadingStatus label={loadingLabel} />;
  if (status === "error") return <LoadError compact {...error} />;
  return null;
};
