import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { taskService } from '../services/tasks';
import Layout from '../scaffold/Layout';
import InputField from '../scaffold/InputField';
import '../App.css';

export const AddTask: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: 'medium',
    due_date: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await taskService.createTask(formData);
      navigate('/tasks');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to create task');
    } finally {
      setLoading(false);
    }
  };

  if (user?.role === 'client') {
    return (
      <Layout>
        <div className="error-alert">You don't have permission to create tasks</div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="add-task-page">
        <h1>Create New Task</h1>
        <form onSubmit={handleSubmit} className="task-form">
          {error && <div className="error-alert">{error}</div>}

          <InputField
            label="Task Title"
            placeholder="Enter task title"
            value={formData.title}
            onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
            required
          />

          <InputField
            label="Description"
            placeholder="Enter task description"
            value={formData.description}
            onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
            multiline
          />

          <div className="input-field">
            <label>Priority</label>
            <select
              value={formData.priority}
              onChange={(e) => setFormData(prev => ({ ...prev, priority: e.target.value }))}
              className="input-control"
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
              <option value="critical">Critical</option>
            </select>
          </div>

          <InputField
            label="Due Date"
            type="date"
            value={formData.due_date}
            onChange={(e) => setFormData(prev => ({ ...prev, due_date: e.target.value }))}
          />

          <button type="submit" disabled={loading} className="btn btn-primary">
            {loading ? 'Creating...' : 'Create Task'}
          </button>
        </form>
      </div>
    </Layout>
  );
};

export default AddTask;
