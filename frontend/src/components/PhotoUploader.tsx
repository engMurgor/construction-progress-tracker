import React, { useState } from 'react';
import { photoService } from '../services/photos';
import '../App.css';

interface PhotoUploaderProps {
  taskId: string;
  progressId?: string;
}

export const PhotoUploader: React.FC<PhotoUploaderProps> = ({ taskId, progressId }) => {
  const [files, setFiles] = useState<File[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFiles(Array.from(e.target.files));
      setError('');
    }
  };

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (files.length === 0) {
      setError('Please select at least one file');
      return;
    }

    setLoading(true);
    setError('');
    setSuccess('');

    try {
      for (const file of files) {
        const formData = new FormData();
        formData.append('file', file);
        formData.append('task_id', taskId);
        if (progressId) formData.append('progress_id', progressId);

        await photoService.uploadPhoto(formData);
      }

      setSuccess(`${files.length} photo(s) uploaded successfully`);
      setFiles([]);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to upload photos');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="photo-uploader">
      <h3>Upload Photos</h3>
      <form onSubmit={handleUpload} className="uploader-form">
        <div className="file-input-wrapper">
          <input
            type="file"
            multiple
            accept="image/*"
            onChange={handleFileChange}
            className="file-input"
          />
          <label className="file-label">Choose photos...</label>
        </div>

        {files.length > 0 && <p className="file-count">Selected: {files.length} file(s)</p>}

        {error && <div className="error-alert">{error}</div>}
        {success && <div className="success-alert">{success}</div>}

        <button
          type="submit"
          disabled={loading || files.length === 0}
          className="btn btn-primary"
        >
          {loading ? 'Uploading...' : 'Upload Photos'}
        </button>
      </form>
    </div>
  );
};

export default PhotoUploader;
