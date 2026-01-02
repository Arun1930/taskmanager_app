import React, { useState, useEffect } from 'react';
import { taskService } from '../services/taskService';
import '../styles/TaskList.css';

const TaskList = ({ status, onBack }) => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedTask, setSelectedTask] = useState(null);
  const [editingAssignee, setEditingAssignee] = useState(null);
  const [newAssignee, setNewAssignee] = useState('');

  useEffect(() => {
    fetchTasksByStatus();
  }, [status]);

  const fetchTasksByStatus = async () => {
    try {
      setLoading(true);
      const response = await taskService.getTasksByStatus(status);
      if (response.success) {
        setTasks(response.data);
      }
    } catch (error) {
      console.error('Error fetching tasks:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (taskId, newStatus) => {
    try {
      const response = await taskService.updateTaskStatus(taskId, newStatus);
      if (response.success) {
        fetchTasksByStatus();
        setSelectedTask(null);
      }
    } catch (error) {
      console.error('Error updating task status:', error);
    }
  };

  const handleDelete = async (taskId) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await taskService.deleteTask(taskId);
        fetchTasksByStatus();
      } catch (error) {
        console.error('Error deleting task:', error);
      }
    }
  };

  const handleEditAssignee = (taskId, currentAssignee) => {
    setEditingAssignee(taskId);
    setNewAssignee(currentAssignee || '');
  };

  const handleSaveAssignee = async (taskId) => {
    try {
      const response = await taskService.updateTask(taskId, { assigned_to: newAssignee });
      if (response.success) {
        fetchTasksByStatus();
        setEditingAssignee(null);
        setNewAssignee('');
      }
    } catch (error) {
      console.error('Error updating assignee:', error);
    }
  };

  const handleCancelEdit = () => {
    setEditingAssignee(null);
    setNewAssignee('');
  };

  if (loading) {
    return <div className="task-list-container loading">Loading tasks...</div>;
  }

  if (tasks.length === 0) {
    return (
      <div className="task-list-container empty">
        <button className="back-btn" onClick={onBack}>← Back to Dashboard</button>
        <div className="empty-message">
          <p>No tasks found in <strong>{status}</strong> status</p>
        </div>
      </div>
    );
  }

  return (
    <div className="task-list-container">
      <button className="back-btn" onClick={onBack}>← Back to Dashboard</button>
      <h2>{status} Tasks ({tasks.length})</h2>
      
      <div className="tasks-grid">
        {tasks.map((task) => (
          <div key={task._id} className="task-card">
            <div className="task-header">
              <h3>{task.task_title}</h3>
              <span className={`priority ${task.priority.toLowerCase()}`}>
                {task.priority}
              </span>
            </div>
            
            <div className="task-body">
              <p className="description">{task.task_description || 'No description'}</p>
              
              <div className="task-details">
                <div className="detail-row">
                  <span className="label">Assigned to:</span>
                  {editingAssignee === task._id ? (
                    <div className="assignee-edit">
                      <input 
                        type="text"
                        value={newAssignee}
                        onChange={(e) => setNewAssignee(e.target.value)}
                        placeholder="Enter assignee name"
                      />
                      <button 
                        className="save-btn"
                        onClick={() => handleSaveAssignee(task._id)}
                      >
                        Save
                      </button>
                      <button 
                        className="cancel-btn"
                        onClick={handleCancelEdit}
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <div className="assignee-display">
                      <span>{task.assigned_to || 'Unassigned'}</span>
                      {task.status === 'Unassigned' && (
                        <button 
                          className="edit-assignee-btn"
                          onClick={() => handleEditAssignee(task._id, task.assigned_to)}
                        >
                          Edit
                        </button>
                      )}
                    </div>
                  )}
                </div>
                <div className="detail-row">
                  <span className="label">Project:</span>
                  <span>{task.project_name || 'N/A'}</span>
                </div>
                <div className="detail-row">
                  <span className="label">Client:</span>
                  <span>{task.client_name || 'N/A'}</span>
                </div>
                <div className="detail-row">
                  <span className="label">Due Date:</span>
                  <span>{task.due_date ? new Date(task.due_date).toLocaleDateString() : 'N/A'}</span>
                </div>
                <div className="detail-row">
                  <span className="label">Created by:</span>
                  <span>{task.created_by}</span>
                </div>
              </div>

              {task.notes && (
                <div className="notes-section">
                  <strong>Notes:</strong>
                  <p>{task.notes}</p>
                </div>
              )}
            </div>

            <div className="task-actions">
              <select 
                className="status-select"
                value={task.status}
                onChange={(e) => handleStatusChange(task._id, e.target.value)}
              >
                <option value="Unassigned">Unassigned</option>
                <option value="Assigned">Assigned</option>
                <option value="In Progress">In Progress</option>
                <option value="Closed">Closed</option>
              </select>
              <button 
                className="delete-btn"
                onClick={() => handleDelete(task._id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TaskList;
