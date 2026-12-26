import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";

import {
  Button,
  Dialog,
  DIALOG_QUEUE_PRIORITY,
  DialogActions,
  DialogQueueProvider,
  useDialog,
  useDialogQueueItem,
} from "@/main";

const bodyStyle = { display: "grid", gap: 16, padding: "0 24px 24px" };

const QueueDemo = () => {
  const [wantsTips, setWantsTips] = useState(true);
  const [wantsNews, setWantsNews] = useState(true);
  const confirm = useDialog(false);
  const tipsOpen = useDialogQueueItem("tips", wantsTips);
  const newsOpen = useDialogQueueItem(
    "news",
    wantsNews,
    DIALOG_QUEUE_PRIORITY.HIGH,
  );

  const showBoth = () => {
    setWantsTips(true);
    setWantsNews(true);
  };
  const discardNews = () => {
    confirm.handleClose();
    setWantsNews(false);
  };

  return (
    <div style={{ padding: 24 }}>
      <Button variant="submit" color="primary" onClick={showBoth}>
        Show both
      </Button>
      <Dialog title="Tips" open={tipsOpen} onClose={() => setWantsTips(false)}>
        <div style={bodyStyle}>
          <p style={{ margin: 0 }}>Normal priority: waits for its turn.</p>
        </div>
      </Dialog>
      <Dialog title="News" open={newsOpen} onClose={() => setWantsNews(false)}>
        <div style={bodyStyle}>
          <p style={{ margin: 0 }}>High priority: shows first.</p>
          <DialogActions
            primaryText="Discard"
            primaryType="button"
            onPrimaryClick={confirm.handleOpen}
          />
        </div>
      </Dialog>
      <Dialog
        title="Discard the news?"
        open={confirm.open}
        onClose={confirm.handleClose}
      >
        <div style={bodyStyle}>
          <p style={{ margin: 0 }}>Stacked on top, outside the queue.</p>
          <DialogActions
            primaryText="Discard"
            cancelText="Cancel"
            primaryType="button"
            onPrimaryClick={discardNews}
            onCancel={confirm.handleClose}
          />
        </div>
      </Dialog>
    </div>
  );
};

const meta = {
  title: "Organisms/DialogQueueProvider",
  component: DialogQueueProvider,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof DialogQueueProvider>;

export default meta;

type Story = StoryObj<typeof meta>;

export const TwoAutomaticDialogs: Story = {
  render: () => (
    <DialogQueueProvider>
      <QueueDemo />
    </DialogQueueProvider>
  ),
};
