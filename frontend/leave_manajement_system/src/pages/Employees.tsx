import React, { useState } from "react";
import api from "../api/api";
import { Employee } from "../types/employee";
import EmployeeForm from "../components/employeeForm";

const Employees: React.FC = () => {
  const [form, setForm] = useState<Employee>({
    name: "",
    email: "",
    department: "",
    joining_date: "",
    leave_balance: 20
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm({ 
      ...form, 
      [name]: name === 'leave_balance' ? parseInt(value) || 0 : value 
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await api.post<Employee>("/employees/", form);
      alert("Employee added: " + res.data.name);
      // Reset form
      setForm({
        name: "",
        email: "",
        department: "",
        joining_date: "",
        leave_balance: 20
      });
    } catch (error: any) {
      alert("Error: " + error.response?.data?.detail || "Something went wrong");
    }
  };

  return (
    <div className="employees-container">
      <h2>Add New Employee</h2>
      <EmployeeForm 
        form={form}
        onChange={handleChange}
        onSubmit={handleSubmit}
        isEditMode={false}
      />
    </div>
  );
};

export default Employees;
