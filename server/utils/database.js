import fs from 'fs/promises';
import path from 'path';

const DATA_DIR = 'server/data';
const USERS_FILE = path.join(DATA_DIR, 'users.json');
const TASKS_FILE = path.join(DATA_DIR, 'tasks.json');

// Initialize database files
const initializeDatabase = async () => {
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    
    // Initialize users file
    try {
      await fs.access(USERS_FILE);
    } catch {
      await fs.writeFile(USERS_FILE, JSON.stringify([]));
    }
    
    // Initialize tasks file
    try {
      await fs.access(TASKS_FILE);
    } catch {
      await fs.writeFile(TASKS_FILE, JSON.stringify([]));
    }
  } catch (error) {
    console.error('Database initialization error:', error);
  }
};

// Generic database operations
export const readData = async (filename) => {
  try {
    const filePath = path.join(DATA_DIR, filename);
    const data = await fs.readFile(filePath, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    console.error(`Error reading ${filename}:`, error);
    return [];
  }
};

export const writeData = async (filename, data) => {
  try {
    const filePath = path.join(DATA_DIR, filename);
    await fs.writeFile(filePath, JSON.stringify(data, null, 2));
    return true;
  } catch (error) {
    console.error(`Error writing ${filename}:`, error);
    return false;
  }
};

// User operations
export const findUserByEmail = async (email) => {
  const users = await readData('users.json');
  return users.find(user => user.email === email);
};

export const findUserById = async (id) => {
  const users = await readData('users.json');
  return users.find(user => user.id === id);
};

export const createUser = async (userData) => {
  const users = await readData('users.json');
  const newUser = {
    id: Date.now().toString(),
    ...userData,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  users.push(newUser);
  await writeData('users.json', users);
  return newUser;
};

export const updateUser = async (id, updates) => {
  const users = await readData('users.json');
  const index = users.findIndex(user => user.id === id);
  if (index !== -1) {
    users[index] = { ...users[index], ...updates, updatedAt: new Date().toISOString() };
    await writeData('users.json', users);
    return users[index];
  }
  return null;
};

// Task operations
export const findTasksByUserId = async (userId) => {
  const tasks = await readData('tasks.json');
  return tasks.filter(task => task.userId === userId);
};

export const createTask = async (taskData) => {
  const tasks = await readData('tasks.json');
  const newTask = {
    id: Date.now().toString(),
    ...taskData,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  tasks.push(newTask);
  await writeData('tasks.json', tasks);
  return newTask;
};

export const updateTask = async (id, userId, updates) => {
  const tasks = await readData('tasks.json');
  const index = tasks.findIndex(task => task.id === id && task.userId === userId);
  if (index !== -1) {
    tasks[index] = { ...tasks[index], ...updates, updatedAt: new Date().toISOString() };
    await writeData('tasks.json', tasks);
    return tasks[index];
  }
  return null;
};

export const deleteTask = async (id, userId) => {
  const tasks = await readData('tasks.json');
  const filteredTasks = tasks.filter(task => !(task.id === id && task.userId === userId));
  if (filteredTasks.length !== tasks.length) {
    await writeData('tasks.json', filteredTasks);
    return true;
  }
  return false;
};

export const findTaskById = async (id, userId) => {
  const tasks = await readData('tasks.json');
  return tasks.find(task => task.id === id && task.userId === userId);
};

// Initialize database on module load
initializeDatabase();