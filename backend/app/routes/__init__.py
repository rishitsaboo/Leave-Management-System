from fastapi import APIRouter
from . import employee, leave

# Create a main router
router = APIRouter()

# Include sub-routers
router.include_router(employee.router)
router.include_router(leave.router)