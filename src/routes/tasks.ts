import { Router, Request, Response } from "express";
import { CreateTaskInput, UpdateTaskInput, TaskStatus } from "../models/task";
import { addTask, getAllTasks, getTaskById, updateTask, removeTask } from "../store/taskStore";

const router = Router();

const VALID_STATUSES: TaskStatus[] = ["todo", "in-progress", "done"];

router.get("/", (_req: Request, res: Response) => {
  res.json(getAllTasks());
});

router.post("/", (req: Request, res: Response) => {
  const { title, status } = req.body as CreateTaskInput;

  if (!title || typeof title !== "string" || title.trim().length === 0) {
    res.status(400).json({ error: "title is required" });
    return;
  }

  if (title.length > 200) {
    res.status(400).json({ error: "title must be 200 characters or fewer" });
    return;
  }

  if (status !== undefined && !VALID_STATUSES.includes(status)) {
    res.status(400).json({ error: `status must be one of: ${VALID_STATUSES.join(", ")}` });
    return;
  }

  const task = addTask({ title: title.trim(), status });
  res.status(201).json(task);
});

router.patch("/:id", (req: Request, res: Response) => {
  const id = req.params.id as string;
  const { title, status } = req.body as UpdateTaskInput;

  if (status !== undefined && !VALID_STATUSES.includes(status)) {
    res.status(400).json({ error: `status must be one of: ${VALID_STATUSES.join(", ")}` });
    return;
  }

  if (title !== undefined && (typeof title !== "string" || title.trim().length === 0)) {
    res.status(400).json({ error: "title must be a non-empty string" });
    return;
  }

  if (title !== undefined && title.length > 200) {
    res.status(400).json({ error: "title must be 200 characters or fewer" });
    return;
  }

  const task = updateTask(id, {
    title: title?.trim(),
    status,
  });

  if (!task) {
    res.status(404).json({ error: "task not found" });
    return;
  }

  res.json(task);
});

router.delete("/:id", (req: Request, res: Response) => {
  const id = req.params.id as string;
  const removed = removeTask(id);

  if (!removed) {
    res.status(404).json({ error: "task not found" });
    return;
  }

  res.status(204).send();
});

export default router;
