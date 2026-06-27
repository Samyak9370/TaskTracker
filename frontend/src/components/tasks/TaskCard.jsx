import { Edit2, Trash2, CalendarDays } from "lucide-react";
import StatusBadge from "../ui/StatusBadge.jsx";
import { formatDate } from "../../utils/helpers.js";

/**
 * Individual task card displayed in the grid.
 *
 * @param {{ task: object, onEdit: (task) => void, onDelete: (task) => void }} props
 */
export default function TaskCard({ task, onEdit, onDelete }) {
  return (
    <article className="bg-white dark:bg-slate-800 rounded-2xl p-5 shadow-sm ring-1 ring-slate-100 dark:ring-slate-700 hover:shadow-md hover:-translate-y-0.5 transition-all group">

      {/* Header: title + status badge */}
      <div className="flex justify-between items-start gap-3 mb-2">
        <h3 className="font-semibold text-slate-800 dark:text-slate-100 text-sm leading-snug line-clamp-1 flex-1">
          {task.title}
        </h3>
        <StatusBadge status={task.status} />
      </div>

      {/* Description */}
      <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed mb-4">
        {task.description}
      </p>

      {/* Footer: date + action buttons */}
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-1 text-xs text-slate-400 dark:text-slate-500">
          <CalendarDays size={11} />
          {formatDate(task.createdAt)}
        </span>

        {/* Revealed on card hover */}
        <div className="flex gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={() => onEdit(task)}
            aria-label="Edit task"
            className="p-1.5 rounded-lg bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/50 transition-colors"
          >
            <Edit2 size={13} />
          </button>
          <button
            onClick={() => onDelete(task)}
            aria-label="Delete task"
            className="p-1.5 rounded-lg bg-red-50 dark:bg-red-900/30 text-red-500 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/50 transition-colors"
          >
            <Trash2 size={13} />
          </button>
        </div>
      </div>
    </article>
  );
}
