import React, { useState } from 'react';
import { taskService } from '../services/taskService';
import '../styles/CreateTask.css';

const CreateTask = ({ onTaskCreated, onCancel }) => {
  const [formData, setFormData] = useState({
    task_title: '',
    task_description: '',
    assigned_to: '',
    priority: 'Medium',
    due_date: '',
    client_name: '',
    project_name: '',
    created_by: '',
    attachments: [],
    notes: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [uploadProgress, setUploadProgress] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleFileSelect = async (e) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setUploadProgress('Uploading files...');
    const newFiles = [];

    try {
      for (let file of files) {
        const formDataFile = new FormData();
        formDataFile.append('file', file);

        const response = await fetch('http://localhost:5000/api/upload', {
          method: 'POST',
          body: formDataFile
        });

        if (!response.ok) {
          throw new Error('File upload failed');
        }

        const data = await response.json();
        newFiles.push({
          name: file.name,
          path: data.filePath
        });
      }

      const filePaths = newFiles.map(f => f.path);
      setUploadedFiles([...uploadedFiles, ...newFiles]);
      setFormData({
        ...formData,
        attachments: [...formData.attachments, ...filePaths]
      });
      setUploadProgress('Files uploaded successfully!');
      setTimeout(() => setUploadProgress(''), 2000);
    } catch (err) {
      setUploadProgress('');
      setError('Error uploading files: ' + err.message);
    }
  };

  const removeAttachment = (index) => {
    const newAttachments = formData.attachments.filter((_, i) => i !== index);
    const newUploadedFiles = uploadedFiles.filter((_, i) => i !== index);
    setFormData({
      ...formData,
      attachments: newAttachments
    });
    setUploadedFiles(newUploadedFiles);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!formData.task_title || !formData.created_by) {
      setError('Task title and created by are required fields');
      return;
    }

    try {
      setLoading(true);
      const response = await taskService.createTask(formData);
      if (response.success) {
        setSuccess('Task created successfully!');
        setFormData({
          task_title: '',
          task_description: '',
          assigned_to: '',
          priority: 'Medium',
          due_date: '',
          client_name: '',
          project_name: '',
          created_by: '',
          attachments: [],
          notes: ''
        });
        if (onTaskCreated) {
          onTaskCreated(response.data);
        }
      }
    } catch (error) {
      setError(error.response?.data?.message || 'Error creating task');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="create-task-modal">
      <div className="modal-content">
        <div className="modal-header">
          <h2>Create New Task</h2>
          <button className="close-btn" onClick={onCancel}>&times;</button>
        </div>

        <form onSubmit={handleSubmit}>
          {error && <div className="alert alert-error">{error}</div>}
          {success && <div className="alert alert-success">{success}</div>}

          <div className="form-group">
            <label>Task Title *</label>
            <input
              type="text"
              name="task_title"
              value={formData.task_title}
              onChange={handleChange}
              placeholder="Enter task title"
              required
            />
          </div>

          <div className="form-group">
            <label>Task Description</label>
            <textarea
              name="task_description"
              value={formData.task_description}
              onChange={handleChange}
              placeholder="Enter task description"
              rows="3"
            ></textarea>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Assigned To</label>
              <input
                type="text"
                name="assigned_to"
                value={formData.assigned_to}
                onChange={handleChange}
                placeholder="Team member name"
              />
            </div>
            <div className="form-group">
              <label>Priority</label>
              <select
                name="priority"
                value={formData.priority}
                onChange={handleChange}
              >
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
                <option>Critical</option>
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Due Date</label>
              <input
                type="date"
                name="due_date"
                value={formData.due_date}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <label>Project Name</label>
              <input
                type="text"
                name="project_name"
                value={formData.project_name}
                onChange={handleChange}
                placeholder="Project name"
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Client Name</label>
              <input
                type="text"
                name="client_name"
                value={formData.client_name}
                onChange={handleChange}
                placeholder="Client name"
              />
            </div>
            <div className="form-group">
              <label>Created By *</label>
              <input
                type="text"
                name="created_by"
                value={formData.created_by}
                onChange={handleChange}
                placeholder="Your name"
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label>Attachments</label>
            <input
              type="file"
              multiple
              onChange={handleFileSelect}
              className="file-input"
              accept="*/*"
            />
            {uploadProgress && <div className="upload-progress">{uploadProgress}</div>}
            
            {uploadedFiles.length > 0 && (
              <div className="uploaded-files">
                <h4>Uploaded Files:</h4>
                <ul>
                  {uploadedFiles.map((file, index) => (
                    <li key={index}>
                      <span>{file.name}</span>
                      <button
                        type="button"
                        onClick={() => removeAttachment(index)}
                        className="remove-file-btn"
                      >
                        ✕
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="form-group">
            <label>Notes</label>
            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              placeholder="Add any additional notes"
              rows="2"
            ></textarea>
          </div>

          <div className="form-actions">
            <button type="submit" className="submit-btn" disabled={loading}>
              {loading ? 'Creating...' : 'Create Task'}
            </button>
            <button type="button" className="cancel-btn" onClick={onCancel}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateTask;
