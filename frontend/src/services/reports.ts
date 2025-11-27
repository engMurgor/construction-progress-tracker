import api from './api';

export interface ReportData {
  tasks_count: number;
  progress_count: number;
  tasks: any[];
  progress: any[];
}

export interface ProgressReportData {
  total_records: number;
  average_progress: number;
  records: any[];
}

export const reportService = {
  getReports: (siteId?: string, startDate?: string, endDate?: string) => {
    const params = new URLSearchParams();
    if (siteId) params.append('site_id', siteId);
    if (startDate) params.append('startDate', startDate);
    if (endDate) params.append('endDate', endDate);

    return api.get<{ success: boolean; data: ReportData }>(`/reports?${params.toString()}`);
  },
  getTaskReport: (taskId: string) =>
    api.get<{ success: boolean; data: any }>(`/reports/task/${taskId}`),
  generateProgressReport: (siteId?: string, startDate?: string, endDate?: string) => {
    const params = new URLSearchParams();
    if (siteId) params.append('site_id', siteId);
    if (startDate) params.append('startDate', startDate);
    if (endDate) params.append('endDate', endDate);

    return api.get<{ success: boolean; data: ProgressReportData }>(
      `/reports/progress/summary?${params.toString()}`
    );
  },
};
