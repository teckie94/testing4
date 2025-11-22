import React from 'react';
import { Link } from 'react-router-dom';
import { useAuthContext } from '../../context/AuthContext';

const AdminDashboardPage = () => {
  const { user } = useAuthContext();

  return (
    <main className="section">
      <h1>Administrator Dashboard</h1>
      <p>Welcome, {user?.email}. Use the cards below to manage the attendance system.</p>
      <div className="grid-3">
        <Link to="/admin/accounts" className="card card-link">
          <h2>Manage Accounts</h2>
          <p>Create, approve, or delete user accounts for students, lecturers, and other admins.</p>
        </Link>
        <Link to="/admin/roles" className="card card-link">
          <h2>Manage Roles</h2>
          <p>Create and update role definitions and assign them to users.</p>
        </Link>
        <Link to="/admin/announcements" className="card card-link">
          <h2>Manage Announcements</h2>
          <p>Post, edit, and delete announcements visible to students and staff.</p>
        </Link>
        <Link to="/admin/analytics" className="card card-link">
          <h2>Attendance Analytics</h2>
          <p>View high-level analytics and export attendance reports.</p>
        </Link>
        <Link to="/admin/appeals" className="card card-link">
          <h2>Attendance Appeals</h2>
          <p>Approve or reject attendance appeals submitted by students.</p>
        </Link>
      </div>
    </main>
  );
};

export default AdminDashboardPage;
