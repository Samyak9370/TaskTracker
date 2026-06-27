import TaskCard from "./TaskCard.jsx";
import EmptyState from "./EmptyState.jsx";
import Loader from "../ui/Loader.jsx";

/**
 * Renders the task grid, skeleton loader, or an empty state.
 *
 * @param {{
 *   tasks: object[],
 *   loading: boolean,
 *   onEdit: (task) => void,
 *   onDelete: (task) => void,
 *   onAdd: () => void,
 * }} props
 */
export default function TaskList({ tasks, loading, onEdit, onDelete, onAdd }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {loading ? (
        <Loader count={6} />
      ) : tasks.length === 0 ? (
        <EmptyState onAdd={onAdd} />
      ) : (
        tasks.map((task) => (
          <TaskCard
            key={task._id}
            task={task}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))
      )}
    </div>
  );
}
