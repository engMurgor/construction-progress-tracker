import React from 'react';
import { useAuth } from '../hooks/useAuth';
import Layout from '../scaffold/Layout';
import '../App.css';

export const AdminPanel: React.FC = () => {
  const { user } = useAuth();

  if (user?.role !== 'admin') {
    return (
      <Layout>
        <div className="error-alert">You don't have permission to access the admin panel</div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="admin-panel">
        <h1>Admin Panel</h1>
        <div className="admin-section">
          <h2>Site Management</h2>
          <p>Manage construction sites, users, and system settings</p>
        </div>
        <div className="admin-section">
          <h2>User Management</h2>
          <p>View and manage all system users</p>
        </div>
        <div className="admin-section">
          <h2>Reports & Analytics</h2>
          <p>View comprehensive reports and analytics</p>
        </div>
      </div>
    </Layout>
  );
};

export default AdminPanel;
