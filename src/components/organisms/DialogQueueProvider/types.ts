import type { ReactNode } from "react";

import type { DIALOG_QUEUE_PRIORITY } from "./constants";

export type DialogQueuePriority =
  (typeof DIALOG_QUEUE_PRIORITY)[keyof typeof DIALOG_QUEUE_PRIORITY];

export type DialogQueueItem = {
  dialogId: string;
  priority: DialogQueuePriority;
};

export type DialogQueueContextValue = {
  activeDialogId: string | null;
  enqueue: (dialogId: string, priority: DialogQueuePriority) => void;
  remove: (dialogId: string) => void;
};

export type DialogQueueProviderProps = {
  children?: ReactNode;
};
