import Task from "../models/Task.js";

/**
 * GET /api/tasks
 * Returns all tasks, most recently created first.
 */
export async function getAllTasks(req, res, next) {
  try {
    const tasks = await Task.find().sort({ createdAt: -1 });
    res.json(tasks);
  } catch (err) {
    next(err);
  }
}

/**
 * GET /api/tasks/:id
 * Returns a single task by its MongoDB _id.
 */
export async function getTaskById(req, res, next) {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.json(task);
  } catch (err) {
    next(err);
  }
}

/**
 * POST /api/tasks
 * Creates a new task.
 * Body: { title, description, status? }
 */
export async function createTask(req, res, next) {
  try {
    const { title, description, status } = req.body;

    const task = await Task.create({ title, description, status });
    res.status(201).json(task);
  } catch (err) {
    next(err);
  }
}

/**
 * PUT /api/tasks/:id
 * Updates an existing task (partial update allowed).
 * Body: { title?, description?, status? }
 */
export async function updateTask(req, res, next) {
  try {
    const { title, description, status } = req.body;

    const task = await Task.findByIdAndUpdate(
      req.params.id,
      { title, description, status },
      { new: true, runValidators: true }
    );

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.json(task);
  } catch (err) {
    next(err);
  }
}

/**
 * DELETE /api/tasks/:id
 * Permanently deletes a task.
 */
export async function deleteTask(req, res, next) {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.json({ message: "Task deleted successfully", id: req.params.id });
  } catch (err) {
    next(err);
  }
}
