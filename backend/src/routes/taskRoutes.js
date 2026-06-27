import { Router } from "express";
import { body, param, validationResult } from "express-validator";

import {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
} from "../controllers/taskController.js";

const router = Router();

// ─── Reusable validation middleware ──────────────────────────────────────────

/** Sends a 400 response if any validation errors were collected. */
function validate(req, res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
}

const taskBodyRules = [
  body("title")
    .trim()
    .notEmpty().withMessage("Title is required")
    .isLength({ max: 100 }).withMessage("Title cannot exceed 100 characters"),

  body("description")
    .trim()
    .notEmpty().withMessage("Description is required")
    .isLength({ max: 500 }).withMessage("Description cannot exceed 500 characters"),

  body("status")
    .optional()
    .isIn(["pending", "in_progress", "completed"])
    .withMessage("Status must be pending, in_progress, or completed"),
];

const mongoIdRule = [
  param("id").isMongoId().withMessage("Invalid task ID"),
];

// ─── Routes ──────────────────────────────────────────────────────────────────

router.get  ("/",    getAllTasks);
router.get  ("/:id", mongoIdRule, validate, getTaskById);
router.post ("/",    taskBodyRules, validate, createTask);
router.put  ("/:id", [...mongoIdRule, ...taskBodyRules], validate, updateTask);
router.delete("/:id", mongoIdRule, validate, deleteTask);

export default router;
