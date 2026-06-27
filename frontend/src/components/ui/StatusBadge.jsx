import { Clock, AlertCircle, CheckCircle2 } from "lucide-react";

const STATUS_CONFIG = {
  pending: {
    label: "Pending",
    icon:  Clock,
    className:
      "bg-amber-50 text-amber-700 ring-amber-200 dark:bg-amber-900/30 dark:text-amber-300 dark:ring-amber-700",
  },
  in_progress: {
    label: "In Progress",
    icon:  AlertCircle,
    className:
      "bg-blue-50 text-blue-700 ring-blue-200 dark:bg-blue-900/30 dark:text-blue-300 dark:ring-blue-700",
  },
  completed: {
    label: "Completed",
    icon:  CheckCircle2,
    className:
      "bg-emerald-50 text-emerald-700 ring-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-300 dark:ring-emerald-700",
  },
};

/**
 * Coloured pill badge for a task status.
 *
 * @param {{ status: "pending" | "in_progress" | "completed" }} props
 */
export default function StatusBadge({ status }) {
  const config = STATUS_CONFIG[status] ?? STATUS_CONFIG.pending;
  const Icon   = config.icon;

  return (
    <span
      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium ring-1 ${config.className}`}
    >
      <Icon size={11} />
      {config.label}
    </span>
  );
}
