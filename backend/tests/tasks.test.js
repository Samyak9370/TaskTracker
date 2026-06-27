/**
 * Integration tests for the /api/tasks endpoints.
 * Uses supertest — no real MongoDB connection needed if you mock Mongoose
 * or point MONGO_URI to an in-memory instance (e.g. mongodb-memory-server).
 */

import request from "supertest";
import app     from "../src/app.js";

const BASE = "/api/tasks";

describe("Task API", () => {
  let createdId;

  it("GET /api/tasks → 200 with an array", async () => {
    const res = await request(app).get(BASE);
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  it("POST /api/tasks → 201 with the new task", async () => {
    const res = await request(app).post(BASE).send({
      title:       "Test task",
      description: "Created in Jest",
      status:      "pending",
    });
    expect(res.status).toBe(201);
    expect(res.body.title).toBe("Test task");
    createdId = res.body._id;
  });

  it("GET /api/tasks/:id → 200 with the task", async () => {
    const res = await request(app).get(`${BASE}/${createdId}`);
    expect(res.status).toBe(200);
    expect(res.body._id).toBe(createdId);
  });

  it("PUT /api/tasks/:id → 200 with updated task", async () => {
    const res = await request(app).put(`${BASE}/${createdId}`).send({
      title:       "Updated title",
      description: "Updated description",
      status:      "completed",
    });
    expect(res.status).toBe(200);
    expect(res.body.status).toBe("completed");
  });

  it("DELETE /api/tasks/:id → 200 confirmation", async () => {
    const res = await request(app).delete(`${BASE}/${createdId}`);
    expect(res.status).toBe(200);
    expect(res.body.id).toBe(createdId);
  });

  it("GET /api/tasks/:id after delete → 404", async () => {
    const res = await request(app).get(`${BASE}/${createdId}`);
    expect(res.status).toBe(404);
  });
});
