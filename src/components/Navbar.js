import React from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuthContext } from '../context/AuthContext';

const Navbar = () => {
  const { user, isAdmin, logout } = useAuthContext();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="navbar">
      <div className="navbar-left">
        <Link to="/" className="logo">OneAttendance</Link>
      </div>
      <nav className="navbar-center">
        <a href="#features">Features</a>
        <a href="#pricing">Pricing</a>
        <a href="#reviews">Reviews</a>
        <a href="#faq">FAQ</a>
        <a href="#contact">Enquiry</a>
      </nav>
      <div className="navbar-right">
        {!user && (
          <NavLink to="/admin/login" className="btn-secondary">
            Admin Login
          </NavLink>
        )}
        {user && isAdmin && (
          <>
            <NavLink to="/admin/dashboard" className="btn-secondary">
              Admin Dashboard
            </NavLink>
            <button onClick={handleLogout} className="btn-ghost">
              Logout
            </button>
          </>
        )}
      </div>
    </header>
  );
};

export default Navbar;
