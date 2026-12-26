import { useContext, useEffect } from "react";

import {
  DIALOG_QUEUE_PRIORITY,
  DialogQueueContext,
  type DialogQueuePriority,
} from "@/components/organisms/DialogQueueProvider";

/**
 * Queues a dialog that opens on its own until its turn comes.
 * @param dialogId Id of the dialog, unique within the provider.
 * @param wantsToShow Whether the dialog wants to be open; false leaves the queue.
 * @param priority Order between waiting dialogs. Defaults to `NORMAL`.
 * @returns Whether it is this dialog's turn; pass it to `open`.
 */
export const useDialogQueueItem = (
  dialogId: string,
  wantsToShow: boolean,
  priority: DialogQueuePriority = DIALOG_QUEUE_PRIORITY.NORMAL,
): boolean => {
  const queue = useContext(DialogQueueContext);

  if (!queue) {
    throw new Error(
      "useDialogQueueItem must be used inside a DialogQueueProvider.",
    );
  }

  const { activeDialogId, enqueue, remove } = queue;

  useEffect(() => {
    if (!wantsToShow) return;

    return () => remove(dialogId);
  }, [dialogId, remove, wantsToShow]);

  // Apart from the removal, so a new priority does not lose the place in line.
  useEffect(() => {
    if (wantsToShow) enqueue(dialogId, priority);
  }, [dialogId, enqueue, priority, wantsToShow]);

  return wantsToShow && activeDialogId === dialogId;
};
