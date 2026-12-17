"use client";

import { AlertDialog } from "radix-ui";
import { RotateCcw } from "lucide-react";

interface ResetProgressDialogProps {
  completedCount: number;
  onConfirm: () => void;
}

export function ResetProgressDialog({ completedCount, onConfirm }: ResetProgressDialogProps) {
  return (
    <AlertDialog.Root>
      <AlertDialog.Trigger asChild>
        <button
          type="button"
          className="btn-secondary w-full xs:w-auto"
          disabled={completedCount === 0}
        >
          <RotateCcw size={14} aria-hidden /> Reset
        </button>
      </AlertDialog.Trigger>
      <AlertDialog.Portal>
        <AlertDialog.Overlay className="fixed inset-0 z-[60] bg-black/70 backdrop-blur-md animate-in fade-in-0" />
        <AlertDialog.Content className="glass-strong fixed top-1/2 left-1/2 z-[61] w-[min(420px,calc(100vw-2rem))] -translate-x-1/2 -translate-y-1/2 rounded-2xl p-6 animate-in fade-in-0 zoom-in-95">
          <AlertDialog.Title className="text-lg font-semibold tracking-tight text-ink">
            Reset all progress?
          </AlertDialog.Title>
          <AlertDialog.Description className="mt-2 text-sm leading-relaxed text-muted">
            This clears all {completedCount} completed milestones stored in your browser. This action
            cannot be undone.
          </AlertDialog.Description>
          <div className="mt-6 flex justify-end gap-3">
            <AlertDialog.Cancel asChild>
              <button type="button" className="btn-secondary !px-4 !py-2 !text-sm">
                Cancel
              </button>
            </AlertDialog.Cancel>
            <AlertDialog.Action asChild>
              <button
                type="button"
                className="btn-primary !px-4 !py-2 !text-sm"
                onClick={onConfirm}
              >
                Reset progress
              </button>
            </AlertDialog.Action>
          </div>
        </AlertDialog.Content>
      </AlertDialog.Portal>
    </AlertDialog.Root>
  );
}
