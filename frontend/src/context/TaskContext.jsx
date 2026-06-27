import { createContext, useContext, useReducer, useCallback } from "react";
import * as taskService from "../services/taskService.js";

// ─── State shape ─────────────────────────────────────────────────────────────
const initialState = {
  tasks: [],
  loading: false,
  error: null,
};

// ─── Reducer ─────────────────────────────────────────────────────────────────
function taskReducer(state, action) {
  switch (action.type) {
    case "FETCH_START":
      return { ...state, loading: true, error: null };

    case "FETCH_SUCCESS":
      return { ...state, loading: false, tasks: action.payload };

    case "FETCH_ERROR":
      return { ...state, loading: false, error: action.payload };

    case "ADD_TASK":
      return { ...state, tasks: [action.payload, ...state.tasks] };

    case "UPDATE_TASK":
      return {
        ...state,
        tasks: state.tasks.map((t) =>
          t._id === action.payload._id ? action.payload : t
        ),
      };

    case "DELETE_TASK":
      return {
        ...state,
        tasks: state.tasks.filter((t) => t._id !== action.payload),
      };

    default:
      return state;
  }
}

// ─── Context ─────────────────────────────────────────────────────────────────
const TaskContext = createContext(null);

export function TaskProvider({ children }) {
  const [state, dispatch] = useReducer(taskReducer, initialState);

  const fetchTasks = useCallback(async () => {
    dispatch({ type: "FETCH_START" });
    try {
      const data = await taskService.getAllTasks();
      dispatch({ type: "FETCH_SUCCESS", payload: data });
    } catch (err) {
      dispatch({ type: "FETCH_ERROR", payload: err.message });
    }
  }, []);

  const createTask = useCallback(async (taskData) => {
    const newTask = await taskService.createTask(taskData);
    dispatch({ type: "ADD_TASK", payload: newTask });
    return newTask;
  }, []);

  const updateTask = useCallback(async (id, taskData) => {
    const updated = await taskService.updateTask(id, taskData);
    dispatch({ type: "UPDATE_TASK", payload: updated });
    return updated;
  }, []);

  const deleteTask = useCallback(async (id) => {
    await taskService.deleteTask(id);
    dispatch({ type: "DELETE_TASK", payload: id });
  }, []);

  return (
    <TaskContext.Provider
      value={{ ...state, fetchTasks, createTask, updateTask, deleteTask }}
    >
      {children}
    </TaskContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useTaskContext() {
  const ctx = useContext(TaskContext);
  if (!ctx) throw new Error("useTaskContext must be used inside <TaskProvider>");
  return ctx;
}
