import express from "express";
import { TaskModel } from "../models/task.js";
const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const tasks = await TaskModel.find();

    return res.status(200).json(tasks);
  } catch (err) {
    return res.status(500).json({
      message: "Something Went wrong",
      error: err.message,
    });
  }
});

router.post("/", async (req, res) => {
  try {
    const { title, description, status } = req.body;

    if (!title) {
      return res.status(400).json({ message: "Title is required" });
    }

    const task = await TaskModel.create({
      title,
      description,
      status,
    });

    return res.status(201).json(task);
  } catch (err) {
    return res.status(500).json({
      message: "Something Went wrong",
      error: err.message,
    });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const updatedData = req.body;

    if (!id) {
      return res.status(400).json({ message: "Id is missing" });
    }

    // { new: true } returns the updated document instead of the old one
    // { runValidators: true } enforces your Mongoose schema rules on update
    const updatedTask = await TaskModel.findByIdAndUpdate(id, updatedData, {
      new: true,
      runValidators: true,
    });

    if (!updatedTask) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.status(200).json(updatedTask);
  } catch (err) {
    return res.status(500).json({
      message: "Something Went wrong",
      error: err.message,
    });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const deletedTask = await TaskModel.findByIdAndDelete(id);

    if (!deletedTask) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.status(200).json({ message: "Task deleted successfully", deletedTask });
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({ message: "Invalid ID format" });
    }
    return res.status(500).json({ message: error.message });
  }
});

export default router;
