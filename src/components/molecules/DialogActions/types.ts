import type { ElementType, ReactNode } from "react";

import type { ButtonProps } from "@/components/atoms/Button";

export type DialogActionButtonProps = ButtonProps<ElementType> & {
  id: string;
};

type DialogActionButtonOverrides = Partial<ButtonProps<ElementType>> &
  Record<string, unknown>;

export type DialogActionsProps = {
  primaryText: ReactNode;
  cancelText?: ReactNode;
  onPrimaryClick?: () => void;
  onCancel?: () => void;
  primaryProps?: DialogActionButtonOverrides;
  cancelProps?: DialogActionButtonOverrides;
  isLoading?: boolean;
  loadingIndicator?: ReactNode;
  /** Disables the primary button only; cancel stays available. */
  disabled?: boolean;
  primaryType?: "button" | "submit" | "reset";
  containerClassName?: string;
  primaryClassName?: string;
  cancelClassName?: string;
  alignEnd?: boolean;
  primaryName?: string;
  primaryAriaLabel?: string;
  cancelName?: string;
  cancelAriaLabel?: string;
  extraActions?: DialogActionButtonProps[];
};
