import fs from 'fs';
import path from 'path';

const filePath = path.join(process.cwd(), 'data', 'tasks.json');

// Helper to read data from file
const readData = () => {
  try {
    const data = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(data);
  } catch (err) {
    return []; 
  }
};

// Helper to write data to file
const writeData = (data) => {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
};

// Create a new task
export const createTask = ({ title, description, dueDate, status }) => {
  const tasks = readData();
  const newTask = {
    id: tasks.length > 0 ? tasks[tasks.length - 1].id + 1 : 1,
    title,
    description: description || "",
    dueDate: dueDate || null,
    status: status || "pending",
    createdAt: new Date(),
    updatedAt: new Date(),
  };
  tasks.push(newTask);
  writeData(tasks);
  return newTask;
};

// Get all tasks
export const getAllTasks = () => readData();

// Get task by ID
export const getTaskById = (id) => {
  const tasks = readData();
  return tasks.find(task => task.id === Number(id));
};

// Update a task
export const updateTask = (id, data) => {
  const tasks = readData();
  const taskIndex = tasks.findIndex(t => t.id === Number(id));
  if (taskIndex === -1) return null;

  tasks[taskIndex] = { ...tasks[taskIndex], ...data, updatedAt: new Date() };
  writeData(tasks);
  return tasks[taskIndex];
};

// Delete a task
export const deleteTask = (id) => {
  const tasks = readData();
  const taskIndex = tasks.findIndex(t => t.id === Number(id));
  if (taskIndex === -1) return false;

  tasks.splice(taskIndex, 1);
  writeData(tasks);
  return true;
};
