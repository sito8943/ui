import { type ForwardedRef, forwardRef } from "react";

import { useDelayedFlag } from "@/hooks/useDelayedFlag";
import { classNames } from "@/utils";
import type { SpinnerProps } from "./types";

const Spinner = forwardRef(function (
  props: SpinnerProps,
  ref: ForwardedRef<HTMLSpanElement>,
) {
  const { className, label, delay, ...rest } = props;
  const isAccessible = label !== undefined;
  const delayedShown = useDelayedFlag(true, delay ?? 0);

  if (delay !== undefined && !delayedShown) return null;

  return (
    <span
      data-sito-ui="spinner"
      {...rest}
      ref={ref}
      aria-hidden={isAccessible ? undefined : true}
      aria-label={label}
      role={isAccessible ? "status" : undefined}
      className={classNames("sito-ui-spinner", className)}
    />
  );
});

export default Spinner;
