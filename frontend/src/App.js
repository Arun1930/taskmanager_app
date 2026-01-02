import React, { useState, useEffect } from 'react';
import Dashboard from './components/Dashboard';
import TaskList from './components/TaskList';
import CreateTask from './components/CreateTask';
import './App.css';

function App() {
  const [currentView, setCurrentView] = useState('dashboard');
  const [selectedStatus, setSelectedStatus] = useState('');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  const handleMetricClick = (status) => {
    setSelectedStatus(status);
    setCurrentView('task-list');
  };

  const handleBackToDashboard = () => {
    setCurrentView('dashboard');
    setSelectedStatus('');
    setRefreshKey(prev => prev + 1);
  };

  const handleTaskCreated = () => {
    setShowCreateModal(false);
    setCurrentView('dashboard');
    setRefreshKey(prev => prev + 1);
  };

  return (
    <div className="App">
      <header className="app-header">
        <div className="header-content">
          <h1>📊 Task Manager</h1>
          <button 
            className="create-task-btn"
            onClick={() => setShowCreateModal(true)}
          >
            + New Task
          </button>
        </div>
      </header>

      <main className="app-main">
        {currentView === 'dashboard' && (
          <Dashboard key={refreshKey} onMetricClick={handleMetricClick} />
        )}
        {currentView === 'task-list' && (
          <TaskList status={selectedStatus} onBack={handleBackToDashboard} />
        )}
      </main>

      {showCreateModal && (
        <CreateTask 
          onTaskCreated={handleTaskCreated}
          onCancel={() => setShowCreateModal(false)}
        />
      )}
    </div>
  );
}

export default App;
