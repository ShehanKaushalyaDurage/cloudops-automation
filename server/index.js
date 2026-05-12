const express = require("express");
const cors = require("cors");
const { v4: uuidv4 } = require("uuid");

const app = express();

app.use(cors());
app.use(express.json());

function nowIso() {
  return new Date().toISOString();
}

/**
 * @typedef {"low"|"medium"|"high"} Priority
 * @typedef {{ id: string, title: string, description?: string, completed: boolean, priority: Priority, createdAt: string, updatedAt: string }} Todo
 */

/** @type {Todo[]} */
const todos = [
  {
    id: uuidv4(),
    title: "Plan week",
    description: "List top 3 priorities for the week",
    completed: false,
    priority: "high",
    createdAt: nowIso(),
    updatedAt: nowIso(),
  },
  {
    id: uuidv4(),
    title: "Buy groceries",
    description: "Eggs, rice, veggies",
    completed: true,
    priority: "medium",
    createdAt: nowIso(),
    updatedAt: nowIso(),
  },
  {
    id: uuidv4(),
    title: "Workout",
    description: "30 min walk",
    completed: false,
    priority: "low",
    createdAt: nowIso(),
    updatedAt: nowIso(),
  },
  {
    id: uuidv4(),
    title: "Pay utility bill",
    description: "",
    completed: false,
    priority: "high",
    createdAt: nowIso(),
    updatedAt: nowIso(),
  },
  {
    id: uuidv4(),
    title: "Read 10 pages",
    completed: false,
    priority: "medium",
    createdAt: nowIso(),
    updatedAt: nowIso(),
  },
];

function isNonEmptyString(v) {
  return typeof v === "string" && v.trim().length > 0;
}

function isPriority(v) {
  return v === "low" || v === "medium" || v === "high";
}

function findTodoIndexById(id) {
  return todos.findIndex((t) => t.id === id);
}

app.get("/api/todos", (req, res) => {
  res.json(todos);
});

app.post("/api/todos", (req, res, next) => {
  try {
    const { title, description, priority } = req.body ?? {};

    if (!isNonEmptyString(title)) {
      return res.status(400).json({ message: "title is required" });
    }
    if (priority !== undefined && !isPriority(priority)) {
      return res.status(400).json({ message: "priority must be low|medium|high" });
    }
    if (description !== undefined && typeof description !== "string") {
      return res.status(400).json({ message: "description must be a string" });
    }

    const ts = nowIso();
    const todo = {
      id: uuidv4(),
      title: title.trim(),
      description: typeof description === "string" ? description : undefined,
      completed: false,
      priority: priority ?? "medium",
      createdAt: ts,
      updatedAt: ts,
    };

    todos.unshift(todo);
    res.status(201).json(todo);
  } catch (err) {
    next(err);
  }
});

app.put("/api/todos/:id", (req, res, next) => {
  try {
    const { id } = req.params;
    const idx = findTodoIndexById(id);
    if (idx === -1) return res.status(404).json({ message: "todo not found" });

    const { title, description, completed, priority } = req.body ?? {};

    if (title !== undefined && !isNonEmptyString(title)) {
      return res.status(400).json({ message: "title must be a non-empty string" });
    }
    if (description !== undefined && typeof description !== "string") {
      return res.status(400).json({ message: "description must be a string" });
    }
    if (completed !== undefined && typeof completed !== "boolean") {
      return res.status(400).json({ message: "completed must be boolean" });
    }
    if (priority !== undefined && !isPriority(priority)) {
      return res.status(400).json({ message: "priority must be low|medium|high" });
    }

    const existing = todos[idx];
    const updated = {
      ...existing,
      title: title !== undefined ? title.trim() : existing.title,
      description: description !== undefined ? description : existing.description,
      completed: completed !== undefined ? completed : existing.completed,
      priority: priority !== undefined ? priority : existing.priority,
      updatedAt: nowIso(),
    };

    todos[idx] = updated;
    res.json(updated);
  } catch (err) {
    next(err);
  }
});

app.delete("/api/todos/:id", (req, res, next) => {
  try {
    const { id } = req.params;
    const idx = findTodoIndexById(id);
    if (idx === -1) return res.status(404).json({ message: "todo not found" });

    const [deleted] = todos.splice(idx, 1);
    res.json(deleted);
  } catch (err) {
    next(err);
  }
});

app.patch("/api/todos/:id/toggle", (req, res, next) => {
  try {
    const { id } = req.params;
    const idx = findTodoIndexById(id);
    if (idx === -1) return res.status(404).json({ message: "todo not found" });

    const existing = todos[idx];
    const updated = { ...existing, completed: !existing.completed, updatedAt: nowIso() };
    todos[idx] = updated;
    res.json(updated);
  } catch (err) {
    next(err);
  }
});

app.use((req, res) => {
  res.status(404).json({ message: "not found" });
});

// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ message: "internal server error" });
});

const port = Number(process.env.PORT ?? 4000);
app.listen(port, () => {
  console.log(`API listening on http://localhost:${port}`);
});

