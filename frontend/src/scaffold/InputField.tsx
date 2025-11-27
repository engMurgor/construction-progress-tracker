import React from 'react';
import './styles.css';

interface InputFieldProps {
  label: string;
  type?: string;
  placeholder?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  error?: string;
  required?: boolean;
  multiline?: boolean;
  rows?: number;
  className?: string;
}

export const InputField: React.FC<InputFieldProps> = ({
  label,
  type = 'text',
  placeholder,
  value,
  onChange,
  error,
  required = false,
  multiline = false,
  rows = 4,
  className = '',
}) => {
  return (
    <div className={`input-field ${className}`}>
      <label className="input-label">
        {label}
        {required && <span className="required">*</span>}
      </label>
      {multiline ? (
        <textarea
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          rows={rows}
          className={`input-control ${error ? 'error' : ''}`}
        />
      ) : (
        <input
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className={`input-control ${error ? 'error' : ''}`}
          required={required}
        />
      )}
      {error && <span className="error-message">{error}</span>}
    </div>
  );
};

export default InputField;
