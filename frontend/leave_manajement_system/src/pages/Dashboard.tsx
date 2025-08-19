import React, { useEffect, useState } from "react";
import api from "../api/api";
import { LeaveRequest } from "../types/leave";

const Dashboard: React.FC = () => {
  const [leaves, setLeaves] = useState<LeaveRequest[]>([]);

  // Fetch pending leaves
  const fetchPendingLeaves = async () => {
    try {
      const res = await api.get<LeaveRequest[]>("/leaves/pending");
      setLeaves(res.data);
    } catch (err) {
      console.error("Error fetching pending leaves", err);
    }
  };

  // Approve/Reject handler
  const handleDecision = async (id: number, status: "approved" | "rejected") => {
    try {
      await api.put(`/leaves/${id}/decision`, { status });
      alert(`Leave ${status}`);
      fetchPendingLeaves(); // refresh list
    } catch (err: any) {
      alert("Error: " + err.response?.data?.detail || "Something went wrong");
    }
  };

  useEffect(() => {
    fetchPendingLeaves();
  }, []);

  return (
    <div>
      <h2>HR Dashboard - Pending Leave Requests</h2>
      {leaves.length === 0 ? (
        <p>No pending leaves 🎉</p>
      ) : (
        <table border={1} cellPadding={8}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Employee ID</th>
              <th>Start</th>
              <th>End</th>
              <th>Reason</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {leaves.map((leave) => (
              <tr key={leave.id}>
                <td>{leave.id}</td>
                <td>{leave.employee_id}</td>
                <td>{leave.start_date}</td>
                <td>{leave.end_date}</td>
                <td>{leave.reason}</td>
                <td>{leave.status}</td>
                <td>
                  <button onClick={() => handleDecision(leave.id, "approved")}>Approve</button>
                  <button onClick={() => handleDecision(leave.id, "rejected")}>Reject</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default Dashboard;
