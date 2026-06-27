import { Outlet } from "react-router-dom";
import Navbar from "./Navbar.jsx";

/**
 * Shared page shell.
 * The <Outlet /> renders whichever child route is active.
 */
export default function MainLayout() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 transition-colors duration-200">
      <Navbar />
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        <Outlet />
      </main>
    </div>
  );
}
