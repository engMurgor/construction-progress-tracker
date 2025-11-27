import React, { useState, useEffect } from 'react';
import { useAuth } from '../hooks/useAuth';
import { reportService } from '../services/reports';
import Layout from '../scaffold/Layout';
import ReportCard from '../components/ReportCard';
import '../App.css';

export const Reports: React.FC = () => {
  const { user } = useAuth();
  const [reports, setReports] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
    try {
      const response = await reportService.getReports();
      setReports(response.data.data);
    } catch (err: any) {
      setError('Failed to load reports');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (!user || (user.role !== 'admin' && user.role !== 'site_manager' && user.role !== 'client')) {
    return (
      <Layout>
        <div className="error-alert">You don't have permission to view reports</div>
      </Layout>
    );
  }

  if (loading) return <div className="loading">Loading reports...</div>;
  if (error) return <div className="error-alert">{error}</div>;

  const handleExportReport = () => {
    if (!reports) return;

    const csvContent = [
      ['Construction Management Report'],
      ['Generated:', new Date().toLocaleString()],
      [''],
      ['Task Summary'],
      ['Total Tasks:', reports.tasks_count],
      ['Progress Updates:', reports.progress_count],
      [''],
      ['Task Details'],
      ['Task Name', 'Status', 'Progress %', 'Priority'],
      ...(reports.tasks || []).map((task: any) => [
        task.title,
        task.status,
        task.progress_percentage,
        task.priority,
      ]),
    ]
      .map((row) => row.join(','))
      .join('\n');

    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/csv;charset=utf-8,' + encodeURIComponent(csvContent));
    element.setAttribute('download', `report-${new Date().toISOString().split('T')[0]}.csv`);
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <Layout>
      <div className="reports-page">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <h1>Reports</h1>
          <button onClick={handleExportReport} className="btn btn-secondary">
            📥 Download Report (CSV)
          </button>
        </div>

        {reports && (
          <div className="reports-grid">
            <ReportCard
              title="Total Tasks"
              value={reports.tasks_count}
              description="Total number of tasks"
            />
            <ReportCard
              title="Completed Tasks"
              value={reports.tasks?.filter((t: any) => t.status === 'completed').length || 0}
              description="Tasks successfully completed"
            />
            <ReportCard
              title="In Progress"
              value={reports.tasks?.filter((t: any) => t.status === 'in_progress').length || 0}
              description="Tasks currently being worked on"
            />
            <ReportCard
              title="Progress Updates"
              value={reports.progress_count}
              description="Total progress updates submitted"
            />
            <ReportCard
              title="Average Progress"
              value={reports.tasks && reports.tasks.length > 0 
                ? (reports.tasks.reduce((sum: number, t: any) => sum + t.progress_percentage, 0) / reports.tasks.length).toFixed(1)
                : 0}
              description="Overall project progress percentage"
            />
            <ReportCard
              title="High Priority Tasks"
              value={reports.tasks?.filter((t: any) => t.priority === 'high' || t.priority === 'critical').length || 0}
              description="Urgent tasks requiring attention"
            />
          </div>
        )}

        <div className="reports-section">
          <h2>Task Details</h2>
          {reports?.tasks && reports.tasks.length > 0 ? (
            <table className="reports-table">
              <thead>
                <tr>
                  <th>Task</th>
                  <th>Status</th>
                  <th>Progress</th>
                  <th>Priority</th>
                </tr>
              </thead>
              <tbody>
                {reports.tasks.map((task: any) => (
                  <tr key={task._id}>
                    <td>{task.title}</td>
                    <td>{task.status}</td>
                    <td>{task.progress_percentage}%</td>
                    <td>{task.priority}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div className="empty-state">No tasks found</div>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default Reports;
