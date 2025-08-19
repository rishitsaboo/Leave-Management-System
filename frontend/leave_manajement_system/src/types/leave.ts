export type LeaveStatus = "pending" | "approved" | "rejected";

export interface LeaveRequest {
  id: number;
  employee_id: number;
  start_date: string;
  end_date: string;
  reason: string;
  status?: LeaveStatus;
}

export interface LeaveRequestForm {
  employee_id: number;
  start_date: string;
  end_date: string;
  reason: string;
}
