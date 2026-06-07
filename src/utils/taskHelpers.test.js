import {
  createTask,
  sortTasks,
  filterTasks,
  getStats,
  PRIORITY_LEVELS,
} from "./taskHelpers";

// ─── createTask ───────────────────────────────────────────────────────────────

describe("createTask", () => {
  it("creates a task with required fields", () => {
    const task = createTask({ title: "Buy milk" });
    expect(task.title).toBe("Buy milk");
    expect(task.priority).toBe("medium");
    expect(task.completed).toBe(false);
    expect(task.id).toBeTruthy();
    expect(task.createdAt).toBeTruthy();
  });

  it("trims whitespace from title and description", () => {
    const task = createTask({ title: "  Clean desk  ", description: "  quick tidy  " });
    expect(task.title).toBe("Clean desk");
    expect(task.description).toBe("quick tidy");
  });

  it("accepts custom priority and deadline", () => {
    const task = createTask({ title: "Report", priority: "high", deadline: "2025-12-31T12:00" });
    expect(task.priority).toBe("high");
    expect(task.deadline).toBe("2025-12-31T12:00");
  });
});

// ─── filterTasks ──────────────────────────────────────────────────────────────

describe("filterTasks", () => {
  const tasks = [
    createTask({ title: "Buy groceries", priority: "low" }),
    createTask({ title: "Submit report", description: "quarterly financials", priority: "high" }),
    createTask({ title: "Walk the dog", priority: "medium" }),
  ];

  it("returns all tasks when query is empty", () => {
    expect(filterTasks(tasks, "")).toHaveLength(3);
    expect(filterTasks(tasks, "  ")).toHaveLength(3);
  });

  it("filters by title (case-insensitive)", () => {
    expect(filterTasks(tasks, "gROCERIES")).toHaveLength(1);
  });

  it("filters by description", () => {
    expect(filterTasks(tasks, "quarterly")).toHaveLength(1);
  });

  it("filters by priority", () => {
    expect(filterTasks(tasks, "high")).toHaveLength(1);
  });

  it("returns empty array when nothing matches", () => {
    expect(filterTasks(tasks, "zzznomatch")).toHaveLength(0);
  });
});

// ─── sortTasks ────────────────────────────────────────────────────────────────

describe("sortTasks", () => {
  const base = [
    { ...createTask({ title: "C task", priority: "low" }), completed: false },
    { ...createTask({ title: "A task", priority: "high" }), completed: false },
    { ...createTask({ title: "B task", priority: "medium" }), completed: true },
  ];

  it("sorts completed tasks to the bottom", () => {
    const sorted = sortTasks(base, "priority");
    expect(sorted[sorted.length - 1].completed).toBe(true);
  });

  it("sorts by priority order (high → medium → low)", () => {
    const pending = base.filter((t) => !t.completed);
    const sorted = sortTasks(pending, "priority");
    expect(sorted[0].priority).toBe("high");
    expect(sorted[1].priority).toBe("low");
  });

  it("sorts alphabetically", () => {
    const sorted = sortTasks(base, "alpha");
    const pendingTitles = sorted.filter((t) => !t.completed).map((t) => t.title);
    expect(pendingTitles[0]).toBe("A task");
    expect(pendingTitles[1]).toBe("C task");
  });
});

// ─── getStats ─────────────────────────────────────────────────────────────────

describe("getStats", () => {
  it("returns all zeros for empty list", () => {
    expect(getStats([])).toEqual({ total: 0, completed: 0, pending: 0, overdue: 0 });
  });

  it("counts completed and pending correctly", () => {
    const tasks = [
      { ...createTask({ title: "A" }), completed: true },
      { ...createTask({ title: "B" }), completed: false },
      { ...createTask({ title: "C" }), completed: false },
    ];
    const stats = getStats(tasks);
    expect(stats.total).toBe(3);
    expect(stats.completed).toBe(1);
    expect(stats.pending).toBe(2);
  });
});

// ─── PRIORITY_LEVELS ─────────────────────────────────────────────────────────

describe("PRIORITY_LEVELS", () => {
  it("has entries for high, medium, and low", () => {
    expect(PRIORITY_LEVELS).toHaveProperty("high");
    expect(PRIORITY_LEVELS).toHaveProperty("medium");
    expect(PRIORITY_LEVELS).toHaveProperty("low");
  });

  it("high priority has the lowest order number", () => {
    expect(PRIORITY_LEVELS.high.order).toBeLessThan(PRIORITY_LEVELS.medium.order);
    expect(PRIORITY_LEVELS.medium.order).toBeLessThan(PRIORITY_LEVELS.low.order);
  });
});
