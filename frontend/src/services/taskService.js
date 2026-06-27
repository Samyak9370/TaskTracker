import api from "./api.js";

/**
 * Fetch all tasks.
 * GET /api/tasks
 */
export async function getAllTasks() {
  const { data } = await api.get("/tasks");
  return data;
}

/**
 * Fetch a single task by id.
 * GET /api/tasks/:id
 */
export async function getTaskById(id) {
  const { data } = await api.get(`/tasks/${id}`);
  return data;
}

/**
 * Create a new task.
 * POST /api/tasks
 * @param {{ title: string, description: string, status: string }} taskData
 */
export async function createTask(taskData) {
  const { data } = await api.post("/tasks", taskData);
  return data;
}

/**
 * Update an existing task.
 * PUT /api/tasks/:id
 * @param {string} id
 * @param {{ title?: string, description?: string, status?: string }} taskData
 */
export async function updateTask(id, taskData) {
  const { data } = await api.put(`/tasks/${id}`, taskData);
  return data;
}

/**
 * Delete a task.
 * DELETE /api/tasks/:id
 * @param {string} id
 */
export async function deleteTask(id) {
  const { data } = await api.delete(`/tasks/${id}`);
  return data;
}
