import { Trash2 } from "lucide-react";
import { useState } from "react";

/**
 * Confirmation dialog before permanently deleting a task.
 *
 * @param {{ task: object, onConfirm: () => void, onClose: () => void }} props
 */
export default function ConfirmDeleteModal({ task, onConfirm, onClose }) {
  const [deleting, setDeleting] = useState(false);

  async function handleConfirm() {
    try {
      setDeleting(true);
      await onConfirm();
    } finally {
      setDeleting(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative bg-white dark:bg-slate-800 rounded-2xl shadow-2xl w-full max-w-sm ring-1 ring-slate-200 dark:ring-slate-700 p-6 text-center"
        onClick={(e) => e.stopPropagation()}
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="delete-title"
      >
        {/* Icon */}
        <div className="w-12 h-12 rounded-2xl bg-red-50 dark:bg-red-900/30 flex items-center justify-center mx-auto mb-3">
          <Trash2 size={20} className="text-red-500" />
        </div>

        <h3 id="delete-title" className="font-semibold text-slate-800 dark:text-slate-100 mb-1">
          Delete task?
        </h3>
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-5">
          <span className="font-medium text-slate-700 dark:text-slate-300">
            &ldquo;{task.title}&rdquo;
          </span>{" "}
          will be permanently removed. This cannot be undone.
        </p>

        {/* Actions */}
        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2 rounded-xl text-sm text-slate-600 dark:text-slate-300 ring-1 ring-slate-200 dark:ring-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleConfirm}
            disabled={deleting}
            className="flex-1 px-4 py-2 rounded-xl text-sm font-medium bg-red-500 hover:bg-red-600 disabled:opacity-60 text-white transition-colors shadow-sm"
          >
            {deleting ? "Deleting…" : "Delete"}
          </button>
        </div>
      </div>
    </div>
  );
}
