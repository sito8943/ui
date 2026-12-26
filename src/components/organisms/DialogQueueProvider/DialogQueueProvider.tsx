import { useCallback, useMemo, useState } from "react";

import { DialogQueueContext } from "./DialogQueueContext";
import type {
  DialogQueueItem,
  DialogQueuePriority,
  DialogQueueProviderProps,
} from "./types";
import { enqueueItem, getActiveDialogId } from "./utils";

/**
 * Lets independent dialogs that open on their own take turns.
 * @param props App content that calls `useDialogQueueItem`.
 * @returns The children with access to the queue.
 */
export const DialogQueueProvider = ({ children }: DialogQueueProviderProps) => {
  const [queue, setQueue] = useState<readonly DialogQueueItem[]>([]);
  const [activeDialogId, setActiveDialogId] = useState<string | null>(null);

  // Resolved while rendering, once every dialog of the same commit is queued,
  // so the first one to mount does not take the turn of a higher priority.
  const nextActiveDialogId = getActiveDialogId(queue, activeDialogId);
  if (nextActiveDialogId !== activeDialogId) {
    setActiveDialogId(nextActiveDialogId);
  }

  const enqueue = useCallback(
    (dialogId: string, priority: DialogQueuePriority) => {
      setQueue((current) => enqueueItem(current, { dialogId, priority }));
    },
    [],
  );

  const remove = useCallback((dialogId: string) => {
    setQueue((current) => current.filter((item) => item.dialogId !== dialogId));
  }, []);

  const value = useMemo(
    () => ({ activeDialogId: nextActiveDialogId, enqueue, remove }),
    [enqueue, nextActiveDialogId, remove],
  );

  return (
    <DialogQueueContext.Provider value={value}>
      {children}
    </DialogQueueContext.Provider>
  );
};
