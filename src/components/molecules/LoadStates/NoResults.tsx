import { Button } from "@/components/atoms/Button";
import { classNames } from "@/utils";
import type { NoResultsProps } from "./types";

/** A search that found nothing: says what was searched and clears it. */
export const NoResults = (props: NoResultsProps) => {
  const { message, clearLabel, onClear, clearIcon, className, ...rest } = props;
  return (
    <div
      data-sito-ui="no-results"
      {...rest}
      className={classNames("sito-ui-empty-state", className)}
    >
      <p className="sito-ui-empty-state__text">{message}</p>
      <Button variant="outlined" onClick={onClear}>
        {clearIcon && <span aria-hidden="true">{clearIcon}</span>}
        {clearLabel}
      </Button>
    </div>
  );
};
