import React from 'react';
import Card from '../scaffold/Card';
import '../App.css';

interface ReportCardProps {
  title: string;
  value: number | string;
  description?: string;
}

export const ReportCard: React.FC<ReportCardProps> = ({
  title,
  value,
  description,
}) => {
  return (
    <Card className="report-card" title={title}>
      <div className="report-value">{value}</div>
      {description && <p className="report-description">{description}</p>}
    </Card>
  );
};

export default ReportCard;
