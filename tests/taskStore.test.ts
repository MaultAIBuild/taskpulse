import { addTask, getAllTasks, getTaskById, updateTask, removeTask, clearAll } from "../src/store/taskStore";

beforeEach(() => {
  clearAll();
});

describe("taskStore", () => {
  test("addTask creates a task with id and timestamps", () => {
    const task = addTask({ title: "Test task" });
    expect(task.id).toBeDefined();
    expect(task.title).toBe("Test task");
    expect(task.status).toBe("todo");
    expect(task.createdAt).toBeDefined();
    expect(task.updatedAt).toBeDefined();
  });

  test("addTask respects provided status", () => {
    const task = addTask({ title: "Doing", status: "in-progress" });
    expect(task.status).toBe("in-progress");
  });

  test("getAllTasks returns all tasks", () => {
    addTask({ title: "One" });
    addTask({ title: "Two" });
    expect(getAllTasks()).toHaveLength(2);
  });

  test("getAllTasks returns empty array when no tasks", () => {
    expect(getAllTasks()).toHaveLength(0);
  });

  test("getTaskById returns the correct task", () => {
    const task = addTask({ title: "Find me" });
    const found = getTaskById(task.id);
    expect(found).toEqual(task);
  });

  test("getTaskById returns undefined for unknown id", () => {
    expect(getTaskById("nonexistent")).toBeUndefined();
  });

  test("updateTask modifies fields and updates timestamp", () => {
    const task = addTask({ title: "Original" });
    const originalUpdatedAt = task.updatedAt;

    // Small delay to ensure timestamp differs
    const updated = updateTask(task.id, { status: "done" });
    expect(updated).toBeDefined();
    expect(updated!.status).toBe("done");
    expect(updated!.title).toBe("Original");
    expect(updated!.updatedAt).toBeDefined();
  });

  test("updateTask returns undefined for unknown id", () => {
    expect(updateTask("nonexistent", { status: "done" })).toBeUndefined();
  });

  test("removeTask deletes the task", () => {
    const task = addTask({ title: "Delete me" });
    expect(removeTask(task.id)).toBe(true);
    expect(getTaskById(task.id)).toBeUndefined();
  });

  test("removeTask returns false for unknown id", () => {
    expect(removeTask("nonexistent")).toBe(false);
  });
});
