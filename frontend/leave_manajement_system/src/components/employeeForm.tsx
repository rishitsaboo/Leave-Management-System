import React from 'react';
import { Employee } from '../types/employee';

interface EmployeeFormProps {
  form: Employee;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onSubmit: (e: React.FormEvent) => void;
  isEditMode?: boolean;
}

const EmployeeForm: React.FC<EmployeeFormProps> = ({ 
  form, 
  onChange, 
  onSubmit, 
  isEditMode = false 
}) => {
  return (
    <form onSubmit={onSubmit} className="employee-form">
      <div className="form-group">
        <label htmlFor="name">Full Name</label>
        <input
          type="text"
          id="name"
          name="name"
          value={form.name}
          onChange={onChange}
          required
          placeholder="Enter employee full name"
        />
      </div>

      <div className="form-group">
        <label htmlFor="email">Email Address</label>
        <input
          type="email"
          id="email"
          name="email"
          value={form.email}
          onChange={onChange}
          required
          placeholder="Enter employee email"
        />
      </div>

      <div className="form-group">
        <label htmlFor="department">Department</label>
        <input
          type="text"
          id="department"
          name="department"
          value={form.department}
          onChange={onChange}
          required
          placeholder="Enter department name"
        />
      </div>

      <div className="form-group">
        <label htmlFor="joining_date">Joining Date</label>
        <input
          type="date"
          id="joining_date"
          name="joining_date"
          value={form.joining_date}
          onChange={onChange}
          required
        />
      </div>

      {!isEditMode && (
        <div className="form-group">
          <label htmlFor="leave_balance">Initial Leave Balance (days)</label>
          <input
            type="number"
            id="leave_balance"
            name="leave_balance"
            value={form.leave_balance || ''}
            onChange={onChange}
            min="0"
            max="20"
            placeholder="20"
          />
        </div>
      )}

      <button type="submit" className="submit-button">
        {isEditMode ? 'Update Employee' : 'Add Employee'}
      </button>
    </form>
  );
};

export default EmployeeForm;
