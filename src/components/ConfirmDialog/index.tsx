import { forwardRef } from "react";
import AppDialog from "@/components/AppDialog";
import { Button } from "@/components/ui/button";
import {
  useDialogControl,
  type DialogControlRef,
} from "@/hooks/useDialogControl";

interface ConfirmDialogProps {
  title?: string;
  description?: string;
  onConfirm?: () => void;
  confirmText?: string;
  cancelText?: string;
  children?: React.ReactNode;
}

export type ConfirmDialogRef = DialogControlRef<ConfirmDialogProps>;

const ConfirmDialog = forwardRef<ConfirmDialogRef>((_props, ref) => {
  const { open, setOpen, payload } = useDialogControl(ref);

  const handleConfirm = () => {
    payload?.onConfirm?.();
    setOpen(false);
  };

  return (
    <AppDialog
      open={open}
      onOpenChange={setOpen}
      title={payload?.title || "確認操作"}
      size="lg"
      description={payload?.description || "確定要執行此操作嗎？"}
      footer={
        <>
          <Button variant="outline" onClick={() => setOpen(false)}>
            {payload?.cancelText || "取消"}
          </Button>
          <Button variant="destructive" onClick={handleConfirm}>
            {payload?.confirmText || "確認"}
          </Button>
        </>
      }
    >
      {payload?.children || null}
    </AppDialog>
  );
});

ConfirmDialog.displayName = "ConfirmDialog";

export default ConfirmDialog;
