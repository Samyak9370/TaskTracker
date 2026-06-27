import { ClipboardList, Plus } from "lucide-react";

/**
 * Shown when no tasks match the current filter/search.
 *
 * @param {{ onAdd: () => void }} props
 */
export default function EmptyState({ onAdd }) {
  return (
    <div className="col-span-full flex flex-col items-center justify-center py-20 text-center">
      <div className="w-16 h-16 rounded-2xl bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center mb-4">
        <ClipboardList size={28} className="text-blue-400" />
      </div>
      <p className="text-slate-700 dark:text-slate-300 font-semibold mb-1">
        No tasks available
      </p>
      <p className="text-sm text-slate-400 dark:text-slate-500 mb-5">
        Create your first task to get started.
      </p>
      <button
        onClick={onAdd}
        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium transition-colors shadow-sm"
      >
        <Plus size={15} /> Add Task
      </button>
    </div>
  );
}
