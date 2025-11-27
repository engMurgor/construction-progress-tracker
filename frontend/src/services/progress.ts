import api from './api';

export interface Progress {
  _id: string;
  task_id: string;
  submitted_by: string;
  progress_percentage: number;
  notes?: string;
  status: 'pending' | 'approved' | 'rejected';
  photos?: Array<{
    url: string;
    public_id: string;
    uploaded_at: string;
  }>;
  reviewed_by?: string;
  review_notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface SubmitProgressRequest {
  task_id: string;
  progress_percentage: number;
  notes?: string;
  photos?: any[];
}

export const progressService = {
  getProgress: () => api.get<{ success: boolean; data: Progress[] }>('/progress'),
  submitProgress: (data: SubmitProgressRequest) =>
    api.post<{ success: boolean; data: Progress }>('/progress', data),
  approveProgress: (id: string, review_notes?: string) =>
    api.put<{ success: boolean; data: Progress }>(`/progress/${id}/approve`, { review_notes }),
  rejectProgress: (id: string, review_notes?: string) =>
    api.put<{ success: boolean; data: Progress }>(`/progress/${id}/reject`, { review_notes }),
};
