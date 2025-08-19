# app/schemas.py
from pydantic import BaseModel, EmailStr
from datetime import date
from enum import Enum

# ---------------- EMPLOYEE ----------------
class EmployeeBase(BaseModel):
    name: str
    email: EmailStr
    department: str
    joining_date: date

# Request schema when creating employee
class EmployeeCreate(EmployeeBase):
    pass

# Response schema (includes ID & leave balance)
class EmployeeResponse(EmployeeBase):
    id: int
    leave_balance: int

    class Config:
        orm_mode = True  # allows ORM objects to be converted to JSON


# ---------------- LEAVE REQUEST ----------------
class LeaveStatus(str, Enum):
    pending = "pending"
    approved = "approved"
    rejected = "rejected"

class LeaveBase(BaseModel):
    start_date: date
    end_date: date
    reason: str

# Request schema when applying for leave
class LeaveCreate(LeaveBase):
    employee_id: int

# Response schema
class LeaveResponse(LeaveBase):
    id: int
    status: LeaveStatus
    employee_id: int
    rejection_reason: str | None = None  

    class Config:
        orm_mode = True
class LeaveDecision(BaseModel):
    status: LeaveStatus  # either "approved" or "rejected"
