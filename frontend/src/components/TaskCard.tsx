import React from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '../scaffold/Card';
import '../App.css';

interface TaskCardProps {
  task: any;
}

export const TaskCard: React.FC<TaskCardProps> = ({ task }) => {
  const navigate = useNavigate();

  const handleViewDetails = () => {
    navigate(`/task/${task._id}`);
  };

  return (
    <Card className="task-card" onClick={handleViewDetails}>
      <div className="task-card-header">
        <h3>{task.title}</h3>
        <span className={`badge badge-${task.priority}`}>{task.priority}</span>
      </div>
      <p className="task-description">{task.description}</p>
      <div className="task-progress">
        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${task.progress_percentage}%` }}
          ></div>
        </div>
        <span className="progress-text">{task.progress_percentage}%</span>
      </div>
      <div className="task-status">
        <span className={`status-badge status-${task.status}`}>{task.status}</span>
      </div>
    </Card>
  );
};

export default TaskCard;
