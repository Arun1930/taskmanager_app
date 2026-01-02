import React, { useEffect, useState } from 'react';
import { taskService } from '../services/taskService';
import '../styles/Dashboard.css';

const Dashboard = ({ onMetricClick }) => {
  const [stats, setStats] = useState({
    unassigned: 0,
    assigned: 0,
    inProgress: 0,
    closed: 0,
    total: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardStats();
    // Refresh stats every 5 seconds
    const interval = setInterval(fetchDashboardStats, 5000);
    return () => clearInterval(interval);
  }, []);

  const fetchDashboardStats = async () => {
    try {
      const response = await taskService.getDashboardStats();
      if (response.success) {
        setStats(response.data);
      }
    } catch (error) {
      console.error('Error fetching dashboard stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleMetricClick = (status) => {
    onMetricClick(status);
  };

  if (loading) {
    return <div className="dashboard-container loading">Loading dashboard...</div>;
  }

  return (
    <div className="dashboard-container">
      <h1>Task Manager Dashboard</h1>
      <p className="last-update">Last updated: {new Date().toLocaleTimeString()}</p>
      
      <div className="metrics-grid">
        <div 
          className="metric-card unassigned"
          onClick={() => handleMetricClick('Unassigned')}
        >
          <div className="metric-icon">📋</div>
          <div className="metric-label">Unassigned</div>
          <div className="metric-count">{stats.unassigned}</div>
        </div>

        <div 
          className="metric-card assigned"
          onClick={() => handleMetricClick('Assigned')}
        >
          <div className="metric-icon">✋</div>
          <div className="metric-label">Assigned</div>
          <div className="metric-count">{stats.assigned}</div>
        </div>

        <div 
          className="metric-card in-progress"
          onClick={() => handleMetricClick('In Progress')}
        >
          <div className="metric-icon">⚙️</div>
          <div className="metric-label">In Progress</div>
          <div className="metric-count">{stats.inProgress}</div>
        </div>

        <div 
          className="metric-card closed"
          onClick={() => handleMetricClick('Closed')}
        >
          <div className="metric-icon">✅</div>
          <div className="metric-label">Closed</div>
          <div className="metric-count">{stats.closed}</div>
        </div>
      </div>

      <div className="total-tasks">
        <strong>Total Tasks: {stats.total}</strong>
      </div>
    </div>
  );
};

export default Dashboard;
