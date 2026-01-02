const express = require('express');
const router = express.Router();
const taskController = require('../controllers/taskController');

// Create a new task
router.post('/', taskController.createTask);

// Get all tasks
router.get('/', taskController.getAllTasks);

// Get dashboard statistics
router.get('/dashboard/stats', taskController.getDashboardStats);

// Get tasks by status
router.get('/status/:status', taskController.getTasksByStatus);

// Get task by ID
router.get('/:id', taskController.getTaskById);

// Update task status
router.patch('/:id/status', taskController.updateTaskStatus);

// Assign task to user
router.patch('/:id/assign', taskController.assignTask);

// Update task
router.put('/:id', taskController.updateTask);

// Delete task
router.delete('/:id', taskController.deleteTask);

module.exports = router;
