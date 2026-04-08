import request from "supertest";
import app from "../src/app";
import { clearAll } from "../src/store/taskStore";

beforeEach(() => {
  clearAll();
});

describe("GET /api/tasks", () => {
  test("returns 200 with empty array", async () => {
    const res = await request(app).get("/api/tasks");
    expect(res.status).toBe(200);
    expect(res.body).toEqual([]);
  });

  test("returns all tasks", async () => {
    await request(app).post("/api/tasks").send({ title: "Task 1" });
    await request(app).post("/api/tasks").send({ title: "Task 2" });
    const res = await request(app).get("/api/tasks");
    expect(res.status).toBe(200);
    expect(res.body).toHaveLength(2);
  });
});

describe("POST /api/tasks", () => {
  test("creates a task with valid title", async () => {
    const res = await request(app).post("/api/tasks").send({ title: "New task" });
    expect(res.status).toBe(201);
    expect(res.body.title).toBe("New task");
    expect(res.body.status).toBe("todo");
    expect(res.body.id).toBeDefined();
  });

  test("returns 400 without title", async () => {
    const res = await request(app).post("/api/tasks").send({});
    expect(res.status).toBe(400);
    expect(res.body.error).toBeDefined();
  });

  test("returns 400 with empty title", async () => {
    const res = await request(app).post("/api/tasks").send({ title: "" });
    expect(res.status).toBe(400);
  });

  test("returns 400 with title exceeding 200 chars", async () => {
    const res = await request(app).post("/api/tasks").send({ title: "x".repeat(201) });
    expect(res.status).toBe(400);
  });

  test("accepts optional valid status", async () => {
    const res = await request(app).post("/api/tasks").send({ title: "Started", status: "in-progress" });
    expect(res.status).toBe(201);
    expect(res.body.status).toBe("in-progress");
  });

  test("returns 400 with invalid status", async () => {
    const res = await request(app).post("/api/tasks").send({ title: "Bad", status: "invalid" });
    expect(res.status).toBe(400);
  });
});

describe("PATCH /api/tasks/:id", () => {
  test("updates task status", async () => {
    const created = await request(app).post("/api/tasks").send({ title: "Update me" });
    const res = await request(app).patch(`/api/tasks/${created.body.id}`).send({ status: "done" });
    expect(res.status).toBe(200);
    expect(res.body.status).toBe("done");
  });

  test("returns 400 with invalid status", async () => {
    const created = await request(app).post("/api/tasks").send({ title: "Bad update" });
    const res = await request(app).patch(`/api/tasks/${created.body.id}`).send({ status: "invalid" });
    expect(res.status).toBe(400);
  });

  test("returns 404 for nonexistent task", async () => {
    const res = await request(app).patch("/api/tasks/nonexistent").send({ status: "done" });
    expect(res.status).toBe(404);
  });
});

describe("DELETE /api/tasks/:id", () => {
  test("deletes existing task", async () => {
    const created = await request(app).post("/api/tasks").send({ title: "Delete me" });
    const res = await request(app).delete(`/api/tasks/${created.body.id}`);
    expect(res.status).toBe(204);
  });

  test("returns 404 for nonexistent task", async () => {
    const res = await request(app).delete("/api/tasks/nonexistent");
    expect(res.status).toBe(404);
  });
});

describe("GET /health", () => {
  test("returns ok status", async () => {
    const res = await request(app).get("/health");
    expect(res.status).toBe(200);
    expect(res.body.status).toBe("ok");
  });
});
