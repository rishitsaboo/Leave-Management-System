# Database Setup Guide - Leave Management System

## Prerequisites
- PostgreSQL installed and running
- psql command-line tool available
- Database user with appropriate permissions (default: postgres)

## Database Setup Instructions

### 1. Create Database
First, create the database that will host the leave management system:

```bash
psql -U postgres -c "CREATE DATABASE leave_management;"
```

### 2. Restore Database Schema
Use the provided schema.sql file to set up all required tables:

```bash
psql -U postgres -d leave_management -f "backend/Database schema/schema.sql"
```

### 3. Verify Installation
Connect to the database and verify tables were created:

```bash
psql -U postgres -d leave_management
```

Once connected, run:
```sql
\dt
```

You should see the following tables:
- employees
- leave_requests

### 4. Check Table Structure
To verify the schema of each table:

```sql
\d employees
\d leave_requests
```

## Database Configuration for Backend

### Environment Variables
Create a `.env` file in the backend directory with the following content:

```bash
DATABASE_URL=postgresql://postgres:your_password@localhost:5432/leave_management
```

Replace `your_password` with your PostgreSQL password.

### Backend Setup
After setting up the database, install backend dependencies:

```bash
cd backend
pip install -r requirements.txt
```

## Schema Overview

### Tables Created:
1. **employees** - Stores employee information
   - id (Primary Key)
   - name (VARCHAR 100)
   - email (VARCHAR 100, Unique)
   - department (VARCHAR 50)
   - joining_date (DATE)
   - leave_balance (INTEGER, default: 20)

2. **leave_requests** - Stores leave applications
   - id (Primary Key)
   - employee_id (Foreign Key to employees.id)
   - start_date (DATE)
   - end_date (DATE)
   - status (ENUM: pending, approved, rejected)
   - reason (TEXT)
   - rejection_reason (VARCHAR 255)

### Custom Types:
- **leave_status**: ENUM type with values ('pending', 'approved', 'rejected')
- **leavestatus**: Additional ENUM type (legacy, can be ignored)

## Troubleshooting

### Common Issues:
1. **Permission denied**: Ensure PostgreSQL is running and user has create database permissions
2. **File not found**: Use quotes around the file path: `"backend/Database schema/schema.sql"`
3. **Connection refused**: Check PostgreSQL service status and port configuration

### Reset Database (if needed):
```bash
psql -U postgres -c "DROP DATABASE IF EXISTS leave_management;"
psql -U postgres -c "CREATE DATABASE leave_management;"
psql -U postgres -d leave_management -f "backend/Database schema/schema.sql"
