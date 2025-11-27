import api from './api';

export interface Photo {
  _id: string;
  task_id?: string;
  progress_id?: string;
  uploaded_by: string;
  url: string;
  public_id: string;
  description?: string;
  location_tagged?: string;
  createdAt: string;
  updatedAt: string;
}

export const photoService = {
  uploadPhoto: (formData: FormData) =>
    api.post<{ success: boolean; data: Photo }>('/photos/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  getPhotos: (taskId: string) =>
    api.get<{ success: boolean; data: Photo[] }>(`/photos/task/${taskId}`),
  deletePhoto: (id: string) => api.delete(`/photos/${id}`),
};
