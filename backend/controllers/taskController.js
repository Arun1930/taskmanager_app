const Task = require('../models/Task');
const { sendEmailNotification } = require('../utils/emailService');

// Create a new task
exports.createTask = async (req, res) => {
  try {
    const {
      task_title,
      task_description,
      assigned_to,
      priority,
      due_date,
      client_name,
      project_name,
      created_by,
      attachments,
      notes
    } = req.body;

    // Validation
    if (!task_title || !created_by) {
      return res.status(400).json({
        success: false,
        message: 'task_title and created_by are required fields'
      });
    }

    // Create task object
    // If assigned_to is provided, set status to Assigned, otherwise Unassigned
    const taskStatus = assigned_to ? 'Assigned' : 'Unassigned';
    
    const taskData = {
      task_title,
      task_description,
      assigned_to: assigned_to || null,
      priority: priority || 'Medium',
      due_date,
      client_name,
      project_name,
      created_by,
      attachments: attachments || [],
      notes,
      status: taskStatus
    };

    const task = await Task.create(taskData);

    // Log if task was created as Assigned
    if (taskStatus === 'Assigned') {
      console.log(`Task created as Assigned: "${task.task_title}" assigned to ${assigned_to}`);
    }

    res.status(201).json({
      success: true,
      message: 'Task created successfully',
      data: task
    });
  } catch (error) {
    console.error('Error creating task:', error);
    res.status(500).json({
      success: false,
      message: 'Error creating task',
      error: error.message
    });
  }
};

// Get all tasks
exports.getAllTasks = async (req, res) => {
  try {
    const tasks = await Task.find().sort({ created_at: -1 });

    res.status(200).json({
      success: true,
      count: tasks.length,
      data: tasks
    });
  } catch (error) {
    console.error('Error fetching tasks:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching tasks',
      error: error.message
    });
  }
};

// Get task by ID
exports.getTaskById = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found'
      });
    }

    res.status(200).json({
      success: true,
      data: task
    });
  } catch (error) {
    console.error('Error fetching task:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching task',
      error: error.message
    });
  }
};

// Get tasks by status
exports.getTasksByStatus = async (req, res) => {
  try {
    const { status } = req.params;

    const validStatuses = ['Unassigned', 'Assigned', 'In Progress', 'Closed'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid status'
      });
    }

    const tasks = await Task.find({ status }).sort({ created_at: -1 });

    res.status(200).json({
      success: true,
      status,
      count: tasks.length,
      data: tasks
    });
  } catch (error) {
    console.error('Error fetching tasks:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching tasks',
      error: error.message
    });
  }
};

// Update task status
exports.updateTaskStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    console.log(req.body)
    const validStatuses = ['Unassigned', 'Assigned', 'In Progress', 'Closed'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid status'
      });
    }

    const task = await Task.findByIdAndUpdate(
      id,
      { status, updated_at: Date.now() },
      { new: true, runValidators: true }
    );
    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found'
      });
    }
    if(status =="Assigned"){
      console.log("Email sent to "+task.assigned_to+" for new task ["+task.task_title+"]");
    }
    res.status(200).json({
      success: true,
      message: 'Task status updated successfully',
      data: task
    });
  } catch (error) {
    console.error('Error updating task:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating task',
      error: error.message
    });
  }
};

// Assign task to user and send notification
exports.assignTask = async (req, res) => {
  try {
    const { id } = req.params;
    const { assigned_to } = req.body;

    if (!assigned_to) {
      return res.status(400).json({
        success: false,
        message: 'assigned_to is required'
      });
    }

    const task = await Task.findByIdAndUpdate(
      id,
      { 
        assigned_to,
        status: 'Assigned',
        updated_at: Date.now()
      },
      { new: true, runValidators: true }
    );

    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found'
      });
    }

    // Send email notification
    await sendEmailNotification(assigned_to, task.task_title, task.task_description);

    res.status(200).json({
      success: true,
      message: 'Task assigned successfully and notification sent',
      data: task
    });
  } catch (error) {
    console.error('Error assigning task:', error);
    res.status(500).json({
      success: false,
      message: 'Error assigning task',
      error: error.message
    });
  }
};

// Update task
exports.updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    // Get original task to check for status change
    const originalTask = await Task.findById(id);

    // If assigned_to is being added to an Unassigned task, automatically change status to Assigned
    if (originalTask && 
        originalTask.status === 'Unassigned' && 
        updates.assigned_to && 
        !originalTask.assigned_to) {
      updates.status = 'Assigned';
      console.log(`Email sent to ${updates.assigned_to} for new task  "${originalTask.task_title}"`);
    }

    updates.updated_at = Date.now();

    const task = await Task.findByIdAndUpdate(
      id,
      updates,
      { new: true, runValidators: true }
    );

    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Task updated successfully',
      data: task
    });
  } catch (error) {
    console.error('Error updating task:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating task',
      error: error.message
    });
  }
};

// Delete task
exports.deleteTask = async (req, res) => {
  try {
    const { id } = req.params;

    const task = await Task.findByIdAndDelete(id);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Task deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting task:', error);
    res.status(500).json({
      success: false,
      message: 'Error deleting task',
      error: error.message
    });
  }
};

// Get dashboard statistics
exports.getDashboardStats = async (req, res) => {
  try {
    const unassigned = await Task.countDocuments({ status: 'Unassigned' });
    const assigned = await Task.countDocuments({ status: 'Assigned' });
    const inProgress = await Task.countDocuments({ status: 'In Progress' });
    const closed = await Task.countDocuments({ status: 'Closed' });

    res.status(200).json({
      success: true,
      data: {
        unassigned,
        assigned,
        inProgress,
        closed,
        total: unassigned + assigned + inProgress + closed
      }
    });
  } catch (error) {
    console.error('Error fetching dashboard stats:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching dashboard stats',
      error: error.message
    });
  }
};
