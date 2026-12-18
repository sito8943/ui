import { classNames } from "@/utils";
import type { EmptyStateProps } from "./types";

/** A section with nothing to show: a title, why, and its one way forward. */
export const EmptyState = (props: EmptyStateProps) => {
  const { title, text, action, className, ...rest } = props;
  return (
    <div
      data-sito-ui="empty-state"
      {...rest}
      className={classNames("sito-ui-empty-state", className)}
    >
      {title && <h2 className="sito-ui-empty-state__title">{title}</h2>}
      {text && <p className="sito-ui-empty-state__text">{text}</p>}
      {action}
    </div>
  );
};
