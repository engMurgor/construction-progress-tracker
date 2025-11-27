import React from 'react';
import Card from '../scaffold/Card';
import '../App.css';

interface ProgressCardProps {
  title: string;
  percentage: number;
  description?: string;
}

export const ProgressCard: React.FC<ProgressCardProps> = ({
  title,
  percentage,
  description,
}) => {
  return (
    <Card className="progress-card" title={title}>
      <div className="progress-display">
        <div className="circular-progress">
          <svg viewBox="0 0 100 100" className="progress-circle">
            <circle cx="50" cy="50" r="45" className="progress-background"></circle>
            <circle
              cx="50"
              cy="50"
              r="45"
              className="progress-indicator"
              style={{
                strokeDashoffset: `${282.74 * ((100 - percentage) / 100)}`,
              }}
            ></circle>
            <text x="50" y="50" textAnchor="middle" dy="0.3em" className="progress-text">
              {percentage}%
            </text>
          </svg>
        </div>
        {description && <p className="progress-description">{description}</p>}
      </div>
    </Card>
  );
};

export default ProgressCard;
