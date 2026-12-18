import { type ForwardedRef, forwardRef } from "react";

import { classNames } from "@/utils";
import { SKELETON_COUNT } from "./constants";
import type { SkeletonProps } from "./types";

/**
 * Placeholder shapes for a section's first load, announced once as `label`.
 * The shapes are hidden from assistive tech and fade in after the loading
 * delay, so a quick answer shows none.
 */
const Skeleton = forwardRef(function (
  props: SkeletonProps,
  ref: ForwardedRef<HTMLDivElement>,
) {
  const {
    variant = "rows",
    count = SKELETON_COUNT[variant],
    label,
    className,
    ...rest
  } = props;
  const isAccessible = label !== undefined;

  return (
    <div
      data-sito-ui="skeleton"
      {...rest}
      ref={ref}
      data-variant={variant}
      role={isAccessible ? "status" : undefined}
      aria-busy={isAccessible ? true : undefined}
      aria-hidden={isAccessible ? undefined : true}
      className={classNames("sito-ui-skeleton", className)}
    >
      {isAccessible && <span className="sito-ui-visually-hidden">{label}</span>}
      <div aria-hidden="true" className="sito-ui-skeleton__shapes">
        {variant === "block" ? (
          <span className="sito-ui-skeleton__block" />
        ) : (
          Array.from({ length: count }, (_, index) => (
            <span key={index} className="sito-ui-skeleton__item">
              <span className="sito-ui-skeleton__block sito-ui-skeleton__title" />
              {variant === "rows" && (
                <span className="sito-ui-skeleton__block sito-ui-skeleton__meta" />
              )}
            </span>
          ))
        )}
      </div>
    </div>
  );
});

export default Skeleton;
