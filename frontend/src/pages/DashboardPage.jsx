import { useEffect } from "react";
import {
  LayoutDashboard, Plus, ListTodo, Clock,
  SlidersHorizontal, CheckCircle2,
} from "lucide-react";

import { useTasks }   from "../hooks/useTasks.js";
import { useModal }   from "../hooks/useModal.js";
import { FILTER_OPTIONS, SORT_OPTIONS } from "../utils/helpers.js";

import StatsCard          from "../components/ui/StatsCard.jsx";
import SearchBar          from "../components/ui/SearchBar.jsx";
import FilterDropdown     from "../components/ui/FilterDropdown.jsx";
import TaskList           from "../components/tasks/TaskList.jsx";
import TaskForm           from "../components/tasks/TaskForm.jsx";
import ConfirmDeleteModal from "../components/tasks/ConfirmDeleteModal.jsx";

/**
 * Main dashboard page.
 * Wires together the task list, toolbar, stats, and modals.
 */
export default function DashboardPage() {
  const {
    visibleTasks, stats, loading,
    fetchTasks, createTask, updateTask, deleteTask,
    search, setSearch,
    filter, setFilter,
    sort,   setSort,
  } = useTasks();

  const { modal, openModal, closeModal, isOpen } = useModal();

  // Load tasks on mount
  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  // ── Handlers ──────────────────────────────────────────────────────────────

  function handleAdd() {
    openModal("form", null);
  }

  function handleEdit(task) {
    openModal("form", task);
  }

  function handleDeletePrompt(task) {
    openModal("delete", task);
  }

  async function handleSave(formData) {
    if (modal.payload?._id) {
      await updateTask(modal.payload._id, formData);
    } else {
      await createTask(formData);
    }
    closeModal();
  }

  async function handleConfirmDelete() {
    await deleteTask(modal.payload._id);
    closeModal();
  }

  // ── Render ─────────────────────────────────────────────────────────────────

  return (
    <>
      {/* Page heading */}
      <div className="flex items-center gap-3 mb-6">
        <div className="w-8 h-8 rounded-xl bg-blue-600 flex items-center justify-center shadow-sm">
          <LayoutDashboard size={15} className="text-white" />
        </div>
        <div>
          <h1 className="font-bold text-slate-800 dark:text-slate-100 leading-none">
            Dashboard
          </h1>
          <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">
            Manage and track all your tasks
          </p>
        </div>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
        <StatsCard label="Total Tasks"  value={stats.total}       icon={ListTodo}          accent="slate"   />
        <StatsCard label="Pending"      value={stats.pending}     icon={Clock}             accent="amber"   />
        <StatsCard label="In Progress"  value={stats.in_progress} icon={SlidersHorizontal} accent="blue"    />
        <StatsCard label="Completed"    value={stats.completed}   icon={CheckCircle2}      accent="emerald" />
      </div>

      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <SearchBar value={search} onChange={setSearch} />

        <div className="flex gap-2 flex-wrap">
          <FilterDropdown
            value={filter}
            onChange={setFilter}
            options={FILTER_OPTIONS}
          />
          <FilterDropdown
            value={sort}
            onChange={setSort}
            options={SORT_OPTIONS}
          />
          <button
            onClick={handleAdd}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium transition-colors shadow-sm"
          >
            <Plus size={15} /> Add Task
          </button>
        </div>
      </div>

      {/* Task grid */}
      <TaskList
        tasks={visibleTasks}
        loading={loading}
        onEdit={handleEdit}
        onDelete={handleDeletePrompt}
        onAdd={handleAdd}
      />

      {/* Add / Edit modal */}
      {isOpen("form") && (
        <TaskForm
          task={modal.payload}
          onSave={handleSave}
          onClose={closeModal}
        />
      )}

      {/* Delete confirmation modal */}
      {isOpen("delete") && (
        <ConfirmDeleteModal
          task={modal.payload}
          onConfirm={handleConfirmDelete}
          onClose={closeModal}
        />
      )}
    </>
  );
}
