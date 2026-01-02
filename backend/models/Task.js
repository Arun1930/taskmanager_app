const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
  task_title: {
    type: String,
    required: [true, 'Task title is required'],
    trim: true
  },
  task_description: {
    type: String,
    trim: true
  },
  assigned_to: {
    type: String,
    default: null
  },
  priority: {
    type: String,
    enum: ['Low', 'Medium', 'High', 'Critical'],
    default: 'Medium'
  },
  due_date: {
    type: Date
  },
  client_name: {
    type: String,
    trim: true
  },
  project_name: {
    type: String,
    trim: true
  },
  created_by: {
    type: String,
    required: [true, 'Creator name is required']
  },
  attachments: {
    type: [String],
    default: []
  },
  notes: {
    type: String,
    trim: true
  },
  status: {
    type: String,
    enum: ['Unassigned', 'Assigned', 'In Progress', 'Closed'],
    default: 'Unassigned'
  },
  created_at: {
    type: Date,
    default: Date.now
  },
  updated_at: {
    type: Date,
    default: Date.now
  }
});

// Update the updated_at field before saving
taskSchema.pre('save', function(next) {
  this.updated_at = Date.now();
  next();
});

module.exports = mongoose.model('Task', taskSchema);
