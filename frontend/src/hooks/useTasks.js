import { useMemo, useState } from "react";
import { useTaskContext } from "../context/TaskContext.jsx";

/**
 * Extends TaskContext with local search, filter, and sort state.
 * All heavy lifting stays in one place so components stay thin.
 */
export function useTasks() {
  const context = useTaskContext();

  const [search, setSearch]   = useState("");
  const [filter, setFilter]   = useState("all");   // all | pending | in_progress | completed
  const [sort, setSort]       = useState("newest"); // newest | oldest

  const visibleTasks = useMemo(() => {
    let list = [...context.tasks];

    // Filter by status
    if (filter !== "all") {
      list = list.filter((t) => t.status === filter);
    }

    // Filter by search query (title + description)
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (t) =>
          t.title.toLowerCase().includes(q) ||
          t.description.toLowerCase().includes(q)
      );
    }

    // Sort by creation date
    list.sort((a, b) =>
      sort === "newest"
        ? new Date(b.createdAt) - new Date(a.createdAt)
        : new Date(a.createdAt) - new Date(b.createdAt)
    );

    return list;
  }, [context.tasks, filter, search, sort]);

  const stats = useMemo(
    () => ({
      total:       context.tasks.length,
      pending:     context.tasks.filter((t) => t.status === "pending").length,
      in_progress: context.tasks.filter((t) => t.status === "in_progress").length,
      completed:   context.tasks.filter((t) => t.status === "completed").length,
    }),
    [context.tasks]
  );

  return {
    ...context,
    visibleTasks,
    stats,
    search, setSearch,
    filter, setFilter,
    sort,   setSort,
  };
}
