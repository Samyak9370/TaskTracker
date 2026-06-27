import { Moon, Sun, ListTodo } from "lucide-react";
import { useTheme } from "../../context/ThemeContext.jsx";

/**
 * Top navigation bar.
 * Shows the app logo and a dark-mode toggle.
 */
export default function Navbar() {
  const { dark, toggleTheme } = useTheme();

  return (
    <header className="sticky top-0 z-30 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-100 dark:border-slate-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">

        {/* Logo */}
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-blue-600 flex items-center justify-center shadow-sm">
            <ListTodo size={14} className="text-white" />
          </div>
          <span className="font-bold text-slate-800 dark:text-slate-100 tracking-tight text-sm">
            Task Tracker
          </span>
        </div>

        {/* Dark mode toggle */}
        <button
          onClick={toggleTheme}
          aria-label="Toggle dark mode"
          className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400 transition-colors"
        >
          {dark ? <Sun size={16} /> : <Moon size={16} />}
        </button>
      </div>
    </header>
  );
}
