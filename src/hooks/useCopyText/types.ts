export type CopyStatus = "idle" | "copied" | "failed";

export interface UseCopyTextReturn {
  status: CopyStatus;
  copy: () => Promise<void>;
}
