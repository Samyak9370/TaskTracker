import { Search } from "lucide-react";

/**
 * Controlled search input.
 *
 * @param {{ value: string, onChange: (val: string) => void, placeholder?: string }} props
 */
export default function SearchBar({ value, onChange, placeholder = "Search tasks…" }) {
  return (
    <div className="relative flex-1">
      <Search
        size={14}
        className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
      />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full pl-9 pr-4 py-2 rounded-xl text-sm bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 ring-1 ring-slate-200 dark:ring-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-400 shadow-sm placeholder:text-slate-400 transition"
      />
    </div>
  );
}
