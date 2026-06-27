/**
 * Format an ISO date string into a human-readable label.
 * e.g. "Jun 28, 2026"
 */
export function formatDate(iso) {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day:   "numeric",
    year:  "numeric",
  });
}

/**
 * Combine class names, filtering out falsy values.
 * Lightweight alternative to clsx for simple cases.
 */
export function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

/**
 * Status display metadata used across badges, filters, and dropdowns.
 */
export const STATUS_OPTIONS = [
  { value: "pending",     label: "Pending"     },
  { value: "in_progress", label: "In Progress" },
  { value: "completed",   label: "Completed"   },
];

export const FILTER_OPTIONS = [
  { value: "all",         label: "All"         },
  ...STATUS_OPTIONS,
];

export const SORT_OPTIONS = [
  { value: "newest", label: "Newest first" },
  { value: "oldest", label: "Oldest first" },
];
