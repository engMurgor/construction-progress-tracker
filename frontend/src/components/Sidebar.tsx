import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import '../App.css';

export const Sidebar: React.FC = () => {
  const { user } = useAuth();

  return (
    <aside className="sidebar">
      <nav className="sidebar-nav">
        <Link to="/dashboard" className="nav-item">
          Dashboard
        </Link>
        <Link to="/tasks" className="nav-item">
          Tasks
        </Link>

        {(user?.role === 'site_manager') && (
          <Link to="/submit-progress" className="nav-item">
            Submit Progress
          </Link>
        )}

        {(user?.role === 'admin' || user?.role === 'site_manager' || user?.role === 'client') && (
          <>
            <Link to="/reports" className="nav-item">
              Reports
            </Link>
          </>
        )}

        {user?.role === 'admin' && (
          <Link to="/admin-panel" className="nav-item">
            Admin Panel
          </Link>
        )}
      </nav>
    </aside>
  );
};

export default Sidebar;
