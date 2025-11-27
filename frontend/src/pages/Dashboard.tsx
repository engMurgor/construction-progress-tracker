import React, { useState, useEffect } from 'react';
import { useAuth } from '../hooks/useAuth';
import { taskService } from '../services/tasks';
import Layout from '../scaffold/Layout';
import Card from '../scaffold/Card';
import '../App.css';

interface DashboardStats {
  totalTasks: number;
  completedTasks: number;
  pendingTasks: number;
  averageProgress: number;
}

export const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState<DashboardStats>({
    totalTasks: 0,
    completedTasks: 0,
    pendingTasks: 0,
    averageProgress: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const tasksResponse = await taskService.getTasks();
        const tasks = tasksResponse.data.data || [];

        const completed = tasks.filter((t: any) => t.status === 'completed').length;
        const pending = tasks.filter((t: any) => t.status === 'pending').length;
        const avgProgress =
          tasks.length > 0
            ? (tasks.reduce((sum: number, t: any) => sum + t.progress_percentage, 0) /
                tasks.length)
              .toFixed(2)
            : 0;

        setStats({
          totalTasks: tasks.length,
          completedTasks: completed,
          pendingTasks: pending,
          averageProgress: Number(avgProgress),
        });
      } catch (err) {
        console.error('Failed to fetch dashboard data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) return <div className="loading">Loading...</div>;

  return (
    <Layout>
      <div className="dashboard">
        <h1>Welcome, {user?.name}!</h1>
        
        {user?.role === 'client' && (
          <div style={{ backgroundColor: '#d4edda', color: '#155724', padding: '1rem', borderRadius: '4px', marginBottom: '2rem', border: '1px solid #c3e6cb' }}>
            <strong>👁️ View Only:</strong> You have read-only access to all project information. For updates or support, please contact your Site Manager.
          </div>
        )}

        <div className="dashboard-grid">
          <Card title="Total Tasks" className="stat-card">
            <div className="stat-value">{stats.totalTasks}</div>
          </Card>
          <Card title="Completed" className="stat-card">
            <div className="stat-value">{stats.completedTasks}</div>
          </Card>
          <Card title="Pending" className="stat-card">
            <div className="stat-value">{stats.pendingTasks}</div>
          </Card>
          <Card title="Average Progress" className="stat-card">
            <div className="stat-value">{stats.averageProgress}%</div>
          </Card>
        </div>
      </div>
    </Layout>
  );
};

export default Dashboard;
