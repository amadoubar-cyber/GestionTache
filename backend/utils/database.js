const fs = require('fs');
const path = require('path');

const USERS_FILE = path.join(__dirname, '../database/users.json');
const TASKS_FILE = path.join(__dirname, '../database/tasks.json');

// Fonctions pour les utilisateurs
const readUsers = () => {
  try {
    const data = fs.readFileSync(USERS_FILE, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    return [];
  }
};

const writeUsers = (users) => {
  fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));
};

const findUserByEmail = (email) => {
  const users = readUsers();
  return users.find(user => user.email === email);
};

const createUser = (userData) => {
  const users = readUsers();
  const newUser = {
    id: Date.now().toString(),
    ...userData,
    createdAt: new Date().toISOString()
  };
  users.push(newUser);
  writeUsers(users);
  return newUser;
};

// Fonctions pour les tâches
const readTasks = () => {
  try {
    const data = fs.readFileSync(TASKS_FILE, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    return [];
  }
};

const writeTasks = (tasks) => {
  fs.writeFileSync(TASKS_FILE, JSON.stringify(tasks, null, 2));
};

const getTasksByUserId = (userId) => {
  const tasks = readTasks();
  return tasks.filter(task => task.userId === userId);
};

const createTask = (taskData) => {
  const tasks = readTasks();
  const newTask = {
    id: Date.now().toString(),
    ...taskData,
    createdAt: new Date().toISOString()
  };
  tasks.push(newTask);
  writeTasks(tasks);
  return newTask;
};

const updateTask = (taskId, userId, updates) => {
  const tasks = readTasks();
  const taskIndex = tasks.findIndex(task => task.id === taskId && task.userId === userId);
  
  if (taskIndex === -1) {
    return null;
  }
  
  tasks[taskIndex] = { ...tasks[taskIndex], ...updates, updatedAt: new Date().toISOString() };
  writeTasks(tasks);
  return tasks[taskIndex];
};

const deleteTask = (taskId, userId) => {
  const tasks = readTasks();
  const taskIndex = tasks.findIndex(task => task.id === taskId && task.userId === userId);
  
  if (taskIndex === -1) {
    return false;
  }
  
  tasks.splice(taskIndex, 1);
  writeTasks(tasks);
  return true;
};

module.exports = {
  // Users
  readUsers,
  writeUsers,
  findUserByEmail,
  createUser,
  
  // Tasks
  readTasks,
  writeTasks,
  getTasksByUserId,
  createTask,
  updateTask,
  deleteTask
};
