"use client";

import { useState } from "react";
import { AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import type { User } from "@/types/user";

interface DeleteDialogProps {
  open: boolean;
  users: User[];
  onClose: () => void;
  onConfirm: () => Promise<void>;
}

export function DeleteDialog({ open, users, onClose, onConfirm }: DeleteDialogProps) {
  const [pending, setPending] = useState(false);
  const count = users.length;

  const handleConfirm = async () => {
    setPending(true);
    try {
      await onConfirm();
      onClose();
    } catch {
      // The caller reports the failure with a toast; keep the dialog open.
    } finally {
      setPending(false);
    }
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={count > 1 ? `Delete ${count} users?` : "Delete user?"}
      size="sm"
      footer={
        <>
          <Button type="button" variant="secondary" onClick={onClose} disabled={pending}>
            Cancel
          </Button>
          <Button type="button" variant="danger" onClick={handleConfirm} loading={pending}>
            {count > 1 ? `Delete ${count} users` : "Delete user"}
          </Button>
        </>
      }
    >
      <div className="flex gap-3">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-negative/10 text-negative">
          <AlertTriangle className="h-5 w-5" aria-hidden="true" />
        </span>
        <div className="space-y-1.5 text-sm">
          <p className="text-ink">
            {count > 1
              ? `This will permanently remove ${count} users from your workspace.`
              : `This will permanently remove ${users[0]?.name ?? "this user"} from your workspace.`}
          </p>
          <p className="text-muted">This action can&apos;t be undone.</p>
        </div>
      </div>
    </Modal>
  );
}
