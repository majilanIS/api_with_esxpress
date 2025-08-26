import express from 'express'
import Task from '../models/task.js';

import {
  createTask,
  getAllTasks,
  getTaskById,
  updateTask,
  deleteTask
} from '../data/dataService.js';

// Create a new task
export const dataRegistration = (req, res) => {
  try {
    const { title, description, dueDate, status } = req.body;
    const newTask = createTask({ title, description, dueDate, status });
    res.status(201).json(newTask);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Get all tasks
export const retrieveAllData = (req, res) => {
  try {
    const tasks = getAllTasks();
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get task by ID
export const retrieveDataById = (req, res) => {
  try {
    const task = getTaskById(req.params.id);
    if (!task) return res.status(404).json({ message: "Task not found" });
    res.json(task);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Update task by ID
export const updateSpecificData = (req, res) => {
  try {
    const { title, description, dueDate, status } = req.body;
    const updatedTask = updateTask(req.params.id, { title, description, dueDate, status });
    if (!updatedTask) return res.status(404).json({ message: "Task not found" });
    res.json(updatedTask);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Delete task by ID
export const deleteSpecificData = (req, res) => {
  try {
    const deleted = deleteTask(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Task not found" });
    res.status(204).end();
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
