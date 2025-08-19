from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app import schemas, models, database

router = APIRouter(prefix="/leaves", tags=["Leaves"])

# ----------------- Apply Leave -----------------
@router.post("/apply", response_model=schemas.LeaveResponse)
def apply_leave(leave: schemas.LeaveCreate, db: Session = Depends(database.get_db)):
    employee = db.query(models.Employee).filter(models.Employee.id == leave.employee_id).first()
    if not employee:
        raise HTTPException(status_code=404, detail="Employee not found")

    if leave.end_date < leave.start_date:
        raise HTTPException(status_code=400, detail="End date cannot be before start date")

    # Check overlapping requests for the same employee
    overlapping = (
        db.query(models.LeaveRequest)
        .filter(
            models.LeaveRequest.employee_id == leave.employee_id,
            models.LeaveRequest.start_date <= leave.end_date,
            models.LeaveRequest.end_date >= leave.start_date,
        )
        .first()
    )
    if overlapping:
        raise HTTPException(status_code=400, detail="Overlapping leave request exists")

    new_leave = models.LeaveRequest(
        employee_id=leave.employee_id,
        start_date=leave.start_date,
        end_date=leave.end_date,
        reason=leave.reason,
        status=models.LeaveStatus.pending,
    )
    db.add(new_leave)
    db.commit()
    db.refresh(new_leave)
    return new_leave


# ----------------- Get Pending Leaves -----------------
@router.get("/pending", response_model=list[schemas.LeaveResponse])
def get_pending_leaves(db: Session = Depends(database.get_db)):
    leaves = db.query(models.LeaveRequest).filter(models.LeaveRequest.status == models.LeaveStatus.pending).all()
    return leaves


# ----------------- Decide Leave -----------------
@router.put("/{leave_id}/decision", response_model=schemas.LeaveResponse)
def decide_leave(
    leave_id: int,
    decision: schemas.LeaveDecision,
    db: Session = Depends(database.get_db)
):
    leave = db.query(models.LeaveRequest).filter(models.LeaveRequest.id == leave_id).first()
    if not leave:
        raise HTTPException(status_code=404, detail="Leave not found")

    if leave.status != models.LeaveStatus.pending:
        raise HTTPException(status_code=400, detail="Leave already processed")

    employee = db.query(models.Employee).filter(models.Employee.id == leave.employee_id).first()

    # ----------------- Business Rule Checks -----------------
    rejection_reason = None

    # Rule 1: Leave balance check
    leave_days = (leave.end_date - leave.start_date).days + 1
    if decision.status == models.LeaveStatus.approved and employee.leave_balance < leave_days:
        rejection_reason = "Insufficient leave balance"

    # Rule 2: Department limit (max 3 employees per dept at same time)
    if decision.status == models.LeaveStatus.approved:
        overlapping_leaves = (
            db.query(models.LeaveRequest)
            .join(models.Employee)
            .filter(
                models.Employee.department == employee.department,
                models.LeaveRequest.status == models.LeaveStatus.approved,
                models.LeaveRequest.start_date <= leave.end_date,
                models.LeaveRequest.end_date >= leave.start_date
            )
            .count()
        )
        if overlapping_leaves >= 3:
            rejection_reason = f"More than 3 employees from {employee.department} are already on leave"

    # ----------------- Apply Decision -----------------
    if rejection_reason:
        leave.status = models.LeaveStatus.rejected
        leave.rejection_reason = rejection_reason
    else:
        leave.status = decision.status
        leave.rejection_reason = None
        if decision.status == models.LeaveStatus.approved:
            employee.leave_balance -= leave_days

    db.commit()
    db.refresh(leave)
    return leave
