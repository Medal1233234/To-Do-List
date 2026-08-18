const express = require("express");
const router = express.Router();

const Task = require("../models/Task");

// CREATE TASK
// POST /api/tasks
router.post("/", async (req, res, next) => {
  try {
    const { title, description, isCompleted, dueDate } = req.body;

    if (!title || title.trim() === "") {
      return res.status(400).json({ message: "Title is required" });
    }

    const task = await Task.create({ title, description, isCompleted, dueDate });

    res.status(201).json(task);
  } catch (error) {
    next(error);
  }
});

// READ ALL TASKS
// GET /api/tasks
// GET /api/tasks?completed=true
router.get("/", async (req, res, next) => {
  try {
    const filter = {};

    if (req.query.completed !== undefined) {
      filter.isCompleted = req.query.completed === "true";
    }

    const tasks = await Task.find(filter);

    res.status(200).json(tasks);
  } catch (error) {
    next(error);
  }
});

// READ ONE TASK
// GET /api/tasks/:id
router.get("/:id", async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.status(200).json(task);
  } catch (error) {
    next(error);
  }
});

// UPDATE TASK
// PATCH /api/tasks/:id
router.patch("/:id", async (req, res, next) => {
  try {
    const { title, description, isCompleted, dueDate } = req.body;

    if (title !== undefined && title.trim() === "") {
      return res.status(400).json({ message: "Title cannot be empty" });
    }

    const updates = {};
    if (title !== undefined) updates.title = title;
    if (description !== undefined) updates.description = description;
    if (isCompleted !== undefined) updates.isCompleted = isCompleted;
    if (dueDate !== undefined) updates.dueDate = dueDate;

    const task = await Task.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    });

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.status(200).json(task);
  } catch (error) {
    next(error);
  }
});

// DELETE TASK
// DELETE /api/tasks/:id
router.delete("/:id", async (req, res, next) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.status(200).json({ message: "Task deleted successfully" });
  } catch (error) {
    next(error);
  }
});

module.exports = router;