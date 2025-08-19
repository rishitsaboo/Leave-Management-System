# Leave Management System

A comprehensive web-based application for managing employee leave requests, tracking leave balances, and streamlining the approval process in organizations.

## 🚀 Features

- **Employee Management**: Add, update, and manage employee records
- **Leave Request System**: Submit and track leave applications
- **Approval Workflow**: Multi-level approval process for leave requests
- **Leave Balance Tracking**: Real-time leave balance calculations
- **Dashboard Analytics**: Visual insights into leave patterns and statistics
- **Responsive Design**: Works seamlessly on desktop and mobile devices

## 🛠️ Tech Stack

### Backend
- **FastAPI** - Modern, fast web framework for building APIs
- **SQLAlchemy** - SQL toolkit and ORM
- **PostgreSQL** - Primary database
- **Pydantic** - Data validation using Python type annotations
- **Uvicorn** - ASGI server

### Frontend
- **React** - UI library for building user interfaces
- **TypeScript** - Typed JavaScript for better development experience
- **Material-UI** - React component library for faster development
- **Axios** - HTTP client for API communication

## 📁 Project Structure

```
Leave Management System/
├── backend/
│   └── app/
│       ├── __init__.py
│       ├── main.py              # FastAPI application entry point
│       ├── database.py          # Database connection and models
│       ├── models.py            # SQLAlchemy models
│       ├── schemas.py           # Pydantic schemas for validation
│       └── routes/
│           ├── __init__.py
│           ├── employee.py      # Employee management endpoints
│           └── leave.py         # Leave management endpoints
├── frontend/
│   └── leave_manajement_system/
│       ├── public/
│       ├── src/
│       │   ├── api/
│       │   │   └── api.ts      # API service layer
│       │   ├── components/     # Reusable UI components
│       │   ├── pages/          # Main application pages
│       │   └── types/          # TypeScript type definitions
│       ├── package.json
│       └── tsconfig.json
└── README.md
```

## 🚦 Getting Started

### Prerequisites

- Python 3.8+
- Node.js 14+
- PostgreSQL 12+
- pip (Python package manager)
- npm or yarn (Node package manager)

### Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Create virtual environment:**
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

4. **Set up environment variables:**
   Create a `.env` file in the backend directory:
   ```env
   DATABASE_URL=postgresql://username:password@localhost/leave_management
   SECRET_KEY=your-secret-key-here
   DEBUG=True
   ```

5. **Initialize database:**
   ```bash
   python -c "from app.database import init_db; init_db()"
   ```

6. **Run the development server:**
   ```bash
   uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
   ```

### Frontend Setup

1. **Navigate to frontend directory:**
   ```bash
   cd frontend/leave_manajement_system
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   Create a `.env` file in the frontend directory:
   ```env
   REACT_APP_API_URL=http://localhost:8000
   ```

4. **Start the development server:**
   ```bash
   npm start
   ```

## 🔌 API Endpoints

### Employee Management
- `GET /api/employees` - Get all employees
- `GET /api/employees/{id}` - Get employee by ID
- `POST /api/employees` - Create new employee
- `PUT /api/employees/{id}` - Update employee
- `DELETE /api/employees/{id}` - Delete employee

### Leave Management
- `GET /api/leaves` - Get all leave requests
- `GET /api/leaves/{id}` - Get leave request by ID
- `POST /api/leaves` - Submit new leave request
- `PUT /api/leaves/{id}` - Update leave request
- `DELETE /api/leaves/{id}` - Cancel leave request
- `PUT /api/leaves/{id}/approve` - Approve leave request
- `PUT /api/leaves/{id}/reject` - Reject leave request

## 🗄️ Database Schema

### Employee Table
- `id` (Primary Key)
- `first_name`
- `last_name`
- `email` (Unique)
- `department`
- `position`
- `hire_date`
- `annual_leave_balance`
- `sick_leave_balance`
- `created_at`
- `updated_at`

### Leave Table
- `id` (Primary Key)
- `employee_id` (Foreign Key)
- `leave_type` (annual, sick, personal, etc.)
- `start_date`
- `end_date`
- `days_requested`
- `reason`
- `status` (pending, approved, rejected, cancelled)
- `requested_at`
- `approved_by`
- `approved_at`
- `created_at`
- `updated_at`

## ⚠️ Edge Cases & Validation Rules

The system implements comprehensive validation rules to ensure data integrity and prevent common edge cases:

### Leave Request Validation
- **Leave Existence Check**: Returns 404 if leave request is not found
- **Status Check**: Only pending leaves can be processed (approved/rejected)
- **Employee Existence**: Rejects request if employee doesn't exist in the system

### Date & Time Validation
- **Date Validation**: Ensures `end_date >= start_date` for all leave requests
- **Overlapping Request Check**: Prevents employees from applying for overlapping leave dates
- **Past Date Prevention**: Cannot apply for leave on past dates

### Leave Balance & Department Rules
- **Leave Balance Check**: Rejects request if employee doesn't have sufficient leave balance
- **Department Rule**: Rejects if ≥ 3 employees from same department are already on leave for overlapping dates
- **Automatic Balance Deduction**: Leave balance is automatically deducted upon approval

### Additional Validations
- **Duplicate Request Prevention**: Cannot submit identical leave requests
- **Maximum Leave Duration**: Enforces maximum continuous leave days (configurable)
- **Minimum Notice Period**: Requires minimum advance notice for leave applications
- **Blackout Periods**: Respects company blackout periods (e.g., year-end)

## 🧪 Testing

### Backend Testing
```bash
cd backend
pytest tests/ -v
```

### Frontend Testing
```bash
cd frontend/leave_manajement_system
npm test
```







---

