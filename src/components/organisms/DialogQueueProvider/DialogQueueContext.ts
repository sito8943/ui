import { createContext } from "react";

import type { DialogQueueContextValue } from "./types";

export const DialogQueueContext = createContext<DialogQueueContextValue | null>(
  null,
);
