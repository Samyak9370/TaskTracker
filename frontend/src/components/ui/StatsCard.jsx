const ACCENT_CLASSES = {
  slate:   "from-slate-500   to-slate-600",
  amber:   "from-amber-400   to-amber-500",
  blue:    "from-blue-500    to-blue-600",
  emerald: "from-emerald-400 to-emerald-500",
};

/**
 * Summary metric card shown at the top of the dashboard.
 *
 * @param {{ label: string, value: number, icon: LucideIcon, accent: string }} props
 */
export default function StatsCard({ label, value, icon: Icon, accent }) {
  const gradient = ACCENT_CLASSES[accent] ?? ACCENT_CLASSES.blue;

  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl p-5 shadow-sm ring-1 ring-slate-100 dark:ring-slate-700 flex items-center gap-4 hover:shadow-md transition-shadow">
      <div
        className={`w-11 h-11 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center shadow-sm flex-shrink-0`}
      >
        <Icon size={20} className="text-white" />
      </div>
      <div>
        <p className="text-2xl font-bold text-slate-800 dark:text-slate-100 leading-none">
          {value}
        </p>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{label}</p>
      </div>
    </div>
  );
}
