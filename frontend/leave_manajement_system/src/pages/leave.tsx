import React, { useState } from "react";
import api from "../api/api";
import { LeaveRequest, LeaveRequestForm } from "../types/leave";
import LeaveForm from "../components/leaveForm";

const Leaves: React.FC = () => {
  const [form, setForm] = useState<LeaveRequestForm>({
    employee_id: 0,
    start_date: "",
    end_date: "",
    reason: ""
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await api.post<LeaveRequest>("/leaves/apply", form);
      alert("Leave applied with status: " + res.data.status);
      // Reset form after successful submission
      setForm({
        employee_id: 0,
        start_date: "",
        end_date: "",
        reason: ""
      });
    } catch (error: any) {
      alert("Error: " + error.response?.data?.detail || "Something went wrong");
    }
  };

  return (
    <div className="leave-container">
      <h2>Apply Leave</h2>
      <LeaveForm 
        form={form}
        onChange={handleChange}
        onSubmit={handleSubmit}
      />
    </div>
  );
};

export default Leaves;
