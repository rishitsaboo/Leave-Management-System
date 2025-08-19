import React from 'react';
import './navbar.css';

const Navbar: React.FC = () => {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-brand">
          <h2>Leave Management System</h2>
        </div>
        <ul className="navbar-menu">
          <li className="navbar-item">
            <a href="/dashboard" className="navbar-link">Dashboard</a>
          </li>
          <li className="navbar-item">
            <a href="/employees" className="navbar-link">Employees</a>
          </li>
          <li className="navbar-item">
            <a href="/leaves" className="navbar-link">Leave</a>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
