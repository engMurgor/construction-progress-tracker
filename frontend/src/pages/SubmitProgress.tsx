import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { progressService } from '../services/progress';
import Layout from '../scaffold/Layout';
import InputField from '../scaffold/InputField';
import PhotoUploader from '../components/PhotoUploader';
import '../App.css';

export const SubmitProgress: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { taskId } = useParams();
  const [formData, setFormData] = useState({
    task_id: taskId || '',
    progress_percentage: 0,
    notes: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'progress_percentage' ? Number(value) : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await progressService.submitProgress(formData);
      navigate('/tasks');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to submit progress');
    } finally {
      setLoading(false);
    }
  };

  if (user?.role === 'client') {
    return (
      <Layout>
        <div className="error-alert">Clients cannot submit progress updates. Please contact your Site Manager.</div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="submit-progress-page">
        <h1>Submit Progress Update</h1>
        <form onSubmit={handleSubmit} className="progress-form">
          {error && <div className="error-alert">{error}</div>}

          <InputField
            label="Task ID"
            value={formData.task_id}
            onChange={handleChange}
          />

          <InputField
            label="Progress Percentage"
            type="number"
            value={String(formData.progress_percentage)}
            onChange={handleChange}
            required
          />

          <InputField
            label="Notes"
            placeholder="Add any notes about this progress update"
            value={formData.notes}
            onChange={handleChange}
            multiline
          />

          <PhotoUploader taskId={taskId || ''} />

          <button type="submit" disabled={loading} className="btn btn-primary">
            {loading ? 'Submitting...' : 'Submit Progress'}
          </button>
        </form>
      </div>
    </Layout>
  );
};

export default SubmitProgress;
