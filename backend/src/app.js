import express from "express";
import cors    from "cors";
import morgan  from "morgan";

import taskRoutes    from "./routes/taskRoutes.js";
import errorHandler  from "./middleware/errorHandler.js";
import notFound      from "./middleware/notFound.js";

const app = express();

// ─── Middleware ───────────────────────────────────────────────────────────────

app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:5173" }));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

if (process.env.NODE_ENV !== "test") {
  app.use(morgan("dev"));
}

// ─── Routes ──────────────────────────────────────────────────────────────────

app.use("/api/tasks", taskRoutes);

// Health check
app.get("/api/health", (_req, res) => res.json({ status: "ok" }));

// ─── Error handling ───────────────────────────────────────────────────────────

app.use(notFound);
app.use(errorHandler);

export default app;
