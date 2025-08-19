import React from 'react';
import { LeaveRequestForm } from '../types/leave';

interface LeaveFormProps {
  form: LeaveRequestForm;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  onSubmit: (e: React.FormEvent) => void;
  isEditMode?: boolean;
}

const LeaveForm: React.FC<LeaveFormProps> = ({ 
  form, 
  onChange, 
  onSubmit, 
  isEditMode = false 
}) => {
  return (
    <form onSubmit={onSubmit} className="leave-form">
      <div className="form-group">
        <label htmlFor="employee_id">Employee ID</label>
        <input
          type="number"
          id="employee_id"
          name="employee_id"
          value={form.employee_id || ''}
          onChange={onChange}
          required
          min="1"
        />
      </div>

      <div className="form-group">
        <label htmlFor="start_date">Start Date</label>
        <input
          type="date"
          id="start_date"
          name="start_date"
          value={form.start_date}
          onChange={onChange}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="end_date">End Date</label>
        <input
          type="date"
          id="end_date"
          name="end_date"
          value={form.end_date}
          onChange={onChange}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="reason">Reason</label>
        <textarea
          id="reason"
          name="reason"
          value={form.reason}
          onChange={onChange}
          required
          rows={4}
          placeholder="Enter your reason for leave"
        />
      </div>

      <button type="submit" className="submit-button">
        {isEditMode ? 'Update Leave' : 'Apply Leave'}
      </button>
    </form>
  );
};

export default LeaveForm;
