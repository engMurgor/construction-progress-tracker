import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { taskService } from '../services/tasks';
import Layout from '../scaffold/Layout';
import TaskCard from '../components/TaskCard';
import '../App.css';

export const Tasks: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [tasks, setTasks] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<string>('all');

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const response = await taskService.getTasks();
      setTasks(response.data.data || []);
    } catch (err) {
      console.error('Failed to fetch tasks:', err);
    } finally {
      setLoading(false);
    }
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === 'all') return true;
    return task.status === filter;
  });

  if (loading) return <div className="loading">Loading tasks...</div>;

  return (
    <Layout>
      <div className="tasks-page">
        <div className="tasks-header">
          <h1>Tasks</h1>
          {(user?.role === 'admin' || user?.role === 'site_manager') && (
            <button className="btn btn-primary" onClick={() => navigate('/add-task')}>
              + Add Task
            </button>
          )}
        </div>

        {user?.role === 'client' && (
          <div style={{ backgroundColor: '#cfe2ff', color: '#084298', padding: '1rem', borderRadius: '4px', marginBottom: '1.5rem', border: '1px solid #b6d4fe' }}>
            <strong>📋 Read-Only Mode:</strong> As a client, you can view all project tasks but cannot create or edit them.
          </div>
        )}

        <div className="filter-controls">
          <button
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All Tasks
          </button>
          <button
            className={`filter-btn ${filter === 'pending' ? 'active' : ''}`}
            onClick={() => setFilter('pending')}
          >
            Pending
          </button>
          <button
            className={`filter-btn ${filter === 'in_progress' ? 'active' : ''}`}
            onClick={() => setFilter('in_progress')}
          >
            In Progress
          </button>
          <button
            className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
            onClick={() => setFilter('completed')}
          >
            Completed
          </button>
        </div>

        <div className="tasks-grid">
          {filteredTasks.length > 0 ? (
            filteredTasks.map((task) => (
              <TaskCard key={task._id} task={task} />
            ))
          ) : (
            <div className="empty-state">No tasks found</div>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default Tasks;
