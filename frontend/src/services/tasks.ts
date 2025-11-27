import api from './api';

export interface Task {
  _id: string;
  title: string;
  description?: string;
  assigned_to?: string;
  status: 'pending' | 'in_progress' | 'completed' | 'on_hold';
  priority: 'low' | 'medium' | 'high' | 'critical';
  start_date?: string;
  due_date?: string;
  progress_percentage: number;
  created_by?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateTaskRequest {
  title: string;
  description?: string;
  assigned_to?: string;
  priority?: string;
  due_date?: string;
}

export const taskService = {
  getTasks: () => api.get<{ success: boolean; data: Task[] }>('/tasks'),
  getTaskById: (id: string) => api.get<{ success: boolean; data: Task }>(`/tasks/${id}`),
  createTask: (data: CreateTaskRequest) => api.post<{ success: boolean; data: Task }>('/tasks', data),
  updateTask: (id: string, data: Partial<Task>) =>
    api.put<{ success: boolean; data: Task }>(`/tasks/${id}`, data),
  deleteTask: (id: string) => api.delete(`/tasks/${id}`),
};
