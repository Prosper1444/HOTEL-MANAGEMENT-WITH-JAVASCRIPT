import React from "react";
import { Link } from "react-router-dom";

export default function App() {
  return (
    <div className="container">
      <div className="header">
        <h1>🏠 Hostel Management System</h1>
        <p>Welcome to the comprehensive hostel management platform</p>
      </div>
      
      <div className="login-options">
        <div className="login-card">
          <h3>👨‍💼 Admin Portal</h3>
          <p>Manage students, hostels, rooms, and complaints</p>
          <Link to="/admin/login" className="btn btn-primary">
            Admin Login
          </Link>
        </div>
        
        <div className="login-card">
          <h3>👨‍🎓 Student Portal</h3>
          <p>View your information and submit complaints</p>
          <Link to="/student/login" className="btn btn-secondary">
            Student Login
          </Link>
        </div>
      </div>
      
      <div className="features">
        <h3>System Features</h3>
        <div className="feature-grid">
          <div className="feature-item">
            <h4>🏢 Hostel Management</h4>
            <p>Manage multiple hostels and their blocks</p>
          </div>
          <div className="feature-item">
            <h4>🏠 Room Allocation</h4>
            <p>Automatic room assignment and occupancy tracking</p>
          </div>
          <div className="feature-item">
            <h4>💰 Payment Tracking</h4>
            <p>Track payment status for all academic years</p>
          </div>
          <div className="feature-item">
            <h4>📝 Complaint System</h4>
            <p>Submit and track maintenance requests</p>
          </div>
        </div>
      </div>
    </div>
  );
}
