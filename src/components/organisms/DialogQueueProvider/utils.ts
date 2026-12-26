import type { DialogQueueItem } from "./types";

/**
 * Adds a dialog in arrival order, or changes its priority in place.
 * @param queue Waiting and visible dialogs in arrival order.
 * @param item Dialog to add or update.
 * @returns The next queue; the same one when nothing changes.
 */
export const enqueueItem = (
  queue: readonly DialogQueueItem[],
  item: DialogQueueItem,
): readonly DialogQueueItem[] => {
  const current = queue.find(({ dialogId }) => dialogId === item.dialogId);

  if (!current) return [...queue, item];
  if (current.priority === item.priority) return queue;

  return queue.map((queued) => (queued === current ? item : queued));
};

/**
 * Picks the dialog to show. The visible one keeps its turn until it leaves the
 * queue; then the highest priority goes first, in arrival order.
 * @param queue Waiting and visible dialogs in arrival order.
 * @param activeDialogId Dialog visible until now.
 * @returns The dialog to show, or null when the queue is empty.
 */
export const getActiveDialogId = (
  queue: readonly DialogQueueItem[],
  activeDialogId: string | null,
): string | null => {
  if (queue.some(({ dialogId }) => dialogId === activeDialogId)) {
    return activeDialogId;
  }

  const [first, ...rest] = queue;
  if (!first) return null;

  return rest.reduce(
    (best, item) => (item.priority > best.priority ? item : best),
    first,
  ).dialogId;
};
