import { v4 as uuidv4 } from "uuid";
import { Task, CreateTaskInput, UpdateTaskInput } from "../models/task";

const tasks = new Map<string, Task>();

export function addTask(input: CreateTaskInput): Task {
  const now = new Date().toISOString();
  const task: Task = {
    id: uuidv4(),
    title: input.title,
    status: input.status ?? "todo",
    createdAt: now,
    updatedAt: now,
  };
  tasks.set(task.id, task);
  return task;
}

export function getAllTasks(): Task[] {
  return Array.from(tasks.values());
}

export function getTaskById(id: string): Task | undefined {
  return tasks.get(id);
}

export function updateTask(id: string, input: UpdateTaskInput): Task | undefined {
  const task = tasks.get(id);
  if (!task) return undefined;

  if (input.title !== undefined) task.title = input.title;
  if (input.status !== undefined) task.status = input.status;
  task.updatedAt = new Date().toISOString();

  tasks.set(id, task);
  return task;
}

export function removeTask(id: string): boolean {
  return tasks.delete(id);
}

export function clearAll(): void {
  tasks.clear();
}
